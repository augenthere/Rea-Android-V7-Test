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
var _KunaProvider_instances, _KunaProvider_environment, _KunaProvider_platform, _KunaProvider_launcher, _KunaProvider_singleFunctionRuns, _KunaProvider_cache, _KunaProvider_runSlots, _KunaProvider_projectCache, _KunaProvider_foregroundSlots;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaProvider = void 0;
var KunaLimits_js_1 = require("./KunaLimits.js");
var node_fs_1 = require("node:fs");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisProfile_js_1 = require("../domain/analysisProfile.js");
var result_js_1 = require("../domain/result.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var KunaCommand_js_1 = require("./KunaCommand.js");
var KunaConfiguration_js_1 = require("./KunaConfiguration.js");
var KunaInstallation_js_1 = require("./KunaInstallation.js");
var KunaProjectCache_js_1 = require("./KunaProjectCache.js");
var KunaProviderCapabilities_js_1 = require("./KunaProviderCapabilities.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
var KunaRunSlots_js_1 = require("./KunaRunSlots.js");
var KunaSessionClient_js_1 = require("./KunaSessionClient.js");
var KunaUnavailable_js_1 = require("./KunaUnavailable.js");
/** Architectures REA verified Kuna on: x86-64 and AArch64 ELF and Mach-O, plus ARM Thumb. */
var VERIFIED_ARCHITECTURES = new Set([
    "x86_64",
    "arm64",
    "arm",
]);
/**
 * Bring-your-own Kuna candidate. Discovery reads configuration and the
 * executable's metadata only; the version probe runs when a target is opened.
 */
var KunaProvider = /** @class */ (function () {
    function KunaProvider(environment, options) {
        if (options === void 0) { options = {}; }
        var _a;
        _KunaProvider_instances.add(this);
        _KunaProvider_environment.set(this, void 0);
        _KunaProvider_platform.set(this, void 0);
        _KunaProvider_launcher.set(this, void 0);
        _KunaProvider_singleFunctionRuns.set(this, void 0);
        _KunaProvider_cache.set(this, void 0);
        _KunaProvider_runSlots.set(this, void 0);
        __classPrivateFieldSet(this, _KunaProvider_platform, (_a = options.platform) !== null && _a !== void 0 ? _a : process.platform, "f");
        __classPrivateFieldSet(this, _KunaProvider_environment, (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment, __classPrivateFieldGet(this, _KunaProvider_platform, "f")), "f");
        __classPrivateFieldSet(this, _KunaProvider_launcher, options.launcher, "f");
        __classPrivateFieldSet(this, _KunaProvider_singleFunctionRuns, options.singleFunctionRuns, "f");
    }
    KunaProvider.prototype.identity = function () {
        return KunaProviderCapabilities_js_1.KUNA_PROVIDER_IDENTITY;
    };
    KunaProvider.prototype.capabilities = function () {
        var availability = this.inspectAvailability();
        return (0, KunaProviderCapabilities_js_1.kunaCapabilities)(availability.status === "available"
            ? { available: true }
            : {
                available: false,
                reason: availability.reason,
                code: availability.code,
            });
    };
    KunaProvider.prototype.inspectAvailability = function () {
        var configuration = (0, KunaConfiguration_js_1.readKunaConfiguration)(__classPrivateFieldGet(this, _KunaProvider_environment, "f"), __classPrivateFieldGet(this, _KunaProvider_platform, "f"));
        if (!configuration.ok)
            return {
                status: "unavailable",
                code: configuration.error.code,
                reason: configuration.error.reason,
                diagnostics: {
                    configured: configuration.error.code !== "not_configured",
                    version_probed: false,
                },
            };
        var command = configuration.value.command;
        try {
            (0, node_fs_1.accessSync)(command, node_fs_1.constants.X_OK);
            if (!(0, node_fs_1.statSync)(command).isFile())
                throw new Error("not a regular file");
        }
        catch (cause) {
            return {
                status: "unavailable",
                code: "executable_missing",
                reason: "Cannot execute REA_KUNA_COMMAND ".concat(command, ": ").concat(cause instanceof Error ? cause.message : String(cause), ". ").concat(KunaRelease_js_1.KUNA_COMMAND_REMEDIATION),
                diagnostics: { configured: true, command: command, version_probed: false },
            };
        }
        return {
            status: "available",
            code: null,
            reason: null,
            diagnostics: {
                configured: true,
                command: command,
                cache_root: configuration.value.cacheRoot,
                jobs: configuration.value.jobs,
                version_probed: false,
            },
        };
    };
    KunaProvider.prototype.inspectTargetSupport = function (target) {
        var diagnostics = {
            target_kind: target.kind,
            target_format: target.format,
        };
        if (target.kind !== "executable")
            return {
                status: "unsupported",
                code: "target_kind_unsupported",
                reason: "Kuna decompiles executable images, not databases or archives.",
                diagnostics: diagnostics,
            };
        if (target.format !== "elf" && target.format !== "mach-o")
            return {
                status: "unsupported",
                code: "target_format_unsupported",
                reason: target.format === "mach-o-universal"
                    ? "REA's Kuna provider has no verified universal Mach-O slice selection yet; open a thin slice or use another provider."
                    : "REA verified the Kuna provider on ELF and thin Mach-O images; ".concat(target.format, " is not admitted yet."),
                diagnostics: diagnostics,
            };
        if (!VERIFIED_ARCHITECTURES.has(target.architecture))
            return {
                status: "unsupported",
                code: "architecture_unsupported",
                reason: "REA verified the Kuna provider on x86-64, AArch64 and ARM; ".concat(target.architecture, " is not admitted yet."),
                diagnostics: __assign(__assign({}, diagnostics), { architecture: target.architecture }),
            };
        return { status: "supported", code: null, reason: null, diagnostics: diagnostics };
    };
    KunaProvider.prototype.resolveAnalysisProfile = function (_target, options) {
        return __awaiter(this, void 0, void 0, function () {
            var installation, fileCloseResources, fileCloseScope, cause_1, cancellation, error, value;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("kuna:profile", {
                                    cause: options.signal.reason,
                                }))];
                        fileCloseResources = options === null || options === void 0 ? void 0 : options.fileCloseResources;
                        if (fileCloseResources === undefined)
                            return [2 /*return*/, (0, result_js_1.err)((0, KunaUnavailable_js_1.kunaUnavailable)("kuna:profile", "Kuna profile inspection requires a durable file resource owner"))];
                        fileCloseScope = (0, KunaInstallation_js_1.createKunaFileCloseScope)(fileCloseResources);
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, (0, KunaInstallation_js_1.inspectKunaInstallation)(__classPrivateFieldGet(this, _KunaProvider_environment, "f"), __assign(__assign({ platform: __classPrivateFieldGet(this, _KunaProvider_platform, "f") }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })), { fileCloseResources: fileCloseScope.owner }))];
                    case 2:
                        installation = _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        cause_1 = _b.sent();
                        cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause_1);
                        if (!(cause_1 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure) &&
                            cancellation !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("kuna:profile", {
                                    cause: cancellation.reason,
                                }))];
                        if (!(cause_1 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure))
                            throw cause_1;
                        error = (0, KunaCommand_js_1.kunaFileCleanupError)(cause_1, "kuna:profile");
                        fileCloseScope.bindFailure(cause_1, error);
                        return [2 /*return*/, (0, result_js_1.err)(error)];
                    case 4:
                        if (!installation.ok)
                            return [2 /*return*/, (0, result_js_1.err)((0, KunaUnavailable_js_1.kunaUnavailable)("open_binary", installation.error.reason))];
                        value = installation.value;
                        return [2 /*return*/, (0, result_js_1.ok)({
                                profile: (0, analysisProfile_js_1.createAnalysisProfile)(__assign(__assign({}, KunaProviderCapabilities_js_1.KUNA_PROVIDER_IDENTITY), { version: value.version }), {
                                    kuna_version: value.version,
                                    kuna_sha256: value.sha256,
                                    verified_release: value.verified,
                                    jobs: value.configuration.jobs,
                                    export: "decompile-project",
                                    reference_graph: {
                                        command: "decompile-graph",
                                        schema_version: 4,
                                        bodies: false,
                                        edge_kind: "call",
                                    },
                                    xrefs: { command: "xrefs", direction: "to", exact_address: true },
                                    strings: {
                                        command: "strings",
                                        encoding: "all",
                                        min_length: KunaLimits_js_1.KUNA_STRING_MIN_LENGTH,
                                        termination: "any",
                                        xrefs: false,
                                    },
                                    cache_policy: "live",
                                }),
                            })];
                }
            });
        });
    };
    /** Shared cache cleanup belongs to the candidate, not a retired client. */
    KunaProvider.prototype.closeOwnedResources = function () {
        var _a, _b;
        return (_b = (_a = __classPrivateFieldGet(this, _KunaProvider_cache, "f")) === null || _a === void 0 ? void 0 : _a.close()) !== null && _b !== void 0 ? _b : Promise.resolve((0, result_js_1.ok)(null));
    };
    KunaProvider.prototype.hasPendingOwnedResources = function () {
        var _a;
        return ((_a = __classPrivateFieldGet(this, _KunaProvider_cache, "f")) === null || _a === void 0 ? void 0 : _a.hasPendingCleanup) === true;
    };
    KunaProvider.prototype.createClient = function (target, profile) {
        var _this = this;
        var configuration = (0, KunaConfiguration_js_1.readKunaConfiguration)(__classPrivateFieldGet(this, _KunaProvider_environment, "f"), __classPrivateFieldGet(this, _KunaProvider_platform, "f"));
        if (!configuration.ok)
            return {
                execute: function (operation) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                    return [2 /*return*/, (0, result_js_1.err)((0, KunaUnavailable_js_1.kunaUnavailable)(operation, configuration.error.reason))];
                }); }); },
                close: function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                    return [2 /*return*/, (0, result_js_1.ok)(null)];
                }); }); },
            };
        return new KunaSessionClient_js_1.KunaSessionClient(target, profile, __assign({ cache: __classPrivateFieldGet(this, _KunaProvider_instances, "m", _KunaProvider_projectCache).call(this, configuration.value), runSlots: __classPrivateFieldGet(this, _KunaProvider_instances, "m", _KunaProvider_foregroundSlots).call(this, configuration.value), environment: __classPrivateFieldGet(this, _KunaProvider_environment, "f") }, (__classPrivateFieldGet(this, _KunaProvider_launcher, "f") === undefined ? {} : { launcher: __classPrivateFieldGet(this, _KunaProvider_launcher, "f") })));
    };
    return KunaProvider;
}());
exports.KunaProvider = KunaProvider;
_KunaProvider_environment = new WeakMap(), _KunaProvider_platform = new WeakMap(), _KunaProvider_launcher = new WeakMap(), _KunaProvider_singleFunctionRuns = new WeakMap(), _KunaProvider_cache = new WeakMap(), _KunaProvider_runSlots = new WeakMap(), _KunaProvider_instances = new WeakSet(), _KunaProvider_projectCache = function _KunaProvider_projectCache(configuration) {
    var _a;
    __classPrivateFieldSet(this, _KunaProvider_cache, (_a = __classPrivateFieldGet(this, _KunaProvider_cache, "f")) !== null && _a !== void 0 ? _a : new KunaProjectCache_js_1.KunaProjectCache(configuration.cacheRoot, __assign({ maxBytes: configuration.cacheMaxBytes }, (__classPrivateFieldGet(this, _KunaProvider_launcher, "f") === undefined ? {} : { launcher: __classPrivateFieldGet(this, _KunaProvider_launcher, "f") }))), "f");
    return __classPrivateFieldGet(this, _KunaProvider_cache, "f");
}, _KunaProvider_foregroundSlots = function _KunaProvider_foregroundSlots(configuration) {
    var _a;
    __classPrivateFieldSet(this, _KunaProvider_runSlots, (_a = __classPrivateFieldGet(this, _KunaProvider_runSlots, "f")) !== null && _a !== void 0 ? _a : (__classPrivateFieldGet(this, _KunaProvider_singleFunctionRuns, "f") === undefined
        ? KunaRunSlots_js_1.KunaRunSlots.forHost(configuration.jobs)
        : new KunaRunSlots_js_1.KunaRunSlots(__classPrivateFieldGet(this, _KunaProvider_singleFunctionRuns, "f"))), "f");
    return __classPrivateFieldGet(this, _KunaProvider_runSlots, "f");
};
