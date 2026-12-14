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
exports.createElectronActiveEvidence = void 0;
var canonicalDigest_js_1 = require("../../domain/canonicalDigest.js");
var evidence_js_1 = require("../../domain/evidence.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
/** Commit the selected Electron experiment and its observed result. */
var createElectronActiveEvidence = function (input, result, provider) {
    return (0, evidence_js_1.createEvidence)(undefined, provider, {
        predicateType: "rea.electron-active-scenario",
        operation: "capture_electron_scenario",
        parameters: parameters(input),
        result: jsonValue_js_1.jsonValueSchema.parse(result),
        confidence: "observed",
        authority: "controlled-replay",
        environment: {
            id: "".concat(result.application.electron_version, "@unknown"),
            platform: "unknown",
            architecture: "unknown",
            isolation: "none",
        },
        limitations: __spreadArray(__spreadArray([], result.limitations, true), [
            "Application host platform and architecture were not observed.",
        ], false),
    });
};
exports.createElectronActiveEvidence = createElectronActiveEvidence;
var parameters = function (input) {
    var scenario = jsonValue_js_1.jsonObjectSchema.parse(input);
    return __assign(__assign({}, scenario), { scenario_sha256: (0, canonicalDigest_js_1.digestCanonicalValue)(scenario, "Electron scenario") });
};
