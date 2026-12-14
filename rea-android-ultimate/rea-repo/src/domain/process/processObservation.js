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
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectProcessObservation = exports.processObservationSubject = exports.createProcessObservation = exports.comparableProcessObservationPayload = exports.processObservationLocationSchema = exports.processObservationSourceSchema = exports.comparableTerminalFrame = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("../jsonValue.js");
/** Project normalized PTY facts without source text used only for audit. */
var comparableTerminalFrame = function (frame) { return ({
    sequence: frame.sequence,
    at_ms: frame.at_ms,
    data: frame.data,
}); };
exports.comparableTerminalFrame = comparableTerminalFrame;
/** Process-capture observation families shared by live drivers and trace assertions. */
exports.processObservationSourceSchema = zod_1.z.enum([
    "terminal_raw",
    "terminal_rendered",
    "interaction",
    "lifecycle",
    "process",
    "filesystem",
]);
/** Stable raw-record location within one Process Capture observation journal. */
exports.processObservationLocationSchema = zod_1.z.strictObject({
    collection: zod_1.z.enum([
        "frames",
        "rendered_frames",
        "interaction_events",
        "lifecycle",
        "process_samples",
        "filesystem_checkpoints",
    ]),
    index: zod_1.z.number().int().nonnegative(),
    capture_order: zod_1.z.number().int().nonnegative(),
});
/** Remove only explicitly declared top-level volatile fields before matching. */
var comparableProcessObservationPayload = function (value, ignoredFields) {
    if (ignoredFields === void 0) { ignoredFields = []; }
    if (ignoredFields.length === 0 ||
        typeof value !== "object" ||
        value === null ||
        Array.isArray(value))
        return value;
    return Object.fromEntries(Object.entries(value).filter(function (_a) {
        var name = _a[0];
        return !ignoredFields.includes(name);
    }));
};
exports.comparableProcessObservationPayload = comparableProcessObservationPayload;
/** Construct a validated observation from one live producer record. */
var createProcessObservation = function (input) { return ({
    event_id: "obs.".concat(input.location.collection, ".").concat(String(input.location.index)),
    source: input.source,
    source_sequence: input.source_sequence,
    capture_order: input.location.capture_order,
    captured_at_ms: input.captured_at_ms,
    subject_id: input.subject_id,
    location: input.location,
    payload: jsonValue_js_1.jsonValueSchema.parse(input.payload),
}); };
exports.createProcessObservation = createProcessObservation;
var atMilliseconds = function (value) {
    if (typeof value !== "object" || value === null)
        return null;
    if ("at_ms" in value && isSafeMillisecond(value.at_ms))
        return value.at_ms;
    if ("dispatched_at_ms" in value && isSafeMillisecond(value.dispatched_at_ms))
        return value.dispatched_at_ms;
    return null;
};
var isSafeMillisecond = function (value) {
    return typeof value === "number" && Number.isSafeInteger(value);
};
/** Derive the stable capture-local identity for one normalized observation. */
var processObservationSubject = function (source, value) {
    if (typeof value !== "object" || value === null || Array.isArray(value))
        return null;
    if (source === "process" && "pid" in value && typeof value.pid === "number")
        return "process:".concat(String(value.pid));
    if (source === "filesystem" &&
        "name" in value &&
        typeof value.name === "string")
        return "checkpoint:".concat(value.name);
    return null;
};
exports.processObservationSubject = processObservationSubject;
var projectedRecord = function (capture, location) {
    var projected = (function () {
        switch (location.collection) {
            case "frames": {
                var frame = capture.frames[location.index];
                return {
                    source: "terminal_raw",
                    value: frame === undefined ? undefined : (0, exports.comparableTerminalFrame)(frame),
                };
            }
            case "rendered_frames":
                return {
                    source: "terminal_rendered",
                    value: capture.rendered_frames[location.index],
                };
            case "interaction_events":
                return {
                    source: "interaction",
                    value: capture.interaction_events[location.index],
                };
            case "lifecycle":
                return location.index === 0
                    ? {
                        source: "lifecycle",
                        value: __assign({ event: "exit" }, capture.exit),
                    }
                    : location.index === 1
                        ? {
                            source: "lifecycle",
                            value: __assign({ event: "settlement" }, capture.settlement),
                        }
                        : null;
            case "process_samples":
                return {
                    source: "process",
                    value: capture.process_samples[location.index],
                };
            case "filesystem_checkpoints":
                return {
                    source: "filesystem",
                    value: capture.filesystem_checkpoints[location.index],
                };
        }
    })();
    if (projected === null || projected.value === undefined)
        return null;
    var payload = jsonValue_js_1.jsonValueSchema.parse(projected.value);
    return {
        source: projected.source,
        captured_at_ms: atMilliseconds(payload),
        subject_id: (0, exports.processObservationSubject)(projected.source, payload),
        payload: payload,
    };
};
/** Project one validated capture-journal reference into the shared observation shape. */
var projectProcessObservation = function (capture, location) {
    var projected = projectedRecord(capture, location);
    if (projected === null)
        return null;
    return (0, exports.createProcessObservation)({
        source: projected.source,
        source_sequence: location.index,
        captured_at_ms: projected.captured_at_ms,
        subject_id: projected.subject_id,
        location: location,
        payload: projected.payload,
    });
};
exports.projectProcessObservation = projectProcessObservation;
