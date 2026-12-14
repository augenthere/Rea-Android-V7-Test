"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.providerCleanupFailure = exports.createOwnedHopperShutdownDiagnostic = void 0;
/** Retain actionable ownership coordinates without exposing the run token. */
var createOwnedHopperShutdownDiagnostic = function (launch, stopped, cleanup) {
    var _a, _b, _c, _d, _e;
    return ({
        type: "owned-shutdown",
        status: stopped.status,
        launcher_pid: (_c = (_b = (_a = launch.ownership) === null || _a === void 0 ? void 0 : _a.leaderPid) !== null && _b !== void 0 ? _b : launch.process.pid) !== null && _c !== void 0 ? _c : null,
        process_group_id: (_e = (_d = launch.ownership) === null || _d === void 0 ? void 0 : _d.processGroupId) !== null && _e !== void 0 ? _e : null,
        cleanup_signaled: (cleanup === null || cleanup === void 0 ? void 0 : cleanup.cleaned) === true ? cleanup.signaled : null,
        reason: stopped.status === "incomplete" ? stopped.reason : null,
    });
};
exports.createOwnedHopperShutdownDiagnostic = createOwnedHopperShutdownDiagnostic;
/** Convert an unexpected cleanup rejection without exposing a stack or token. */
var providerCleanupFailure = function (_cause) { return ({
    cleaned: false,
    reason: "owned provider cleanup failed",
}); };
exports.providerCleanupFailure = providerCleanupFailure;
