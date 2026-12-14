"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.webNetworkCaptureSchema = exports.webNetworkCaptureArtifactSchema = exports.webNetworkCapturePayloadSchema = exports.webNetworkCaptureDecoderSchema = exports.webNetworkCaptureRecordSchema = exports.webNetworkCaptureBinaryDescriptorSchema = exports.captureSensitiveValues = exports.inspectWebNetworkCaptureInputSchema = exports.WEB_NETWORK_CAPTURE_FORMATS = exports.WEB_NETWORK_CAPTURE_LIMITS = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("./jsonValue.js");
var localPath_js_1 = require("./localPath.js");
var qlogCapture_js_1 = require("./qlogCapture.js");
/** Complete historical evidence budgets; exceeding a budget returns no partial capture. */
exports.WEB_NETWORK_CAPTURE_LIMITS = {
    inputBytes: 32 * 1024 * 1024,
    outputBytes: 96 * 1024 * 1024,
    timeoutMs: 30000,
    depth: 64,
};
exports.WEB_NETWORK_CAPTURE_FORMATS = [
    "har",
    "mitmproxy",
    "saz",
    "qlog",
];
/** Inspect an explicit retained capture without contacting its recorded destinations. */
exports.inspectWebNetworkCaptureInputSchema = zod_1.z.strictObject({
    capture_path: localPath_js_1.localPathStringSchema.describe("Absolute local HAR, mitmproxy, Fiddler SAZ or aioquic qlog capture path."),
    format: zod_1.z.enum(exports.WEB_NETWORK_CAPTURE_FORMATS),
    record_ordinals: zod_1.z
        .array(zod_1.z.number().int().nonnegative())
        .min(1)
        .optional()
        .describe("Zero-based producer record ordinals, in caller-selected order. Omit to inspect every record."),
    sensitive_values: zod_1.z
        .array(zod_1.z.string().min(1))
        .default([])
        .describe("Literal text excluded from capture payloads, byte/numeric projections, producer coordinates, artifact paths/digests and diagnostic text. Declaration strings are never persisted in Evidence parameters. Canonical contract keys, enums and provider identities remain intact."),
});
/** Read declarations through their owning schema for service and adapter failures. */
var captureSensitiveValues = function (rawInput) {
    var parsed = exports.inspectWebNetworkCaptureInputSchema.shape.sensitive_values.safeParse(typeof rawInput === "object" &&
        rawInput !== null &&
        "sensitive_values" in rawInput
        ? rawInput.sensitive_values
        : undefined);
    return parsed.success ? parsed.data : [];
};
exports.captureSensitiveValues = captureSensitiveValues;
var pointerSchema = zod_1.z
    .string()
    .describe("RFC 6901 pointer in the producer's reported object.");
