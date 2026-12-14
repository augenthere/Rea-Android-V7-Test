"use strict";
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
exports.withoutDeliveryDetail = exports.retainedSummaryDelivery = void 0;
var AnalysisViewService_js_1 = require("../application/analysisView/AnalysisViewService.js");
var result_js_1 = require("../domain/result.js");
/**
 * Summary delivery for the named operations: refuse it before analysis when
 * this server retains no Evidence, then return the retained summary view.
 */
var retainedSummaryDelivery = function (operations, options) {
    var retention = {
        recordEvidence: options.recordEvidence,
        evidenceById: options.evidenceById,
    };
    var selected = function (operation, parameters) {
        return operations.has(operation) && parameters.detail === "summary";
    };
    return {
        preflight: function (operation, parameters) {
            return selected(operation, parameters)
                ? (0, AnalysisViewService_js_1.requireAnalysisViewRetention)(operation, retention)
                : (0, result_js_1.ok)(null);
        },
        projectEvidence: function (operation, parameters, evidence) {
            return selected(operation, parameters)
                ? (0, AnalysisViewService_js_1.summarizeRetainedAnalysis)(evidence, retention)
                : (0, result_js_1.ok)(evidence);
        },
    };
};
exports.retainedSummaryDelivery = retainedSummaryDelivery;
/** Delivery detail selects a response shape; it never reaches tools or Evidence identity. */
var withoutDeliveryDetail = function (operations) {
    return function (operation, parameters) {
        if (!operations.has(operation))
            return parameters;
        var _detail = parameters.detail, selected = __rest(parameters, ["detail"]);
        return selected;
    };
};
exports.withoutDeliveryDetail = withoutDeliveryDetail;
