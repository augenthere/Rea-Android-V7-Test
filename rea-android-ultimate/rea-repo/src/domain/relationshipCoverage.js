"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.relationshipCoverageLimitations = exports.relationshipCoverageSchema = void 0;
var zod_1 = require("zod");
var fixedTupleSchema_js_1 = require("./fixedTupleSchema.js");
var diagnostics = zod_1.z.array(zod_1.z.string().min(1)).min(1).exactOptional();
var completeCoverage = zod_1.z.strictObject({
    status: zod_1.z.literal("complete"),
    diagnostics: diagnostics,
});
var limitedDirections = zod_1.z.union([
    (0, fixedTupleSchema_js_1.fixedTupleSchema)([zod_1.z.literal("callers")]),
    (0, fixedTupleSchema_js_1.fixedTupleSchema)([zod_1.z.literal("callees")]),
    (0, fixedTupleSchema_js_1.fixedTupleSchema)([zod_1.z.literal("callers"), zod_1.z.literal("callees")]),
]);
var partialCoverage = zod_1.z.strictObject({
    status: zod_1.z.literal("partial"),
    limitations: zod_1.z.array(zod_1.z.string().min(1)).min(1),
    limited_directions: limitedDirections.exactOptional(),
    diagnostics: diagnostics,
});
var unknownCoverage = zod_1.z.strictObject({
    status: zod_1.z.literal("unknown"),
    reason: zod_1.z.string().min(1),
    limited_directions: limitedDirections.exactOptional(),
    diagnostics: diagnostics,
});
/** Explicit coverage state for a provider's observed caller/callee set. */
exports.relationshipCoverageSchema = zod_1.z.discriminatedUnion("status", [
    completeCoverage,
    partialCoverage,
    unknownCoverage,
]);
/** Reasons the observed relationship inventory cannot establish completeness. */
var relationshipCoverageLimitations = function (coverage) {
    switch (coverage === null || coverage === void 0 ? void 0 : coverage.status) {
        case undefined:
            return ["Provider did not report relationship coverage."];
        case "complete":
            return [];
        case "partial":
            return coverage.limitations;
        case "unknown":
            return [coverage.reason];
    }
};
exports.relationshipCoverageLimitations = relationshipCoverageLimitations;