var redactionSchema = zod_1.z.union([
    zod_1.z.strictObject({
        pointer: pointerSchema,
        reason: zod_1.z.enum(["transport-credential", "explicit-sensitive-value"]),
    }),
    zod_1.z.strictObject({
        pointer: pointerSchema,
        reason: zod_1.z.literal("explicit-sensitive-value"),
        scope: zod_1.z
            .literal("property-name")
            .describe("An omitted property name; pointer identifies its actual parent, not an invented child coordinate."),
    }),
]);
var binaryBase = {
    pointer: pointerSchema,
    representation: zod_1.z.enum(["producer-bytes", "har-base64-content"]),
};
var retainedBinaryDescriptorSchema = zod_1.z.strictObject(__assign(__assign({}, binaryBase), { state: zod_1.z.literal("retained"), bytes: zod_1.z.number().int().nonnegative(), sha256: zod_1.z.string().regex(/^[0-9a-f]{64}$/) }));
var redactedBinaryDescriptorSchema = zod_1.z.strictObject(__assign(__assign({}, binaryBase), { state: zod_1.z.literal("redacted"), bytes: zod_1.z.null(), sha256: zod_1.z.null() }));
/** Exact byte facts shared by complete records and previews that omit content. */
exports.webNetworkCaptureBinaryDescriptorSchema = zod_1.z.discriminatedUnion("state", [retainedBinaryDescriptorSchema, redactedBinaryDescriptorSchema]);
var binarySchema = zod_1.z.discriminatedUnion("state", [
    retainedBinaryDescriptorSchema.extend({ content_base64: zod_1.z.string() }),
    redactedBinaryDescriptorSchema.extend({ content_base64: zod_1.z.null() }),
]);
var numberSchema = zod_1.z.strictObject({
    pointer: pointerSchema,
    producer_type: zod_1.z.enum(["json-number", "integer", "float"]),
    literal: zod_1.z.string(),
});
/** Preserve producer representations with independent sidecars rather than invented browser IDs. */
exports.webNetworkCaptureRecordSchema = zod_1.z.strictObject({
    ordinal: zod_1.z.number().int().nonnegative(),
    location: zod_1.z.discriminatedUnion("kind", [
        zod_1.z.strictObject({
            kind: zod_1.z.literal("unknown"),
            reason: zod_1.z.literal("explicit-sensitive-value"),
        }),
        zod_1.z.strictObject({ kind: zod_1.z.literal("json-pointer"), pointer: pointerSchema }),
        zod_1.z.strictObject({
            kind: zod_1.z.literal("archive-members"),
            members: zod_1.z.array(zod_1.z.string()).min(1),
        }),
        zod_1.z.strictObject({
            kind: zod_1.z.literal("byte-range"),
            offset: zod_1.z.number().int().nonnegative(),
            bytes: zod_1.z.number().int().positive(),
        }),
    ]),
    reported: jsonValue_js_1.jsonValueSchema,
    binary_fields: zod_1.z.array(binarySchema),
    numeric_literals: zod_1.z.array(numberSchema),
    redactions: zod_1.z.array(redactionSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** The selected offline parser profile, independent of authenticated producer identity. */
exports.webNetworkCaptureDecoderSchema = zod_1.z.strictObject({
    id: zod_1.z.string().min(1),
    name: zod_1.z.string().min(1),
    version: zod_1.z.string().min(1),
});
/** Source coverage is shared by every offline decoder. */
var payloadShape = {
    decoder: exports.webNetworkCaptureDecoderSchema,
    container: zod_1.z.strictObject({
        reported: jsonValue_js_1.jsonValueSchema,
        numeric_literals: zod_1.z.array(numberSchema),
        redactions: zod_1.z.array(redactionSchema),
        records_pointer: pointerSchema.nullable(),
    }),
    total_records: zod_1.z.number().int().nonnegative(),
    records: zod_1.z.array(exports.webNetworkCaptureRecordSchema),
};
var refineCoverage = function (capture, context) {
    var seen = new Set();
    for (var _i = 0, _a = capture.records.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], record = _b[1];
        if (record.ordinal >= capture.total_records || seen.has(record.ordinal)) {
            context.addIssue({
                code: "custom",
                path: ["records", index, "ordinal"],
                message: "Retained ordinals must be unique and within the declared capture total.",
            });
            return;
        }
        seen.add(record.ordinal);
    }
};
/** Strict alternatives prevent undefined-valued facets from entering JSON Evidence. */
exports.webNetworkCapturePayloadSchema = zod_1.z
    .union([
    zod_1.z.strictObject(__assign(__assign({}, payloadShape), { qlog: qlogCapture_js_1.qlogCaptureFactsSchema })),
    zod_1.z.strictObject(payloadShape),
])
    .superRefine(refineCoverage);
/** Caller-selected file identity; explicit exclusions remain unknown. */
exports.webNetworkCaptureArtifactSchema = zod_1.z.strictObject({
    path: zod_1.z
        .string()
        .describe("Selected artifact path; empty when explicitly excluded from Evidence."),
    sha256: zod_1.z
        .string()
        .regex(/^[0-9a-f]{64}$/)
        .nullable()
        .describe("Observed SHA-256; null only when explicitly excluded."),
    bytes: zod_1.z.number().int().nonnegative(),
});
var artifactShape = {
    artifact: exports.webNetworkCaptureArtifactSchema,
    runtime_attribution: zod_1.z.literal("unknown"),
    limitations: zod_1.z.array(zod_1.z.string()),
};
/** Qlog transport facts occur exactly on the qlog alternative. */
exports.webNetworkCaptureSchema = zod_1.z
    .discriminatedUnion("format", [
    zod_1.z.strictObject(__assign(__assign(__assign({}, payloadShape), artifactShape), { format: zod_1.z.enum(["har", "mitmproxy", "saz"]) })),
    zod_1.z.strictObject(__assign(__assign(__assign({}, payloadShape), artifactShape), { format: zod_1.z.literal("qlog"), qlog: qlogCapture_js_1.qlogCaptureFactsSchema })),
])
    .superRefine(refineCoverage);
