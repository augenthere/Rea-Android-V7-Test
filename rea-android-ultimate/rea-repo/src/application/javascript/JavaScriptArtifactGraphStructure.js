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
exports.addJavaScriptPackageNodes = exports.addJavaScriptArtifactFiles = exports.addJavaScriptArtifactContainers = exports.createJavaScriptArtifactRootNode = void 0;
var JavaScriptArtifactAnalysis_js_1 = require("./JavaScriptArtifactAnalysis.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("../../domain/javascript/javascriptApplicationEvidenceSchemas.js");
var JavaScriptArtifactAnalysisTypes_js_1 = require("./JavaScriptArtifactAnalysisTypes.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var immutableJson_js_1 = require("../../domain/immutableJson.js");
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
var JavaScriptArtifactPathResolution_js_1 = require("./JavaScriptArtifactPathResolution.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
/** Create the exact root artifact node from the inventory manifest. */
var createJavaScriptArtifactRootNode = function (accumulator, snapshot) {
    var root = snapshot.nodes.find(function (_a) {
        var id = _a.artifact_id;
        return id === snapshot.manifest.root_artifact_id;
    });
    if (root === undefined)
        throw new TypeError("Artifact inventory root is missing");
    return accumulator.addNode({
        kind: "artifact",
        identity: {
            strategy: "content-digest",
            stability: "global-exact",
            sha256: root.sha256,
        },
        observations: [
            {
                label: "artifact root",
                properties: {
                    format: snapshot.manifest.root_format,
                    bytes: root.size,
                    inventory_manifest_id: snapshot.manifest.manifest_id,
                    inventory_graph_sha256: snapshot.manifest.graph_sha256,
                    inventory_artifact_id: root.artifact_id,
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                    sha256: root.sha256,
                    path: "artifact-root",
                    operation: "inventory-root",
                    coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
                    limitations: [
                        "artifact-root is a path-independent alias; the application result retains the canonical local input path.",
                    ],
                }),
            },
        ],
    });
};
exports.createJavaScriptArtifactRootNode = createJavaScriptArtifactRootNode;
/** Project nested ASAR containers inventoried inside a directory. */
var addJavaScriptArtifactContainers = function (context) {
    for (var _i = 0, _a = context.fileSet.containers; _i < _a.length; _i++) {
        var container = _a[_i];
        var node = context.accumulator.addNode({
            kind: "artifact",
            identity: {
                strategy: "content-digest",
                stability: "global-exact",
                sha256: container.sha256,
            },
            observations: [
                {
                    label: container.path,
                    properties: containerProperties(container),
                    evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                        sha256: container.sha256,
                        path: container.path,
                        operation: "inventory-nested-asar",
                        coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
                    }),
                },
            ],
        });
        context.containerNodes.set(container.sha256, node);
        context.accumulator.addEdge({
            source_node_id: context.root.node_id,
            target_node_id: node.node_id,
            relation: "contains",
            properties: { path: container.path, format: "asar" },
            evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                sha256: context.snapshot.manifest.root_sha256,
                path: container.path,
                operation: "inventory-nested-asar",
                coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
            }),
        });
    }
};
exports.addJavaScriptArtifactContainers = addJavaScriptArtifactContainers;
/** Project relevant files, ASAR entries, and explicit unavailable parse scopes. */
var addJavaScriptArtifactFiles = function (context) {
    var _a;
    var packagesByPath = indexFirstByPath(context.analysis.packages);
    var jsonModulesByPath = indexFirstByPath(context.analysis.json_modules);
    var sourceMapsByPath = indexFirstByPath(context.analysis.source_maps);
    var inlineScriptsByPath = indexFirstByPath(context.analysis.html_inline_scripts);
    for (var _i = 0, _b = context.analysis.files; _i < _b.length; _i++) {
        var analyzed = _b[_i];
        var file = analyzed.file;
        var jsonValue = jsonModulesByPath.get(file.path);
        var target = createFileTarget(context, file, analyzed.javascript, jsonValue);
        if (analyzed.application_projection_failure !== undefined &&
            analyzed.javascript !== null)
            context.accumulator.addNode({
                kind: target.kind,
                identity: target.identity,
                observations: [
                    {
                        label: file.path,
                        properties: {
                            static_analysis: (0, immutableJson_js_1.freezeJsonSnapshot)(jsonValue_js_1.jsonValueSchema.parse(analyzed.javascript)),
                            semantic_module_analysis: analyzed.semantic === null
                                ? null
                                : (0, immutableJson_js_1.freezeJsonSnapshot)(jsonValue_js_1.jsonValueSchema.parse(analyzed.semantic.ir)),
                            application_projection_failure: analyzed.application_projection_failure.error,
                        },
                        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                            sha256: file.sha256,
                            path: file.path,
                            operation: "retain-unexpanded-static-findings",
                            range: sourceFileRange(file),
                            coverage: (0, JavaScriptArtifactGraphContext_js_1.javascriptAnalysisCoverage)(analyzed.javascript),
                            limitations: [analyzed.application_projection_failure.reason],
                        }),
                    },
                ],
            });
        context.fileNodes.set(file.path, target);
        if (file.kind === "javascript")
            context.assetNodes.set(file.path, target);
        var entry = createAsarEntry(context, file);
        var parent_1 = (_a = context.containerNodes.get(file.container_sha256)) !== null && _a !== void 0 ? _a : context.root;
        if (entry === undefined)
            (0, JavaScriptArtifactGraphContext_js_1.addArtifactContainsEdge)(context, {
                source: parent_1,
                target: target,
                file: file,
                operation: "inventory-file",
            });
        else {
            (0, JavaScriptArtifactGraphContext_js_1.addArtifactContainsEdge)(context, {
                source: parent_1,
                target: entry,
                file: file,
                operation: "inventory-entry",
            });
            context.accumulator.addEdge({
                source_node_id: entry.node_id,
                target_node_id: target.node_id,
                relation: "maps_to",
                properties: { sha256: file.sha256 },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                    sha256: file.container_sha256,
                    path: file.path,
                    operation: "map-entry-content",
                    coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
                }),
            });
        }
        var analysisScope = JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes[file.kind];
        if (!file.text.included &&
            file.text.reason === "outside-analysis-scope" &&
            analysisScope !== null)
            (0, JavaScriptArtifactGraphContext_js_1.addUnavailableStaticParseScope)(context, {
                file: file,
                asset: target,
                operation: "select-javascript-sources",
                authority: analysisScope.authority,
                limitation: "Source is outside the caller-selected source_paths; it was inventoried but not analyzed.",
            });
        else if (analyzed.analysis_failure !== undefined)
            (0, JavaScriptArtifactGraphContext_js_1.addUnavailableStaticParseScope)(context, __assign(__assign({ file: file, asset: target }, analyzed.analysis_failure.scope), { limitation: analyzed.analysis_failure.reason, failure: analyzed.analysis_failure.error, limits: (0, javascriptAnalysisResourceControls_js_1.javaScriptAnalysisCoverageLimits)(analyzed.analysis_failure.limits), details: { analysis_status: analyzed.analysis_failure.status } }));
        else if (file.kind === "javascript" &&
            (analyzed.javascript === null ||
                analyzed.javascript.parse_status === "failed"))
            (0, JavaScriptArtifactGraphContext_js_1.addUnavailableStaticParseScope)(context, {
                file: file,
                asset: target,
                operation: "parse-javascript",
                authority: JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes.javascript.authority,
                limitation: file.text.included
                    ? "JavaScript syntax could not be parsed."
                    : "JavaScript text was unavailable: ".concat(file.text.reason, "."),
            });
        if (analyzed.application_projection_failure !== undefined)
            (0, JavaScriptArtifactGraphContext_js_1.addUnavailableStaticParseScope)(context, {
                file: file,
                asset: target,
                operation: "project-javascript-application",
                authority: JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes.javascript.authority,
                limitation: analyzed.application_projection_failure.reason,
                failure: analyzed.application_projection_failure.error,
                limits: (0, javascriptAnalysisResourceControls_js_1.javaScriptAnalysisCoverageLimits)(analyzed.application_projection_failure.limits),
            });
        var packageValue = packagesByPath.get(file.path);
        if (packageValue !== undefined && packageValue.status !== "included")
            (0, JavaScriptArtifactGraphContext_js_1.addUnavailableStaticParseScope)(context, __assign(__assign({ file: file, asset: target }, JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes["package-json"]), { limitation: packageValue.limitation }));
        if (jsonValue !== undefined && jsonValue.status !== "included")
            (0, JavaScriptArtifactGraphContext_js_1.addUnavailableStaticParseScope)(context, __assign(__assign({ file: file, asset: target }, JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes.json), { limitation: jsonValue.limitation }));
        var sourceMap = sourceMapsByPath.get(file.path);
        if (sourceMap !== undefined && sourceMap.status === "invalid")
            (0, JavaScriptArtifactGraphContext_js_1.addUnavailableStaticParseScope)(context, __assign(__assign({ file: file, asset: target }, JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes["source-map"]), { limitation: sourceMap.limitation }));
        var inlineScripts = inlineScriptsByPath.get(file.path);
        if (inlineScripts !== undefined)
            (0, JavaScriptArtifactGraphContext_js_1.addUnavailableStaticParseScope)(context, {
                file: file,
                asset: target,
                operation: "parse-html-inline-scripts",
                authority: JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes.javascript.authority,
                limitation: (0, JavaScriptArtifactAnalysis_js_1.htmlInlineScriptLimitation)(inlineScripts),
                limits: inlineScripts.script_count > inlineScripts.scripts.length
                    ? [JavaScriptArtifactGraphContext_js_1.HTML_INLINE_SCRIPT_LOCATION_COVERAGE_LIMIT]
                    : [],
                omittedCount: (0, JavaScriptArtifactGraphContext_js_1.omittedHtmlInlineScriptLocations)([inlineScripts]),
                details: {
                    inline_script_count: inlineScripts.script_count,
                    inline_scripts: inlineScripts.scripts.map(function (_a) {
                        var script_type = _a.script_type, location = _a.location;
                        return ({
                            script_type: script_type,
                            location: {
                                start: __assign({}, location.start),
                                end: __assign({}, location.end),
                            },
                        });
                    }),
                },
            });
    }
    addUnavailableAsarEntries(context);
};
exports.addJavaScriptArtifactFiles = addJavaScriptArtifactFiles;
var addUnavailableAsarEntries = function (context) {
    var _a, _b, _c;
    for (var _i = 0, _d = context.fileSet.unavailable_relevant_files; _i < _d.length; _i++) {
        var file = _d[_i];
        if (!isAsarContainer(context, file.container_sha256))
            continue;
        var limitations = __spreadArray(__spreadArray([], ((_a = file.limitations) !== null && _a !== void 0 ? _a : []), true), [
            "The inventoried ".concat((_b = file.kind) !== null && _b !== void 0 ? _b : "relevant", " entry has unavailable bytes; no content artifact identity can be established."),
        ], false);
        var entry = context.accumulator.addNode({
            kind: "asar-entry",
            identity: {
                strategy: "canonical-path",
                stability: "artifact-version",
                artifact_sha256: file.container_sha256,
                path: file.path,
            },
            observations: [
                {
                    label: file.path,
                    properties: __assign(__assign(__assign(__assign({ entry_sha256: file.sha256, bytes: file.bytes, inventory_artifact_id: file.inventory_artifact_id }, (file.inventory_occurrence_id === undefined
                        ? {}
                        : { inventory_occurrence_id: file.inventory_occurrence_id })), { hash_status: file.hash_status, artifact_kind: file.artifact_kind }), (file.kind === undefined ? {} : { kind: file.kind })), { content_available: false }),
                    evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                        sha256: file.container_sha256,
                        path: file.path,
                        operation: "inventory-asar-unavailable-entry",
                        coverage: (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)([], null),
                        limitations: limitations,
                    }),
                },
            ],
        });
        var parent_2 = (_c = context.containerNodes.get(file.container_sha256)) !== null && _c !== void 0 ? _c : context.root;
        context.accumulator.addEdge({
            source_node_id: parent_2.node_id,
            target_node_id: entry.node_id,
            relation: "contains",
            properties: {
                path: file.path,
                content_available: false,
                hash_status: file.hash_status,
            },
            evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                sha256: file.container_sha256,
                path: file.path,
                operation: "inventory-asar-unavailable-entry",
                coverage: (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)([], null),
                limitations: limitations,
            }),
        });
        if (file.kind === "native-addon" || file.artifact_kind === "native-addon") {
            var addon = context.accumulator.addNode({
                kind: "native-addon",
                identity: {
                    strategy: "canonical-path",
                    stability: "artifact-version",
                    artifact_sha256: file.container_sha256,
                    path: file.path,
                },
                observations: [
                    {
                        label: file.path,
                        properties: __assign(__assign(__assign(__assign({ availability: "unavailable" }, (file.hash_status === undefined
                            ? {}
                            : { hash_status: file.hash_status })), (file.artifact_kind === undefined
                            ? {}
                            : { artifact_kind: file.artifact_kind })), { bytes: file.bytes, inventory_artifact_id: file.inventory_artifact_id }), (file.inventory_occurrence_id === undefined
                            ? {}
                            : { inventory_occurrence_id: file.inventory_occurrence_id })),
                        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                            sha256: file.container_sha256,
                            path: file.path,
                            operation: "classify-unavailable-native-addon",
                            coverage: (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)([], null),
                            limitations: limitations,
                        }),
                    },
                ],
            });
            context.accumulator.addEdge({
                source_node_id: entry.node_id,
                target_node_id: addon.node_id,
                relation: "contains",
                properties: {
                    classification: "native-addon",
                    content_available: false,
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                    sha256: file.container_sha256,
                    path: file.path,
                    operation: "classify-unavailable-native-addon",
                    coverage: (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)([], null),
                    limitations: limitations,
                }),
            });
        }
    }
};
var isAsarContainer = function (context, containerSha256) {
    return context.snapshot.manifest.root_format === "asar" ||
        containerSha256 !== context.snapshot.manifest.root_sha256;
};
var sourceFileRange = function (file) {
    if (!file.text.included)
        throw new TypeError("Retained static facts require their source text");
    var line = 1;
    var lastLineStart = 0;
    for (var _i = 0, _a = file.text.value.matchAll(/\r\n|[\n\r\u2028\u2029]/gu); _i < _a.length; _i++) {
        var match = _a[_i];
        line += 1;
        lastLineStart = match.index + match[0].length;
    }
    return {
        start: { line: 1, column: 0 },
        end: { line: line, column: file.text.value.length - lastLineStart },
    };
};
/** Project package metadata and its declared Electron roles. */
var addJavaScriptPackageNodes = function (context) {
    var _a;
    var roots = [];
    var rootPath = applicationManifestPath(context);
    for (var _i = 0, _b = context.analysis.packages; _i < _b.length; _i++) {
        var packageValue = _b[_i];
        var file = context.filesByPath.get(packageValue.path);
        if (file === undefined)
            continue;
        var node = context.accumulator.addNode({
            kind: "package",
            identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "package-json", file.path),
            observations: [
                {
                    label: (_a = packageValue.name) !== null && _a !== void 0 ? _a : file.path,
                    properties: {
                        path: file.path,
                        name: packageValue.name,
                        version: packageValue.version,
                        main: packageValue.main,
                        renderer: packageValue.renderer,
                        parse_status: packageValue.status,
                    },
                    evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                        sha256: file.sha256,
                        path: file.path,
                        operation: "parse-package-json",
                        coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
                        limitations: packageValue.limitation === null ? [] : [packageValue.limitation],
                    }),
                },
            ],
        });
        if (file.path === rootPath) {
            roots.push(node);
            context.accumulator.addEdge({
                source_node_id: node.node_id,
                target_node_id: context.root.node_id,
                relation: "contains",
                properties: { basis: "package-metadata-within-artifact" },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    operation: "associate-package-artifact",
                    coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
                }),
            });
        }
        else
            (0, JavaScriptArtifactGraphContext_js_1.addArtifactContainsEdge)(context, {
                source: context.root,
                target: node,
                file: file,
                operation: "inventory-package",
            });
        if (dependencyManifest(file.path))
            continue;
        addPackageRole(context, {
            packageNode: node,
            packageFile: file,
            kind: "electron-main",
            declaredPath: packageValue.main,
        });
        addPackageRole(context, {
            packageNode: node,
            packageFile: file,
            kind: "electron-renderer",
            declaredPath: packageValue.renderer,
        });
    }
    return roots;
};
exports.addJavaScriptPackageNodes = addJavaScriptPackageNodes;
/** Dependency-only artifacts retain their inventory root. */
var applicationManifestPath = function (context) {
    return context.analysis.packages
        .map(function (_a) {
        var path = _a.path;
        return path;
    })
        .filter(function (path) { return context.filesByPath.has(path) && !dependencyManifest(path); })
        .sort(function (left, right) {
        return left.split("/").length - right.split("/").length ||
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
    })[0];
};
var dependencyManifest = function (path) {
    return path.split("/").slice(0, -1).includes("node_modules");
};
var createFileTarget = function (context, file, javascript, json) {
    var _a, _b, _c, _d, _e;
    var kind = (0, JavaScriptArtifactGraphContext_js_1.artifactFileNodeKind)(file.kind);
    return context.accumulator.addNode({
        kind: kind,
        identity: {
            strategy: "content-digest",
            stability: "global-exact",
            sha256: file.sha256,
        },
        observations: [
            {
                label: file.path,
                properties: {
                    path: file.path,
                    bytes: file.bytes,
                    inventory_artifact_id: file.inventory_artifact_id,
                    unpacked: file.unpacked,
                    file_kind: file.kind,
                    text_status: file.text.included ? "included" : file.text.reason,
                    parse_status: (_a = javascript === null || javascript === void 0 ? void 0 : javascript.parse_status) !== null && _a !== void 0 ? _a : null,
                    json_parse_status: (_b = json === null || json === void 0 ? void 0 : json.status) !== null && _b !== void 0 ? _b : null,
                    json_top_level_keys: (_c = json === null || json === void 0 ? void 0 : json.top_level_keys) !== null && _c !== void 0 ? _c : [],
                    omitted_json_top_level_keys: (_d = json === null || json === void 0 ? void 0 : json.omitted_top_level_keys) !== null && _d !== void 0 ? _d : 0,
                    vendor_markers: (_e = javascript === null || javascript === void 0 ? void 0 : javascript.vendors) !== null && _e !== void 0 ? _e : [],
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    operation: "inventory-relevant-file",
                    coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
                }),
            },
        ],
    });
};
var indexFirstByPath = function (values) {
    var index = new Map();
    for (var _i = 0, values_1 = values; _i < values_1.length; _i++) {
        var value = values_1[_i];
        if (!index.has(value.path))
            index.set(value.path, value);
    }
    return index;
};
var createAsarEntry = function (context, file) {
    if (!isAsarContainer(context, file.container_sha256))
        return undefined;
    return context.accumulator.addNode({
        kind: "asar-entry",
        identity: {
            strategy: "canonical-path",
            stability: "artifact-version",
            artifact_sha256: file.container_sha256,
            path: file.path,
        },
        observations: [
            {
                label: file.path,
                properties: {
                    entry_sha256: file.sha256,
                    bytes: file.bytes,
                    unpacked: file.unpacked,
                    inventory_artifact_id: file.inventory_artifact_id,
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
                    sha256: file.container_sha256,
                    path: file.path,
                    operation: "inventory-asar-entry",
                    coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
                }),
            },
        ],
    });
};
var addPackageRole = function (context, input) {
    if (input.declaredPath === null)
        return;
    var resolution = (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)({
        declaredPath: input.declaredPath,
        sourcePath: input.packageFile.path,
        context: "package-entrypoint",
        files: context.filesByPath,
        directoryPaths: context.directoryPaths,
        unanalyzedFiles: context.unanalyzedFiles,
    });
    var role = (0, JavaScriptArtifactGraphContext_js_1.createElectronRoleNode)(context, {
        kind: input.kind,
        anchor: input.packageFile,
        resolution: resolution,
        mechanism: input.kind === "electron-main"
            ? "package.json:main"
            : "package.json:renderer",
    });
    context.accumulator.addEdge({
        source_node_id: input.packageNode.node_id,
        target_node_id: role.node_id,
        relation: "loads",
        properties: __assign(__assign({ declared_path: input.declaredPath, resolution_context: resolution.resolution_context, resolved_path: resolution.resolved_path, resolution_status: resolution.resolution_status }, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolution)), { limitations: resolution.limitations }),
        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
            sha256: input.packageFile.sha256,
            path: input.packageFile.path,
            operation: "discover-package-entrypoint",
            coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
            limitations: resolution.limitations,
        }),
    });
    (0, JavaScriptArtifactGraphContext_js_1.linkElectronRoleToAsset)(context, {
        role: role,
        anchor: input.packageFile,
        resolution: resolution,
    });
};
var containerProperties = function (container) { return ({
    path: container.path,
    format: "asar",
    bytes: container.bytes,
    inventory_artifact_id: container.inventory_artifact_id,
}); };
var javascriptAnalysisResourceControls_js_1 = require("../../domain/javascript/javascriptAnalysisResourceControls.js");
