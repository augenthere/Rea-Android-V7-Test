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
exports.admitGhidraClient = exports.createGhidraProviderClient = void 0;
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var node_url_1 = require("node:url");
var GhidraBridgeSources_js_1 = require("./GhidraBridgeSources.js");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var GhidraAnalysisSeeds_js_1 = require("./GhidraAnalysisSeeds.js");
var GhidraAnalysisProfile_js_1 = require("./GhidraAnalysisProfile.js");
var GhidraMipsProfile_js_1 = require("./GhidraMipsProfile.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerOperationHealth_js_1 = require("../domain/providerOperationHealth.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var GhidraFunctionValues_js_1 = require("./GhidraFunctionValues.js");
var GhidraInventoryValues_js_1 = require("./GhidraInventoryValues.js");
var GhidraInstallation_js_1 = require("./GhidraInstallation.js");
var GhidraPspProfile_js_1 = require("./GhidraPspProfile.js");
var GhidraPspExtension_js_1 = require("./GhidraPspExtension.js");
var GhidraMipsProfile_js_2 = require("./GhidraMipsProfile.js");
var GhidraRiscvProfile_js_1 = require("./GhidraRiscvProfile.js");
var GhidraPeProfile_js_1 = require("./GhidraPeProfile.js");
var GhidraReleasePolicy_js_1 = require("./GhidraReleasePolicy.js");
var GhidraLauncher_js_1 = require("./GhidraLauncher.js");
var GhidraLoadImageAttest_js_1 = require("./GhidraLoadImageAttest.js");
var nativeAotPe_js_1 = require("../domain/native/nativeAotPe.js");
var AbortablePromise_js_1 = require("../process/AbortablePromise.js");
var nativeLoadImage_js_1 = require("../domain/native/nativeLoadImage.js");
var GhidraProviderCapabilities_js_1 = require("./GhidraProviderCapabilities.js");
var GhidraSessionError_js_1 = require("./GhidraSessionError.js");
var GhidraExtensionFailures_js_1 = require("./extensions/GhidraExtensionFailures.js");
var GhidraExtensions_js_1 = require("./extensions/GhidraExtensions.js");
var WindowsAuthority_js_1 = require("../process/WindowsAuthority.js");
var GhidraRawBinaryLanguage_js_1 = require("./GhidraRawBinaryLanguage.js");
/** Own one session's captured PE snapshot and immutable NativeAOT derivation. */
var createNativeAotSnapshotOwner = function (input) {
    var client = input.client, target = input.target, startupTimeoutMs = input.startupTimeoutMs;
    var controller = new AbortController();
    var identity;
    var result;
    var pending;
    var closed = false;
    var identityConflict = false;
    var identityConflictObservation;
    var identityError = function (operation, reason, observedBase, observations) {
        var _a, _b;
        return new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
            diagnostics: {
                reason: reason,
                artifact_sha256: target.sha256,
                bound_image_base: identity === undefined
                    ? null
                    : "0x".concat(identity.slice(target.sha256.length + 1)),
                observed_image_base: observedBase,
                measured_observation: observations,
                conflicting_image_base: (_a = identityConflictObservation === null || identityConflictObservation === void 0 ? void 0 : identityConflictObservation.imageBase) !== null && _a !== void 0 ? _a : null,
                conflicting_observation: (_b = identityConflictObservation === null || identityConflictObservation === void 0 ? void 0 : identityConflictObservation.observations) !== null && _b !== void 0 ? _b : null,
            },
        });
    };
    var identityConflictFailure = function (operation, observedBase, observations) {
        return (0, result_js_1.err)(identityError(operation, "The Ghidra session reported conflicting loaded image bases; reopen the analysis session to establish a new identity.", observedBase, observations));
    };
    var derive = function (imageBase, operation, callerSignal, observations) { return __awaiter(void 0, void 0, void 0, function () {
        var normalizedBase, key, settled_1, promise, current_1, settled;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if ((callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted) || closed)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    if (identityConflict)
                        return [2 /*return*/, identityConflictFailure(operation, imageBase, observations)];
                    if (controller.signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    try {
                        normalizedBase = BigInt(imageBase).toString(16);
                    }
                    catch (cause) {
                        return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                                diagnostics: {
                                    reason: "Ghidra returned an invalid loaded image base for NativeAOT identity binding.",
                                    artifact_sha256: target.sha256,
                                    observed_image_base: imageBase,
                                    measured_observation: observations,
                                },
                                cause: cause,
                            }))];
                    }
                    key = "".concat(target.sha256, ":").concat(normalizedBase);
                    if (identity !== undefined && identity !== key) {
                        identityConflict = true;
                        identityConflictObservation = { imageBase: imageBase, observations: observations };
                        result = undefined;
                        controller.abort();
                        return [2 /*return*/, (0, result_js_1.err)(identityError(operation, "The Ghidra session reported a different loaded image base after NativeAOT metadata was bound to its captured snapshot; reopen the analysis session to establish a new identity.", imageBase, observations))];
                    }
                    identity !== null && identity !== void 0 ? identity : (identity = key);
                    if (!(result !== undefined)) return [3 /*break*/, 2];
                    return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)(Promise.resolve((0, result_js_1.ok)(result)), callerSignal)];
                case 1:
                    settled_1 = _a.sent();
                    if (closed)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    if (identityConflict)
                        return [2 /*return*/, identityConflictFailure(operation, imageBase, observations)];
                    if (controller.signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    return [2 /*return*/, settled_1 === AbortablePromise_js_1.ABORTED
                            ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))
                            : settled_1];
                case 2:
                    if (pending !== undefined && pending.identity !== key)
                        return [2 /*return*/, (0, result_js_1.err)(identityError(operation, "A NativeAOT snapshot derivation is already bound to a different loaded image base.", imageBase, observations))];
                    if (pending === undefined) {
                        promise = (function () { return __awaiter(void 0, void 0, void 0, function () {
                            var snapshot, parsed, cause_1;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        _a.trys.push([0, 2, , 3]);
                                        if (client.readTargetSnapshot === undefined)
                                            return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                                                    diagnostics: {
                                                        reason: "The Ghidra client does not expose its immutable target snapshot for NativeAOT metadata inspection.",
                                                    },
                                                }))];
                                        return [4 /*yield*/, client.readTargetSnapshot(nativeAotPe_js_1.NATIVE_AOT_MAX_SOURCE_BYTES, controller.signal)];
                                    case 1:
                                        snapshot = _a.sent();
                                        if (!snapshot.ok)
                                            return [2 /*return*/, (0, result_js_1.err)(projectSessionError(operation, snapshot.error, startupTimeoutMs))];
                                        if (closed)
                                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                                        if (identityConflict)
                                            return [2 /*return*/, identityConflictFailure(operation, imageBase, observations)];
                                        if (controller.signal.aborted)
                                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                                        parsed = snapshot.value.kind === "over-capacity"
                                            ? {
                                                summary: (0, nativeAotPe_js_1.nativeAotSnapshotOverCapacity)(target.sha256, snapshot.value.sourceBytesAtLeast, nativeAotPe_js_1.NATIVE_AOT_MAX_REPORT_BYTES),
                                                readTypeDetail: function () { return undefined; },
                                            }
                                            : (0, nativeAotPe_js_1.parseNativeAotPe)(snapshot.value.bytes, target.sha256, nativeAotPe_js_1.NATIVE_AOT_MAX_REPORT_BYTES, imageBase);
                                        if (closed)
                                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                                        if (identityConflict)
                                            return [2 /*return*/, identityConflictFailure(operation, imageBase, observations)];
                                        if (controller.signal.aborted)
                                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                                        return [2 /*return*/, (0, result_js_1.ok)(parsed)];
                                    case 2:
                                        cause_1 = _a.sent();
                                        return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                                                diagnostics: {
                                                    reason: cause_1 instanceof Error
                                                        ? cause_1.message
                                                        : "NativeAOT metadata could not be derived from the captured target snapshot.",
                                                },
                                                cause: cause_1,
                                            }))];
                                    case 3: return [2 /*return*/];
                                }
                            });
                        }); })();
                        current_1 = { identity: key, promise: promise };
                        pending = current_1;
                        void promise.then(function (settled) {
                            if (pending !== current_1)
                                return;
                            pending = undefined;
                            if (settled.ok && !closed && !identityConflict)
                                result = settled.value;
                        });
                    }
                    return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)(pending.promise, callerSignal)];
                case 3:
                    settled = _a.sent();
                    if (closed)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    if (identityConflict)
                        return [2 /*return*/, identityConflictFailure(operation, imageBase, observations)];
                    if (controller.signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    return [2 /*return*/, settled === AbortablePromise_js_1.ABORTED
                            ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))
                            : settled];
            }
        });
    }); };
    return {
        derive: derive,
        readTypeDetail: function (address) {
            return result === null || result === void 0 ? void 0 : result.readTypeDetail(address, nativeAotPe_js_1.NATIVE_AOT_MAX_REPORT_BYTES);
        },
        close: function () {
            closed = true;
            controller.abort();
            result = undefined;
            pending = undefined;
        },
    };
};
/** Build one AnalysisClient for an admitted Ghidra target and profile. */
var createGhidraProviderClient = function (input) {
    var _a, _b, _c, _d;
    var config = input.config, logger = input.logger, clientFactory = input.clientFactory, context = input.context, installation = input.installation;
    var _e = input.admission, target = _e.target, profile = _e.profile;
    var prerequisites = ghidraClientPrerequisites(profile, installation);
    if (!prerequisites.ok)
        return (0, result_js_1.err)(prerequisites.error);
    var committedProfile = prerequisites.value.profile;
    var psp = (0, GhidraPspProfile_js_1.isGhidraPspTarget)(target);
    var pspExtension = psp
        ? GhidraPspExtension_js_1.ghidraPspExtensionSchema.safeParse(committedProfile.parameters.psp_extension)
        : null;
    if (pspExtension !== null &&
        (!pspExtension.success ||
            committedProfile.parameters.language_id !== "Allegrex:LE:32:default" ||
            committedProfile.parameters.loader !== "PspElfLoader"))
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "open_binary", {
            diagnostics: {
                reason: "Resolve the supported PSP profile and installed Allegrex extension before opening the session.",
            },
        }));
    var softFloat = (0, GhidraMipsProfile_js_2.isGhidraMipsSoftFloatTarget)(target);
    if (softFloat !==
        (committedProfile.parameters.mips_soft_float_storage ===
            GhidraMipsProfile_js_2.GHIDRA_MIPS_SOFT_FLOAT_STORAGE))
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "open_binary", {
            diagnostics: {
                reason: "Resolve the soft-float MIPS storage policy into the analysis profile before opening the session.",
            },
        }));
    var extensionProfile = GhidraExtensions_js_1.ghidraExtensionSchema
        .array()
        .safeParse((_a = committedProfile.parameters.analysis_extensions) !== null && _a !== void 0 ? _a : []);
    if (!extensionProfile.success ||
        (config.ghidraNativeAotJar !== undefined &&
            extensionProfile.data.length === 0))
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "open_binary", {
            diagnostics: {
                reason: "Resolve the configured Ghidra extensions into an analysis profile before opening the session.",
            },
        }));
    var extensions = extensionProfile.data;
    var seedProfile = GhidraAnalysisSeeds_js_1.ghidraSeedCommitmentSchema
        .optional()
        .safeParse(committedProfile.parameters.analysis_seeds);
    if (!seedProfile.success ||
        (config.ghidraSeedFile === undefined) !== (seedProfile.data === undefined))
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "open_binary", {
            diagnostics: {
                reason: "Resolve REA_GHIDRA_SEED_FILE into an analysis profile before opening the session.",
            },
        }));
    var seeds = seedProfile.data;
    var parameterLanguage = (0, GhidraAnalysisProfile_js_1.ghidraProfileLanguageOverride)(committedProfile.parameters);
    var pinnedLanguage = (0, GhidraMipsProfile_js_1.ghidraPinnedMipsLanguage)(committedProfile.parameters);
    var targetLanguage = (0, GhidraAnalysisProfile_js_1.ghidraPinnedLanguage)(target);
    if (pinnedLanguage !== undefined && targetLanguage === undefined)
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "open_binary", {
            diagnostics: {
                reason: "The committed profile pins a MIPS language that the current target does not establish; reopen an admitted target to resolve a new profile.",
            },
        }));
    // Provider-pinned profiles declare their language through the same
    // parameter slot caller-configured profiles use, so only an environment
    // override conflicts with the legacy pin; the slot itself carries it.
    if (pinnedLanguage !== undefined &&
        config.ghidraLanguageOverride !== undefined)
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "open_binary", {
            diagnostics: {
                reason: "The committed legacy MIPS profile pins its import language; REA_GHIDRA_LANGUAGE_ID/REA_GHIDRA_COMPILER_SPEC_ID cannot be combined with it. Reopen the target without the override.",
            },
        }));
    if (!(0, GhidraAnalysisProfile_js_1.sameGhidraLanguageOverride)(parameterLanguage, (_b = config.ghidraLanguageOverride) !== null && _b !== void 0 ? _b : targetLanguage))
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "open_binary", {
            diagnostics: {
                reason: "The committed analysis profile and REA_GHIDRA_LANGUAGE_ID/REA_GHIDRA_COMPILER_SPEC_ID differ; reopen the target to resolve a new profile.",
            },
        }));
    // Both caller-selected and provider-pinned languages use the validated
    // committed slot; the profile cannot supply its own applicability proof.
    var importLanguage = parameterLanguage;
    var disabledAnalyzers = (0, GhidraAnalysisProfile_js_1.ghidraProfileDisabledAnalyzers)(committedProfile.parameters);
    if (!(0, GhidraAnalysisProfile_js_1.sameGhidraDisabledAnalyzers)(disabledAnalyzers, config.ghidraDisabledAnalyzers))
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "open_binary", {
            diagnostics: {
                reason: "The committed analysis profile and REA_GHIDRA_DISABLED_ANALYZERS differ; reopen the target to resolve a new profile.",
            },
        }));
    var invalidProfile = (0, GhidraExtensions_js_1.validateGhidraExtensionProfile)(extensions, config, target, installation.platform);
    if (invalidProfile !== null)
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "open_binary", {
            diagnostics: { reason: invalidProfile },
        }));
    var extensionFailure;
    // Replaced by the reported outcome once the session handshake is checked.
    var seedLimitations = __spreadArray([], (0, GhidraAnalysisSeeds_js_1.ghidraSeedLimitations)(seeds), true);
    var pdbLimitations = [];
    // Replaced by the reported storage outcome once the handshake is checked.
    var softFloatLimitations = __spreadArray([], (0, GhidraMipsProfile_js_2.ghidraMipsSoftFloatLimitations)(softFloat), true);
    var rawLanguage = target.format === "raw-binary"
        ? (0, GhidraRawBinaryLanguage_js_1.ghidraRawBinaryLanguage)(target.architecture)
        : undefined;
    var targetLimitations = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], (target.format === "dos-mz"
        ? [
            "DOS MZ uses 16-bit x86 real mode with the Ghidra load segment 0x1000. Returned addresses are linear byte coordinates; they do not identify a unique segment:offset alias.",
            "Static DOS analysis does not emulate BIOS, DOS interrupts, device ports, or self-modifying unpacking code. Packed targets require a separately identified unpacked artifact for original-program analysis; appended overlays are not the initialized load module.",
        ]
        : []), true), (target.format === "raw-binary"
        ? [
            "Headerless raw-binary analysis uses the caller-supplied architecture and entry address; file offset 0 is mapped at that address. Headers are not discovered from file bytes.",
            "Little-endian generic Ghidra languages are used for x86, x86_64, arm, arm64, and NMOS 6502; m68k uses the big-endian 68000 default language, which decodes the 68040 superset. Big-endian ARM, Thumb-only, Cortex-M, 65C02, 65816, separate 68020/68030/CPU32/ColdFire variants, and other processor variants are unsupported in this increment.",
            "Static analysis does not emulate reset vectors, memory-mapped I/O, or firmware boot sequences.",
        ]
        : []), true), (target.architecture === "mips" ? ((_c = target.mips.limitations) !== null && _c !== void 0 ? _c : []) : []), true), (committedProfile.parameters.mips_abi_basis ===
        "inferred-o32-assumption-v1"
        ? [
            "The ELF header declares no ABI field and no ABI flags record was observed; o32 calling conventions are an analysis assumption of this lane, not a declared fact.",
            "Floating-point ABI semantics are unverified for this recordless legacy admission.",
        ]
        : []), true), (0, GhidraMipsProfile_js_2.ghidraMipsRelocatableLimitations)(target), true), (0, GhidraMipsProfile_js_2.ghidraMipsSharedLimitations)(target), true), (0, GhidraRiscvProfile_js_1.ghidraRiscvLimitations)(target), true);
    var providerLimitations = installation.platform === "win32"
        ? GhidraProviderCapabilities_js_1.windowsP0Limitations
        : installation.platform === "darwin"
            ? [
                "macOS sessions require a matching executable Ghidra native decompiler; REA checks for it but does not build native components or change Gatekeeper quarantine state.",
            ]
            : [];
    if (input.signal.aborted)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("create_analysis_client", {
            cause: input.signal.reason,
            diagnostics: (0, GhidraInstallation_js_1.ghidraInstallationDiagnostics)(installation),
        }));
    var client = clientFactory(__assign(__assign(__assign(__assign({ startupTimeoutMs: config.ghidraStartupTimeoutMs, platform: installation.platform, launcher: new GhidraLauncher_js_1.GhidraHeadlessLauncher(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({ environment: input.environment, analyzeHeadlessPath: prerequisites.value.analyzeHeadlessPath, configurationDirectoryName: prerequisites.value.configurationDirectoryName, javaHome: prerequisites.value.javaHome }, (installation.javaVmName === undefined
            ? {}
            : { javaVmName: installation.javaVmName })), { bridgeScriptPath: (0, node_url_1.fileURLToPath)(new URL("../../bridge/ghidra/".concat(GhidraBridgeSources_js_1.GHIDRA_BRIDGE_SOURCES.bridge), import.meta.url)) }), ((pspExtension === null || pspExtension === void 0 ? void 0 : pspExtension.success) === true
            ? { pspExtension: pspExtension.data }
            : {})), (softFloat ? { mipsSoftFloat: true } : {})), (target.format === "dos-mz" ? { dosMz: true } : {})), (target.format === "dos-com" ? { dosCom: true } : {})), (rawLanguage === undefined || target.format !== "raw-binary"
            ? {}
            : {
                rawBinary: {
                    languageId: rawLanguage.languageId,
                    compilerSpecId: rawLanguage.compilerSpecId,
                    baseAddr: target.entryPoint,
                },
            })), (importLanguage === undefined
            ? {}
            : { languageOverride: importLanguage })), (config.ghidraDisabledAnalyzers === undefined
            ? {}
            : { disabledAnalyzers: config.ghidraDisabledAnalyzers })), (seeds === undefined ? {} : { analysisSeeds: seeds })), { platform: installation.platform }), (extensions.length === 0 ? {} : { analysisExtensions: extensions }))), targetPath: installation.platform === "win32"
            ? ((_d = target.sourcePath) !== null && _d !== void 0 ? _d : target.path)
            : target.path, targetSha256: target.sha256, transport: installation.platform === "win32"
            ? "authenticated-loopback-tcp"
            : "unix-socket", providerVersion: prerequisites.value.providerVersion, profileDigest: committedProfile.digest }, (["dos-mz", "dos-com"].includes(target.format)
        ? {
            expectedLanguageId: "x86:LE:16:Real Mode",
            expectedCompilerSpecId: "default",
        }
        : rawLanguage === undefined
            ? importLanguage === undefined
                ? {}
                : __assign({ expectedLanguageId: importLanguage.languageId }, (importLanguage.compilerSpecId === undefined
                    ? {}
                    : { expectedCompilerSpecId: importLanguage.compilerSpecId }))
            : {
                expectedLanguageId: rawLanguage.languageId,
                expectedCompilerSpecId: rawLanguage.compilerSpecId,
            })), (psp
        ? {
            expectedLanguageId: "Allegrex:LE:32:default",
            expectedCompilerSpecId: "default",
        }
        : {})), (context === undefined ? {} : { runId: context.runId })), { logger: logger.child({ layer: "ghidra-bridge" }) }));
    // Startup failures retain installation guidance; only a previously running
    // provider can be described as lost and reopened.
    var providerStarted = false;
    var lostProviderHealth = function () { var _a; return providerStarted ? (_a = client.operationHealthSnapshot) === null || _a === void 0 ? void 0 : _a.call(client) : undefined; };
    var checkSessionObservations = function (operation, info) { return __awaiter(void 0, void 0, void 0, function () {
        var softFloatReason, closed;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (target.format === "pe") {
                        pdbLimitations.splice.apply(pdbLimitations, __spreadArray([0,
                            pdbLimitations.length], (0, GhidraPeProfile_js_1.ghidraPePdbLimitations)(target, info.pdb), false));
                    }
                    softFloatReason = (0, GhidraMipsProfile_js_2.ghidraMipsSoftFloatFailure)(softFloat, info.mips_soft_float_storage);
                    extensionFailure =
                        (_c = (_b = (0, GhidraExtensionFailures_js_1.ghidraExtensionFailure)(extensions, (_a = info.analysis_extensions) !== null && _a !== void 0 ? _a : [], operation)) !== null && _b !== void 0 ? _b : (0, GhidraAnalysisSeeds_js_1.ghidraSeedFailure)(seeds, info.analysis_seeds, operation)) !== null && _c !== void 0 ? _c : (softFloatReason === undefined
                            ? undefined
                            : new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                                diagnostics: { reason: softFloatReason },
                            }));
                    if (extensionFailure === undefined && info.analysis_seeds !== undefined)
                        seedLimitations.splice.apply(seedLimitations, __spreadArray([0,
                            seedLimitations.length], (0, GhidraAnalysisSeeds_js_1.ghidraSeedLimitations)(seeds, info.analysis_seeds), false));
                    if (extensionFailure === undefined)
                        softFloatLimitations.splice.apply(softFloatLimitations, __spreadArray([0,
                            softFloatLimitations.length], (0, GhidraMipsProfile_js_2.ghidraMipsSoftFloatLimitations)(softFloat, info.mips_soft_float_storage), false));
                    if (extensionFailure === undefined)
                        return [2 /*return*/, undefined];
                    return [4 /*yield*/, client.close()];
                case 1:
                    closed = _d.sent();
                    return [2 /*return*/, closed.ok
                            ? extensionFailure
                            : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(extensionFailure, closed.error, operation)];
            }
        });
    }); };
    var releaseLimitation = (0, GhidraReleasePolicy_js_1.unverifiedGhidraBuildLimitation)(prerequisites.value.providerVersion);
    var sessionLimitations = function () { return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], providerLimitations, true), targetLimitations, true), (psp ? GhidraPspProfile_js_1.GHIDRA_PSP_LIMITATIONS : []), true), softFloatLimitations, true), (0, GhidraExtensions_js_1.ghidraExtensionLimitations)(extensions), true), seedLimitations, true), pdbLimitations, true), (releaseLimitation === undefined ? [] : [releaseLimitation]), true); };
    var nativeAotOwner = target.format === "pe"
        ? createNativeAotSnapshotOwner({
            client: client,
            target: target,
            startupTimeoutMs: config.ghidraStartupTimeoutMs,
        })
        : undefined;
    var projectExecution = function (operation, normalized, rawResult, observationLimitations, locations, relationshipCoverage) {
        if (observationLimitations === void 0) { observationLimitations = []; }
        if (locations === void 0) { locations = []; }
        return (0, AnalysisProvider_js_1.createAnalysisExecution)(normalized, committedProfile.provider, __assign(__assign({ rawResult: rawResult, locations: locations, analysisProfile: committedProfile }, (relationshipCoverage === undefined ? {} : { relationshipCoverage: relationshipCoverage })), { limitations: __spreadArray(__spreadArray(__spreadArray([], (0, GhidraProviderCapabilities_js_1.limitationsFor)(operation), true), observationLimitations, true), sessionLimitations(), true) }));
    };
    var inventoryExecution = function (operation, called) {
        if (!called.ok)
            return (0, result_js_1.err)(projectSessionError(operation, called.error, config.ghidraStartupTimeoutMs, lostProviderHealth()));
        var parsed = (0, GhidraInventoryValues_js_1.parseGhidraInventoryResult)(operation, called.value);
        if (!parsed.ok)
            return parsed;
        return (0, result_js_1.ok)(projectExecution(operation, parsed.value, called.value));
    };
    return (0, result_js_1.ok)({
        execute: function (operation, parameters, options) { return __awaiter(void 0, void 0, void 0, function () {
            var started, failed, input, started, failed, called, normalized, observationLimitations, observationLocations, relationshipCoverage, result, result, address, started, derived, metadata, derived, observations, result, attested;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (extensionFailure !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(extensionFailure)];
                        if (operation !== "health" &&
                            !(0, GhidraInventoryValues_js_1.isGhidraInventoryOperation)(operation) &&
                            !(0, GhidraFunctionValues_js_1.isGhidraFunctionOperation)(operation))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(GhidraProviderCapabilities_js_1.GHIDRA_PROVIDER_IDENTITY.id, operation, "The Ghidra adapter does not declare this operation."))];
                        if (!(operation === "health")) return [3 /*break*/, 3];
                        return [4 /*yield*/, client.start(options === null || options === void 0 ? void 0 : options.signal, options === null || options === void 0 ? void 0 : options.progress)];
                    case 1:
                        started = _b.sent();
                        if (started.ok)
                            providerStarted = true;
                        if (!started.ok)
                            return [2 /*return*/, (0, result_js_1.err)(projectSessionError(operation, started.error, config.ghidraStartupTimeoutMs, lostProviderHealth()))];
                        return [4 /*yield*/, checkSessionObservations(operation, started.value)];
                    case 2:
                        failed = _b.sent();
                        if (failed !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(failed)];
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(started.value, committedProfile.provider, {
                                analysisProfile: committedProfile,
                                limitations: __spreadArray(__spreadArray([], GhidraProviderCapabilities_js_1.healthLimitations, true), sessionLimitations(), true),
                            }))];
                    case 3:
                        input = (0, GhidraFunctionValues_js_1.isGhidraFunctionOperation)(operation)
                            ? (0, GhidraFunctionValues_js_1.parseGhidraFunctionInput)(operation, parameters)
                            : (0, GhidraInventoryValues_js_1.parseGhidraInventoryInput)(operation, parameters);
                        if (!input.ok)
                            return [2 /*return*/, input];
                        if (!(target.format === "pe" ||
                            extensions.length > 0 ||
                            seeds !== undefined ||
                            softFloat)) return [3 /*break*/, 6];
                        return [4 /*yield*/, client.start(options === null || options === void 0 ? void 0 : options.signal, options === null || options === void 0 ? void 0 : options.progress)];
                    case 4:
                        started = _b.sent();
                        if (started.ok)
                            providerStarted = true;
                        if (!started.ok)
                            return [2 /*return*/, (0, result_js_1.err)(projectSessionError(operation, started.error, config.ghidraStartupTimeoutMs, lostProviderHealth()))];
                        return [4 /*yield*/, checkSessionObservations(operation, started.value)];
                    case 5:
                        failed = _b.sent();
                        if (failed !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(failed)];
                        _b.label = 6;
                    case 6: return [4 /*yield*/, client.callTool(operation, input.value, __assign(__assign({}, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })), ((options === null || options === void 0 ? void 0 : options.progress) === undefined
                            ? {}
                            : { progress: options.progress })))];
                    case 7:
                        called = _b.sent();
                        if (called.ok)
                            providerStarted = true;
                        if (operation === "list_documents" || operation === "list_procedures")
                            return [2 /*return*/, inventoryExecution(operation, called)];
                        if (!called.ok)
                            return [2 /*return*/, (0, result_js_1.err)(projectSessionError(operation, called.error, config.ghidraStartupTimeoutMs, lostProviderHealth()))];
                        observationLimitations = [];
                        observationLocations = [];
                        if ((0, GhidraFunctionValues_js_1.isGhidraFunctionOperation)(operation)) {
                            result = (0, GhidraFunctionValues_js_1.parseGhidraFunctionResult)(operation, called.value);
                            if (!result.ok)
                                return [2 /*return*/, result];
                            normalized = result.value.value;
                            observationLimitations = result.value.limitations;
                            observationLocations = (_a = result.value.locations) !== null && _a !== void 0 ? _a : [];
                            relationshipCoverage = result.value.relationshipCoverage;
                        }
                        else {
                            result = (0, GhidraInventoryValues_js_1.parseGhidraInventoryResult)(operation, called.value);
                            if (!result.ok)
                                return [2 /*return*/, result];
                            normalized = result.value;
                        }
                        if (!(operation === "inspect_native_data_type" &&
                            normalized !== null &&
                            typeof normalized === "object" &&
                            !Array.isArray(normalized) &&
                            normalized.metadata_recovery === undefined)) return [3 /*break*/, 11];
                        address = normalized.address;
                        if (!(typeof address === "string")) return [3 /*break*/, 11];
                        if (!(target.format === "pe" && nativeAotOwner !== undefined)) return [3 /*break*/, 10];
                        return [4 /*yield*/, client.start(options === null || options === void 0 ? void 0 : options.signal, options === null || options === void 0 ? void 0 : options.progress)];
                    case 8:
                        started = _b.sent();
                        if (!started.ok)
                            return [2 /*return*/, (0, result_js_1.err)(projectSessionError(operation, started.error, config.ghidraStartupTimeoutMs, lostProviderHealth()))];
                        return [4 /*yield*/, nativeAotOwner.derive(started.value.target.image_base, operation, options === null || options === void 0 ? void 0 : options.signal, normalized)];
                    case 9:
                        derived = _b.sent();
                        if (!derived.ok)
                            return [2 /*return*/, derived];
                        _b.label = 10;
                    case 10:
                        metadata = nativeAotOwner === null || nativeAotOwner === void 0 ? void 0 : nativeAotOwner.readTypeDetail(address);
                        if (metadata !== undefined)
                            normalized = jsonValue_js_1.jsonValueSchema.parse(__assign(__assign({}, normalized), { metadata_recovery: metadata }));
                        _b.label = 11;
                    case 11:
                        if (!(operation === "inspect_native_load_image")) return [3 /*break*/, 15];
                        derived = void 0;
                        if (!(target.format === "pe")) return [3 /*break*/, 13];
                        observations = nativeLoadImage_js_1.nativeLoadImageObservationSchema.parse(normalized);
                        if (nativeAotOwner === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                                    diagnostics: {
                                        reason: "The admitted PE session has no read-only NativeAOT snapshot owner.",
                                    },
                                }))];
                        return [4 /*yield*/, nativeAotOwner.derive(observations.image_base, operation, options === null || options === void 0 ? void 0 : options.signal, normalized)];
                    case 12:
                        result = _b.sent();
                        if (!result.ok)
                            return [2 /*return*/, result];
                        derived = result.value;
                        _b.label = 13;
                    case 13: return [4 /*yield*/, (0, GhidraLoadImageAttest_js_1.attestGhidraNativeLoadImage)({
                            target: target,
                            operation: operation,
                            measured: normalized,
                            client: client,
                            mapSessionError: function (failure) {
                                return projectSessionError(operation, failure, config.ghidraStartupTimeoutMs, lostProviderHealth());
                            },
                            nativeAotResult: derived,
                            signal: options === null || options === void 0 ? void 0 : options.signal,
                        })];
                    case 14:
                        attested = _b.sent();
                        if (!attested.ok)
                            return [2 /*return*/, attested];
                        normalized = attested.value;
                        _b.label = 15;
                    case 15: return [2 /*return*/, (0, result_js_1.ok)(projectExecution(operation, normalized, called.value, observationLimitations, observationLocations, relationshipCoverage))];
                }
            });
        }); },
        executeIfReady: function (operation, parameters, options) { return __awaiter(void 0, void 0, void 0, function () {
            var input, called;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (operation !== "list_documents" && operation !== "list_procedures")
                            return [2 /*return*/, undefined];
                        if (extensionFailure !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(extensionFailure)];
                        input = (0, GhidraInventoryValues_js_1.parseGhidraInventoryInput)(operation, parameters);
                        if (!input.ok)
                            return [2 /*return*/, input];
                        if (client.callToolIfReady === undefined)
                            return [2 /*return*/, undefined];
                        return [4 /*yield*/, client.callToolIfReady(operation, input.value, (options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })];
                    case 1:
                        called = _a.sent();
                        if (called === undefined)
                            return [2 /*return*/, undefined];
                        return [2 /*return*/, inventoryExecution(operation, called)];
                }
            });
        }); },
        operationHealthSnapshot: function () { var _a; return (_a = client.operationHealthSnapshot) === null || _a === void 0 ? void 0 : _a.call(client); },
        runtimeLineageSnapshots: function () {
            var _a, _b;
            var observation = (_b = (_a = client.runtimeLineage) === null || _a === void 0 ? void 0 : _a.call(client)) !== null && _b !== void 0 ? _b : null;
            return observation === null
                ? []
                : [{ provider: committedProfile.provider, observation: observation }];
        },
        close: function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                nativeAotOwner === null || nativeAotOwner === void 0 ? void 0 : nativeAotOwner.close();
                return [2 /*return*/, client.close()];
            });
        }); },
    });
};
exports.createGhidraProviderClient = createGhidraProviderClient;
/** Admit caller inputs and native authority before Java work starts. */
var admitGhidraClient = function (target, profile, platform) {
    if (target.kind !== "executable")
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("ghidra", "health", "Ghidra cannot import ".concat(target.kind, " targets through this adapter.")));
    if (platform === "win32") {
        var readiness = (0, WindowsAuthority_js_1.inspectWindowsNativeReadiness)(platform);
        if (!readiness.available)
            return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("ghidra", "health", readiness.reason));
    }
    if (profile === undefined || profile.provider.id !== "ghidra")
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "health"));
    return (0, result_js_1.ok)({ target: target, profile: profile });
};
exports.admitGhidraClient = admitGhidraClient;
var ghidraClientPrerequisites = function (profile, installation) {
    if (installation.status === "unavailable")
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "health", {
            diagnostics: (0, GhidraInstallation_js_1.ghidraInstallationDiagnostics)(installation),
        }));
    var readiness = installation.platform === "win32"
        ? (0, WindowsAuthority_js_1.inspectWindowsNativeReadiness)(installation.platform)
        : undefined;
    if ((readiness === null || readiness === void 0 ? void 0 : readiness.available) === false)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("ghidra", "health", readiness.reason));
    if (profile.provider.version !== installation.providerVersion)
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", "health", {
            diagnostics: {
                reason: "The current installation version differs from the selected analysis profile; resolve the profile again.",
                selected_provider_version: profile.provider.version,
                current_installation: (0, GhidraInstallation_js_1.ghidraInstallationDiagnostics)(installation),
            },
        }));
    return (0, result_js_1.ok)({
        analyzeHeadlessPath: installation.analyzeHeadlessPath,
        configurationDirectoryName: installation.configurationDirectoryName,
        javaHome: installation.javaHome,
        providerVersion: installation.providerVersion,
        profile: profile,
    });
};
var projectSessionError = function (operation, failure, startupTimeoutMs, health) {
    var primary = projectPrimarySessionError(operation, failure, startupTimeoutMs, health);
    return failure.cleanupFailure === undefined
        ? primary
        : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, failure.cleanupFailure, operation).bindCleanupDependencies([primary, failure.cleanupFailure]);
};
var projectPrimarySessionError = function (operation, failure, startupTimeoutMs, health) {
    var _a, _b, _c;
    var context = { cause: failure, diagnostics: failure.diagnostics };
    var physicalCause = (0, ArtifactFileOperation_js_1.artifactFilePrimaryFailure)(failure.cause);
    if (physicalCause instanceof analysisErrorCore_js_1.AnalysisAccessDeniedError)
        return new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, physicalCause.path, physicalCause.systemCode, context);
    if (physicalCause instanceof analysisErrorCore_js_1.AnalysisArtifactChangedError)
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, physicalCause.path, physicalCause.reason, context);
    if (operation === "annotate_native_function" &&
        failure.kind === "remote" &&
        failure.remoteCode === "invalid_function_name")
        return new analysisErrorCore_js_1.AnalysisInputError(operation, context, [
            { path: ["name"], reason: "invalid_value", message: failure.message },
        ]);
    if (failure.kind === "cancelled" ||
        (failure.kind === "remote" && failure.remoteCode === "decompile_cancelled"))
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign(__assign({}, context), { cause: failure.cancellation === undefined
                ? failure
                : failure.cancellation.reason }));
    if (failure.kind === "analysis_timeout")
        return new analysisErrorCore_js_1.AnalysisTimeoutError(operation, (_a = failure.timeoutMs) !== null && _a !== void 0 ? _a : startupTimeoutMs, context);
    if (failure.kind === "remote" &&
        failure.remoteCode === "regex_stack_exhausted")
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", failure.message, null, __assign(__assign({}, context), { remediationAction: "Retry this search in literal mode or simplify the regex. The active analysis session and annotations remain available." }));
    if (failure.kind === "remote" &&
        ["invalid_request", "not_found", "ambiguous"].includes((_b = failure.remoteCode) !== null && _b !== void 0 ? _b : ""))
        return new analysisErrorCore_js_1.AnalysisInputError(operation, context, [
            { path: [], reason: "invalid_value", message: failure.message },
        ]);
    if (failure.kind === "remote" && failure.remoteCode === "method_unavailable")
        return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("ghidra", operation, failure.message, context);
    var memoryFailure = projectObservedJvmMemoryFailure(operation, failure, context);
    if (memoryFailure !== undefined)
        return memoryFailure;
    if (failure.kind === "timeout") {
        var timeoutMs = (_c = failure.timeoutMs) !== null && _c !== void 0 ? _c : startupTimeoutMs;
        return new analysisErrorCore_js_1.AnalysisTimeoutError(operation, timeoutMs, failure.message === GhidraSessionError_js_1.GHIDRA_STARTUP_DEADLINE_ELAPSED
            ? __assign(__assign({}, context), ghidraStartupTimeoutGuidance(timeoutMs)) : context);
    }
    var exited = exitedProviderMessage(operation, failure, health);
    if (exited !== undefined)
        return new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, __assign(__assign({}, context), { userMessage: exited }));
    return new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, context);
};
/** Project only OOME evidence captured during the operation that failed. */
var projectObservedJvmMemoryFailure = function (operation, failure, context) {
    if (failure.kind !== "start" &&
        failure.kind !== "process" &&
        failure.kind !== "protocol" &&
        failure.kind !== "timeout")
        return undefined;
    var scoped = failure.diagnostics.failure_output;
    if (scoped === null ||
        typeof scoped !== "object" ||
        Array.isArray(scoped) ||
        typeof scoped.stdout !== "object" ||
        scoped.stdout === null ||
        typeof scoped.stderr !== "object" ||
        scoped.stderr === null)
        return undefined;
    var streamText = function (value) {
        return typeof value === "object" &&
            value !== null &&
            !Array.isArray(value) &&
            typeof value.text === "string"
            ? value.text
            : "";
    };
    var output = "".concat(streamText(scoped.stdout), "\n").concat(streamText(scoped.stderr));
    if (!/java\.lang\.OutOfMemoryError(?:\s*:|\b)/u.test(output))
        return undefined;
    var threadCapacity = /unable to create native thread/iu.test(output);
    var heapExhaustion = /Java heap space|GC overhead limit exceeded/iu.test(output);
    var detail = [
        "Java heap space",
        "GC overhead limit exceeded",
        "Metaspace",
        "Requested array size exceeds VM limit",
        "unable to create native thread",
    ].find(function (candidate) { return output.includes(candidate); });
    if (threadCapacity)
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "capacity", "Ghidra's process output reports an OutOfMemoryError while creating a native thread. This is observed capacity evidence; it does not establish a process limit or the precise cause.", null, __assign(__assign({}, context), { remediationAction: "Reduce concurrent analysis processes or review the host's available thread and process capacity, then retry." }));
    var configuredHeap = failure.diagnostics.configured_jvm_max_heap;
    var reportedLimits = heapExhaustion
        ? {
            configured_jvm_max_heap: typeof configuredHeap === "string" ? configuredHeap : null,
        }
        : null;
    return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "Ghidra's operation-scoped process output reports java.lang.OutOfMemoryError".concat(detail === undefined ? "" : ": ".concat(detail), ". This is reported evidence and does not prove the exact allocation failure."), reportedLimits, __assign(__assign({}, context), (heapExhaustion
        ? {
            remediationAction: "If the host has available memory, consider increasing GHIDRA_HEADLESS_MAXMEM or disabling expensive analyzers with REA_GHIDRA_DISABLED_ANALYZERS, then retry.",
        }
        : {})));
};
/** Name the settings that change Ghidra's import-and-analysis startup deadline. */
var ghidraStartupTimeoutGuidance = function (timeoutMs) { return ({
    userMessage: "Ghidra did not finish importing and analyzing the target within its ".concat(String(timeoutMs), " ms startup deadline (REA_GHIDRA_STARTUP_TIMEOUT_MS)."),
    remediationAction: "Large binaries can need longer: set REA_GHIDRA_STARTUP_TIMEOUT_MS above ".concat(String(timeoutMs), " in the environment that starts REA, or skip expensive analyzers with REA_GHIDRA_DISABLED_ANALYZERS, then open the target again. An MCP client's own tool-call timeout is separate and may also need raising."),
}); };
/** A provider already observed as running can be restarted by reopening. */
var exitedProviderMessage = function (operation, failure, health) {
    if (failure.kind !== "process" && failure.kind !== "protocol")
        return undefined;
    if (health === undefined ||
        (0, providerOperationHealth_js_1.providerRetryAction)(health.state) !== "restart_provider")
        return undefined;
    var observed = health.state === "exited"
        ? "exited".concat(health.exitCode === null ? "" : " with code ".concat(String(health.exitCode)))
        : "became unreachable";
    return "The Ghidra provider for this session ".concat(observed, " before ").concat(operation, " could complete. Call open_binary for the same target to start a new Ghidra session, then retry; session-only annotations from the previous provider are not retained.");
};
