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
exports.runWakaruCommand = exports.resolveWakaruCommand = exports.WakaruCleanupFailure = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var ProcessOwnership_js_1 = require("../../process/ProcessOwnership.js");
var ProviderProcess_js_1 = require("../../process/ProviderProcess.js");
var RecoveryFiles_js_1 = require("./RecoveryFiles.js");
var WakaruRelease_js_1 = require("./WakaruRelease.js");
var OPERATION = "recover_javascript_sources";
var WAKARU_REQUIREMENT = "Provide an absolute REA_WAKARU_COMMAND pointing to a Wakaru ^1.13.0 Linux x64 binary (verified with 1.14.0); no tool is installed by REA. See docs/javascript-recovery.md#install-wakaru.";
/** Cleanup failure carrying the live supervisor so the provider can retry it. */
var WakaruCleanupFailure = /** @class */ (function (_super) {
    __extends(WakaruCleanupFailure, _super);
    function WakaruCleanupFailure(cleanupOwner, runId, cwd, reason, previousError, snapshot) {
        var _a, _b;
        var _this = _super.call(this, "wakaru", [runId, cwd], {
            reason: reason,
            previous_error: previousError instanceof Error ? previousError.message : null,
            exit_code: (_a = snapshot.exitCode) !== null && _a !== void 0 ? _a : null,
            signal: (_b = snapshot.signal) !== null && _b !== void 0 ? _b : null,
        }, { operation: OPERATION, cause: previousError }) || this;
        _this.cleanupOwner = cleanupOwner;
        _this.runId = runId;
        _this.cwd = cwd;
        return _this;
    }
    return WakaruCleanupFailure;
}(providerCleanupError_js_1.ProviderCleanupError));
exports.WakaruCleanupFailure = WakaruCleanupFailure;
/** Resolve and fingerprint explicitly configured tools; acquire nothing at startup. */
var resolveWakaruCommand = function (environment) { return __awaiter(void 0, void 0, void 0, function () {
    var configured, command, fingerprint, limiter, cause_1, reason;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                configured = environment.REA_WAKARU_COMMAND;
                if (process.platform !== "linux" ||
                    process.arch !== "x64" ||
                    configured === undefined ||
                    !(0, node_path_1.isAbsolute)(configured))
                    throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("wakaru", OPERATION, WAKARU_REQUIREMENT, { userMessage: WAKARU_REQUIREMENT });
                _b.label = 1;
            case 1:
                _b.trys.push([1, 7, , 8]);
                return [4 /*yield*/, (0, promises_1.realpath)(configured)];
            case 2:
                command = _b.sent();
                return [4 /*yield*/, (0, promises_1.access)(command, node_fs_1.constants.R_OK | node_fs_1.constants.X_OK)];
            case 3:
                _b.sent();
                return [4 /*yield*/, (0, RecoveryFiles_js_1.fingerprintRecoveryFile)(command, WakaruRelease_js_1.RECOVERY_LIMITS.outputBytes)];
            case 4:
                fingerprint = _b.sent();
                limiter = (_a = environment.REA_JAVASCRIPT_PRLIMIT_COMMAND) !== null && _a !== void 0 ? _a : "/usr/bin/prlimit";
                if (!(0, node_path_1.isAbsolute)(limiter))
                    throw new TypeError("REA_JAVASCRIPT_PRLIMIT_COMMAND must be absolute");
                return [4 /*yield*/, (0, promises_1.access)(limiter, node_fs_1.constants.X_OK)];
            case 5:
                _b.sent();
                return [4 /*yield*/, (0, promises_1.stat)(limiter)];
            case 6:
                if (!(_b.sent()).isFile())
                    throw new TypeError("Resource limiter is not a regular file: ".concat(limiter));
                return [2 /*return*/, __assign({ command: command, limiter: limiter }, fingerprint)];
            case 7:
                cause_1 = _b.sent();
                reason = "Configured Wakaru or util-linux prlimit is unavailable: ".concat((0, RecoveryFiles_js_1.recoveryFailureMessage)(cause_1));
                throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("wakaru", OPERATION, reason, {
                    cause: cause_1,
                    userMessage: reason,
                });
            case 8: return [2 /*return*/];
        }
    });
}); };
exports.resolveWakaruCommand = resolveWakaruCommand;
/** Run one bounded command and verify cleanup before consuming its output. */
var runWakaruCommand = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var runId, spawned, oversized, supervisor, failure, cause_2, stopped, snapshot;
    var _a, _b, _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                (0, RecoveryFiles_js_1.checkRecoveryDeadline)(context.deadline, context.signal);
                runId = "rea-wakaru-".concat((0, node_crypto_1.randomUUID)());
                return [4 /*yield*/, ((_a = context.launcher) !== null && _a !== void 0 ? _a : ProviderProcess_js_1.spawnOwnedProviderProcess)(__assign(__assign({ command: context.limiter, arguments: __spreadArray([
                            "--as=".concat(String(WakaruRelease_js_1.RECOVERY_LIMITS.addressSpaceBytes)),
                            "--fsize=".concat(String(WakaruRelease_js_1.RECOVERY_LIMITS.outputBytes)),
                            "--core=0",
                            "--cpu=120",
                            "--",
                            context.command
                        ], context.arguments, true), expectedCommand: null, runId: runId, cwd: context.cwd, hostEnvironment: context.environment }, (context.signal === undefined ? {} : { signal: context.signal })), { env: { TMPDIR: context.cwd, RAYON_NUM_THREADS: "1", NO_COLOR: "1" } })).catch(function (cause) {
                        var _a;
                        if (((_a = context.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
                        throw new providerAdapterError_js_1.ProviderAdapterError("wakaru", OPERATION, {
                            cause: cause,
                            diagnostics: {
                                reason: "Failed to launch configured Wakaru through util-linux prlimit",
                                command: context.command,
                                detail: (0, RecoveryFiles_js_1.recoveryFailureMessage)(cause),
                            },
                        });
                    })];
            case 1:
                spawned = _f.sent();
                oversized = false;
                supervisor = new ProviderProcess_js_1.ProviderProcessSupervisor(__assign(__assign({}, spawned), { ownsProcessLifetime: true, cleanup: (_b = spawned.cleanup) !== null && _b !== void 0 ? _b : (function () { return (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(spawned.ownership); }) }), {
                    onDiagnostic: function (event) {
                        if (event.type === "output" &&
                            event.totalBytes > WakaruRelease_js_1.RECOVERY_LIMITS.reportBytes)
                            oversized = true;
                    },
                });
                _f.label = 2;
            case 2:
                _f.trys.push([2, 8, , 9]);
                _f.label = 3;
            case 3: return [4 /*yield*/, supervisor.waitForOutputClose(100)];
            case 4:
                if (!!(_f.sent())) return [3 /*break*/, 7];
                (0, RecoveryFiles_js_1.checkRecoveryDeadline)(context.deadline, context.signal);
                if (oversized)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Wakaru diagnostic stream exceeds 8 MiB");
                if (!(context.staging !== undefined)) return [3 /*break*/, 6];
                return [4 /*yield*/, (0, RecoveryFiles_js_1.inventoryRecoveryFiles)(context.staging, context.signal)];
            case 5:
                _f.sent();
                _f.label = 6;
            case 6: return [3 /*break*/, 3];
            case 7:
                (0, RecoveryFiles_js_1.checkRecoveryDeadline)(context.deadline, context.signal);
                if (oversized)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Wakaru diagnostic stream exceeds 8 MiB");
                return [3 /*break*/, 9];
            case 8:
                cause_2 = _f.sent();
                failure = cause_2;
                return [3 /*break*/, 9];
            case 9: return [4 /*yield*/, supervisor.stop()];
            case 10:
                stopped = _f.sent();
                snapshot = supervisor.snapshot();
                if (stopped.status === "incomplete")
                    throw new WakaruCleanupFailure(supervisor, runId, context.cwd, stopped.reason, failure, snapshot);
                if (failure !== undefined)
                    throw failure;
                if (((_c = context.signal) === null || _c === void 0 ? void 0 : _c.aborted) === true)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
                return [2 /*return*/, {
                        exit_code: (_d = snapshot.exitCode) !== null && _d !== void 0 ? _d : null,
                        signal: (_e = snapshot.signal) !== null && _e !== void 0 ? _e : null,
                        stdout: snapshot.stdout.text,
                        stderr: snapshot.stderr.text,
                        command: context.command,
                        arguments: __spreadArray([], context.arguments, true),
                        resource_limiter: context.limiter,
                    }];
        }
    });
}); };
exports.runWakaruCommand = runWakaruCommand;
