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
Object.defineProperty(exports, "__esModule", { value: true });
exports.sourceNodeFor = exports.resolveArtifactPath = exports.chunkLookupKey = exports.moduleLookupKey = exports.selfReferenceOmissions = exports.linkElectronRoleToAsset = exports.createElectronRoleNode = exports.artifactFileNodeKind = exports.artifactLocalIdentity = exports.javascriptAnalysisCoverage = exports.addUnavailableStaticParseScope = exports.addStaticInferenceEdge = exports.addAstContainsEdge = exports.addArtifactContainsEdge = exports.omittedHtmlInlineScriptLocations = exports.HTML_INLINE_SCRIPT_LOCATION_COVERAGE_LIMIT = void 0;
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("../../domain/javascript/javascriptApplicationEvidenceSchemas.js");
var htmlArtifactReferences_js_1 = require("../../domain/javascript/htmlArtifactReferences.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
var JavaScriptArtifactPathResolution_js_1 = require("./JavaScriptArtifactPathResolution.js");
/** The per-file bound on retained inline HTML script locations. */
exports.HTML_INLINE_SCRIPT_LOCATION_COVERAGE_LIMIT = {
    name: "html_inline_script_locations_per_file",
    value: htmlArtifactReferences_js_1.HTML_INLINE_SCRIPT_LOCATION_LIMIT,
    unit: "items",
};
/** Count inline HTML script locations dropped by the per-file bound. */
var omittedHtmlInlineScriptLocations = function (files) {
    return files.reduce(function (omitted, _a) {
        var script_count = _a.script_count, scripts = _a.scripts;
        return omitted + script_count - scripts.length;
    }, 0);
};
exports.omittedHtmlInlineScriptLocations = omittedHtmlInlineScriptLocations;
/** Add a direct artifact-containment edge. */
var addArtifactContainsEdge = function (context, input) {
    context.accumulator.addEdge({
        source_node_id: input.source.node_id,
        target_node_id: input.target.node_id,
        relation: "contains",
        properties: { path: input.file.path },
        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
            sha256: input.operation === "inventory-entry"
                ? input.file.container_sha256
                : input.file.sha256,
            path: input.file.path,
            operation: input.operation,
            coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
        }),
    });
};
exports.addArtifactContainsEdge = addArtifactContainsEdge;
/** Add an exact AST containment edge. */
var addAstContainsEdge = function (context, input) {
    context.accumulator.addEdge({
        source_node_id: input.source.node_id,
        target_node_id: input.target.node_id,
        relation: "contains",
        properties: input.properties,
        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
            sha256: input.file.sha256,
            path: input.file.path,
            range: input.range,
            operation: "map-bundler-structure",
            coverage: input.coverage,
        }),
    });
};
exports.addAstContainsEdge = addAstContainsEdge;
/** Add an explicitly inferred static relationship edge. */
var addStaticInferenceEdge = function (context, input) {
    context.accumulator.addEdge({
        source_node_id: input.source.node_id,
        target_node_id: input.target.node_id,
        relation: input.relation,
        properties: input.properties,
        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)(__assign(__assign({ sha256: input.file.sha256, path: input.file.path, range: input.range, operation: "map-static-relationship", coverage: input.coverage }, (input.confidence === undefined
            ? {}
            : { confidence: input.confidence })), (input.limitations === undefined
            ? {}
            : { limitations: input.limitations }))),
    });
};
exports.addStaticInferenceEdge = addStaticInferenceEdge;
/** Preserve a static parse or approval gap as an explicit unknown scope. */
var addUnavailableStaticParseScope = function (context, input) {
    var _a, _b;
    var node = context.accumulator.addNode({
        kind: "unknown",
        identity: (0, exports.artifactLocalIdentity)(input.file.sha256, "static-parse-scope", "".concat(input.operation, ":").concat(input.file.path)),
        observations: [
            {
                label: "".concat(input.file.path, " parse scope"),
                properties: __assign(__assign(__assign({}, input.details), { path: input.file.path, operation: input.operation, limitation: input.limitation }), (input.failure === undefined
                    ? {}
                    : { analysis_failure: input.failure })),
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.unavailableStaticEvidence)({
                    authority: input.authority,
                    sha256: input.file.sha256,
                    path: input.file.path,
                    operation: input.operation,
                    coverage: input.omittedCount !== undefined && input.omittedCount > 0
                        ? (0, javascriptApplicationEvidenceSchemas_js_1.truncatedApplicationCoverage)((_a = input.limits) !== null && _a !== void 0 ? _a : [], input.omittedCount)
                        : (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)((_b = input.limits) !== null && _b !== void 0 ? _b : [], null),
                    limitation: input.limitation,
                }),
            },
        ],
    });
    context.accumulator.addEdge({
        source_node_id: input.asset.node_id,
        target_node_id: node.node_id,
        relation: "contains",
        properties: { scope: "unavailable-static-analysis" },
        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.artifactObservationEvidence)({
            sha256: input.file.sha256,
            path: input.file.path,
            operation: "associate-unavailable-parse-scope",
            coverage: (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(),
        }),
    });
};
exports.addUnavailableStaticParseScope = addUnavailableStaticParseScope;
/** Coverage for one bounded JavaScript AST analysis. */
var javascriptAnalysisCoverage = function (analysis) {
    return analysis.parse_status === "complete"
        ? (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)()
        : (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)([], null);
};
exports.javascriptAnalysisCoverage = javascriptAnalysisCoverage;
/** Stable identity for a fact scoped to one exact artifact. */
var artifactLocalIdentity = function (sha256, namespace, key) { return ({
    strategy: "artifact-local-key",
    stability: "artifact-version",
    artifact_sha256: sha256,
    namespace: namespace,
    key: key,
}); };
exports.artifactLocalIdentity = artifactLocalIdentity;
/** Select the graph node kind for one inventoried relevant file. */
var artifactFileNodeKind = function (kind) {
    return kind === "javascript"
        ? "javascript-asset"
        : kind === "source-map"
            ? "source-map"
            : kind === "native-addon"
                ? "native-addon"
                : "artifact";
};
exports.artifactFileNodeKind = artifactFileNodeKind;
/** Create or merge an Electron role inferred from static syntax or metadata. */
var createElectronRoleNode = function (context, input) {
    var _a, _b, _c;
    return context.accumulator.addNode({
        kind: input.kind,
        identity: (0, exports.artifactLocalIdentity)(input.anchor.sha256, "electron-role", "".concat(input.kind, ":").concat(input.resolution.resolution_context, ":").concat((_a = input.resolution.resolved_path) !== null && _a !== void 0 ? _a : input.resolution.declared_path)),
        observations: [
            {
                label: (_b = input.resolution.resolved_path) !== null && _b !== void 0 ? _b : input.resolution.declared_path,
                properties: __assign(__assign({}, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(input.resolution)), { declared_path: input.resolution.declared_path, resolution_context: input.resolution.resolution_context, resolved_path: input.resolution.resolved_path, resolution_status: input.resolution.resolution_status, limitations: input.resolution.limitations, mechanism: input.mechanism }),
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)(__assign({ sha256: input.anchor.sha256, path: input.anchor.path, operation: "discover-electron-entrypoint", coverage: (_c = input.coverage) !== null && _c !== void 0 ? _c : (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(), limitations: input.resolution.limitations }, (input.range === undefined ? {} : { range: input.range }))),
            },
        ],
    });
};
exports.createElectronRoleNode = createElectronRoleNode;
/** Resolve an Electron role to an inventoried asset when available. */
var linkElectronRoleToAsset = function (context, input) {
    var _a, _b;
    var path = input.resolution.resolved_path;
    if (path === null)
        return;
    var asset = (_a = context.assetNodes.get(path)) !== null && _a !== void 0 ? _a : context.fileNodes.get(path);
    if (asset === undefined)
        return;
    context.accumulator.addEdge({
        source_node_id: input.role.node_id,
        target_node_id: asset.node_id,
        relation: "maps_to",
        properties: {
            declared_path: input.resolution.declared_path,
            resolution_context: input.resolution.resolution_context,
            resolved_path: path,
            resolution_status: input.resolution.resolution_status,
        },
        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)(__assign({ sha256: input.anchor.sha256, path: input.anchor.path, operation: "resolve-electron-entrypoint", coverage: (_b = input.coverage) !== null && _b !== void 0 ? _b : (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)(), limitations: input.resolution.limitations }, (input.range === undefined ? {} : { range: input.range }))),
    });
};
exports.linkElectronRoleToAsset = linkElectronRoleToAsset;
/**
 * Disclose relationships omitted because they resolved to their own source;
 * the application graph forbids self-referential edges.
 */
