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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
exports.exportWebScriptsValidated = exports.exportWebScripts = void 0;
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var PublishWebScripts_js_1 = require("../browser/assets/PublishWebScripts.js");
var ScriptCaptureAdapters_js_1 = require("../browser/assets/ScriptCaptureAdapters.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidence_js_1 = require("../domain/evidence.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var safeJson_js_1 = require("../domain/safeJson.js");
var webScriptExport_js_1 = require("../domain/webScriptExport.js");
var webScriptExportError_js_1 = require("../domain/webScriptExportError.js");
var InvestigationProviders_js_1 = require("./InvestigationProviders.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var OPERATION = "export_web_scripts";
/** Export one local capture through the shared CLI/MCP application workflow. */
var exportWebScripts = function (rawInput_1, resources_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([rawInput_1, resources_1], args_1, true), void 0, function (rawInput, resources, options) {
        var input;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            input = webScriptExport_js_1.exportWebScriptsInputSchema.safeParse(rawInput);
            return [2 /*return*/, input.success
                    ? (0, exports.exportWebScriptsValidated)(input.data, resources, options)
                    : (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, input.error.issues, rawInput))];
        });
    });
};
exports.exportWebScripts = exportWebScripts;
/** Publish input already parsed by a named adapter contract. */
var exportWebScriptsValidated = function (input_1, resources_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([input_1, resources_1], args_1, true), void 0, function (input, resources, options) {
        var prepared, _a, bytes, loaded, sha256, result, cause_1;
        var _b, _c;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (!(0, node_path_1.isAbsolute)(input.capture_path) || !(0, node_path_1.isAbsolute)(input.output_directory))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                {
                                    path: [],
                                    reason: "invalid_format",
                                    message: "capture_path and output_directory must be absolute filesystem paths on this host.",
                                },
                            ]))];
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 4, , 5]);
                    (_b = options.signal) === null || _b === void 0 ? void 0 : _b.throwIfAborted();
                    return [4 /*yield*/, prepareCapture(input.capture_path, resources, options.signal)];
                case 2:
                    prepared = _d.sent();
                    if (!prepared.ok)
                        return [2 /*return*/, prepared];
                    _a = prepared.value, bytes = _a.bytes, loaded = _a.loaded;
                    (_c = options.signal) === null || _c === void 0 ? void 0 : _c.throwIfAborted();
                    sha256 = (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
                    return [4 /*yield*/, (0, PublishWebScripts_js_1.publishWebScripts)(input, loaded, sha256, __assign({ resources: resources }, (options.signal === undefined ? {} : { signal: options.signal })))];
                case 3:
                    result = _d.sent();
                    return [2 /*return*/, (0, result_js_1.ok)((0, evidence_js_1.createEvidence)({ path: input.capture_path, sha256: sha256, format: "file" }, InvestigationProviders_js_1.WEB_SCRIPT_EXPORT_PROVIDER, {
                            predicateType: "rea.web-script-export",
                            operation: OPERATION,
                            parameters: {
                                capture_path: input.capture_path,
                                output_directory: input.output_directory,
                            },
                            result: jsonValue_js_1.jsonValueSchema.parse(result),
                            rawResult: null,
                            confidence: "derived",
                            authority: "historical-reference",
                            limitations: result.limitations,
                            locations: [{ kind: "artifact-path", path: result.manifest.path }],
                            evidenceLinks: loaded.sourceEvidenceId === null ? [] : [loaded.sourceEvidenceId],
                        }))];
                case 4:
                    cause_1 = _d.sent();
                    return [2 /*return*/, (0, result_js_1.err)(mapExportFailure(cause_1, input, options.signal))];
                case 5: return [2 /*return*/];
            }
        });
    });
};
exports.exportWebScriptsValidated = exportWebScriptsValidated;
var prepareCapture = function (path, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var read, cleanup, loaded, primary;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, resources.run(function () { return readCapture(path, resources, signal); })];
            case 1:
                read = _a.sent();
                if (!read.ok)
                    return [2 /*return*/, read];
                cleanup = read.value.cleanup;
                loaded = parseCapture(read.value.bytes, cleanup === undefined || cleanup.incomplete
                    ? undefined
                    : { cause: cleanup.cause });
                if (!loaded.ok)
                    return [2 /*return*/, (0, result_js_1.err)((cleanup === null || cleanup === void 0 ? void 0 : cleanup.incomplete) === true
                            ? incompleteCaptureCleanup(loaded.error, path, cleanup)
                            : loaded.error)];
                if (cleanup !== undefined) {
                    primary = new webScriptExportError_js_1.WebScriptExportError("io", path, "Capture handle close failed: ".concat(cleanup.reason), { cause: cleanup.cause });
                    return [2 /*return*/, (0, result_js_1.err)(cleanup.incomplete
                            ? incompleteCaptureCleanup(primary, path, cleanup)
                            : primary)];
                }
                return [2 /*return*/, (0, result_js_1.ok)({ bytes: read.value.bytes, loaded: loaded.value })];
        }
    });
}); };
var mapExportFailure = function (cause, input, signal) {
    if (cause instanceof webScriptExportError_js_1.WebScriptExportError)
        return cause;
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined)
        return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(new webScriptExportError_js_1.WebScriptExportError(cause.reason, input.output_directory, cause.message, { cause: cause }), new providerCleanupError_js_1.ProviderCleanupError(InvestigationProviders_js_1.WEB_SCRIPT_EXPORT_PROVIDER.id, cause.cleanup.resources, { reason: cause.cleanup.reason }, { cause: cause, operation: OPERATION }), OPERATION);
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, { cause: cause });
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        return new webScriptExportError_js_1.WebScriptExportError(cause.reason, input.output_directory, cause.message, { cause: cause });
    if (cause instanceof zod_1.z.ZodError)
        return new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, cause.message, { cause: cause });
    if (cause instanceof Error &&
        "code" in cause &&
        typeof cause.code === "string")
        return new webScriptExportError_js_1.WebScriptExportError("io", "".concat(input.capture_path, " \u2192 ").concat(input.output_directory), cause.message, { cause: cause });
    return new providerAdapterError_js_1.ProviderAdapterError(InvestigationProviders_js_1.WEB_SCRIPT_EXPORT_PROVIDER.id, OPERATION, {
        cause: cause,
        diagnostics: {
            capture_path: input.capture_path,
            output_directory: input.output_directory,
            error_name: cause instanceof Error ? cause.name : "UnknownError",
            error_message: cause instanceof Error
                ? cause.message
                : typeof cause === "string"
                    ? cause
                    : "Unknown script export failure",
        },
    });
};
/**
 * Read the caller-selected capture. A missing, non-file or unreadable
 * selection is a caller or host-permission failure, not an export failure.
 */
