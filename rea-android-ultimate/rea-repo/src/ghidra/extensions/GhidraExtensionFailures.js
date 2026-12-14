"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ghidraExtensionFailure = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var GhidraExtensions_js_1 = require("./GhidraExtensions.js");
/** Preserve unsupported recovery separately from malformed or failed producers. */
var ghidraExtensionFailure = function (extensions, results, operation) {
    var _a;
    var reports = results;
    var invalid = (0, GhidraExtensions_js_1.validateGhidraExtensionResults)(extensions, reports);
    var failed = reports.find(function (value) { return value.status === "unsupported" || value.status === "failed"; });
    if (invalid === null && failed === undefined)
        return undefined;
    return invalid === null && (failed === null || failed === void 0 ? void 0 : failed.status) === "unsupported"
        ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("ghidra", operation, "".concat(failed.id, ": ").concat(failed.reason, ". Omit REA_GHIDRA_NATIVEAOT_JAR to continue ordinary native analysis."))
        : new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
            diagnostics: {
                reason: (_a = invalid !== null && invalid !== void 0 ? invalid : failed === null || failed === void 0 ? void 0 : failed.reason) !== null && _a !== void 0 ? _a : "Ghidra extension failed",
                analysis_extensions: jsonValue_js_1.jsonValueSchema.parse(reports),
            },
        });
};
exports.ghidraExtensionFailure = ghidraExtensionFailure;
