"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.projectProcessCliError = exports.compareProcessEvidenceFiles = exports.captureProcessScenarioFile = exports.isProcessCliFailure = void 0;
var zod_1 = require("zod");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../../domain/analysisErrorProjection.js");
var evidence_js_1 = require("../../domain/evidence.js");
var evidenceBundle_js_1 = require("../../domain/evidenceBundle.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var processTraceSpecification_js_1 = require("../../domain/process/processTraceSpecification.js");
var processScenario_js_1 = require("../../domain/process/processScenario.js");
var processComparison_js_1 = require("../../domain/process/processComparison.js");
var processCaptureParsing_js_1 = require("../../domain/process/processCaptureParsing.js");
var ProgressReporter_js_1 = require("../ProgressReporter.js");
var ProcessHarness_js_1 = require("../../process/capture/ProcessHarness.js");
var ProcessCaptureLifecycle_js_1 = require("../../process/capture/ProcessCaptureLifecycle.js");
var processEvidenceProvider_js_1 = require("../../domain/process/processEvidenceProvider.js");
var ProcessEvidence_js_1 = require("./ProcessEvidence.js");
var JsonFiles_js_1 = require("../JsonFiles.js");
var RegularFileRead_js_1 = require("../RegularFileRead.js");
/** Identify the process workflow's typed diagnostic result for CLI exit status. */
var isProcessCliFailure = function (value) {
    return typeof value === "object" &&
        value !== null &&
        "error" in value &&
        value.error === "Process command failed" &&
        "category" in value &&
        typeof value.category === "string" &&
        "message" in value &&
        typeof value.message === "string";
};
exports.isProcessCliFailure = isProcessCliFailure;
/** Capture one JSON scenario through the shared process harness and Evidence contract. */
var captureProcessScenarioFile = function (path_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1], args_1, true), void 0, function (path, environment, signal) {
        var input, parsed, progress, resourceScope, captured, cause_1, cause_2;
        if (environment === void 0) { environment = process.env; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 7, , 8]);
                    return [4 /*yield*/, readJson(path, "capture_process_scenario", signal)];
                case 1:
                    input = _a.sent();
                    parsed = processScenario_js_1.processScenarioSchema.safeParse(input);
                    if (!parsed.success)
                        throw (0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("capture_process_scenario", parsed.error.issues, input, { cause: parsed.error });
                    progress = (0, ProgressReporter_js_1.createProgressReporter)(function (update) { return __awaiter(void 0, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            process.stderr.write("".concat(JSON.stringify({ rea_progress: update }), "\n"));
                            return [2 /*return*/];
                        });
                    }); }, { minimumIntervalMs: 100 });
                    resourceScope = new ProcessCaptureLifecycle_js_1.ProcessCaptureResourceScope();
                    return [4 /*yield*/, (0, ProcessHarness_js_1.captureProcessScenario)(parsed.data, signal, process.platform, environment, undefined, undefined, progress, resourceScope)];
                case 2:
                    captured = _a.sent();
                    _a.label = 3;
                case 3:
                    _a.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, resourceScope.close()];
                case 4:
                    _a.sent();
                    return [3 /*break*/, 6];
                case 5:
                    cause_1 = _a.sent();
                    if (!captured.ok)
                        return [2 /*return*/, cliAnalysisError(captured.error)];
                    throw cause_1;
                case 6:
                    if (!captured.ok)
                        return [2 /*return*/, cliAnalysisError(captured.error)];
                    return [2 /*return*/, (0, ProcessEvidence_js_1.createProcessCaptureEvidence)(parsed.data, captured.value)];
                case 7:
                    cause_2 = _a.sent();
                    if (cause_2 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                        throw cause_2;
                    return [2 /*return*/, (0, exports.projectProcessCliError)(cause_2)];
                case 8: return [2 /*return*/];
            }
        });
    });
};
exports.captureProcessScenarioFile = captureProcessScenarioFile;
/** Compare two capture Evidence files and emit derived comparison Evidence. */
var compareProcessEvidenceFiles = function (leftPath, rightPath, traceSpecPath, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var left, _a, right, _b, traceSpecification, _c, _d, comparison, cause_3;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                _e.trys.push([0, 6, , 7]);
                _a = parseCaptureEvidence;
                return [4 /*yield*/, readJson(leftPath, "compare_process_captures", signal)];
            case 1:
                left = _a.apply(void 0, [_e.sent(), "left"]);
                _b = parseCaptureEvidence;
                return [4 /*yield*/, readJson(rightPath, "compare_process_captures", signal)];
            case 2:
                right = _b.apply(void 0, [_e.sent(), "right"]);
                if (!(traceSpecPath === undefined)) return [3 /*break*/, 3];
                _c = undefined;
                return [3 /*break*/, 5];
            case 3:
                _d = parseTraceSpecification;
                return [4 /*yield*/, readJson(traceSpecPath, "compare_process_captures", signal)];
            case 4:
                _c = _d.apply(void 0, [_e.sent()]);
                _e.label = 5;
            case 5:
                traceSpecification = _c;
                comparison = traceSpecification === undefined
                    ? (0, processComparison_js_1.compareProcessCaptures)(left.capture, right.capture)
                    : (0, processComparison_js_1.compareProcessCaptures)(left.capture, right.capture, {
                        traceSpecification: traceSpecification,
                    });
                return [2 /*return*/, (0, evidence_js_1.createEvidence)(undefined, processEvidenceProvider_js_1.PROCESS_PROVIDER, {
                        predicateType: "rea.process-comparison",
                        operation: "compare_process_captures",
                        parameters: __assign({ left_evidence_id: left.id, right_evidence_id: right.id, left_normalization: left.capture.normalization, right_normalization: right.capture.normalization }, (traceSpecification === undefined
                            ? {}
                            : { trace_spec: jsonValue_js_1.jsonValueSchema.parse(traceSpecification) })),
                        result: jsonValue_js_1.jsonValueSchema.parse(comparison),
                        confidence: "derived",
                        authority: "analyst-inference",
                        limitations: comparison.limitations,
                        locations: __spreadArray(__spreadArray([], left.locations, true), right.locations, true),
                        evidenceLinks: [left.id, right.id],
                    })];
            case 6:
                cause_3 = _e.sent();
                if (cause_3 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                    throw cause_3;
                return [2 /*return*/, (0, exports.projectProcessCliError)(cause_3)];
            case 7: return [2 /*return*/];
        }
    });
}); };
exports.compareProcessEvidenceFiles = compareProcessEvidenceFiles;
var parseCaptureEvidence = function (input, side) {
    var evidence;
    try {
        evidence = (0, evidence_js_1.parseEvidence)(input);
    }
    catch (cause) {
        if (cause instanceof zod_1.z.ZodError)
            throw new analysisErrorCore_js_1.AnalysisInputError("compare_process_captures", { cause: cause }, (0, inputIssueProjection_js_1.projectInputIssues)(cause.issues, input));
        throw invalidCaptureEvidence(cause);
    }
    if (evidence.operation !== "capture_process_scenario" ||
        evidence.predicate_type !== "rea.process-capture") {
        throw new ProcessCliFailure("invalid_input", "Capture evidence is not from the current process-capture workflow. Create new capture evidence, then try again.");
    }
    if (!(0, processEvidenceProvider_js_1.isProcessEvidenceProvider)(evidence.provider))
        throw new analysisErrorCore_js_1.AnalysisInputError("compare_process_captures", undefined, [
            {
                path: [side, "provider"],
                reason: "invalid_value",
                message: "The ".concat(side, " Evidence provider ").concat(evidence.provider.id, " v").concat(evidence.provider.version, " (").concat(evidence.provider.name, ") is not the current or supported legacy ").concat(processEvidenceProvider_js_1.PROCESS_PROVIDER.id, " v").concat(processEvidenceProvider_js_1.PROCESS_PROVIDER.version, " process capture provider."),
            },
        ]);
    try {
        return {
            id: evidence.evidence_id,
            capture: (0, processCaptureParsing_js_1.parseProcessCapture)(evidence.normalized_result),
            locations: evidence.locations,
        };
    }
    catch (cause) {
        throw invalidCaptureEvidence(cause);
    }
};
var parseTraceSpecification = function (input) {
    var parsed = processTraceSpecification_js_1.processTraceSpecificationSchema.safeParse(input);
    if (parsed.success)
        return parsed.data;
    // Match the MCP boundary: the operation name and a trace_spec-rooted path.
    throw new analysisErrorCore_js_1.AnalysisInputError("compare_process_captures", { cause: parsed.error }, (0, inputIssueProjection_js_1.projectInputIssues)(parsed.error.issues, input).map(function (issue) { return (__assign(__assign({}, issue), { path: __spreadArray(["trace_spec"], issue.path, true) })); }));
};
var invalidCaptureEvidence = function (cause) {
    return new ProcessCliFailure("invalid_input", "Capture evidence is malformed (".concat((0, evidenceBundle_js_1.describeValidationFailure)(cause), "). Create new capture evidence, then try again."));
};
var readJson = function (path, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var loaded, detail;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
                return [4 /*yield*/, (0, JsonFiles_js_1.readJsonFile)(path, signal).catch(function (cause) {
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true &&
                            !(cause instanceof RegularFileRead_js_1.RegularFileCleanupFailure))
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause });
                        throw cause;
                    })];
            case 1:
                loaded = _a.sent();
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
                if (loaded.ok)
                    return [2 /*return*/, loaded.value];
                if (loaded.error._tag !== "EvidenceFileError")
                    throw loaded.error;
                detail = (0, evidenceBundle_js_1.describeValidationFailure)(loaded.error.cause);
                throw new ProcessCliFailure("invalid_input", loaded.error.reason === "invalid-json"
                    ? "Process input file is not valid UTF-8 JSON: ".concat(path, " (").concat(detail, "). Repair the file, then try again.")
                    : "Process input file could not be read: ".concat(path, " (").concat(detail, "). Check the reported filesystem constraint and retry."));
        }
    });
}); };
var ProcessCliFailure = /** @class */ (function (_super) {
    __extends(ProcessCliFailure, _super);
    function ProcessCliFailure(category, userMessage) {
        var _this = _super.call(this, userMessage) || this;
        _this.category = category;
        _this.userMessage = userMessage;
        return _this;
    }
    return ProcessCliFailure;
}(Error));
var cliAnalysisError = function (error) { return (__assign({ error: "Process command failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(error))); };
/** Preserve typed failures and local diagnostics at the process CLI boundary. */
var projectProcessCliError = function (cause) {
    if (cause instanceof ProcessCliFailure)
        return {
            error: "Process command failed",
            category: cause.category,
            message: cause.userMessage,
        };
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cliAnalysisError(cause);
    return {
        error: "Process command failed",
        category: "execution_failure",
        message: "Process command could not complete: ".concat((0, evidenceBundle_js_1.describeValidationFailure)(cause)),
    };
};
exports.projectProcessCliError = projectProcessCliError;
