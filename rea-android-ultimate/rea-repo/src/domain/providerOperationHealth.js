"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sharedProviderFailureStage = exports.providerRetryAction = exports.PROVIDER_FAILURE_STAGES = exports.PROVIDER_RETRY_ACTIONS = exports.PROVIDER_OPERATION_STATES = void 0;
/** Caller-visible operational state for one provider bridge. */
exports.PROVIDER_OPERATION_STATES = [
    "idle",
    "busy",
    "exited",
    "unreachable",
    "not_started",
    "unknown",
];
/** What the caller should do next for this provider state. */
exports.PROVIDER_RETRY_ACTIONS = [
    "retry",
    "wait",
    "restart_provider",
    "unknown",
];
/** Stage that was in progress when the provider operation failed. */
exports.PROVIDER_FAILURE_STAGES = [
    "launch",
    "connection",
    "analysis",
    "decompilation",
    "unknown",
];
/**
 * Choose a recovery action from the observed state.
 * Startup failures keep their existing install or configuration guidance.
 */
var providerRetryAction = function (state, startupFailure) {
    if (startupFailure === void 0) { startupFailure = false; }
    if (state === "idle")
        return null;
    if (startupFailure && state === "exited")
        return "retry";
    switch (state) {
        case "busy":
            return "wait";
        case "exited":
        case "unreachable":
            return "restart_provider";
        case "not_started":
            return "retry";
        case "unknown":
            return "unknown";
    }
};
exports.providerRetryAction = providerRetryAction;
/** Use one stage when every retained request agrees, otherwise unknown. */
var sharedProviderFailureStage = function (requests) {
    var _a;
    var first = (_a = requests[0]) === null || _a === void 0 ? void 0 : _a.stage;
    if (first === undefined)
        return null;
    return requests.every(function (request) { return request.stage === first; })
        ? first
        : "unknown";
};
exports.sharedProviderFailureStage = sharedProviderFailureStage;
