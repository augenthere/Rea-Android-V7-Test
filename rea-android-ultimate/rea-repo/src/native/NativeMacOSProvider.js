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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _NativeMacOSProvider_capabilities, _NativeMacOSProvider_environment, _NativeMacOSProvider_tracerFactory, _NativeMacOSProvider_privateRuntimeRootFactory, _NativeMacOSClient_instances, _NativeMacOSClient_pendingNativeUiRuntimes, _NativeMacOSClient_pendingCommands, _NativeMacOSClient_signatureResources, _NativeMacOSClient_nativeUiTail, _NativeMacOSClient_closed, _NativeMacOSClient_observeNativeUi, _NativeMacOSClient_serializeNativeUi, _NativeMacOSClient_retryNativeUiCleanup, _NativeMacOSClient_retryNativeCommandCleanup, _NativeMacOSClient_nativeUiCleanupFailure, _NativeMacOSClient_dispatch, _NativeMacOSClient_listArchitectures, _NativeMacOSClient_demangle, _NativeMacOSClient_inspectSignature, _NativeMacOSClient_inspectBoundSignature, _NativeMacOSClient_inspectMixedSignatureSlices, _NativeMacOSClient_captureSignature, _NativeMacOSClient_inspectPlist, _NativeMacOSClient_inspectMacho, _NativeMacOSClient_run;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NativeMacOSProvider = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var NativeMacOSProviderMetadata_js_1 = require("./NativeMacOSProviderMetadata.js");
var AppleDispatchMetadata_js_1 = require("./AppleDispatchMetadata.js");
var NativeUiObservation_js_1 = require("./NativeUiObservation.js");
var LldbCallTracer_js_1 = require("./LldbCallTracer.js");
var NativeCallObservation_js_1 = require("./NativeCallObservation.js");
var node_path_1 = require("node:path");
var promises_1 = require("node:fs/promises");
var zod_1 = require("zod");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var nativeToolContracts_js_1 = require("../contracts/native/nativeToolContracts.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var objcSwiftMetadata_js_1 = require("../domain/native/objcSwiftMetadata.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var propertyListKeys_js_1 = require("../domain/propertyListKeys.js");
var nativeInspection_js_1 = require("../domain/native/nativeInspection.js");
var result_js_1 = require("../domain/result.js");
var CommandRunner_js_1 = require("./CommandRunner.js");
var SignatureTargetBinding_js_1 = require("./SignatureTargetBinding.js");
var codesign_js_1 = require("./parsers/codesign.js");
var demangle_js_1 = require("./parsers/demangle.js");
var lipo_js_1 = require("./parsers/lipo.js");
var plist_js_1 = require("./parsers/plist.js");
var NativeMachoInspection_js_1 = require("./NativeMachoInspection.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var NativeUiHelperRuntime_js_1 = require("./NativeUiHelperRuntime.js");
/** Read-only semantic provider composed from Xcode command-line utilities. */
var NativeMacOSProvider = /** @class */ (function () {
    function NativeMacOSProvider(environment, runner, platform, tracerFactory, privateRuntimeRootFactory) {
        if (runner === void 0) { runner = new CommandRunner_js_1.XcrunCommandRunner(environment); }
        if (platform === void 0) { platform = process.platform; }
        var _this = this;
        this.runner = runner;
        _NativeMacOSProvider_capabilities.set(this, void 0);
        _NativeMacOSProvider_environment.set(this, void 0);
        _NativeMacOSProvider_tracerFactory.set(this, void 0);
        _NativeMacOSProvider_privateRuntimeRootFactory.set(this, void 0);
        __classPrivateFieldSet(this, _NativeMacOSProvider_environment, (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment, platform), "f");
        __classPrivateFieldSet(this, _NativeMacOSProvider_tracerFactory, tracerFactory !== null && tracerFactory !== void 0 ? tracerFactory : (function () { return new LldbCallTracer_js_1.LldbCallTracer(__classPrivateFieldGet(_this, _NativeMacOSProvider_environment, "f")); }), "f");
        __classPrivateFieldSet(this, _NativeMacOSProvider_privateRuntimeRootFactory, privateRuntimeRootFactory, "f");
        __classPrivateFieldSet(this, _NativeMacOSProvider_capabilities, (0, NativeMacOSProviderMetadata_js_1.nativeMacOSCapabilities)(platform), "f");
    }
    NativeMacOSProvider.prototype.identity = function () {
        return NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY;
    };
    NativeMacOSProvider.prototype.capabilities = function () {
        return __classPrivateFieldGet(this, _NativeMacOSProvider_capabilities, "f");
    };
    NativeMacOSProvider.prototype.createClient = function (target) {
        return new NativeMacOSClient(target, this.runner, __classPrivateFieldGet(this, _NativeMacOSProvider_tracerFactory, "f").call(this), __classPrivateFieldGet(this, _NativeMacOSProvider_environment, "f"), __classPrivateFieldGet(this, _NativeMacOSProvider_privateRuntimeRootFactory, "f"));
    };
    return NativeMacOSProvider;
}());
exports.NativeMacOSProvider = NativeMacOSProvider;
_NativeMacOSProvider_capabilities = new WeakMap(), _NativeMacOSProvider_environment = new WeakMap(), _NativeMacOSProvider_tracerFactory = new WeakMap(), _NativeMacOSProvider_privateRuntimeRootFactory = new WeakMap();
var NativeMacOSClient = /** @class */ (function () {
    function NativeMacOSClient(target, runner, tracer, environment, privateRuntimeRootFactory) {
        _NativeMacOSClient_instances.add(this);
        this.target = target;
        this.runner = runner;
        this.tracer = tracer;
        this.environment = environment;
        this.privateRuntimeRootFactory = privateRuntimeRootFactory;
        _NativeMacOSClient_pendingNativeUiRuntimes.set(this, new Set());
        _NativeMacOSClient_pendingCommands.set(this, new Set());
        _NativeMacOSClient_signatureResources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _NativeMacOSClient_nativeUiTail.set(this, Promise.resolve());
        _NativeMacOSClient_closed.set(this, false);
    }
    NativeMacOSClient.prototype.execute = function (operation, parameters, options) {
        return __awaiter(this, void 0, void 0, function () {
            var input, result, cause_1, cancellation, result, observation, cause_2;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _NativeMacOSClient_closed, "f"))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, "Native provider client is closed"))];
                        if (((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                        if (operation === "health")
                            return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(null, NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY))];
                        if (!(operation === "inspect_native_dispatch_metadata")) return [3 /*break*/, 4];
                        input = (0, toolContracts_js_1.toolContract)(operation).inputSchema.safeParse(parameters);
                        if (!input.success)
                            return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, input.error.issues, parameters, {
                                    cause: input.error,
                                }))];
                        if (!(0, objcSwiftMetadata_js_1.isAppleDispatchMetadataTarget)(this.target))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, "Binary Apple metadata requires Mach-O; other providers can report symbol-only metadata"))];
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, (0, AppleDispatchMetadata_js_1.inspectAppleDispatchMetadata)(this.target, input.data.max_records, options === null || options === void 0 ? void 0 : options.signal)];
                    case 2:
                        result = _c.sent();
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, result.provider, {
                                locations: [{ kind: "artifact-path", path: this.target.path }],
                                limitations: result.result.coverage.flatMap(function (_a) {
                                    var reason = _a.reason;
                                    return reason === null ? [] : [reason];
                                }),
                            }))];
                    case 3:
                        cause_1 = _c.sent();
                        if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                            return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                        cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause_1);
                        if (cancellation !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                                    cause: cancellation.reason,
                                }))];
                        return [2 /*return*/, (0, result_js_1.err)(((_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.aborted)
                                ? new analysisErrorCore_js_1.AnalysisCancelledError(operation)
                                : new providerAdapterError_js_1.ProviderAdapterError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, {
                                    cause: cause_1,
                                    diagnostics: {
                                        target_path: this.target.path,
                                        reason: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                                    },
                                }))];
                    case 4:
                        if (!isNativeOperation(operation))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, "Operation is not implemented by native macOS tools."))];
                        if (!(operation === "observe_native_calls")) return [3 /*break*/, 6];
                        return [4 /*yield*/, (0, NativeCallObservation_js_1.observeNativeCalls)(this.target, parameters, this.tracer, options === null || options === void 0 ? void 0 : options.signal)];
                    case 5:
                        result = _c.sent();
                        return [2 /*return*/, result.ok
                                ? (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result.value, NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY, {
                                    limitations: result.value.limitations,
                                    locations: [{ kind: "artifact-path", path: this.target.path }],
                                }))
                                : result];
                    case 6:
                        if (operation === "observe_native_ui" ||
                            operation === "capture_native_ui_scenario") {
                            return [2 /*return*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_observeNativeUi).call(this, operation, parameters, options === null || options === void 0 ? void 0 : options.signal)];
                        }
                        _c.label = 7;
                    case 7:
                        _c.trys.push([7, 9, , 10]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_dispatch).call(this, operation, parameters, options === null || options === void 0 ? void 0 : options.signal)];
                    case 8:
                        observation = _c.sent();
                        return [2 /*return*/, observation.ok
                                ? (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(observation.value.result, NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY, {
                                    limitations: observation.value.limitations,
                                    locations: observation.value.locations,
                                }))
                                : observation];
                    case 9:
                        cause_2 = _c.sent();
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Native output parsing failed", {
                                cause: cause_2,
                            }))];
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    NativeMacOSClient.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var uiCleanupFailures, signatureCleanup, cause_3, observation, commandCleanup, result, cleanupErrors, _i, cleanupErrors_1, cleanupError;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        __classPrivateFieldSet(this, _NativeMacOSClient_closed, true, "f");
                        return [4 /*yield*/, Promise.allSettled(__classPrivateFieldGet(this, _NativeMacOSClient_pendingCommands, "f"))];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_serializeNativeUi).call(this, function () {
                                return __classPrivateFieldGet(_this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_retryNativeUiCleanup).call(_this);
                            })];
                    case 2:
                        uiCleanupFailures = _a.sent();
                        _a.label = 3;
                    case 3:
                        _a.trys.push([3, 5, , 6]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_signatureResources, "f").close()];
                    case 4:
                        _a.sent();
                        return [3 /*break*/, 6];
                    case 5:
                        cause_3 = _a.sent();
                        observation = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_3, "signature-snapshot");
                        signatureCleanup = new providerCleanupError_js_1.ProviderCleanupError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, observation.resources, { reason: observation.reason }, { operation: "close_binary", cause: cause_3 });
                        return [3 /*break*/, 6];
                    case 6: return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_retryNativeCommandCleanup).call(this)];
                    case 7:
                        commandCleanup = _a.sent();
                        return [4 /*yield*/, this.tracer.close()];
                    case 8:
                        result = _a.sent();
                        cleanupErrors = __spreadArray(__spreadArray(__spreadArray([], (uiCleanupFailures.length === 0
                            ? []
                            : [__classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_nativeUiCleanupFailure).call(this, uiCleanupFailures, "close_binary")]), true), (commandCleanup === undefined ? [] : [commandCleanup]), true), (signatureCleanup === undefined ? [] : [signatureCleanup]), true);
                        for (_i = 0, cleanupErrors_1 = cleanupErrors; _i < cleanupErrors_1.length; _i++) {
                            cleanupError = cleanupErrors_1[_i];
                            result = result.ok
                                ? (0, result_js_1.err)(cleanupError)
                                : (0, result_js_1.err)((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, cleanupError));
                        }
                        return [2 /*return*/, result];
                }
            });
        });
    };
    return NativeMacOSClient;
}());
_NativeMacOSClient_pendingNativeUiRuntimes = new WeakMap(), _NativeMacOSClient_pendingCommands = new WeakMap(), _NativeMacOSClient_signatureResources = new WeakMap(), _NativeMacOSClient_nativeUiTail = new WeakMap(), _NativeMacOSClient_closed = new WeakMap(), _NativeMacOSClient_instances = new WeakSet(), _NativeMacOSClient_observeNativeUi = function _NativeMacOSClient_observeNativeUi(operation, parameters, signal) {
    var _this = this;
    return __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_serializeNativeUi).call(this, function () { return __awaiter(_this, void 0, void 0, function () {
        var earlierCleanupFailures, runtime, result, cause_4, cause_5, cleanup;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _NativeMacOSClient_closed, "f"))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, "Native provider client is closed"))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_retryNativeUiCleanup).call(this)];
                case 1:
                    earlierCleanupFailures = _a.sent();
                    if (earlierCleanupFailures.length > 0)
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_nativeUiCleanupFailure).call(this, earlierCleanupFailures, operation))];
                    runtime = (0, NativeUiHelperRuntime_js_1.createNativeUiHelperRuntime)(this.environment);
                    __classPrivateFieldGet(this, _NativeMacOSClient_pendingNativeUiRuntimes, "f").add(runtime);
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, (0, NativeUiObservation_js_1.observeNativeUi)(this.target, operation, parameters, {
                            environment: this.environment,
                            signal: signal,
                            runtime: runtime,
                        })];
                case 3:
                    result = _a.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_4 = _a.sent();
                    result = (0, result_js_1.err)(cause_4 instanceof analysisErrorBase_js_1.AnalysisError
                        ? cause_4
                        : new providerAdapterError_js_1.ProviderAdapterError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, { cause: cause_4 }));
                    return [3 /*break*/, 5];
                case 5:
                    _a.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, runtime.close()];
                case 6:
                    _a.sent();
                    __classPrivateFieldGet(this, _NativeMacOSClient_pendingNativeUiRuntimes, "f").delete(runtime);
                    return [3 /*break*/, 8];
                case 7:
                    cause_5 = _a.sent();
                    cleanup = __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_nativeUiCleanupFailure).call(this, [{ runtime: runtime, cause: cause_5 }], operation, result.ok ? result.value : undefined);
                    return [2 /*return*/, (0, result_js_1.err)(result.ok
                            ? cleanup
                            : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, cleanup, operation))];
                case 8: return [2 /*return*/, result.ok
                        ? (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result.value, NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY, {
                            limitations: result.value.limitations,
                        }))
                        : result];
            }
        });
    }); });
}, _NativeMacOSClient_serializeNativeUi = function _NativeMacOSClient_serializeNativeUi(operation) {
    var call = __classPrivateFieldGet(this, _NativeMacOSClient_nativeUiTail, "f").then(operation, operation);
    __classPrivateFieldSet(this, _NativeMacOSClient_nativeUiTail, call.then(function () { return undefined; }, function () { return undefined; }), "f");
    return call;
}, _NativeMacOSClient_retryNativeUiCleanup = function _NativeMacOSClient_retryNativeUiCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, _i, _a, runtime, cause_6;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    failures = [];
                    _i = 0, _a = __classPrivateFieldGet(this, _NativeMacOSClient_pendingNativeUiRuntimes, "f");
                    _b.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 6];
                    runtime = _a[_i];
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, runtime.close()];
                case 3:
                    _b.sent();
                    __classPrivateFieldGet(this, _NativeMacOSClient_pendingNativeUiRuntimes, "f").delete(runtime);
                    return [3 /*break*/, 5];
                case 4:
                    cause_6 = _b.sent();
                    failures.push({ runtime: runtime, cause: cause_6 });
                    return [3 /*break*/, 5];
                case 5:
                    _i++;
                    return [3 /*break*/, 1];
                case 6: return [2 /*return*/, failures];
            }
        });
    });
}, _NativeMacOSClient_retryNativeCommandCleanup = function _NativeMacOSClient_retryNativeCommandCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, cause_7;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (this.runner.retryCleanup === undefined)
                        return [2 /*return*/, undefined];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, this.runner.retryCleanup()];
                case 2:
                    failures = _a.sent();
                    return [2 /*return*/, failures.length === 0
                            ? undefined
                            : nativeCommandCleanupFailure(failures)];
                case 3:
                    cause_7 = _a.sent();
                    return [2 /*return*/, new providerCleanupError_js_1.ProviderCleanupError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, ["native-command-process-cleanup"], {
                            reason: cause_7 instanceof Error
                                ? cause_7.message || cause_7.name
                                : String(cause_7) || "native command cleanup failed unexpectedly",
                        }, { cause: cause_7 })];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _NativeMacOSClient_nativeUiCleanupFailure = function _NativeMacOSClient_nativeUiCleanupFailure(failures, operation, partialObservation) {
    var resources = failures.flatMap(function (_a) {
        var runtime = _a.runtime;
        return runtime.resources();
    });
    return new providerCleanupError_js_1.ProviderCleanupError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, resources.length === 0 ? ["native-ui-runtime"] : resources, {
        reason: "Native UI runtime cleanup remains incomplete",
        failures: failures.map(function (_a) {
            var runtime = _a.runtime, cause = _a.cause;
            return ({
                resources: __spreadArray([], runtime.resources(), true),
                reason: cause instanceof Error ? cause.message : String(cause),
            });
        }),
    }, __assign({ operation: operation, cause: new AggregateError(failures.map(function (_a) {
            var cause = _a.cause;
            return cause;
        }), "Native UI runtime cleanup failed") }, (partialObservation === undefined ? {} : { partialObservation: partialObservation })));
}, _NativeMacOSClient_dispatch = function _NativeMacOSClient_dispatch(operation, parameters, signal) {
    switch (operation) {
        case "observe_native_ui":
        case "capture_native_ui_scenario":
        case "observe_native_calls":
            return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, "UI observation uses its explicit authority boundary")));
        case "inspect_macho":
            return __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_inspectMacho).call(this, signal);
        case "inspect_signature":
            return __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_inspectSignature).call(this, signal);
        case "inspect_plist":
            return __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_inspectPlist).call(this, parameters, signal);
        case "list_architectures":
            return __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_listArchitectures).call(this, signal);
        case "demangle_swift":
            return __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_demangle).call(this, parameters, signal);
    }
}, _NativeMacOSClient_listArchitectures = function _NativeMacOSClient_listArchitectures(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var capture, provenance, architectures, result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    // lipo reads only Mach-O; its refusal of a PE, ELF, or plist target is not
                    // a tool failure that a retry or `rea doctor` could repair.
                    if (!(0, binaryTargetTypes_js_1.isMachOFormat)(this.target.format))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, "list_architectures", "Active artifact is not Mach-O."))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_run).call(this, "list_architectures", "lipo", ["-detailed_info", this.target.path], { signal: signal })];
                case 1:
                    capture = _a.sent();
                    if (!capture.ok)
                        return [2 /*return*/, capture];
                    provenance = [invocation(capture.value, this.target.path)];
                    architectures = (0, lipo_js_1.parseLipoOutput)(capture.value.stdout, this.target.path).architectures;
                    result = nativeInspection_js_1.listArchitecturesSchema.parse({
                        architectures: {
                            items: architectures,
                            total: architectures.length,
                            exhaustive: true,
                            limitations: [],
                        },
                        provenance: provenance,
                        limitations: [],
                    });
                    return [2 /*return*/, (0, result_js_1.ok)({
                            result: jsonValue_js_1.jsonValueSchema.parse(result),
                            limitations: [],
                            locations: (0, NativeMachoInspection_js_1.architectureLocations)(result.architectures.items),
                        })];
            }
        });
    });
}, _NativeMacOSClient_demangle = function _NativeMacOSClient_demangle(parameters, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var symbols, capture, provenance, result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    symbols = zod_1.z.array(zod_1.z.string()).safeParse(parameters.symbols);
                    if (!symbols.success)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("demangle_swift", "symbols were not parsed strings"))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_run).call(this, "demangle_swift", "swift-demangle", __spreadArray(["--compact", "--"], symbols.data, true), { signal: signal })];
                case 1:
                    capture = _a.sent();
                    if (!capture.ok)
                        return [2 /*return*/, capture];
                    provenance = [invocation(capture.value, this.target.path)];
                    result = nativeInspection_js_1.demangleSwiftSchema.parse({
                        symbols: (0, demangle_js_1.parseDemangledSymbols)(symbols.data, capture.value.stdout),
                        provenance: provenance,
                        limitations: [],
                    });
                    return [2 /*return*/, (0, result_js_1.ok)({
                            result: jsonValue_js_1.jsonValueSchema.parse(result),
                            limitations: [],
                            locations: [],
                        })];
            }
        });
    });
}, _NativeMacOSClient_inspectSignature = function _NativeMacOSClient_inspectSignature(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        return __generator(this, function (_a) {
            // This provider's signature inspection covers Mach-O code signatures
            // only. On another container, codesign's "not signed" verdict cannot
            // see a format-level signature such as a xar pkg signature, so
            // reporting it would claim unsigned for a layer that was never
            // evaluated.
            if (this.target.kind !== "executable" || !(0, binaryTargetTypes_js_1.isMachOFormat)(this.target.format))
                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, "inspect_signature", "Active artifact is not Mach-O; its container-level signature layer is not evaluated by codesign."))];
            return [2 /*return*/, (0, SignatureTargetBinding_js_1.withSignatureTarget)(this.target, __classPrivateFieldGet(this, _NativeMacOSClient_signatureResources, "f"), function (binding) { return __classPrivateFieldGet(_this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_inspectBoundSignature).call(_this, binding, signal); }, signal, this.privateRuntimeRootFactory)];
        });
    });
}, _NativeMacOSClient_inspectBoundSignature = function _NativeMacOSClient_inspectBoundSignature(binding, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var display, unsigned, displayFailure, requirements, requirementsFailure, entitlements, entitlementsFailure, parsed, _a, _b, _c, requirementText, entitlementValue, captures, limitations, mixedSigning, slices, provenance, version, result;
        var _d, _e;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_captureSignature).call(this, binding, ["-d", "--verbose=4"], signal)];
                case 1:
                    display = _f.sent();
                    if (!display.ok)
                        return [2 /*return*/, display];
                    unsigned = isNonzeroUnsignedObservation(display.value);
                    displayFailure = codeSignCaptureFailure(display.value);
                    if (displayFailure !== null)
                        return [2 /*return*/, (0, result_js_1.err)(displayFailure)];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_captureSignature).call(this, binding, ["-d", "-r-"], signal)];
                case 2:
                    requirements = _f.sent();
                    if (!requirements.ok)
                        return [2 /*return*/, requirements];
                    requirementsFailure = codeSignCaptureFailure(requirements.value);
                    if (requirementsFailure !== null)
                        return [2 /*return*/, (0, result_js_1.err)(requirementsFailure)];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_captureSignature).call(this, binding, ["-d", "--entitlements", ":-"], signal)];
                case 3:
                    entitlements = _f.sent();
                    if (!entitlements.ok)
                        return [2 /*return*/, entitlements];
                    entitlementsFailure = codeSignCaptureFailure(entitlements.value);
                    if (entitlementsFailure !== null)
                        return [2 /*return*/, (0, result_js_1.err)(entitlementsFailure)];
                    _a = codesign_js_1.parseCodeSignature;
                    _b = [display.value.stderr, unsigned];
                    _c = [[
                            binding.snapshotPath
                        ]];
                    return [4 /*yield*/, canonicalPath(binding.snapshotPath)];
                case 4:
                    parsed = _a.apply(void 0, _b.concat([__spreadArray.apply(void 0, _c.concat([(_f.sent()), true]))]));
                    requirementText = (_e = (_d = /designated\s*=>\s*(.+)$/mu.exec(requirements.value.stdout)) === null || _d === void 0 ? void 0 : _d[1]) !== null && _e !== void 0 ? _e : null;
                    entitlementValue = parseEntitlements(entitlements.value.stdout);
                    captures = [display.value, requirements.value, entitlements.value];
                    limitations = __spreadArray(__spreadArray(__spreadArray([], parsed.limitations, true), [
                        "Inspected a digest-verified Mach-O byte snapshot; filesystem-bound signing context and trust validation are not examined."
                    ], false), (entitlementValue.omittedPrototypeKeys === 0
                        ? []
                        : [
                            "Entitlements: ".concat((0, propertyListKeys_js_1.omittedPrototypeKeysLimitation)(entitlementValue.omittedPrototypeKeys)),
                        ]), true);
                    mixedSigning = !unsigned &&
                        (isNonzeroUnsignedObservation(requirements.value) ||
                            isNonzeroUnsignedObservation(entitlements.value));
                    if (!mixedSigning) return [3 /*break*/, 6];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_inspectMixedSignatureSlices).call(this, binding, parsed.format, {
                            requirements: requirements.value.exitCode,
                            entitlements: entitlements.value.exitCode,
                        }, signal)];
                case 5:
                    slices = _f.sent();
                    if (!slices.ok)
                        return [2 /*return*/, slices];
                    captures.push.apply(captures, slices.value.captures);
                    limitations.push.apply(limitations, slices.value.limitations);
                    _f.label = 6;
                case 6:
                    provenance = captures.map(function (capture) {
                        return invocation(capture, binding.snapshotPath);
                    });
                    return [4 /*yield*/, (0, SignatureTargetBinding_js_1.verifySignatureTarget)(this.target, binding, signal)];
                case 7:
                    version = _f.sent();
                    if (!version.ok)
                        return [2 /*return*/, version];
                    result = nativeInspection_js_1.inspectSignatureSchema.parse(__assign(__assign({}, parsed), { designated_requirement: requirementText, entitlements: entitlementValue.value, provenance: provenance, limitations: limitations }));
                    return [2 /*return*/, (0, result_js_1.ok)({
                            result: jsonValue_js_1.jsonValueSchema.parse(result),
                            limitations: result.limitations,
                            locations: [],
                        })];
            }
        });
    });
}, _NativeMacOSClient_inspectMixedSignatureSlices = function _NativeMacOSClient_inspectMixedSignatureSlices(binding, format, aggregateExits, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var captures, unsigned, unclassified, _i, _a, architecture, slice, limitations;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    captures = [];
                    unsigned = [];
                    unclassified = [];
                    _i = 0, _a = codeSignArchitectures(format, this.target);
                    _b.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 4];
                    architecture = _a[_i];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_captureSignature).call(this, binding, ["-d", "-a", architecture, "--verbose=4"], signal)];
                case 2:
                    slice = _b.sent();
                    if (!slice.ok)
                        return [2 /*return*/, slice];
                    captures.push(slice.value);
                    if (slice.value.exitCode === 0)
                        return [3 /*break*/, 3];
                    if (isNonzeroUnsignedObservation(slice.value))
                        unsigned.push(architecture);
                    else
                        unclassified.push(architecture);
                    _b.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4:
                    limitations = [
                        unsigned.length > 0
                            ? "Unsigned Mach-O slices: ".concat(unsigned.join(", "), ".")
                            : "One or more Mach-O slices are unsigned, but their architectures could not be classified.",
                    ];
                    if (unclassified.length > 0)
                        limitations.push("Signature state could not be classified for Mach-O slices: ".concat(unclassified.join(", "), "."));
                    if (aggregateExits.requirements !== 0)
                        limitations.push("The aggregate designated requirement is unavailable because Mach-O slices have mixed signing states.");
                    if (aggregateExits.entitlements !== 0)
                        limitations.push("The aggregate entitlements are unavailable because Mach-O slices have mixed signing states.");
                    return [2 /*return*/, (0, result_js_1.ok)({ captures: captures, limitations: limitations })];
            }
        });
    });
}, _NativeMacOSClient_captureSignature = function _NativeMacOSClient_captureSignature(binding, args, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var before, capture, cause_8, after;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, SignatureTargetBinding_js_1.verifySignatureTarget)(this.target, binding, signal)];
                case 1:
                    before = _a.sent();
                    if (!before.ok)
                        return [2 /*return*/, before];
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_run).call(this, "inspect_signature", "codesign", __spreadArray(__spreadArray([], args, true), [binding.snapshotPath], false), {
                            signal: signal,
                            acceptNonZero: true,
                        })];
                case 3:
                    capture = _a.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_8 = _a.sent();
                    capture = (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, "inspect_signature", {
                        cause: cause_8,
                        diagnostics: {
                            phase: "codesign-capture",
                            path: this.target.path,
                            reason: cause_8 instanceof Error ? cause_8.message : String(cause_8),
                        },
                    }));
                    return [3 /*break*/, 5];
                case 5: return [4 /*yield*/, (0, SignatureTargetBinding_js_1.verifySignatureTarget)(this.target, binding, signal)];
                case 6:
                    after = _a.sent();
                    return [2 /*return*/, after.ok ? capture : after];
            }
        });
    });
}, _NativeMacOSClient_inspectPlist = function _NativeMacOSClient_inspectPlist(parameters, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var requested, plist, selected, classified, json, jsonDecoded, xml, _a, parsed, provenance, result;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    requested = parameters.path;
                    if (requested !== undefined && typeof requested !== "string")
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("inspect_plist", "path was not a string"))];
                    return [4 /*yield*/, resolvePlistPath(this.target, requested)];
                case 1:
                    plist = _b.sent();
                    if (!plist.ok)
                        return [2 /*return*/, plist];
                    return [4 /*yield*/, requireRegularPlist(plist.value, requested)];
                case 2:
                    selected = _b.sent();
                    if (!selected.ok)
                        return [2 /*return*/, selected];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_run).call(this, "inspect_plist", "file", ["-b", plist.value], { signal: signal })];
                case 3:
                    classified = _b.sent();
                    if (!classified.ok)
                        return [2 /*return*/, classified];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_run).call(this, "inspect_plist", "plutil", ["-convert", "json", "-o", "-", "--", plist.value], { signal: signal, acceptNonZero: true })];
                case 4:
                    json = _b.sent();
                    if (!json.ok)
                        return [2 /*return*/, json];
                    jsonDecoded = json.value.exitCode === 0;
                    if (!(jsonDecoded && !(0, plist_js_1.plistJsonNeedsNumberTypes)(json.value.stdout))) return [3 /*break*/, 5];
                    _a = undefined;
                    return [3 /*break*/, 7];
                case 5: return [4 /*yield*/, __classPrivateFieldGet(this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_run).call(this, "inspect_plist", "plutil", ["-convert", "xml1", "-o", "-", "--", plist.value], { signal: signal, acceptNonZero: !jsonDecoded })];
                case 6:
                    _a = _b.sent();
                    _b.label = 7;
                case 7:
                    xml = _a;
                    if (xml !== undefined && !xml.ok)
                        return [2 /*return*/, xml];
                    if (xml !== undefined && xml.value.exitCode !== 0)
                        return [2 /*return*/, (0, result_js_1.err)(unreadablePlist(plist.value, requested, "plutil could not decode it as a property list (".concat(plutilDiagnostic(xml.value.stderr, plist.value), ")")))];
                    parsed = xml === undefined
                        ? (0, plist_js_1.parsePlistJson)(json.value.stdout)
                        : jsonDecoded
                            ? (0, plist_js_1.parsePlistJson)(json.value.stdout, xml.value.stdout)
                            : (0, plist_js_1.parsePlistXml)(xml.value.stdout);
                    if (!parsed.ok)
                        return [2 /*return*/, parsed];
                    provenance = __spreadArray([
                        classified.value,
                        json.value
                    ], (xml === undefined ? [] : [xml.value]), true).map(function (item) { return invocation(item, plist.value, "$PLIST"); });
                    result = nativeInspection_js_1.inspectPlistSchema.parse({
                        format: /binary property list/iu.test(classified.value.stdout)
                            ? "binary"
                            : /XML|text/iu.test(classified.value.stdout)
                                ? "xml"
                                : "unknown",
                        value: parsed.value.value,
                        bundle: parsed.value.bundle,
                        source_path: plist.value,
                        provenance: provenance,
                        limitations: parsed.value.limitations,
                    });
                    return [2 /*return*/, (0, result_js_1.ok)({
                            result: jsonValue_js_1.jsonValueSchema.parse(result),
                            limitations: parsed.value.limitations,
                            locations: [{ kind: "artifact-path", path: plist.value }],
                        })];
            }
        });
    });
}, _NativeMacOSClient_inspectMacho = function _NativeMacOSClient_inspectMacho(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        return __generator(this, function (_a) {
            if (!(0, binaryTargetTypes_js_1.isMachOFormat)(this.target.format))
                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, "inspect_macho", "Active artifact is not Mach-O."))];
            return [2 /*return*/, (0, NativeMachoInspection_js_1.inspectNativeMacho)(__assign(__assign({ target: this.target }, (signal === undefined ? {} : { signal: signal })), { run: function (tool, arguments_, commandSignal) {
                        return __classPrivateFieldGet(_this, _NativeMacOSClient_instances, "m", _NativeMacOSClient_run).call(_this, "inspect_macho", tool, arguments_, {
                            signal: commandSignal,
                        });
                    }, invocation: function (capture) { return invocation(capture, _this.target.path); } }))];
        });
    });
}, _NativeMacOSClient_run = function _NativeMacOSClient_run(operation_1, tool_1, arguments_1) {
    return __awaiter(this, arguments, void 0, function (operation, tool, arguments_, options) {
        var command, captured;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _NativeMacOSClient_closed, "f"))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, "Native provider client is closed"))];
                    command = this.runner.run(tool, arguments_, __assign(__assign({}, (options.signal === undefined ? {} : { signal: options.signal })), { acceptNonZero: (_a = options.acceptNonZero) !== null && _a !== void 0 ? _a : false }));
                    __classPrivateFieldGet(this, _NativeMacOSClient_pendingCommands, "f").add(command);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, , 3, 4]);
                    return [4 /*yield*/, command];
                case 2:
                    captured = _b.sent();
                    return [3 /*break*/, 4];
                case 3:
                    __classPrivateFieldGet(this, _NativeMacOSClient_pendingCommands, "f").delete(command);
                    return [7 /*endfinally*/];
                case 4:
                    if (captured.ok)
                        return [2 /*return*/, captured];
                    return [2 /*return*/, (0, result_js_1.err)(translateCommandFailure(operation, captured.error))];
            }
        });
    });
};
var nativeCommandCleanupFailure = function (failures) {
    return new providerCleanupError_js_1.ProviderCleanupError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, __spreadArray([], new Set(failures.flatMap(function (_a) {
        var resources = _a.resources;
        return resources;
    })), true), {
        reason: "Native command process cleanup remains incomplete",
        failures: failures.map(function (_a) {
            var reason = _a.reason, resources = _a.resources;
            return ({
                reason: reason,
                resources: __spreadArray([], resources, true),
            });
        }),
    });
};
var isNativeOperation = function (operation) {
    return nativeToolContracts_js_1.NATIVE_TOOL_CONTRACTS.some(function (_a) {
        var name = _a.name;
        return name === operation;
    });
};
var translateCommandFailure = function (operation, failure) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    var preparation = failure.preparationFailure;
    if (preparation !== undefined) {
        var marker = preparation.cleanupFailure;
        var compiler = preparation.compilerOutcome;
        var options = __assign(__assign(__assign({ cause: failure }, (preparation.capturedOutput === undefined
            ? {}
            : { capturedOutput: preparation.capturedOutput })), (marker === undefined
            ? {}
            : {
                cleanup: {
                    reason: marker.message,
                    resources: marker.cleanupResources,
                },
            })), { diagnostics: __assign({ phase: "process-preparation", tool: failure.tool, reason: failure.reason, detail: preparation.message }, (compiler === undefined
                ? {}
                : {
                    compiler_outcome: __assign({ outcome: compiler.outcome, code: compiler.code, signal: compiler.signal }, (compiler.timeoutMs === undefined
                        ? {}
                        : { timeout_ms: compiler.timeoutMs })),
                })) });
        var error = preparation.cancellation === undefined
            ? new providerAdapterError_js_1.ProviderAdapterError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, options)
            : failure.reason === "timeout"
                ? new analysisErrorCore_js_1.AnalysisTimeoutError(operation, CommandRunner_js_1.NATIVE_COMMAND_TIMEOUT_MS, __assign(__assign({}, options), { cause: preparation.cancellation.reason }))
                : new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign(__assign({}, options), { cause: preparation.cancellation.reason }));
        return marker === undefined
            ? error
            : error.bindCleanupDependencies([marker]);
    }
    var capturedOutput = failure.capture === null
        ? undefined
        : {
            stdout: failure.capture.stdout,
            stderr: failure.capture.stderr,
            truncated: failure.capture.truncated,
            stdout_bytes: failure.capture.stdoutBytes,
            stderr_bytes: failure.capture.stderrBytes,
            exit_code: failure.capture.exitCode,
            signal: failure.capture.signal,
        };
    var cleanup = failure.cleanupFailure === null
        ? undefined
        : {
            reason: failure.cleanupFailure,
            resources: __spreadArray([], failure.cleanupResources, true),
        };
    var errorOptions = __assign(__assign({}, (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput })), (cleanup === undefined ? {} : { cleanup: cleanup }));
    if (failure.reason === "unavailable") {
        var reason = "".concat(failure.tool, " is unavailable through xcrun.");
        return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, reason, __assign(__assign({}, errorOptions), { userMessage: reason }));
    }
    if (failure.reason === "cancelled")
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, errorOptions);
    if (failure.reason === "timeout")
        return new analysisErrorCore_js_1.AnalysisTimeoutError(operation, CommandRunner_js_1.NATIVE_COMMAND_TIMEOUT_MS, errorOptions);
    if (failure.reason === "output-limit")
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "Native command output exceeded ".concat(String(CommandRunner_js_1.NATIVE_COMMAND_OUTPUT_BUDGET_BYTES), " bytes; complete output is required for analysis."), { max_output_bytes: CommandRunner_js_1.NATIVE_COMMAND_OUTPUT_BUDGET_BYTES }, errorOptions);
    return new providerAdapterError_js_1.ProviderAdapterError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, operation, __assign(__assign({ cause: failure }, errorOptions), { diagnostics: __assign({ tool: failure.tool, reason: failure.reason, exit_code: (_b = (_a = failure.capture) === null || _a === void 0 ? void 0 : _a.exitCode) !== null && _b !== void 0 ? _b : failure.exitCode, signal: (_d = (_c = failure.capture) === null || _c === void 0 ? void 0 : _c.signal) !== null && _d !== void 0 ? _d : null, stdout_bytes: (_f = (_e = failure.capture) === null || _e === void 0 ? void 0 : _e.stdoutBytes) !== null && _f !== void 0 ? _f : 0, stderr_bytes: (_h = (_g = failure.capture) === null || _g === void 0 ? void 0 : _g.stderrBytes) !== null && _h !== void 0 ? _h : 0 }, (failure.detail === null ? {} : { detail: failure.detail })) }));
};
var translateCodeSignExitFailure = function (capture) {
    return translateCommandFailure("inspect_signature", new CommandRunner_js_1.NativeCommandFailure("codesign", "nonzero-exit", capture.exitCode, undefined, 
    // Accepted output stays complete until the provider decides it failed.
    (0, CommandRunner_js_1.failureCapture)(capture, false)));
};
var commandOutput = function (capture) {
    return "".concat(capture.stdout, "\n").concat(capture.stderr);
};
/**
 * A signed artifact exits zero; its diagnostics can still contain this text
 * through the echoed path or identifier.
 */