var selfReferenceOmissions = function (count, noun, owner) {
    return count === 0
        ? []
        : [
            "".concat(String(count), " ").concat(count === 1 ? noun[0] : noun[1], " resolved back to ").concat(owner, " itself and ").concat(count === 1 ? "was" : "were", " omitted; application graph edges cannot be self-referential."),
        ];
};
exports.selfReferenceOmissions = selfReferenceOmissions;
/** Deterministic key for one recovered module inside a bundle asset. */
var moduleLookupKey = function (path, runtime, moduleKey) { return (0, unicodeCodePointOrder_js_1.compositeKey)([path, runtime, moduleKey]); };
exports.moduleLookupKey = moduleLookupKey;
/** Deterministic key for one recovered bundler chunk inside a bundle asset. */
var chunkLookupKey = function (path, runtime, chunkKey) { return (0, unicodeCodePointOrder_js_1.compositeKey)([path, runtime, chunkKey]); };
exports.chunkLookupKey = chunkLookupKey;
/** Resolve a relative static specifier without escaping the artifact root. */
var resolveArtifactPath = function (specifier, sourcePath, files, moduleKind, directoryPaths) {
    return (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)(__assign(__assign({ declaredPath: specifier, sourcePath: sourcePath, context: "module-specifier", files: files }, (directoryPaths === undefined ? {} : { directoryPaths: directoryPaths })), (moduleKind === undefined ? {} : { moduleKind: moduleKind }))).resolved_path;
};
exports.resolveArtifactPath = resolveArtifactPath;
/** Locate the recovered module that owns a static finding. */
var sourceNodeFor = function (context, path, moduleKey, runtime) {
    return moduleKey === null
        ? context.sourceModuleNodes.get(path)
        : runtime === undefined
            ? undefined
            : context.moduleNodes.get((0, exports.moduleLookupKey)(path, runtime, moduleKey));
};
exports.sourceNodeFor = sourceNodeFor;
