"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProcessCaptureEvidence = void 0;
var node_path_1 = require("node:path");
var evidence_js_1 = require("../../domain/evidence.js");
var processEvidenceProvider_js_1 = require("../../domain/process/processEvidenceProvider.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
/** Project one process scenario into secret-free Evidence parameters. */
var processEvidenceParameters = function (scenario, platform) { return ({
    executable_name: (platform === "win32" ? node_path_1.win32 : node_path_1.posix).basename(scenario.executable),
    argument_count: scenario.arguments.length,
    event_count: scenario.events.length,
    filesystem_observation_path_count: scenario.filesystem_observation_paths.length,
    normalization: scenario.normalization,
}); };
/** Create one canonical observed process capture Evidence record. */
var createProcessCaptureEvidence = function (scenario, capture) {
    return (0, evidence_js_1.createEvidence)(undefined, processEvidenceProvider_js_1.PROCESS_PROVIDER, {
        predicateType: "rea.process-capture",
        operation: "capture_process_scenario",
        parameters: processEvidenceParameters(scenario, capture.manifest.platform),
        result: jsonValue_js_1.jsonValueSchema.parse(capture),
        confidence: "observed",
        authority: "controlled-replay",
        environment: {
            id: "".concat(capture.manifest.platform, "-").concat(capture.manifest.architecture),
            platform: capture.manifest.platform,
            architecture: capture.manifest.architecture,
            isolation: "process",
        },
        limitations: capture.limitations,
    });
};
exports.createProcessCaptureEvidence = createProcessCaptureEvidence;
