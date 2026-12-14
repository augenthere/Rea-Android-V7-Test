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
var _IdaSessionClient_instances, _IdaSessionClient_tail, _IdaSessionClient_startup, _IdaSessionClient_closed, _IdaSessionClient_closing, _IdaSessionClient_closePromise, _IdaSessionClient_workspace, _IdaSessionClient_database, _IdaSessionClient_databaseCloseCompleted, _IdaSessionClient_openAttempted, _IdaSessionClient_openCompleted, _IdaSessionClient_ready, _IdaSessionClient_blockingSessions, _IdaSessionClient_openRejected, _IdaSessionClient_callGraphAdvertised, _IdaSessionClient_surveyAdvertised, _IdaSessionClient_initialIdentity, _IdaSessionClient_metadata, _IdaSessionClient_lifecycle, _IdaSessionClient_execute, _IdaSessionClient_runner, _IdaSessionClient_health, _IdaSessionClient_failure, _IdaSessionClient_start, _IdaSessionClient_initialize, _IdaSessionClient_nativeMetadata, _IdaSessionClient_observe, _IdaSessionClient_unreleasedSessions, _IdaSessionClient_forgetReleasedSession, _IdaSessionClient_recordBlockingSessions, _IdaSessionClient_closeDatabase, _IdaSessionClient_closeOnce;
Object.defineProperty(exports, "__esModule", { value: true });
exports.IdaSessionClient = void 0;
var zod_1 = require("zod");
var AbortablePromise_js_1 = require("../process/AbortablePromise.js");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var IdaConfiguration_js_1 = require("./IdaConfiguration.js");
var IdaNativeProtocol_js_1 = require("./IdaNativeProtocol.js");
var IdaBusyHealth_js_1 = require("./IdaBusyHealth.js");
var IdaCallGraph_js_1 = require("./IdaCallGraph.js");
var IdaOperationRunner_js_1 = require("./IdaOperationRunner.js");
var IdaProviderCapabilities_js_1 = require("./IdaProviderCapabilities.js");
var IdaProtocolValues_js_1 = require("./IdaProtocolValues.js");
var IdaWorkspace_js_1 = require("./IdaWorkspace.js");
var IdaInput_js_1 = require("./IdaInput.js");
var evidence_js_1 = require("../domain/evidence.js");
var legacyTools = [
    "get_metadata",
    "list_functions",
    "list_strings",
    "get_function_by_name",
    "get_function_by_address",
    "decompile_function",
    "disassemble_function",
    "get_callers",
    "get_callees",
    "get_xrefs_to",
];
var modernTools = [
    "idb_open",
    "idb_list",
    "idb_close",
    "server_health",
    "list_funcs",
    "lookup_funcs",
    "find_regex",
    "decompile",
    "disasm",
    "callees",
    "xrefs_to",
];
var operationSet = new Set(IdaProviderCapabilities_js_1.IDA_OPERATIONS);
var isIdaOperation = function (operation) {
    return operationSet.has(operation);
};
var wasCancelled = function (options) { var _a; return ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true; };
/** A failed cleanup retains its private workspace and reports the remaining resource. */
var IdaCleanupError = /** @class */ (function (_super) {
    __extends(IdaCleanupError, _super);
    function IdaCleanupError(path, cause, sessions) {
        var _a, _b;
        var _this = _super.call(this, "ida", "close", {
            cause: cause,
            capturedOutput: cause instanceof analysisErrorBase_js_1.AnalysisError ? cause.capturedOutput : undefined,
            diagnostics: __assign(__assign(__assign({}, (cause instanceof analysisErrorBase_js_1.AnalysisError ? cause.diagnostics : undefined)), { reason: "IDA cleanup could not be verified; the remaining connection or private workspace is retained for retry.", failure_reason: cause instanceof analysisErrorBase_js_1.AnalysisError
                    ? ((_b = (_a = cause.diagnostics) === null || _a === void 0 ? void 0 : _a.reason) !== null && _b !== void 0 ? _b : cause.message)
                    : cause instanceof Error
                        ? cause.message
                        : String(cause), workspace: path }), (sessions === undefined
                ? {}
                : {
                    upstream_sessions: {
                        state: "unverified",
                        sessions: sessions.map(function (_a) {
                            var session_id = _a.session_id, backend = _a.backend, owned = _a.owned, input_path = _a.input_path, is_active = _a.is_active;
                            return ({
                                session_id: session_id,
                                backend: backend,
                                owned: owned,
                                input_path: input_path,
                                is_active: is_active,
                            });
                        }),
                        reason: "Release of upstream sessions matching the requested session ID or private input was not confirmed; input_path preserves the last observed binding and is null when no inventory has reported it. is_active preserves registry activity and is null when unknown; it does not establish process liveness. A worker outlives its supervisor and may keep running until it finishes and reaches its idle timeout; exiting REA does not stop it. A gui session belongs to an IDA instance REA does not control. An empty session_id means upstream reported none; owned is null when no inventory has reported ownership; an empty list means the requested worker's close was confirmed but no inventory has identified any remaining session.",
                    },
                })),
        }) || this;
        _this.cleanupIncomplete = true;
        _this.setCleanupResources([path]);
        return _this;
    }
    return IdaCleanupError;
}(providerAdapterError_js_1.ProviderAdapterError));
/** Serial read-only session whose lifecycle authority excludes an attached GUI. */
var IdaSessionClient = /** @class */ (function () {
    function IdaSessionClient(config, target, connection, profile) {
        _IdaSessionClient_instances.add(this);
        this.config = config;
        this.target = target;
        this.connection = connection;
        this.profile = profile;
        _IdaSessionClient_tail.set(this, Promise.resolve());
        _IdaSessionClient_startup.set(this, void 0);
        _IdaSessionClient_closed.set(this, false);
        _IdaSessionClient_closing.set(this, false);
        _IdaSessionClient_closePromise.set(this, void 0);
        _IdaSessionClient_workspace.set(this, void 0);
        _IdaSessionClient_database.set(this, void 0);
        _IdaSessionClient_databaseCloseCompleted.set(this, false);
        _IdaSessionClient_openAttempted.set(this, false);
        _IdaSessionClient_openCompleted.set(this, false);
        _IdaSessionClient_ready.set(this, false);
        _IdaSessionClient_blockingSessions.set(this, void 0);
        _IdaSessionClient_openRejected.set(this, false);
        _IdaSessionClient_callGraphAdvertised.set(this, false);
        _IdaSessionClient_surveyAdvertised.set(this, false);
        _IdaSessionClient_initialIdentity.set(this, void 0);
        _IdaSessionClient_metadata.set(this, null);
        _IdaSessionClient_lifecycle.set(this, []);
    }
    IdaSessionClient.prototype.execute = function (operation, parameters, options) {
        var _this = this;
        var call = __classPrivateFieldGet(this, _IdaSessionClient_tail, "f").then(function () {
            return __classPrivateFieldGet(_this, _IdaSessionClient_instances, "m", _IdaSessionClient_execute).call(_this, operation, parameters, options);
        });
        __classPrivateFieldSet(this, _IdaSessionClient_tail, call.then(function () { return undefined; }, function () { return undefined; }), "f");
        return call;
    };
    IdaSessionClient.prototype.executeIfReady = function (operation, parameters, options) {
        return __awaiter(this, void 0, void 0, function () {
            var call, result;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!__classPrivateFieldGet(this, _IdaSessionClient_ready, "f") || __classPrivateFieldGet(this, _IdaSessionClient_closed, "f") || __classPrivateFieldGet(this, _IdaSessionClient_closing, "f"))
                            return [2 /*return*/, Promise.resolve(undefined)];
                        call = __classPrivateFieldGet(this, _IdaSessionClient_tail, "f").then(function () {
                            if (!__classPrivateFieldGet(_this, _IdaSessionClient_ready, "f") || __classPrivateFieldGet(_this, _IdaSessionClient_closed, "f") || __classPrivateFieldGet(_this, _IdaSessionClient_closing, "f"))
                                return undefined;
                            if (wasCancelled(options))
                                return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation));
                            return __classPrivateFieldGet(_this, _IdaSessionClient_instances, "m", _IdaSessionClient_execute).call(_this, operation, parameters, options, true);
                        });
                        __classPrivateFieldSet(this, _IdaSessionClient_tail, call.then(function () { return undefined; }, function () { return undefined; }), "f");
                        return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)(call, options === null || options === void 0 ? void 0 : options.signal)];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, result === AbortablePromise_js_1.ABORTED
                                ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))
                                : result];
                }
            });
        });
    };
    IdaSessionClient.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var closing, shared;
            var _this = this;
            return __generator(this, function (_a) {
                if (__classPrivateFieldGet(this, _IdaSessionClient_closePromise, "f") !== undefined)
                    return [2 /*return*/, __classPrivateFieldGet(this, _IdaSessionClient_closePromise, "f")];
                closing = __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_closeOnce).call(this);
                shared = closing.finally(function () {
                    if (__classPrivateFieldGet(_this, _IdaSessionClient_closePromise, "f") === shared)
                        __classPrivateFieldSet(_this, _IdaSessionClient_closePromise, undefined, "f");
                });
                __classPrivateFieldSet(this, _IdaSessionClient_closePromise, shared, "f");
                return [2 /*return*/, shared];
            });
        });
    };
    return IdaSessionClient;
}());
exports.IdaSessionClient = IdaSessionClient;
_IdaSessionClient_tail = new WeakMap(), _IdaSessionClient_startup = new WeakMap(), _IdaSessionClient_closed = new WeakMap(), _IdaSessionClient_closing = new WeakMap(), _IdaSessionClient_closePromise = new WeakMap(), _IdaSessionClient_workspace = new WeakMap(), _IdaSessionClient_database = new WeakMap(), _IdaSessionClient_databaseCloseCompleted = new WeakMap(), _IdaSessionClient_openAttempted = new WeakMap(), _IdaSessionClient_openCompleted = new WeakMap(), _IdaSessionClient_ready = new WeakMap(), _IdaSessionClient_blockingSessions = new WeakMap(), _IdaSessionClient_openRejected = new WeakMap(), _IdaSessionClient_callGraphAdvertised = new WeakMap(), _IdaSessionClient_surveyAdvertised = new WeakMap(), _IdaSessionClient_initialIdentity = new WeakMap(), _IdaSessionClient_metadata = new WeakMap(), _IdaSessionClient_lifecycle = new WeakMap(), _IdaSessionClient_instances = new WeakSet(), _IdaSessionClient_execute = function _IdaSessionClient_execute(operation_1, parameters_1, options_1) {
    return __awaiter(this, arguments, void 0, function (operation, parameters, options, readyOnly) {
        var parsed, document, failureContext, before, runner, result, after, cause_1;
        if (readyOnly === void 0) { readyOnly = false; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _IdaSessionClient_closed, "f") || __classPrivateFieldGet(this, _IdaSessionClient_closing, "f"))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("IDA session is closing or closed; reopen the target."))];
                    if (wasCancelled(options))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    if (operation !== "health" && !isIdaOperation(operation))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("ida", operation, "This integration admits read-only analysis operations only."))];
                    if (operation !== "health" &&
                        !(0, IdaProviderCapabilities_js_1.idaProfileAdmits)(operation, this.config.mode))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("ida", operation, "This operation is available for the modern headless profile only."))];
                    if (operation === "procedure_callers" &&
                        (0, IdaConfiguration_js_1.idaProtocol)(this.config) !== "legacy")
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("ida", operation, "This upstream profile does not prove direct callers."))];
                    if (operation !== "health") {
                        parsed = (0, IdaInput_js_1.parseIdaInput)(operation, parameters);
                        if (!parsed.ok)
                            return [2 /*return*/, parsed];
                        parameters = parsed.value;
                    }
                    document = parameters.document;
                    if (document !== undefined &&
                        (typeof document !== "string" ||
                            (!(0, IdaWorkspace_js_1.sameIdaHostPath)(document, this.target.path) &&
                                (this.target.sourcePath === undefined ||
                                    !(0, IdaWorkspace_js_1.sameIdaHostPath)(document, this.target.sourcePath)))))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
                                {
                                    path: ["document"],
                                    reason: "invalid_value",
                                    expected: this.target.path,
                                    message: "IDA document must be the REA-bound target; omit document or use its admitted path.",
                                },
                            ]))];
                    failureContext = {
                        runner: undefined,
                        metadataBefore: undefined,
                        metadataAfter: undefined,
                        postOperationIdentityCheck: "not_attempted",
                        parameters: parameters,
                    };
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 7, , 8]);
                    if (!!readyOnly) return [3 /*break*/, 3];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_start).call(this, operation)];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3: return [4 /*yield*/, __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_observe).call(this, options)];
                case 4:
                    before = _a.sent();
                    failureContext.metadataBefore = before;
                    if (wasCancelled(options))
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
                    if (operation === "health")
                        return [2 /*return*/, __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_health).call(this, before)];
                    if (!isIdaOperation(operation))
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA operation changed after validation.");
                    runner = __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_runner).call(this, options);
                    failureContext.runner = runner;
                    return [4 /*yield*/, runner.run(operation, parameters)];
                case 5:
                    result = _a.sent();
                    if (wasCancelled(options))
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
                    failureContext.postOperationIdentityCheck = "started";
                    return [4 /*yield*/, __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_observe).call(this, options, function (observed) { return (failureContext.metadataAfter = observed); })];
                case 6:
                    after = _a.sent();
                    failureContext.postOperationIdentityCheck = "verified";
                    if (wasCancelled(options))
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, IdaProviderCapabilities_js_1.IDA_PROVIDER_IDENTITY, __assign(__assign(__assign(__assign({ rawResult: {
                                upstream: this.connection.serverInfo(),
                                metadata_before: before,
                                metadata_after: after,
                                observations: jsonValue_js_1.jsonValueSchema.parse(runner.raw),
                            }, limitations: __spreadArray(__spreadArray([], IdaProviderCapabilities_js_1.IDA_LIMITATIONS, true), runner.limitations, true) }, (runner.relationshipCoverage === undefined
                            ? {}
                            : { relationshipCoverage: runner.relationshipCoverage })), (runner.referencesTruncated !== undefined
                            ? { referencesTruncated: runner.referencesTruncated }
                            : {})), { locations: __spreadArray([
                                { kind: "artifact-path", path: this.target.path }
                            ], runner.locations, true) }), (this.profile === undefined
                            ? {}
                            : { analysisProfile: this.profile }))))];
                case 7:
                    cause_1 = _a.sent();
                    return [2 /*return*/, __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_failure).call(this, operation, cause_1, options, failureContext)];
                case 8: return [2 /*return*/];
            }
        });
    });
}, _IdaSessionClient_runner = function _IdaSessionClient_runner(options) {
    return new IdaOperationRunner_js_1.IdaOperationRunner(this.connection, (0, IdaConfiguration_js_1.idaProtocol)(this.config), __classPrivateFieldGet(this, _IdaSessionClient_database, "f"), {
        signal: options === null || options === void 0 ? void 0 : options.signal,
        selectorOrigin: options === null || options === void 0 ? void 0 : options.selectorOrigin,
        x86Only: (0, IdaCallGraph_js_1.isX86OnlyTarget)(this.target),
        callGraphAvailable: __classPrivateFieldGet(this, _IdaSessionClient_callGraphAdvertised, "f"),
        surveyAvailable: __classPrivateFieldGet(this, _IdaSessionClient_surveyAdvertised, "f"),
        admittedDocument: this.target.path,
    });
}, _IdaSessionClient_health = function _IdaSessionClient_health(metadata) {
    var _a;
    return (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
        ready: true,
        mode: this.config.mode,
        database: (_a = __classPrivateFieldGet(this, _IdaSessionClient_database, "f")) !== null && _a !== void 0 ? _a : null,
        upstream: this.connection.serverInfo(),
        metadata: metadata,
        lifecycle: __classPrivateFieldGet(this, _IdaSessionClient_lifecycle, "f"),
    }, IdaProviderCapabilities_js_1.IDA_PROVIDER_IDENTITY, __assign({ limitations: IdaProviderCapabilities_js_1.IDA_LIMITATIONS }, (this.profile === undefined
        ? {}
        : { analysisProfile: this.profile }))));
}, _IdaSessionClient_failure = function _IdaSessionClient_failure(operation, cause, options, context) {
    var _a;
    var failure;
    if (wasCancelled(options)) {
        failure = new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign({ cause: cause }, (cause instanceof analysisErrorBase_js_1.AnalysisError
            ? {
                capturedOutput: cause.capturedOutput,
                diagnostics: cause.diagnostics,
                partialObservation: cause.partialObservation,
                cleanup: (_a = cause.cleanup) !== null && _a !== void 0 ? _a : (cause.cleanupIncomplete
                    ? {
                        reason: cause.message,
                        resources: cause.cleanupResources,
                    }
                    : undefined),
            }
            : {})));
        if (cause instanceof analysisErrorBase_js_1.AnalysisError)
            failure
                .bindCleanupDependencies([cause])
                .bindCleanupResourceOwner(cause);
    }
    else if (cause instanceof providerAdapterError_js_1.ProviderAdapterError &&
        cause.operation === "transport")
        failure = new providerAdapterError_js_1.ProviderAdapterError("ida", operation, {
            cause: cause,
            capturedOutput: cause.capturedOutput,
            partialObservation: cause.partialObservation,
            cleanup: cause.cleanup,
            diagnostics: __assign(__assign({}, cause.diagnostics), { recovery: "Check the configured upstream MCP registration and selected target; see docs/ida-provider.md." }),
        });
    else if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        failure = cause;
    else if (cause instanceof zod_1.z.ZodError)
        failure = new analysisErrorCore_js_1.AnalysisOutputError(operation, "IDA MCP returned malformed or unsupported producer data: ".concat(cause.issues.map(function (issue) { return "".concat(issue.path.join(".") || "$", ": ").concat(issue.message); }).join("; ")), { cause: cause });
    else
        failure = new providerAdapterError_js_1.ProviderAdapterError("ida", operation, {
            cause: cause,
            diagnostics: {
                reason: cause instanceof Error ? cause.message : "Unknown upstream failure",
                recovery: "Check the configured upstream MCP registration and selected target; see docs/ida-provider.md.",
            },
        });
    // Only operation calls made after target identity/readiness validation can
    // become partial Evidence. The failing call itself is absent from `raw`
    // when its transport or MCP envelope could not be decoded.
    var runner = context.runner, metadataBefore = context.metadataBefore, metadataAfter = context.metadataAfter;
    if (runner !== undefined &&
        runner.raw.length > 0 &&
        metadataBefore !== undefined) {
        var observations = jsonValue_js_1.jsonValueSchema.parse(runner.raw);
        var upstream = this.connection.serverInfo();
        var binding = context.postOperationIdentityCheck !== "verified"
            ? {
                status: "not_verified",
                reason: cause instanceof Error
                    ? cause.message
                    : "Post-operation target identity was not observed.",
            }
            : { status: "verified" };
        failure.retainPartialObservation((0, evidence_js_1.createEvidence)(this.target, IdaProviderCapabilities_js_1.IDA_PROVIDER_IDENTITY, {
            predicateType: "analysis-observation",
            operation: operation,
            parameters: context.parameters,
            result: __assign({ status: "partial", failed_operation: operation, observations: observations, metadata_before: metadataBefore, target_binding: binding }, (metadataAfter === undefined
                ? {}
                : { metadata_after: metadataAfter })),
            rawResult: __assign(__assign({ upstream: upstream, observations: observations, metadata_before: metadataBefore }, (metadataAfter === undefined
                ? {}
                : { metadata_after: metadataAfter })), { post_operation_identity_check: context.postOperationIdentityCheck }),
            confidence: "observed",
            authority: "external-service",
            limitations: __spreadArray(__spreadArray(__spreadArray([], IdaProviderCapabilities_js_1.IDA_LIMITATIONS, true), runner.limitations, true), [
                "The requested IDA operation failed after these completed upstream replies; the partial Evidence does not establish a complete result.",
                "Replies are bound to the selected target only by the pre-operation identity check unless post_operation_identity_check is verified.",
            ], false),
            locations: __spreadArray([
                { kind: "artifact-path", path: this.target.path }
            ], runner.locations, true),
        }));
    }
    return (0, result_js_1.err)(failure);
}, _IdaSessionClient_start = function _IdaSessionClient_start(operation) {
    return __awaiter(this, void 0, void 0, function () {
        var cause_2, options, failure;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    __classPrivateFieldSet(this, _IdaSessionClient_startup, (_a = __classPrivateFieldGet(this, _IdaSessionClient_startup, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_initialize).call(this), "f");
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _IdaSessionClient_startup, "f")];
                case 2:
                    _b.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_2 = _b.sent();
                    if (!(cause_2 instanceof analysisErrorCore_js_1.AnalysisTimeoutError) &&
                        !(cause_2 instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError) &&
                        !(cause_2 instanceof providerAdapterError_js_1.ProviderAdapterError))
                        throw cause_2;
                    // Transport adapters already receive caller attribution in #failure.
                    if (cause_2 instanceof providerAdapterError_js_1.ProviderAdapterError &&
                        cause_2.operation === "transport")
                        throw cause_2;
                    options = __assign(__assign(__assign({ cause: cause_2, capturedOutput: cause_2.capturedOutput, partialObservation: cause_2.partialObservation, cleanup: cause_2.cleanup }, (cause_2.userMessage === undefined
                        ? {}
                        : { userMessage: cause_2.userMessage })), (cause_2.remediationAction === undefined
                        ? {}
                        : { remediationAction: cause_2.remediationAction })), { diagnostics: __assign(__assign({}, cause_2.diagnostics), { startup_operation: cause_2.operation }) });
                    failure = cause_2 instanceof analysisErrorCore_js_1.AnalysisTimeoutError
                        ? new analysisErrorCore_js_1.AnalysisTimeoutError(operation, cause_2.timeoutMs, options)
                        : cause_2 instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError
                            ? new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, cause_2.resource, cause_2.reason, cause_2.reportedLimits, __assign(__assign({}, options), (cause_2.retryable === undefined
                                ? {}
                                : { retryable: cause_2.retryable })))
                            : new providerAdapterError_js_1.ProviderAdapterError(cause_2.providerId, operation, options);
                    throw failure
                        .bindCleanupDependencies([cause_2])
                        .bindCleanupResourceOwner(cause_2);
                case 4: return [2 /*return*/];
            }
        });
    });
}, _IdaSessionClient_initialize = function _IdaSessionClient_initialize() {
    return __awaiter(this, void 0, void 0, function () {
        var tools, _a, expected, missing, summary, _b, raw, opened_1, inventory, _c, _d, workspace_1, entry;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    _a = Set.bind;
                    return [4 /*yield*/, this.connection.connect()];
                case 1:
                    tools = new (_a.apply(Set, [void 0, _e.sent()]))();
                    __classPrivateFieldSet(this, _IdaSessionClient_callGraphAdvertised, tools.has("callgraph"), "f");
                    __classPrivateFieldSet(this, _IdaSessionClient_surveyAdvertised, tools.has("survey_binary"), "f");
                    expected = this.config.protocol === "native"
                        ? IdaNativeProtocol_js_1.nativeTools
                        : this.config.mode === "attached"
                            ? legacyTools
                            : modernTools;
                    missing = expected.filter(function (name) { return !tools.has(name); });
                    if (missing.length > 0) {
                        summary = "IDA MCP ".concat(this.config.protocol === "native" ? "native attached" : this.config.mode, " compatibility profile is missing tools: ").concat(missing.join(", "), ". Native attached mode requires the native IDA MCP tool catalog; legacy attached mode requires the legacy 1.4 profile; headless mode requires the database supervisor profile. See docs/ida-provider.md.");
                        // The caller cannot act on a profile mismatch it never sees, so the
                        // missing names travel as adapter diagnostics rather than a bare message.
                        throw new providerAdapterError_js_1.ProviderAdapterError("ida", "initialize", {
                            userMessage: summary,
                            diagnostics: {
                                reason: summary,
                                mode: this.config.mode,
                                expected_profile: this.config.protocol === "native"
                                    ? "native"
                                    : this.config.mode === "attached"
                                        ? "legacy-1.4"
                                        : "database-supervisor",
                                missing_tools: __spreadArray([], missing, true),
                                recovery: "Install an IDA MCP build that serves the selected profile; see docs/ida-provider.md.",
                            },
                        });
                    }
                    if (!(this.config.mode === "headless")) return [3 /*break*/, 6];
                    _b = [this, _IdaSessionClient_workspace];
                    return [4 /*yield*/, IdaWorkspace_js_1.IdaWorkspace.allocate(this.target, this.config.workspaceRoot)];
                case 2:
                    __classPrivateFieldSet.apply(void 0, _b.concat([_e.sent(), "f"]));
                    return [4 /*yield*/, __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f").copyInput()];
                case 3:
                    _e.sent();
                    __classPrivateFieldSet(this, _IdaSessionClient_openAttempted, true, "f");
                    return [4 /*yield*/, this.connection.call("idb_open", {
                            input_path: __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f").inputPath,
                            mode: "force_headless",
                            run_auto_analysis: true,
                            build_caches: true,
                            init_hexrays: true,
                            preferred_session_id: __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f").sessionId,
                        })];
                case 4:
                    raw = _e.sent();
                    __classPrivateFieldSet(this, _IdaSessionClient_openCompleted, true, "f");
                    // A completed but malformed/positive open may still own a live Worker.
                    // Only an explicit producer rejection keeps the old no-worker branch.
                    __classPrivateFieldSet(this, _IdaSessionClient_openRejected, IdaProtocolValues_js_1.rejectedOpenDatabaseSchema.safeParse(raw).success, "f");
                    __classPrivateFieldGet(this, _IdaSessionClient_lifecycle, "f").push(raw);
                    opened_1 = IdaProtocolValues_js_1.openDatabaseSchema.parse(raw);
                    if (!(0, IdaWorkspace_js_1.sameIdaHostPath)(opened_1.session.input_path, __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f").inputPath))
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA opened a different input than the private admitted target copy.");
                    if (opened_1.session.session_id !== __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f").sessionId)
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA returned an adopted or unexpected session instead of the requested private worker.");
                    _d = (_c = IdaProtocolValues_js_1.databaseListSchema).parse;
                    return [4 /*yield*/, this.connection.call("idb_list", {})];
                case 5:
                    inventory = _d.apply(_c, [_e.sent()]);
                    __classPrivateFieldGet(this, _IdaSessionClient_lifecycle, "f").push(jsonValue_js_1.jsonValueSchema.parse(inventory));
                    workspace_1 = __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f");
                    __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_recordBlockingSessions).call(this, inventory.sessions.filter(function (entry) {
                        return entry.session_id === workspace_1.sessionId ||
                            (0, IdaWorkspace_js_1.sameIdaHostPath)(entry.input_path, workspace_1.inputPath);
                    }));
                    entry = inventory.sessions.find(function (_a) {
                        var session_id = _a.session_id;
                        return session_id === opened_1.session.session_id;
                    });
                    if ((entry === null || entry === void 0 ? void 0 : entry.owned) !== true ||
                        entry.backend !== "worker" ||
                        entry.is_active !== true ||
                        !(0, IdaWorkspace_js_1.sameIdaHostPath)(entry.input_path, __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f").inputPath))
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA did not return an active owned headless worker for the private input copy.");
                    __classPrivateFieldSet(this, _IdaSessionClient_database, opened_1.session.session_id, "f");
                    _e.label = 6;
                case 6:
                    __classPrivateFieldSet(this, _IdaSessionClient_ready, true, "f");
                    return [2 /*return*/];
            }
        });
    });
}, _IdaSessionClient_nativeMetadata = function _IdaSessionClient_nativeMetadata() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            if (this.connection.readResource === undefined)
                throw new analysisErrorCore_js_1.AnalysisProtocolError("Native IDA MCP requires resources/read for recorded input metadata.");
            return [2 /*return*/, this.connection.readResource("ida://idb/metadata")];
        });
    });
}, _IdaSessionClient_observe = function _IdaSessionClient_observe(options, onObserved) {
    return __awaiter(this, void 0, void 0, function () {
        var identity, raw, _a, metadata, raw, metadata, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (!(this.config.mode === "attached")) return [3 /*break*/, 5];
                    if (!(this.config.protocol === "native")) return [3 /*break*/, 2];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_nativeMetadata).call(this)];
                case 1:
                    _a = _c.sent();
                    return [3 /*break*/, 4];
                case 2: return [4 /*yield*/, this.connection.call("get_metadata", {})];
                case 3:
                    _a = _c.sent();
                    _c.label = 4;
                case 4:
                    raw = _a;
                    metadata = IdaProtocolValues_js_1.legacyMetadataSchema.parse(raw);
                    __classPrivateFieldSet(this, _IdaSessionClient_metadata, raw, "f");
                    onObserved === null || onObserved === void 0 ? void 0 : onObserved(raw);
                    if (metadata.sha256.toLowerCase() !== this.target.sha256.toLowerCase())
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("The attached IDA input SHA-256 does not match the selected target ".concat(this.target.path, "; open that target in IDA or use headless mode."));
                    identity = JSON.stringify([
                        metadata.path,
                        metadata.sha256.toLowerCase(),
                        metadata.base,
                    ]);
                    return [3 /*break*/, 9];
                case 5:
                    if (__classPrivateFieldGet(this, _IdaSessionClient_database, "f") === undefined || __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f") === undefined)
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA headless session has no database binding.");
                    return [4 /*yield*/, (0, IdaBusyHealth_js_1.readSettledHealth)(this.connection, {
                            database: __classPrivateFieldGet(this, _IdaSessionClient_database, "f"),
                            timeoutMs: this.config.timeoutMs,
                            signal: options === null || options === void 0 ? void 0 : options.signal,
                        })];
                case 6:
                    raw = _c.sent();
                    metadata = IdaProtocolValues_js_1.modernHealthSchema.parse(raw);
                    __classPrivateFieldSet(this, _IdaSessionClient_metadata, raw, "f");
                    onObserved === null || onObserved === void 0 ? void 0 : onObserved(raw);
                    _b = !(0, IdaWorkspace_js_1.sameIdaHostPath)(metadata.input_path, __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f").inputPath);
                    if (_b) return [3 /*break*/, 8];
                    return [4 /*yield*/, (0, IdaWorkspace_js_1.idaFileDigest)(__classPrivateFieldGet(this, _IdaSessionClient_workspace, "f").inputPath)];
                case 7:
                    _b = (_c.sent()) !==
                        __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f").inputSha256;
                    _c.label = 8;
                case 8:
                    if (_b)
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA headless input identity changed after target admission.");
                    if (metadata.auto_analysis_ready !== true)
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA auto-analysis is incomplete or readiness is unknown; retry after analysis completes.");
                    identity = JSON.stringify([
                        __classPrivateFieldGet(this, _IdaSessionClient_database, "f"),
                        metadata.input_path,
                        metadata.idb_path,
                        metadata.imagebase,
                    ]);
                    _c.label = 9;
                case 9:
                    if (__classPrivateFieldGet(this, _IdaSessionClient_initialIdentity, "f") !== undefined &&
                        identity !== __classPrivateFieldGet(this, _IdaSessionClient_initialIdentity, "f"))
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("The attached IDA target or image base changed during the REA session; reopen the target.");
                    __classPrivateFieldSet(this, _IdaSessionClient_initialIdentity, identity, "f");
                    return [2 /*return*/, __classPrivateFieldGet(this, _IdaSessionClient_metadata, "f")];
            }
        });
    });
}, _IdaSessionClient_unreleasedSessions = function _IdaSessionClient_unreleasedSessions() {
    if (__classPrivateFieldGet(this, _IdaSessionClient_blockingSessions, "f") !== undefined)
        return __classPrivateFieldGet(this, _IdaSessionClient_blockingSessions, "f");
    if (!__classPrivateFieldGet(this, _IdaSessionClient_openAttempted, "f") ||
        __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f") === undefined ||
        __classPrivateFieldGet(this, _IdaSessionClient_openRejected, "f"))
        return undefined;
    return __classPrivateFieldGet(this, _IdaSessionClient_databaseCloseCompleted, "f")
        ? []
        : [
            {
                session_id: __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f").sessionId,
                backend: "worker",
                owned: null,
                input_path: null,
                is_active: null,
            },
        ];
}, _IdaSessionClient_forgetReleasedSession = function _IdaSessionClient_forgetReleasedSession(sessionId) {
    var _a;
    var remaining = (_a = __classPrivateFieldGet(this, _IdaSessionClient_blockingSessions, "f")) === null || _a === void 0 ? void 0 : _a.filter(function (_a) {
        var session_id = _a.session_id;
        return session_id !== sessionId;
    });
    __classPrivateFieldSet(this, _IdaSessionClient_blockingSessions, remaining !== undefined && remaining.length > 0 ? remaining : undefined, "f");
}, _IdaSessionClient_recordBlockingSessions = function _IdaSessionClient_recordBlockingSessions(entries) {
    __classPrivateFieldSet(this, _IdaSessionClient_blockingSessions, entries.length > 0
        ? entries.map(function (_a) {
            var session_id = _a.session_id, backend = _a.backend, owned = _a.owned, input_path = _a.input_path, is_active = _a.is_active;
            return ({
                session_id: session_id,
                backend: backend,
                owned: owned,
                input_path: input_path,
                is_active: is_active,
            });
        })
        : undefined, "f");
    return entries.length > 0;
}, _IdaSessionClient_closeDatabase = function _IdaSessionClient_closeDatabase(database) {
    return __awaiter(this, void 0, void 0, function () {
        var response, closed;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, this.connection.call("idb_close", {
                        database: database,
                        save: false,
                    })];
                case 1:
                    response = _a.sent();
                    closed = IdaProtocolValues_js_1.closeDatabaseSchema.safeParse(response);
                    if (!closed.success) {
                        if (!(0, IdaProtocolValues_js_1.absentDatabaseCloseSchema)(database).safeParse(response).success)
                            throw closed.error;
                        return [2 /*return*/];
                    }
                    if (closed.data.session_id !== database ||
                        closed.data.saved === true ||
                        closed.data.owned !== true ||
                        closed.data.backend !== "worker")
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA database close did not confirm the requested owned, unsaved session release.");
                    return [2 /*return*/];
            }
        });
    });
}, _IdaSessionClient_closeOnce = function _IdaSessionClient_closeOnce() {
    return __awaiter(this, void 0, void 0, function () {
        var inventory, _a, _b, workspace_2, blocked, inventory, _c, _d, remaining, cause_3;
        var _this = this;
        var _e, _f, _g, _h;
        return __generator(this, function (_j) {
            switch (_j.label) {
                case 0:
                    __classPrivateFieldSet(this, _IdaSessionClient_closing, true, "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _IdaSessionClient_tail, "f")];
                case 1:
                    _j.sent();
                    if (__classPrivateFieldGet(this, _IdaSessionClient_closed, "f"))
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    _j.label = 2;
                case 2:
                    _j.trys.push([2, 12, , 13]);
                    if (!(__classPrivateFieldGet(this, _IdaSessionClient_workspace, "f") !== undefined && __classPrivateFieldGet(this, _IdaSessionClient_openAttempted, "f"))) return [3 /*break*/, 9];
                    if (!(__classPrivateFieldGet(this, _IdaSessionClient_database, "f") === undefined)) return [3 /*break*/, 4];
                    _b = (_a = IdaProtocolValues_js_1.databaseListSchema).parse;
                    return [4 /*yield*/, this.connection.call("idb_list", {})];
                case 3:
                    inventory = _b.apply(_a, [_j.sent()]);
                    workspace_2 = __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f");
                    __classPrivateFieldSet(this, _IdaSessionClient_database, (_e = inventory.sessions.find(function (entry) {
                        return entry.owned &&
                            entry.backend === "worker" &&
                            entry.session_id === workspace_2.sessionId &&
                            (0, IdaWorkspace_js_1.sameIdaHostPath)(entry.input_path, workspace_2.inputPath);
                    })) === null || _e === void 0 ? void 0 : _e.session_id, "f");
                    blocked = __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_recordBlockingSessions).call(this, inventory.sessions.filter(function (entry) {
                        return entry.session_id === workspace_2.sessionId ||
                            (0, IdaWorkspace_js_1.sameIdaHostPath)(entry.input_path, workspace_2.inputPath);
                    }));
                    if (__classPrivateFieldGet(this, _IdaSessionClient_database, "f") === undefined && blocked)
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("A registered session still matches the requested ID or private input without a verified private worker binding; the workspace was retained.");
                    if (__classPrivateFieldGet(this, _IdaSessionClient_database, "f") === undefined &&
                        __classPrivateFieldGet(this, _IdaSessionClient_openCompleted, "f") &&
                        !__classPrivateFieldGet(this, _IdaSessionClient_openRejected, "f"))
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA open returned without a verified private worker binding. An empty session inventory does not prove that its Worker exited; the private workspace was retained.");
                    _j.label = 4;
                case 4:
                    if (!(__classPrivateFieldGet(this, _IdaSessionClient_database, "f") !== undefined)) return [3 /*break*/, 8];
                    if (!!__classPrivateFieldGet(this, _IdaSessionClient_databaseCloseCompleted, "f")) return [3 /*break*/, 6];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_closeDatabase).call(this, __classPrivateFieldGet(this, _IdaSessionClient_database, "f"))];
                case 5:
                    _j.sent();
                    __classPrivateFieldSet(this, _IdaSessionClient_databaseCloseCompleted, true, "f");
                    __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_forgetReleasedSession).call(this, __classPrivateFieldGet(this, _IdaSessionClient_database, "f"));
                    _j.label = 6;
                case 6:
                    _d = (_c = IdaProtocolValues_js_1.databaseListSchema).parse;
                    return [4 /*yield*/, this.connection.call("idb_list", {})];
                case 7:
                    inventory = _d.apply(_c, [_j.sent()]);
                    remaining = inventory.sessions.filter(function (entry) {
                        var _a, _b;
                        return entry.session_id === __classPrivateFieldGet(_this, _IdaSessionClient_database, "f") ||
                            (0, IdaWorkspace_js_1.sameIdaHostPath)(entry.input_path, (_b = (_a = __classPrivateFieldGet(_this, _IdaSessionClient_workspace, "f")) === null || _a === void 0 ? void 0 : _a.inputPath) !== null && _b !== void 0 ? _b : "");
                    });
                    if (__classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_recordBlockingSessions).call(this, remaining))
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA worker remains registered after close.");
                    __classPrivateFieldSet(this, _IdaSessionClient_database, undefined, "f");
                    _j.label = 8;
                case 8:
                    if (!__classPrivateFieldGet(this, _IdaSessionClient_openCompleted, "f"))
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA database open did not return a completed response. Worker inventory cannot prove that the request has stopped; the private workspace was retained.");
                    __classPrivateFieldSet(this, _IdaSessionClient_openAttempted, false, "f");
                    _j.label = 9;
                case 9: return [4 /*yield*/, this.connection.close()];
                case 10:
                    _j.sent();
                    return [4 /*yield*/, ((_f = __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f")) === null || _f === void 0 ? void 0 : _f.remove())];
                case 11:
                    _j.sent();
                    __classPrivateFieldSet(this, _IdaSessionClient_closed, true, "f");
                    return [2 /*return*/, (0, result_js_1.ok)(null)];
                case 12:
                    cause_3 = _j.sent();
                    this.connection.detach();
                    return [2 /*return*/, (0, result_js_1.err)(new IdaCleanupError((_h = (_g = __classPrivateFieldGet(this, _IdaSessionClient_workspace, "f")) === null || _g === void 0 ? void 0 : _g.directory) !== null && _h !== void 0 ? _h : "IDA MCP connection", cause_3, __classPrivateFieldGet(this, _IdaSessionClient_instances, "m", _IdaSessionClient_unreleasedSessions).call(this)))];
                case 13: return [2 /*return*/];
            }
        });
    });
};
