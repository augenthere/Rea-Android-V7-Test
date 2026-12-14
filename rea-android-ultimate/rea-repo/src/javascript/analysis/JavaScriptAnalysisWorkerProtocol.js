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
exports.javaScriptWorkerMessageSchema = exports.javaScriptWorkerAdmissionSchema = exports.javaScriptWorkerRequestSchema = exports.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var digests_js_1 = require("../../domain/digests.js");
var javascriptAnalysisResourceControls_js_1 = require("../../domain/javascript/javascriptAnalysisResourceControls.js");
var JavaScriptAnalysisTransfer_js_1 = require("./JavaScriptAnalysisTransfer.js");
/** Independent worker execution budget; source length is not an admission rule. */
exports.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS = __assign(__assign({}, javascriptAnalysisResourceControls_js_1.JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS), { checkpointBytes: 8 * 1024 * 1024, protocolBytes: 64 * 1024 });
/** Caller-selected artifact identity, separate from the decoded source-text digest. */
exports.javaScriptWorkerRequestSchema = zod_1.z.strictObject({
    id: zod_1.z.uuid(),
    node_budget: zod_1.z.number().int().min(0).max(javascriptAnalysisResourceControls_js_1.JAVASCRIPT_SEMANTIC_NODE_MAXIMUM),
    text_sha256: digests_js_1.digestSchema,
    file: zod_1.z.strictObject({
        path: zod_1.z.string(),
        sha256: digests_js_1.digestSchema,
        container_sha256: digests_js_1.digestSchema,
        bytes: zod_1.z.number().int().nonnegative(),
        inventory_artifact_id: zod_1.z.string(),
        kind: zod_1.z.literal("javascript"),
        unpacked: zod_1.z.boolean(),
    }),
});
/** Parent admission after validated static observations have been retained. */
exports.javaScriptWorkerAdmissionSchema = zod_1.z.strictObject({
    id: zod_1.z.uuid(),
    semantic_result_budget_bytes: zod_1.z.number().int().nonnegative(),
});
var identity = { id: zod_1.z.uuid() };
/** Control frames never contain AST, full IR, graph rows or source text. */
exports.javaScriptWorkerMessageSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({
        kind: zod_1.z.literal("ready"),
        // Null when the worker runtime (Bun) does not enforce V8 heap flags.
        heap_limit_bytes: zod_1.z.number().int().positive().nullable(),
    }),
    zod_1.z.strictObject(__assign(__assign({ kind: zod_1.z.literal("phase") }, identity), { phase: zod_1.z.enum(["parse", "static", "semantic", "projection", "transfer"]) })),
    zod_1.z.strictObject(__assign(__assign({ kind: zod_1.z.literal("static") }, identity), { bytes: zod_1.z.number().int().nonnegative(), sha256: digests_js_1.digestSchema })),
    zod_1.z.strictObject(__assign(__assign({ kind: zod_1.z.literal("complete") }, identity), { descriptor: JavaScriptAnalysisTransfer_js_1.javaScriptAnalysisTransferDescriptorSchema.nullable() })),
    zod_1.z.strictObject(__assign(__assign({ kind: zod_1.z.literal("failure") }, identity), { reason: zod_1.z.enum(["resource", "output", "io"]), resource: zod_1.z.enum(analysisErrorCore_js_1.ANALYSIS_RESOURCE_KINDS).nullable(), limits: zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema).nullable(), message: zod_1.z.string() })),
]);
