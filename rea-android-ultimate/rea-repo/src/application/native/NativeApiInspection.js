"use strict";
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
exports.projectNativeApiInspection = void 0;
var nativeApiBoundary_js_1 = require("../../domain/native/nativeApiBoundary.js");
var unavailableBoundary = function () { return ({
    available: false,
    reason: "The selected provider did not expose a structured native API boundary model.",
    residual_unknowns: [
        "What are the function's return and parameter boundary types?",
        "Does this function dispatch through a jump table with recoverable data addresses?",
    ],
}); };
/** Project one analyzed-function dossier into inspectable native API substeps. */
var projectNativeApiInspection = function (dossier) {
    var _a;
    var boundary = (_a = dossier.native_api) !== null && _a !== void 0 ? _a : unavailableBoundary();
    var unsupportedBranches = boundary.available
        ? []
        : ["structured-boundary-types", "jump-table-data-mapping"];
    var residualUnknowns = boundary.available
        ? availableResidualUnknowns(boundary)
        : boundary.residual_unknowns;
    return nativeApiBoundary_js_1.nativeApiInspectionResultSchema.parse({
        procedure: {
            address: dossier.procedure.address,
            name: dossier.procedure.name,
        },
        boundary: boundary,
        substeps: [
            {
                operation: "analyze_function",
                status: "completed",
                observations: [
                    "provider function dossier",
                    "provider pseudocode classification",
                    "provider control-flow observations",
                ],
            },
            {
                operation: "project_native_api_boundary",
                status: boundary.available ? "completed" : "unsupported",
                observations: boundary.available
                    ? [
                        "return and parameter boundary types",
                        "confidence and inference evidence",
                        "jump-table dispatch, data, and target addresses",
                    ]
                    : [boundary.reason],
            },
            {
                operation: "preserve_residual_unknowns",
                status: "completed",
                observations: residualUnknowns.length === 0
                    ? ["no additional structured-boundary unknowns"]
                    : residualUnknowns,
            },
        ],
        unsupported_branches: unsupportedBranches,
        residual_unknowns: residualUnknowns,
    });
};
exports.projectNativeApiInspection = projectNativeApiInspection;
var availableResidualUnknowns = function (boundary) {
    var unknowns = [];
    for (var _i = 0, _a = boundary.jump_tables; _i < _a.length; _i++) {
        var table = _a[_i];
        if (table.default_targets.length === 0)
            unknowns.push("Which default or out-of-range path, if any, belongs to the dispatch at ".concat(table.dispatch_address, "?"));
        if (table.mappings.length === 0)
            unknowns.push("Which case values and targets belong to the dispatch at ".concat(table.dispatch_address, "?"));
        if (table.data_sources.length === 0)
            unknowns.push("What backing data address produced the jump table dispatched at ".concat(table.dispatch_address, "?"));
        if (table.data_sources.some(function (_a) {
            var count = _a.entry_count, size = _a.entry_size_bytes;
            return count === null || size === null;
        }))
            unknowns.push("What are the exact entry size and count for candidate jump-table data dispatched at ".concat(table.dispatch_address, "?"));
        if (table.mappings.some(function (_a) {
            var value = _a.case_value;
            return value === null;
        }))
            unknowns.push("Which source-level case values correspond to every target dispatched at ".concat(table.dispatch_address, "?"));
    }
    for (var _b = 0, _c = __spreadArray([boundary.return_type], boundary.parameters, true); _b < _c.length; _b++) {
        var value = _c[_b];
        if (value.confidence === "low")
            unknowns.push("Can the inferred ".concat(value.role, " type ").concat(value.data_type, " be confirmed with imported metadata or an ABI probe?"));
    }
    return __spreadArray([], new Set(unknowns), true);
};
