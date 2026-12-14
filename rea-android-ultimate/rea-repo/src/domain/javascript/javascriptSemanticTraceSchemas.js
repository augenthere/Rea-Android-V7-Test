"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.javaScriptSemanticTraceResultSchema = exports.traceJavaScriptSemanticsInputSchema = void 0;
var zod_1 = require("zod");
var evidence_js_1 = require("../evidence.js");
var javascriptSemanticQuerySchemas_js_1 = require("./javascriptSemanticQuerySchemas.js");
var digests_js_1 = require("../digests.js");
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
/** Authenticated application Evidence plus one bounded semantic query. */
exports.traceJavaScriptSemanticsInputSchema = zod_1.z.strictObject({
    application: evidence_js_1.evidenceSchema,
    query: javascriptSemanticQuerySchemas_js_1.javaScriptSemanticQueryInputSchema,
});
/** Evidence-linked semantic query result shared by CLI and MCP. */
exports.javaScriptSemanticTraceResultSchema = javascriptSemanticQuerySchemas_js_1.javaScriptSemanticQueryResultSchema.extend({
    source_evidence_id: evidenceIdSchema,
    evidence_links: zod_1.z.array(evidenceIdSchema).length(1),
});
