"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseActiveElectronCapture = void 0;
var node_path_1 = require("node:path");
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var localPath_js_1 = require("../localPath.js");
var zod_1 = require("zod");
var javascriptRuntimeReconciliationInputValidation_js_1 = require("./javascriptRuntimeReconciliationInputValidation.js");
var browserCompleteness_js_1 = require("../browserCompleteness.js");
var electronActiveObservation_js_1 = require("./electronActiveObservation.js");
/** Parse active Electron Evidence as a bounded, target-only runtime capture. */
var parseActiveElectronCapture = function (evidence) {
    assertIdentity(evidence);
    var result = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(function (value) { return electronActiveObservation_js_1.electronActiveObservationResultSchema.parse(value); }, evidence.normalized_result, ["normalized_result"]);
    var parameters = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(function (value) {
        return zod_1.z
            .object({
            application_path: absolutePathSchema,
            application_root: absolutePathSchema,
        })
            .passthrough()
            .parse(value);
    }, evidence.parameters, ["parameters"]);
    if (result.application.application_path !== parameters.application_path ||
        !(0, localPath_js_1.isPathWithinRoot)(parameters.application_root, result.application.application_path))
        throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(["normalized_result", "application", "application_path"], "Active Electron Evidence application path disagrees with its configured root");
    return {
        kind: "electron-active",
        evidence: evidence,
        inspection: normalizeInspection(result),
        captureSha256: (0, canonicalDigest_js_1.digestCanonicalValue)(result, "Runtime reconciliation"),
        scriptsCompleteWithinScope: false,
    };
};
exports.parseActiveElectronCapture = parseActiveElectronCapture;
var absolutePathSchema = zod_1.z.string().min(1).refine(node_path_1.isAbsolute);
var assertIdentity = function (evidence) {
    if (evidence.operation !== "capture_electron_scenario" ||
        evidence.predicate_type !== "rea.electron-active-scenario" ||
        evidence.provider.id !== "rea-playwright-electron-active" ||
        evidence.provider.name !==
            "REA Playwright active Electron observation provider" ||
        evidence.provider.version !== "1" ||
        evidence.authority !== "controlled-replay" ||
        evidence.confidence !== "observed")
        throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)([], "Evidence does not match the supported capture_electron_scenario contract");
};
var normalizeInspection = function (result) { return ({
    target: {
        target_id: "electron-active:".concat((0, canonicalDigest_js_1.digestCanonicalValue)(result.application.application_path, "Runtime reconciliation").slice(0, 32)),
        type: "electron-application",
        title: result.application.application_path,
        attached: true,
        file_path: result.application.application_path,
    },
    frames: [],
    scripts: { items: [] },
    workers: [],
    completeness: (0, browserCompleteness_js_1.classifyBrowserCompleteness)({
        policyFilteredSections: new Set(),
        attachLimitedSections: new Set(),
        truncatedSections: new Set(),
        unavailableSections: new Set([
            "frames",
            "scripts",
            "script_sources",
            "workers",
        ]),
        excluded: [],
        droppedEvents: {
            scripts: 0,
            network_requests: 0,
            console_events: 0,
            websocket_connections: 0,
            websocket_frames: 0,
            webmcp_tools: 0,
            timeline_events: 0,
        },
    }),
}); };
