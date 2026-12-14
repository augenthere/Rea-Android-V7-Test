"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.monotonicProcessCaptureClock = void 0;
/** Keep wall-clock timestamps separate from capture-relative elapsed time. */
var monotonicProcessCaptureClock = function () {
    return Math.floor(performance.now());
};
exports.monotonicProcessCaptureClock = monotonicProcessCaptureClock;