var isNonzeroUnsignedObservation = function (capture) {
    return capture.exitCode !== null &&
        capture.exitCode !== 0 &&
        /not signed at all|code object is not signed/iu.test(commandOutput(capture));
};
var canonicalPath = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.realpath)(path)];
            case 1: return [2 /*return*/, [_b.sent()]];
            case 2:
                _a = _b.sent();
                return [2 /*return*/, []];
            case 3: return [2 /*return*/];
        }
    });
}); };
var codeSignCaptureFailure = function (capture) {
    return capture.exitCode === 0 || isNonzeroUnsignedObservation(capture)
        ? null
        : translateCodeSignExitFailure(capture);
};
var codeSignArchitectures = function (format, target) {
    var _a;
    var universal = (_a = /^Mach-O universal \(([^)\r\n]+)\)$/u.exec(format !== null && format !== void 0 ? format : "")) === null || _a === void 0 ? void 0 : _a[1];
    if (universal !== undefined) {
        var architectures = universal
            .split(/\s+/u)
            .filter(function (architecture) {
            return /^(?:i386|x86_64|armv7|arm64|arm64e)$/u.test(architecture);
        });
        if (architectures.length > 0)
            return __spreadArray([], new Set(architectures), true);
    }
    if (target.kind !== "executable" || !(0, binaryTargetTypes_js_1.isMachOFormat)(target.format))
        return [];
    return target.availableArchitectures.map(function (architecture) {
        return architecture === "x86" ? "i386" : architecture;
    });
};
var invocation = function (capture, artifactPath, alias) {
    if (alias === void 0) { alias = "$ARTIFACT"; }
    return ({
        tool: capture.tool,
        command: __spreadArray([
            capture.executable
        ], capture.arguments.map(function (argument) {
            return argument === artifactPath ? alias : argument;
        }), true),
        tool_version: capture.toolVersion,
        version_reason: capture.versionReason,
        executable_sha256: capture.executableSha256,
        exit: { code: capture.exitCode, signal: capture.signal },
        stdout_bytes: capture.stdoutBytes,
        stderr_bytes: capture.stderrBytes,
    });
};
var parseEntitlements = function (output) {
    var start = output.indexOf("<?xml");
    var end = output.lastIndexOf("</plist>");
    if (start < 0 || end < start)
        return { value: null, omittedPrototypeKeys: 0 };
    var _a = (0, propertyListKeys_js_1.parseXmlPropertyList)(output.slice(start, end + "</plist>".length)), value = _a.value, omittedPrototypeKeys = _a.omittedPrototypeKeys;
    return { value: jsonValue_js_1.jsonValueSchema.parse(value), omittedPrototypeKeys: omittedPrototypeKeys };
};
/**
 * Report a plist that cannot be decoded as the caller's selection, or as the
 * target's missing default, rather than as a failed tool run.
 */
