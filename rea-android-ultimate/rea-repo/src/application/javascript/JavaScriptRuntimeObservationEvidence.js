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
exports.createJavaScriptRuntimeObservationEvidence = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
/** Create deterministic Evidence for one passive Inspector operation. */
var createJavaScriptRuntimeObservationEvidence = function (operation, input, result, provider) {
    return (0, evidence_js_1.createEvidence)(undefined, provider, {
        predicateType: operation === "list_javascript_runtime_targets"
            ? "rea.javascript-runtime-target-list"
            : "rea.javascript-runtime-observation",
        operation: operation,
        parameters: parameters(input),
        result: result,
        rawResult: null,
        confidence: "observed",
        authority: "external-service",
        environment: {
            id: "".concat(result.runtime.product, "@").concat(result.runtime.protocol_version),
            platform: "unknown",
            architecture: "unknown",
            isolation: "none",
        },
        limitations: __spreadArray(__spreadArray([], result.limitations, true), [
            "Runtime host platform and architecture were not observed.",
        ], false),
    });
};
exports.createJavaScriptRuntimeObservationEvidence = createJavaScriptRuntimeObservationEvidence;
var parameters = function (input) { return (__assign({ inspector_endpoint: input.inspector_endpoint }, ("target_id" in input
    ? __assign(__assign({ target_id: input.target_id }, (input.runtime_kind === undefined
        ? {}
        : { runtime_kind: input.runtime_kind })), { observation_ms: input.observation_ms }) : {}))); };