var readCapture = function (path, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, cause_2, retry, cleanup, primary;
    var _b;
    var _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                _e.trys.push([0, 2, , 5]);
                _a = result_js_1.ok;
                _b = {};
                return [4 /*yield*/, (0, RegularFileRead_js_1.readRegularFile)(path, { signal: signal })];
            case 1: return [2 /*return*/, _a.apply(void 0, [(_b.bytes = _e.sent(), _b)])];
            case 2:
                cause_2 = _e.sent();
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true && cause_2 === signal.reason)
                    return [2 /*return*/, (0, result_js_1.err)(captureReadFailure(path, cause_2, signal))];
                if (!(cause_2 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)) return [3 /*break*/, 4];
                return [4 /*yield*/, (0, RegularFileRead_js_1.retryRegularFileCleanup)(cause_2, resources, signal)];
            case 3:
                retry = _e.sent();
                cleanup = {
                    reason: (_d = (_c = retry.cleanup) === null || _c === void 0 ? void 0 : _c.reason) !== null && _d !== void 0 ? _d : errorMessage(cause_2.cleanupCause),
                    incomplete: retry.cleanup !== undefined,
                    cause: cause_2.cleanupCause,
                };
                if (retry.outcome.kind === "completed")
                    return [2 /*return*/, (0, result_js_1.ok)({ bytes: retry.outcome.value, cleanup: cleanup })];
                primary = captureReadFailure(path, retry.outcome.cause, signal, retry.cleanup === undefined ? { cause: cause_2.cleanupCause } : undefined);
                return [2 /*return*/, (0, result_js_1.err)(retry.cleanup === undefined
                        ? primary
                        : incompleteCaptureCleanup(primary, path, cleanup))];
            case 4: return [2 /*return*/, (0, result_js_1.err)(captureReadFailure(path, cause_2, signal))];
            case 5: return [2 /*return*/];
        }
    });
}); };
var captureReadFailure = function (path, cause, signal, closeFailure) {
    var causeWithClose = closeFailure === undefined
        ? cause
        : new AggregateError([cause, closeFailure.cause], "Capture read and file-handle close both failed", { cause: cause });
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, { cause: causeWithClose });
    var code = cause instanceof Error && "code" in cause ? String(cause.code) : "";
    if (code === "EACCES" || code === "EPERM")
        return new analysisErrorCore_js_1.AnalysisAccessDeniedError(OPERATION, path, code, {
            cause: causeWithClose,
        });
    if (cause instanceof RegularFile_js_1.NonRegularFileReadError ||
        cause instanceof RegularFile_js_1.RegularFileChangedError ||
        code === "ENOENT" ||
        code === "ENOTDIR" ||
        code === "EISDIR" ||
        code === "ENXIO")
        return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: causeWithClose }, [
            {
                path: ["capture_path"],
                reason: "invalid_value",
                message: cause instanceof RegularFile_js_1.NonRegularFileReadError && code !== "EISDIR"
                    ? cause.message
                    : code === "EISDIR"
                        ? "Selected capture is a directory, not a file: ".concat(path)
                        : "Selected capture could not be read (".concat(code, "): ").concat(path),
            },
        ]);
    if (code !== "")
        return new webScriptExportError_js_1.WebScriptExportError("io", path, errorMessage(cause), {
            cause: causeWithClose,
        });
    return new providerAdapterError_js_1.ProviderAdapterError(InvestigationProviders_js_1.WEB_SCRIPT_EXPORT_PROVIDER.id, OPERATION, {
        cause: causeWithClose,
        diagnostics: {
            capture_path: path,
            error_name: cause instanceof Error ? cause.name : "UnknownError",
            error_message: cause instanceof Error ? cause.message : String(cause),
        },
    });
};
var incompleteCaptureCleanup = function (primary, path, cleanup) {
    return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, new providerCleanupError_js_1.ProviderCleanupError(InvestigationProviders_js_1.WEB_SCRIPT_EXPORT_PROVIDER.id, [path], { reason: cleanup.reason }, { cause: cleanup.cause, operation: OPERATION }), OPERATION);
};
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
var parseCapture = function (bytes, closeFailure) {
    try {
        var text = new TextDecoder("utf-8", {
            fatal: true,
            ignoreBOM: true,
        }).decode(bytes);
        var json = (0, safeJson_js_1.safeParseJson)(text);
        if (!json.ok)
            throw new TypeError(json.error);
        return (0, result_js_1.ok)((0, ScriptCaptureAdapters_js_1.selectScriptCapture)(json.value));
    }
    catch (cause) {
        var causeWithClose = closeFailure === undefined
            ? cause
            : new AggregateError([cause, closeFailure.cause], "Capture parse and file-handle close both failed", { cause: cause });
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: causeWithClose }, [
            {
                path: ["capture_path"],
                reason: "invalid_format",
                message: cause instanceof Error
                    ? cause.message
                    : "Capture is not valid UTF-8 JSON evidence.",
            },
        ]));
    }
};
