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
exports.excludeCaptureCoordinates = void 0;
var explicitSensitiveValues_js_1 = require("./explicitSensitiveValues.js");
/** Exclude marked source coordinates without inventing a substitute record identity. */
var excludeCaptureCoordinates = function (value, sensitiveValues) {
    if (sensitiveValues.length === 0)
        return value;
    var excluded = false;
    var sensitive = function (pointer) {
        return sensitiveValues.some(function (literal) { return pointer.includes(literal); });
    };
    var sidecars = function (items) {
        return items.filter(function (item) {
            if (!sensitive(item.pointer))
                return true;
            excluded = true;
            return false;
        });
    };
    var records = value.records.map(function (record) {
        var location = (record.location.kind === "json-pointer" &&
            sensitive(record.location.pointer)) ||
            (record.location.kind === "archive-members" &&
                record.location.members.some(sensitive)) ||
            (record.location.kind === "byte-range" &&
                (sensitive(String(record.location.offset)) ||
                    sensitive(String(record.location.bytes))))
            ? {
                kind: "unknown",
                reason: "explicit-sensitive-value",
            }
            : record.location;
        if (location !== record.location)
            excluded = true;
        return __assign(__assign({}, record), { location: location, binary_fields: sidecars(record.binary_fields), numeric_literals: sidecars(record.numeric_literals), redactions: sidecars(record.redactions) });
    });
    var recordsPointer = value.container.records_pointer;
    var records_pointer = recordsPointer !== null && sensitive(recordsPointer)
        ? null
        : recordsPointer;
    if (records_pointer !== recordsPointer)
        excluded = true;
    var container = __assign(__assign({}, value.container), { records_pointer: records_pointer, numeric_literals: sidecars(value.container.numeric_literals), redactions: sidecars(value.container.redactions) });
    var qlog = value.format === "qlog"
        ? __assign(__assign({}, value.qlog), { traces: value.qlog.traces.map(function (trace) {
                if (trace.location.kind !== "json-pointer" ||
                    !sensitive(trace.location.pointer))
                    return trace;
                excluded = true;
                return __assign(__assign({}, trace), { location: {
                        kind: "unknown",
                        reason: "explicit-sensitive-value",
                    } });
            }) }) : undefined;
    return __assign(__assign(__assign({}, value), (qlog === undefined ? {} : { qlog: qlog })), { container: container, records: records, limitations: excluded
            ? __spreadArray(__spreadArray([], value.limitations, true), [
                (0, explicitSensitiveValues_js_1.redactExplicitText)("Marked source coordinates and their sidecars are excluded; affected record locations remain unknown.", sensitiveValues),
            ], false) : value.limitations });
};
exports.excludeCaptureCoordinates = excludeCaptureCoordinates;
