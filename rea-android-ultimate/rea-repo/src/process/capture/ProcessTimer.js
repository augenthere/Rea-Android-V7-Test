"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scheduleProcessInterval = exports.scheduleProcessDelay = void 0;
var systemTimerScheduler = function (callback, delayMs) {
    var timer = setTimeout(callback, delayMs);
    return { cancel: function () { return clearTimeout(timer); } };
};
/** Schedule a delay using consecutive Node timers without shortening long waits. */
var scheduleProcessDelay = function (delayMs, callback, schedule) {
    if (schedule === void 0) { schedule = systemTimerScheduler; }
    if (!Number.isSafeInteger(delayMs) || delayMs < 0)
        throw new RangeError("Process delay must be a nonnegative safe integer");
    var maximumTimerDelay = 2147483647;
    var remaining = delayMs;
    var timer;
    var cancelled = false;
    var scheduleNext = function () {
        if (cancelled)
            return;
        var interval = Math.min(remaining, maximumTimerDelay);
        timer = schedule(function () {
            if (cancelled)
                return;
            remaining -= interval;
            if (remaining === 0)
                callback();
            else
                scheduleNext();
        }, interval);
    };
    scheduleNext();
    return {
        cancel: function () {
            cancelled = true;
            timer === null || timer === void 0 ? void 0 : timer.cancel();
        },
    };
};
exports.scheduleProcessDelay = scheduleProcessDelay;
/** Create an owned interval that shares process-capture cancellation handling. */
var scheduleProcessInterval = function (callback, intervalMs) {
    var timer = setInterval(callback, intervalMs);
    return { cancel: function () { return clearInterval(timer); } };
};
exports.scheduleProcessInterval = scheduleProcessInterval;
