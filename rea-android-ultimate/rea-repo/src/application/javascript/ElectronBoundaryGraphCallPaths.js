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
exports.addElectronCallPaths = void 0;
var javascriptStaticAnalysisHelpers_js_1 = require("../../domain/javascript/javascriptStaticAnalysisHelpers.js");
var ElectronBoundaryAnalysis_js_1 = require("./ElectronBoundaryAnalysis.js");
var ElectronBoundaryGraphContext_js_1 = require("./ElectronBoundaryGraphContext.js");
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
/** Retain context-specific wrapper paths, then join only unique IPC records. */
var addElectronCallPaths = function (context) {
    var _a, _b;
    var projected = [];
    var _loop_1 = function (file, javascript) {
        if (javascript === null)
            return "continue";
        var coverage = (0, JavaScriptArtifactGraphContext_js_1.javascriptAnalysisCoverage)(javascript);
        var _loop_3 = function (path) {
            var pathId = (0, javascriptStaticAnalysisHelpers_js_1.sha256Text)(JSON.stringify(path));
            var nodes = path.steps.map(function (step, index) {
                return context.accumulator.addNode({
                    kind: "javascript-expression",
                    identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "electron-call-path-step", "".concat(pathId, ":").concat(String(index))),
                    observations: [
                        {
                            label: step.label,
                            properties: __assign(__assign({ path_id: pathId, entry: path.entry }, (path.entry_path === undefined
                                ? {}
                                : { entry_path: __spreadArray([], path.entry_path, true) })), { entry_kind: path.entry_kind, channel: path.channel, terminal: path.terminal, step_kind: step.kind, step_index: index, module_key: step.module_key, module_runtime: step.module_runtime, conditions: path.conditions, resolution: "candidate" }),
                            evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                                sha256: file.sha256,
                                path: file.path,
                                range: step.location,
                                operation: "substitute-electron-wrapper",
                                coverage: coverage,
                                limitations: [
                                    "Lexical wrapper substitution is a static candidate; guards, runtime overrides and execution remain unverified.",
                                ],
                            }),
                        },
                    ],
                });
            });
            var first = nodes[0], entry = path.steps[0];
            var owner = entry
                ? (0, ElectronBoundaryGraphContext_js_1.electronFindingSourceNode)(context, file, entry.module_key, (_b = entry.module_runtime) !== null && _b !== void 0 ? _b : undefined)
                : undefined;
            if (first && entry && owner)
                (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(context, {
                    source: owner,
                    target: first,
                    file: file,
                    range: entry.location,
                    coverage: coverage,
                    relation: "contains",
                    operation: "locate-electron-wrapper-path",
                    properties: __assign(__assign({ path_id: pathId, entry: path.entry }, (path.entry_path === undefined
                        ? {}
                        : { entry_path: __spreadArray([], path.entry_path, true) })), { resolution: "candidate" }),
                });
            for (var i = 1; i < nodes.length; i += 1) {
                var source = nodes[i - 1], target = nodes[i], previous = path.steps[i - 1], step = path.steps[i];
                if (!source || !target || !previous || !step)
                    continue;
                (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(context, {
                    source: source,
                    target: target,
                    file: file,
                    range: step.location,
                    coverage: coverage,
                    relation: ["exposure", "factory", "ipc"].includes(previous.kind)
                        ? "maps_to"
                        : "calls",
                    operation: "trace-electron-wrapper-path",
                    properties: __assign(__assign({ path_id: pathId, entry: path.entry }, (path.entry_path === undefined
                        ? {}
                        : { entry_path: __spreadArray([], path.entry_path, true) })), { channel: path.channel, resolution: "candidate", conditions: path.conditions }),
                });
            }
            projected.push({ file: file, path: path, coverage: coverage, nodes: nodes });
        };
        for (var _h = 0, _j = (_a = javascript.electron.call_paths) !== null && _a !== void 0 ? _a : []; _h < _j.length; _h++) {
            var path = _j[_h];
            _loop_3(path);
        }
    };
    for (var _i = 0, _c = context.analysis.files; _i < _c.length; _i++) {
        var _d = _c[_i], file = _d.file, javascript = _d.javascript;
        _loop_1(file, javascript);
    }
    var _loop_2 = function (transmission, handler) {
        var sources = projected.filter(function (p) { return p.path.entry_kind === "bridge-member" && matches(p, transmission); });
        var targets = projected.filter(function (p) { return p.path.entry_kind === "ipc-handler" && matches(p, handler); });
        for (var _k = 0, sources_1 = sources; _k < sources_1.length; _k++) {
            var from = sources_1[_k];
            for (var _l = 0, targets_1 = targets; _l < targets_1.length; _l++) {
                var to = targets_1[_l];
                var source = from.nodes.at(-1), target = to.nodes[0];
                if (!source || !target)
                    continue;
                (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(context, {
                    source: source,
                    target: target,
                    file: from.file,
                    range: transmission.finding.location,
                    coverage: from.coverage,
                    relation: transmission.finding.mode === "invoke" ? "invokes" : "sends",
                    operation: "join-electron-wrapper-paths",
                    properties: {
                        channel: transmission.finding.channel,
                        pairing_basis: "unique-exact-literal-channel",
                        resolution: "candidate",
                        handler_path: to.file.path,
                        bridge_conditions: from.path.conditions,
                        handler_conditions: to.path.conditions,
                    },
                    limitations: [
                        "The unique static channel match does not establish runtime registration, sender acceptance, or dispatch.",
                    ],
                });
            }
        }
    };
    for (var _e = 0, _f = (0, ElectronBoundaryAnalysis_js_1.unambiguousElectronIpcPairings)((0, ElectronBoundaryAnalysis_js_1.collectElectronIpcRecords)(context.analysis)); _e < _f.length; _e++) {
        var _g = _f[_e], transmission = _g.transmission, handler = _g.handler;
        _loop_2(transmission, handler);
    }
};
exports.addElectronCallPaths = addElectronCallPaths;
var matches = function (projected, record) {
    var path = projected.path;
    var finding = record.finding;
    var invocation = finding.invocation_location;
    var sourceStepKind = finding.mode === "send" || finding.mode === "invoke" ? "terminal" : "ipc";
    return (projected.file.path === record.file.path &&
        path.channel === finding.channel &&
        path.steps.some(function (step) {
            return step.kind === sourceStepKind &&
                (0, ElectronBoundaryGraphContext_js_1.electronRangeKey)(step.location) === (0, ElectronBoundaryGraphContext_js_1.electronRangeKey)(finding.location);
        }) &&
        (invocation === undefined ||
            path.steps.some(function (step) {
                return (step.kind === "call" || step.kind === "exposure") &&
                    (0, ElectronBoundaryGraphContext_js_1.electronRangeKey)(step.location) === (0, ElectronBoundaryGraphContext_js_1.electronRangeKey)(invocation);
            })));
};
