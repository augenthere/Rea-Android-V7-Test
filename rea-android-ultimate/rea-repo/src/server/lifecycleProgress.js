"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportLifecycleEnd = exports.reportLifecycleStart = void 0;
/** Report one lifecycle operation start through the shared monotonic boundary. */
var reportLifecycleStart = function (progress, phase, message) {
    if (message === void 0) { message = "started"; }
    return progress.report({ phase: phase, completed: 0, total: 1, message: message });
};
exports.reportLifecycleStart = reportLifecycleStart;
/** Report one lifecycle operation's terminal disposition. */
var reportLifecycleEnd = function (progress, phase, succeeded) {
    return progress.report({
        phase: phase,
        completed: 1,
        total: 1,
        message: succeeded ? "completed" : "failed",
        terminal: true,
    });
};
exports.reportLifecycleEnd = reportLifecycleEnd;
