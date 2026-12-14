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
var _KunaSessionClient_instances, _KunaSessionClient_target, _KunaSessionClient_profile, _KunaSessionClient_cache, _KunaSessionClient_environment, _KunaSessionClient_runSlots, _KunaSessionClient_fileCloseResources, _KunaSessionClient_singleFunctionRuns, _KunaSessionClient_singleFunctionTexts, _KunaSessionClient_singleFunctionTextBytes, _KunaSessionClient_session, _KunaSessionClient_active, _KunaSessionClient_commands, _KunaSessionClient_queryWork, _KunaSessionClient_references, _KunaSessionClient_strings, _KunaSessionClient_installation, _KunaSessionClient_inventory, _KunaSessionClient_project, _KunaSessionClient_starting, _KunaSessionClient_exportInventory, _KunaSessionClient_reader, _KunaSessionClient_inventoryIndex, _KunaSessionClient_status, _KunaSessionClient_key, _KunaSessionClient_exportFailure, _KunaSessionClient_releasePin, _KunaSessionClient_closing, _KunaSessionClient_closed, _KunaSessionClient_own, _KunaSessionClient_execute, _KunaSessionClient_execution, _KunaSessionClient_exportState, _KunaSessionClient_answer, _KunaSessionClient_stringAnswer, _KunaSessionClient_procedureList, _KunaSessionClient_referenceAnswer, _KunaSessionClient_referenceAddress, _KunaSessionClient_resolve, _KunaSessionClient_addressName, _KunaSessionClient_pseudocode, _KunaSessionClient_joinSingleFunction, _KunaSessionClient_keepSingleFunctionText, _KunaSessionClient_dropSingleFunctionTexts, _KunaSessionClient_singleFunction, _KunaSessionClient_admitSingleFunction, _KunaSessionClient_assemblyText, _KunaSessionClient_dossier, _KunaSessionClient_index, _KunaSessionClient_ensureInstallation, _KunaSessionClient_startProject, _KunaSessionClient_lookupOrBuild, _KunaSessionClient_withProject, _KunaSessionClient_invalidateProject, _KunaSessionClient_adopt, _KunaSessionClient_readerFor, _KunaSessionClient_settledExportFailure, _KunaSessionClient_awaitProject, _KunaSessionClient_ensureInventory, _KunaSessionClient_listInventory;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaSessionClient = void 0;
var zod_1 = require("zod");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisSearch_js_1 = require("../domain/analysisSearch.js");
var functionCallCoverage_js_1 = require("../domain/functionCallCoverage.js");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var AbortablePromise_js_1 = require("../process/AbortablePromise.js");
var KunaCommand_js_1 = require("./KunaCommand.js");
var KunaInstallation_js_1 = require("./KunaInstallation.js");
var KunaProjectCache_js_1 = require("./KunaProjectCache.js");
var KunaProjectFiles_js_1 = require("./KunaProjectFiles.js");
var KunaProviderCapabilities_js_1 = require("./KunaProviderCapabilities.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
var KunaTargetCommands_js_1 = require("./KunaTargetCommands.js");
var KunaReferenceQueries_js_1 = require("./KunaReferenceQueries.js");
var KunaQueryWork_js_1 = require("./KunaQueryWork.js");
var KunaStringQueries_js_1 = require("./KunaStringQueries.js");
var KunaAddress_js_1 = require("./KunaAddress.js");
var KunaLimits_js_1 = require("./KunaLimits.js");
var KunaProjectReader_js_1 = require("./KunaProjectReader.js");
var KunaUnavailable_js_1 = require("./KunaUnavailable.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
/** How often a request waiting on the project export reports that it still waits. */
var WAIT_PROGRESS_INTERVAL_MS = 10000;
/** A queued single-function request found the export finished first. */
var EXPORT_READY = Symbol("kuna-export-ready");
/**
 * Completed single-function texts a session keeps while it has no export
 * reader. Each repeat would otherwise analyze the whole image again; after a
 * failed export that holds for the rest of the session.
 */
var SINGLE_FUNCTION_TEXT_CACHE_BYTES = 16 * 1024 * 1024;
/** Charged per kept text beside its UTF-8 bytes. */
var SINGLE_FUNCTION_TEXT_ENTRY_BYTES = 256;
/**
 * Wait for work this session owns, stopping only this caller's wait when its
 * signal aborts; the work itself continues for other callers.
 */
var waitFor = function (work, signal, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)(work, signal)];
            case 1:
                result = _a.sent();
                return [2 /*return*/, result === AbortablePromise_js_1.ABORTED
                        ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))
                        : result];
        }
    });
}); };
/** A file the adopted export named is gone, e.g. evicted by another REA process. */
var isMissing = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        (cause.code === "ENOENT" || cause.code === "ENOTDIR");
};
/** Read through a call so a check before an await does not narrow later ones. */
var cancelled = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
var message = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
var failure = function (operation, cause) {
    return cause instanceof analysisErrorBase_js_1.AnalysisError
        ? cause
        : new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, operation, {
            cause: cause,
            userMessage: "Kuna ".concat(operation, " failed: ").concat(message(cause)),
        });
};
/**
 * How a request that needs the export reports the export's failure. A session
 * never rebuilds a failed export, so repeating the request cannot succeed; the
 * error says what to change before reopening the target. Kuna settings are read
 * when REA starts, so changing one also needs a restart. Cancellation and
 * unproven cleanup keep their own errors, which callers must still observe.
 */
var exportUnavailable = function (operation, failure) {
    var _a;
    if (failure instanceof analysisErrorCore_js_1.AnalysisCancelledError || failure.cleanupIncomplete)
        return failure;
    var reason = (_a = failure.userMessage) !== null && _a !== void 0 ? _a : failure.message;
    var exported = (0, analysisErrorProjection_js_1.projectAnalysisError)(failure);
    var restart = "REA reads Kuna settings when it starts, so restart REA, then reopen the target.";
    var next = failure instanceof analysisErrorCore_js_1.AnalysisTimeoutError
        ? "To retry, set REA_KUNA_PROJECT_TIMEOUT_MS above ".concat(String(failure.timeoutMs), " ms or raise REA_KUNA_JOBS in the environment that starts REA. ").concat(restart)
        : failure instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError &&
            failure.remediationAction !== undefined
            ? // A fixed buffer (`memory`) is no setting, so a restart cannot help.
                "".concat(failure.remediationAction.replace(/\.?$/u, ".")).concat(failure.resource === "memory" ? "" : " ".concat(restart))
            : "To retry, resolve the reported failure, then reopen the target.";
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(KunaRelease_js_1.KUNA_PROVIDER_ID, operation, reason, {
        cause: failure,
        // Callers see only the top-level projection, so the export failure's
        // own projected code and details (its limits, target path, captured
        // output and diagnostics) travel whole rather than field by field.
        diagnostics: __assign({ export_error: failure._tag, export_code: exported.code }, (exported.details === undefined
            ? {}
            : { export_details: exported.details })),
        userMessage: "Kuna's project export failed, so ".concat(operation, " is unavailable in this session: ").concat(reason.replace(/\.?$/u, "."), " ").concat(next),
    });
};
/** Kuna names a procedure by its inventory entry or by an exact entry address. */
var procedureSelectorSchema = zod_1.z.string().min(1);
/**
 * One Kuna analysis session for one target.
 *
 * Reads come from the verified project export in REA's cache. Until that
 * export exists, listings use the inventory the export takes first and
 * pseudocode a single-function `kuna decompile`, while the export builds in
 * the background; assembly waits for it. Kuna always runs on a private copy
 * whose digest matches the selected target.
 */
