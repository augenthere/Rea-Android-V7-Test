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
exports.confirmExternalApplicationExit = exports.cleanupHopperSession = void 0;
var hopperErrors_js_1 = require("../domain/hopperErrors.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var ProcessOwnershipObservation_js_1 = require("../process/ProcessOwnershipObservation.js");
var HopperDiagnostics_js_1 = require("./HopperDiagnostics.js");
var HopperSessionValues_js_1 = require("./HopperSessionValues.js");
/** Close Hopper phases and retain every resource whose cleanup is unverified. */
var cleanupHopperSession = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var state, resource, launch, cause_1;
    var _a, _b, _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                state = {
                    issues: [],
                    resources: new Set(),
                    cleanupResult: undefined,
                    processStopped: input.resources.processSupervisor === undefined,
                };
                return [4 /*yield*/, (0, exports.confirmExternalApplicationExit)(input.resources, input.socket, input.releaseTransport)];
            case 1:
                _f.sent();
                return [4 /*yield*/, report(input.progress, 0, input.retainDocument &&
                        ((_a = input.resources.launch) === null || _a === void 0 ? void 0 : _a.preparedImagePath) === undefined
                        ? "detaching REA from the Hopper document"
                        : "requesting Hopper document shutdown")];
            case 2:
                _f.sent();
                return [4 /*yield*/, requestShutdown(input, state)];
            case 3:
                _f.sent();
                return [4 /*yield*/, report(input.progress, 0.35, "releasing Hopper bridge transport")];
            case 4:
                _f.sent();
                if (input.resources.shutdownConfirmed ||
                    ((_b = input.resources.launch) === null || _b === void 0 ? void 0 : _b.providerLifetime) !== "external-application")
                    input.releaseTransport(input.socket);
                return [4 /*yield*/, stopProcess(input, state)];
            case 5:
                _f.sent();
                // A late authenticated application may exit while shutdown is in flight.
                return [4 /*yield*/, (0, exports.confirmExternalApplicationExit)(input.resources, input.socket, input.releaseTransport)];
            case 6:
                // A late authenticated application may exit while shutdown is in flight.
                _f.sent();
                recordUnconfirmedDocument(input, state);
                return [4 /*yield*/, report(input.progress, 0.75, "removing Hopper private runtime files")];
            case 7:
                _f.sent();
                if (!(input.resources.runtimeRoot !== undefined &&
                    (!state.processStopped ||
                        (!input.resources.shutdownConfirmed &&
                            (((_c = input.resources.launch) === null || _c === void 0 ? void 0 : _c.preparedImagePath) !== undefined ||
                                ((_d = input.resources.launch) === null || _d === void 0 ? void 0 : _d.providerLifetime) === "external-application"))))) return [3 /*break*/, 8];
                resource = input.resources.runtimeRoot.path;
                state.resources.add(resource);
                state.issues.push({
                    resource: resource,
                    reason: "Private runtime retained because process or native document closure was not confirmed",
                });
                return [3 /*break*/, 10];
            case 8: return [4 /*yield*/, closeRuntimeRoot(input, state)];
            case 9:
                _f.sent();
                _f.label = 10;
            case 10:
                if (!(state.processStopped && input.resources.shutdownConfirmed)) return [3 /*break*/, 14];
                launch = input.resources.launch;
                _f.label = 11;
            case 11:
                _f.trys.push([11, 13, , 14]);
                return [4 /*yield*/, ((_e = launch === null || launch === void 0 ? void 0 : launch.releaseLease) === null || _e === void 0 ? void 0 : _e.call(launch))];
            case 12:
                _f.sent();
                input.resources.launch = undefined;
                return [3 /*break*/, 14];
            case 13:
                cause_1 = _f.sent();
                state.resources.add("hopper-lease");
                state.issues.push({
                    resource: "hopper-lease",
                    reason: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                });
                return [3 /*break*/, 14];
            case 14: return [2 /*return*/, cleanupOutcome(input, state)];
        }
    });
}); };
exports.cleanupHopperSession = cleanupHopperSession;
var confirmExternalApplicationExit = function (resources_1, socket_1, releaseTransport_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([resources_1, socket_1, releaseTransport_1], args_1, true), void 0, function (resources, socket, releaseTransport, observeExit) {
        var application;
        var _a;
        if (observeExit === void 0) { observeExit = ProcessOwnershipObservation_js_1.observeProcessStartIdentityExit; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    application = resources.externalApplication;
                    if (resources.shutdownConfirmed ||
                        ((_a = resources.launch) === null || _a === void 0 ? void 0 : _a.providerLifetime) !== "external-application" ||
                        (application === null || application === void 0 ? void 0 : application.identity.state) !== "readable")
                        return [2 /*return*/];
                    return [4 /*yield*/, observeExit(application.pid, application.identity.identity)];
                case 1:
                    if ((_b.sent()) ===
                        "exited") {
                        resources.shutdownConfirmed = true;
                        releaseTransport(socket);
                    }
                    return [2 /*return*/];
            }
        });
    });
};
exports.confirmExternalApplicationExit = confirmExternalApplicationExit;
var requestShutdown = function (input, state) { return __awaiter(void 0, void 0, void 0, function () {
    var method, shutdown, _a, _b;
    var _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                if (input.resources.shutdownConfirmed ||
                    input.socket === undefined ||
                    input.socket.destroyed ||
                    input.activeRequest !== null) {
                    if (input.activeRequest !== null)
                        input.logger.warn({
                            method: input.activeRequest.operation,
                            callerState: input.activeRequest.callerState,
                        }, "Hopper shutdown skipped because a bridge operation remained active");
                    return [2 /*return*/];
                }
                method = (input.retainDocument &&
                    ((_c = input.resources.launch) === null || _c === void 0 ? void 0 : _c.preparedImagePath) === undefined) ||
                    ((_d = input.resources.launch) === null || _d === void 0 ? void 0 : _d.shutdownMode) === "process-cleanup"
                    ? "shutdown"
                    : "shutdown_document";
                return [4 /*yield*/, input
                        .request(method)
                        .catch(function (cause) { return (0, result_js_1.err)(shutdownRequestFailure(method, cause)); })];
            case 1:
                shutdown = _f.sent();
                if (!(shutdown.ok &&
                    (0, HopperSessionValues_js_1.isHopperCleanupRequired)(shutdown.value) &&
                    ((_e = input.resources.launch) === null || _e === void 0 ? void 0 : _e.shutdownMode) === "process-cleanup")) return [3 /*break*/, 5];
                _a = state;
                return [4 /*yield*/, input.resources.launch
                        .cleanup()
                        .catch(HopperDiagnostics_js_1.providerCleanupFailure)];
            case 2:
                _a.cleanupResult = _f.sent();
                if (!!state.cleanupResult.cleaned) return [3 /*break*/, 4];
                _b = input.resources;
                return [4 /*yield*/, fallbackDocumentShutdown(input)];
            case 3:
                _b.shutdownConfirmed = _f.sent();
                _f.label = 4;
            case 4: return [3 /*break*/, 6];
            case 5:
                if (shutdown.ok) {
                    input.resources.shutdownConfirmed = (0, HopperSessionValues_js_1.isHopperShutdownAcknowledgement)(shutdown.value);
                }
                _f.label = 6;
            case 6:
                if (!shutdown.ok ||
                    (!input.resources.shutdownConfirmed && state.cleanupResult === undefined))
                    input.logger.warn(__assign({ status: shutdown.ok ? "invalid-acknowledgement" : "failed" }, (shutdown.ok ? {} : shutdownFailureDetails(shutdown.error))), "Hopper document shutdown was not confirmed");
                return [2 /*return*/];
        }
    });
}); };
var fallbackDocumentShutdown = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var fallback, confirmed;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, input
                    .request("shutdown_document")
                    .catch(function (cause) {
                    return (0, result_js_1.err)(shutdownRequestFailure("shutdown_document", cause));
                })];
            case 1:
                fallback = _a.sent();
                confirmed = fallback.ok && (0, HopperSessionValues_js_1.isHopperShutdownAcknowledgement)(fallback.value);
                if (!confirmed)
                    input.logger.warn(__assign({ status: fallback.ok ? "invalid-acknowledgement" : "failed" }, (fallback.ok ? {} : shutdownFailureDetails(fallback.error))), "Hopper document shutdown fallback was not confirmed");
                return [2 /*return*/, confirmed];
        }
    });
}); };
var shutdownRequestFailure = function (operation, cause) {
    return new hopperErrors_js_1.HopperProcessError(null, { operation: operation, cause: cause });
};
var shutdownFailureDetails = function (error) { return (__assign(__assign(__assign({ errorTag: error._tag }, (error instanceof hopperErrors_js_1.HopperProcessError && error.operation !== undefined
    ? { operation: error.operation }
    : {})), (error instanceof hopperErrors_js_1.HopperProcessError && error.requestId !== undefined
    ? { requestId: error.requestId }
    : {})), (error.cause === undefined
    ? {}
    : { failure_cause: describeFailureCause(error.cause) }))); };
