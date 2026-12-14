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
exports.processTraceOutcomesDiffer = exports.compareProcessTraces = void 0;
var processTraceEvaluation_js_1 = require("./processTraceEvaluation.js");
var processTraceSpecification_js_1 = require("./processTraceSpecification.js");
/** Compare two captures against an explicit finite trace language. */
var compareProcessTraces = function (left, right, specificationInput) {
    var specification = processTraceSpecification_js_1.processTraceSpecificationSchema.parse(specificationInput);
    var leftEvaluation = (0, processTraceEvaluation_js_1.evaluateProcessTraceSide)(left, specification);
    var rightEvaluation = (0, processTraceEvaluation_js_1.evaluateProcessTraceSide)(right, specification);
    var diagnostic = leftEvaluation.diagnostic === null
        ? rightEvaluation.diagnostic === null
            ? null
            : __assign({ side: "right" }, rightEvaluation.diagnostic)
        : __assign({ side: "left" }, leftEvaluation.diagnostic);
    var outcomesDiffer = leftEvaluation.result.status !== rightEvaluation.result.status ||
        JSON.stringify(leftEvaluation.result.raw_trace.map(function (_a) {
            var event_id = _a.event_id;
            return event_id;
        })) !==
            JSON.stringify(rightEvaluation.result.raw_trace.map(function (_a) {
                var event_id = _a.event_id;
                return event_id;
            }));
    return processTraceEvaluation_js_1.processTraceComparisonResultSchema.parse({
        verdict: leftEvaluation.result.status === "unknown" ||
            rightEvaluation.result.status === "unknown"
            ? "unknown"
            : leftEvaluation.result.status === "pass" &&
                rightEvaluation.result.status === "pass"
                ? "equivalent"
                : outcomesDiffer
                    ? "different"
                    : "nonconforming",
        left: leftEvaluation.result,
        right: rightEvaluation.result,
        diagnostic: diagnostic,
    });
};
exports.compareProcessTraces = compareProcessTraces;
/** Whether trace conformance or raw declared order differs across captures. */
var processTraceOutcomesDiffer = function (comparison) {
    return comparison.left.status !== comparison.right.status ||
        JSON.stringify(comparison.left.raw_trace.map(function (_a) {
            var event_id = _a.event_id;
            return event_id;
        })) !==
            JSON.stringify(comparison.right.raw_trace.map(function (_a) {
                var event_id = _a.event_id;
                return event_id;
            }));
};
exports.processTraceOutcomesDiffer = processTraceOutcomesDiffer;
