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
exports.addElectronWindowBoundaries = void 0;
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
var ElectronBoundaryGraphContext_js_1 = require("./ElectronBoundaryGraphContext.js");
var JavaScriptArtifactPathResolution_js_1 = require("./JavaScriptArtifactPathResolution.js");
/** Project BrowserWindow, contextBridge, preload, and utility-process facts. */
var addElectronWindowBoundaries = function (context) {
    for (var _i = 0, _a = context.analysis.files; _i < _a.length; _i++) {
        var analyzed = _a[_i];
        var file = analyzed.file, javascript = analyzed.javascript;
        if (javascript === null)
            continue;
        var coverage = (0, JavaScriptArtifactGraphContext_js_1.javascriptAnalysisCoverage)(javascript);
        for (var _b = 0, _c = javascript.electron.browser_windows; _b < _c.length; _b++) {
            var value = _c[_b];
            var source = (0, ElectronBoundaryGraphContext_js_1.electronFindingSourceNode)(context, file, value.module_key, value.module_runtime);
            if (source !== undefined)
                addBrowserWindow({ context: context, file: file, source: source, value: value, coverage: coverage });
        }
        for (var _d = 0, _e = javascript.electron.context_bridge_apis; _d < _e.length; _d++) {
            var value = _e[_d];
            var source = (0, ElectronBoundaryGraphContext_js_1.electronFindingSourceNode)(context, file, value.module_key, value.module_runtime);
            if (source !== undefined)
                addContextBridge({ context: context, file: file, source: source, value: value, coverage: coverage });
        }
        for (var _f = 0, _g = javascript.electron.utility_processes; _f < _g.length; _f++) {
            var value = _g[_f];
            var source = (0, ElectronBoundaryGraphContext_js_1.electronFindingSourceNode)(context, file, value.module_key, value.module_runtime);
            if (source !== undefined)
                addUtilityProcess({ context: context, file: file, source: source, value: value, coverage: coverage });
        }
    }
};
exports.addElectronWindowBoundaries = addElectronWindowBoundaries;
var addBrowserWindow = function (input) {
    var context = input.context, file = input.file, value = input.value, coverage = input.coverage;
    var window = context.accumulator.addNode({
        kind: "browser-window",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "electron-browser-window", (0, ElectronBoundaryGraphContext_js_1.electronRangeKey)(value.location)),
        observations: [
            {
                label: "BrowserWindow@".concat((0, ElectronBoundaryGraphContext_js_1.electronRangeKey)(value.location)),
                properties: __assign(__assign({ source_path: file.path, options_status: value.options_status, web_preferences_status: value.web_preferences_status, web_preferences: value.web_preferences, preload_path: value.preload_path, preload_resolution_context: value.preload_resolution_context }, (value.resolution_sources === undefined
                    ? {}
                    : {
                        resolution_sources: value.resolution_sources.map(function (location) { return (__assign({ source: file.path }, location)); }),
                    })), { absence_means_default: false }),
                evidence: (value.resolution_sources === undefined
                    ? JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence
                    : JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    range: value.location,
                    operation: value.resolution_sources === undefined
                        ? "observe-browser-window-construction"
                        : "resolve-browser-window-constant-options",
                    coverage: coverage,
                    limitations: [
                        "Only explicitly present webPreferences are reported; omitted properties are not interpreted as Electron defaults.",
                    ],
                }),
            },
        ],
    });
    (0, ElectronBoundaryGraphContext_js_1.addElectronAstEdge)(context, {
        source: input.source,
        target: window,
        file: file,
        range: value.location,
        coverage: coverage,
        relation: "contains",
        operation: "locate-browser-window-construction",
        properties: { source_path: file.path },
    });
    addWindowPreload(input, window);
};
var addWindowPreload = function (input, window) {
    if (input.value.preload_path === null)
        return;
    var _a = input.value, declared = _a.preload_path, resolutionContext = _a.preload_resolution_context;
    var resolution = (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)({
        declaredPath: declared,
        sourcePath: input.file.path,
        context: resolutionContext,
        files: input.context.filesByPath,
        directoryPaths: input.context.directoryPaths,
        unanalyzedFiles: input.context.unanalyzedFiles,
        runtimePathKind: "exact-file",
    });
    var role = (0, JavaScriptArtifactGraphContext_js_1.createElectronRoleNode)(input.context, {
        kind: "electron-preload",
        anchor: input.file,
        resolution: resolution,
        mechanism: "BrowserWindow:webPreferences.preload",
        range: input.value.location,
        coverage: input.coverage,
    });
    (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(input.context, {
        source: window,
        target: role,
        file: input.file,
        range: input.value.location,
        coverage: input.coverage,
        relation: "loads",
        operation: "associate-browser-window-preload",
        properties: __assign({ declared_path: declared, resolution_context: resolution.resolution_context, resolved_path: resolution.resolved_path, resolution_status: resolution.resolution_status, limitations: resolution.limitations }, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolution)),
    });
    (0, JavaScriptArtifactGraphContext_js_1.linkElectronRoleToAsset)(input.context, {
        role: role,
        anchor: input.file,
        resolution: resolution,
        range: input.value.location,
        coverage: input.coverage,
    });
};
var addContextBridge = function (input) {
    var _a, _b, _c;
    var context = input.context, file = input.file, value = input.value, coverage = input.coverage;
    var bridge = context.accumulator.addNode({
        kind: "context-bridge-api",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "electron-context-bridge", "".concat(value.world, ":").concat((_b = (_a = value.api_key) !== null && _a !== void 0 ? _a : value.api_key_expression) !== null && _b !== void 0 ? _b : "[missing]", ":").concat((0, ElectronBoundaryGraphContext_js_1.electronRangeKey)(value.location))),
        observations: [
            {
                label: value.api_key,
                properties: {
                    world: value.world,
                    world_id: value.world_id,
                    api_key: value.api_key,
                    api_key_expression: value.api_key_expression,
                    api_status: value.api_status,
                    members: value.members,
                    unknown_members: value.unknown_members,
                    resolution_basis: (_c = value.resolution_basis) !== null && _c !== void 0 ? _c : "direct-syntax",
                },
                evidence: (value.resolution_basis === "wrapper-substitution"
                    ? JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence
                    : JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    range: value.location,
                    operation: "observe-context-bridge-api",
                    coverage: coverage,
                }),
            },
        ],
    });
    (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(context, {
        source: input.source,
        target: bridge,
        file: file,
        range: value.location,
        coverage: coverage,
        relation: "exposes",
        operation: "map-context-bridge-exposure",
        properties: {
            world: value.world,
            api_key: value.api_key,
            resolution: value.api_key === null ? "dynamic" : "literal",
        },
    });
};
var addUtilityProcess = function (input) {
    var _a, _b, _c, _d, _e, _f;
    var context = input.context, file = input.file, value = input.value, coverage = input.coverage;
    var resolution = value.module_path === null
        ? undefined
        : (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)({
            declaredPath: value.module_path,
            sourcePath: file.path,
            context: value.module_resolution_context,
            files: context.filesByPath,
            directoryPaths: context.directoryPaths,
            unanalyzedFiles: context.unanalyzedFiles,
            runtimePathKind: "node-entrypoint",
        });
    var resolutionProperties = __assign({ resolved_path: (_a = resolution === null || resolution === void 0 ? void 0 : resolution.resolved_path) !== null && _a !== void 0 ? _a : null, resolution_status: (_b = resolution === null || resolution === void 0 ? void 0 : resolution.resolution_status) !== null && _b !== void 0 ? _b : null }, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolution));
    var utility = context.accumulator.addNode({
        kind: "electron-utility",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "electron-utility-process", "".concat((_c = value.module_path) !== null && _c !== void 0 ? _c : value.module_expression, ":").concat((0, ElectronBoundaryGraphContext_js_1.electronRangeKey)(value.location))),
        observations: __spreadArray([
            {
                label: (_d = value.service_name) !== null && _d !== void 0 ? _d : value.module_path,
                properties: {
                    module_path: value.module_path,
                    module_resolution_context: value.module_resolution_context,
                    module_expression: value.module_expression,
                    service_name: value.service_name,
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    range: value.location,
                    operation: "observe-utility-process-fork",
                    coverage: coverage,
                }),
            }
        ], (resolution === undefined
            ? []
            : [
                {
                    label: "utility process entrypoint resolution",
                    properties: resolutionProperties,
                    evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                        sha256: file.sha256,
                        path: file.path,
                        range: value.location,
                        operation: "resolve-utility-process-entrypoint",
                        coverage: coverage,
                        limitations: resolution.limitations,
                    }),
                },
            ]), true),
    });
    (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(context, {
        source: input.source,
        target: utility,
        file: file,
        range: value.location,
        coverage: coverage,
        relation: "loads",
        operation: "map-utility-process-launch",
        limitations: (_e = resolution === null || resolution === void 0 ? void 0 : resolution.limitations) !== null && _e !== void 0 ? _e : [],
        properties: __assign({ declared_path: value.module_path, expression: value.module_expression }, resolutionProperties),
    });
    if (value.module_path === null)
        return;
    if (resolution === undefined)
        return;
    var resolved = resolution.resolved_path;
    var target = resolved === null
        ? undefined
        : ((_f = context.assetNodes.get(resolved)) !== null && _f !== void 0 ? _f : context.fileNodes.get(resolved));
    if (target === undefined)
        return;
    (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(context, {
        source: utility,
        target: target,
        file: file,
        range: value.location,
        coverage: coverage,
        relation: "maps_to",
        operation: "resolve-utility-process-entrypoint",
        properties: __assign({ declared_path: value.module_path, resolution_context: resolution.resolution_context, resolved_path: resolved, resolution_status: resolution.resolution_status }, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolution)),
    });
};
