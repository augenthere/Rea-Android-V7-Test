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
var _GhidraProvider_instances, _GhidraProvider_inspectionResources, _GhidraProvider_inspectionWork, _GhidraProvider_lifetime, _GhidraProvider_observations, _GhidraProvider_inspectionAttempt, _GhidraProvider_inspectionOwner, _GhidraProvider_closing, _GhidraProvider_readinessSnapshot, _GhidraProvider_availability, _GhidraProvider_closeInspectionResources, _GhidraProvider_resolveProfile, _GhidraProvider_runInspectionWork, _GhidraProvider_inspectInstallation, _GhidraProvider_observeInstallation;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GhidraProvider = void 0;
var DeferredAnalysisClient_js_1 = require("../providers/DeferredAnalysisClient.js");
var AnalysisClientFailure_js_1 = require("../providers/AnalysisClientFailure.js");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var SharedStartupAttempt_js_1 = require("../process/SharedStartupAttempt.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var analysisProfile_js_1 = require("../domain/analysisProfile.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var GhidraClient_js_1 = require("./GhidraClient.js");
var GhidraInstallation_js_1 = require("./GhidraInstallation.js");
var GhidraAnalysisProfile_js_1 = require("./GhidraAnalysisProfile.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var GhidraAnalysisSeeds_js_1 = require("./GhidraAnalysisSeeds.js");
var GhidraLanguageCatalog_js_1 = require("./GhidraLanguageCatalog.js");
var GhidraPspProfile_js_1 = require("./GhidraPspProfile.js");
var GhidraExtensions_js_1 = require("./extensions/GhidraExtensions.js");
var GhidraProviderCapabilities_js_1 = require("./GhidraProviderCapabilities.js");
var GhidraProviderClient_js_1 = require("./GhidraProviderClient.js");
var WindowsAuthority_js_1 = require("../process/WindowsAuthority.js");
var SUPPORTED_ARCHITECTURES = new Set([
    "x86",
    "x86_64",
    "arm",
    "arm64",
    "mips",
    "6502",
    "riscv",
    "powerpc",
    "m68k",
]);
/** Ghidra candidate backed by an isolated ephemeral headless import. */
var GhidraProvider = /** @class */ (function () {
    function GhidraProvider(config, logger, environment, installationHost, clientFactory) {
        if (clientFactory === void 0) { clientFactory = function (options) {
            return new GhidraClient_js_1.GhidraClient(options);
        }; }
        var _this = this;
        _GhidraProvider_instances.add(this);
        this.config = config;
        this.logger = logger;
        this.installationHost = installationHost;
        this.clientFactory = clientFactory;
        _GhidraProvider_inspectionResources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _GhidraProvider_inspectionWork.set(this, new Set());
        _GhidraProvider_lifetime.set(this, new AbortController());
        _GhidraProvider_observations.set(this, new WeakMap());
        _GhidraProvider_inspectionAttempt.set(this, void 0);
        _GhidraProvider_inspectionOwner.set(this, {
            retain: function (owner, resource) {
                return __classPrivateFieldGet(_this, _GhidraProvider_inspectionResources, "f").retain({
                    kind: "lease",
                    resource: resource,
                    lease: new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return owner.close(); }, [resource]),
                });
            },
            run: function (operation) { return __classPrivateFieldGet(_this, _GhidraProvider_inspectionResources, "f").run(operation); },
        });
        _GhidraProvider_closing.set(this, void 0);
        this.environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment, installationHost === null || installationHost === void 0 ? void 0 : installationHost.platform);
    }
    GhidraProvider.prototype.identity = function () {
        return GhidraProviderCapabilities_js_1.GHIDRA_PROVIDER_IDENTITY;
    };
    GhidraProvider.prototype.capabilities = function () {
        var _a, _b;
        var platform = (_b = (_a = this.installationHost) === null || _a === void 0 ? void 0 : _a.platform) !== null && _b !== void 0 ? _b : process.platform;
        if (platform === "android")
            return (0, GhidraProviderCapabilities_js_1.androidCapabilities)();
        return platform === "win32" ? (0, GhidraProviderCapabilities_js_1.windowsP0Capabilities)() : GhidraProviderCapabilities_js_1.CAPABILITIES;
    };
    GhidraProvider.prototype.inspectAvailability = function () {
        return __awaiter(this, arguments, void 0, function (options) {
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.inspectReadinessSnapshot(options)];
                    case 1: return [2 /*return*/, (_a.sent()).availability];
                }
            });
        });
    };
    GhidraProvider.prototype.inspectReadinessSnapshot = function (options) {
        var _this = this;
        if (options === void 0) { options = {}; }
        return __classPrivateFieldGet(this, _GhidraProvider_instances, "m", _GhidraProvider_runInspectionWork).call(this, function (signal) { return __classPrivateFieldGet(_this, _GhidraProvider_instances, "m", _GhidraProvider_readinessSnapshot).call(_this, signal, options.scope); }, options.signal);
    };
    GhidraProvider.prototype.inspectTargetSupport = function (target) {
        var _a, _b, _c, _d, _e, _f, _g;
        var hostPlatform = (_b = (_a = this.installationHost) === null || _a === void 0 ? void 0 : _a.platform) !== null && _b !== void 0 ? _b : process.platform;
        var diagnostics = {
            host_platform: hostPlatform,
            target_kind: target.kind,
            target_format: target.format,
            architecture: (_c = target.architecture) !== null && _c !== void 0 ? _c : null,
            available_architectures: target.kind === "executable"
                ? __spreadArray([], target.availableArchitectures, true) : null,
            executable_role: (_d = target.executableRole) !== null && _d !== void 0 ? _d : null,
            managed: (_e = target.managed) !== null && _e !== void 0 ? _e : null,
        };
        if (target.kind !== "executable")
            return {
                status: "unsupported",
                code: "target_kind_unsupported",
                reason: "Ghidra v1 imports executable targets, not ".concat(target.kind, " targets."),
                diagnostics: diagnostics,
            };
        if (hostPlatform === "win32")
            return inspectWindowsP0TargetSupport(target, diagnostics);
        var mipsReason = (0, GhidraPspProfile_js_1.isGhidraPspTarget)(target) &&
            (hostPlatform !== "linux" ||
                ((_g = (_f = this.installationHost) === null || _f === void 0 ? void 0 : _f.architecture) !== null && _g !== void 0 ? _g : process.arch) !== "x64")
            ? "The initial PSP Allegrex profile is verified on Linux x64 only."
            : (0, GhidraPspProfile_js_1.ghidraProcessorUnsupportedReason)(target);
        if (mipsReason !== null)
            return {
                status: "unsupported",
                code: "architecture_unsupported",
                reason: mipsReason,
                diagnostics: diagnostics,
            };
        if ((0, binaryTargetTypes_js_1.isMachOFormat)(target.format) &&
            target.availableArchitectures.length > 1)
            return {
                status: "unsupported",
                code: "architecture_unsupported",
                reason: "Ghidra v1 cannot enforce the selected architecture when importing a universal Mach-O; analyze a thinned Mach-O slice instead.",
                diagnostics: diagnostics,
            };
        if (!SUPPORTED_ARCHITECTURES.has(target.architecture))
            return {
                status: "unsupported",
                code: "architecture_unsupported",
                reason: "Ghidra v1 requires a supported x86, x86_64, arm, arm64, MIPS, RISC-V, raw 6502, or raw m68k target profile.",
                diagnostics: diagnostics,
            };
        return {
            status: "supported",
            code: null,
            reason: null,
            diagnostics: diagnostics,
        };
    };
    GhidraProvider.prototype.hasPendingOwnedResources = function () {
        return (__classPrivateFieldGet(this, _GhidraProvider_inspectionWork, "f").size > 0 ||
            __classPrivateFieldGet(this, _GhidraProvider_inspectionAttempt, "f") !== undefined ||
            __classPrivateFieldGet(this, _GhidraProvider_inspectionResources, "f").hasPending);
    };
    GhidraProvider.prototype.closeOwnedResources = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _GhidraProvider_closing, (_a = __classPrivateFieldGet(this, _GhidraProvider_closing, "f")) !== null && _a !== void 0 ? _a : Promise.resolve()
            .then(function () { return __awaiter(_this, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        __classPrivateFieldGet(this, _GhidraProvider_lifetime, "f").abort(SharedStartupAttempt_js_1.STARTUP_OWNER_CLOSED);
                        (_a = __classPrivateFieldGet(this, _GhidraProvider_inspectionAttempt, "f")) === null || _a === void 0 ? void 0 : _a.close();
                        return [4 /*yield*/, Promise.allSettled(__spreadArray(__spreadArray([], __classPrivateFieldGet(this, _GhidraProvider_inspectionWork, "f"), true), (__classPrivateFieldGet(this, _GhidraProvider_inspectionAttempt, "f") === undefined
                                ? []
                                : [__classPrivateFieldGet(this, _GhidraProvider_inspectionAttempt, "f").promise]), true))];
                    case 1:
                        _b.sent();
                        return [2 /*return*/, __classPrivateFieldGet(this, _GhidraProvider_instances, "m", _GhidraProvider_closeInspectionResources).call(this)];
                }
            });
        }); })
            .finally(function () {
            __classPrivateFieldSet(_this, _GhidraProvider_lifetime, new AbortController(), "f");
            __classPrivateFieldSet(_this, _GhidraProvider_closing, undefined, "f");
        }), "f");
        return __classPrivateFieldGet(this, _GhidraProvider_closing, "f");
    };
    GhidraProvider.prototype.resolveAnalysisProfile = function (target, options) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraProvider_instances, "m", _GhidraProvider_runInspectionWork).call(this, function (signal) { return __awaiter(_this, void 0, void 0, function () {
                                var result;
                                var _a, _b;
                                return __generator(this, function (_c) {
                                    switch (_c.label) {
                                        case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraProvider_instances, "m", _GhidraProvider_resolveProfile).call(this, target, __assign(__assign({}, options), { signal: signal }))];
                                        case 1:
                                            result = _c.sent();
                                            if (!result.ok && result.error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                                                return [2 /*return*/, (0, result_js_1.err)((0, AnalysisClientFailure_js_1.analysisClientFailureForOperation)(result.error, "ghidra", "open_binary"))];
                                            if (result.ok && signal.aborted)
                                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", {
                                                        cause: signal.reason,
                                                        diagnostics: {
                                                            completed_profile_digest: (_b = (_a = result.value.profile) === null || _a === void 0 ? void 0 : _a.digest) !== null && _b !== void 0 ? _b : null,
                                                        },
                                                    }))];
                                            return [2 /*return*/, result];
                                    }
                                });
                            }); }, options === null || options === void 0 ? void 0 : options.signal)];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2:
                        cause_1 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)((0, AnalysisClientFailure_js_1.analysisClientFailureForOperation)(cause_1, "ghidra", cause_1 instanceof analysisErrorCore_js_1.AnalysisCancelledError
                                ? "open_binary"
                                : "resolve_analysis_profile"))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    GhidraProvider.prototype.createClient = function (target, profile, context) {
        var _this = this;
        return new DeferredAnalysisClient_js_1.DeferredAnalysisClient(function (signal, resourceOwner) { return __awaiter(_this, void 0, void 0, function () {
            var admitted, installation, created;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        admitted = (0, GhidraProviderClient_js_1.admitGhidraClient)(target, profile, (_b = (_a = this.installationHost) === null || _a === void 0 ? void 0 : _a.platform) !== null && _b !== void 0 ? _b : process.platform);
                        if (!admitted.ok)
                            throw admitted.error;
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraProvider_instances, "m", _GhidraProvider_observeInstallation).call(this, signal, resourceOwner)];
                    case 1:
                        installation = _c.sent();
                        created = (0, GhidraProviderClient_js_1.createGhidraProviderClient)(__assign(__assign({ config: this.config, environment: this.environment, logger: this.logger, clientFactory: this.clientFactory, admission: admitted.value }, (context === undefined ? {} : { context: context })), { installation: installation, signal: signal }));
                        if (!created.ok)
                            throw created.error;
                        return [2 /*return*/, created.value];
                }
            });
        }); }, "ghidra");
    };
    return GhidraProvider;
}());
exports.GhidraProvider = GhidraProvider;
_GhidraProvider_inspectionResources = new WeakMap(), _GhidraProvider_inspectionWork = new WeakMap(), _GhidraProvider_lifetime = new WeakMap(), _GhidraProvider_observations = new WeakMap(), _GhidraProvider_inspectionAttempt = new WeakMap(), _GhidraProvider_inspectionOwner = new WeakMap(), _GhidraProvider_closing = new WeakMap(), _GhidraProvider_instances = new WeakSet(), _GhidraProvider_readinessSnapshot = function _GhidraProvider_readinessSnapshot(signal, scope) {
    return __awaiter(this, void 0, void 0, function () {
        var installation, readiness, availability;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraProvider_instances, "m", _GhidraProvider_inspectInstallation).call(this, signal, "binary_session", scope)];
                case 1:
                    installation = _c.sent();
                    readiness = installation.platform === "win32"
                        ? (0, WindowsAuthority_js_1.inspectWindowsNativeReadiness)(installation.platform)
                        : undefined;
                    availability = __classPrivateFieldGet(this, _GhidraProvider_instances, "m", _GhidraProvider_availability).call(this, installation, readiness);
                    if (availability.status === "available" && signal.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("binary_session", {
                            cause: signal.reason,
                            diagnostics: availability.diagnostics,
                        });
                    return [2 /*return*/, {
                            availability: availability,
                            capabilities: ((_b = (_a = this.installationHost) === null || _a === void 0 ? void 0 : _a.platform) !== null && _b !== void 0 ? _b : process.platform) === "android"
                                ? (0, GhidraProviderCapabilities_js_1.androidCapabilities)()
                                : readiness === undefined
                                    ? GhidraProviderCapabilities_js_1.CAPABILITIES
                                    : (0, GhidraProviderCapabilities_js_1.windowsP0Capabilities)(readiness),
                        }];
            }
        });
    });
}, _GhidraProvider_availability = function _GhidraProvider_availability(installation, readiness) {
    var diagnostics = (0, GhidraInstallation_js_1.ghidraInstallationDiagnostics)(installation);
    if (installation.status === "available" && (readiness === null || readiness === void 0 ? void 0 : readiness.available) === false)
        return {
            status: "unavailable",
            code: readiness.code,
            reason: readiness.reason,
            diagnostics: __assign(__assign({}, diagnostics), { windows_security: jsonValue_js_1.jsonObjectSchema.parse((0, WindowsAuthority_js_1.windowsNativeCapabilities)(installation.platform, readiness)), windows_native_failure: {
                    stage: readiness.failureStage,
                    remediation: readiness.remediation,
                } }),
        };
    return installation.status === "available"
        ? {
            status: "available",
            code: null,
            reason: null,
            diagnostics: diagnostics,
        }
        : {
            status: "unavailable",
            code: installation.rejection.code,
            reason: installation.rejection.reason,
            diagnostics: diagnostics,
        };
}, _GhidraProvider_closeInspectionResources = function _GhidraProvider_closeInspectionResources() {
    return __awaiter(this, void 0, void 0, function () {
        var cause_2, error;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _c.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraProvider_inspectionResources, "f").retryCleanup()];
                case 1:
                    _c.sent();
                    return [2 /*return*/, (0, result_js_1.ok)(null)];
                case 2:
                    cause_2 = _c.sent();
                    error = new providerCleanupError_js_1.ProviderCleanupError("ghidra", cause_2 instanceof ArtifactReader_js_1.ArtifactReaderFailure
                        ? ((_b = (_a = cause_2.cleanup) === null || _a === void 0 ? void 0 : _a.resources) !== null && _b !== void 0 ? _b : [])
                        : [], { reason: providerFailureText(cause_2) }, { cause: cause_2 });
                    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_2, error);
                    return [2 /*return*/, (0, result_js_1.err)(error)];
                case 3: return [2 /*return*/];
            }
        });
    });
}, _GhidraProvider_resolveProfile = function _GhidraProvider_resolveProfile(target, options) {
    return __awaiter(this, void 0, void 0, function () {
        var installation, resolved, override, catalog, cause_3, refused, extensions, seeds;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraProvider_instances, "m", _GhidraProvider_inspectInstallation).call(this, options === null || options === void 0 ? void 0 : options.signal, "resolve_analysis_profile", options === null || options === void 0 ? void 0 : options.scope)];
                case 1:
                    installation = _b.sent();
                    return [4 /*yield*/, (0, GhidraAnalysisProfile_js_1.resolveGhidraAnalysisProfile)(target, GhidraProviderCapabilities_js_1.GHIDRA_PROVIDER_IDENTITY, installation, __classPrivateFieldGet(this, _GhidraProvider_inspectionResources, "f"), options === null || options === void 0 ? void 0 : options.signal, this.config.ghidraLanguageOverride, this.config.ghidraDisabledAnalyzers)];
                case 2:
                    resolved = _b.sent();
                    if (!resolved.ok || resolved.value.profile === null)
                        return [2 /*return*/, resolved];
                    override = this.config.ghidraLanguageOverride;
                    if (!(override !== undefined && installation.status === "available")) return [3 /*break*/, 7];
                    catalog = void 0;
                    _b.label = 3;
                case 3:
                    _b.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, (0, GhidraLanguageCatalog_js_1.readGhidraLanguageCatalog)(installation.installDir)];
                case 4:
                    catalog = _b.sent();
                    return [3 /*break*/, 6];
                case 5:
                    cause_3 = _b.sent();
                    if (cause_3 instanceof GhidraLanguageCatalog_js_1.GhidraLanguageCatalogCleanupError)
                        return [2 /*return*/, (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError("ghidra", cause_3.paths, __assign({ reason: cause_3.message, paths: __spreadArray([], cause_3.paths, true), close_failures: cause_3.causes.map(providerFailureText) }, (cause_3.readFailure === undefined
                                ? {}
                                : { read_failure: providerFailureText(cause_3.readFailure) })), { operation: "resolve_analysis_profile", cause: cause_3 }))];
                    return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "resolve_analysis_profile", {
                            cause: cause_3,
                            diagnostics: {
                                reason: "Could not read the installed Ghidra language definitions.",
                            },
                        }))];
                case 6:
                    refused = (0, GhidraLanguageCatalog_js_1.admitGhidraLanguageOverride)(override, catalog, installation.providerVersion);
                    if (refused !== null)
                        return [2 /*return*/, (0, result_js_1.err)(refused)];
                    _b.label = 7;
                case 7: return [4 /*yield*/, (0, GhidraExtensions_js_1.resolveGhidraExtensions)(this.config, target, installation.platform, __classPrivateFieldGet(this, _GhidraProvider_inspectionResources, "f"), options === null || options === void 0 ? void 0 : options.signal)];
                case 8:
                    extensions = _b.sent();
                    if (!extensions.ok)
                        return [2 /*return*/, extensions];
                    if (((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", {
                                cause: options.signal.reason,
                            }))];
                    return [4 /*yield*/, (0, GhidraAnalysisSeeds_js_1.resolveGhidraAnalysisSeeds)(this.config.ghidraSeedFile, __classPrivateFieldGet(this, _GhidraProvider_inspectionResources, "f"), options === null || options === void 0 ? void 0 : options.signal)];
                case 9:
                    seeds = _b.sent();
                    if (!seeds.ok)
                        return [2 /*return*/, seeds];
                    if (extensions.value.length === 0 && seeds.value === undefined)
                        return [2 /*return*/, resolved];
                    return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, resolved.value), { profile: (0, analysisProfile_js_1.createAnalysisProfile)(resolved.value.profile.provider, __assign(__assign(__assign({}, resolved.value.profile.parameters), (extensions.value.length === 0
                                ? {}
                                : { analysis_extensions: jsonValue_js_1.jsonValueSchema.parse(extensions.value) })), (seeds.value === undefined
                                ? {}
                                : { analysis_seeds: jsonValue_js_1.jsonValueSchema.parse(seeds.value) }))) }))];
            }
        });
    });
}, _GhidraProvider_runInspectionWork = function _GhidraProvider_runInspectionWork(operation, callerSignal) {
    return __awaiter(this, void 0, void 0, function () {
        var closed_1, signal, work;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!(__classPrivateFieldGet(this, _GhidraProvider_closing, "f") !== undefined)) return [3 /*break*/, 2];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraProvider_closing, "f")];
                case 1:
                    closed_1 = _a.sent();
                    if (!closed_1.ok)
                        throw closed_1.error;
                    _a.label = 2;
                case 2:
                    signal = callerSignal === undefined
                        ? __classPrivateFieldGet(this, _GhidraProvider_lifetime, "f").signal
                        : AbortSignal.any([callerSignal, __classPrivateFieldGet(this, _GhidraProvider_lifetime, "f").signal]);
                    if (signal.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("ghidra:inspection", {
                            cause: signal.reason,
                        });
                    work = Promise.resolve().then(function () { return operation(signal); });
                    __classPrivateFieldGet(this, _GhidraProvider_inspectionWork, "f").add(work);
                    _a.label = 3;
                case 3:
                    _a.trys.push([3, , 5, 6]);
                    return [4 /*yield*/, work];
                case 4: return [2 /*return*/, _a.sent()];
                case 5:
                    __classPrivateFieldGet(this, _GhidraProvider_inspectionWork, "f").delete(work);
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    });
}, _GhidraProvider_inspectInstallation = function _GhidraProvider_inspectInstallation(callerSignal, operation, scope) {
    return __awaiter(this, void 0, void 0, function () {
        var observed, attempt, owned_1, waited;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                            cause: callerSignal.reason,
                        });
                    if (scope === null || scope === void 0 ? void 0 : scope.active) {
                        observed = __classPrivateFieldGet(this, _GhidraProvider_observations, "f").get(scope);
                        if ((observed === null || observed === void 0 ? void 0 : observed.lifetime) === __classPrivateFieldGet(this, _GhidraProvider_lifetime, "f").signal)
                            return [2 /*return*/, observed.installation];
                    }
                    attempt = __classPrivateFieldGet(this, _GhidraProvider_inspectionAttempt, "f");
                    if (attempt === undefined) {
                        attempt = new SharedStartupAttempt_js_1.SharedStartupAttempt(function (signal) {
                            return Promise.resolve().then(function () { return __awaiter(_this, void 0, void 0, function () {
                                var _a, cause_4;
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            _b.trys.push([0, 2, , 3]);
                                            _a = result_js_1.ok;
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraProvider_instances, "m", _GhidraProvider_observeInstallation).call(this, signal)];
                                        case 1: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
                                        case 2:
                                            cause_4 = _b.sent();
                                            return [2 /*return*/, (0, result_js_1.err)((0, AnalysisClientFailure_js_1.analysisClientFailureForOperation)(cause_4, "ghidra", "ghidra:inspection"))];
                                        case 3: return [2 /*return*/];
                                    }
                                });
                            }); });
                        }, __classPrivateFieldGet(this, _GhidraProvider_lifetime, "f").signal);
                        owned_1 = attempt;
                        __classPrivateFieldSet(this, _GhidraProvider_inspectionAttempt, owned_1, "f");
                        void owned_1.promise.then(function () {
                            if (__classPrivateFieldGet(_this, _GhidraProvider_inspectionAttempt, "f") === owned_1)
                                __classPrivateFieldSet(_this, _GhidraProvider_inspectionAttempt, undefined, "f");
                        }, function () {
                            if (__classPrivateFieldGet(_this, _GhidraProvider_inspectionAttempt, "f") === owned_1)
                                __classPrivateFieldSet(_this, _GhidraProvider_inspectionAttempt, undefined, "f");
                        });
                    }
                    return [4 /*yield*/, attempt.wait(callerSignal)];
                case 1:
                    waited = _a.sent();
                    if (waited.status === "cancelled")
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                            cause: callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.reason,
                        });
                    if (!waited.value.ok)
                        throw (0, AnalysisClientFailure_js_1.analysisClientFailureForOperation)(waited.value.error, "ghidra", operation);
                    if (waited.value.value.status === "available" &&
                        ((callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted) || attempt.signal.aborted))
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                            cause: (callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted)
                                ? callerSignal.reason
                                : attempt.signal.reason,
                            diagnostics: (0, GhidraInstallation_js_1.ghidraInstallationDiagnostics)(waited.value.value),
                        });
                    if ((scope === null || scope === void 0 ? void 0 : scope.active) && !(callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted) && !attempt.signal.aborted)
                        __classPrivateFieldGet(this, _GhidraProvider_observations, "f").set(scope, {
                            lifetime: __classPrivateFieldGet(this, _GhidraProvider_lifetime, "f").signal,
                            installation: waited.value.value,
                        });
                    return [2 /*return*/, waited.value.value];
            }
        });
    });
}, _GhidraProvider_observeInstallation = function _GhidraProvider_observeInstallation(signal, resourceOwner) {
    var _a, _b;
    if (resourceOwner === void 0) { resourceOwner = __classPrivateFieldGet(this, _GhidraProvider_inspectionOwner, "f"); }
    var options = __assign(__assign(__assign(__assign({ resourceOwner: resourceOwner, signal: signal, environment: this.environment }, (this.config.ghidraInstallDir === undefined
        ? {}
        : { installDir: this.config.ghidraInstallDir })), (this.config.ghidraJavaHome === undefined
        ? {}
        : { javaHome: this.config.ghidraJavaHome })), (((_a = this.installationHost) === null || _a === void 0 ? void 0 : _a.platform) === undefined
        ? {}
        : { platform: this.installationHost.platform })), (((_b = this.installationHost) === null || _b === void 0 ? void 0 : _b.architecture) === undefined
        ? {}
        : { architecture: this.installationHost.architecture }));
    return this.installationHost === undefined
        ? (0, GhidraInstallation_js_1.inspectGhidraInstallation)(options)
        : (0, GhidraInstallation_js_1.inspectGhidraInstallation)(options, this.installationHost);
};
var providerFailureText = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
var inspectWindowsP0TargetSupport = function (target, diagnostics) {
    var _a;
    // The raw 6502 lane uses the same immutable snapshot and native ownership boundary.
    if (target.format === "raw-binary" && target.architecture === "6502")
        return { status: "supported", code: null, reason: null, diagnostics: diagnostics };
    if (target.format !== "pe")
        return {
            status: "unsupported",
            code: "target_format_unsupported",
            reason: "Windows Ghidra P0 accepts native PE and explicitly selected raw 6502 targets only.",
            diagnostics: diagnostics,
        };
    if (!GhidraProviderCapabilities_js_1.WINDOWS_P0_NATIVE_PE_ARCHITECTURES.includes(target.architecture))
        return {
            status: "unsupported",
            code: "architecture_unsupported",
            reason: "Windows Ghidra P0 accepts x86, x86-64, ARM and ARM64 PE targets only.",
            diagnostics: diagnostics,
        };
    if (target.executableRole !== "application" &&
        target.executableRole !== "shared-library")
        return {
            status: "unsupported",
            code: "target_role_unsupported",
            reason: "Windows Ghidra P0 accepts PE applications and DLLs, not non-executable or unclassified images.",
            diagnostics: diagnostics,
        };
    if (target.managed !== false)
        return {
            status: "unsupported",
            code: "managed_target_unsupported",
            reason: "Windows Ghidra P0 accepts native PE applications and DLLs; managed or unclassified PE targets are unsupported.",
            diagnostics: diagnostics,
        };
    if ((target.architecture === "arm" && target.peMachine !== 0x01c4) ||
        (target.architecture === "arm64" && target.peMachine !== 0xaa64))
        return {
            status: "unsupported",
            code: "architecture_unsupported",
            reason: "Windows Ghidra P0 ARM PE targets require observed ARMNT (0x01c4) or ARM64 (0xaa64) COFF machines; legacy ARM/Thumb and unknown machines are unsupported.",
            diagnostics: __assign(__assign({}, diagnostics), { pe_machine: (_a = target.peMachine) !== null && _a !== void 0 ? _a : null }),
        };
    return {
        status: "supported",
        code: null,
        reason: null,
        diagnostics: diagnostics,
    };
};
