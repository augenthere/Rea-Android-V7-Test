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
exports.projectNativeFunctionView = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var analysisViewText_js_1 = require("./analysisViewText.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var jsonValue_js_1 = require("../jsonValue.js");
var result_js_1 = require("../result.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var viewError = function (message) {
    return (0, analysisViewErrors_js_1.analysisViewInputError)([
        { path: ["view"], reason: "invalid_value", message: message },
    ]);
};
var parentFields = function (parent, dossier, artifact) {
    var _a;
    var flow = dossier.native_value_flow;
    var api = dossier.native_api;
    var unknowns = [];
    if (flow === null)
        unknowns.push("native_value_flow was not recorded");
    else if (!flow.available)
        unknowns.push("native_value_flow unavailable: " + flow.reason);
    else if (flow.truncated)
        unknowns.push("native_value_flow is truncated; omitted observations remain unknown");
    if (api === null)
        unknowns.push("native_api was not recorded");
    else if (!api.available)
        unknowns.push.apply(unknowns, __spreadArray(["native_api unavailable: " + api.reason], api.residual_unknowns, false));
    return {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "analyze_function",
        parent_digest: parent.evidenceId.slice(3),
        procedure_address: dossier.procedure.address,
        artifact: artifact,
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], parent.limitations, true), dossier.limitations, true), ((_a = flow === null || flow === void 0 ? void 0 : flow.limitations) !== null && _a !== void 0 ? _a : []), true), ((api === null || api === void 0 ? void 0 : api.available) ? api.limitations : []), true)),
        unknowns: (0, canonicalOrdering_js_1.uniqueSorted)(unknowns),
    };
};
var nativeRows = function (dossier, facet) {
    var sourceFlow = dossier.native_value_flow;
    var flow = (sourceFlow === null || sourceFlow === void 0 ? void 0 : sourceFlow.available) ? sourceFlow : undefined;
    return {
        assembly: dossier.assembly,
        basic_blocks: dossier.basic_blocks,
        comments: dossier.comments,
        callers: dossier.callers,
        callees: dossier.callees,
        incoming_references: dossier.incoming_references,
        outgoing_references: dossier.outgoing_references,
        unresolved_calls: dossier.unresolved_calls,
        referenced_strings: dossier.referenced_strings,
        referenced_names: dossier.referenced_names,
        swift_string_literals: dossier.swift_string_literals,
        swift_string_literal_omissions: dossier.swift_string_literal_omissions,
        value_flow_operations: flow === null || flow === void 0 ? void 0 : flow.operations,
        value_flow_def_use: flow === null || flow === void 0 ? void 0 : flow.def_use,
        value_flow_effects: flow === null || flow === void 0 ? void 0 : flow.effects,
        value_flow_parameters: flow === null || flow === void 0 ? void 0 : flow.parameters,
        value_flow_parameter_uses: flow === null || flow === void 0 ? void 0 : flow.parameter_uses,
    }[facet];
};
/** Project bounded native function facets from complete retained Evidence without reanalysis. */
var projectNativeFunctionView = function (parent, dossier, view) {
    var _a, _b, _c;
    if (view.kind !== "native")
        return (0, result_js_1.err)(viewError("analyze_function Evidence requires a native view."));
    var artifact = parent.artifact;
    if (!artifact)
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["source", "subject"],
                reason: "invalid_value",
                message: "Native function Evidence requires an artifact-bound subject.",
            },
        ]));
    var common = parentFields(parent, dossier, artifact);
    var availabilityKeys = {
        incoming_references: "references",
        outgoing_references: "references",
        referenced_strings: "strings_names",
        referenced_names: "strings_names",
        basic_blocks: "cfg",
    };
    var availabilityKey = (_a = availabilityKeys[view.facet]) !== null && _a !== void 0 ? _a : view.facet;
    var availability = (_b = dossier.facet_availability) === null || _b === void 0 ? void 0 : _b[availabilityKey];
    if ((availability === null || availability === void 0 ? void 0 : availability.available) === false)
        common.unknowns = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], common.unknowns, true), [availability.reason], false));
    var singleton = function (item) { return (__assign({ kind: "native", view: view, item: jsonValue_js_1.jsonValueSchema.parse(item), coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(1, 1) }, common)); };
    if ((availability === null || availability === void 0 ? void 0 : availability.available) === false)
        return (0, result_js_1.ok)(singleton(availability));
    var flow = dossier.native_value_flow;
    if (view.facet === "procedure" ||
        view.facet === "native_api" ||
        view.facet === "value_flow_summary") {
        if (view.offset !== 0)
            return (0, result_js_1.err)(viewError("Singleton native facets require offset 0."));
        if (view.facet === "procedure")
            return (0, result_js_1.ok)(singleton(dossier.procedure));
        if (view.facet === "native_api")
            return (0, result_js_1.ok)(singleton((_c = dossier.native_api) !== null && _c !== void 0 ? _c : { available: false, reason: "not recorded" }));
        var status_1 = flow === null
            ? { available: false, reason: "not recorded" }
            : !flow.available
                ? { available: false, reason: flow.reason }
                : {
                    available: true,
                    provenance: flow.provenance,
                    truncated: flow.truncated,
                    omitted_operations_lower_bound: flow.omitted_operations_lower_bound,
                    known_omitted_inputs: flow.known_omitted_inputs,
                    known_omitted_edges: flow.known_omitted_edges,
                    operations: flow.operations.length,
                    def_use: flow.def_use.length,
                    effects: flow.effects.length,
                    parameters: flow.parameters.length,
                    parameter_uses: flow.parameter_uses.length,
                };
        return (0, result_js_1.ok)(singleton(status_1));
    }
    if (view.facet === "pseudocode") {
        var page = (0, analysisViewText_js_1.analysisTextPage)(dossier.pseudocode, view.offset, view.limit);
        return page.ok
            ? (0, result_js_1.ok)(__assign(__assign({ kind: "native", view: view }, page.value), common))
            : page;
    }
    var rows = nativeRows(dossier, view.facet);
    if (rows === undefined)
        return (0, result_js_1.ok)(singleton({
            available: false,
            // Only value-flow facets inherit the value-flow failure reason; an
            // older dossier simply has no unresolved_calls record, and a target
            // whose provider does not decode Swift literals has no such record.
            reason: view.facet.startsWith("value_flow_") && (flow === null || flow === void 0 ? void 0 : flow.available) === false
                ? flow.reason
                : "not recorded",
        }));
    var items = rows.slice(view.offset, view.offset + view.limit);
    return (0, result_js_1.ok)(__assign({ kind: "native", view: view, item: jsonValue_js_1.jsonValueSchema.parse(items), coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, items.length, rows.length) }, common));
};
exports.projectNativeFunctionView = projectNativeFunctionView;
