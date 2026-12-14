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
exports.addJavaScriptSourceMapOriginals = exports.addJavaScriptHtmlRoles = void 0;
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("../../domain/javascript/javascriptApplicationEvidenceSchemas.js");
var JavaScriptArtifactPathResolution_js_1 = require("./JavaScriptArtifactPathResolution.js");
/** Project HTML renderer entrypoints and their local script assets. */
var addJavaScriptHtmlRoles = function (context) {
    var byHtml = new Map();
    for (var _i = 0, _a = context.analysis.html_scripts; _i < _a.length; _i++) {
        var script = _a[_i];
        var existing = byHtml.get(script.html_path);
        byHtml.set(script.html_path, existing === undefined ? [script] : __spreadArray(__spreadArray([], existing, true), [script], false));
    }
    for (var _b = 0, byHtml_1 = byHtml; _b < byHtml_1.length; _b++) {
        var _c = byHtml_1[_b], htmlPath = _c[0], scripts = _c[1];
        var html = context.filesByPath.get(htmlPath);
        if (html === undefined)
            continue;
        var roleResolution = {
            declared_path: html.path,
            resolution_context: "html-reference",
            resolved_path: html.path,
            resolution_status: "resolved",
            limitations: [],
        };
        var role = (0, JavaScriptArtifactGraphContext_js_1.createElectronRoleNode)(context, {
            kind: "electron-renderer",
            anchor: html,
            resolution: roleResolution,
            mechanism: "html-script-entrypoint",
        });
        (0, JavaScriptArtifactGraphContext_js_1.addArtifactContainsEdge)(context, {
            source: context.root,
            target: role,
            file: html,
            operation: "discover-html-renderer",
        });
        (0, JavaScriptArtifactGraphContext_js_1.linkElectronRoleToAsset)(context, {
            role: role,
            anchor: html,
            resolution: roleResolution,
        });
        for (var _d = 0, scripts_1 = scripts; _d < scripts_1.length; _d++) {
            var script = scripts_1[_d];
            var resolution = (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)({
                declaredPath: script.script_path,
                sourcePath: html.path,
                context: "html-reference",
                files: context.filesByPath,
                directoryPaths: context.directoryPaths,
                unanalyzedFiles: context.unanalyzedFiles,
                htmlBaseHref: script.base_href,
            });
            var resolvedPath = resolution.resolved_path;
            if (resolvedPath === null) {
                context.accumulator.addNode({
                    kind: role.kind,
                    identity: role.identity,
                    observations: [
                        {
                            label: script.script_path,
                            properties: __assign({ mechanism: "html-script-reference", script_path: script.script_path, base_href: script.base_href }, resolution),
                            evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                                sha256: html.sha256,
                                path: html.path,
                                range: script.location,
                                operation: "resolve-html-script-reference",
                                coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
                                limitations: resolution.limitations,
                            }),
                        },
                    ],
                });
                continue;
            }
            var resolved = context.fileNodes.get(resolvedPath);
            if (resolved === undefined)
                continue;
            (0, JavaScriptArtifactGraphContext_js_1.addStaticInferenceEdge)(context, {
                source: role,
                target: resolved,
                file: html,
                range: script.location,
                coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
                relation: "loads",
                properties: {
                    script_path: script.script_path,
                    base_href: script.base_href,
                    resolution_context: resolution.resolution_context,
                    resolved_path: resolvedPath,
                    resolution_status: resolution.resolution_status,
                    limitations: resolution.limitations,
                },
            });
        }
    }
};
exports.addJavaScriptHtmlRoles = addJavaScriptHtmlRoles;
/** Project original source names and optional content digests from approved maps. */
var addJavaScriptSourceMapOriginals = function (context) {
    var _a, _b;
    for (var _i = 0, _c = context.analysis.source_maps; _i < _c.length; _i++) {
        var sourceMap = _c[_i];
        var mapFile = context.filesByPath.get(sourceMap.path);
        var mapNode = context.fileNodes.get(sourceMap.path);
        if (mapFile === undefined || mapNode === undefined)
            continue;
        var coverage = (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)();
        for (var _d = 0, _e = sourceMap.sources; _d < _e.length; _d++) {
            var original = _e[_d];
            var reference = original.reference;
            var node = context.accumulator.addNode({
                kind: reference === null ? "unknown" : "source-module",
                identity: reference === null
                    ? (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(mapFile.sha256, "source-map-unnamed-declaration", String(original.declaration_index))
                    : {
                        strategy: "source-map-original",
                        stability: "source-map-exact",
                        source_map_sha256: mapFile.sha256,
                        original_source: reference.source_name,
                        source_root: reference.source_root,
                        source_sha256: original.content_sha256,
                    },
                observations: [
                    {
                        label: (reference === null || reference === void 0 ? void 0 : reference.source_name) || null,
                        source_map_reference: reference,
                        properties: {
                            source_index: original.source_index,
                            declaration_index: original.declaration_index,
                            source_name_available: reference !== null,
                            content_available: original.content !== null,
                            content_sha256: original.content_sha256,
                        },
                        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                            sha256: mapFile.sha256,
                            path: mapFile.path,
                            operation: "parse-local-source-map",
                            coverage: coverage,
                            limitations: sourceMap.limitation === null ? [] : [sourceMap.limitation],
                        }),
                    },
                ],
            });
            context.accumulator.addEdge({
                source_node_id: mapNode.node_id,
                target_node_id: node.node_id,
                relation: "contains",
                properties: {
                    source_index: original.source_index,
                    declaration_index: original.declaration_index,
                    original_source: (_a = reference === null || reference === void 0 ? void 0 : reference.source_name) !== null && _a !== void 0 ? _a : null,
                    source_root: (_b = reference === null || reference === void 0 ? void 0 : reference.source_root) !== null && _b !== void 0 ? _b : null,
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                    sha256: mapFile.sha256,
                    path: mapFile.path,
                    operation: "parse-local-source-map",
                    coverage: coverage,
                    limitations: sourceMap.limitation === null ? [] : [sourceMap.limitation],
                }),
            });
        }
    }
};
exports.addJavaScriptSourceMapOriginals = addJavaScriptSourceMapOriginals;
