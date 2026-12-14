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
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectScriptCapture = exports.SCRIPT_CAPTURE_ADAPTERS = void 0;
var browserObservationSchemas_js_1 = require("../../domain/browserObservationSchemas.js");
var browserScenarioCapture_js_1 = require("../../domain/browserScenarioCapture.js");
var evidence_js_1 = require("../../domain/evidence.js");
var PageScriptCapture_js_1 = require("./PageScriptCapture.js");
var ScenarioScriptCapture_js_1 = require("./ScenarioScriptCapture.js");
/** Built-in adapters; add capture formats here without changing the publisher. */
exports.SCRIPT_CAPTURE_ADAPTERS = [
    {
        operation: "inspect_web_page",
        parse: function (input) {
            var parsed = browserObservationSchemas_js_1.webPageInspectionSchema.safeParse(input);
            return parsed.success
                ? {
                    kind: "page-inspection",
                    completeness: parsed.data.completeness,
                    scripts: (0, PageScriptCapture_js_1.pageScripts)(parsed.data),
                    limitations: parsed.data.limitations,
                }
                : undefined;
        },
    },
    {
        operation: "capture_browser_scenario",
        parse: function (input) {
            var parsed = browserScenarioCapture_js_1.browserScenarioCaptureSchema.safeParse(input);
            return parsed.success
                ? {
                    kind: "browser-scenario",
                    completeness: parsed.data.completeness,
                    scripts: (0, ScenarioScriptCapture_js_1.scenarioScripts)(parsed.data),
                    limitations: parsed.data.limitations,
                }
                : undefined;
        },
    },
];
/** Reject unsupported/malformed captures and tampered Evidence before writing. */
var selectScriptCapture = function (raw, adapters) {
    var _a;
    if (adapters === void 0) { adapters = exports.SCRIPT_CAPTURE_ADAPTERS; }
    if (typeof raw === "object" &&
        raw !== null &&
        ("normalized_result" in raw || "evidence_id" in raw)) {
        var evidence_1 = (0, evidence_js_1.parseEvidence)(raw);
        var selected = (_a = adapters
            .find(function (_a) {
            var operation = _a.operation;
            return operation === evidence_1.operation;
        })) === null || _a === void 0 ? void 0 : _a.parse(evidence_1.normalized_result);
        if (selected !== undefined)
            return __assign(__assign({}, selected), { sourceEvidenceId: evidence_1.evidence_id });
    }
    else {
        for (var _i = 0, adapters_1 = adapters; _i < adapters_1.length; _i++) {
            var adapter = adapters_1[_i];
            var selected = adapter.parse(raw);
            if (selected !== undefined)
                return __assign(__assign({}, selected), { sourceEvidenceId: null });
        }
    }
    throw new TypeError("Expected a valid inspect_web_page or capture_browser_scenario capture, with retained script sources or response bytes. Evidence envelopes must have a matching operation and semantic identifier.");
};
exports.selectScriptCapture = selectScriptCapture;
