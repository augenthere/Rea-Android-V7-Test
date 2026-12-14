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
exports.unavailableStaticEvidence = exports.staticInferenceEvidence = exports.astObservationEvidence = exports.artifactObservationEvidence = void 0;
var EXTRACTOR = {
    name: "rea-javascript-artifact-reconstruction",
    version: "1",
    executable_sha256: null,
};
/** Exact artifact-byte evidence for one safely inventoried local file. */
var artifactObservationEvidence = function (input) {
    var _a;
    return ({
        authority: "artifact-bytes",
        state: "observed",
        confidence: "exact",
        artifact: artifactReference(input.sha256),
        location: {
            available: true,
            value: { kind: "artifact-path", path: input.path },
        },
        extractor: __assign(__assign({}, EXTRACTOR), { operation: input.operation }),
        coverage: input.coverage,
        limitations: __spreadArray([], ((_a = input.limitations) !== null && _a !== void 0 ? _a : []), true),
        evidence_ids: [],
    });
};
exports.artifactObservationEvidence = artifactObservationEvidence;
/** Exact AST syntax evidence with an actionable source range. */
var astObservationEvidence = function (input) {
    var _a;
    var limitations = __spreadArray(__spreadArray([], ((_a = input.limitations) !== null && _a !== void 0 ? _a : []), true), (input.coverage.status === "complete"
        ? []
        : [
            "AST coverage is incomplete; omitted or dynamic facts must not be interpreted as absence.",
        ]), true);
    return {
        authority: "ast-static-analysis",
        state: "observed",
        confidence: "exact",
        artifact: artifactReference(input.sha256),
        location: {
            available: true,
            value: __assign({ kind: "source-range", source: input.path }, input.range),
        },
        extractor: __assign(__assign({}, EXTRACTOR), { operation: input.operation }),
        coverage: input.coverage,
        limitations: limitations,
        evidence_ids: [],
    };
};
exports.astObservationEvidence = astObservationEvidence;
/** Explicit static relationship inference; never promoted to observation. */
var staticInferenceEvidence = function (input) {
    var _a, _b;
    return ({
        authority: "static-relationship-inference",
        state: "inferred",
        confidence: (_a = input.confidence) !== null && _a !== void 0 ? _a : "high",
        artifact: artifactReference(input.sha256),
        location: input.range === undefined
            ? { available: true, value: { kind: "artifact-path", path: input.path } }
            : {
                available: true,
                value: __assign({ kind: "source-range", source: input.path }, input.range),
            },
        extractor: __assign(__assign({}, EXTRACTOR), { operation: input.operation }),
        coverage: input.coverage,
        limitations: __spreadArray([
            "Static syntax does not prove that this relationship executes at runtime."
        ], ((_b = input.limitations) !== null && _b !== void 0 ? _b : []), true),
        evidence_ids: [],
    });
};
exports.staticInferenceEvidence = staticInferenceEvidence;
/** Unavailable static fact with the authority of its applicable processing phase. */
var unavailableStaticEvidence = function (input) {
    var _a;
    return ({
        authority: input.authority,
        state: "unavailable",
        confidence: "unknown",
        artifact: artifactReference(input.sha256),
        location: {
            available: true,
            value: { kind: "artifact-path", path: input.path },
        },
        extractor: __assign(__assign({}, EXTRACTOR), { operation: input.operation }),
        coverage: input.coverage,
        limitations: __spreadArray([input.limitation], ((_a = input.limitations) !== null && _a !== void 0 ? _a : []), true),
        evidence_ids: [],
    });
};
exports.unavailableStaticEvidence = unavailableStaticEvidence;
var artifactReference = function (sha256) { return ({
    available: true,
    artifact_id: "art_".concat(sha256),
    sha256: sha256,
}); };