var describeFailureCause = function (cause) {
    if (cause instanceof Error) {
        var code = "code" in cause ? cause.code : undefined;
        return __assign({ name: cause.name, message: cause.message }, (typeof code === "string" ||
            (typeof code === "number" && Number.isFinite(code))
            ? { code: code }
            : {}));
    }
    if (typeof cause === "string")
        return { type: "string", message: cause };
    if (cause === null ||
        typeof cause === "boolean" ||
        (typeof cause === "number" && Number.isFinite(cause)))
        return { type: cause === null ? "null" : typeof cause, value: cause };
    return { type: typeof cause };
};
var stopProcess = function (input, state) { return __awaiter(void 0, void 0, void 0, function () {
    var supervisor, stopped, diagnostic, processGroupId, resource;
    var _a, _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                supervisor = input.resources.processSupervisor;
                if (supervisor === undefined)
                    return [2 /*return*/];
                return [4 /*yield*/, supervisor.stop(state.cleanupResult === undefined
                        ? {}
                        : { cleanupResult: state.cleanupResult })];
            case 1:
                stopped = _d.sent();
                diagnostic = (0, HopperDiagnostics_js_1.createOwnedHopperShutdownDiagnostic)(supervisor.launch, stopped, state.cleanupResult);
                try {
                    (_a = input.onDiagnostic) === null || _a === void 0 ? void 0 : _a.call(input, diagnostic);
                }
                catch (cause) {
                    // Diagnostic consumers cannot change the already-observed cleanup result.
                    void cause;
                }
                input.logger.info(diagnostic, "Owned Hopper launcher shutdown completed");
                if (stopped.status !== "incomplete") {
                    if (((_b = input.resources.launch) === null || _b === void 0 ? void 0 : _b.providerLifetime) === "launcher-process" &&
                        stopped.status !== "not-owned")
                        input.resources.shutdownConfirmed = true;
                    state.processStopped = true;
                    input.resources.processSupervisor = undefined;
                    return [2 /*return*/];
                }
                processGroupId = (_c = supervisor.launch.ownership) === null || _c === void 0 ? void 0 : _c.processGroupId;
                resource = processGroupId === undefined
                    ? "hopper-process"
                    : "process-group:".concat(String(processGroupId));
                state.resources.add(resource);
                state.issues.push({ resource: resource, reason: stopped.reason });
                input.logger.warn({ reason: stopped.reason }, "Owned launcher cleanup failed closed");
                return [2 /*return*/];
        }
    });
}); };
var recordUnconfirmedDocument = function (input, state) {
    var _a;
    if (input.socket === undefined &&
        state.processStopped &&
        ((_a = input.resources.launch) === null || _a === void 0 ? void 0 : _a.providerLifetime) === "launcher-process") {
        // Startup never connected a document; the verified provider lifetime ended.
        input.resources.shutdownConfirmed = true;
    }
    if ((input.socket === undefined && input.resources.launch === undefined) ||
        input.resources.shutdownConfirmed)
        return;
    state.resources.add("hopper-document");
    state.issues.push({
        resource: "hopper-document",
        reason: input.activeRequest === null
            ? "authenticated shutdown acknowledgement was not observed"
            : "bridge operation ".concat(input.activeRequest.operation, " remained active after caller ").concat(input.activeRequest.callerState),
    });
};
var closeRuntimeRoot = function (input, state) { return __awaiter(void 0, void 0, void 0, function () {
    var runtimeRoot, cause_2, resource;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                runtimeRoot = input.resources.runtimeRoot;
                _b.label = 1;
            case 1:
                _b.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (runtimeRoot === null || runtimeRoot === void 0 ? void 0 : runtimeRoot.close())];
            case 2:
                _b.sent();
                input.resources.runtimeRoot = undefined;
                return [3 /*break*/, 4];
            case 3:
                cause_2 = _b.sent();
                resource = (_a = runtimeRoot === null || runtimeRoot === void 0 ? void 0 : runtimeRoot.path) !== null && _a !== void 0 ? _a : "hopper-runtime-root";
                state.resources.add(resource);
                state.issues.push({
                    resource: resource,
                    reason: cause_2 instanceof Error
                        ? cause_2.message
                        : "private runtime root cleanup failed",
                });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); };