var unreadablePlist = function (path, requested, reason) {
    var sentence = reason.endsWith(".") ? reason : "".concat(reason, ".");
    // Name the default that is missing and the selection that still works.
    var missingDefault = "The target has no readable default plist at ".concat(path, ": ").concat(sentence, " Select another plist in the target with the path input (CLI: --relative-path).");
    return requested === undefined
        ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, "inspect_plist", missingDefault, { userMessage: missingDefault })
        : new analysisErrorCore_js_1.AnalysisInputError("inspect_plist", undefined, [
            {
                path: ["path"],
                reason: "invalid_value",
                message: "Cannot inspect ".concat(path, ": ").concat(sentence),
            },
        ]);
};
/** plutil prefixes its diagnostic with the path the message already names. */
var plutilDiagnostic = function (stderr, path) {
    var text = stderr.trim();
    return text.startsWith("".concat(path, ": ")) ? text.slice(path.length + 2) : text;
};
/**
 * Admit a readable regular file before plutil runs, so a later plutil failure
 * reflects the bytes rather than a missing path or a host permission denial.
 */
var requireRegularPlist = function (path, requested) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_9, code;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.stat)(path)];
            case 1:
                if (!(_a.sent()).isFile())
                    return [2 /*return*/, (0, result_js_1.err)(unreadablePlist(path, requested, "it is not a regular file"))];
                return [4 /*yield*/, (0, promises_1.open)(path, "r")];
            case 2: 
            // Opening also observes ACL and macOS privacy denials that stat permits.
            return [4 /*yield*/, (_a.sent()).close()];
            case 3:
                // Opening also observes ACL and macOS privacy denials that stat permits.
                _a.sent();
                return [2 /*return*/, (0, result_js_1.ok)(null)];
            case 4:
                cause_9 = _a.sent();
                code = cause_9 instanceof Error && "code" in cause_9 ? cause_9.code : undefined;
                if (code === "ENOENT" || code === "ENOTDIR")
                    return [2 /*return*/, (0, result_js_1.err)(unreadablePlist(path, requested, "no file exists there"))];
                if (code === "EACCES" || code === "EPERM")
                    return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, "permission denied while reading plist (".concat(code, ")"), { cause: cause_9 }))];
                return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, "inspect_plist", { cause: cause_9 }))];
            case 5: return [2 /*return*/];
        }
    });
}); };
/** The bundle whose Contents/MacOS directory directly holds `path`. */
var macOSBundleRoot = function (path) {
    var programs = (0, node_path_1.dirname)(path);
    var contents = (0, node_path_1.dirname)(programs);
    return (0, node_path_1.basename)(programs) === "MacOS" && (0, node_path_1.basename)(contents) === "Contents"
        ? (0, node_path_1.dirname)(contents)
        : undefined;
};
var resolvePlistPath = function (target, requested) { return __awaiter(void 0, void 0, void 0, function () {
    var source, sourceMetadata, root, cause_10;
    var _a, _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _d.trys.push([0, 2, , 3]);
                source = (_a = target.sourcePath) !== null && _a !== void 0 ? _a : target.path;
                if (requested !== undefined && (0, node_path_1.isAbsolute)(requested))
                    return [2 /*return*/, (0, result_js_1.ok)((0, node_path_1.resolve)(requested))];
                return [4 /*yield*/, (0, promises_1.stat)(source)];
            case 1:
                sourceMetadata = _d.sent();
                root = sourceMetadata.isDirectory()
                    ? source
                    : ((_b = macOSBundleRoot(target.path)) !== null && _b !== void 0 ? _b : (0, node_path_1.dirname)(target.path));
                if (requested !== undefined)
                    return [2 /*return*/, (0, result_js_1.ok)((0, node_path_1.resolve)(root, requested))];
                // A selected plist file is itself the plist to inspect.
                if (target.kind === "artifact" && target.format === "plist")
                    return [2 /*return*/, (0, result_js_1.ok)(target.path)];
                // A bundle target records the Info.plist its program file was declared
                // in: Contents/Info.plist, or the root plist of an iOS-style bundle.
                return [2 /*return*/, (0, result_js_1.ok)((_c = target.bundleInfoPlist) !== null && _c !== void 0 ? _c : (0, node_path_1.resolve)(root, "Contents/Info.plist"))];
            case 2:
                cause_10 = _d.sent();
                return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, "inspect_plist", { cause: cause_10 }))];
            case 3: return [2 /*return*/];
        }
    });
}); };
