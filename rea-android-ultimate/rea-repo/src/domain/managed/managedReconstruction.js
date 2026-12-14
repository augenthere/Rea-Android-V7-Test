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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.importManagedReconstruction = exports.managedReconstructionImportResultSchema = exports.managedReconstructionImportInputSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var evidence_js_1 = require("../evidence.js");
var managedArtifact_js_1 = require("./managedArtifact.js");
var digests_js_1 = require("../digests.js");
var managedInspectionEvidence_js_1 = require("./managedInspectionEvidence.js");
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
var tokenSchema = zod_1.z.string().regex(/^0x[0-9a-f]{8}$/u);
var textSchema = zod_1.z.string().min(1);
var decompilerSchema = zod_1.z.strictObject({
    name: textSchema,
    version: textSchema.nullable().default(null),
    family: zod_1.z.enum(["ilspy", "dnspy", "dnlib", "mono-cecil", "other"]),
    executable_sha256: digests_js_1.digestSchema.nullable().default(null),
    options: zod_1.z.array(zod_1.z.string()).default([]),
});
var managedReconstructionMethodInputSchema = zod_1.z.strictObject({
    token: tokenSchema,
    signature_sha256: digests_js_1.digestSchema,
    normalized_il_sha256: digests_js_1.digestSchema.nullable(),
    reconstruction: zod_1.z.strictObject({
        kind: zod_1.z.enum(["decompiled-csharp", "decompiled-il", "semantic-pseudocode"]),
        language: zod_1.z.enum(["csharp", "il", "pseudocode"]),
        text: textSchema,
        text_sha256: digests_js_1.digestSchema.optional(),
        source_path: textSchema.nullable().optional(),
        start_line: zod_1.z.number().int().min(1).nullable().optional(),
        end_line: zod_1.z.number().int().min(1).nullable().optional(),
    }),
});
exports.managedReconstructionImportInputSchema = zod_1.z.strictObject({
    static_members: evidence_js_1.evidenceSchema,
    decompiler: decompilerSchema,
    methods: zod_1.z.array(managedReconstructionMethodInputSchema).min(1),
    notes: zod_1.z.array(textSchema).default([]),
});
var importedMethodSchema = zod_1.z.strictObject({
    token: tokenSchema,
    declaring_type: zod_1.z.string().nullable(),
    name: zod_1.z.string(),
    signature_sha256: digests_js_1.digestSchema,
    normalized_il_sha256: digests_js_1.digestSchema.nullable(),
    body_sha256: digests_js_1.digestSchema.nullable(),
    il_size: zod_1.z.number().int().min(0),
    reconstruction: zod_1.z.strictObject({
        kind: zod_1.z.enum(["decompiled-csharp", "decompiled-il", "semantic-pseudocode"]),
        language: zod_1.z.enum(["csharp", "il", "pseudocode"]),
        text: textSchema,
        text_sha256: digests_js_1.digestSchema,
        text_length: zod_1.z.number().int().min(1),
        line_count: zod_1.z.number().int().min(1),
        source_path: textSchema.nullable(),
        start_line: zod_1.z.number().int().min(1).nullable(),
        end_line: zod_1.z.number().int().min(1).nullable(),
    }),
    validation: zod_1.z.strictObject({
        matched_static_member: zod_1.z.literal(true),
        exact_build_required: zod_1.z.literal(true),
        canonical_observation: zod_1.z.literal(false),
        confidence_floor: zod_1.z.literal("inference"),
    }),
});
exports.managedReconstructionImportResultSchema = zod_1.z.strictObject({
    reconstruction_id: (0, digests_js_1.prefixedDigestSchema)("mre"),
    phase: zod_1.z.literal("reconstruction-import"),
    executed: zod_1.z.literal(false),
    static_observation: zod_1.z.strictObject({
        evidence_id: evidenceIdSchema,
        artifact_sha256: digests_js_1.digestSchema,
        artifact_path: zod_1.z.string().min(1),
        byte_length: zod_1.z.number().int().min(0),
        module_name: zod_1.z.string().nullable(),
        mvid: managedArtifact_js_1.cliMetadataGuidSchema.nullable(),
        metadata_status: zod_1.z.enum(["absent", "complete", "partial", "malformed"]),
    }),
    decompiler: decompilerSchema.extend({
        options_sha256: digests_js_1.digestSchema,
    }),
    summary: zod_1.z.strictObject({
        imported_methods: zod_1.z.number().int().min(1),
        decompiled_csharp_methods: zod_1.z.number().int().min(0),
        decompiled_il_methods: zod_1.z.number().int().min(0),
        pseudocode_methods: zod_1.z.number().int().min(0),
        total_text_bytes: zod_1.z.number().int().min(1),
    }),
    methods: zod_1.z.array(importedMethodSchema).min(1),
    notes: zod_1.z.array(textSchema),
    evidence_links: zod_1.z.array(evidenceIdSchema).length(1),
    limitations: zod_1.z.array(textSchema),
});
var sha256Text = function (value) {
    return (0, node_crypto_1.createHash)("sha256").update(value).digest("hex");
};
var sha256Json = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("Managed reconstruction canonicalization failed");
    return (0, node_crypto_1.createHash)("sha256").update(serialized).digest("hex");
};
var countLines = function (text) {
    return text.length === 0 ? 0 : text.split(/\r\n|\r|\n/u).length;
};
var findObservedMethod = function (members, candidate) {
    return members.methods.find(function (item) {
        return item.token === candidate.token &&
            item.signature.raw_sha256 === candidate.signature_sha256 &&
            item.body.status === "present" &&
            item.body.normalized_il_sha256 !== null &&
            candidate.normalized_il_sha256 !== null &&
            item.body.normalized_il_sha256 === candidate.normalized_il_sha256;
    });
};
var verifyTextSha256 = function (candidate, textSha256) {
    if (candidate.reconstruction.text_sha256 !== undefined &&
        candidate.reconstruction.text_sha256 !== textSha256)
        throw new TypeError("Reconstruction text hash mismatch for ".concat(candidate.token));
};
var buildImportedMethod = function (observed, candidate, textSha256) {
    var _a, _b, _c;
    return ({
        token: observed.token,
        declaring_type: observed.declaring_type,
        name: observed.name,
        signature_sha256: observed.signature.raw_sha256,
        normalized_il_sha256: observed.body.normalized_il_sha256,
        body_sha256: observed.body.il_sha256,
        il_size: observed.body.il_size,
        reconstruction: {
            kind: candidate.reconstruction.kind,
            language: candidate.reconstruction.language,
            text: candidate.reconstruction.text,
            text_sha256: textSha256,
            text_length: candidate.reconstruction.text.length,
            line_count: countLines(candidate.reconstruction.text),
            source_path: (_a = candidate.reconstruction.source_path) !== null && _a !== void 0 ? _a : null,
            start_line: (_b = candidate.reconstruction.start_line) !== null && _b !== void 0 ? _b : null,
            end_line: (_c = candidate.reconstruction.end_line) !== null && _c !== void 0 ? _c : null,
        },
        validation: {
            matched_static_member: true,
            exact_build_required: true,
            canonical_observation: false,
            confidence_floor: "inference",
        },
    });
};
var buildReconstructionSummary = function (methods) { return ({
    imported_methods: methods.length,
    decompiled_csharp_methods: methods.filter(function (_a) {
        var reconstruction = _a.reconstruction;
        return reconstruction.kind === "decompiled-csharp";
    }).length,
    decompiled_il_methods: methods.filter(function (_a) {
        var reconstruction = _a.reconstruction;
        return reconstruction.kind === "decompiled-il";
    }).length,
    pseudocode_methods: methods.filter(function (_a) {
        var reconstruction = _a.reconstruction;
        return reconstruction.kind === "semantic-pseudocode";
    }).length,
    total_text_bytes: methods.reduce(function (total, _a) {
        var reconstruction = _a.reconstruction;
        return total + Buffer.byteLength(reconstruction.text, "utf8");
    }, 0),
}); };
var buildStaticObservation = function (staticEvidence, members) {
    var _a, _b, _c, _d;
    return ({
        evidence_id: staticEvidence.evidence_id,
        artifact_sha256: members.artifact.sha256,
        artifact_path: members.artifact.path,
        byte_length: members.artifact.byte_length,
        module_name: (_b = (_a = members.module) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : null,
        mvid: (_d = (_c = members.module) === null || _c === void 0 ? void 0 : _c.mvid) !== null && _d !== void 0 ? _d : null,
        metadata_status: members.metadata.status,
    });
};
var buildDecompilerRecord = function (decompiler) { return (__assign(__assign({}, decompiler), { options_sha256: sha256Json(decompiler.options) })); };
var RECONSTRUCTION_LIMITATIONS = [
    "Decompiler output is imported as reconstruction evidence and analyst inference; metadata and IL observations remain canonical.",
    "This operation did not execute, load, reflect over, debug, instrument, patch, or decompile the target artifact.",
    "The imported reconstruction is valid only for the exact artifact SHA-256, MVID, method signature, and normalized IL shape recorded here.",
    "Obfuscated names, decompiler variables, and control-flow restructuring are not treated as proof without separate validation.",
];
var buildReconstructionWithoutId = function (input, staticEvidence, members, methods) { return ({
    phase: "reconstruction-import",
    executed: false,
    static_observation: buildStaticObservation(staticEvidence, members),
    decompiler: buildDecompilerRecord(input.decompiler),
    summary: buildReconstructionSummary(methods),
    methods: __spreadArray([], methods, true),
    notes: input.notes,
    evidence_links: [staticEvidence.evidence_id],
    limitations: RECONSTRUCTION_LIMITATIONS,
}); };
/** Authenticate decompiler reconstruction against static IL Evidence. */
var importManagedReconstruction = function (input) {
    var _a = (0, managedInspectionEvidence_js_1.parseManagedInspectionEvidence)(input.static_members, "inspect_managed_members", managedArtifact_js_1.managedMemberInspectionSchema), staticEvidence = _a.evidence, members = _a.result;
    var methods = input.methods.map(function (candidate) {
        var observed = findObservedMethod(members, candidate);
        if (observed === undefined)
            throw new TypeError("Reconstruction method lock ".concat(candidate.token, " does not match a static managed member observation"));
        var textSha256 = sha256Text(candidate.reconstruction.text);
        verifyTextSha256(candidate, textSha256);
        return buildImportedMethod(observed, candidate, textSha256);
    });
    var withoutId = buildReconstructionWithoutId(input, staticEvidence, members, methods);
    return exports.managedReconstructionImportResultSchema.parse(__assign(__assign({}, withoutId), { reconstruction_id: "mre_".concat(sha256Json(withoutId)) }));
};
exports.importManagedReconstruction = importManagedReconstruction;
