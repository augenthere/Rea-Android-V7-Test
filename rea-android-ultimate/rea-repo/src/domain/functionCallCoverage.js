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
exports.assessFunctionCallCoverage = exports.isCallerOnlyIncompleteCoverage = exports.combineFunctionRelationshipCoverage = void 0;
var relationshipCoverage_js_1 = require("./relationshipCoverage.js");
var canonicalOrdering_js_1 = require("./canonicalOrdering.js");
var callerCoveragePrefix = "Callers: ";
var calleeCoveragePrefix = "Callees: ";
/** Combine caller and callee read outcomes without losing either explanation. */
var combineFunctionRelationshipCoverage = function (callers, callees) {
    var reads = [
        { direction: "callers", coverage: callers },
        { direction: "callees", coverage: callees },
    ];
    var diagnostics = (0, canonicalOrdering_js_1.uniqueSorted)(reads.flatMap(function (_a) {
        var _b;
        var coverage = _a.coverage;
        return (_b = coverage === null || coverage === void 0 ? void 0 : coverage.diagnostics) !== null && _b !== void 0 ? _b : [];
    }));
    var details = diagnostics.length > 0 ? { diagnostics: diagnostics } : {};
    var callersLimited = (callers === null || callers === void 0 ? void 0 : callers.status) !== "complete";
    var calleesLimited = (callees === null || callees === void 0 ? void 0 : callees.status) !== "complete";
    var limited_directions = callersLimited
        ? calleesLimited
            ? ["callers", "callees"]
            : ["callers"]
        : ["callees"];
    var reasons = reads.flatMap(function (_a) {
        var direction = _a.direction, coverage = _a.coverage;
        var label = direction === "callers" ? callerCoveragePrefix : calleeCoveragePrefix;
        return (0, relationshipCoverage_js_1.relationshipCoverageLimitations)(coverage).map(function (reason) { return "".concat(label).concat(reason); });
    });
    if (reads.some(function (_a) {
        var coverage = _a.coverage;
        return coverage === undefined || coverage.status === "unknown";
    }))
        return __assign({ status: "unknown", reason: (0, canonicalOrdering_js_1.uniqueSorted)(reasons).join(" "), limited_directions: limited_directions }, details);
    if (reasons.length > 0)
        return __assign({ status: "partial", limitations: (0, canonicalOrdering_js_1.uniqueSorted)(reasons), limited_directions: limited_directions }, details);
    return __assign({ status: "complete" }, details);
};
exports.combineFunctionRelationshipCoverage = combineFunctionRelationshipCoverage;
/**
 * Forward searches depend on callee coverage. Preserve the historical
 * unknown-reason encoding when reading observations without explicit directions.
 */
var isCallerOnlyIncompleteCoverage = function (coverage) {
    if (coverage.status === "complete")
        return false;
    if (coverage.limited_directions !== undefined)
        return !coverage.limited_directions.some(function (direction) { return direction === "callees"; });
    return (coverage.status === "unknown" &&
        coverage.reason.startsWith(callerCoveragePrefix) &&
        !coverage.reason.includes(calleeCoveragePrefix));
};
exports.isCallerOnlyIncompleteCoverage = isCallerOnlyIncompleteCoverage;
/** Keep observed-set blockers separate from descriptive provider caveats. */
var assessFunctionCallCoverage = function (coverage, dossier) {
    var _a, _b;
    return ({
        blockers: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], (0, relationshipCoverage_js_1.relationshipCoverageLimitations)(coverage), true), ((_a = dossier.unresolved_calls) !== null && _a !== void 0 ? _a : []).map(function (_a) {
            var address = _a.address, reason = _a.reason;
            return "Unresolved call at ".concat(address, ": ").concat(reason);
        }), true)),
        diagnostics: (0, canonicalOrdering_js_1.uniqueSorted)((_b = coverage === null || coverage === void 0 ? void 0 : coverage.diagnostics) !== null && _b !== void 0 ? _b : []),
    });
};
exports.assessFunctionCallCoverage = assessFunctionCallCoverage;
