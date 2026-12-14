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
exports.compareProcessCaptures = exports.processDimensionObservations = exports.processCaptureComparisonSchema = exports.deriveProcessComparisonStatus = exports.PROCESS_COMPARISON_DIMENSIONS = exports.comparisonStatusSchema = void 0;
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var processCaptureCoverage_js_1 = require("./processCaptureCoverage.js");
var processObservation_js_1 = require("./processObservation.js");
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var jsonValue_js_1 = require("../jsonValue.js");
var processTraceEvaluation_js_1 = require("./processTraceEvaluation.js");
var processTraceDimensionProjection_js_1 = require("./processTraceDimensionProjection.js");
var processTraceComparison_js_1 = require("./processTraceComparison.js");
var OPERATION = "compare_process_captures";
/** Comparison classification that never equates incomplete evidence. */
exports.comparisonStatusSchema = zod_1.z.enum([
    "unchanged",
    "added",
    "removed",
    "changed",
    "truncated",
    "unknown",
    "contradiction",
]);
/** Canonical ordered dimensions that contribute to an overall process status. */
exports.PROCESS_COMPARISON_DIMENSIONS = [
    "terminal",
    "interaction",
    "exit",
    "filesystem",
    "process",
];
/** Derive the overall comparison status from every process dimension. */
var deriveProcessComparisonStatus = function (dimensions) {
    if (dimensions.includes("truncated"))
        return "truncated";
    if (dimensions.some(function (status) {
        return ["changed", "added", "removed"].includes(status);
    }))
        return "changed";
    return dimensions.includes("unknown") ? "unknown" : "unchanged";
};
exports.deriveProcessComparisonStatus = deriveProcessComparisonStatus;
/** Pure normalized comparison between two captures. */
exports.processCaptureComparisonSchema = zod_1.z
    .object({
    status: exports.comparisonStatusSchema,
    terminal: exports.comparisonStatusSchema,
    interaction: exports.comparisonStatusSchema,
    exit: exports.comparisonStatusSchema,
    filesystem: exports.comparisonStatusSchema,
    process: exports.comparisonStatusSchema,
    first_divergence: zod_1.z.discriminatedUnion("status", [
        zod_1.z.object({ status: zod_1.z.literal("none") }),
        zod_1.z.object({ status: zod_1.z.literal("unknown"), reason: zod_1.z.string() }),
        zod_1.z.object({
            status: zod_1.z.literal("found"),
            dimension: zod_1.z.enum([
                "terminal",
                "interaction",
                "exit",
                "filesystem",
                "process",
            ]),
            index: zod_1.z.number().int().nonnegative(),
            left_at_ms: zod_1.z.number().int().nonnegative().nullable(),
            right_at_ms: zod_1.z.number().int().nonnegative().nullable(),
            left: jsonValue_js_1.jsonValueSchema.nullable(),
            right: jsonValue_js_1.jsonValueSchema.nullable(),
        }),
    ]),
    trace: processTraceEvaluation_js_1.processTraceComparisonResultSchema.optional(),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .superRefine(function (comparison, context) {
    var expected = (0, exports.deriveProcessComparisonStatus)(exports.PROCESS_COMPARISON_DIMENSIONS.map(function (dimension) { return comparison[dimension]; }));
    if (comparison.status !== expected)
        context.addIssue({
            code: "custom",
            message: "Process comparison status contradicts its dimensions",
            path: ["status"],
        });
});
var terminalObservations = function (capture) {
    return __spreadArray(__spreadArray([], capture.frames.map(function (frame) { return (__assign({ kind: "raw" }, (0, processObservation_js_1.comparableTerminalFrame)(frame))); }), true), capture.rendered_frames.map(function (frame) { return (__assign({ kind: "rendered" }, frame)); }), true).sort(function (left, right) {
        var time = left.at_ms - right.at_ms;
        if (time !== 0)
            return time;
        if (left.kind !== right.kind)
            return left.kind === "raw" ? -1 : 1;
        return left.sequence - right.sequence;
    });
};
var filesystemObservations = function (capture) {
    return capture.filesystem_checkpoints;
};
var sameJsonValue = function (left, right) {
    var encodedLeft = (0, canonicalize_1.default)(left);
    return encodedLeft !== undefined && encodedLeft === (0, canonicalize_1.default)(right);
};
/** Canonical observations for one process-comparison dimension. */
var processDimensionObservations = function (capture, dimension) {
    switch (dimension) {
        case "terminal":
            return terminalObservations(capture);
        case "interaction":
            return capture.interaction_events;
        case "exit":
            return [__assign(__assign({}, capture.exit), { settlement: capture.settlement })];
        case "filesystem":
            return filesystemObservations(capture);
        case "process":
            return capture.process_samples;
    }
};
exports.processDimensionObservations = processDimensionObservations;
var classifyCollection = function (left, right) {
    if (sameJsonValue(left, right))
        return "unchanged";
    if (left.length === 0)
        return "added";
    if (right.length === 0)
        return "removed";
    return "changed";
};
var hasUnknown = function (capture, scope) { return capture.residual_unknowns.some(function (item) { return item.scope === scope; }); };
// Interactions record when their outcome was observed as the dispatch time;
// every other timed observation uses at_ms.
var EVENT_TIME_FIELD = {
    terminal: "at_ms",
    interaction: "dispatched_at_ms",
    exit: "at_ms",
    filesystem: "at_ms",
    process: "at_ms",
};
var eventTime = function (dimension, value) {
    if (typeof value !== "object" || value === null)
        return null;
    var time = Reflect.get(value, EVENT_TIME_FIELD[dimension]);
    return typeof time === "number" && Number.isSafeInteger(time) && time >= 0
        ? time
        : null;
};
var firstCollectionDivergence = function (dimension, left, right) {
    var _a, _b;
    var length = Math.max(left.length, right.length);
    for (var index = 0; index < length; index += 1) {
        var leftValue = (_a = left[index]) !== null && _a !== void 0 ? _a : null;
        var rightValue = (_b = right[index]) !== null && _b !== void 0 ? _b : null;
        if (sameJsonValue(leftValue, rightValue))
            continue;
        return {
            status: "found",
            dimension: dimension,
            index: index,
            left_at_ms: eventTime(dimension, leftValue),
            right_at_ms: eventTime(dimension, rightValue),
            left: jsonValue_js_1.jsonValueSchema.parse(leftValue),
            right: jsonValue_js_1.jsonValueSchema.parse(rightValue),
        };
    }
    return null;
};
var chooseFirstDivergence = function (candidates) {
    var _a;
    var found = candidates.filter(function (candidate) {
        return candidate !== null;
    });
    return ((_a = found.sort(function (left, right) {
        var _a, _b, _c, _d;
        var leftTime = Math.min((_a = left.left_at_ms) !== null && _a !== void 0 ? _a : Number.MAX_SAFE_INTEGER, (_b = left.right_at_ms) !== null && _b !== void 0 ? _b : Number.MAX_SAFE_INTEGER);
        var rightTime = Math.min((_c = right.left_at_ms) !== null && _c !== void 0 ? _c : Number.MAX_SAFE_INTEGER, (_d = right.right_at_ms) !== null && _d !== void 0 ? _d : Number.MAX_SAFE_INTEGER);
        return leftTime - rightTime;
    })[0]) !== null && _a !== void 0 ? _a : { status: "none" });
};
var assertComparable = function (left, right, options) {
    var _a;
    if (left.manifest.comparison_contract_sha256 !==
        right.manifest.comparison_contract_sha256) {
        var fields = differingContractFields(left.manifest.comparison_contract, right.manifest.comparison_contract);
        throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
            {
                path: ["right"],
                reason: "invalid_value",
                message: "Process captures have incompatible comparison contracts".concat(fields.length === 0 ? "" : "; these scenario fields differ: ".concat(fields.join(", ")), ". Capture both scenarios with the same values for these fields, then compare them."),
                expected: fields,
            },
        ]);
    }
    if (options.maxCaptureAgeMs === undefined)
        return;
    var maxCaptureAgeMs = options.maxCaptureAgeMs;
    var now = ((_a = options.now) !== null && _a !== void 0 ? _a : Date.now)();
    var stale = [
        ["left", left],
        ["right", right],
    ].flatMap(function (_a) {
        var side = _a[0], manifest = _a[1].manifest;
        var age = now - Date.parse(manifest.completed_at);
        return age > maxCaptureAgeMs
            ? [
                "".concat(side, " completed at ").concat(manifest.completed_at, " (").concat(String(age), " ms ago)"),
            ]
            : [];
    });
    if (stale.length > 0)
        throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
            {
                path: ["max_capture_age_ms"],
                reason: "out_of_range",
                message: "Process capture exceeds max_capture_age_ms ".concat(String(maxCaptureAgeMs), ": ").concat(stale.join("; "), ". Recapture the stale scenario or raise max_capture_age_ms."),
            },
        ]);
};
/** Name top-level contract fields whose canonical values differ. */
var differingContractFields = function (left, right) {
    return __spreadArray([], new Set(__spreadArray(__spreadArray([], Object.keys(left), true), Object.keys(right), true)), true).filter(function (field) {
        return !Object.hasOwn(left, field) ||
            !Object.hasOwn(right, field) ||
            (0, canonicalize_1.default)(left[field]) !== (0, canonicalize_1.default)(right[field]);
    })
        .sort();
};
var LOCATION_SOURCES = {
    frames: "terminal_raw",
    rendered_frames: "terminal_rendered",
    interaction_events: "interaction",
    lifecycle: "lifecycle",
    process_samples: "process",
    filesystem_checkpoints: "filesystem",
};
var applyTraceVerdict = function (dimensions, specification, trace, captures) {
    var _a, _b;
    var traceShowsDifference = (0, processTraceComparison_js_1.processTraceOutcomesDiffer)(trace);
    var traceStatus = trace.verdict === "unknown"
        ? "unknown"
        : trace.verdict === "equivalent" || !traceShowsDifference
            ? "unchanged"
            : "changed";
    var sources = new Set(specification.events.map(function (_a) {
        var source = _a.source;
        return source;
    }));
    var covered = (0, processTraceDimensionProjection_js_1.dimensionsForTraceSources)(sources);
    // A different verdict names the failing events and observations; attribute
    // it only to their dimensions; unrelated comparisons keep their own status,
    // including unknown coverage and independently observed additions/removals.
    var diagnosticSources = new Set(__spreadArray(__spreadArray([], specification.events
        .filter(function (_a) {
        var _b;
        var id = _a.id;
        return ((_b = trace.diagnostic) === null || _b === void 0 ? void 0 : _b.event_ids.includes(id)) === true;
    })
        .map(function (_a) {
        var source = _a.source;
        return source;
    }), true), ((_b = (_a = trace.diagnostic) === null || _a === void 0 ? void 0 : _a.locations) !== null && _b !== void 0 ? _b : []).map(function (_a) {
        var collection = _a.collection;
        return LOCATION_SOURCES[collection];
    }), true));
    var attributed = diagnosticSources.size > 0
        ? (0, processTraceDimensionProjection_js_1.dimensionsForTraceSources)(diagnosticSources)
        : covered;
    var statusFor = function (dimension) {
        var exact = dimensions[dimension];
        if (!covered.has(dimension))
            return exact;
        if (trace.verdict === "nonconforming")
            return exact;
        if (trace.verdict === "different")
            return traceShowsDifference && attributed.has(dimension)
                ? "changed"
                : exact;
        if (trace.verdict === "unknown" &&
            ["changed", "added", "removed"].includes(exact))
            return exact;
        return (0, processTraceDimensionProjection_js_1.traceCoversObservedDimension)(dimension, sources, captures[0], captures[1])
            ? traceStatus
            : exact;
    };
    return {
        terminal: statusFor("terminal"),
        interaction: statusFor("interaction"),
        exit: statusFor("exit"),
        filesystem: statusFor("filesystem"),
        process: statusFor("process"),
    };
};
var compareDimensions = function (left, right, sameNormalization) {
    var classify = function (scope, leftValues, rightValues, source) {
        return !sameNormalization ||
            hasUnknown(left, scope) ||
            hasUnknown(right, scope) ||
            (0, processCaptureCoverage_js_1.processSourceTruncated)(left, source) ||
            (0, processCaptureCoverage_js_1.processSourceTruncated)(right, source)
            ? "unknown"
            : classifyCollection(leftValues, rightValues);
    };
    return {
        terminal: classify("terminal", terminalObservations(left), terminalObservations(right), "terminal_rendered"),
        interaction: classify("interaction", left.interaction_events, right.interaction_events, "interaction"),
        exit: hasUnknown(left, "exit") || hasUnknown(right, "exit")
            ? "unknown"
            : sameJsonValue({ exit: left.exit, settlement: left.settlement }, { exit: right.exit, settlement: right.settlement })
                ? "unchanged"
                : "changed",
        filesystem: classify("filesystem", filesystemObservations(left), filesystemObservations(right), "filesystem"),
        process: classify("process", left.process_samples, right.process_samples, "process"),
    };
};
/**
 * Compare two process capture observations without treating absence as proof.
 *
 * Observed differences outrank residual unknowns. A capture may therefore be
 * definitively changed in one dimension while completeness remains unknown.
 */
