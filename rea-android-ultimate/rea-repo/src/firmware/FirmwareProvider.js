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
var _FirmwareProvider_instances, _FirmwareProvider_tail, _FirmwareProvider_closed, _FirmwareProvider_closing, _FirmwareProvider_files, _FirmwareProvider_pendingCleanup, _FirmwareProvider_close, _FirmwareProvider_retryCleanup, _FirmwareProvider_retryWorkspaceCleanup, _FirmwareProvider_execute;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirmwareProvider = void 0;
var node_path_1 = require("node:path");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var firmwareAnalysis_js_1 = require("../domain/firmware/firmwareAnalysis.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var FirmwarePublication_js_1 = require("./FirmwarePublication.js");
var FirmwareRelease_js_1 = require("./FirmwareRelease.js");
var FirmwareVersion_js_1 = require("./FirmwareVersion.js");
var FirmwareCommand_js_1 = require("./FirmwareCommand.js");
var FirmwareFiles_js_1 = require("./FirmwareFiles.js");
var FirmwareReports_js_1 = require("./FirmwareReports.js");
var FirmwareFailures_js_1 = require("./FirmwareFailures.js");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var bindWorkspaceFailure = function (pending, failure) {
    pending.rootLease.bindCleanupError(failure);
    return failure;
};
var combineCleanupFailures = function (failures) {
    if (failures.length < 2)
        return failures[0];
    return new providerCleanupError_js_1.ProviderCleanupError("firmware", failures.flatMap(function (failure) { return __spreadArray([], failure.cleanupResources, true); }), {
        reason: "Multiple owned firmware resources could not be cleaned",
        failures: failures.map(function (failure) {
            var _a, _b;
            return ({
                engine: failure instanceof providerAdapterError_js_1.ProviderAdapterError
                    ? failure.providerId
                    : "firmware",
                operation: failure instanceof providerAdapterError_js_1.ProviderAdapterError
                    ? failure.operation
                    : "close_firmware",
                resources: __spreadArray([], failure.cleanupResources, true),
                reason: (_b = (_a = failure.diagnostics) === null || _a === void 0 ? void 0 : _a.reason) !== null && _b !== void 0 ? _b : failure.message,
            });
        }),
    }, { operation: "close_firmware", cause: new AggregateError(failures) }).bindCleanupDependencies(failures);
};
var waitForPredecessor = function (predecessor, operation, signal) {
    return new Promise(function (resolve, reject) {
        var abort = function () {
            return reject(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal === null || signal === void 0 ? void 0 : signal.reason }));
        };
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", abort, { once: true });
        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
            abort();
        void predecessor.then(function () {
            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", abort);
            resolve();
        });
    });
};
var limitations = [
    "Signature matches and reported sizes do not establish partition validity, encryption or runtime mappings. Binwalk may infer unknown lengths before emitting its report.",
    "Only Linux is supported by this integration. One worker, inherited per-process address-space/file-size/CPU limits and a deadline constrain execution; staging byte and entry budgets are polled and may transiently overshoot. Limits are not aggregate process-memory or filesystem quotas.",
    "Unblob's default sandbox and skip rules remain enabled. Missing external extractors, unknown chunks, encrypted chunks and depth limits yield partial coverage. Extracted code is never executed; only regular files are published, without executable permission bits.",
    "extraction_gaps lists regions that were carved or left unextracted and names extractor dependencies the producer reported as missing. A listed gap does not mean the target is corrupt or that a retained region is empty.",
    "The actual launcher executable is hashed. Interpreter, shared libraries and installed Python package dependencies are not independently attested; source revision remains unknown for caller-supplied builds.",
];
/** Queued bring-your-own firmware adapters with private snapshots and owned cleanup. */
var FirmwareProvider = /** @class */ (function () {
    function FirmwareProvider(environment, launcher) {
        if (environment === void 0) { environment = process.env; }
        _FirmwareProvider_instances.add(this);
        this.environment = environment;
        this.launcher = launcher;
        _FirmwareProvider_tail.set(this, Promise.resolve());
        _FirmwareProvider_closed.set(this, false);
        _FirmwareProvider_closing.set(this, void 0);
        _FirmwareProvider_files.set(this, new FirmwareFiles_js_1.FirmwareFileAccess());
        _FirmwareProvider_pendingCleanup.set(this, new Map());
    }
    /** Inspect regions or explicitly extract selected bytes without changing the source. */
    FirmwareProvider.prototype.execute = function (request, options) {
        return __awaiter(this, void 0, void 0, function () {
            var predecessor, release, cause_1, cleanup;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _FirmwareProvider_closed, "f"))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                        predecessor = __classPrivateFieldGet(this, _FirmwareProvider_tail, "f");
                        release = function () { };
                        __classPrivateFieldSet(this, _FirmwareProvider_tail, new Promise(function (resolve) {
                            release = resolve;
                        }), "f");
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, waitForPredecessor(predecessor, request.operation, options === null || options === void 0 ? void 0 : options.signal)];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        cause_1 = _a.sent();
                        void predecessor.then(release);
                        return [2 /*return*/, (0, result_js_1.err)(cause_1 instanceof analysisErrorBase_js_1.AnalysisError
                                ? cause_1
                                : new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                    case 4:
                        _a.trys.push([4, , 7, 8]);
                        if (__classPrivateFieldGet(this, _FirmwareProvider_closed, "f"))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _FirmwareProvider_instances, "m", _FirmwareProvider_retryCleanup).call(this)];
                    case 5:
                        cleanup = _a.sent();
                        if (cleanup.executionBlocked && cleanup.failure !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(cleanup.failure)];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _FirmwareProvider_instances, "m", _FirmwareProvider_execute).call(this, request, options)];
                    case 6: return [2 /*return*/, _a.sent()];
                    case 7:
                        release();
                        return [7 /*endfinally*/];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    /** Retry every retained owner, reporting failures without discarding other roots. */
    FirmwareProvider.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _FirmwareProvider_closed, true, "f");
        return (__classPrivateFieldSet(this, _FirmwareProvider_closing, (_a = __classPrivateFieldGet(this, _FirmwareProvider_closing, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _FirmwareProvider_instances, "m", _FirmwareProvider_close).call(this).finally(function () {
            __classPrivateFieldSet(_this, _FirmwareProvider_closing, undefined, "f");
        }), "f"));
    };
    return FirmwareProvider;
}());
exports.FirmwareProvider = FirmwareProvider;
_FirmwareProvider_tail = new WeakMap(), _FirmwareProvider_closed = new WeakMap(), _FirmwareProvider_closing = new WeakMap(), _FirmwareProvider_files = new WeakMap(), _FirmwareProvider_pendingCleanup = new WeakMap(), _FirmwareProvider_instances = new WeakSet(), _FirmwareProvider_close = function _FirmwareProvider_close() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, cause_2, workspace, failure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _FirmwareProvider_tail, "f")];
                case 1:
                    _a.sent();
                    failures = [];
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FirmwareProvider_files, "f").close()];
                case 3:
                    _a.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_2 = _a.sent();
                    failures.push((0, FirmwareFailures_js_1.firmwareFailure)(cause_2, "firmware", "close_firmware"));
                    return [3 /*break*/, 5];
                case 5: return [4 /*yield*/, __classPrivateFieldGet(this, _FirmwareProvider_instances, "m", _FirmwareProvider_retryWorkspaceCleanup).call(this)];
                case 6:
                    workspace = _a.sent();
                    if (workspace.failure !== undefined)
                        failures.push(workspace.failure);
                    failure = combineCleanupFailures(failures);
                    if (failure !== undefined)
                        throw failure;
                    return [2 /*return*/];
            }
        });
    });
}, _FirmwareProvider_retryCleanup = function _FirmwareProvider_retryCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var fileFailure, cause_3, workspace;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FirmwareProvider_files, "f").retryCleanup()];
                case 1:
                    _a.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cause_3 = _a.sent();
                    fileFailure = (0, FirmwareFailures_js_1.firmwareFailure)(cause_3, "firmware", "close_firmware");
                    return [3 /*break*/, 3];
                case 3: return [4 /*yield*/, __classPrivateFieldGet(this, _FirmwareProvider_instances, "m", _FirmwareProvider_retryWorkspaceCleanup).call(this)];
                case 4:
                    workspace = _a.sent();
                    return [2 /*return*/, {
                            failure: combineCleanupFailures(__spreadArray(__spreadArray([], (fileFailure === undefined ? [] : [fileFailure]), true), (workspace.failure === undefined ? [] : [workspace.failure]), true)),
                            executionBlocked: fileFailure !== undefined || workspace.executionBlocked,
                        }];
            }
        });
    });
}, _FirmwareProvider_retryWorkspaceCleanup = function _FirmwareProvider_retryWorkspaceCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, executionBlocked, _i, _a, _b, path, pending, stopped, cause_4, cause_5, cause_6;
        var _c, _d, _e;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    failures = [];
                    executionBlocked = false;
                    _i = 0, _a = __classPrivateFieldGet(this, _FirmwareProvider_pendingCleanup, "f");
                    _f.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 14];
                    _b = _a[_i], path = _b[0], pending = _b[1];
                    _f.label = 2;
                case 2:
                    _f.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, ((_c = pending.supervisor) === null || _c === void 0 ? void 0 : _c.stop())];
                case 3:
                    stopped = _f.sent();
                    if ((stopped === null || stopped === void 0 ? void 0 : stopped.status) === "incomplete") {
                        executionBlocked = true;
                        failures.push(bindWorkspaceFailure(pending, new providerCleanupError_js_1.ProviderCleanupError(pending.engine, [path], { reason: stopped.reason }, { operation: pending.operation })));
                        return [3 /*break*/, 13];
                    }
                    delete pending.supervisor;
                    return [3 /*break*/, 5];
                case 4:
                    cause_4 = _f.sent();
                    executionBlocked = true;
                    failures.push(bindWorkspaceFailure(pending, new providerCleanupError_js_1.ProviderCleanupError(pending.engine, [path], {
                        reason: cause_4 instanceof Error ? cause_4.message : String(cause_4),
                    }, { operation: pending.operation, cause: cause_4 })));
                    return [3 /*break*/, 13];
                case 5:
                    _f.trys.push([5, 8, , 9]);
                    if (!(pending.tree !== undefined)) return [3 /*break*/, 7];
                    return [4 /*yield*/, pending.tree.lease.release()];
                case 6:
                    _f.sent();
                    delete pending.tree;
                    _f.label = 7;
                case 7: return [3 /*break*/, 9];
                case 8:
                    cause_5 = _f.sent();
                    failures.push(bindWorkspaceFailure(pending, new providerCleanupError_js_1.ProviderCleanupError(pending.engine, [path, (_e = (_d = pending.tree) === null || _d === void 0 ? void 0 : _d.tree.outputRoot) !== null && _e !== void 0 ? _e : path], {
                        reason: cause_5 instanceof Error ? cause_5.message : String(cause_5),
                    }, { operation: pending.operation, cause: cause_5 })));
                    return [3 /*break*/, 9];
                case 9:
                    if (pending.tree !== undefined)
                        return [3 /*break*/, 13];
                    _f.label = 10;
                case 10:
                    _f.trys.push([10, 12, , 13]);
                    return [4 /*yield*/, pending.rootLease.release()];
                case 11:
                    _f.sent();
                    __classPrivateFieldGet(this, _FirmwareProvider_pendingCleanup, "f").delete(path);
                    return [3 /*break*/, 13];
                case 12:
                    cause_6 = _f.sent();
                    // A verified stopped process cannot use this root. Keep ownership for
                    // later removal without blocking a new operation's disjoint workspace.
                    failures.push(bindWorkspaceFailure(pending, new providerCleanupError_js_1.ProviderCleanupError(pending.engine, [path], {
                        reason: cause_6 instanceof Error ? cause_6.message : String(cause_6),
                    }, { operation: pending.operation, cause: cause_6 })));
                    return [3 /*break*/, 13];
                case 13:
                    _i++;
                    return [3 /*break*/, 1];
                case 14: return [2 /*return*/, { failure: combineCleanupFailures(failures), executionBlocked: executionBlocked }];
            }
        });
    });
}, _FirmwareProvider_execute = function _FirmwareProvider_execute(request, options) {
    return __awaiter(this, void 0, void 0, function () {
        var root, rootLease, engineName, deadline, signal, outcome, command_1, ownedRoot_1, ownedRootLease_1, target, run, versionRun, version, admitted, engine, reportPath, result, raw, processRun, report, outputRoot, processRun, report, normalized, entries, catalog, cause_7, failure, finished;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    engineName = request.operation === "inspect_firmware_regions" ? "binwalk" : "unblob";
                    deadline = AbortSignal.timeout(FirmwareRelease_js_1.FIRMWARE_LIMITS.timeoutMs);
                    signal = (options === null || options === void 0 ? void 0 : options.signal) === undefined
                        ? deadline
                        : AbortSignal.any([options.signal, deadline]);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 14, , 15]);
                    if (signal.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(request.operation, {
                            cause: signal.reason,
                        });
                    return [4 /*yield*/, (0, FirmwareCommand_js_1.resolveFirmwareCommand)(this.environment, engineName, request.operation, __classPrivateFieldGet(this, _FirmwareProvider_files, "f"), signal)];
                case 2:
                    command_1 = _a.sent();
                    return [4 /*yield*/, PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-firmware-" })];
                case 3:
                    root = _a.sent();
                    ownedRoot_1 = root;
                    ownedRootLease_1 = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return ownedRoot_1.close(); });
                    rootLease = ownedRootLease_1;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FirmwareProvider_files, "f").snapshot(request, root.path, signal)];
                case 4:
                    target = _a.sent();
                    run = function (args, outputBudget) {
                        var _a;
                        return (0, FirmwareCommand_js_1.runFirmwareCommand)(__assign(__assign(__assign(__assign({ engine: engineName, operation: request.operation }, command_1), { args: args, cwd: (_a = root === null || root === void 0 ? void 0 : root.path) !== null && _a !== void 0 ? _a : "", environment: _this.environment, signal: signal, retainCleanup: function (supervisor) {
                                __classPrivateFieldGet(_this, _FirmwareProvider_pendingCleanup, "f").set(ownedRoot_1.path, {
                                    supervisor: supervisor,
                                    root: ownedRoot_1,
                                    rootLease: ownedRootLease_1,
                                    engine: engineName,
                                    operation: request.operation,
                                });
                            } }), (_this.launcher === undefined ? {} : { launcher: _this.launcher })), (outputBudget === undefined
                            ? {}
                            : { outputBudget: outputBudget, acceptReportedExtractionFailure: true })));
                    };
                    return [4 /*yield*/, run(["--version"])];
                case 5:
                    versionRun = _a.sent();
                    version = versionRun.stdout.text.trim();
                    if (versionRun.stdout.bytes > 1024)
                        throw (0, FirmwareCommand_js_1.firmwareToolUnavailable)(engineName, request.operation, "Tool version banner is ".concat(String(versionRun.stdout.bytes), " bytes; expected a short ").concat(engineName, " version line."));
                    admitted = (0, FirmwareVersion_js_1.admitFirmwareVersion)(engineName, version);
                    if (admitted.status === "unsupported" || admitted.status === "unresolved")
                        throw (0, FirmwareCommand_js_1.firmwareToolUnavailable)(engineName, request.operation, admitted.message);
                    engine = {
                        name: engineName,
                        version: admitted.version,
                        executable_path: command_1.command,
                        executable_sha256: command_1.sha256,
                        source_revision: null,
                        worker_count: 1,
                    };
                    reportPath = (0, node_path_1.join)(root.path, "report.json");
                    result = void 0;
                    raw = void 0;
                    if (!(request.operation === "inspect_firmware_regions")) return [3 /*break*/, 8];
                    return [4 /*yield*/, run([
                            "--quiet",
                            "--search-all",
                            "--threads",
                            "1",
                            "--log",
                            reportPath,
                            target.inputPath,
                        ])];
                case 6:
                    processRun = _a.sent();
                    return [4 /*yield*/, (0, FirmwareCommand_js_1.readFirmwareCommandReport)({
                            path: reportPath,
                            engine: engineName,
                            operation: request.operation,
                            execution: processRun,
                            files: __classPrivateFieldGet(this, _FirmwareProvider_files, "f"),
                            signal: signal,
                        })];
                case 7:
                    report = _a.sent();
                    result = firmwareAnalysis_js_1.firmwareResultSchemas.inspect_firmware_regions.parse({
                        engine: engine,
                        input_size: target.size,
                        regions: (0, FirmwareReports_js_1.normalizeBinwalkReport)(report, target.inputPath, target.size),
                        coverage: "signature_scan",
                    });
                    raw = { report: report, execution: processRun, version_execution: versionRun };
                    return [3 /*break*/, 13];
                case 8:
                    if (!(0, node_path_1.isAbsolute)(request.input.output_directory))
                        throw new analysisErrorCore_js_1.AnalysisInputError(request.operation, undefined, [
                            {
                                path: ["output_directory"],
                                reason: "invalid_format",
                                message: "Extraction output directory must be absolute",
                            },
                        ]);
                    outputRoot = (0, node_path_1.join)(root.path, "extracted");
                    return [4 /*yield*/, run([
                            "--process-num",
                            "1",
                            "--depth",
                            String(request.input.max_depth),
                            "--randomness-depth",
                            "0",
                            "--report",
                            reportPath,
                            "--log",
                            (0, node_path_1.join)(root.path, "unblob.log"),
                            "--extract-dir",
                            outputRoot,
                            target.inputPath,
                        ], {
                            root: outputRoot,
                            bytes: request.input.max_output_bytes,
                            entries: request.input.max_output_files,
                        })];
                case 9:
                    processRun = _a.sent();
                    return [4 /*yield*/, (0, FirmwareCommand_js_1.readFirmwareCommandReport)({
                            path: reportPath,
                            engine: engineName,
                            operation: request.operation,
                            execution: processRun,
                            files: __classPrivateFieldGet(this, _FirmwareProvider_files, "f"),
                            signal: signal,
                        })];
                case 10:
                    report = _a.sent();
                    normalized = (0, FirmwareReports_js_1.normalizeUnblobReport)(report, __assign(__assign({ inputPath: target.inputPath, outputRoot: outputRoot }, target.selection), { maxDepth: request.input.max_depth }));
                    if (processRun.exit_code === 1 && normalized.diagnostics.length === 0)
                        throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "Unblob failed without a reported extraction diagnostic");
                    return [4 /*yield*/, (0, FirmwareFiles_js_1.inventoryFirmwareOutput)(outputRoot, request.input.max_output_bytes, request.input.max_output_files, request.operation, signal)];
                case 11:
                    entries = _a.sent();
                    return [4 /*yield*/, (0, FirmwarePublication_js_1.publishFirmwareExtraction)({
                            files: __classPrivateFieldGet(this, _FirmwareProvider_files, "f"),
                            workspacePath: root.path,
                            deadline: deadline,
                            outputDirectory: request.input.output_directory,
                            entries: entries,
                            normalized: normalized,
                            selection: target.selection,
                            maxDepth: request.input.max_depth,
                            engine: engine,
                            signal: signal,
                            retainCleanup: function (tree, lease, failure) {
                                var _a;
                                ownedRootLease_1.bindCleanupError(failure);
                                var pending = (_a = __classPrivateFieldGet(_this, _FirmwareProvider_pendingCleanup, "f").get(ownedRoot_1.path)) !== null && _a !== void 0 ? _a : {
                                    root: ownedRoot_1,
                                    rootLease: ownedRootLease_1,
                                    engine: engineName,
                                    operation: request.operation,
                                };
                                pending.tree = { tree: tree, lease: lease };
                                __classPrivateFieldGet(_this, _FirmwareProvider_pendingCleanup, "f").set(ownedRoot_1.path, pending);
                            },
                        })];
                case 12:
                    result = _a.sent();
                    raw = { report: report, execution: processRun, version_execution: versionRun };
                    _a.label = 13;
                case 13:
                    catalog = engineName === "binwalk"
                        ? FirmwareRelease_js_1.BINWALK_PROVIDER_IDENTITY
                        : FirmwareRelease_js_1.UNBLOB_PROVIDER_IDENTITY;
                    outcome = (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, __assign(__assign({}, catalog), { version: admitted.version }), {
                        subject: target.subject,
                        rawResult: raw,
                        limitations: __spreadArray(__spreadArray([], limitations, true), (admitted.status === "compatible"
                            ? [admitted.limitation]
                            : []), true),
                        locations: [
                            {
                                kind: "file-offset-range",
                                start: target.selection.offset,
                                end: target.selection.offset + target.selection.length,
                            },
                        ],
                    }));
                    return [3 /*break*/, 15];
                case 14:
                    cause_7 = _a.sent();
                    failure = (0, FirmwareFailures_js_1.firmwareFailure)(cause_7, engineName, request.operation, deadline);
                    outcome = (0, result_js_1.err)(failure);
                    return [3 /*break*/, 15];
                case 15: return [4 /*yield*/, finishFirmwareWorkspace(root, outcome, engineName, request, rootLease, signal, deadline)];
                case 16:
                    finished = _a.sent();
                    if (!finished.ok &&
                        finished.error.cleanupIncomplete &&
                        root !== undefined &&
                        rootLease !== undefined &&
                        finished.error.cleanupResources.includes(root.path) &&
                        !__classPrivateFieldGet(this, _FirmwareProvider_pendingCleanup, "f").has(root.path))
                        __classPrivateFieldGet(this, _FirmwareProvider_pendingCleanup, "f").set(root.path, {
                            root: root,
                            rootLease: rootLease,
                            engine: engineName,
                            operation: request.operation,
                        });
                    if (!finished.ok &&
                        root !== undefined &&
                        rootLease !== undefined &&
                        finished.error.cleanupResources.includes(root.path))
                        rootLease.bindCleanupError(finished.error);
                    if (finished.ok && signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)((0, FirmwareFailures_js_1.firmwareCancellation)(request.operation, signal.reason, deadline).retainPartialObservation(completedFirmwareObservation(finished.value)))];
                    return [2 /*return*/, finished];
            }
        });
    });
};
/** Keep a completed extraction beside cleanup failure, or skip removal when ownership is uncertain. */
var finishFirmwareWorkspace = function (root, outcome, engineName, request, rootLease, signal, deadline) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_8, cleanup, primary;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!outcome.ok &&
                    outcome.error.cleanupIncomplete &&
                    (root === undefined || outcome.error.cleanupResources.includes(root.path)))
                    return [2 /*return*/, outcome];
                _b.label = 1;
            case 1:
                _b.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (rootLease === null || rootLease === void 0 ? void 0 : rootLease.release())];
            case 2:
                _b.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_8 = _b.sent();
                cleanup = new providerCleanupError_js_1.ProviderCleanupError(engineName, __spreadArray([
                    (_a = root === null || root === void 0 ? void 0 : root.path) !== null && _a !== void 0 ? _a : "unknown"
                ], (outcome.ok && request.operation === "extract_firmware"
                    ? [request.input.output_directory]
                    : []), true), { reason: cause_8 instanceof Error ? cause_8.message : String(cause_8) }, __assign({ cause: cause_8, operation: request.operation }, (outcome.ok
                    ? {
                        partialObservation: completedFirmwareObservation(outcome.value),
                    }
                    : outcome.error.partialObservation === undefined
                        ? {}
                        : { partialObservation: outcome.error.partialObservation })));
                rootLease === null || rootLease === void 0 ? void 0 : rootLease.bindCleanupError(cleanup);
                if (outcome.ok && signal.aborted) {
                    primary = (0, FirmwareFailures_js_1.firmwareCancellation)(request.operation, signal.reason, deadline);
                    primary.retainPartialObservation(completedFirmwareObservation(outcome.value));
                    return [2 /*return*/, (0, result_js_1.err)((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, request.operation).bindCleanupDependencies([cleanup]))];
                }
                return [2 /*return*/, (0, result_js_1.err)(outcome.ok
                        ? cleanup
                        : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(outcome.error, cleanup, request.operation).bindCleanupDependencies([outcome.error, cleanup]))];
            case 4: return [2 /*return*/, outcome];
        }
    });
}); };
var completedFirmwareObservation = function (execution) { return ({
    kind: "firmware",
    result: execution.result,
    provenance: jsonValue_js_1.jsonValueSchema.parse(__assign({ raw_result: execution.rawResult, provider: execution.provider, subject: execution.subject, locations: execution.locations, limitations: execution.limitations }, (execution.analysisProfile === undefined
        ? {}
        : { analysis_profile: execution.analysisProfile }))),
}); };
