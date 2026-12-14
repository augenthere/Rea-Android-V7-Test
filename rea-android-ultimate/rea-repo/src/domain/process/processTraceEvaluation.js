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
exports.evaluateProcessTraceSide = exports.processTraceComparisonResultSchema = void 0;
var zod_1 = require("zod");
var processCaptureCoverage_js_1 = require("./processCaptureCoverage.js");
var processObservation_js_1 = require("./processObservation.js");
var processTraceSpecification_js_1 = require("./processTraceSpecification.js");
var matchedEventSchema = zod_1.z.strictObject({
    event_id: processTraceSpecification_js_1.processTraceIdentifierSchema,
    location: processObservation_js_1.processObservationLocationSchema,
});
var sideResultShape = {
    satisfied_constraints: zod_1.z.array(zod_1.z.string()),
    raw_trace: zod_1.z.array(matchedEventSchema),
};
var sideResultSchema = zod_1.z.union([
    zod_1.z.strictObject(__assign(__assign({}, sideResultShape), { status: zod_1.z.literal("pass"), matched_variant: processTraceSpecification_js_1.processTraceIdentifierSchema.nullable() })),
    zod_1.z.strictObject(__assign(__assign({}, sideResultShape), { status: zod_1.z.enum(["fail", "unknown"]), matched_variant: zod_1.z.null() })),
]);
var diagnosticSchema = zod_1.z.strictObject({
    kind: zod_1.z.enum([
        "journal",
        "predicate",
        "cardinality",
        "edge",
        "prefix",
        "suffix",
        "trace",
    ]),
    side: zod_1.z.enum(["left", "right"]),
    message: zod_1.z.string(),
    event_ids: zod_1.z.array(processTraceSpecification_js_1.processTraceIdentifierSchema),
    locations: zod_1.z.array(processObservation_js_1.processObservationLocationSchema),
});
/** Structured verdict for one declared process trace language. */
exports.processTraceComparisonResultSchema = zod_1.z.strictObject({
    verdict: zod_1.z.enum(["equivalent", "different", "nonconforming", "unknown"]),
    left: sideResultSchema,
    right: sideResultSchema,
    diagnostic: diagnosticSchema.nullable(),
});
var scopesFor = function (sources) {
    return new Set(__spreadArray([], sources, true).map(function (source) {
        if (source.startsWith("terminal_"))
            return "terminal";
        if (source === "lifecycle")
            return "exit";
        if (source === "filesystem")
            return "filesystem";
        if (source === "process")
            return "process";
        return "interaction";
    }));
};
var unknownSide = function (rawTrace) {
    if (rawTrace === void 0) { rawTrace = []; }
    return ({
        status: "unknown",
        matched_variant: null,
        satisfied_constraints: [],
        raw_trace: rawTrace,
    });
};
var failure = function (input) { return ({
    result: {
        status: "fail",
        matched_variant: null,
        satisfied_constraints: [],
        raw_trace: input.rawTrace,
    },
    diagnostic: {
        kind: input.kind,
        message: input.message,
        event_ids: __spreadArray([], input.eventIds, true),
        locations: __spreadArray([], input.locations, true),
    },
}); };
/** Match variants once, retaining the best-prefix mismatch for attribution. */
var evaluateFiniteTrace = function (ids, language) {
    var _a, _b;
    var bestPrefix = -1;
    var bestEventIds = new Set();
    var bestLocationIndexes = new Set();
    var recordMismatch = function (offset, missing, unexpected) {
        if (offset > bestPrefix) {
            bestPrefix = offset;
            bestEventIds.clear();
            bestLocationIndexes.clear();
        }
        if (offset !== bestPrefix)
            return;
        for (var _i = 0, missing_1 = missing; _i < missing_1.length; _i++) {
            var eventId = missing_1[_i];
            bestEventIds.add(eventId);
        }
        for (var _a = 0, unexpected_1 = unexpected; _a < unexpected_1.length; _a++) {
            var _b = unexpected_1[_a], id = _b.id, index = _b.index;
            bestEventIds.add(id);
            bestLocationIndexes.add(index);
        }
    };
    for (var _i = 0, _c = language.variants; _i < _c.length; _i++) {
        var variant = _c[_i];
        var offset = 0;
        var mismatched = false;
        for (var _d = 0, _e = variant.trace; _d < _e.length; _d++) {
            var token = _e[_d];
            var expected = typeof token === "string" ? [token] : token.unordered;
            var actual = ids.slice(offset, offset + expected.length);
            var remaining = new Map();
            for (var _f = 0, expected_1 = expected; _f < expected_1.length; _f++) {
                var eventId = expected_1[_f];
                remaining.set(eventId, ((_a = remaining.get(eventId)) !== null && _a !== void 0 ? _a : 0) + 1);
            }
            var unexpected_2 = [];
            for (var _g = 0, _h = actual.entries(); _g < _h.length; _g++) {
                var _j = _h[_g], index = _j[0], eventId = _j[1];
                var count = (_b = remaining.get(eventId)) !== null && _b !== void 0 ? _b : 0;
                if (count === 0)
                    unexpected_2.push({ id: eventId, index: offset + index });
                else if (count === 1)
                    remaining.delete(eventId);
                else
                    remaining.set(eventId, count - 1);
            }
            var missing = __spreadArray([], remaining, true).flatMap(function (_a) {
                var eventId = _a[0], count = _a[1];
                return Array.from({ length: count }, function () { return eventId; });
            });
            if (missing.length > 0 ||
                unexpected_2.length > 0 ||
                actual.length < expected.length) {
                recordMismatch(offset, missing, unexpected_2);
                mismatched = true;
                break;
            }
            offset += expected.length;
        }
        if (mismatched)
            continue;
        if (offset === ids.length)
            return { status: "pass", variant: variant.id };
        var unexpected = ids[offset];
        recordMismatch(offset, [], unexpected === undefined ? [] : [{ id: unexpected, index: offset }]);
    }
    return {
        status: "fail",
        eventIds: __spreadArray([], bestEventIds, true),
        locationIndexes: __spreadArray([], bestLocationIndexes, true),
    };
};
var collectRecords = function (capture, sources) {
    var records = [];
    for (var _i = 0, _a = capture.event_journal; _i < _a.length; _i++) {
        var location_1 = _a[_i];
        var record = (0, processObservation_js_1.projectProcessObservation)(capture, location_1);
        if (record !== null && sources.has(record.source))
            records.push({
                source: record.source,
                payload: record.payload,
                location: location_1,
            });
    }
    return records;
};
var matchRecords = function (records, specification) {
    var _a, _b;
    var rawTrace = [];
    var locationsById = new Map();
    var ignoredFieldsBySource = new Map();
    var eventsByKey = new Map();
    for (var _i = 0, _c = specification.events; _i < _c.length; _i++) {
        var event_1 = _c[_i];
        var ignoredFields = (_a = event_1.ignore_fields) !== null && _a !== void 0 ? _a : [];
        ignoredFieldsBySource.set(event_1.source, ignoredFields);
        eventsByKey.set("".concat(event_1.source, "\0").concat((0, processTraceSpecification_js_1.canonicalTraceJson)((0, processObservation_js_1.comparableProcessObservationPayload)(event_1.exact, ignoredFields))), event_1);
    }
    for (var _d = 0, records_1 = records; _d < records_1.length; _d++) {
        var record = records_1[_d];
        var match = eventsByKey.get("".concat(record.source, "\0").concat((0, processTraceSpecification_js_1.canonicalTraceJson)((0, processObservation_js_1.comparableProcessObservationPayload)(record.payload, ignoredFieldsBySource.get(record.source)))));
        if (match === undefined)
            return failure({
                kind: "predicate",
                message: "Observed event does not match any declared exact predicate.",
                eventIds: [],
                locations: [record.location],
                rawTrace: rawTrace,
            });
        rawTrace.push({ event_id: match.id, location: record.location });
        var locations = (_b = locationsById.get(match.id)) !== null && _b !== void 0 ? _b : [];
        locations.push(record.location);
        locationsById.set(match.id, locations);
    }
    return { rawTrace: rawTrace, locationsById: locationsById };
};
var cardinalityFailure = function (trace, specification) {
    var _a;
    for (var _i = 0, _b = specification.events; _i < _b.length; _i++) {
        var event_2 = _b[_i];
        var _c = (0, processTraceSpecification_js_1.processTraceCardinalityBounds)(event_2.cardinality), minimum = _c[0], maximum = _c[1];
        var locations = (_a = trace.locationsById.get(event_2.id)) !== null && _a !== void 0 ? _a : [];
        if (locations.length < minimum || locations.length > maximum)
            return failure({
                kind: "cardinality",
                message: "".concat(event_2.id, " observed ").concat(String(locations.length), " times; expected ").concat(String(minimum), "..").concat(String(maximum), "."),
                eventIds: [event_2.id],
                locations: locations,
                rawTrace: trace.rawTrace,
            });
    }
    return null;
};
var evaluateOrderingConstraints = function (trace, language) {
    var _a, _b, _c, _d;
    var satisfied = [];
    var failures = [];
    for (var _i = 0, _e = language.happens_before; _i < _e.length; _i++) {
        var edge = _e[_i];
        var before = (_a = trace.locationsById.get(edge.before)) !== null && _a !== void 0 ? _a : [];
        var after = (_b = trace.locationsById.get(edge.after)) !== null && _b !== void 0 ? _b : [];
        var lastBefore = before.at(-1);
        var firstAfter = after[0];
        if (lastBefore === undefined && firstAfter !== undefined)
            failures.push({
                kind: "edge",
                message: "".concat(edge.before, " is required when ").concat(edge.after, " occurs."),
                eventIds: [edge.before, edge.after],
                locations: [firstAfter],
                rawTrace: trace.rawTrace,
            });
        else if (lastBefore !== undefined &&
            firstAfter !== undefined &&
            lastBefore.capture_order >= firstAfter.capture_order)
            failures.push({
                kind: "edge",
                message: "".concat(edge.before, " must happen before ").concat(edge.after, "."),
                eventIds: [edge.before, edge.after],
                locations: [lastBefore, firstAfter],
                rawTrace: trace.rawTrace,
            });
        else
            satisfied.push("happens_before:".concat(edge.before, ":").concat(edge.after));
    }
    for (var _f = 0, _g = language.not_before; _f < _g.length; _f++) {
        var constraint = _g[_f];
        var events = (_c = trace.locationsById.get(constraint.event)) !== null && _c !== void 0 ? _c : [];
        var anchors = (_d = trace.locationsById.get(constraint.anchor)) !== null && _d !== void 0 ? _d : [];
        var firstEvent = events[0];
        var firstAnchor = anchors[0];
        if (firstEvent !== undefined && firstAnchor === undefined)
            failures.push({
                kind: "edge",
                message: "".concat(constraint.anchor, " is required when ").concat(constraint.event, " occurs."),
                eventIds: [constraint.event, constraint.anchor],
                locations: [firstEvent],
                rawTrace: trace.rawTrace,
            });
        else if (firstEvent !== undefined &&
            firstAnchor !== undefined &&
            firstEvent.capture_order < firstAnchor.capture_order)
            failures.push({
                kind: "edge",
                message: "".concat(constraint.event, " must not occur before ").concat(constraint.anchor, "."),
                eventIds: [constraint.event, constraint.anchor],
                locations: [firstEvent, firstAnchor],
                rawTrace: trace.rawTrace,
            });
        else
            satisfied.push("not_before:".concat(constraint.event, ":").concat(constraint.anchor));
    }
    if (failures.length === 0)
        return { failure: null, satisfied: satisfied };
    var unique = function (values, key) { return __spreadArray([], new Map(values.map(function (value) { return [key(value), value]; })).values(), true); };
    return {
        failure: failure({
            kind: "edge",
            message: failures.map(function (_a) {
                var message = _a.message;
                return message;
            }).join(" "),
            eventIds: unique(failures.flatMap(function (_a) {
                var eventIds = _a.eventIds;
                return eventIds;
            }), String),
            locations: unique(failures.flatMap(function (_a) {
                var locations = _a.locations;
                return locations;
            }), function (_a) {
                var collection = _a.collection, index = _a.index;
                return "".concat(collection, ":").concat(String(index));
            }),
            rawTrace: trace.rawTrace,
        }),
        satisfied: satisfied,
    };
};
var boundaryFailure = function (trace, kind, expected) {
    var ids = trace.rawTrace.map(function (_a) {
        var event_id = _a.event_id;
        return event_id;
    });
    var actual = kind === "prefix"
        ? ids.slice(0, expected.length)
        : expected.length === 0
            ? []
            : ids.slice(-expected.length);
    if ((0, processTraceSpecification_js_1.canonicalTraceJson)(actual) === (0, processTraceSpecification_js_1.canonicalTraceJson)(expected))
        return null;
    var locations = kind === "prefix"
        ? trace.rawTrace.slice(0, expected.length)
        : trace.rawTrace.slice(-expected.length);
    return failure({
        kind: kind,
        message: "Observed trace does not satisfy the declared ".concat(kind, "."),
        eventIds: expected,
        locations: locations.map(function (_a) {
            var location = _a.location;
            return location;
        }),
        rawTrace: trace.rawTrace,
    });
};
var evaluatePartialOrder = function (trace, language) {
    var ordering = evaluateOrderingConstraints(trace, language);
    if (ordering.failure !== null)
        return ordering.failure;
    var prefixFailure = boundaryFailure(trace, "prefix", language.prefix);
    if (prefixFailure !== null)
        return prefixFailure;
    var suffixFailure = boundaryFailure(trace, "suffix", language.suffix);
    if (suffixFailure !== null)
        return suffixFailure;
    var satisfied = ordering.satisfied;
    satisfied.push.apply(satisfied, language.unordered_groups.map(function (_a) {
        var events = _a.events;
        return "unordered:".concat(events.join(":"));
    }));
    if (language.prefix.length > 0)
        satisfied.push("prefix:".concat(language.prefix.join(":")));
    if (language.suffix.length > 0)
        satisfied.push("suffix:".concat(language.suffix.join(":")));
    return {
        result: {
            status: "pass",
            matched_variant: null,
            satisfied_constraints: satisfied,
            raw_trace: trace.rawTrace,
        },
        diagnostic: null,
    };
};
var evaluateMatchedTrace = function (trace, specification) {
    var invalidCardinality = cardinalityFailure(trace, specification);
    if (invalidCardinality !== null)
        return invalidCardinality;
    if (specification.language.kind === "partial_order")
        return evaluatePartialOrder(trace, specification.language);
    var ids = trace.rawTrace.map(function (_a) {
        var event_id = _a.event_id;
        return event_id;
    });
    var evaluation = evaluateFiniteTrace(ids, specification.language);
    return evaluation.status === "fail"
        ? failure({
            kind: "trace",
            message: "Observed events do not match any finite trace variant.",
            eventIds: evaluation.eventIds,
            locations: evaluation.locationIndexes.flatMap(function (index) {
                var _a;
                var location = (_a = trace.rawTrace[index]) === null || _a === void 0 ? void 0 : _a.location;
                return location === undefined ? [] : [location];
            }),
            rawTrace: trace.rawTrace,
        })
        : {
            result: {
                status: "pass",
                matched_variant: evaluation.variant,
                satisfied_constraints: ["variant:".concat(evaluation.variant)],
                raw_trace: trace.rawTrace,
            },
            diagnostic: null,
        };
};
var evaluateProcessTraceSide = function (capture, specification) {
    var sources = new Set(specification.events.map(function (_a) {
        var source = _a.source;
        return source;
    }));
    var relevantScopes = scopesFor(sources);
    var incomplete = __spreadArray([], sources, true).some(function (source) { return (0, processCaptureCoverage_js_1.processSourceTruncated)(capture, source); }) ||
        capture.residual_unknowns.some(function (_a) {
            var scope = _a.scope;
            return relevantScopes.has(scope);
        });
    if (capture.event_journal.length === 0)
        return {
            result: unknownSide(),
            diagnostic: {
                kind: "journal",
                message: "Capture has no cross-source event journal.",
                event_ids: [],
                locations: [],
            },
        };
    var matched = matchRecords(collectRecords(capture, sources), specification);
    if (incomplete)
        return {
            result: unknownSide("rawTrace" in matched ? matched.rawTrace : matched.result.raw_trace),
            diagnostic: null,
        };
    return "rawTrace" in matched
        ? evaluateMatchedTrace(matched, specification)
        : matched;
};
exports.evaluateProcessTraceSide = evaluateProcessTraceSide;
