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
exports.trustGateResultSchema = exports.dimensionResultSchema = void 0;
exports.isVolatileDimension = isVolatileDimension;
exports.compareDimension = compareDimension;
exports.evaluateTrustGate = evaluateTrustGate;
exports.evaluatePackageTrustGates = evaluatePackageTrustGates;
var zod_1 = require("zod");
/** Result of comparing a single dimension. */
exports.dimensionResultSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    status: zod_1.z.enum(["match", "mismatch", "unknown", "truncated"]),
    message: zod_1.z.string().default(""),
    evidence_ids: zod_1.z.array(zod_1.z.string()).default([]),
});
var trustGateResultShape = {
    scenario_id: zod_1.z.string().min(1),
    dimension_results: zod_1.z.array(exports.dimensionResultSchema),
};
var divergenceSchema = zod_1.z.strictObject({
    dimension: zod_1.z.string().min(1),
    evidence_id: zod_1.z.string().min(1),
    message: zod_1.z.string(),
});
/** Result of evaluating a trust gate for one scenario. */
exports.trustGateResultSchema = zod_1.z.union([
    zod_1.z.strictObject(__assign(__assign({}, trustGateResultShape), { verdict: zod_1.z.enum(["pass", "unknown"]), first_divergence: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, trustGateResultShape), { verdict: zod_1.z.literal("fail"), first_divergence: divergenceSchema.nullable() })),
]);
/** Dimension that is volatile due to timing or normalization. */
var VOLATILE_DIMENSIONS = new Set([
    "timing",
    "timestamp",
    "pid",
    "ppid",
    "duration_ms",
    "created_at",
    "updated_at",
]);
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var uniqueStrings = function (values) { return __spreadArray([], new Set(values.filter(function (value) { return value.length > 0; })), true); };
var stringValues = function (value) {
    if (typeof value === "string")
        return value.length > 0 ? [value] : [];
    if (!Array.isArray(value))
        return [];
    return value.filter(function (item) { return typeof item === "string" && item.length > 0; });
};
var evidenceIds = function (record) {
    return uniqueStrings(__spreadArray(__spreadArray(__spreadArray([], stringValues(record["evidence_id"]), true), stringValues(record["evidence_ids"]), true), stringValues(record["evidence_links"]), true));
};
var incompleteStatus = function (value) {
    if (!isRecord(value))
        return null;
    var record = value;
    if (record["truncated"] === true)
        return "truncated";
    var status = record["status"];
    if (status === "truncated")
        return "truncated";
    if (status === "unknown" ||
        status === "unavailable" ||
        status === "partial" ||
        status === "incomplete" ||
        status === "unverifiable" ||
        status === "failed" ||
        status === "not_approved")
        return "unknown";
    for (var _i = 0, _a = ["coverage", "completeness"]; _i < _a.length; _i++) {
        var key = _a[_i];
        var nested = record[key];
        if (!isRecord(nested))
            continue;
        var nestedStatus = incompleteStatus(nested);
        if (nestedStatus !== null)
            return nestedStatus;
    }
    return null;
};
var hasResidualUnknowns = function (value) {
    return isRecord(value) &&
        Array.isArray(value["residual_unknowns"]) &&
        value["residual_unknowns"].length > 0;
};
var unknownScopes = function (record) {
    var residualUnknowns = record["residual_unknowns"];
    if (!Array.isArray(residualUnknowns))
        return [];
    return residualUnknowns.flatMap(function (item) {
        if (!isRecord(item) || typeof item["scope"] !== "string")
            return [];
        return [item["scope"]];
    });
};
var evidenceView = function (input) {
    var _a;
    if (!isRecord(input))
        return {
            values: {},
            evidence_ids: [],
            status: null,
            unknown_scopes: [],
        };
    var normalized = input["normalized_result"];
    var values = isRecord(normalized) ? normalized : input;
    var normalizedStatus = isRecord(normalized)
        ? incompleteStatus(normalized)
        : null;
    return {
        values: values,
        evidence_ids: evidenceIds(input),
        status: (_a = incompleteStatus(input)) !== null && _a !== void 0 ? _a : normalizedStatus,
        unknown_scopes: uniqueStrings(__spreadArray(__spreadArray([], unknownScopes(input), true), (isRecord(normalized) ? unknownScopes(normalized) : []), true)),
    };
};
var dimensionScope = function (dimensionName) {
    if (dimensionName === "exit_code" || dimensionName === "exit")
        return "exit";
    if (dimensionName === "process" ||
        dimensionName === "process_tree" ||
        dimensionName === "event_journal")
        return "process";
    if (dimensionName === "stdout" || dimensionName === "stderr")
        return "terminal";
    if (dimensionName === "filesystem")
        return "filesystem";
    if (dimensionName === "shim_events")
        return "shim";
    if (dimensionName === "protocol_events")
        return "protocol";
    return null;
};
var statusForDimension = function (view, dimensionName) {
    var valueStatus = incompleteStatus(view.values[dimensionName]);
    if (valueStatus !== null)
        return valueStatus;
    if (hasResidualUnknowns(view.values[dimensionName]))
        return "unknown";
    var scope = dimensionScope(dimensionName);
    return scope !== null && view.unknown_scopes.includes(scope)
        ? "unknown"
        : view.status;
};
var comparisonIncompleteStatus = function (expected, actual, options) {
    var _a, _b;
    var expectedStatus = (_a = options.expected_status) !== null && _a !== void 0 ? _a : incompleteStatus(expected);
    var actualStatus = (_b = options.actual_status) !== null && _b !== void 0 ? _b : incompleteStatus(actual);
    if (options.truncated)
        return "truncated";
    if (expectedStatus === "truncated" || actualStatus === "truncated")
        return "truncated";
    if (expectedStatus === "unknown" || actualStatus === "unknown")
        return "unknown";
    return null;
};
/** Check if a dimension name is volatile (timing/normalization noise). */
function isVolatileDimension(name) {
    return VOLATILE_DIMENSIONS.has(name);
}
/**
 * Compare two values for a dimension, classifying semantic diffs
 * from timing/normalization noise.
 *
 * Volatile dimensions (timing, timestamps, PIDs) are always treated
 * as matches because their values are expected to differ across
 * runs and do not carry semantic meaning.
 */
