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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _XcrunCommandRunner_instances, _XcrunCommandRunner_pendingCleanup, _XcrunCommandRunner_cleanupAttempt, _XcrunCommandRunner_runAfterCleanup, _XcrunCommandRunner_retryCleanup;
Object.defineProperty(exports, "__esModule", { value: true });
exports.failureCapture = exports.resolveXcrunTool = exports.XcrunCommandRunner = exports.NativeCommandFailure = exports.NATIVE_FAILURE_DIAGNOSTIC_BYTES = exports.NATIVE_COMMAND_OUTPUT_BUDGET_BYTES = exports.NATIVE_COMMAND_TIMEOUT_MS = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var result_js_1 = require("../domain/result.js");
var DarwinProcessRunTokenReader_js_1 = require("../process/DarwinProcessRunTokenReader.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var boundedUtf8Text_js_1 = require("../process/boundedUtf8Text.js");
/** Maximum wall-clock duration for one native command. */
exports.NATIVE_COMMAND_TIMEOUT_MS = 60000;
/** Retain complete command output up to a bounded aggregate size. */
exports.NATIVE_COMMAND_OUTPUT_BUDGET_BYTES = 64 * 1024 * 1024;
/**
 * Failure diagnostics keep only an excerpt of each stream. Successful
 * analysis needs complete output, but a failed command's error would
 * otherwise repeat up to the whole output budget to the caller.
 */
exports.NATIVE_FAILURE_DIAGNOSTIC_BYTES = 64 * 1024;
/** Native command failure with retained partial output and cleanup status. */
var NativeCommandFailure = /** @class */ (function (_super) {
    __extends(NativeCommandFailure, _super);
    function NativeCommandFailure(tool, reason, exitCode, options, capture, cleanupFailure, cleanupResources) {
        if (exitCode === void 0) { exitCode = null; }
        if (capture === void 0) { capture = null; }
        if (cleanupFailure === void 0) { cleanupFailure = null; }
        if (cleanupResources === void 0) { cleanupResources = []; }
        var _a, _b, _c, _d;
        var _this = _super.call(this, "Native command ".concat(tool, " failed: ").concat(reason), options) || this;
        _this.tool = tool;
        _this.reason = reason;
        _this.exitCode = exitCode;
        _this.capture = capture;
        _this.cleanupFailure = cleanupFailure;
        _this.cleanupResources = cleanupResources;
        _this.cleanupOwner = options === null || options === void 0 ? void 0 : options.cleanupOwner;
        _this.cleanupFailures = (_a = options === null || options === void 0 ? void 0 : options.cleanupFailures) !== null && _a !== void 0 ? _a : [];
        _this.preparationFailure =
            (options === null || options === void 0 ? void 0 : options.cause) instanceof DarwinProcessRunTokenReader_js_1.DarwinProcessOwnershipInspectionError
                ? options.cause
                : (options === null || options === void 0 ? void 0 : options.cause) instanceof NativeCommandFailure ||
                    (options === null || options === void 0 ? void 0 : options.cause) instanceof OwnedCommand_js_1.OwnedCommandFailure
                    ? options.cause.preparationFailure
                    : undefined;
        _this.detail = (_d = (_b = options === null || options === void 0 ? void 0 : options.detail) !== null && _b !== void 0 ? _b : (_c = _this.preparationFailure) === null || _c === void 0 ? void 0 : _c.message) !== null && _d !== void 0 ? _d : null;
        return _this;
    }
    return NativeCommandFailure;
}(Error));
exports.NativeCommandFailure = NativeCommandFailure;
/** Run allowlisted Xcode tools directly without a shell. */
var XcrunCommandRunner = /** @class */ (function () {
    function XcrunCommandRunner(environment, resolveTool, launcher) {
        if (resolveTool === void 0) { resolveTool = function (tool, signal) {
            return (0, exports.resolveXcrunTool)(tool, _this.environment, signal, _this.launcher);
        }; }
        var _this = this;
        _XcrunCommandRunner_instances.add(this);
        this.resolveTool = resolveTool;
        this.launcher = launcher;
        _XcrunCommandRunner_pendingCleanup.set(this, new Set());
        _XcrunCommandRunner_cleanupAttempt.set(this, void 0);
        this.environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment);
    }
    XcrunCommandRunner.prototype.run = function (tool, arguments_, options) {
        if (!ALLOWED_TOOLS.has(tool))
            return Promise.resolve((0, result_js_1.err)(new NativeCommandFailure(tool, "unavailable")));
        return __classPrivateFieldGet(this, _XcrunCommandRunner_instances, "m", _XcrunCommandRunner_runAfterCleanup).call(this, tool, arguments_, options);
    };
    /** Retry every retained owner; a failed retry prevents another command launch. */
    XcrunCommandRunner.prototype.retryCleanup = function () {
        var _this = this;
        if (__classPrivateFieldGet(this, _XcrunCommandRunner_pendingCleanup, "f").size === 0)
            return Promise.resolve([]);
        if (__classPrivateFieldGet(this, _XcrunCommandRunner_cleanupAttempt, "f") !== undefined)
            return __classPrivateFieldGet(this, _XcrunCommandRunner_cleanupAttempt, "f");
        __classPrivateFieldSet(this, _XcrunCommandRunner_cleanupAttempt, __classPrivateFieldGet(this, _XcrunCommandRunner_instances, "m", _XcrunCommandRunner_retryCleanup).call(this).finally(function () {
            __classPrivateFieldSet(_this, _XcrunCommandRunner_cleanupAttempt, undefined, "f");
        }), "f");
        return __classPrivateFieldGet(this, _XcrunCommandRunner_cleanupAttempt, "f");
    };
    return XcrunCommandRunner;
}());
exports.XcrunCommandRunner = XcrunCommandRunner;
_XcrunCommandRunner_pendingCleanup = new WeakMap(), _XcrunCommandRunner_cleanupAttempt = new WeakMap(), _XcrunCommandRunner_instances = new WeakSet(), _XcrunCommandRunner_runAfterCleanup = function _XcrunCommandRunner_runAfterCleanup(tool, arguments_, options) {
    return __awaiter(this, void 0, void 0, function () {
        var pendingFailures, resolved, captured;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, this.retryCleanup()];
                case 1:
                    pendingFailures = _a.sent();
                    if (pendingFailures.length > 0)
                        return [2 /*return*/, (0, result_js_1.err)(commandCleanupFailure(tool, pendingFailures))];
                    return [4 /*yield*/, this.resolveTool(tool, options.signal, this.launcher)];
                case 2:
                    resolved = _a.sent();
                    if (!resolved.ok) {
                        if (resolved.error.cleanupOwner !== undefined)
                            __classPrivateFieldGet(this, _XcrunCommandRunner_pendingCleanup, "f").add(resolved.error.cleanupOwner);
                        return [2 /*return*/, resolved];
                    }
                    return [4 /*yield*/, captureProcess(resolved.value.path, arguments_, tool, options, this.environment, this.launcher)];
                case 3:
                    captured = _a.sent();
                    if (!captured.ok && captured.error.cleanupOwner !== undefined)
                        __classPrivateFieldGet(this, _XcrunCommandRunner_pendingCleanup, "f").add(captured.error.cleanupOwner);
                    return [2 /*return*/, captured.ok
                            ? (0, result_js_1.ok)(__assign(__assign({}, captured.value), { tool: tool, executable: resolved.value.path, executableSha256: resolved.value.sha256, toolVersion: null, versionReason: "Tool exposes no uniform stable version flag; executable SHA-256 is a prelaunch file sample and does not prove atomic OS image binding.", arguments: __spreadArray([], arguments_, true) }))
                            : captured];
            }
        });
    });
}, _XcrunCommandRunner_retryCleanup = function _XcrunCommandRunner_retryCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, _i, _a, owner, reason, stopped, cause_1;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    failures = [];
                    _i = 0, _a = __classPrivateFieldGet(this, _XcrunCommandRunner_pendingCleanup, "f");
                    _b.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 7];
                    owner = _a[_i];
                    reason = void 0;
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, owner.stop()];
                case 3:
                    stopped = _b.sent();
                    if (stopped.status !== "incomplete") {
                        __classPrivateFieldGet(this, _XcrunCommandRunner_pendingCleanup, "f").delete(owner);
                        return [3 /*break*/, 6];
                    }
                    reason = stopped.reason || "native command cleanup remains unverified";
                    return [3 /*break*/, 5];
                case 4:
                    cause_1 = _b.sent();
                    reason =
                        cause_1 instanceof Error
                            ? cause_1.message || cause_1.name
                            : String(cause_1) || "native command cleanup failed unexpectedly";
                    return [3 /*break*/, 5];
                case 5:
                    failures.push({
                        owner: owner,
                        reason: reason !== null && reason !== void 0 ? reason : "native command cleanup remains unverified",
                        resources: commandProcessResources(owner),
                    });
                    _b.label = 6;
                case 6:
                    _i++;
                    return [3 /*break*/, 1];
                case 7: return [2 /*return*/, failures];
            }
        });
    });
};
var commandProcessResources = function (owner) {
    var ownership = owner.launch.ownership;
    return ownership === undefined
        ? ["native-command-process"]
        : [
            ownership.runId,
            "pid:".concat(String(ownership.leaderPid)),
            "process-group:".concat(String(ownership.processGroupId)),
        ];
};
var commandCleanupFailure = function (tool, failures) {
    return new NativeCommandFailure(tool, "io", null, {
        cleanupFailures: failures,
        cause: new AggregateError(failures.map(function (_a) {
            var reason = _a.reason, resources = _a.resources;
            return new Error("".concat(reason, " (").concat(resources.join(", "), ")"));
        }), "Previously owned native command cleanup remains incomplete"),
    }, null, failures
        .map(function (_a) {
        var reason = _a.reason, resources = _a.resources;
        return "".concat(resources.join(", "), ": ").concat(reason);
    })
        .join("; "), __spreadArray([], new Set(failures.flatMap(function (_a) {
        var resources = _a.resources;
        return resources;
    })), true));
};
var ALLOWED_TOOLS = new Set([
    "codesign",
    "dyld_info",
    "dwarfdump",
    "file",
    "lipo",
    "nm",
    "otool",
    "plutil",
    "strings",
    "swift-demangle",
    "vtool",
]);
/** Locate an Xcode tool through `xcrun --find` and sample its executable digest. */
var resolveXcrunTool = function (tool, environment, signal, launcher) { return __awaiter(void 0, void 0, void 0, function () {
    var found, candidate, path, _a, cause_2, capture;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0: return [4 /*yield*/, captureProcess("/usr/bin/xcrun", ["--find", tool], "xcrun", signal === undefined ? {} : { signal: signal }, environment, launcher)];
            case 1:
                found = _c.sent();
                if (!found.ok) {
                    return [2 /*return*/, (0, result_js_1.err)(new NativeCommandFailure(tool, found.error.reason === "nonzero-exit" ||
                            found.error.reason === "unavailable"
                            ? "unavailable"
                            : found.error.reason, found.error.exitCode, __assign(__assign(__assign({ cause: found.error }, (found.error.cleanupOwner === undefined
                            ? {}
                            : { cleanupOwner: found.error.cleanupOwner })), (found.error.cleanupFailures.length === 0
                            ? {}
                            : { cleanupFailures: found.error.cleanupFailures })), (found.error.detail === null
                            ? {}
                            : { detail: found.error.detail })), found.error.capture, found.error.cleanupFailure, found.error.cleanupResources))];
                }
                if (found.value.exitCode !== 0)
                    return [2 /*return*/, (0, result_js_1.err)(new NativeCommandFailure(tool, "unavailable", found.value.exitCode, undefined, (0, exports.failureCapture)(found.value, false)))];
                candidate = found.value.stdout.trim();
                if (!candidate.startsWith("/"))
                    return [2 /*return*/, (0, result_js_1.err)(new NativeCommandFailure(tool, "unavailable", found.value.exitCode, undefined, (0, exports.failureCapture)(found.value, false)))];
                _c.label = 2;
            case 2:
                _c.trys.push([2, 5, , 6]);
                return [4 /*yield*/, (0, promises_1.realpath)(candidate)];
            case 3:
                path = _c.sent();
                _a = result_js_1.ok;
                _b = { path: path };
                return [4 /*yield*/, hashFile(path, signal)];
            case 4: return [2 /*return*/, _a.apply(void 0, [(_b.sha256 = _c.sent(), _b)])];
            case 5:
                cause_2 = _c.sent();
                capture = (0, exports.failureCapture)(found.value, false);
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    return [2 /*return*/, (0, result_js_1.err)(new NativeCommandFailure(tool, "cancelled", capture.exitCode, { cause: cause_2 }, capture))];
                return [2 /*return*/, (0, result_js_1.err)(new NativeCommandFailure(tool, "io", capture.exitCode, { cause: cause_2 }, capture))];
            case 6: return [2 /*return*/];
        }
    });
}); };
exports.resolveXcrunTool = resolveXcrunTool;
/** Bound one command's output for failure diagnostics, keeping observed byte totals. */
var failureCapture = function (capture, truncated) {
    var stdout = (0, boundedUtf8Text_js_1.boundedUtf8Text)(capture.stdout, exports.NATIVE_FAILURE_DIAGNOSTIC_BYTES);
    var stderr = (0, boundedUtf8Text_js_1.boundedUtf8Text)(capture.stderr, exports.NATIVE_FAILURE_DIAGNOSTIC_BYTES);
    return {
        stdout: stdout.text,
        stderr: stderr.text,
        // Byte counts stay the observed totals, not the excerpt lengths.
        stdoutBytes: capture.stdoutBytes,
        stderrBytes: capture.stderrBytes,
        exitCode: capture.exitCode,
        signal: capture.signal,
        truncated: truncated || stdout.truncated || stderr.truncated,
    };
};
exports.failureCapture = failureCapture;
var captureProcess = function (executable, arguments_, tool, options, environment, launcher) { return __awaiter(void 0, void 0, void 0, function () {
    var runId, snapshot, cause_3, capture;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                runId = "rea-native-command-".concat((0, node_crypto_1.randomUUID)());
                _b.label = 1;
            case 1:
                _b.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)(__assign({ command: executable, arguments: __spreadArray([], arguments_, true), runId: runId, env: {
                            LC_ALL: "C",
                            LANG: "C",
                        }, hostEnvironment: environment }, (options.signal === undefined ? {} : { signal: options.signal })), {
                        timeoutMs: exports.NATIVE_COMMAND_TIMEOUT_MS,
                        diagnosticBytes: exports.NATIVE_COMMAND_OUTPUT_BUDGET_BYTES,
                        acceptNonZeroExit: options.acceptNonZero === true,
                    }, launcher === undefined ? {} : { launcher: launcher })];
            case 2:
                snapshot = _b.sent();
                return [2 /*return*/, (0, result_js_1.ok)(processCaptureFromSnapshot(snapshot))];
            case 3:
                cause_3 = _b.sent();
                if (cause_3 instanceof OwnedCommand_js_1.OwnedCommandFailure) {
                    capture = cause_3.snapshot === null
                        ? null
                        : (0, exports.failureCapture)(processCaptureFromSnapshot(cause_3.snapshot), cause_3.snapshot.diagnosticTruncated === true);
                    return [2 /*return*/, (0, result_js_1.err)(new NativeCommandFailure(tool, cause_3.reason === "process"
                            ? processFailureReason(capture)
                            : cause_3.reason, (_a = capture === null || capture === void 0 ? void 0 : capture.exitCode) !== null && _a !== void 0 ? _a : null, __assign({ cause: cause_3 }, (cause_3.cleanupOwner === undefined
                            ? {}
                            : { cleanupOwner: cause_3.cleanupOwner })), capture, cause_3.cleanupFailure, cause_3.resources))];
                }
                return [2 /*return*/, (0, result_js_1.err)(new NativeCommandFailure(tool, cause_3 instanceof DarwinProcessRunTokenReader_js_1.DarwinProcessOwnershipInspectionError &&
                        cause_3.cancellation !== undefined
                        ? "cancelled"
                        : "io", null, { cause: cause_3 }))];
            case 4: return [2 /*return*/];
        }
    });
}); };
var processFailureReason = function (capture) {
    return capture !== null &&
        (capture.signal !== null ||
            (capture.exitCode !== null && capture.exitCode !== 0))
        ? "nonzero-exit"
        : "io";
};
var processCaptureFromSnapshot = function (snapshot) {
    var _a, _b;
    return ({
        stdout: snapshot.stdout.text,
        stderr: snapshot.stderr.text,
        stdoutBytes: snapshot.stdout.bytes,
        stderrBytes: snapshot.stderr.bytes,
        exitCode: (_a = snapshot.exitCode) !== null && _a !== void 0 ? _a : null,
        signal: (_b = snapshot.signal) !== null && _b !== void 0 ? _b : null,
    });
};
var hashFile = function (path, signal) {
    return new Promise(function (resolve, reject) {
        var hash = (0, node_crypto_1.createHash)("sha256");
        var stream = (0, node_fs_1.createReadStream)(path, signal === undefined ? undefined : { signal: signal });
        stream.on("data", function (chunk) { return hash.update(chunk); });
        stream.once("error", reject);
        stream.once("end", function () { return resolve(hash.digest("hex")); });
    });
};
