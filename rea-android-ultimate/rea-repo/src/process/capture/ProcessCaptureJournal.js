"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scheduleScenarioInteractions = exports.createProcessCaptureJournal = void 0;
var ProcessNormalization_js_1 = require("./ProcessNormalization.js");
var ProcessTimer_js_1 = require("./ProcessTimer.js");
var ProcessCaptureClock_js_1 = require("./ProcessCaptureClock.js");
/** Create one monotonic event journal for a process capture. */
var createProcessCaptureJournal = function () {
    var entries = [];
    var recordEvent = function (collection, index) {
        entries.push({ capture_order: entries.length, collection: collection, index: index });
    };
    return {
        entries: entries,
        recordEvent: recordEvent,
    };
};
exports.createProcessCaptureJournal = createProcessCaptureJournal;
/** Schedule scenario interactions and record each observed dispatch atomically. */
var scheduleScenarioInteractions = function (options) {
    var scenario = options.scenario, getTerminal = options.getTerminal, timers = options.timers, interactions = options.interactions, renderer = options.renderer, started = options.started;
    var _loop_1 = function (eventIndex, event_1) {
        var timer = (0, ProcessTimer_js_1.scheduleProcessDelay)(event_1.at_ms, function () {
            options.dispatchedEventIndexes.add(eventIndex);
            var terminal = getTerminal();
            var dispatchedAt = Math.max(0, (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - started);
            var outcome = "dispatched";
            if (terminal === undefined)
                outcome = "target_exited";
            else {
                try {
                    if (event_1.type === "input")
                        terminal.write(event_1.data);
                    else if (event_1.type === "resize") {
                        terminal.resize(event_1.columns, event_1.rows);
                        renderer.resize(event_1.columns, event_1.rows, (0, ProcessNormalization_js_1.normalizeProcessElapsedTime)(dispatchedAt, scenario.normalization.time_bucket_ms));
                    }
                    else
                        terminal.kill(event_1.signal);
                }
                catch (cause) {
                    // Terminal dispatch failures are recorded as failed outcomes.
                    void cause;
                    outcome = "failed";
                }
            }
            var sequence = interactions.length;
            interactions.push({
                sequence: sequence,
                scheduled_at_ms: event_1.at_ms,
                dispatched_at_ms: dispatchedAt,
                type: event_1.type,
                data: event_1.type === "input"
                    ? event_1.sensitive
                        ? "<redacted-input:".concat(String(Buffer.byteLength(event_1.data)), "-bytes>")
                        : (0, ProcessNormalization_js_1.normalizeProcessText)(event_1.data, scenario, "<no-temporary-root>", -1)
                    : event_1.type === "resize"
                        ? "".concat(String(event_1.columns), "x").concat(String(event_1.rows))
                        : event_1.signal,
                outcome: outcome,
            });
            options.recordEvent("interaction_events", sequence);
        });
        timers.add(timer);
    };
    for (var _i = 0, _a = scenario.events.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], eventIndex = _b[0], event_1 = _b[1];
        _loop_1(eventIndex, event_1);
    }
};
exports.scheduleScenarioInteractions = scheduleScenarioInteractions;
