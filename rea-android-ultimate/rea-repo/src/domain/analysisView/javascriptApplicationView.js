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
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
exports.projectJavaScriptApplicationView = exports.javascriptModulePath = void 0;
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var jsonValue_js_1 = require("../jsonValue.js");
var result_js_1 = require("../result.js");
var javascriptApplicationCoverage_js_1 = require("./javascriptApplicationCoverage.js");
var javascriptFactsView_js_1 = require("./javascriptFactsView.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var OPERATION = "inspect_analysis_view";
var inputError = function (issues) { return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, issues); };
var jsIncompatible = function (detail) {
    return inputError([
        {
            path: ["view"],
            reason: "invalid_value",
            message: detail,
        },
    ]);
};
/** Exact module path or original source-map reference, when available. */
var javascriptModulePath = function (node) {
    if (node.identity.strategy === "canonical-path")
        return node.identity.path;
    if (node.identity.strategy === "source-map-original")
        return node.identity.original_source;
    for (var _i = 0, _a = node.observations; _i < _a.length; _i++) {
        var observation = _a[_i];
        var path = observation.properties.path;
        if (typeof path === "string")
            return path;
        var location_1 = observation.evidence.location;
        if (location_1.available && location_1.value.kind === "artifact-path")
            return location_1.value.path;
        if (location_1.available && location_1.value.kind === "source-range")
            return location_1.value.source;
    }
    return null;
};
exports.javascriptModulePath = javascriptModulePath;
var isModuleNode = function (node) {
    return node.kind === "javascript-asset" ||
        node.kind === "javascript-module" ||
        node.kind === "source-module";
};
/** One owner for the module kinds and path semantics of every module view. */
function moduleEntries(nodes) {
    var _i, nodes_1, node;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _i = 0, nodes_1 = nodes;
                _a.label = 1;
            case 1:
                if (!(_i < nodes_1.length)) return [3 /*break*/, 4];
                node = nodes_1[_i];
                if (!isModuleNode(node)) return [3 /*break*/, 3];
                return [4 /*yield*/, { node: node, path: (0, exports.javascriptModulePath)(node) }];
            case 2:
                _a.sent();
                _a.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}
