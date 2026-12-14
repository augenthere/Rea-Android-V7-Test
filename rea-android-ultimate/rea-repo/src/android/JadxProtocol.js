"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeJadxText = exports.parseJadxJson = exports.parseJadxEnvelope = exports.jadxXrefsSchema = exports.jadxMethodSchema = exports.jadxClassSchema = exports.jadxClassPageSchema = exports.jadxAppSchema = exports.jadxLoadSchema = exports.jadxRuntimeSchema = exports.jadxInputFailureSchema = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var androidAnalysis_js_1 = require("../domain/android/androidAnalysis.js");
var count = zod_1.z.number().int().nonnegative();
/** Selector failures authored by REA's bridge, separate from arbitrary engine errors. */
exports.jadxInputFailureSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("invalid-input"),
    field: zod_1.z.enum(["class_name", "method_name", "overload_index"]),
    message: zod_1.z.string().min(1),
});
/** Values observed inside the exact JVM producing the analysis. */
exports.jadxRuntimeSchema = zod_1.z.object({
    engine_reported_version: zod_1.z.string().min(1),
    max_heap_bytes: zod_1.z.number().int().positive().safe(),
    available_processors: zod_1.z.number().int().positive(),
    java_version: zod_1.z.string().min(1),
    metadata_scope: zod_1.z.literal("parsed_members"),
});
exports.jadxLoadSchema = zod_1.z.object({
    state: zod_1.z.literal("LOADED"),
    apk_path: zod_1.z.string(),
    class_count: count,
    resource_count: count,
    threads: zod_1.z.literal(1),
    resources: zod_1.z.literal("full"),
});
exports.jadxAppSchema = zod_1.z.object({
    package: zod_1.z.string(),
    version_name: zod_1.z.string(),
    version_code: zod_1.z.string(),
    min_sdk: zod_1.z.string(),
    target_sdk: zod_1.z.string(),
    permissions: zod_1.z.array(zod_1.z.string()),
});
exports.jadxClassPageSchema = zod_1.z.object({
    total: count,
    offset: count,
    limit: count,
    items: zod_1.z.array(zod_1.z.string()),
});
exports.jadxClassSchema = zod_1.z.object({
    full_name: zod_1.z.string(),
    name: zod_1.z.string(),
    method_count: count,
    field_count: count,
    inner_class_count: count,
    methods: zod_1.z.array(zod_1.z.object({
        name: zod_1.z.string(),
        signature: zod_1.z.string(),
        dex_descriptor: androidAnalysis_js_1.dexDescriptorSchema,
        is_constructor: zod_1.z.boolean(),
        def_pos: zod_1.z.number().int(),
    })),
    fields: zod_1.z.array(zod_1.z.object({ name: zod_1.z.string(), type: zod_1.z.string(), def_pos: zod_1.z.number().int() })),
    inner_classes: zod_1.z.array(zod_1.z.string()),
});
exports.jadxMethodSchema = zod_1.z.object({
    class_name: zod_1.z.string(),
    method_name: zod_1.z.string(),
    full_name: zod_1.z.string(),
    overload_index: count,
    overload_count: count,
    mode: zod_1.z.enum(["java", "smali"]),
    fell_back: zod_1.z.boolean(),
    markers: zod_1.z.array(zod_1.z.string()),
    body: zod_1.z.string(),
});
exports.jadxXrefsSchema = zod_1.z.object({
    target: zod_1.z.string(),
    overload_index: count.optional(),
    reported_signature: zod_1.z.string().optional(),
    total: count,
    count: count,
    resolve_line: zod_1.z.literal(false),
    items: zod_1.z.array(zod_1.z.object({
        kind: zod_1.z.string(),
        name: zod_1.z.string(),
        full_name: zod_1.z.string(),
        containing_class: zod_1.z.string(),
        top_class: zod_1.z.string(),
        def_pos: zod_1.z.number().int(),
        direct_invokes_exhaustive: zod_1.z.boolean().optional(),
        direct_invokes: zod_1.z
            .array(zod_1.z.object({
            dex_entry: zod_1.z.string().min(1),
            source_raw_method_id: zod_1.z.string().min(1),
            dex_code_unit_offset: count,
            dex_method_index: count,
            opcode: zod_1.z.string().regex(/^INVOKE_/u),
        }))
            .optional(),
    })),
});
var toolResponse = zod_1.z.object({
    content: zod_1.z
        .array(zod_1.z.object({ type: zod_1.z.literal("text"), text: zod_1.z.string() }))
        .length(1),
    isError: zod_1.z.boolean().optional(),
});
/** Parse the upstream text-only envelope, preserving errors at the producing boundary. */
var parseJadxEnvelope = function (response, operation) {
    var parsed = toolResponse.safeParse(response);
    if (!parsed.success || parsed.data.content[0] === undefined)
        throw new analysisErrorCore_js_1.AnalysisOutputError(operation, "JADX returned an unsupported MCP content envelope");
    return {
        text: parsed.data.content[0].text,
        failed: parsed.data.isError === true,
    };
};
exports.parseJadxEnvelope = parseJadxEnvelope;
/** Decode an upstream JSON text payload without trusting its contents. */
var parseJadxJson = function (text, operation) {
    try {
        return jsonValue_js_1.jsonValueSchema.parse(JSON.parse(text));
    }
    catch (cause) {
        throw new analysisErrorCore_js_1.AnalysisOutputError(operation, "JADX returned malformed JSON text", { cause: cause });
    }
};
exports.parseJadxJson = parseJadxJson;
/** Upstream byte truncation is reported rather than promoted to a complete source. */
var normalizeJadxText = function (text) {
    var marker = /\n\n\.\.\. \[truncated: exceeds (\d+) bytes, total (\d+) bytes\]$/u.exec(text);
    var total = (marker === null || marker === void 0 ? void 0 : marker[2]) === undefined ? null : Number(marker[2]);
    return {
        status: marker === null ? "complete" : "partial",
        text: text,
        reported_total_bytes: total !== null && Number.isSafeInteger(total) ? total : null,
    };
};
exports.normalizeJadxText = normalizeJadxText;
