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
exports.decodeQlogCapture = void 0;
var lossless_json_1 = require("lossless-json");
var CaptureJson_js_1 = require("./CaptureJson.js");
var CaptureFormatError_js_1 = require("./CaptureFormatError.js");
var CaptureRedaction_js_1 = require("./CaptureRedaction.js");
var CaptureRelease_js_1 = require("./CaptureRelease.js");
var MAX_VARINT = (1n << 62n) - 1n;
var credentials = new Set([
    "authorization",
    "proxy-authorization",
    "cookie",
    "set-cookie",
]);
/** Inspect the selected aioquic JSON profile without authenticating its producer or interpreting other qlog layouts. */
var decodeQlogCapture = function (text, sensitiveValues) {
    var raw = (0, CaptureJson_js_1.parseCaptureJson)(text, "qlog");
    if (!object(raw) || raw.qlog_format !== "JSON" || raw.qlog_version !== "0.3")
        throw new CaptureFormatError_js_1.CaptureFormatError("unsupported", "Only the aioquic 1.5.0 JSON qlog 0.3 profile is supported.");
    if (!Array.isArray(raw.traces))
        return invalid("qlog must contain a traces array.", "/traces");
    var traces = raw.traces.map(validateTrace);
    var container = project(__assign(__assign({}, raw), { traces: traces.map(function (trace) { return (__assign(__assign({}, trace), { events: null })); }) }), sensitiveValues);
    var records = [];
    var facts = [];
    var excluded = function (value) {
        return sensitiveValues.some(function (literal) { return value.includes(literal); });
    };
    var ancestorsHidden = excluded("traces") || excluded("events");
    for (var _i = 0, _a = traces.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], traceIndex = _b[0], trace = _b[1];
        var tracePointer = "/traces/".concat(traceIndex);
        var fact = createTraceFact(trace, traceIndex, sensitiveValues, ancestorsHidden);
        var streams = new Map();
        for (var _c = 0, _d = trace.events.entries(); _c < _d.length; _c++) {
            var _e = _d[_c], eventIndex = _e[0], event_1 = _e[1];
            var ordinal = records.length;
            var projection = ancestorsHidden
                ? {
                    reported: null,
                    numeric_literals: [],
                    binary_fields: [],
                    redactions: [{ pointer: "", reason: "explicit-sensitive-value" }],
                }
                : project(event_1, sensitiveValues);
            records.push(__assign(__assign({ ordinal: ordinal, location: ancestorsHidden
                    ? { kind: "unknown", reason: "explicit-sensitive-value" }
                    : {
                        kind: "json-pointer",
                        pointer: "".concat(tracePointer, "/events/").concat(eventIndex),
                    } }, projection), { limitations: [
                    "Record ordinal is derived from trace/event source traversal, not global time order. Qlog lengths and FIN do not expose original HTTP body bytes or establish network completeness.",
                ] }));
            collectTransportFacts(projection, ordinal, {
                fact: fact,
                streams: streams,
                excluded: excluded,
                name: object(event_1) && typeof event_1.name === "string" ? event_1.name : "",
            });
        }
        for (var _f = 0, _g = streams.values(); _f < _g.length; _f++) {
            var stream = _g[_f];
            summarizeStream(stream);
            var numericValues = __spreadArray(__spreadArray([
                stream.frame_length_sum,
                stream.unique_bytes,
                stream.repeated_bytes
            ], stream.reported_final_sizes, true), stream.covered_ranges.flatMap(function (r) { return [r.start, r.end]; }), true);
            // A stream can have more contributions than call arguments allow.
            if (numericValues.some(excluded))
                for (var _h = 0, _j = stream.contributions; _h < _j.length; _h++) {
                    var contribution = _j[_h];
                    fact.incomplete_fact_records.push(contribution.record_ordinal);
                }
            else
                fact.streams.push(stream);
        }
        fact.incomplete_fact_records = __spreadArray([], new Set(fact.incomplete_fact_records), true);
        facts.push(fact);
    }
    return {
        decoder: __assign({}, CaptureRelease_js_1.QLOG_CAPTURE_PROVIDER_IDENTITY),
        container: {
            reported: container.reported,
            numeric_literals: container.numeric_literals,
            redactions: container.redactions,
            records_pointer: null,
        },
        total_records: records.length,
        records: records,
        qlog: {
            profile: "aioquic-1.5.0-json-0.3",
            scope: "all-recorded-events-before-selection",
            body_bytes: "not-reported",
            clock: {
                unit: "milliseconds",
                domain: "unix-epoch",
                basis: "selected-aioquic-profile-not-producer-authentication",
            },
            traces: facts,
        },
    };
};
exports.decodeQlogCapture = decodeQlogCapture;
var createTraceFact = function (trace, traceIndex, sensitiveValues, ancestorsHidden) {
    var tracePointer = "/traces/".concat(traceIndex);
    var metadata = project(__assign(__assign({}, trace), { events: null }), sensitiveValues).reported;
    var meta = !ancestorsHidden && object(metadata) ? metadata : null;
    var common = meta !== null && object(meta.common_fields) ? meta.common_fields : null;
    var vantage = meta !== null && object(meta.vantage_point)
        ? meta.vantage_point.type
        : null;
    return {
        trace_index: traceIndex,
        location: ancestorsHidden
            ? { kind: "unknown", reason: "explicit-sensitive-value" }
            : { kind: "json-pointer", pointer: tracePointer },
        event_count: trace.events.length,
        odcid: typeof (common === null || common === void 0 ? void 0 : common.ODCID) === "string" ? common.ODCID : null,
        vantage_point: vantage === "client" || vantage === "server" ? vantage : null,
        loss_declarations: [],
        streams: [],
        incomplete_fact_records: [],
    };
};
var validateTrace = function (trace, index) {
    var pointer = "/traces/".concat(index);
    if (!object(trace) || !Array.isArray(trace.events))
        return invalid("qlog trace must contain an events array.", pointer);
    for (var _i = 0, _a = trace.events.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], eventIndex = _b[0], event_2 = _b[1];
        var eventPointer = "".concat(pointer, "/events/").concat(eventIndex);
        if (!object(event_2) ||
            typeof event_2.name !== "string" ||
            !(event_2.time instanceof lossless_json_1.LosslessNumber) ||
            !Number.isFinite(Number(event_2.time.value)) ||
            !object(event_2.data))
            invalid("qlog events must be objects with name, finite numeric time and object data.", eventPointer);
        // Validate interpretable fields on ORIGINAL values even when a declaration
        // subsequently hides them. Missing fields remain meaningful unknowns.
        if (event_2.name === "recovery:packet_lost")
            unsigned(event_2.data.packet_number, "".concat(eventPointer, "/data/packet_number"));
        if (packetEvent(event_2.name) && Array.isArray(event_2.data.frames)) {
            for (var _c = 0, _d = event_2.data.frames.entries(); _c < _d.length; _c++) {
                var _e = _d[_c], frameIndex = _e[0], frame = _e[1];
                if (object(frame) && frame.frame_type === "stream") {
                    validateStreamFrame(frame, "".concat(eventPointer, "/data/frames/").concat(frameIndex));
                }
            }
        }
    }
    return __assign(__assign({}, trace), { events: trace.events });
};
var validateStreamFrame = function (frame, p) {
    unsigned(frame.stream_id, "".concat(p, "/stream_id"));
    var offset = unsigned(frame.offset, "".concat(p, "/offset"));
    var length = unsigned(frame.length, "".concat(p, "/length"));
    if (offset !== null && length !== null && offset + length > MAX_VARINT)
        invalid("qlog stream final offset exceeds the QUIC varint range.", p);
    if (frame.fin !== undefined &&
        frame.fin !== null &&
        typeof frame.fin !== "boolean")
        invalid("qlog STREAM fin must be boolean when reported.", "".concat(p, "/fin"));
};
var collectTransportFacts = function (projection, ordinal, state) {
    var fact = state.fact, streams = state.streams, excluded = state.excluded, name = state.name;
    if (!object(projection.reported) || !object(projection.reported.data)) {
        fact.incomplete_fact_records.push(ordinal);
        return;
    }
    var visible = projection.reported;
    // Facts are selected by event name, so a declaration that hides the name
    // of a loss or packet event omits its facts like any other hidden field.
    if ((name === "recovery:packet_lost" || packetEvent(name)) &&
        visible.name !== name) {
        fact.incomplete_fact_records.push(ordinal);
        return;
    }
    var data = visible.data;
    if (!object(data))
        return;
    var literals = new Map(projection.numeric_literals.map(function (n) { return [n.pointer, n.literal]; }));
    var read = function (value, pointer) {
        var literal = literals.get(pointer);
        var number = unsigned(literal === undefined ? value : new lossless_json_1.LosslessNumber(literal), pointer);
        return number !== null && excluded(number.toString()) ? null : number;
    };
    if (visible.name === "recovery:packet_lost") {
        fact.loss_declarations.push(lossDeclaration(data, ordinal, read));
    }
    if (!packetEvent(visible.name))
        return;
    if (!Array.isArray(data.frames)) {
        fact.incomplete_fact_records.push(ordinal);
        return;
    }
    for (var _i = 0, _a = data.frames.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], frameIndex = _b[0], frame = _b[1];
        if (!object(frame) ||
            frame.frame_type === undefined ||
            frame.frame_type === null) {
            fact.incomplete_fact_records.push(ordinal);
            continue;
        }
        if (frame.frame_type !== "stream")
            continue;
        var p = "/data/frames/".concat(frameIndex);
        var id = read(frame.stream_id, "".concat(p, "/stream_id")), offset = read(frame.offset, "".concat(p, "/offset")), length_1 = read(frame.length, "".concat(p, "/length"));
        if (id === null || offset === null || length_1 === null) {
            fact.incomplete_fact_records.push(ordinal);
            continue;
        }
        var direction = visible.name === "transport:packet_sent" ? "sent" : "received";
        var key = "".concat(direction, "/").concat(id);
        var stream = streams.get(key);
        if (stream === undefined) {
            stream = {
                stream_id: id.toString(),
                direction: direction,
                confidence: "derived",
                scope: "observed-stream-frame-ranges",
                contributions: [],
                covered_ranges: [],
                unique_bytes: "0",
                frame_length_sum: "0",
                repeated_bytes: "0",
                reported_final_sizes: [],
            };
            streams.set(key, stream);
        }
        stream.contributions.push({
            record_ordinal: ordinal,
            frame_index: frameIndex,
            offset: offset.toString(),
            length: length_1.toString(),
            fin: typeof frame.fin === "boolean" ? frame.fin : null,
        });
    }
};
var lossDeclaration = function (data, ordinal, read) {
    var pn = read(data.packet_number, "/data/packet_number");
    var type = typeof data.type === "string" ? data.type : null;
    return {
        record_ordinal: ordinal,
        confidence: "observed",
        packet_number: pn === null
            ? {
                state: "unknown",
                reason: "omitted-null-or-redacted",
            }
            : { state: "reported", value: pn.toString() },
        packet_type: type,
        packet_number_space: type === "initial"
            ? "initial"
            : type === "handshake"
                ? "handshake"
                : type === "0RTT" || type === "1RTT"
                    ? "application"
                    : null,
    };
};
var summarizeStream = function (stream) {
    var spans = stream.contributions
        .map(function (c) { return [BigInt(c.offset), BigInt(c.offset) + BigInt(c.length)]; })
        .sort(function (a, b) { return (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0); });
    var merged = [];
    for (var _i = 0, spans_1 = spans; _i < spans_1.length; _i++) {
        var _a = spans_1[_i], start = _a[0], end = _a[1];
        if (start === end)
            continue;
        var last = merged.at(-1);
        if (last !== undefined && start <= last.end)
            last.end = end > last.end ? end : last.end;
        else
            merged.push({ start: start, end: end });
    }
    var sum = stream.contributions.reduce(function (s, c) { return s + BigInt(c.length); }, 0n);
    var unique = merged.reduce(function (s, r) { return s + r.end - r.start; }, 0n);
    stream.covered_ranges = merged.map(function (r) { return ({
        start: r.start.toString(),
        end: r.end.toString(),
    }); });
    stream.frame_length_sum = sum.toString();
    stream.unique_bytes = unique.toString();
    stream.repeated_bytes = (sum - unique).toString();
    stream.reported_final_sizes = __spreadArray([], new Set(stream.contributions
        .filter(function (c) { return c.fin === true; })
        .map(function (c) { return (BigInt(c.offset) + BigInt(c.length)).toString(); })), true);
};
var packetEvent = function (name) {
    return name === "transport:packet_sent" || name === "transport:packet_received";
};
var object = function (value) {
    return (0, CaptureRedaction_js_1.captureObject)(value) && !(value instanceof lossless_json_1.LosslessNumber);
};
var invalid = function (message, pointer) {
    throw new CaptureFormatError_js_1.CaptureFormatError("format", message, pointer);
};
/** Canonicalize JSON integer notation exactly, checking expansion before allocation. */
var unsigned = function (value, pointer) {
    var _a, _b, _c;
    if (value === undefined || value === null)
        return null;
    var literal = value instanceof lossless_json_1.LosslessNumber
        ? value.value
        : typeof value === "number"
            ? String(value)
            : "";
    var m = /^(-?)([0-9]+)(?:\.([0-9]+))?(?:[eE]([+-]?[0-9]+))?$/u.exec(literal);
    if (m === null)
        return invalid("qlog QUIC integer must be a JSON number.", pointer);
    var digits = "".concat(m[2]).concat((_a = m[3]) !== null && _a !== void 0 ? _a : "").replace(/^0+/u, "");
    if (digits === "")
        return 0n;
    var exponent = m[4] === undefined ? 0 : Number(m[4]);
    var shift = exponent - ((_c = (_b = m[3]) === null || _b === void 0 ? void 0 : _b.length) !== null && _c !== void 0 ? _c : 0);
    var count = digits.length + shift;
    if (m[1] === "-" || !Number.isSafeInteger(shift) || count > 19 || count <= 0)
        return invalid("qlog QUIC integer is negative, fractional or outside the 62-bit range.", pointer);
    if (shift < 0 && /[1-9]/u.test(digits.slice(count)))
        return invalid("qlog QUIC integer is fractional.", pointer);
    var canonical = shift < 0 ? digits.slice(0, count) : digits + "0".repeat(shift);
    var result = BigInt(canonical);
    if (result > MAX_VARINT)
        return invalid("qlog QUIC integer exceeds the 62-bit range.", pointer);
    return result;
};
/** Preserve JSON values/lexemes and structurally exclude only transport credentials and declared values. */
var project = function (value, sensitiveValues) {
    var redactor = new CaptureRedaction_js_1.CaptureRedaction(sensitiveValues);
    var numeric_literals = [];
    var eventName = object(value) ? value.name : null;
    var visit = function (item, pointer, parent) {
        var header = (eventName === "http:frame_created" ||
            eventName === "http:frame_parsed") &&
            /^\/data\/frame\/headers\/\d+\/value$/u.test(pointer) &&
            typeof (parent === null || parent === void 0 ? void 0 : parent.name) === "string";
        if ((header && credentials.has(String(parent === null || parent === void 0 ? void 0 : parent.name).toLowerCase())) ||
            qlogToken(eventName, pointer, parent))
            return redactor.credential(pointer);
        if (item instanceof lossless_json_1.LosslessNumber) {
            if (redactor.text(item.value, pointer) === null ||
                ((0, lossless_json_1.isSafeNumber)(item.value) &&
                    redactor.text(String(Number(item.value)), pointer) === null))
                return null;
            numeric_literals.push({
                pointer: pointer,
                producer_type: "json-number",
                literal: item.value,
            });
            return (0, lossless_json_1.isSafeNumber)(item.value) ? Number(item.value) : null;
        }
        if (typeof item === "string")
            return redactor.text(item, pointer, header &&
                ["location", "referer", "origin"].includes(String(parent === null || parent === void 0 ? void 0 : parent.name).toLowerCase()));
        if (item === null || typeof item === "boolean")
            return item;
        if (Array.isArray(item))
            return item.map(function (child, index) {
                return visit(child, (0, CaptureRedaction_js_1.capturePointer)(pointer, String(index)));
            });
        if (object(item))
            return Object.fromEntries(Object.entries(item).flatMap(function (_a) {
                var key = _a[0], child = _a[1];
                if (sensitiveValues.some(function (literal) { return key.includes(literal); })) {
                    redactor.redactions.push({
                        pointer: pointer,
                        reason: "explicit-sensitive-value",
                        scope: "property-name",
                    });
                    return [];
                }
                return [[key, visit(child, (0, CaptureRedaction_js_1.capturePointer)(pointer, key), item)]];
            }));
        return invalid("qlog parser returned a non-JSON value.", pointer);
    };
    return {
        reported: visit(value, ""),
        numeric_literals: numeric_literals,
        binary_fields: [],
        redactions: redactor.redactions,
    };
};
var qlogToken = function (eventName, pointer, parent) {
    if (packetEvent(eventName) &&
        /^\/data\/frames\/\d+\/reset_token$/u.test(pointer) &&
        (parent === null || parent === void 0 ? void 0 : parent.frame_type) === "new_connection_id")
        return true;
    if (packetEvent(eventName) &&
        /^\/data\/frames\/\d+\/token$/u.test(pointer) &&
        (parent === null || parent === void 0 ? void 0 : parent.frame_type) === "new_token")
        return true;
    if (eventName === "transport:parameters_set" &&
        pointer === "/data/stateless_reset_token")
        return true;
    return false;
};
