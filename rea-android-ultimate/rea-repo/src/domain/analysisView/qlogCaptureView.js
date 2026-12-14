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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectQlogCapturePage = exports.summarizeQlogCapture = exports.qlogViewPageSchema = exports.qlogViewRequestSchema = exports.qlogSummarySchema = exports.qlogViewContextSchema = void 0;
var zod_1 = require("zod");
var qlogCapture_js_1 = require("../qlogCapture.js");
var result_js_1 = require("../result.js");
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var traceSchema = qlogCapture_js_1.qlogCaptureFactsSchema.shape.traces.element;
var streamSchema = traceSchema.shape.streams.element;
exports.qlogViewContextSchema = qlogCapture_js_1.qlogCaptureFactsSchema.omit({
    traces: true,
});
exports.qlogSummarySchema = exports.qlogViewContextSchema.extend({
    trace_count: zod_1.z.number().int().nonnegative(),
    retained_stream_count: zod_1.z.number().int().nonnegative(),
    loss_declaration_count: zod_1.z.number().int().nonnegative(),
    incomplete_fact_record_count: zod_1.z.number().int().nonnegative(),
});
/** Select retained trace facts without copying event inventories or every contribution. */
var pageRequestShape = {
    kind: zod_1.z.literal("qlog"),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
};
var traceSelectorShape = { trace_index: zod_1.z.number().int().nonnegative() };
var streamSelectorShape = __assign(__assign({}, traceSelectorShape), { stream_id: streamSchema.shape.stream_id, direction: streamSchema.shape.direction });
exports.qlogViewRequestSchema = zod_1.z.discriminatedUnion("facet", [
    zod_1.z.strictObject(__assign(__assign({}, pageRequestShape), { facet: zod_1.z.literal("traces") })),
    zod_1.z.strictObject(__assign(__assign(__assign({}, pageRequestShape), traceSelectorShape), { facet: zod_1.z.literal("streams") })),
    zod_1.z.strictObject(__assign(__assign(__assign({}, pageRequestShape), traceSelectorShape), { facet: zod_1.z.literal("loss-declarations") })),
    zod_1.z.strictObject(__assign(__assign(__assign({}, pageRequestShape), traceSelectorShape), { facet: zod_1.z.literal("incomplete-records") })),
    zod_1.z.strictObject(__assign(__assign(__assign({}, pageRequestShape), streamSelectorShape), { facet: zod_1.z.literal("contributions") })),
    zod_1.z.strictObject(__assign(__assign(__assign({}, pageRequestShape), streamSelectorShape), { facet: zod_1.z.literal("ranges") })),
    zod_1.z.strictObject(__assign(__assign(__assign({}, pageRequestShape), streamSelectorShape), { facet: zod_1.z.literal("final-sizes") })),
]);
var traceSummarySchema = traceSchema
    .omit({
    streams: true,
    loss_declarations: true,
    incomplete_fact_records: true,
})
    .extend({
    stream_count: zod_1.z.number().int().nonnegative(),
    loss_declaration_count: zod_1.z.number().int().nonnegative(),
    incomplete_fact_record_count: zod_1.z.number().int().nonnegative(),
});
var streamSummarySchema = streamSchema
    .omit({
    contributions: true,
    covered_ranges: true,
    reported_final_sizes: true,
})
    .extend({
    contribution_count: zod_1.z.number().int().nonnegative(),
    covered_range_count: zod_1.z.number().int().nonnegative(),
    reported_final_size_count: zod_1.z.number().int().nonnegative(),
});
/** Each page advertises exactly the retained item contract for its facet. */
exports.qlogViewPageSchema = zod_1.z.discriminatedUnion("facet", [
    zod_1.z.strictObject({
        facet: zod_1.z.literal("traces"),
        items: zod_1.z.array(traceSummarySchema),
    }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("streams"),
        items: zod_1.z.array(streamSummarySchema),
    }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("loss-declarations"),
        items: traceSchema.shape.loss_declarations,
    }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("incomplete-records"),
        items: traceSchema.shape.incomplete_fact_records,
    }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("contributions"),
        items: streamSchema.shape.contributions,
    }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("ranges"),
        items: streamSchema.shape.covered_ranges,
    }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("final-sizes"),
        items: streamSchema.shape.reported_final_sizes,
    }),
]);
var summarizeQlogCapture = function (qlog) {
    var traces = qlog.traces, context = __rest(qlog, ["traces"]);
    return __assign(__assign({}, context), { trace_count: traces.length, retained_stream_count: traces.reduce(function (sum, trace) { return sum + trace.streams.length; }, 0), loss_declaration_count: traces.reduce(function (sum, trace) { return sum + trace.loss_declarations.length; }, 0), incomplete_fact_record_count: traces.reduce(function (sum, trace) { return sum + trace.incomplete_fact_records.length; }, 0) });
};
exports.summarizeQlogCapture = summarizeQlogCapture;
var summarizeTrace = function (_a) {
    var streams = _a.streams, loss_declarations = _a.loss_declarations, incomplete_fact_records = _a.incomplete_fact_records, trace = __rest(_a, ["streams", "loss_declarations", "incomplete_fact_records"]);
    return (__assign(__assign({}, trace), { stream_count: streams.length, loss_declaration_count: loss_declarations.length, incomplete_fact_record_count: incomplete_fact_records.length }));
};
var summarizeStream = function (_a) {
    var contributions = _a.contributions, covered_ranges = _a.covered_ranges, reported_final_sizes = _a.reported_final_sizes, stream = __rest(_a, ["contributions", "covered_ranges", "reported_final_sizes"]);
    return (__assign(__assign({}, stream), { contribution_count: contributions.length, covered_range_count: covered_ranges.length, reported_final_size_count: reported_final_sizes.length }));
};
/** Array offsets refer to retained facts, whose scope remains all recorded events. */
var projectQlogCapturePage = function (qlog, view) {
    var invalid = function (field, message) {
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            { path: ["view", field], reason: "invalid_value", message: message },
        ]));
    };
    var slice = function (items) {
        return items.slice(view.offset, view.offset + view.limit);
    };
    var page;
    var total;
    if (view.facet === "traces") {
        total = qlog.traces.length;
        page = {
            facet: "traces",
            items: slice(qlog.traces).map(summarizeTrace),
        };
    }
    else {
        var matches = qlog.traces.filter(function (trace) { return trace.trace_index === view.trace_index; });
        if (matches.length !== 1)
            return invalid("trace_index", "Select one unambiguous retained trace index.");
        var trace = matches[0];
        if (view.facet === "streams") {
            total = trace.streams.length;
            page = {
                facet: "streams",
                items: slice(trace.streams).map(summarizeStream),
            };
        }
        else if (view.facet === "loss-declarations") {
            total = trace.loss_declarations.length;
            page = { facet: view.facet, items: slice(trace.loss_declarations) };
        }
        else if (view.facet === "incomplete-records") {
            total = trace.incomplete_fact_records.length;
            page = { facet: view.facet, items: slice(trace.incomplete_fact_records) };
        }
        else {
            var matches_1 = trace.streams.filter(function (stream) {
                return stream.stream_id === view.stream_id &&
                    stream.direction === view.direction;
            });
            if (matches_1.length !== 1)
                return invalid("stream_id", "Select one unambiguous retained stream ID and direction within the trace.");
            var stream = matches_1[0];
            if (view.facet === "contributions") {
                total = stream.contributions.length;
                page = { facet: view.facet, items: slice(stream.contributions) };
            }
            else if (view.facet === "ranges") {
                total = stream.covered_ranges.length;
                page = { facet: view.facet, items: slice(stream.covered_ranges) };
            }
            else {
                total = stream.reported_final_sizes.length;
                page = { facet: view.facet, items: slice(stream.reported_final_sizes) };
            }
        }
    }
    var _traces = qlog.traces, context = __rest(qlog, ["traces"]);
    return (0, result_js_1.ok)({
        context: context,
        page: page,
        coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, page.items.length, total),
    });
};
exports.projectQlogCapturePage = projectQlogCapturePage;
