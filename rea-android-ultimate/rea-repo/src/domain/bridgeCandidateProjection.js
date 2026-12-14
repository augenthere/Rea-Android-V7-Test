"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectCartesianCandidates = exports.MAX_BRIDGE_CANDIDATE_JSON_BYTES = exports.bridgeCandidateCoverageSchema = void 0;
var zod_1 = require("zod");
/** Coverage metadata for the bounded projection of candidate relationships. */
exports.bridgeCandidateCoverageSchema = zod_1.z.strictObject({
    status: zod_1.z.enum(["complete", "partial"]),
    total_candidates: zod_1.z.number().int().nonnegative(),
    emitted_candidates: zod_1.z.number().int().nonnegative(),
    omitted_candidates: zod_1.z.number().int().nonnegative(),
});
// The serialized candidate array is the retained representation; accounting
// its exact UTF-8 JSON size bounds both array objects and repeated path strings.
/** Maximum UTF-8 JSON size of a retained candidate array. */
exports.MAX_BRIDGE_CANDIDATE_JSON_BYTES = 2 * 1024 * 1024;
var jsonText = function (value) {
    var serialized = JSON.stringify(value);
    if (serialized === undefined)
        throw new TypeError("Bridge candidate is not JSON serializable");
    return serialized;
};
/** Retain a deterministic prefix of grouped Cartesian candidates within a byte budget. */
var projectCartesianCandidates = function (input) {
    var total = input.groups.reduce(function (sum, group) { return sum + group.left.length * group.right.length; }, 0);
    var preparedGroups = input.groups.map(function (group) { return ({
        left: group.left.map(function (value) { return ({
            value: value,
            pathBytes: Buffer.byteLength(jsonText(value.path)),
        }); }),
        right: group.right.map(function (value) {
            var emptyLeftCandidate = jsonText(input.createCandidate("", value));
            return {
                value: value,
                rowOverhead: Buffer.byteLength(emptyLeftCandidate) - 2,
            };
        }),
    }); });
    var estimatedFullBytes = 2 + Math.max(0, total - 1); // JSON array brackets and commas.
    for (var _i = 0, preparedGroups_1 = preparedGroups; _i < preparedGroups_1.length; _i++) {
        var group = preparedGroups_1[_i];
        estimatedFullBytes +=
            group.left.length *
                group.right.reduce(function (sum, _a) {
                    var rowOverhead = _a.rowOverhead;
                    return sum + rowOverhead;
                }, 0) +
                group.right.length *
                    group.left.reduce(function (sum, _a) {
                        var pathBytes = _a.pathBytes;
                        return sum + pathBytes;
                    }, 0);
    }
    var shouldEmitAll = estimatedFullBytes <= exports.MAX_BRIDGE_CANDIDATE_JSON_BYTES;
    var candidates = [];
    var estimatedRetainedBytes = 2;
    candidateLoop: for (var _a = 0, preparedGroups_2 = preparedGroups; _a < preparedGroups_2.length; _a++) {
        var group = preparedGroups_2[_a];
        for (var _b = 0, _c = group.left; _b < _c.length; _b++) {
            var left = _c[_b];
            for (var _d = 0, _e = group.right; _d < _e.length; _d++) {
                var right = _e[_d];
                var candidateBytes = right.rowOverhead + left.pathBytes;
                var additionalBytes = candidateBytes + (candidates.length > 0 ? 1 : 0);
                if (!shouldEmitAll &&
                    estimatedRetainedBytes + additionalBytes >
                        exports.MAX_BRIDGE_CANDIDATE_JSON_BYTES)
                    break candidateLoop;
                candidates.push(input.createCandidate(left.value.path, right.value));
                estimatedRetainedBytes += additionalBytes;
            }
        }
    }
    return {
        candidates: candidates,
        coverage: {
            status: candidates.length === total
                ? "complete"
                : "partial",
            total_candidates: total,
            emitted_candidates: candidates.length,
            omitted_candidates: total - candidates.length,
        },
    };
};
exports.projectCartesianCandidates = projectCartesianCandidates;