function compareDimension(dimensionName, expected, actual, options) {
    var _a, _b;
    if (options === void 0) { options = {}; }
    // Volatile dimensions: always match regardless of values
    if (isVolatileDimension(dimensionName)) {
        return {
            name: dimensionName,
            status: "match",
            message: "volatile dimension ignored",
            evidence_ids: uniqueStrings((_a = options.evidence_ids) !== null && _a !== void 0 ? _a : []),
        };
    }
    var status = comparisonIncompleteStatus(expected, actual, options);
    var resultEvidenceIds = uniqueStrings((_b = options.evidence_ids) !== null && _b !== void 0 ? _b : []);
    if (status !== null) {
        return {
            name: dimensionName,
            status: status,
            message: status === "truncated"
                ? "evidence was truncated"
                : "evidence completeness is unknown",
            evidence_ids: resultEvidenceIds,
        };
    }
    if (expected === undefined && actual === undefined) {
        return {
            name: dimensionName,
            status: "unknown",
            message: "both expected and actual are undefined",
            evidence_ids: resultEvidenceIds,
        };
    }
    if (expected === undefined || actual === undefined) {
        return {
            name: dimensionName,
            status: "unknown",
            message: "one side has no observed value",
            evidence_ids: resultEvidenceIds,
        };
    }
    // Semantic comparison for structured objects
    if (typeof expected === "object" && typeof actual === "object") {
        var expectedJson = JSON.stringify(sortKeys(expected));
        var actualJson = JSON.stringify(sortKeys(actual));
        if (expectedJson === actualJson) {
            return {
                name: dimensionName,
                status: "match",
                message: "",
                evidence_ids: resultEvidenceIds,
            };
        }
        return {
            name: dimensionName,
            status: "mismatch",
            message: "semantic content differs",
            evidence_ids: resultEvidenceIds,
        };
    }
    // Primitive comparison
    if (expected === actual) {
        return {
            name: dimensionName,
            status: "match",
            message: "",
            evidence_ids: resultEvidenceIds,
        };
    }
    return {
        name: dimensionName,
        status: "mismatch",
        message: "expected ".concat(JSON.stringify(expected), ", got ").concat(JSON.stringify(actual)),
        evidence_ids: resultEvidenceIds,
    };
}
/** Recursively sort object keys for deterministic comparison. */
function sortKeys(value) {
    if (value === null || typeof value !== "object")
        return value;
    if (Array.isArray(value))
        return value.map(sortKeys);
    if (!isRecord(value))
        return value;
    return Object.fromEntries(Object.keys(value)
        .sort()
        .map(function (key) { return [key, sortKeys(value[key])]; }));
}
/**
 * Evaluate a trust gate for one scenario by comparing expected
 * evidence against the actual captured run.
 */
