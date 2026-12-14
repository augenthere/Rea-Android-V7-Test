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
exports.createElectronEvidence = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
/** Create Evidence for one Electron observation. */
var createElectronEvidence = function (operation, input, result, provider) {
    return (0, evidence_js_1.createEvidence)(undefined, provider, {
        predicateType: operation === "list_electron_targets"
            ? "rea.electron-target-list"
            : "rea.electron-page-inspection",
        operation: operation,
        parameters: parameters(input),
        result: result,
        confidence: "observed",
        authority: "external-service",
        environment: "target" in result
            ? {
                id: "".concat(result.browser.product, "@").concat(result.browser.revision),
                platform: "unknown",
                architecture: "unknown",
                isolation: "none",
            }
            : null,
        limitations: __spreadArray(__spreadArray([], result.limitations, true), ("target" in result
            ? ["Browser host platform and architecture were not observed."]
            : []), true),
    });
};
exports.createElectronEvidence = createElectronEvidence;
var parameters = function (input) { return (__assign({ cdp_endpoint: input.cdp_endpoint }, ("target_id" in input
    ? {
        target_id: input.target_id,
        observation_ms: input.observation_ms,
        include_script_sources: input.include_script_sources,
    }
    : {}))); };
