"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analysisDetailOutputSchemaOf = exports.analysisDetailSchema = void 0;
var zod_1 = require("zod");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
/** Caller-selected delivery of completed analysis Evidence that supports retained views. */
exports.analysisDetailSchema = zod_1.z
    .enum(["complete", "summary"])
    .default("complete")
    .describe("complete returns the complete analysis Evidence inline. summary retains that complete Evidence in this session and returns its inspect_analysis_view summary; inspect pages, items or facets through normalized_result.parent_evidence_id.");
/**
 * Complete analysis Evidence, or that operation's summary view of its retained
 * record. Callers pass the summary variant the handler actually returns so the
 * advertised output does not accept other view kinds.
 */
var analysisDetailOutputSchemaOf = function (analysis, summary) { return (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.union([analysis, summary])); };
exports.analysisDetailOutputSchemaOf = analysisDetailOutputSchemaOf;