function evaluateTrustGate(contract, expectedEvidence, actualEvidence, options) {
    var _a;
    if (options === void 0) { options = {}; }
    var dimensionResults = [];
    var firstDivergence = null;
    var expectedView = evidenceView(expectedEvidence);
    var actualView = evidenceView(actualEvidence);
    for (var _i = 0, _b = contract.dimensions; _i < _b.length; _i++) {
        var dim = _b[_i];
        if (!dim.required)
            continue;
        var expectedValue = expectedView.values[dim.name];
        var actualValue = actualView.values[dim.name];
        var result = compareDimension(dim.name, expectedValue, actualValue, __assign(__assign({}, options), { expected_status: statusForDimension(expectedView, dim.name), actual_status: statusForDimension(actualView, dim.name), evidence_ids: uniqueStrings(__spreadArray(__spreadArray([], actualView.evidence_ids, true), expectedView.evidence_ids, true)) }));
        dimensionResults.push(result);
        if (result.status === "mismatch" && firstDivergence === null) {
            firstDivergence = {
                dimension: dim.name,
                evidence_id: (_a = result.evidence_ids[0]) !== null && _a !== void 0 ? _a : "unknown",
                message: result.message,
            };
        }
    }
    var hasFail = dimensionResults.some(function (r) { return r.status === "mismatch" || r.status === "truncated"; });
    var hasUnknown = dimensionResults.some(function (r) { return r.status === "unknown"; });
    var verdict = hasFail
        ? "fail"
        : hasUnknown
            ? "unknown"
            : "pass";
    return exports.trustGateResultSchema.parse({
        scenario_id: contract.scenario_id,
        verdict: verdict,
        dimension_results: dimensionResults,
        first_divergence: firstDivergence,
    });
}
/**
 * Evaluate trust gates for all scenarios in a conformance package.
 * Rejects runs that differ in required dimensions. Unknown/truncated
 * evidence is never treated as equivalence.
 */
function evaluatePackageTrustGates(pkg, actualEvidence, options) {
    var _a, _b;
    if (options === void 0) { options = {}; }
    var results = [];
    var _loop_1 = function (contract) {
        var expected = pkg.expected_evidence.find(function (e) { return e.scenario_id === contract.scenario_id; });
        if (expected === undefined)
            throw new TypeError("Parsed conformance package is missing expected evidence for ".concat(contract.scenario_id));
        var expectedEvidence = (_a = expected.envelopes[0]) !== null && _a !== void 0 ? _a : {};
        var actual = (_b = actualEvidence[contract.scenario_id]) !== null && _b !== void 0 ? _b : {};
        var result = evaluateTrustGate(contract, expectedEvidence, actual, options);
        results.push(result);
    };
    for (var _i = 0, _c = pkg.verifier_contracts; _i < _c.length; _i++) {
        var contract = _c[_i];
        _loop_1(contract);
    }
    return results;
}