var compareProcessCaptures = function (left, right, options) {
    if (options === void 0) { options = {}; }
    assertComparable(left, right, options);
    var sameNormalization = sameJsonValue(left.normalization, right.normalization);
    var exactDimensions = compareDimensions(left, right, sameNormalization);
    var trace = options.traceSpecification === undefined
        ? undefined
        : (0, processTraceComparison_js_1.compareProcessTraces)(left, right, options.traceSpecification);
    var dimensions = trace === undefined || options.traceSpecification === undefined
        ? exactDimensions
        : applyTraceVerdict(exactDimensions, options.traceSpecification, trace, [
            left,
            right,
        ]);
    var divergenceCandidates = exports.PROCESS_COMPARISON_DIMENSIONS.map(function (dimension) {
        return dimensions[dimension] === "unknown"
            ? null
            : firstCollectionDivergence(dimension, (0, exports.processDimensionObservations)(left, dimension), (0, exports.processDimensionObservations)(right, dimension));
    });
    var observedFirstDivergence = chooseFirstDivergence(divergenceCandidates.map(function (candidate) {
        return candidate !== null &&
            (trace === null || trace === void 0 ? void 0 : trace.verdict) === "equivalent" &&
            dimensions[candidate.dimension] === "unchanged"
            ? null
            : candidate;
    }));
    var firstDivergence = left.truncated || right.truncated
        ? {
            status: "unknown",
            reason: "Incomplete observations prevent locating the first divergence; unaffected dimensions retain their comparisons.",
        }
        : (trace === null || trace === void 0 ? void 0 : trace.verdict) === "equivalent" &&
            (0, exports.deriveProcessComparisonStatus)(exports.PROCESS_COMPARISON_DIMENSIONS.map(function (dimension) { return dimensions[dimension]; })) === "unchanged"
            ? { status: "none" }
            : observedFirstDivergence.status === "found"
                ? observedFirstDivergence
                : !sameNormalization ||
                    left.residual_unknowns.length > 0 ||
                    right.residual_unknowns.length > 0
                    ? {
                        status: "unknown",
                        reason: "Residual unknowns prevent proving that no divergence occurred.",
                    }
                    : observedFirstDivergence;
    var observedStatus = (0, exports.deriveProcessComparisonStatus)(exports.PROCESS_COMPARISON_DIMENSIONS.map(function (dimension) { return dimensions[dimension]; }));
    return __assign(__assign(__assign(__assign({ status: observedStatus }, dimensions), { first_divergence: firstDivergence }), (trace === undefined ? {} : { trace: trace })), { limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], left.limitations, true), right.limitations, true), left.residual_unknowns.map(function (_a) {
            var reason = _a.reason;
            return reason;
        }), true), right.residual_unknowns.map(function (_a) {
            var reason = _a.reason;
            return reason;
        }), true), (sameNormalization ? [] : ["Capture normalization rules differ."]), true) });
};
exports.compareProcessCaptures = compareProcessCaptures;
