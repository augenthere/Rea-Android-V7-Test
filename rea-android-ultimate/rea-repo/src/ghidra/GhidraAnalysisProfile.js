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
exports.sameGhidraDisabledAnalyzers = exports.ghidraProfileDisabledAnalyzers = exports.sameGhidraLanguageOverride = exports.ghidraProfileLanguageOverride = exports.resolveGhidraAnalysisProfile = exports.ghidraPinnedLanguage = void 0;
var analysisProfile_js_1 = require("../domain/analysisProfile.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var GhidraMipsProfile_js_1 = require("./GhidraMipsProfile.js");
var GhidraRiscvProfile_js_1 = require("./GhidraRiscvProfile.js");
var GhidraPowerPcProfile_js_1 = require("./GhidraPowerPcProfile.js");
var GhidraRawBinaryLanguage_js_1 = require("./GhidraRawBinaryLanguage.js");
var GhidraPspProfile_js_1 = require("./GhidraPspProfile.js");
var GhidraPspExtension_js_1 = require("./GhidraPspExtension.js");
var nativeAotPe_js_1 = require("../domain/native/nativeAotPe.js");
var callRelationshipCoverage = "function-body-call-coverage-v5";
var functionBoundaryObservations = "ghidra-function-boundary-limitations-v4";
var instructionReferenceCoverage = "exact-address-incoming-without-synthetic-entry-v2";
/**
 * The processor language REA pins for this target, or undefined when Ghidra may
 * select from the header. The committed profile and the session readback both
 * compare against this single owner rather than re-deriving a lane.
 */
var ghidraPinnedLanguage = function (target) {
    var _a, _b;
    return (_b = (_a = (0, GhidraMipsProfile_js_1.ghidraMipsLanguageOverride)(target)) !== null && _a !== void 0 ? _a : (0, GhidraRiscvProfile_js_1.ghidraRiscvLanguageOverride)(target)) !== null && _b !== void 0 ? _b : (0, GhidraPowerPcProfile_js_1.ghidraPowerPcLanguage)(target);
};
exports.ghidraPinnedLanguage = ghidraPinnedLanguage;
/** Resolve version-bound, deterministic semantics before Ghidra imports a target. */
var resolveGhidraAnalysisProfile = function (target, identity, installation, resources, signal, languageOverride, disabledAnalyzers) { return __awaiter(void 0, void 0, void 0, function () {
    var mipsReason, pspExtension, _a, provider, analyzerParameters, language, dosMz, dosCom, dos, pinnedLanguage, callerMaySelectLegacyMipsLanguage, selectedLanguage;
    var _b, _c, _d, _e, _f, _g, _h;
    return __generator(this, function (_j) {
        switch (_j.label) {
            case 0:
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    return [2 /*return*/, Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", { cause: signal.reason })))];
                if (target.kind !== "executable")
                    return [2 /*return*/, Promise.resolve((0, result_js_1.ok)({ profile: null }))];
                if (installation.status === "unavailable")
                    return [2 /*return*/, Promise.resolve((0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(identity.id, "resolve_analysis_profile")))];
                mipsReason = (0, GhidraPspProfile_js_1.ghidraProcessorUnsupportedReason)(target);
                if (mipsReason !== null)
                    return [2 /*return*/, Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("resolve_analysis_profile", target.path, mipsReason)))];
                // A caller-selected generic processor cannot override this verified PSP loader.
                if ((0, GhidraPspProfile_js_1.isGhidraPspTarget)(target) && languageOverride !== undefined)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("resolve_analysis_profile", target.path, "The bounded PSP Allegrex profile does not accept REA_GHIDRA_LANGUAGE_ID overrides."))];
                if (!(0, GhidraPspProfile_js_1.isGhidraPspTarget)(target)) return [3 /*break*/, 2];
                return [4 /*yield*/, (0, GhidraPspExtension_js_1.resolveGhidraPspExtension)(installation, resources, signal)];
            case 1:
                _a = _j.sent();
                return [3 /*break*/, 3];
            case 2:
                _a = null;
                _j.label = 3;
            case 3:
                pspExtension = _a;
                if (pspExtension !== null && !pspExtension.ok)
                    return [2 /*return*/, pspExtension];
                provider = __assign(__assign({}, identity), { version: installation.providerVersion });
                analyzerParameters = disabledAnalyzers === undefined || disabledAnalyzers.length === 0
                    ? { analyzer_preset: "ghidra-default" }
                    : {
                        analyzer_preset: "ghidra-default+disabled:".concat(disabledAnalyzers.join(",")),
                        analysis_options: { disabled_analyzers: __spreadArray([], disabledAnalyzers, true) },
                    };
                if (target.format === "raw-binary") {
                    if (languageOverride !== undefined)
                        return [2 /*return*/, Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("resolve_analysis_profile", target.path, "REA_GHIDRA_LANGUAGE_ID cannot override the admitted raw-binary import.")))];
                    language = (0, GhidraRawBinaryLanguage_js_1.ghidraRawBinaryLanguage)(target.architecture);
                    return [2 /*return*/, Promise.resolve((0, result_js_1.ok)({
                            profile: (0, analysisProfile_js_1.createAnalysisProfile)(provider, __assign({ target_kind: target.kind, target_format: target.format, architecture: target.architecture, available_architectures: __spreadArray([], target.availableArchitectures, true).sort(), import_mode: "ephemeral-source-immutable", annotation_policy: "atomic-function-entry-metadata-v1", load_image_observations: "source-mappings-entry-context-v2", function_body_evidence: "complete-inclusive-ranges-v1", function_references: "complete-body-and-entry-reference-manager-v2", call_relationship_coverage: callRelationshipCoverage, function_dossier_coverage: "observed-facets-and-call-relationships-v1", string_inventory_evidence: "defined-data-coverage-v1", location_resolution: "explicit-address-exact-entry-symbol-first-v3", procedure_file_offset_resolution: "address-first-unique-target-source-mapping-v2", instruction_flow_evidence: "decoded-return-pcode-v1", instruction_references: instructionReferenceCoverage, function_boundary_observations: functionBoundaryObservations, no_return_repair: installation.platform === "win32"
                                    ? "disabled-windows-p0"
                                    : "returning-imports-decoded-return-v2", process_launch: installation.platform === "win32"
                                    ? "official-headless-script-v1"
                                    : "inspected-jvm-launch-support-v1", load_image_evidence: "independent-raw-mapping-context-v4", jump_table_evidence: "typed-case-default-blocks-v1", decompiler_jump_loads: true, loader: "BinaryLoader", language_id: language.languageId, compiler_spec_id: language.compilerSpecId, language_selection: "caller-supplied-v1", entry_point: target.entryPoint, entry_seed: "external-entry-and-function-before-analysis-v1" }, analyzerParameters)),
                        }))];
                }
                dosMz = target.format === "dos-mz";
                dosCom = target.format === "dos-com";
                dos = dosMz || dosCom;
                pinnedLanguage = (0, exports.ghidraPinnedLanguage)(target);
                callerMaySelectLegacyMipsLanguage = target.architecture === "mips" && (0, GhidraMipsProfile_js_1.isLegacyMipsAdmission)(target);
                if (pinnedLanguage !== undefined &&
                    target.architecture !== "powerpc" &&
                    !callerMaySelectLegacyMipsLanguage &&
                    languageOverride !== undefined &&
                    (languageOverride.languageId !== pinnedLanguage.languageId ||
                        (languageOverride.compilerSpecId !== undefined &&
                            languageOverride.compilerSpecId !== pinnedLanguage.compilerSpecId)))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("resolve_analysis_profile", target.path, "The caller-selected processor or compiler specification is outside the verified ".concat(target.architecture === "riscv"
                            ? "generic little-endian RISC-V"
                            : "endian-matched MIPS32", " profile. The requested override has not been changed.")))];
                selectedLanguage = languageOverride !== null && languageOverride !== void 0 ? languageOverride : pinnedLanguage;
                // DOS imports already force an admitted loader, language, and context.
                if (dos && languageOverride !== undefined)
                    return [2 /*return*/, Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("resolve_analysis_profile", target.path, "REA_GHIDRA_LANGUAGE_ID cannot override the admitted DOS real-mode import.")))];
                return [2 /*return*/, Promise.resolve((0, result_js_1.ok)({
                        profile: (0, analysisProfile_js_1.createAnalysisProfile)(provider, __assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({ target_kind: target.kind, target_format: target.format }, (target.format === "pe"
                            ? {
                                executable_role: (_b = target.executableRole) !== null && _b !== void 0 ? _b : null,
                                managed: (_c = target.managed) !== null && _c !== void 0 ? _c : null,
                                native_aot_metadata: {
                                    contract_revision: nativeAotPe_js_1.NATIVE_AOT_PROFILE_CONTRACT_REVISION,
                                    source_bytes: nativeAotPe_js_1.NATIVE_AOT_MAX_SOURCE_BYTES,
                                    work_units: nativeAotPe_js_1.NATIVE_AOT_MAX_WORK_UNITS,
                                    working_memory_bytes: nativeAotPe_js_1.NATIVE_AOT_MAX_WORKING_MEMORY_BYTES,
                                    report_bytes: nativeAotPe_js_1.NATIVE_AOT_MAX_REPORT_BYTES,
                                },
                            }
                            : {})), { architecture: (_d = target.architecture) !== null && _d !== void 0 ? _d : null, available_architectures: __spreadArray([], ((_e = target.availableArchitectures) !== null && _e !== void 0 ? _e : []), true).sort(), import_mode: "ephemeral-source-immutable" }), (target.format === "pe"
                            ? { pdb_observations: "program-info-v5" }
                            : {})), (installation.platform === "win32" &&
                            target.format === "pe" &&
                            (target.architecture === "arm" || target.architecture === "arm64")
                            ? {
                                windows_arm_pe_import: selectedLanguage === undefined
                                    ? "loader-selected-language-v1"
                                    : "explicit-language-v1",
                                windows_arm_pe_machine: (_f = target.peMachine) !== null && _f !== void 0 ? _f : null,
                            }
                            : {})), { annotation_policy: "atomic-function-entry-metadata-v1", load_image_observations: "source-mappings-entry-context-v2", function_body_evidence: "complete-inclusive-ranges-v1", function_references: "complete-body-and-entry-reference-manager-v2", call_relationship_coverage: callRelationshipCoverage, function_dossier_coverage: "observed-facets-and-call-relationships-v1", string_inventory_evidence: "defined-data-coverage-v1", location_resolution: "explicit-address-exact-entry-symbol-first-v3", procedure_file_offset_resolution: "address-first-unique-target-source-mapping-v2", instruction_flow_evidence: "decoded-return-pcode-v1", instruction_references: instructionReferenceCoverage, function_boundary_observations: functionBoundaryObservations, no_return_repair: installation.platform === "win32"
                                ? "disabled-windows-p0"
                                : "returning-imports-decoded-return-v2", process_launch: installation.platform === "win32"
                                ? "official-headless-script-v1"
                                : "inspected-jvm-launch-support-v1" }), (dos
                            ? {
                                load_image_evidence: dosCom
                                    ? "independent-com-mapping-context-v1"
                                    : "independent-mz-mapping-relocations-v1",
                            }
                            : {})), { jump_table_evidence: "typed-case-default-blocks-v1", decompiler_jump_loads: true, loader: dosMz
                                ? "MzLoader"
                                : dosCom
                                    ? "BinaryLoader"
                                    : "auto-from-header", language_id: dos
                                ? "x86:LE:16:Real Mode"
                                : ((_g = selectedLanguage === null || selectedLanguage === void 0 ? void 0 : selectedLanguage.languageId) !== null && _g !== void 0 ? _g : "auto-from-header"), compiler_spec_id: dos
                                ? "default"
                                : selectedLanguage === undefined
                                    ? "auto-default"
                                    : ((_h = selectedLanguage.compilerSpecId) !== null && _h !== void 0 ? _h : "language-default") }), (languageOverride === undefined
                            ? pinnedLanguage === undefined
                                ? {}
                                : { language_selection: "provider-pinned-v1" }
                            : { language_selection: "configured-v1" })), (dos
                            ? {
                                load_segment: "0x1000",
                                address_coordinates: "linear-byte-offset",
                            }
                            : {})), (dosCom
                            ? {
                                entry_offset: "0x100",
                                register_context: {
                                    CS: "0x1000",
                                    DS: "0x1000",
                                    ES: "0x1000",
                                    SS: "0x1000",
                                },
                                entry_seed: "external-entry-and-function-before-analysis-v1",
                            }
                            : {})), analyzerParameters), (0, GhidraMipsProfile_js_1.ghidraMipsProfileParameters)(target, languageOverride)), (0, GhidraRiscvProfile_js_1.ghidraRiscvProfileParameters)(target)), (0, GhidraPowerPcProfile_js_1.ghidraPowerPcProfileParameters)(target)), ((pspExtension === null || pspExtension === void 0 ? void 0 : pspExtension.ok) === true
                            ? {
                                mips_support_lane: "psp-elf32-exec-eabi32-allegrex-v2",
                                loader: "PspElfLoader",
                                language_id: "Allegrex:LE:32:default",
                                compiler_spec_id: "default",
                                psp_extension: __assign({}, pspExtension.value),
                            }
                            : {}))),
                    }))];
        }
    });
}); };
exports.resolveGhidraAnalysisProfile = resolveGhidraAnalysisProfile;
/** Read the import-language commitment back from a resolved profile. */
var ghidraProfileLanguageOverride = function (parameters) {
    if (parameters.language_selection !== "configured-v1" &&
        parameters.language_selection !== "provider-pinned-v1")
        return undefined;
    var languageId = parameters.language_id;
    var compilerSpecId = parameters.compiler_spec_id;
    if (typeof languageId !== "string" || typeof compilerSpecId !== "string")
        return undefined;
    return compilerSpecId === "language-default"
        ? { languageId: languageId }
        : { languageId: languageId, compilerSpecId: compilerSpecId };
};
exports.ghidraProfileLanguageOverride = ghidraProfileLanguageOverride;
/** Whether a committed profile and the active configuration select the same language. */
var sameGhidraLanguageOverride = function (left, right) {
    return (left === null || left === void 0 ? void 0 : left.languageId) === (right === null || right === void 0 ? void 0 : right.languageId) &&
        (left === null || left === void 0 ? void 0 : left.compilerSpecId) === (right === null || right === void 0 ? void 0 : right.compilerSpecId);
};
exports.sameGhidraLanguageOverride = sameGhidraLanguageOverride;
/** Read the analyzer-option commitment back from a resolved profile. */
var ghidraProfileDisabledAnalyzers = function (parameters) {
    var options = parameters.analysis_options;
    if (typeof options !== "object" || options === null)
        return undefined;
    var disabled = options.disabled_analyzers;
    if (!Array.isArray(disabled))
        return undefined;
    return disabled.every(function (name) { return typeof name === "string"; })
        ? disabled
        : undefined;
};
exports.ghidraProfileDisabledAnalyzers = ghidraProfileDisabledAnalyzers;
/** Whether a committed profile and the active configuration disable the same analyzers. */
var sameGhidraDisabledAnalyzers = function (left, right) {
    return left === undefined || right === undefined
        ? left === right
        : left.length === right.length &&
            left.every(function (name, index) { return name === right[index]; });
};
exports.sameGhidraDisabledAnalyzers = sameGhidraDisabledAnalyzers;
