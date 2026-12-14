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
exports.buildWebBundleAnalysis = void 0;
var webBundleAnalysis_js_1 = require("./webBundleAnalysis.js");
var buildWebBundleAnalysis = function (inspection, sourceScripts, sourceMaps, accumulator) {
    var unavailable = inspection.scripts.items
        .filter(function (script) { return !script.source.included; })
        .map(function (_a) {
        var script_key = _a.script_key;
        return script_key;
    });
    var omittedScripts = captureBudgetOmission(inspection, "scripts");
    var omittedSourceMaps = sourceMaps.status === "not_requested"
        ? undefined
        : captureBudgetOmission(inspection, "source_maps");
    var sourceMapIncomplete = sourceMaps.status === "partial" || sourceMaps.status === "unavailable";
    var partial = accumulator.failedScripts.length > 0 ||
        accumulator.recoveredScripts.length > 0 ||
        unavailable.length > 0 ||
        sourceMapIncomplete ||
        omittedScripts !== undefined ||
        omittedSourceMaps !== undefined;
    return webBundleAnalysis_js_1.webBundleAnalysisSchema.parse({
        capture: buildCaptureObservation(inspection, sourceScripts),
        observations: {
            chunks: {
                nodes: sourceScripts.map(chunkNode),
                edges: accumulator.edges,
            },
            routes: accumulator.routes,
            endpoints: accumulator.endpoints,
            webmcp_declarations: accumulator.webMcp,
            source_maps: sourceMaps,
        },
        inferences: accumulator.inferences,
        unknowns: buildUnknowns({
            unavailable: unavailable,
            failedScripts: accumulator.failedScripts,
            recoveredScripts: accumulator.recoveredScripts,
            sourceMaps: sourceMaps,
            omittedScripts: omittedScripts,
            omittedSourceMaps: omittedSourceMaps,
        }),
        completeness: buildCompleteness({
            partial: partial,
            parsedScripts: accumulator.parsedScripts,
            parseFailures: accumulator.failedScripts.length,
            visitedNodes: accumulator.visitedNodes,
        }),
        limitations: bundleLimitations(),
    });
};
exports.buildWebBundleAnalysis = buildWebBundleAnalysis;
var buildCaptureObservation = function (inspection, sourceScripts) { return ({
    target_url: inspection.target.url,
    scripts_observed: inspection.scripts.total,
    scripts_analyzed: sourceScripts.length,
    source_artifacts: sourceScripts.map(sourceArtifact),
}); };
var sourceArtifact = function (script) {
    if (!script.source.included)
        throw new TypeError("Filtered source changed");
    var _a = script.source.artifact, _text = _a.text, artifact = __rest(_a, ["text"]);
    return __assign(__assign({}, artifact), { text_available: true });
};
var chunkNode = function (script) {
    if (!script.source.included)
        throw new TypeError("Filtered source changed");
    return {
        script_key: script.script_key,
        url: script.url,
        artifact_sha256: script.source.artifact.sha256,
        bytes: script.source.artifact.bytes,
    };
};
var buildUnknowns = function (input) {
    var _a;
    return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], (input.omittedScripts === undefined
        ? []
        : [
            {
                dimension: "script_inventory",
                reason: captureBudgetReason("script records", input.omittedScripts),
                affected_script_keys: [],
            },
        ]), true), (input.unavailable.length === 0
        ? []
        : [
            {
                dimension: "script_source",
                reason: "Source artifact was not captured",
                affected_script_keys: input.unavailable,
            },
        ]), true), (input.failedScripts.length === 0
        ? []
        : [
            {
                dimension: "javascript_ast",
                reason: "One or more source artifacts could not be parsed",
                affected_script_keys: __spreadArray([], input.failedScripts, true),
            },
        ]), true), (input.recoveredScripts.length === 0
        ? []
        : [
            {
                dimension: "javascript_ast",
                reason: "The parser recovered from errors in one or more source artifacts; findings may be incomplete",
                affected_script_keys: __spreadArray([], input.recoveredScripts, true),
            },
        ]), true), (input.omittedSourceMaps === undefined
        ? []
        : [
            {
                dimension: "source_maps",
                reason: captureBudgetReason("source-map declarations", input.omittedSourceMaps),
                affected_script_keys: [],
            },
        ]), true), (input.sourceMaps.status === "not_requested" ||
        input.sourceMaps.status === "included"
        ? []
        : [
            {
                dimension: "source_maps",
                reason: (_a = input.sourceMaps.limitation) !== null && _a !== void 0 ? _a : "One or more requested source maps were unavailable or incomplete",
                affected_script_keys: input.sourceMaps.items
                    .filter(function (_a) {
                    var status = _a.status;
                    return status !== "included";
                })
                    .map(function (_a) {
                    var script_key = _a.script_key;
                    return script_key;
                })
                    .sort(),
            },
        ]), true);
};
var captureBudgetOmission = function (inspection, section) {
    var exclusions = inspection.completeness.excluded.filter(function (exclusion) {
        return exclusion.section === section &&
            exclusion.reason === "resource_budget_exhausted";
    });
    if (exclusions.length === 0)
        return undefined;
    if (exclusions.some(function (_a) {
        var count = _a.count;
        return count === null;
    }))
        return null;
    return exclusions.reduce(function (sum, _a) {
        var count = _a.count;
        return sum + (count !== null && count !== void 0 ? count : 0);
    }, 0);
};
var captureBudgetReason = function (label, count) {
    return count === null
        ? "Capture omitted an unknown number of ".concat(label, " because its resource budget was exhausted.")
        : "Capture omitted ".concat(String(count), " ").concat(label, " because its resource budget was exhausted.");
};
var buildCompleteness = function (input) { return ({
    status: input.partial ? "partial" : "complete",
    parsed_scripts: input.parsedScripts,
    parse_failures: input.parseFailures,
    visited_ast_nodes: input.visitedNodes,
}); };
var bundleLimitations = function () { return [
    "Static bundle findings are observations or bounded inferences; REA does not execute captured JavaScript.",
    "Bare string arguments of unbound HTTP-method-named calls are low-confidence endpoint candidates; form, translation, storage and other APIs can use the same syntax. URL-shaped findings still do not prove network execution.",
    'Endpoint candidates are deduplicated by script, value and detector; basis retains only the first matching source coordinate. They are not a complete call-site inventory or a runtime occurrence count. completeness.status="complete" describes examination of captured source, not a call-site census.',
    "String-built routes and endpoints, encrypted configuration, and server-side behavior may remain unknown.",
    "Page-declared WebMCP metadata is untrusted and is never registered or invoked as an REA tool.",
]; };
