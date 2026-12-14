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
exports.probeAdbPathExistence = exports.packageChangeRefusal = exports.runAdb = exports.runAdbCapture = exports.adbArguments = exports.adbCommandCapturedOutput = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var AdbShellOutput_js_1 = require("./AdbShellOutput.js");
var STDERR_EXCERPT_BYTES = 512;
/** Project parsed command-owner facts without reinterpreting the rejection. */
var adbCommandCapturedOutput = function (failure) { return (__assign(__assign(__assign({ stdout: failure.stdout, stderr: failure.stderr }, (failure.stdoutBytes === undefined
    ? {}
    : { stdout_bytes: failure.stdoutBytes })), (failure.stderrBytes === undefined
    ? {}
    : { stderr_bytes: failure.stderrBytes })), { exit_code: typeof failure.code === "number" ? failure.code : null, signal: failure.signal, truncated: failure.outputTruncated })); };
exports.adbCommandCapturedOutput = adbCommandCapturedOutput;
/** Parsed command failure owned by this adapter, separate from its public tag. */
var AdbProtocolError = /** @class */ (function (_super) {
    __extends(AdbProtocolError, _super);
    function AdbProtocolError(message, commandFailure, cause) {
        var _this = _super.call(this, message, { cause: cause }) || this;
        _this.commandFailure = commandFailure;
        return _this;
    }
    return AdbProtocolError;
}(analysisErrorCore_js_1.AnalysisProtocolError));
/** adb joins shell operands into a remote POSIX command; quote at that boundary. */
var quoteShellOperand = function (value) {
    return /^[A-Za-z0-9_./:=@+,-]+$/u.test(value)
        ? value
        : "'" + value.replaceAll("'", "'\\''") + "'";
};
var adbArguments = function (serial, arguments_) {
    var operands = arguments_[0] === "shell"
        ? __spreadArray(["shell"], arguments_.slice(1).map(quoteShellOperand), true) : __spreadArray([], arguments_, true);
    return serial === undefined ? operands : __spreadArray(["-s", serial], operands, true);
};
exports.adbArguments = adbArguments;
/** Run one bounded adb invocation and keep its exact failure shape. */
var runAdbCapture = function (operation, targetPath, binary, arguments_, limits, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, cause_1, failure, excerpt;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason }))];
                _b.label = 1;
            case 1:
                _b.trys.push([1, 3, , 4]);
                _a = result_js_1.ok;
                return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileBytes)(binary, arguments_, __assign({ timeout: limits.timeoutMs, maxBuffer: limits.maxOutputBytes, stopSignal: "SIGTERM" }, (signal === undefined ? {} : { signal: signal })))];
            case 2: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
            case 3:
                cause_1 = _b.sent();
                failure = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause_1);
                if (cause_1 instanceof ExecFileOutput_js_1.ExecFileOutputCancelledError)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign({ cause: cause_1.cause }, (failure === undefined
                            ? {}
                            : { capturedOutput: (0, exports.adbCommandCapturedOutput)(failure) }))))];
                if (failure === undefined)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("adb failed for ".concat(operation), { cause: cause_1 }))];
                if (failure.outputTruncated)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "adb output exceeded the ".concat(String(limits.maxOutputBytes), "-byte capture budget"), { max_output_bytes: limits.maxOutputBytes }, { cause: cause_1 }))];
                excerpt = failure.stderr.trim().slice(0, STDERR_EXCERPT_BYTES);
                if (/unauthorized/iu.test(excerpt))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, targetPath, excerpt, {
                            cause: cause_1,
                        }))];
                if (/device[^\n]*not found|device offline|still authorizing|more than one device/iu.test(excerpt))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, targetPath, excerpt, {
                            cause: cause_1,
                        }))];
                if (/No such file or directory|Permission denied|read: Permission denied/iu.test(excerpt))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, targetPath, excerpt, {
                            cause: cause_1,
                        }))];
                if (failure.killed)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisTimeoutError(operation, limits.timeoutMs, { cause: cause_1 }))];
                return [2 /*return*/, (0, result_js_1.err)(new AdbProtocolError(excerpt === ""
                        ? "adb exited with code ".concat(String(failure.code), " for ").concat(operation)
                        : excerpt, failure, cause_1))];
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.runAdbCapture = runAdbCapture;
/** Decode textual adb protocols after the shared byte capture and error boundary. */
var runAdb = function () {
    var arguments_ = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        arguments_[_i] = arguments[_i];
    }
    return __awaiter(void 0, void 0, void 0, function () {
        var captured;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, exports.runAdbCapture.apply(void 0, arguments_)];
                case 1:
                    captured = _a.sent();
                    if (!captured.ok)
                        return [2 /*return*/, captured];
                    return [2 /*return*/, (0, result_js_1.ok)({
                            stdout: captured.value.stdout.toString("utf8"),
                            stderr: captured.value.stderr.toString("utf8"),
                            // Byte count of the captured output before UTF-8 decoding, so malformed
                            // sequences replaced by U+FFFD still report their true captured size.
                            stdoutBytes: captured.value.stdout.byteLength,
                        })];
            }
        });
    });
};
exports.runAdb = runAdb;
/**
 * adb exits nonzero when the device refuses a package change, printing the
 * `Failure [...]` verdict to stderr (install) or stdout (uninstall). Read the
 * refusal from that failed run so it is not reported as unreadable output.
 */
var packageChangeRefusal = function (operation, serial, error) {
    if (!(error instanceof AdbProtocolError))
        return undefined;
    var failure = error.commandFailure;
    var reason = (0, AdbShellOutput_js_1.packageChangeFailureReason)("".concat(failure.stdout, "\n").concat(failure.stderr));
    return reason === null
        ? undefined
        : (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, serial, reason, {
            cause: error,
        }));
};
exports.packageChangeRefusal = packageChangeRefusal;
/** Only the clean false result of test -e establishes absence. */
var probeAdbPathExistence = function (operation, serial, path, binary, limits, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var probed, error, failure;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, exports.runAdbCapture)(operation, path, binary, (0, exports.adbArguments)(serial, ["shell", "test", "-e", path]), limits, signal)];
            case 1:
                probed = _a.sent();
                if (probed.ok) {
                    if (probed.value.stdout.length === 0 && probed.value.stderr.length === 0)
                        return [2 /*return*/, (0, result_js_1.ok)(true)];
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("The ADB path existence probe returned unexpected output; destination existence is unknown", {
                            diagnostics: { destination_existence: "unknown" },
                            capturedOutput: {
                                stdout: probed.value.stdout.toString("utf8"),
                                stderr: probed.value.stderr.toString("utf8"),
                                stdout_bytes: probed.value.stdout.length,
                                stderr_bytes: probed.value.stderr.length,
                                exit_code: 0,
                                signal: null,
                                truncated: false,
                            },
                        }))];
                }
                error = probed.error;
                if (!(error instanceof AdbProtocolError))
                    return [2 /*return*/, probed];
                failure = error.commandFailure;
                if (failure.code === 1 &&
                    failure.signal === null &&
                    !failure.killed &&
                    !failure.outputTruncated &&
                    failure.collectionFailure !== true &&
                    failure.stdout === "" &&
                    failure.stderr === "")
                    return [2 /*return*/, (0, result_js_1.ok)(false)];
                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError(error.message, {
                        cause: error.cause,
                        diagnostics: { destination_existence: "unknown" },
                        capturedOutput: (0, exports.adbCommandCapturedOutput)(failure),
                    }))];
        }
    });
}); };
exports.probeAdbPathExistence = probeAdbPathExistence;
