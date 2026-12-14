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
exports.projectJavaScriptExportReturnShapes = void 0;
var jsonValue_js_1 = require("../jsonValue.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("./javascriptApplicationEvidenceSchemas.js");
var javascriptSemanticReturns_js_1 = require("./javascriptSemanticReturns.js");
/** Project one exact export/callable link into inert return-shape observations. */
var projectJavaScriptExportReturnShapes = function (input) {
    if (input.link.callableId === null || input.link.exportedName === null)
        return null;
    var callable = input.ir.callables.find(function (_a) {
        var callableId = _a.callableId;
        return callableId === input.link.callableId;
    });
    if (callable === undefined)
        return null;
    var projection = projectReturnSites(callable);
    var projectionOmitted = projection.omittedSites +
        projection.omittedFields +
        projection.omittedCoverage;
    var semanticOmitted = callable.returnCoverage.omittedCount;
    var complete = input.baseCoverage.status === "complete" &&
        callable.returnCoverage.status === "complete" &&
        projectionOmitted === 0;
    var limits = input.baseCoverage.limits;
    var omitted = semanticOmitted === null ? null : semanticOmitted + projectionOmitted;
    var coverage = complete
        ? input.baseCoverage
        : projectionOmitted > 0
            ? (0, javascriptApplicationEvidenceSchemas_js_1.truncatedApplicationCoverage)(limits, omitted)
            : (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)(limits, omitted);
    var limitations = __spreadArray(__spreadArray(__spreadArray([], input.ir.limitations, true), [
        "Return shapes are inferred from inert syntax and do not prove runtime behavior."
    ], false), (callable.returnSites.length === 0
        ? [
            "No direct return value was retained; runtime return behavior remains unknown.",
        ]
        : []), true);
    return {
        properties: jsonValue_js_1.jsonObjectSchema.parse({
            semantic_role: "export-return-shapes",
            module_path: input.modulePath,
            exported_name: input.link.exportedName,
            callable_id: callable.callableId,
            callable_kind: callable.kind,
            static_return_shapes: projection.shapes,
            return_shape_coverage: {
                status: callable.returnCoverage.status,
                retained_return_sites: projection.shapes.length,
                omitted_return_sites: semanticOmitted === null
                    ? null
                    : semanticOmitted + projection.omittedSites,
                omitted_fields: projection.omittedFields,
                omitted_property_coverage: projection.omittedCoverage,
                projection_complete: projectionOmitted === 0,
            },
        }),
        range: callable.location,
        coverage: coverage,
        limitations: limitations,
    };
};
exports.projectJavaScriptExportReturnShapes = projectJavaScriptExportReturnShapes;
var projectReturnSites = function (callable) {
    var retainedSites = callable.returnSites;
    var shapes = retainedSites.map(function (site) {
        var flattened = (0, javascriptSemanticReturns_js_1.flattenSemanticReturnValue)(site.value);
        var fields = flattened.fields.map(function (field) { return (__assign(__assign({}, field), { value: jsonValue_js_1.jsonValueSchema.parse(field.value) })); });
        var propertyCoverage = flattened.propertyCoverage;
        return {
            source_range: site.location,
            value_status: site.value.status,
            fields: fields,
            property_coverage: propertyCoverage,
        };
    });
    return {
        shapes: shapes,
        omittedSites: 0,
        omittedFields: 0,
        omittedCoverage: 0,
    };
};
