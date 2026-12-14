"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reconstructionCoverageEvaluationInputSchema = void 0;
var zod_1 = require("zod");
var reconstructionCoverage_js_1 = require("./reconstructionCoverage.js");
/** Named-boundary input for inline reconstruction coverage evaluation. */
exports.reconstructionCoverageEvaluationInputSchema = zod_1.z.strictObject({
    coverage: reconstructionCoverage_js_1.reconstructionCoverageDataSchema,
    boundary_id: zod_1.z.string().min(1),
});
