"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hopperLauncherFailureDiagnostic = exports.hopperLauncherReportedApplicationNotFound = exports.nativeHopperLaunchWasDenied = void 0;
var hopperStartupFailure_js_1 = require("../domain/hopperStartupFailure.js");
var LinuxPrivateDisplayDiagnostic_js_1 = require("./LinuxPrivateDisplayDiagnostic.js");
/** Recognize launcher stderr signatures only with complete, empty stdout. */
var hasCompleteLauncherOutput = function (outcome) {
    return outcome.output_closed &&
        !outcome.diagnostic_truncated &&
        outcome.stdout.text === "" &&
        outcome.stdout.bytes === 0 &&
        outcome.stdout.retained_bytes === 0;
};
/**
 * Hopper's native helper sends activate before its open-document Apple event.
 * Recognize its explicit authorization rejection. The launcher must separately
 * establish that caller arguments could not alter the generated AppleScript.
 * Other script errors, signals, and incomplete output leave ownership unknown.
 */
var nativeHopperLaunchWasDenied = function (outcome) {
    return outcome !== undefined &&
        outcome.exit_code === 2 &&
        outcome.signal === null &&
        hasCompleteLauncherOutput(outcome) &&
        /^Cannot launch Hopper!\r?\nNot authorized to send Apple events to [^\r\n]+\.\r?\n?$/u.test(outcome.stderr.text);
};
exports.nativeHopperLaunchWasDenied = nativeHopperLaunchWasDenied;
/**
 * Recognize the launcher's complete Spotlight diagnostic for actionable setup
 * guidance. Custom launchers may forward this report after a handoff, so the
 * report does not establish whether a document exists or release ownership.
 */
var hopperLauncherReportedApplicationNotFound = function (outcome) {
    return outcome !== undefined &&
        outcome.exit_code === 3 &&
        outcome.signal === null &&
        hasCompleteLauncherOutput(outcome) &&
        /^Hopper has not been found\.\r?\nPlease make sure that Spotlight is active in order for this tool to find Hopper's executable\.\r?\n?$/u.test(outcome.stderr.text);
};
exports.hopperLauncherReportedApplicationNotFound = hopperLauncherReportedApplicationNotFound;
/** Extract only a matching Linux adapter failure record. */
var hopperLauncherFailureDiagnostic = function (event) {
    var _a;
    var parsed = (0, LinuxPrivateDisplayDiagnostic_js_1.parseLinuxPrivateDisplayDiagnostic)(event.snapshot.stderr.text);
    if (!parsed.ok)
        return undefined;
    var expected = (_a = (0, hopperStartupFailure_js_1.hopperStartupFailure)(event.code)) === null || _a === void 0 ? void 0 : _a.code;
    return parsed.value.operation === "launch" &&
        parsed.value.status === "error" &&
        parsed.value.failure_code === expected
        ? parsed.value
        : undefined;
};
exports.hopperLauncherFailureDiagnostic = hopperLauncherFailureDiagnostic;
