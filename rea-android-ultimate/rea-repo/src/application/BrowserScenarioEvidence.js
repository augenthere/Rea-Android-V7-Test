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
exports.createBrowserScenarioEvidence = void 0;
var canonicalDigest_js_1 = require("../domain/canonicalDigest.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var browserScenarioParameters = function (scenario) { return (__assign(__assign({}, jsonValue_js_1.jsonObjectSchema.parse(scenario)), { scenario_sha256: (0, canonicalDigest_js_1.digestCanonicalValue)(scenario, "Browser scenario") })); };
/** Create Evidence without retaining resolved scenario secret values. */
var createBrowserScenarioEvidence = function (scenario, capture, provider) {
    return (0, evidence_js_1.createEvidence)(undefined, provider, {
        predicateType: "rea.browser-scenario-capture",
        operation: "capture_browser_scenario",
        parameters: browserScenarioParameters(scenario),
        result: jsonValue_js_1.jsonValueSchema.parse(capture),
        confidence: "observed",
        authority: "controlled-replay",
        environment: {
            id: "".concat(capture.browser.product, "@").concat(capture.browser.version),
            platform: "unknown",
            architecture: "unknown",
            isolation: capture.browser.process_ownership === "provider-owned"
                ? "process"
                : "none",
        },
        limitations: __spreadArray(__spreadArray([], capture.limitations, true), [
            "Browser host platform and architecture were not observed.",
        ], false),
    });
};
exports.createBrowserScenarioEvidence = createBrowserScenarioEvidence;