/** Scan retained order once; materialize only the requested matching page. */
var modulePage = function (nodes, view) {
    var _a, _b;
    var entries = [];
    var total = 0;
    for (var _i = 0, _c = moduleEntries(nodes); _i < _c.length; _i++) {
        var entry = _c[_i];
        if (((_a = view.where) === null || _a === void 0 ? void 0 : _a.kind) !== undefined && entry.node.kind !== view.where.kind)
            continue;
        if (((_b = view.where) === null || _b === void 0 ? void 0 : _b.path) !== undefined && entry.path !== view.where.path)
            continue;
        if (total >= view.offset && entries.length < view.limit)
            entries.push(entry);
        total += 1;
    }
    return { entries: entries, total: total };
};
var exportNames = function (node) {
    var _a;
    var names = new Set();
    for (var _i = 0, _b = node.observations; _i < _b.length; _i++) {
        var observation = _b[_i];
        var value = (_a = observation.properties.export_names) !== null && _a !== void 0 ? _a : observation.properties.exports;
        if (!Array.isArray(value))
            continue;
        for (var _c = 0, value_1 = value; _c < value_1.length; _c++) {
            var entry = value_1[_c];
            if (typeof entry === "string")
                names.add(entry);
        }
    }
    return __spreadArray([], names, true);
};
var nodeHashes = function (node) {
    var hashes = new Set();
    var identity = node.identity;
    if (identity.strategy === "content-digest")
        hashes.add(identity.sha256);
    if (identity.strategy === "canonical-path")
        hashes.add(identity.artifact_sha256);
    if (identity.strategy === "source-map-original") {
        hashes.add(identity.source_map_sha256);
        if (identity.source_sha256 !== null)
            hashes.add(identity.source_sha256);
    }
    for (var _i = 0, _a = node.observations; _i < _a.length; _i++) {
        var observation = _a[_i];
        for (var _b = 0, _c = [
            "sha256",
            "container_sha256",
            "entry_sha256",
            "source_sha256",
        ]; _b < _c.length; _b++) {
            var key = _c[_b];
            var value = observation.properties[key];
            if (typeof value === "string" && /^[a-f0-9]{64}$/u.test(value))
                hashes.add(value);
        }
    }
    return __spreadArray([], hashes, true);
};
var sourceRanges = function (node) {
    return node.observations.flatMap(function (observation) {
        var location = observation.evidence.location;
        return location.available && location.value.kind === "source-range"
            ? [location.value]
            : [];
    });
};
var moduleItem = function (node) { return ({
    node_id: node.node_id,
    kind: node.kind,
    path: (0, exports.javascriptModulePath)(node),
    identity: node.identity,
    hashes: __spreadArray([], nodeHashes(node), true),
    exports: __spreadArray([], exportNames(node), true),
    source_ranges: __spreadArray([], sourceRanges(node), true),
    observations: node.observations.map(function (observation) { return ({
        observation_id: observation.observation_id,
        label: observation.label,
        properties: observation.properties,
        evidence: __assign(__assign({}, observation.evidence), { location: observation.evidence.location }),
    }); }),
}); };
var moduleReference = function (_a) {
    var node = _a.node, path = _a.path;
    var ranges = 0;
    var support = new Map();
    for (var _i = 0, _b = node.observations; _i < _b.length; _i++) {
        var evidence = _b[_i].evidence;
        if (evidence.location.available &&
            evidence.location.value.kind === "source-range")
            ranges += 1;
        var authority = evidence.authority, state = evidence.state, confidence = evidence.confidence;
        support.set("".concat(authority, ":").concat(state, ":").concat(confidence), {
            authority: authority,
            state: state,
            confidence: confidence,
        });
    }
    return {
        node_id: node.node_id,
        kind: node.kind,
        path: path,
        identity: node.identity,
        retained_source_range_count: ranges,
        basis: __spreadArray([], support.values(), true),
    };
};
var javascriptCoverageUnknowns = function (coverage) {
    var unknowns = [];
    if (coverage.application.status !== "complete")
        unknowns.push("graph.coverage.status is ".concat(coverage.application.status));
    if (coverage.semantic.status !== "complete")
        unknowns.push("semantic_graph.coverage.status is ".concat(coverage.semantic.status));
    var applicationUnknowns = coverage.application_unknown_count;
    if (applicationUnknowns > 0)
        unknowns.push("".concat(String(applicationUnknowns), " application graph unknowns remain in the parent Evidence."));
    if (coverage.semantic_unknown_count > 0)
        unknowns.push("".concat(String(coverage.semantic_unknown_count), " semantic graph unknowns remain in the parent Evidence."));
    return unknowns;
};
var parentFields = function (parent, analysis, sourceCoverage) {
    var limitations = __spreadArray(__spreadArray(__spreadArray([], analysis.limitations, true), analysis.graph.limitations, true), analysis.semantic_graph.limitations, true);
    return {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "analyze_javascript_application",
        parent_digest: parent.evidenceId.slice(3),
        artifact: {
            path: analysis.input_path,
            sha256: analysis.root_artifact_sha256,
        },
        limitations: (0, analysisViewCoverage_js_1.boundedViewMessages)(__spreadArray(__spreadArray([], parent.limitations, true), limitations, true), parent.evidenceId, "limitations"),
        unknowns: (0, analysisViewCoverage_js_1.boundedViewMessages)(limitations, parent.evidenceId, "unknowns", javascriptCoverageUnknowns(sourceCoverage)),
    };
};
var selectModule = function (modules, selector) {
    if ("node_id" in selector) {
        var matches = modules.filter(function (_a) {
            var node = _a.node;
            return node.node_id === selector.node_id;
        });
        if (matches.length === 1) {
            var selected = matches[0];
            if (selected !== undefined)
                return (0, result_js_1.ok)(selected.node);
        }
        return (0, result_js_1.err)(inputError([
            {
                path: ["view", "selector", "node_id"],
                reason: "invalid_value",
                message: "No module has node_id ".concat(JSON.stringify(selector.node_id), ". Page the modules collection to inspect available identities."),
            },
        ]));
    }
    if ("path" in selector) {
        var matches = modules.filter(function (entry) { return entry.path === selector.path; });
        if (matches.length === 1) {
            var selected = matches[0];
            if (selected !== undefined)
                return (0, result_js_1.ok)(selected.node);
        }
        if (matches.length === 0)
            return (0, result_js_1.err)(inputError([
                {
                    path: ["view", "selector", "path"],
                    reason: "invalid_value",
                    message: "No module has path ".concat(JSON.stringify(selector.path), ". Page the modules collection to inspect exact paths and node_id values."),
                },
            ]));
        return (0, result_js_1.err)(inputError([
            {
                path: ["view", "selector", "path"],
                reason: "invalid_value",
                message: "Multiple modules have path ".concat(JSON.stringify(selector.path), "; select one by node_id."),
                expected: matches.map(function (entry) { return ({ node_id: entry.node.node_id }); }),
            },
        ]));
    }
    return (0, result_js_1.err)(jsIncompatible("Module items are selected by exact path or node_id."));
};
/** Project one JavaScript application view without re-running reconstruction. */
var projectJavaScriptApplicationView = function (parent, analysis, view) {
    if (view.kind !== "summary" &&
        view.kind !== "item" &&
        view.kind !== "page" &&
        view.kind !== "javascript" &&
        view.kind !== "javascript-facts")
        return (0, result_js_1.err)(jsIncompatible("JavaScript application Evidence supports summary, module item/page, typed module references or selected JavaScript facts."));
    var sourceCoverage = (0, javascriptApplicationCoverage_js_1.javascriptApplicationSourceCoverage)(analysis);
    var shared = parentFields(parent, analysis, sourceCoverage);
    if (view.kind === "javascript-facts") {
        var _a = (0, javascriptFactsView_js_1.projectJavaScriptFacts)(analysis.graph.nodes, view), rows = _a.rows, total_1 = _a.total;
        return (0, result_js_1.ok)(__assign(__assign({}, shared), { kind: "javascript-facts", view: view, rows: rows, source_coverage: sourceCoverage, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, rows.length, total_1) }));
    }
    if (view.kind === "javascript") {
        var _b = modulePage(analysis.graph.nodes, view), entries_1 = _b.entries, total_2 = _b.total;
        var rows = entries_1.map(moduleReference);
        return (0, result_js_1.ok)(__assign(__assign({}, shared), { kind: "javascript", view: view, rows: rows, source_coverage: sourceCoverage, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, rows.length, total_2) }));
    }
    if (view.kind === "summary") {
        var moduleCount = analysis.graph.nodes.reduce(function (count, node) { return count + Number(isModuleNode(node)); }, 0);
        return (0, result_js_1.ok)(__assign({ kind: "summary", view: view, summary: __assign(__assign({ input_path: analysis.input_path, format: analysis.format, root_artifact_sha256: analysis.root_artifact_sha256 }, (analysis.source_selection === undefined
                ? {}
                : {
                    source_selection: analysis.source_selection,
                })), { statistics: jsonValue_js_1.jsonObjectSchema.parse(analysis.statistics), electron: jsonValue_js_1.jsonObjectSchema.parse(analysis.summary), coverage: jsonValue_js_1.jsonObjectSchema.parse({
                    application: analysis.graph.coverage,
                    semantic: __assign(__assign({}, analysis.semantic_graph.coverage), { families: analysis.semantic_graph.coverage.families.map(function (_a) {
                            var unknown_ids = _a.unknown_ids, family = __rest(_a, ["unknown_ids"]);
                            return (__assign(__assign({}, family), { unknown_count: unknown_ids.length }));
                        }) }),
                    application_unknowns: sourceCoverage.application_unknown_count,
                    semantic_unknowns: sourceCoverage.semantic_unknown_count,
                }), limitation_count: analysis.limitations.length }), coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(moduleCount, analysis.graph.nodes.length) }, shared));
    }
    if (view.kind === "item") {
        if (view.collection !== "modules")
            return (0, result_js_1.err)(jsIncompatible("Section and symbol collections apply to inspect_binary_layout Evidence."));
        var modules = __spreadArray([], moduleEntries(analysis.graph.nodes), true);
        var selected = selectModule(modules, view.selector);
        if (!selected.ok)
            return selected;
        return (0, result_js_1.ok)(__assign({ kind: "item", view: view, item: moduleItem(selected.value), coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(1, modules.length) }, shared));
    }
    if (view.kind !== "page" || view.collection !== "modules")
        return (0, result_js_1.err)(jsIncompatible("Section and symbol collections apply to inspect_binary_layout Evidence."));
    var _c = modulePage(analysis.graph.nodes, view), entries = _c.entries, total = _c.total;
    var items = entries.map(function (_a) {
        var node = _a.node, path = _a.path;
        return ({
            node_id: node.node_id,
            kind: node.kind,
            path: path,
        });
    });
    return (0, result_js_1.ok)(__assign({ kind: "page", view: view, items: items, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, items.length, total) }, shared));
};
exports.projectJavaScriptApplicationView = projectJavaScriptApplicationView;
