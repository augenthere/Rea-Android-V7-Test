"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerProcessShutdown = void 0;
var processShutdownEvents = {
    signals: process,
    stdin: process.stdin,
};
/** Register the process events that request shutdown and return their owner. */
var registerProcessShutdown = function (handler, events) {
    if (events === void 0) { events = processShutdownEvents; }
    events.signals.on("SIGINT", handler);
    events.signals.on("SIGTERM", handler);
    events.stdin.on("end", handler);
    events.stdin.on("close", handler);
    return function () {
        events.signals.off("SIGINT", handler);
        events.signals.off("SIGTERM", handler);
        events.stdin.off("end", handler);
        events.stdin.off("close", handler);
    };
};
exports.registerProcessShutdown = registerProcessShutdown;