var KunaSessionClient = /** @class */ (function () {
    function KunaSessionClient(target, profile, dependencies) {
        var _this = this;
        _KunaSessionClient_instances.add(this);
        _KunaSessionClient_target.set(this, void 0);
        _KunaSessionClient_profile.set(this, void 0);
        _KunaSessionClient_cache.set(this, void 0);
        _KunaSessionClient_environment.set(this, void 0);
        _KunaSessionClient_runSlots.set(this, void 0);
        _KunaSessionClient_fileCloseResources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        /** Single-function runs in flight, by entry address. */
        _KunaSessionClient_singleFunctionRuns.set(this, new Map());
        /** Completed single-function texts by address, least recently used first. */
        _KunaSessionClient_singleFunctionTexts.set(this, new Map());
        _KunaSessionClient_singleFunctionTextBytes.set(this, 0);
        /** Owns background work: aborting it cancels this session's export interest. */
        _KunaSessionClient_session.set(this, new AbortController());
        /** Requests and shared readers retain their resources until their work settles. */
        _KunaSessionClient_active.set(this, new Set());
        _KunaSessionClient_commands.set(this, void 0);
        _KunaSessionClient_queryWork.set(this, void 0);
        _KunaSessionClient_references.set(this, void 0);
        _KunaSessionClient_strings.set(this, void 0);
        _KunaSessionClient_installation.set(this, void 0);
        _KunaSessionClient_inventory.set(this, void 0);
        _KunaSessionClient_project.set(this, void 0);
        /** The cache lookup that decides #project, shared by concurrent first requests. */
        _KunaSessionClient_starting.set(this, void 0);
        /** The building export's inventory; undefined when it settles without one. */
        _KunaSessionClient_exportInventory.set(this, void 0);
        _KunaSessionClient_reader.set(this, void 0);
        _KunaSessionClient_inventoryIndex.set(this, void 0);
        _KunaSessionClient_status.set(this, void 0);
        _KunaSessionClient_key.set(this, void 0);
        _KunaSessionClient_exportFailure.set(this, void 0);
        _KunaSessionClient_releasePin.set(this, void 0);
        /** Set once close starts; new requests are refused from then on. */
        _KunaSessionClient_closing.set(this, false);
        /** Set only when close has released every owned resource. */
        _KunaSessionClient_closed.set(this, false);
        __classPrivateFieldSet(this, _KunaSessionClient_target, target, "f");
        __classPrivateFieldSet(this, _KunaSessionClient_profile, profile, "f");
        __classPrivateFieldSet(this, _KunaSessionClient_cache, dependencies.cache, "f");
        __classPrivateFieldSet(this, _KunaSessionClient_runSlots, dependencies.runSlots, "f");
        __classPrivateFieldSet(this, _KunaSessionClient_environment, dependencies.environment, "f");
        __classPrivateFieldSet(this, _KunaSessionClient_commands, new KunaTargetCommands_js_1.KunaTargetCommands(target, __assign({ signal: __classPrivateFieldGet(this, _KunaSessionClient_session, "f").signal }, (dependencies.launcher === undefined
            ? {}
            : { launcher: dependencies.launcher }))), "f");
        __classPrivateFieldSet(this, _KunaSessionClient_queryWork, new KunaQueryWork_js_1.KunaQueryWork(__classPrivateFieldGet(this, _KunaSessionClient_commands, "f"), {
            signal: __classPrivateFieldGet(this, _KunaSessionClient_session, "f").signal,
            own: function (work) { return __classPrivateFieldGet(_this, _KunaSessionClient_instances, "m", _KunaSessionClient_own).call(_this, work); },
            runSlots: dependencies.runSlots,
        }), "f");
        __classPrivateFieldSet(this, _KunaSessionClient_references, new KunaReferenceQueries_js_1.KunaReferenceQueries(__classPrivateFieldGet(this, _KunaSessionClient_queryWork, "f")), "f");
        __classPrivateFieldSet(this, _KunaSessionClient_strings, new KunaStringQueries_js_1.KunaStringQueries(__classPrivateFieldGet(this, _KunaSessionClient_queryWork, "f")), "f");
    }
    KunaSessionClient.prototype.execute = function (operation_1, parameters_1) {
        return __awaiter(this, arguments, void 0, function (operation, parameters, options) {
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                if (__classPrivateFieldGet(this, _KunaSessionClient_closing, "f"))
                    return [2 /*return*/, (0, result_js_1.err)((0, KunaUnavailable_js_1.kunaUnavailable)(operation, "This Kuna session is closed."))];
                return [2 /*return*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_own).call(this, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_execute).call(this, operation, parameters, __assign(__assign({}, options), { signal: options.signal === undefined
                            ? __classPrivateFieldGet(this, _KunaSessionClient_session, "f").signal
                            : AbortSignal.any([__classPrivateFieldGet(this, _KunaSessionClient_session, "f").signal, options.signal]) })))];
            });
        });
    };
    /**
     * Release everything this session owns. A failed close keeps reporting its
     * failure, and each later call retries the cleanup that remains.
     */
    KunaSessionClient.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var failures, settled, commands, cause_1, observation;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _KunaSessionClient_closed, "f"))
                            return [2 /*return*/, (0, result_js_1.ok)(null)];
                        if (!__classPrivateFieldGet(this, _KunaSessionClient_closing, "f")) {
                            __classPrivateFieldSet(this, _KunaSessionClient_closing, true, "f");
                            __classPrivateFieldGet(this, _KunaSessionClient_session, "f").abort();
                        }
                        _b.label = 1;
                    case 1:
                        if (!(__classPrivateFieldGet(this, _KunaSessionClient_active, "f").size > 0)) return [3 /*break*/, 3];
                        return [4 /*yield*/, Promise.allSettled(__classPrivateFieldGet(this, _KunaSessionClient_active, "f"))];
                    case 2:
                        _b.sent();
                        return [3 /*break*/, 1];
                    case 3:
                        __classPrivateFieldGet(this, _KunaSessionClient_references, "f").clear();
                        __classPrivateFieldGet(this, _KunaSessionClient_strings, "f").clear();
                        __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_dropSingleFunctionTexts).call(this);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_project, "f")];
                    case 4:
                        _b.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_inventory, "f")];
                    case 5:
                        _b.sent();
                        failures = [];
                        if (!(__classPrivateFieldGet(this, _KunaSessionClient_key, "f") !== undefined)) return [3 /*break*/, 7];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_cache, "f").settled(__classPrivateFieldGet(this, _KunaSessionClient_key, "f"))];
                    case 6:
                        settled = _b.sent();
                        if (!settled.ok)
                            failures.push(settled.error);
                        _b.label = 7;
                    case 7: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_commands, "f").close()];
                    case 8:
                        commands = _b.sent();
                        if (!commands.ok)
                            failures.push(commands.error);
                        _b.label = 9;
                    case 9:
                        _b.trys.push([9, 11, , 12]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_fileCloseResources, "f").close()];
                    case 10:
                        _b.sent();
                        return [3 /*break*/, 12];
                    case 11:
                        cause_1 = _b.sent();
                        observation = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_1, "Kuna provider file descriptor");
                        failures.push(new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, observation.resources, { reason: observation.reason }, { cause: cause_1, operation: "close_binary" }));
                        return [3 /*break*/, 12];
                    case 12:
                        if (failures.length > 0)
                            return [2 /*return*/, (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, failures.flatMap(function (failed) { return failed.cleanupResources; }), {
                                    reason: failures
                                        .map(function (failed) { var _a, _b; return String((_b = (_a = failed.diagnostics) === null || _a === void 0 ? void 0 : _a["reason"]) !== null && _b !== void 0 ? _b : failed.message); })
                                        .join("; "),
                                }, {
                                    cause: new AggregateError(failures, "Kuna session cleanup remains incomplete"),
                                    operation: "close_binary",
                                }))];
                        (_a = __classPrivateFieldGet(this, _KunaSessionClient_releasePin, "f")) === null || _a === void 0 ? void 0 : _a.call(this);
                        __classPrivateFieldSet(this, _KunaSessionClient_releasePin, undefined, "f");
                        __classPrivateFieldSet(this, _KunaSessionClient_closed, true, "f");
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                }
            });
        });
    };
    return KunaSessionClient;
}());
exports.KunaSessionClient = KunaSessionClient;
_KunaSessionClient_target = new WeakMap(), _KunaSessionClient_profile = new WeakMap(), _KunaSessionClient_cache = new WeakMap(), _KunaSessionClient_environment = new WeakMap(), _KunaSessionClient_runSlots = new WeakMap(), _KunaSessionClient_fileCloseResources = new WeakMap(), _KunaSessionClient_singleFunctionRuns = new WeakMap(), _KunaSessionClient_singleFunctionTexts = new WeakMap(), _KunaSessionClient_singleFunctionTextBytes = new WeakMap(), _KunaSessionClient_session = new WeakMap(), _KunaSessionClient_active = new WeakMap(), _KunaSessionClient_commands = new WeakMap(), _KunaSessionClient_queryWork = new WeakMap(), _KunaSessionClient_references = new WeakMap(), _KunaSessionClient_strings = new WeakMap(), _KunaSessionClient_installation = new WeakMap(), _KunaSessionClient_inventory = new WeakMap(), _KunaSessionClient_project = new WeakMap(), _KunaSessionClient_starting = new WeakMap(), _KunaSessionClient_exportInventory = new WeakMap(), _KunaSessionClient_reader = new WeakMap(), _KunaSessionClient_inventoryIndex = new WeakMap(), _KunaSessionClient_status = new WeakMap(), _KunaSessionClient_key = new WeakMap(), _KunaSessionClient_exportFailure = new WeakMap(), _KunaSessionClient_releasePin = new WeakMap(), _KunaSessionClient_closing = new WeakMap(), _KunaSessionClient_closed = new WeakMap(), _KunaSessionClient_instances = new WeakSet(), _KunaSessionClient_own = function _KunaSessionClient_own(work) {
    var _this = this;
    __classPrivateFieldGet(this, _KunaSessionClient_active, "f").add(work);
    var release = function () { return __classPrivateFieldGet(_this, _KunaSessionClient_active, "f").delete(work); };
    void work.then(release, release);
    return work;
}, _KunaSessionClient_execute = function _KunaSessionClient_execute(operation, parameters, options) {
    return __awaiter(this, void 0, void 0, function () {
        var document, installation, answer, cause_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (cancelled(options.signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    if (operation !== "health" && !(0, KunaProviderCapabilities_js_1.isKunaOperation)(operation))
                        return [2 /*return*/, (0, result_js_1.err)((0, KunaUnavailable_js_1.kunaUnavailable)(operation, "Kuna answers procedure and string queries, pseudocode, assembly and references; this operation needs another provider."))];
                    document = parameters.document;
                    if (document !== undefined && document !== __classPrivateFieldGet(this, _KunaSessionClient_target, "f").path)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, {
                                userMessage: "A Kuna session analyzes one program; omit document or pass the selected target path.",
                            }, [
                                {
                                    path: ["document"],
                                    reason: "invalid_value",
                                    expected: __classPrivateFieldGet(this, _KunaSessionClient_target, "f").path,
                                },
                            ]))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_ensureInstallation).call(this)];
                case 1:
                    installation = _a.sent();
                    if (!installation.ok)
                        return [2 /*return*/, installation];
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 6, , 7]);
                    if (operation === "health")
                        return [2 /*return*/, (0, result_js_1.ok)(__classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_execution).call(this, [], installation.value, {
                                result: {
                                    ready: true,
                                    kuna: {
                                        version: installation.value.version,
                                        verified: installation.value.verified,
                                        sha256: installation.value.sha256,
                                    },
                                },
                                source: null,
                                locations: [],
                                limitations: [],
                            }))];
                    if (!(operation === "procedure_pseudo_code" ||
                        operation === "procedure_assembly" ||
                        operation === "analyze_function")) return [3 /*break*/, 4];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_startProject).call(this, installation.value)];
                case 3:
                    _a.sent();
                    _a.label = 4;
                case 4: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_answer).call(this, operation, parameters, installation.value, options)];
                case 5:
                    answer = _a.sent();
                    if (!answer.ok)
                        return [2 /*return*/, answer];
                    if (cancelled(options.signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    return [2 /*return*/, (0, result_js_1.ok)(__classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_execution).call(this, (0, KunaProviderCapabilities_js_1.kunaLimitations)(operation), installation.value, answer.value))];
                case 6:
                    cause_2 = _a.sent();
                    if (cancelled(options.signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause_2 }))];
                    return [2 /*return*/, (0, result_js_1.err)(failure(operation, cause_2))];
                case 7: return [2 /*return*/];
            }
        });
    });
}, _KunaSessionClient_execution = function _KunaSessionClient_execution(operationLimitations, installation, answer) {
    var _a;
    var source = answer.source;
    var files = (source === null || source === void 0 ? void 0 : source.kind) !== "project-export"
        ? []
        : ((_a = answer.files) !== null && _a !== void 0 ? _a : []).map(function (file) {
            var _a, _b;
            return ({
                facet: file.facet,
                file: file.path,
                file_sha256: (_b = (_a = Object.values(source.project.manifest.files).find(function (_a) {
                    var path = _a.path;
                    return path === file.path;
                })) === null || _a === void 0 ? void 0 : _a.sha256) !== null && _b !== void 0 ? _b : null,
                byte_offset: file.byteOffset,
                byte_length: file.byteLength,
            });
        });
    // Preserve the direct text source shape; combined answers retain every
    // component once, including its producing file digest and byte range.
    var recordedFiles = files.length === 1 ? files[0] : files.length === 0 ? {} : { files: files };
    return (0, AnalysisProvider_js_1.createAnalysisExecution)(answer.result, {
        id: KunaRelease_js_1.KUNA_PROVIDER_ID,
        name: "Kuna",
        version: installation.version,
    }, __assign(__assign(__assign(__assign(__assign({}, (source === null &&
        answer.referenceSource === undefined &&
        answer.stringSource === undefined
        ? {}
        : {
            rawResult: __assign(__assign(__assign({}, (source === null
                ? {}
                : {
                    source: source.kind === "single-function"
                        ? { kind: "single-function" }
                        : __assign({ kind: "project-export", key: source.project.key, directory: source.project.directory }, recordedFiles),
                    project_export: __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_exportState).call(this),
                })), (answer.referenceSource === undefined
                ? {}
                : { references: answer.referenceSource })), (answer.stringSource === undefined
                ? {}
                : { strings: answer.stringSource })),
        })), { limitations: __spreadArray(__spreadArray([], operationLimitations, true), answer.limitations, true) }), (answer.relationshipCoverage === undefined
        ? {}
        : { relationshipCoverage: answer.relationshipCoverage })), { locations: __spreadArray([
            { kind: "artifact-path", path: __classPrivateFieldGet(this, _KunaSessionClient_target, "f").path }
        ], answer.locations, true) }), (__classPrivateFieldGet(this, _KunaSessionClient_profile, "f") === undefined
        ? {}
        : { analysisProfile: __classPrivateFieldGet(this, _KunaSessionClient_profile, "f") })));
}, _KunaSessionClient_exportState = function _KunaSessionClient_exportState() {
    var _a, _b, _c, _d, _e;
    if (__classPrivateFieldGet(this, _KunaSessionClient_reader, "f") !== undefined)
        return { state: "ready", key: __classPrivateFieldGet(this, _KunaSessionClient_reader, "f").project.key };
    if (__classPrivateFieldGet(this, _KunaSessionClient_project, "f") === undefined)
        return { state: "not-started" };
    if (__classPrivateFieldGet(this, _KunaSessionClient_exportFailure, "f") !== undefined)
        return { state: "failed", reason: __classPrivateFieldGet(this, _KunaSessionClient_exportFailure, "f") };
    return {
        state: "building",
        phase: (_b = (_a = __classPrivateFieldGet(this, _KunaSessionClient_status, "f")) === null || _a === void 0 ? void 0 : _a.phase) !== null && _b !== void 0 ? _b : null,
        inventory_functions: (_e = (_d = (_c = __classPrivateFieldGet(this, _KunaSessionClient_status, "f")) === null || _c === void 0 ? void 0 : _c.inventory) === null || _d === void 0 ? void 0 : _d.length) !== null && _e !== void 0 ? _e : null,
    };
}, _KunaSessionClient_answer = function _KunaSessionClient_answer(operation, parameters, installation, options) {
    return __awaiter(this, void 0, void 0, function () {
        var inventory, entry, selectedAddress, graph, locations, _a, pseudocode, assembly;
        var _this = this;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (operation === "list_documents")
                        return [2 /*return*/, (0, result_js_1.ok)({
                                result: [__classPrivateFieldGet(this, _KunaSessionClient_target, "f").path],
                                source: null,
                                locations: [],
                                limitations: [],
                            })];
                    if (operation === "xrefs" ||
                        operation === "procedure_callers" ||
                        operation === "procedure_callees")
                        return [2 /*return*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_referenceAnswer).call(this, operation, parameters, installation, options)];
                    if (operation === "list_strings" || operation === "search_strings")
                        return [2 /*return*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_stringAnswer).call(this, operation, parameters, installation, options)];
                    if (operation === "list_procedures" || operation === "search_procedures")
                        return [2 /*return*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_procedureList).call(this, operation, parameters, installation, options)];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_ensureInventory).call(this, installation, options)];
                case 1:
                    inventory = _b.sent();
                    if (!inventory.ok)
                        return [2 /*return*/, inventory];
                    if (operation === "address_name")
                        return [2 /*return*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_addressName).call(this, parameters, inventory.value, installation, options)];
                    entry = __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_resolve).call(this, operation, parameters.procedure, inventory.value);
                    if (!!entry.ok) return [3 /*break*/, 3];
                    selectedAddress = operation === "procedure_address"
                        ? (0, KunaAddress_js_1.normalizeKunaAddress)(parameters.procedure)
                        : undefined;
                    if (selectedAddress === undefined)
                        return [2 /*return*/, entry];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_references, "f").functionAt(installation, selectedAddress, operation, options.signal)];
                case 2:
                    graph = _b.sent();
                    if (!graph.ok)
                        return [2 /*return*/, graph];
                    if (graph.value === undefined)
                        return [2 /*return*/, entry];
                    return [2 /*return*/, (0, result_js_1.ok)({
                            result: graph.value.address,
                            source: null,
                            locations: [{ kind: "address", address: selectedAddress }],
                            limitations: [],
                            referenceSource: graph.value.source,
                        })];
                case 3:
                    locations = [
                        { kind: "address", address: entry.value.address },
                    ];
                    _a = operation;
                    switch (_a) {
                        case "procedure_address": return [3 /*break*/, 4];
                        case "procedure_pseudo_code": return [3 /*break*/, 5];
                        case "procedure_assembly": return [3 /*break*/, 7];
                        case "analyze_function": return [3 /*break*/, 9];
                    }
                    return [3 /*break*/, 10];
                case 4: return [2 /*return*/, (0, result_js_1.ok)({
                        result: entry.value.address,
                        source: null,
                        locations: locations,
                        limitations: [],
                    })];
                case 5: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_pseudocode).call(this, operation, entry.value, installation, options)];
                case 6:
                    pseudocode = _b.sent();
                    if (!pseudocode.ok)
                        return [2 /*return*/, pseudocode];
                    return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, pseudocode.value), { locations: locations }))];
                case 7: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_assemblyText).call(this, operation, entry.value, installation, options)];
                case 8:
                    assembly = _b.sent();
                    if (!assembly.ok)
                        return [2 /*return*/, assembly];
                    return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, assembly.value), { locations: locations }))];
                case 9: return [2 /*return*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_withProject).call(this, operation, installation, options, function (reader) {
                        return __classPrivateFieldGet(_this, _KunaSessionClient_instances, "m", _KunaSessionClient_dossier).call(_this, operation, entry.value, reader, installation, options.signal);
                    })];
                case 10: return [2 /*return*/];
            }
        });
    });
}, _KunaSessionClient_stringAnswer = function _KunaSessionClient_stringAnswer(operation, parameters, installation, options) {
    return __awaiter(this, void 0, void 0, function () {
        var answer;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_own).call(this, __classPrivateFieldGet(this, _KunaSessionClient_strings, "f").execute(operation, parameters, installation, AbortSignal.any(__spreadArray([
                        __classPrivateFieldGet(this, _KunaSessionClient_session, "f").signal
                    ], (options.signal === undefined ? [] : [options.signal]), true))))];
                case 1:
                    answer = _a.sent();
                    return [2 /*return*/, answer.ok
                            ? (0, result_js_1.ok)({
                                result: answer.value.result,
                                source: null,
                                stringSource: answer.value.source,
                                locations: [],
                                limitations: [],
                            })
                            : answer];
            }
        });
    });
}, _KunaSessionClient_procedureList = function _KunaSessionClient_procedureList(operation, parameters, installation, options) {
    return __awaiter(this, void 0, void 0, function () {
        var query, inventory, selected, matches, matches_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    query = operation === "search_procedures"
                        ? analysisSearch_js_1.analysisSearchQuerySchema.safeParse(parameters)
                        : undefined;
                    if (query !== undefined && !query.success)
                        return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, query.error.issues, parameters))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_ensureInventory).call(this, installation, options)];
                case 1:
                    inventory = _a.sent();
                    if (!inventory.ok)
                        return [2 /*return*/, inventory];
                    selected = inventory.value;
                    if (!((query === null || query === void 0 ? void 0 : query.success) === true)) return [3 /*break*/, 4];
                    if (!(query.data.mode === "regex")) return [3 /*break*/, 3];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_queryWork, "f").match({
                            operation: operation,
                            pattern: query.data.pattern,
                            caseSensitive: query.data.case_sensitive,
                            values: function () { return inventory.value.map(function (_a) {
                                var name = _a.name;
                                return name;
                            }); },
                            signal: options.signal,
                        })];
                case 2:
                    matches = _a.sent();
                    if (!matches.ok)
                        return [2 /*return*/, matches];
                    selected = matches.value.map(function (index) { return inventory.value[index]; });
                    return [3 /*break*/, 4];
                case 3:
                    matches_1 = (0, analysisSearch_js_1.analysisSearchPredicate)(query.data);
                    selected = inventory.value.filter(function (_a) {
                        var name = _a.name;
                        return matches_1(name);
                    });
                    _a.label = 4;
                case 4: return [2 /*return*/, (0, result_js_1.ok)({
                        result: selected.map(function (_a) {
                            var address = _a.address, name = _a.name;
                            return ({ address: address, value: name });
                        }),
                        source: null,
                        locations: [],
                        limitations: [],
                    })];
            }
        });
    });
}, _KunaSessionClient_referenceAnswer = function _KunaSessionClient_referenceAnswer(operation, parameters, installation, options) {
    return __awaiter(this, void 0, void 0, function () {
        var field, selected, address, locations, references, relationships, entries;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    field = operation === "xrefs" ? "address" : "procedure";
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_referenceAddress).call(this, operation, parameters[field], field, installation, options)];
                case 1:
                    selected = _a.sent();
                    if (!selected.ok)
                        return [2 /*return*/, selected];
                    address = selected.value;
                    locations = [{ kind: "address", address: address }];
                    if (!(operation === "xrefs")) return [3 /*break*/, 3];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_references, "f").incoming(installation, address, options.signal)];
                case 2:
                    references = _a.sent();
                    if (!references.ok)
                        return [2 /*return*/, references];
                    return [2 /*return*/, (0, result_js_1.ok)({
                            result: __spreadArray([], references.value.addresses, true),
                            source: null,
                            locations: locations,
                            limitations: [],
                            referenceSource: {
                                kind: "kuna-xrefs",
                                direction: "to",
                                target: address,
                                sha256: references.value.sha256,
                                bytes: references.value.bytes,
                                examined_rows: references.value.rows,
                                excluded_alias_rows: references.value.excludedAliasRows,
                            },
                        })];
                case 3: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_references, "f").relationships(installation, address, operation, options.signal)];
                case 4:
                    relationships = _a.sent();
                    if (!relationships.ok)
                        return [2 /*return*/, relationships];
                    entries = operation === "procedure_callers"
                        ? relationships.value.callers
                        : relationships.value.callees;
                    return [2 /*return*/, (0, result_js_1.ok)({
                            result: entries.map(function (_a) {
                                var address = _a.address;
                                return address;
                            }),
                            source: null,
                            locations: locations,
                            referenceSource: relationships.value.source,
                            limitations: [],
                            relationshipCoverage: operation === "procedure_callers"
                                ? relationships.value.callersCoverage
                                : relationships.value.calleesCoverage,
                        })];
            }
        });
    });
}, _KunaSessionClient_referenceAddress = function _KunaSessionClient_referenceAddress(operation, raw, field, installation, options) {
    return __awaiter(this, void 0, void 0, function () {
        var address, inventory, entry;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (typeof raw !== "string" || raw.length === 0)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { userMessage: "Kuna requires ".concat(field, "; it has no cursor.") }, [{ path: [field], reason: "missing_argument" }]))];
                    address = (0, KunaAddress_js_1.normalizeKunaAddress)(raw);
                    if (address !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(address)];
                    if (/^0x[0-9a-f]+$/iu.test(raw))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { userMessage: "The address exceeds Kuna's u64 address space." }, [{ path: [field], reason: "invalid_value" }]))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_ensureInventory).call(this, installation, options)];
                case 1:
                    inventory = _a.sent();
                    if (!inventory.ok)
                        return [2 /*return*/, inventory];
                    entry = __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_resolve).call(this, operation, raw, inventory.value, field);
                    return [2 /*return*/, entry.ok ? (0, result_js_1.ok)(entry.value.address) : entry];
            }
        });
    });
}, _KunaSessionClient_resolve = function _KunaSessionClient_resolve(operation, raw, inventory, field) {
    var _a;
    if (field === void 0) { field = "procedure"; }
    var parsed = procedureSelectorSchema.safeParse(raw);
    if (!parsed.success)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { userMessage: "".concat(field, " is required.") }, [{ path: [field], reason: "missing_argument" }]));
    var selector = parsed.data;
    var address = (0, KunaAddress_js_1.normalizeKunaAddress)(selector);
    if (address !== undefined) {
        var entry = __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_index).call(this, inventory).byAddress.get(address);
        return entry === undefined
            ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, {
                userMessage: "".concat(address, " is not a procedure entry Kuna found; list_procedures shows the entries it found."),
            }))
            : (0, result_js_1.ok)(entry);
    }
    var matches = (_a = __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_index).call(this, inventory).byName.get(selector)) !== null && _a !== void 0 ? _a : [];
    if (matches.length === 1 && matches[0] !== undefined)
        return (0, result_js_1.ok)(matches[0]);
    return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, {
        userMessage: matches.length === 0
            ? "Kuna found no procedure named ".concat(selector, "; search_procedures finds similar names.")
            : "".concat(selector, " names ").concat(String(matches.length), " Kuna entries (").concat(matches.map(function (_a) {
                var address = _a.address;
                return address;
            }).join(", "), "); select one by address."),
    }));
}, _KunaSessionClient_addressName = function _KunaSessionClient_addressName(parameters, inventory, installation, options) {
    return __awaiter(this, void 0, void 0, function () {
        var raw, address, locations, entry;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    raw = parameters.address;
                    address = (0, KunaAddress_js_1.normalizeKunaAddress)(raw);
                    if (address === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("address_name", {
                                userMessage: "Kuna has no cursor; pass an explicit 0x-prefixed address.",
                            }, [{ path: ["address"], reason: "invalid_format" }]))];
                    locations = [{ kind: "address", address: address }];
                    entry = __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_index).call(this, inventory).byAddress.get(address);
                    if (entry !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)({
                                result: entry.name,
                                source: null,
                                locations: locations,
                                limitations: [],
                            })];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_startProject).call(this, installation)];
                case 1:
                    _a.sent();
                    return [2 /*return*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_withProject).call(this, "address_name", installation, options, function (reader) { return __awaiter(_this, void 0, void 0, function () {
                            var name;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, reader.dataName(address, "address_name", options.signal)];
                                    case 1:
                                        name = _a.sent();
                                        if (!name.ok)
                                            return [2 /*return*/, name];
                                        return [2 /*return*/, (0, result_js_1.ok)({
                                                result: name.value,
                                                source: { kind: "project-export", project: reader.project },
                                                locations: locations,
                                                limitations: [
                                                    "Kuna names function entries and the data its export references; null means Kuna assigned no name at this address, not that no symbol exists.",
                                                ],
                                            })];
                                }
                            });
                        }); })];
            }
        });
    });
}, _KunaSessionClient_pseudocode = function _KunaSessionClient_pseudocode(operation, entry, installation, options) {
    return __awaiter(this, void 0, void 0, function () {
        var recovered, reader, text, cause_3, outcome, exportFailure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    recovered = false;
                    _a.label = 1;
                case 1:
                    reader = __classPrivateFieldGet(this, _KunaSessionClient_reader, "f");
                    if (!(reader !== undefined)) return [3 /*break*/, 6];
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 6]);
                    return [4 /*yield*/, reader.pseudocode(entry.address, operation)];
                case 3:
                    text = _a.sent();
                    if (!text.ok)
                        return [2 /*return*/, text];
                    return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, text.value), { source: { kind: "project-export", project: reader.project } }))];
                case 4:
                    cause_3 = _a.sent();
                    if (!isMissing(cause_3) || recovered)
                        throw cause_3;
                    recovered = true;
                    __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_invalidateProject).call(this, reader);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_startProject).call(this, installation)];
                case 5:
                    _a.sent();
                    return [3 /*break*/, 9];
                case 6: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_joinSingleFunction).call(this, operation, entry.address, installation, options.signal)];
                case 7:
                    outcome = _a.sent();
                    if (outcome === EXPORT_READY)
                        return [3 /*break*/, 9];
                    if (!outcome.ok)
                        return [2 /*return*/, outcome];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_settledExportFailure).call(this)];
                case 8:
                    exportFailure = _a.sent();
                    return [2 /*return*/, (0, result_js_1.ok)({
                            result: outcome.value,
                            source: { kind: "single-function" },
                            limitations: __spreadArray([
                                KunaProviderCapabilities_js_1.KUNA_SINGLE_FUNCTION_LIMITATION
                            ], (exportFailure === undefined
                                ? []
                                : [
                                    "The project export failed, so later requests also use single-function runs: ".concat(exportFailure),
                                ]), true),
                        })];
                case 9: return [3 /*break*/, 1];
                case 10: return [2 /*return*/];
            }
        });
    });
}, _KunaSessionClient_joinSingleFunction = function _KunaSessionClient_joinSingleFunction(operation, address, installation, signal) {
    var _this = this;
    if (cancelled(signal))
        return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation)));
    var kept = __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionTexts, "f").get(address);
    if (kept !== undefined) {
        __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionTexts, "f").delete(address);
        __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionTexts, "f").set(address, kept);
        return Promise.resolve((0, result_js_1.ok)(kept.text));
    }
    var run = __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionRuns, "f").get(address);
    if (run === undefined) {
        var controller = new AbortController();
        var created_1 = {
            controller: controller,
            waiters: 0,
            outcome: __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_own).call(this, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_singleFunction).call(this, operation, address, installation, AbortSignal.any([__classPrivateFieldGet(this, _KunaSessionClient_session, "f").signal, controller.signal])).catch(function (cause) { return (0, result_js_1.err)(failure(operation, cause)); })),
        };
        __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionRuns, "f").set(address, created_1);
        void created_1.outcome.then(function (outcome) {
            // A run whose waiters all left was already replaced or removed.
            if (__classPrivateFieldGet(_this, _KunaSessionClient_singleFunctionRuns, "f").get(address) !== created_1)
                return;
            __classPrivateFieldGet(_this, _KunaSessionClient_singleFunctionRuns, "f").delete(address);
            if (outcome !== EXPORT_READY && outcome.ok)
                __classPrivateFieldGet(_this, _KunaSessionClient_instances, "m", _KunaSessionClient_keepSingleFunctionText).call(_this, address, outcome.value);
        });
        run = created_1;
    }
    var shared = run;
    shared.waiters += 1;
    return new Promise(function (resolve) {
        var waiting = true;
        var leave = function () {
            waiting = false;
            shared.waiters -= 1;
        };
        var onAbort = function () {
            if (!waiting)
                return;
            leave();
            if (shared.waiters > 0) {
                resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation)));
                return;
            }
            // A run whose waiters all left winds down; a new request starts afresh.
            if (__classPrivateFieldGet(_this, _KunaSessionClient_singleFunctionRuns, "f").get(address) === shared)
                __classPrivateFieldGet(_this, _KunaSessionClient_singleFunctionRuns, "f").delete(address);
            shared.controller.abort();
        };
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
        void shared.outcome.then(function (outcome) {
            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
            if (waiting)
                leave();
            resolve(outcome);
        });
    });
}, _KunaSessionClient_keepSingleFunctionText = function _KunaSessionClient_keepSingleFunctionText(address, text) {
    // The export's text supersedes it; a closing session keeps nothing.
    if (__classPrivateFieldGet(this, _KunaSessionClient_reader, "f") !== undefined || __classPrivateFieldGet(this, _KunaSessionClient_closing, "f"))
        return;
    var bytes = Buffer.byteLength(text) + SINGLE_FUNCTION_TEXT_ENTRY_BYTES;
    if (bytes > SINGLE_FUNCTION_TEXT_CACHE_BYTES)
        return;
    __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionTexts, "f").set(address, { text: text, bytes: bytes });
    __classPrivateFieldSet(this, _KunaSessionClient_singleFunctionTextBytes, __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionTextBytes, "f") + bytes, "f");
    while (__classPrivateFieldGet(this, _KunaSessionClient_singleFunctionTextBytes, "f") > SINGLE_FUNCTION_TEXT_CACHE_BYTES) {
        var oldest = __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionTexts, "f").entries().next().value;
        if (oldest === undefined)
            break;
        __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionTexts, "f").delete(oldest[0]);
        __classPrivateFieldSet(this, _KunaSessionClient_singleFunctionTextBytes, __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionTextBytes, "f") - oldest[1].bytes, "f");
    }
}, _KunaSessionClient_dropSingleFunctionTexts = function _KunaSessionClient_dropSingleFunctionTexts() {
    __classPrivateFieldGet(this, _KunaSessionClient_singleFunctionTexts, "f").clear();
    __classPrivateFieldSet(this, _KunaSessionClient_singleFunctionTextBytes, 0, "f");
}, _KunaSessionClient_singleFunction = function _KunaSessionClient_singleFunction(operation, address, installation, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var prepared, admitted, run;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_commands, "f").prepare()];
                case 1:
                    prepared = _a.sent();
                    if (!prepared.ok)
                        return [2 /*return*/, prepared];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_admitSingleFunction).call(this, signal)];
                case 2:
                    admitted = _a.sent();
                    if (admitted === EXPORT_READY)
                        return [2 /*return*/, admitted];
                    if (admitted === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_commands, "f").run({
                            installation: installation,
                            arguments: function (input) { return ["decompile", input, address, "--addr"]; },
                            operation: operation,
                            timeoutMs: installation.configuration.functionTimeoutMs,
                            outputBytes: KunaLimits_js_1.KUNA_FUNCTION_TEXT_BYTES,
                            signal: signal,
                            releaseRun: admitted,
                        })];
                case 3:
                    run = _a.sent();
                    return [2 /*return*/, run.ok ? (0, result_js_1.ok)(run.value.stdout.text.replace(/\n+$/u, "")) : run];
            }
        });
    });
}, _KunaSessionClient_admitSingleFunction = function _KunaSessionClient_admitSingleFunction(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var yielded, slot, project, exported, admitted;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    yielded = new AbortController();
                    slot = __classPrivateFieldGet(this, _KunaSessionClient_runSlots, "f").acquire(AbortSignal.any([signal, yielded.signal]));
                    project = __classPrivateFieldGet(this, _KunaSessionClient_project, "f");
                    exported = project === undefined
                        ? undefined
                        : project.then(function (built) {
                            return built.ok && __classPrivateFieldGet(_this, _KunaSessionClient_reader, "f") !== undefined
                                ? EXPORT_READY
                                : new Promise(function () { return undefined; });
                        });
                    return [4 /*yield*/, (exported === undefined
                            ? slot
                            : Promise.race([slot, exported]))];
                case 1:
                    admitted = _a.sent();
                    if (admitted !== EXPORT_READY)
                        return [2 /*return*/, admitted];
                    yielded.abort();
                    // A slot granted in the same turn is returned rather than leaked.
                    void slot.then(function (release) { return release === null || release === void 0 ? void 0 : release(); });
                    return [2 /*return*/, EXPORT_READY];
            }
        });
    });
}, _KunaSessionClient_assemblyText = function _KunaSessionClient_assemblyText(operation, entry, installation, options) {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        return __generator(this, function (_a) {
            return [2 /*return*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_withProject).call(this, operation, installation, options, function (reader) { return __awaiter(_this, void 0, void 0, function () {
                    var text;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, reader.assembly(entry.address, operation, options.signal)];
                            case 1:
                                text = _a.sent();
                                return [2 /*return*/, text.ok
                                        ? (0, result_js_1.ok)(__assign(__assign({}, text.value), { source: { kind: "project-export", project: reader.project } }))
                                        : text];
                        }
                    });
                }); })];
        });
    });
}, _KunaSessionClient_dossier = function _KunaSessionClient_dossier(operation, entry, reader, installation, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var assembly, pseudocode, text, unavailable, relationships, callAvailability, dossier;
        var _a, _b, _c, _d, _e, _f, _g, _h;
        return __generator(this, function (_j) {
            switch (_j.label) {
                case 0: return [4 /*yield*/, reader.assembly(entry.address, operation, signal)];
                case 1:
                    assembly = _j.sent();
                    if (!assembly.ok)
                        return [2 /*return*/, assembly];
                    return [4 /*yield*/, reader.pseudocode(entry.address, operation)];
                case 2:
                    pseudocode = _j.sent();
                    if (!pseudocode.ok)
                        return [2 /*return*/, pseudocode];
                    text = typeof pseudocode.value.result === "string"
                        ? pseudocode.value.result
                        : null;
                    unavailable = function (reason) {
                        return ({ available: false, reason: reason });
                    };
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_references, "f").relationships(installation, entry.address, operation, signal)];
                case 3:
                    relationships = _j.sent();
                    if (!relationships.ok &&
                        (relationships.error.cleanupIncomplete || (signal === null || signal === void 0 ? void 0 : signal.aborted) === true))
                        return [2 /*return*/, relationships];
                    callAvailability = relationships.ok
                        ? { available: true }
                        : unavailable((_a = relationships.error.userMessage) !== null && _a !== void 0 ? _a : relationships.error.message);
                    dossier = hopperValues_js_1.functionDossierSchema.parse({
                        procedure: {
                            address: entry.address,
                            name: entry.name,
                            classification: null,
                            body: unavailable("Kuna reports an inventory extent that is an upper bound, not observed body ranges."),
                            signature: null,
                            locals: [],
                        },
                        pseudocode: text !== null && text !== void 0 ? text : "",
                        assembly: typeof assembly.value.result === "string"
                            ? assembly.value.result.split("\n")
                            : [],
                        comments: [],
                        callers: relationships.ok ? relationships.value.callers : [],
                        callees: relationships.ok ? relationships.value.callees : [],
                        incoming_references: [],
                        outgoing_references: [],
                        referenced_strings: [],
                        referenced_names: [],
                        basic_blocks: [],
                        native_api: null,
                        native_value_flow: null,
                        facet_availability: {
                            pseudocode: text === null
                                ? unavailable((_b = pseudocode.value.limitations.at(-1)) !== null && _b !== void 0 ? _b : "Kuna did not supply pseudocode.")
                                : { available: true },
                            assembly: { available: true },
                            comments: unavailable("Kuna exports no analyst comments."),
                            callers: callAvailability,
                            callees: callAvailability,
                            references: unavailable("This provider does not report typed references."),
                            strings_names: unavailable("This provider does not report function-referenced strings and names."),
                            cfg: unavailable("Kuna exports no basic blocks."),
                        },
                        limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray([], (0, KunaProviderCapabilities_js_1.kunaLimitations)("analyze_function"), true), pseudocode.value.limitations, true), [
                            KunaProviderCapabilities_js_1.KUNA_RELATIONSHIP_LIMITATION
                        ], false), (relationships.ok
                            ? []
                            : [(_c = relationships.error.userMessage) !== null && _c !== void 0 ? _c : relationships.error.message]), true),
                    });
                    return [2 /*return*/, (0, result_js_1.ok)({
                            result: dossier,
                            source: { kind: "project-export", project: reader.project },
                            files: __spreadArray(__spreadArray([], ((_d = pseudocode.value.files) !== null && _d !== void 0 ? _d : []), true), ((_e = assembly.value.files) !== null && _e !== void 0 ? _e : []), true),
                            locations: [{ kind: "address", address: entry.address }],
                            limitations: __spreadArray(__spreadArray(__spreadArray([], pseudocode.value.limitations, true), [
                                KunaProviderCapabilities_js_1.KUNA_RELATIONSHIP_LIMITATION
                            ], false), (relationships.ok
                                ? []
                                : [(_f = relationships.error.userMessage) !== null && _f !== void 0 ? _f : relationships.error.message]), true),
                            referenceSource: relationships.ok
                                ? relationships.value.source
                                : {
                                    available: false,
                                    reason: (_g = relationships.error.userMessage) !== null && _g !== void 0 ? _g : relationships.error.message,
                                },
                            relationshipCoverage: relationships.ok
                                ? (0, functionCallCoverage_js_1.combineFunctionRelationshipCoverage)(relationships.value.callersCoverage, relationships.value.calleesCoverage)
                                : {
                                    status: "unknown",
                                    reason: (_h = relationships.error.userMessage) !== null && _h !== void 0 ? _h : relationships.error.message,
                                    limited_directions: ["callers", "callees"],
                                },
                        })];
            }
        });
    });
}, _KunaSessionClient_index = function _KunaSessionClient_index(inventory) {
    var _a;
    if (((_a = __classPrivateFieldGet(this, _KunaSessionClient_inventoryIndex, "f")) === null || _a === void 0 ? void 0 : _a.inventory) === inventory)
        return __classPrivateFieldGet(this, _KunaSessionClient_inventoryIndex, "f");
    var byAddress = new Map();
    var byName = new Map();
    for (var _i = 0, inventory_1 = inventory; _i < inventory_1.length; _i++) {
        var entry = inventory_1[_i];
        byAddress.set(entry.address, entry);
        for (var _b = 0, _c = new Set(__spreadArray([entry.name], entry.aliases, true)); _b < _c.length; _b++) {
            var name_1 = _c[_b];
            var named = byName.get(name_1);
            if (named === undefined)
                byName.set(name_1, [entry]);
            else
                named.push(entry);
        }
    }
    __classPrivateFieldSet(this, _KunaSessionClient_inventoryIndex, { inventory: inventory, byAddress: byAddress, byName: byName }, "f");
    return __classPrivateFieldGet(this, _KunaSessionClient_inventoryIndex, "f");
}, _KunaSessionClient_ensureInstallation = function _KunaSessionClient_ensureInstallation() {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        var _a;
        return __generator(this, function (_b) {
            __classPrivateFieldSet(this, _KunaSessionClient_installation, (_a = __classPrivateFieldGet(this, _KunaSessionClient_installation, "f")) !== null && _a !== void 0 ? _a : (function () { return __awaiter(_this, void 0, void 0, function () {
                var parentFileCloseResources, fileCloseScope, inspected, committed, cause_4, cancellation, error;
                var _this = this;
                var _a;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            parentFileCloseResources = {
                                retain: function (owner, resource) {
                                    return __classPrivateFieldGet(_this, _KunaSessionClient_fileCloseResources, "f").retain({
                                        kind: "lease",
                                        resource: resource,
                                        lease: { release: function () { return owner.close(); } },
                                    });
                                },
                                run: function (operation) {
                                    return __classPrivateFieldGet(_this, _KunaSessionClient_fileCloseResources, "f").run(operation);
                                },
                            };
                            fileCloseScope = (0, KunaInstallation_js_1.createKunaFileCloseScope)(parentFileCloseResources);
                            _b.label = 1;
                        case 1:
                            _b.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, (0, KunaInstallation_js_1.inspectKunaInstallation)(__classPrivateFieldGet(this, _KunaSessionClient_environment, "f"), {
                                    fileCloseResources: fileCloseScope.owner,
                                })];
                        case 2:
                            inspected = _b.sent();
                            if (!inspected.ok)
                                return [2 /*return*/, (0, result_js_1.err)((0, KunaUnavailable_js_1.kunaUnavailable)("health", inspected.error.reason))];
                            committed = (_a = __classPrivateFieldGet(this, _KunaSessionClient_profile, "f")) === null || _a === void 0 ? void 0 : _a.parameters["kuna_sha256"];
                            if (committed !== undefined && committed !== inspected.value.sha256)
                                return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, "health", {
                                        userMessage: "The Kuna executable changed after this target was opened; reopen the target to analyze it with the current executable.",
                                        diagnostics: {
                                            committed_sha256: committed,
                                            observed_sha256: inspected.value.sha256,
                                        },
                                    }))];
                            return [2 /*return*/, (0, result_js_1.ok)(inspected.value)];
                        case 3:
                            cause_4 = _b.sent();
                            cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause_4);
                            if (!(cause_4 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure) &&
                                cancellation !== undefined)
                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("health", {
                                        cause: cancellation.reason,
                                    }))];
                            if (!(cause_4 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure))
                                throw cause_4;
                            error = (0, KunaCommand_js_1.kunaFileCleanupError)(cause_4, "health");
                            fileCloseScope.bindFailure(cause_4, error);
                            return [2 /*return*/, (0, result_js_1.err)(error)];
                        case 4: return [2 /*return*/];
                    }
                });
            }); })(), "f");
            return [2 /*return*/, __classPrivateFieldGet(this, _KunaSessionClient_installation, "f")];
        });
    });
}, _KunaSessionClient_startProject = function _KunaSessionClient_startProject(installation) {
    var _this = this;
    var _a;
    if (__classPrivateFieldGet(this, _KunaSessionClient_project, "f") !== undefined)
        return Promise.resolve();
    // Concurrent first requests share one lookup, which verifies every
    // export file's digest on a fresh server.
    __classPrivateFieldSet(this, _KunaSessionClient_starting, (_a = __classPrivateFieldGet(this, _KunaSessionClient_starting, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_lookupOrBuild).call(this, installation).finally(function () {
        __classPrivateFieldSet(_this, _KunaSessionClient_starting, undefined, "f");
    }), "f");
    return __classPrivateFieldGet(this, _KunaSessionClient_starting, "f");
}, _KunaSessionClient_lookupOrBuild = function _KunaSessionClient_lookupOrBuild(installation) {
    return __awaiter(this, void 0, void 0, function () {
        var key, cached, listed;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    key = (0, KunaProjectCache_js_1.kunaProjectKey)({
                        targetSha256: __classPrivateFieldGet(this, _KunaSessionClient_target, "f").sha256,
                        kunaSha256: installation.sha256,
                        kunaVersion: installation.version,
                        jobs: installation.configuration.jobs,
                    });
                    __classPrivateFieldSet(this, _KunaSessionClient_key, key, "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_cache, "f").lookup(key, __classPrivateFieldGet(this, _KunaSessionClient_session, "f").signal)];
                case 1:
                    cached = _a.sent();
                    if (cached !== undefined) {
                        __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_adopt).call(this, cached);
                        __classPrivateFieldSet(this, _KunaSessionClient_project, Promise.resolve((0, result_js_1.ok)(cached)), "f");
                        return [2 /*return*/];
                    }
                    __classPrivateFieldSet(this, _KunaSessionClient_exportInventory, new Promise(function (resolve) {
                        listed = resolve;
                    }), "f");
                    __classPrivateFieldSet(this, _KunaSessionClient_project, __classPrivateFieldGet(this, _KunaSessionClient_cache, "f")
                        .build({
                        installation: installation,
                        targetPath: __classPrivateFieldGet(this, _KunaSessionClient_target, "f").path,
                        targetSha256: __classPrivateFieldGet(this, _KunaSessionClient_target, "f").sha256,
                        signal: __classPrivateFieldGet(this, _KunaSessionClient_session, "f").signal,
                        onStatus: function (status) {
                            __classPrivateFieldSet(_this, _KunaSessionClient_status, status, "f");
                            if (status.inventory !== null)
                                listed(status.inventory);
                        },
                    })
                        .then(function (result) {
                        var _a;
                        listed(result.ok ? result.value.inventory : undefined);
                        if (result.ok && !__classPrivateFieldGet(_this, _KunaSessionClient_closing, "f"))
                            __classPrivateFieldGet(_this, _KunaSessionClient_instances, "m", _KunaSessionClient_adopt).call(_this, result.value);
                        else if (!result.ok && !__classPrivateFieldGet(_this, _KunaSessionClient_closing, "f"))
                            __classPrivateFieldSet(_this, _KunaSessionClient_exportFailure, (_a = result.error.userMessage) !== null && _a !== void 0 ? _a : result.error.message, "f");
                        return result;
                    }), "f");
                    return [2 /*return*/];
            }
        });
    });
}, _KunaSessionClient_withProject = function _KunaSessionClient_withProject(operation, installation, options, read) {
    return __awaiter(this, void 0, void 0, function () {
        var attempt, reader, cause_5;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    attempt = 0;
                    _a.label = 1;
                case 1: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_awaitProject).call(this, operation, options)];
                case 2:
                    reader = _a.sent();
                    if (!reader.ok)
                        return [2 /*return*/, reader];
                    _a.label = 3;
                case 3:
                    _a.trys.push([3, 5, , 7]);
                    return [4 /*yield*/, read(reader.value)];
                case 4: return [2 /*return*/, _a.sent()];
                case 5:
                    cause_5 = _a.sent();
                    if (!isMissing(cause_5) || attempt !== 0)
                        throw cause_5;
                    __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_invalidateProject).call(this, reader.value);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_startProject).call(this, installation)];
                case 6:
                    _a.sent();
                    return [3 /*break*/, 7];
                case 7:
                    attempt += 1;
                    return [3 /*break*/, 1];
                case 8: return [2 /*return*/];
            }
        });
    });
}, _KunaSessionClient_invalidateProject = function _KunaSessionClient_invalidateProject(reader) {
    var _a;
    // Another request may already have replaced this reader and its build.
    if (__classPrivateFieldGet(this, _KunaSessionClient_reader, "f") !== reader)
        return;
    (_a = __classPrivateFieldGet(this, _KunaSessionClient_releasePin, "f")) === null || _a === void 0 ? void 0 : _a.call(this);
    __classPrivateFieldSet(this, _KunaSessionClient_releasePin, undefined, "f");
    __classPrivateFieldSet(this, _KunaSessionClient_reader, undefined, "f");
    __classPrivateFieldSet(this, _KunaSessionClient_project, undefined, "f");
    __classPrivateFieldSet(this, _KunaSessionClient_status, undefined, "f");
    __classPrivateFieldSet(this, _KunaSessionClient_exportFailure, undefined, "f");
}, _KunaSessionClient_adopt = function _KunaSessionClient_adopt(project) {
    var _a;
    __classPrivateFieldSet(this, _KunaSessionClient_reader, __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_readerFor).call(this, project), "f");
    __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_dropSingleFunctionTexts).call(this);
    __classPrivateFieldSet(this, _KunaSessionClient_releasePin, (_a = __classPrivateFieldGet(this, _KunaSessionClient_releasePin, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _KunaSessionClient_cache, "f").pin(project.key), "f");
}, _KunaSessionClient_readerFor = function _KunaSessionClient_readerFor(project) {
    var _this = this;
    var _a;
    return ((_a = __classPrivateFieldGet(this, _KunaSessionClient_reader, "f")) === null || _a === void 0 ? void 0 : _a.project) === project
        ? __classPrivateFieldGet(this, _KunaSessionClient_reader, "f")
        : new KunaProjectReader_js_1.KunaProjectReader(project, {
            signal: __classPrivateFieldGet(this, _KunaSessionClient_session, "f").signal,
            own: function (work) { return __classPrivateFieldGet(_this, _KunaSessionClient_instances, "m", _KunaSessionClient_own).call(_this, work); },
        });
}, _KunaSessionClient_settledExportFailure = function _KunaSessionClient_settledExportFailure() {
    return __awaiter(this, void 0, void 0, function () {
        var settled;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, Promise.race([
                        __classPrivateFieldGet(this, _KunaSessionClient_project, "f"),
                        Promise.resolve(undefined),
                    ])];
                case 1:
                    settled = _b.sent();
                    if (settled === undefined || settled.ok)
                        return [2 /*return*/, undefined];
                    return [2 /*return*/, (_a = settled.error.userMessage) !== null && _a !== void 0 ? _a : settled.error.message];
            }
        });
    });
}, _KunaSessionClient_awaitProject = function _KunaSessionClient_awaitProject(operation, options) {
    return __awaiter(this, void 0, void 0, function () {
        var project, started, progress, timer, built;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _KunaSessionClient_reader, "f") !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(__classPrivateFieldGet(this, _KunaSessionClient_reader, "f"))];
                    project = __classPrivateFieldGet(this, _KunaSessionClient_project, "f");
                    if (project === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, operation, {
                                userMessage: "The Kuna project export was never started.",
                            }))];
                    started = Date.now();
                    progress = options.progress;
                    timer = setInterval(function () {
                        var _a, _b;
                        void (progress === null || progress === void 0 ? void 0 : progress.report({
                            phase: "kuna_export",
                            completed: 0,
                            total: null,
                            message: "Waiting for Kuna's project export (".concat((_b = (_a = __classPrivateFieldGet(_this, _KunaSessionClient_status, "f")) === null || _a === void 0 ? void 0 : _a.phase) !== null && _b !== void 0 ? _b : "starting", ", ").concat(String(Math.floor((Date.now() - started) / 1000)), "s elapsed); it serves this request and every later one"),
                        }).catch(function () { return undefined; }));
                    }, WAIT_PROGRESS_INTERVAL_MS);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, , 3, 4]);
                    return [4 /*yield*/, waitFor(project, options.signal, operation)];
                case 2:
                    built = _a.sent();
                    if (!built.ok)
                        return [2 /*return*/, (0, result_js_1.err)(exportUnavailable(operation, built.error))];
                    return [2 /*return*/, (0, result_js_1.ok)(__classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_readerFor).call(this, built.value))];
                case 3:
                    clearInterval(timer);
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _KunaSessionClient_ensureInventory = function _KunaSessionClient_ensureInventory(installation, options) {
    return __awaiter(this, void 0, void 0, function () {
        var exported, run_1;
        var _this = this;
        var _a;
        return __generator(this, function (_b) {
            if (__classPrivateFieldGet(this, _KunaSessionClient_reader, "f") !== undefined)
                return [2 /*return*/, (0, result_js_1.ok)(__classPrivateFieldGet(this, _KunaSessionClient_reader, "f").project.inventory)];
            exported = (_a = __classPrivateFieldGet(this, _KunaSessionClient_status, "f")) === null || _a === void 0 ? void 0 : _a.inventory;
            if (exported !== undefined && exported !== null)
                return [2 /*return*/, (0, result_js_1.ok)(exported)];
            if (__classPrivateFieldGet(this, _KunaSessionClient_inventory, "f") === undefined) {
                run_1 = __classPrivateFieldGet(this, _KunaSessionClient_instances, "m", _KunaSessionClient_listInventory).call(this, installation);
                __classPrivateFieldSet(this, _KunaSessionClient_inventory, run_1, "f");
                void run_1.then(function (listed) {
                    // A failed listing is retried by the next request.
                    if (!listed.ok && __classPrivateFieldGet(_this, _KunaSessionClient_inventory, "f") === run_1)
                        __classPrivateFieldSet(_this, _KunaSessionClient_inventory, undefined, "f");
                });
            }
            return [2 /*return*/, waitFor(__classPrivateFieldGet(this, _KunaSessionClient_inventory, "f"), options.signal, "list_procedures")];
        });
    });
}, _KunaSessionClient_listInventory = function _KunaSessionClient_listInventory(installation) {
    return __awaiter(this, void 0, void 0, function () {
        var exported, run, inventory;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: 
                // A concurrent text request may still be choosing between the cache and a
                // build; its outcome decides whether an inventory already exists.
                return [4 /*yield*/, ((_a = __classPrivateFieldGet(this, _KunaSessionClient_starting, "f")) === null || _a === void 0 ? void 0 : _a.catch(function () { return undefined; }))];
                case 1:
                    // A concurrent text request may still be choosing between the cache and a
                    // build; its outcome decides whether an inventory already exists.
                    _b.sent();
                    if (__classPrivateFieldGet(this, _KunaSessionClient_reader, "f") !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(__classPrivateFieldGet(this, _KunaSessionClient_reader, "f").project.inventory)];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_exportInventory, "f")];
                case 2:
                    exported = _b.sent();
                    if (exported !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(exported)];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaSessionClient_commands, "f").run({
                            installation: installation,
                            arguments: function (input) { return ["functions", input, "--json"]; },
                            operation: "list_procedures",
                            timeoutMs: installation.configuration.functionTimeoutMs,
                            outputBytes: KunaCommand_js_1.KUNA_INVENTORY_OUTPUT_BYTES,
                            signal: __classPrivateFieldGet(this, _KunaSessionClient_session, "f").signal,
                        })];
                case 3:
                    run = _b.sent();
                    if (!run.ok)
                        return [2 /*return*/, run];
                    inventory = (0, KunaProjectFiles_js_1.parseKunaInventory)(run.value.stdout.text);
                    return [2 /*return*/, inventory.ok
                            ? (0, result_js_1.ok)(inventory.value)
                            : (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, "list_procedures", {
                                userMessage: "Kuna's function inventory is not usable: ".concat(inventory.error),
                            }))];
            }
        });
    });
};
