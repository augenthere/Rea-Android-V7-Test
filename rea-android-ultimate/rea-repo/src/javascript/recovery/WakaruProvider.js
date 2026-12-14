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
var _WakaruProvider_instances, _WakaruProvider_tail, _WakaruProvider_closing, _WakaruProvider_closePromise, _WakaruProvider_pendingCleanup, _WakaruProvider_recover, _WakaruProvider_retire;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WakaruProvider = void 0;
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var SafeOutputTree_js_1 = require("../../artifacts/SafeOutputTree.js");
var SafeOutputTreeCreationFailure_js_1 = require("../../artifacts/SafeOutputTreeCreationFailure.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var javascriptRecovery_js_1 = require("../../domain/javascript/javascriptRecovery.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var result_js_1 = require("../../domain/result.js");
var RecoveryFiles_js_1 = require("./RecoveryFiles.js");
var WakaruCommand_js_1 = require("./WakaruCommand.js");
var WakaruExecution_js_1 = require("./WakaruExecution.js");
var WakaruRelease_js_1 = require("./WakaruRelease.js");
var OPERATION = "recover_javascript_sources";
/** Serialized recovery adapter retaining failed process, workspace and publication cleanup. */
var WakaruProvider = /** @class */ (function () {
    function WakaruProvider(environment, launcher) {
        if (environment === void 0) { environment = process.env; }
        _WakaruProvider_instances.add(this);
        this.environment = environment;
        this.launcher = launcher;
        _WakaruProvider_tail.set(this, Promise.resolve());
        _WakaruProvider_closing.set(this, false);
        _WakaruProvider_closePromise.set(this, void 0);
        _WakaruProvider_pendingCleanup.set(this, void 0);
    }
    /** Recover selected scripts using validated reports and verified output bytes. */
    WakaruProvider.prototype.recover = function (input, options) {
        var _this = this;
        if (__classPrivateFieldGet(this, _WakaruProvider_closing, "f"))
            return Promise.resolve((0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError("wakaru", [], { reason: "Provider is closing" }, { operation: OPERATION })));
        var operation = __classPrivateFieldGet(this, _WakaruProvider_tail, "f").then(function () {
            return __classPrivateFieldGet(_this, _WakaruProvider_closing, "f")
                ? (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError("wakaru", [], { reason: "Provider is closing" }, { operation: OPERATION }))
                : __classPrivateFieldGet(_this, _WakaruProvider_instances, "m", _WakaruProvider_recover).call(_this, input, options);
        });
        __classPrivateFieldSet(this, _WakaruProvider_tail, operation.then(function () { return undefined; }, function () { return undefined; }), "f");
        return operation;
    };
    WakaruProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                __classPrivateFieldSet(this, _WakaruProvider_closing, true, "f");
                __classPrivateFieldSet(this, _WakaruProvider_closePromise, (_a = __classPrivateFieldGet(this, _WakaruProvider_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _WakaruProvider_tail, "f")
                    .then(function () { return __awaiter(_this, void 0, void 0, function () {
                    var failure;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _WakaruProvider_instances, "m", _WakaruProvider_retire).call(this)];
                            case 1:
                                failure = _a.sent();
                                if (failure !== undefined)
                                    throw failure;
                                return [2 /*return*/];
                        }
                    });
                }); })
                    .catch(function (cause) {
                    __classPrivateFieldSet(_this, _WakaruProvider_closePromise, undefined, "f");
                    throw cause;
                }), "f");
                return [2 /*return*/, __classPrivateFieldGet(this, _WakaruProvider_closePromise, "f")];
            });
        });
    };
    return WakaruProvider;
}());
exports.WakaruProvider = WakaruProvider;
_WakaruProvider_tail = new WeakMap(), _WakaruProvider_closing = new WeakMap(), _WakaruProvider_closePromise = new WeakMap(), _WakaruProvider_pendingCleanup = new WeakMap(), _WakaruProvider_instances = new WeakSet(), _WakaruProvider_recover = function _WakaruProvider_recover(input, options) {
    return __awaiter(this, void 0, void 0, function () {
        var pending, root, tree, failed, execution, deadline, engine, inputs, staging, sources, cause_1, cause_2, failure, residuals, cleanupFailures, cleanupOwner, failedTree, cause_3, failedRoot, cause_4;
        var _a, _b, _c, _d, _e;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _WakaruProvider_instances, "m", _WakaruProvider_retire).call(this)];
                case 1:
                    pending = _f.sent();
                    if (pending !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(pending)];
                    deadline = performance.now() + WakaruRelease_js_1.RECOVERY_LIMITS.timeoutMs;
                    _f.label = 2;
                case 2:
                    _f.trys.push([2, 15, , 16]);
                    (0, RecoveryFiles_js_1.checkRecoveryCancellation)(options === null || options === void 0 ? void 0 : options.signal);
                    return [4 /*yield*/, (0, WakaruCommand_js_1.resolveWakaruCommand)(this.environment)];
                case 3:
                    engine = _f.sent();
                    return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-wakaru-"))];
                case 4:
                    root = _f.sent();
                    inputs = (0, node_path_1.join)(root, "inputs");
                    staging = (0, node_path_1.join)(root, "modules");
                    return [4 /*yield*/, (0, promises_1.mkdir)(inputs, { mode: 448 })];
                case 5:
                    _f.sent();
                    return [4 /*yield*/, (0, promises_1.mkdir)(staging, { mode: 448 })];
                case 6:
                    _f.sent();
                    return [4 /*yield*/, (0, RecoveryFiles_js_1.snapshotRecoveryInputs)(__spreadArray([input.path], ((_a = input.additional_paths) !== null && _a !== void 0 ? _a : []), true), inputs, options === null || options === void 0 ? void 0 : options.signal)];
                case 7:
                    sources = _f.sent();
                    _f.label = 8;
                case 8:
                    _f.trys.push([8, 10, , 11]);
                    return [4 /*yield*/, SafeOutputTree_js_1.SafeOutputTree.create(input.output_directory)];
                case 9:
                    tree = _f.sent();
                    return [3 /*break*/, 11];
                case 10:
                    cause_1 = _f.sent();
                    if (cause_1 instanceof SafeOutputTreeCreationFailure_js_1.SafeOutputTreeCreationFailure)
                        tree = cause_1.tree;
                    throw (0, RecoveryFiles_js_1.recoveryInputFailure)("output_directory", "Cannot create new recovery directory ".concat(input.output_directory, ": ").concat((0, RecoveryFiles_js_1.recoveryFailureMessage)(cause_1)), cause_1);
                case 11: return [4 /*yield*/, (0, WakaruExecution_js_1.prepareWakaruExecution)({
                        root: root,
                        tree: tree,
                        input: input,
                        sources: sources,
                        engine: engine,
                        environment: this.environment,
                        launcher: this.launcher,
                        options: options,
                        deadline: deadline,
                    })];
                case 12:
                    execution = _f.sent();
                    (0, RecoveryFiles_js_1.checkRecoveryDeadline)(deadline, options === null || options === void 0 ? void 0 : options.signal);
                    return [4 /*yield*/, (0, promises_1.rm)(root, { recursive: true, force: true })];
                case 13:
                    _f.sent();
                    root = undefined;
                    (0, RecoveryFiles_js_1.checkRecoveryDeadline)(deadline, options === null || options === void 0 ? void 0 : options.signal);
                    return [4 /*yield*/, tree.commit(options === null || options === void 0 ? void 0 : options.signal)];
                case 14:
                    _f.sent();
                    return [3 /*break*/, 16];
                case 15:
                    cause_2 = _f.sent();
                    failed = { cause: cause_2 };
                    return [3 /*break*/, 16];
                case 16:
                    if (!(failed !== undefined)) return [3 /*break*/, 25];
                    failure = failed.cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                        failed.cause.reason === "cancelled"
                        ? new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, { cause: failed.cause })
                        : failed.cause;
                    residuals = [];
                    cleanupFailures = [];
                    cleanupOwner = failure instanceof WakaruCommand_js_1.WakaruCleanupFailure
                        ? failure.cleanupOwner
                        : undefined;
                    failedTree = void 0;
                    _f.label = 17;
                case 17:
                    _f.trys.push([17, 19, , 20]);
                    return [4 /*yield*/, (tree === null || tree === void 0 ? void 0 : tree.rollback())];
                case 18:
                    _f.sent();
                    return [3 /*break*/, 20];
                case 19:
                    cause_3 = _f.sent();
                    if (tree !== undefined) {
                        failedTree = tree;
                        residuals.push(tree.outputRoot);
                        cleanupFailures.push({
                            resource: tree.outputRoot,
                            reason: (0, RecoveryFiles_js_1.recoveryFailureMessage)(cause_3),
                        });
                    }
                    return [3 /*break*/, 20];
                case 20:
                    if (cleanupOwner !== undefined)
                        residuals.push((_c = (_b = cleanupOwner.launch.ownership) === null || _b === void 0 ? void 0 : _b.runId) !== null && _c !== void 0 ? _c : "wakaru-worker");
                    if (!(root !== undefined && cleanupOwner === undefined)) return [3 /*break*/, 24];
                    failedRoot = root;
                    _f.label = 21;
                case 21:
                    _f.trys.push([21, 23, , 24]);
                    return [4 /*yield*/, (0, promises_1.rm)(failedRoot, { recursive: true, force: true })];
                case 22:
                    _f.sent();
                    root = undefined;
                    return [3 /*break*/, 24];
                case 23:
                    cause_4 = _f.sent();
                    residuals.push(failedRoot);
                    cleanupFailures.push({
                        resource: failedRoot,
                        reason: (0, RecoveryFiles_js_1.recoveryFailureMessage)(cause_4),
                    });
                    return [3 /*break*/, 24];
                case 24:
                    if (cleanupOwner !== undefined ||
                        failedTree !== undefined ||
                        root !== undefined) {
                        __classPrivateFieldSet(this, _WakaruProvider_pendingCleanup, {
                            root: root,
                            process: cleanupOwner,
                            tree: failedTree,
                        }, "f");
                        if (root !== undefined)
                            residuals.push(root);
                        root = undefined;
                    }
                    if (residuals.length > 0)
                        return [2 /*return*/, (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError("wakaru", residuals, __assign(__assign({}, (failure instanceof WakaruCommand_js_1.WakaruCleanupFailure
                                ? failure.diagnostics
                                : {})), { previous_error: failure instanceof WakaruCommand_js_1.WakaruCleanupFailure
                                    ? ((_e = (_d = failure.diagnostics) === null || _d === void 0 ? void 0 : _d.previous_error) !== null && _e !== void 0 ? _e : null)
                                    : (0, RecoveryFiles_js_1.recoveryFailureMessage)(failure), cleanup_failures: cleanupFailures }), __assign({ operation: OPERATION, cause: failure }, ((tree === null || tree === void 0 ? void 0 : tree.published) && execution !== undefined
                                ? {
                                    partialObservation: {
                                        kind: "javascript-recovery",
                                        result: javascriptRecovery_js_1.javascriptRecoveryResultSchema.parse(execution.result),
                                    },
                                }
                                : {}))))];
                    if ((tree === null || tree === void 0 ? void 0 : tree.published) === true && execution !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(execution)];
                    return [2 /*return*/, (0, result_js_1.err)(failure instanceof analysisErrorBase_js_1.AnalysisError
                            ? failure
                            : new providerAdapterError_js_1.ProviderAdapterError("wakaru", OPERATION, {
                                cause: failure,
                                diagnostics: { reason: (0, RecoveryFiles_js_1.recoveryFailureMessage)(failure) },
                            }))];
                case 25: return [2 /*return*/, execution === undefined
                        ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Recovery returned no execution"))
                        : (0, result_js_1.ok)(execution)];
            }
        });
    });
}, _WakaruProvider_retire = function _WakaruProvider_retire() {
    return __awaiter(this, void 0, void 0, function () {
        var pending, stopped, tree, cause_5, root, cause_6;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    pending = __classPrivateFieldGet(this, _WakaruProvider_pendingCleanup, "f");
                    if (pending === undefined)
                        return [2 /*return*/, undefined];
                    if (!(pending.process !== undefined)) return [3 /*break*/, 2];
                    return [4 /*yield*/, pending.process.stop()];
                case 1:
                    stopped = _c.sent();
                    if (stopped.status === "incomplete")
                        return [2 /*return*/, new providerCleanupError_js_1.ProviderCleanupError("wakaru", __spreadArray([
                                (_b = (_a = pending.process.launch.ownership) === null || _a === void 0 ? void 0 : _a.runId) !== null && _b !== void 0 ? _b : "wakaru-worker"
                            ], (pending.root === undefined ? [] : [pending.root]), true), { reason: stopped.reason }, { operation: OPERATION })];
                    pending.process = undefined;
                    _c.label = 2;
                case 2:
                    if (!(pending.tree !== undefined)) return [3 /*break*/, 6];
                    tree = pending.tree;
                    _c.label = 3;
                case 3:
                    _c.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, tree.rollback()];
                case 4:
                    _c.sent();
                    pending.tree = undefined;
                    return [3 /*break*/, 6];
                case 5:
                    cause_5 = _c.sent();
                    return [2 /*return*/, new providerCleanupError_js_1.ProviderCleanupError("wakaru", [tree.outputRoot], { reason: (0, RecoveryFiles_js_1.recoveryFailureMessage)(cause_5) }, { operation: OPERATION, cause: cause_5 })];
                case 6:
                    if (!(pending.root !== undefined)) return [3 /*break*/, 10];
                    root = pending.root;
                    _c.label = 7;
                case 7:
                    _c.trys.push([7, 9, , 10]);
                    return [4 /*yield*/, (0, promises_1.rm)(root, { recursive: true, force: true })];
                case 8:
                    _c.sent();
                    pending.root = undefined;
                    return [3 /*break*/, 10];
                case 9:
                    cause_6 = _c.sent();
                    return [2 /*return*/, new providerCleanupError_js_1.ProviderCleanupError("wakaru", [root], { reason: (0, RecoveryFiles_js_1.recoveryFailureMessage)(cause_6) }, { operation: OPERATION, cause: cause_6 })];
                case 10:
                    __classPrivateFieldSet(this, _WakaruProvider_pendingCleanup, undefined, "f");
                    return [2 /*return*/, undefined];
            }
        });
    });
};