var cleanupOutcome = function (input, state) {
    if (state.issues.length === 0)
        return (0, result_js_1.ok)(null);
    return (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError("hopper", __spreadArray([], state.resources, true), __assign(__assign(__assign({ issues: cleanupIssueDetails(state.issues) }, (input.resources.runtimeRoot === undefined
        ? {}
        : { runtime_root: input.resources.runtimeRoot.path })), (input.activeRequest === null
        ? {}
        : { active_request: activityDetails(input.activeRequest) })), (state.resources.has("hopper-document")
        ? {
            authenticated_application: input.resources.externalApplication === undefined
                ? "not_observed"
                : input.resources.externalApplication.identity.state,
        }
        : {})), state.resources.has("hopper-document")
        ? {
            remediationAction: "Export the Evidence bundle before close_binary clears session records. Let Hopper finish initial analysis or complete its pending dialog, then retry close_binary on this connection so REA can authenticate and close the retained document. If no matching bridge becomes available, manually close the reported document in Hopper, then restart the MCP connection. A helper exit or open:false does not establish that retained cleanup is complete.",
        }
        : undefined));
};
var cleanupIssueDetails = function (issues) {
    return issues.map(function (issue) { return ({
        resource: issue.resource,
        reason: issue.reason,
    }); });
};
var activityDetails = function (activity) { return ({
    request_id: activity.requestId,
    operation: activity.operation,
    elapsed_ms: activity.elapsedMs,
    caller_state: activity.callerState,
    queued_requests: activity.queuedRequests,
}); };
var report = function (progress, completed, message) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: 
            // best-effort cleanup: progress reporting must not fail session cleanup.
            return [4 /*yield*/, (progress === null || progress === void 0 ? void 0 : progress.report({
                    phase: "hopper_cleanup",
                    completed: completed,
                    total: 1,
                    message: message,
                }).catch(function () { return undefined; }))];
            case 1:
                // best-effort cleanup: progress reporting must not fail session cleanup.
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
