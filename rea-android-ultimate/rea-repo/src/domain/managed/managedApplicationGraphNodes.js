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
exports.addBoundaryNodes = exports.addMemberNodes = exports.addArtifactIdentityNodes = exports.addArtifactNode = void 0;
var node_path_1 = require("node:path");
var javascriptApplicationGraph_js_1 = require("../javascript/javascriptApplicationGraph.js");
var managedApplicationGraphCoverage_js_1 = require("./managedApplicationGraphCoverage.js");
var managedInspectionEvidence_js_1 = require("./managedInspectionEvidence.js");
/**
 * Display label for a metadata name. Metadata may hold an empty name; the
 * graph then has no label, while the node's properties keep the source value.
 */
var metadataLabel = function (name) {
    return name === "" ? null : name;
};
/** Add the root managed artifact node to the graph state. */
var addArtifactNode = function (state) {
    var node = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
        kind: "artifact",
        identity: {
            strategy: "content-digest",
            stability: "global-exact",
            sha256: state.artifactSha256,
        },
        observations: [
            {
                label: (0, node_path_1.basename)(state.artifactPath),
                properties: {
                    format: "pe",
                    source: "managed-application-graph",
                },
                evidence: projectedManagedEvidence(state, "project-managed-artifact"),
            },
        ],
    });
    state.nodes.push(node);
    return node;
};
exports.addArtifactNode = addArtifactNode;
/** Add managed assembly and module identity nodes for the artifact. */
var addArtifactIdentityNodes = function (state, artifactNode, parsed) {
    var _a, _b;
    var artifactInput = parsed.artifact;
    if (artifactInput !== null && artifactInput.result.assembly !== null) {
        var assemblyFacts = artifactInput.result.assembly;
        var artifactEvidence = sourceManagedEvidence(state, artifactInput.evidence, artifactInput.result.coverage.state);
        var assembly = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
            kind: "managed-assembly",
            identity: artifactLocalIdentity(state.artifactSha256, "managed-assembly", assemblyFacts.token),
            observations: [
                {
                    label: metadataLabel(assemblyFacts.name),
                    properties: {
                        name: assemblyFacts.name,
                        version: assemblyFacts.version,
                        culture: assemblyFacts.culture,
                        public_key_kind: assemblyFacts.public_key.kind,
                    },
                    evidence: artifactEvidence,
                },
            ],
        });
        state.nodes.push(assembly);
        addContainsEdge(state, artifactNode, assembly, {
            kind: "declares-managed-assembly",
            coverage: artifactEvidence.coverage,
        });
    }
    var moduleSource = selectModuleSource(parsed);
    if (moduleSource !== null) {
        var module_1 = moduleSource.module;
        var moduleEvidence = sourceManagedEvidence(state, moduleSource.evidence, moduleSource.coverageState);
        var moduleNode = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
            kind: "managed-module",
            identity: artifactLocalIdentity(state.artifactSha256, "managed-module", (_b = (_a = module_1.mvid) === null || _a === void 0 ? void 0 : _a.toLowerCase()) !== null && _b !== void 0 ? _b : module_1.token),
            observations: [
                {
                    label: metadataLabel(module_1.name),
                    properties: {
                        name: module_1.name,
                        mvid: module_1.mvid,
                        generation: module_1.generation,
                        token: module_1.token,
                    },
                    evidence: moduleEvidence,
                },
            ],
        });
        state.nodes.push(moduleNode);
        addContainsEdge(state, artifactNode, moduleNode, {
            kind: "declares-managed-module",
            coverage: moduleEvidence.coverage,
        });
    }
};
exports.addArtifactIdentityNodes = addArtifactIdentityNodes;
var selectModuleSource = function (parsed) {
    var _a, _b, _c, _d, _e;
    var sources = [
        ((_a = parsed.artifact) === null || _a === void 0 ? void 0 : _a.result.module) == null
            ? null
            : {
                module: parsed.artifact.result.module,
                evidence: parsed.artifact.evidence,
                coverageState: parsed.artifact.result.coverage.state,
            },
        ((_b = parsed.members) === null || _b === void 0 ? void 0 : _b.result.module) == null
            ? null
            : {
                module: parsed.members.result.module,
                evidence: parsed.members.evidence,
                coverageState: parsed.members.result.coverage.state,
            },
        ((_c = parsed.boundaries) === null || _c === void 0 ? void 0 : _c.result.module) == null
            ? null
            : {
                module: parsed.boundaries.result.module,
                evidence: parsed.boundaries.evidence,
                coverageState: parsed.boundaries.result.coverage.state,
            },
    ].filter(function (source) { return source !== null; });
    return ((_e = (_d = sources.find(function (_a) {
        var module = _a.module;
        return module.mvid !== null;
    })) !== null && _d !== void 0 ? _d : sources[0]) !== null && _e !== void 0 ? _e : null);
};
/** Add managed type, method, and field nodes from member evidence. */
var addMemberNodes = function (state, artifactNode, parsed) {
    var _a, _b;
    var memberInput = parsed.members;
    if (memberInput === null)
        return;
    var members = memberInput.result;
    var types = members.types, methods = members.methods, fields = members.fields;
    var typeCoverage = (0, managedApplicationGraphCoverage_js_1.managedSourceCoverage)(members.coverage.state);
    var methodCoverage = (0, managedApplicationGraphCoverage_js_1.managedSourceCoverage)(members.coverage.state);
    var fieldCoverage = (0, managedApplicationGraphCoverage_js_1.managedSourceCoverage)(members.coverage.state);
    var sourceEvidence = sourceManagedEvidence(state, memberInput.evidence, members.coverage.state);
    for (var _i = 0, types_1 = types; _i < types_1.length; _i++) {
        var type = types_1[_i];
        var node = typeNode(state, type, sourceEvidence);
        state.nodes.push(node);
        state.typeNodes.set(type.token, node);
        addContainsEdge(state, artifactNode, node, {
            kind: "declares-managed-type",
            coverage: typeCoverage,
        });
    }
    for (var _c = 0, methods_1 = methods; _c < methods_1.length; _c++) {
        var method = methods_1[_c];
        var node = methodNode(state, method, sourceEvidence);
        state.nodes.push(node);
        state.methodNodes.set(method.token, node);
        var owner = method.declaring_type_token === null
            ? artifactNode
            : ((_a = state.typeNodes.get(method.declaring_type_token)) !== null && _a !== void 0 ? _a : artifactNode);
        addContainsEdge(state, owner, node, {
            kind: "declares-managed-method",
            coverage: methodCoverage,
        });
    }
    for (var _d = 0, fields_1 = fields; _d < fields_1.length; _d++) {
        var field = fields_1[_d];
        var node = fieldNode(state, field, sourceEvidence);
        state.nodes.push(node);
        state.fieldNodes.set(field.token, node);
        var owner = field.declaring_type_token === null
            ? artifactNode
            : ((_b = state.typeNodes.get(field.declaring_type_token)) !== null && _b !== void 0 ? _b : artifactNode);
        addContainsEdge(state, owner, node, {
            kind: "declares-managed-field",
            coverage: fieldCoverage,
        });
    }
};
exports.addMemberNodes = addMemberNodes;
/** Build a managed type application node. */
var typeNode = function (state, type, evidence) {
    return (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
        kind: "managed-type",
        identity: artifactLocalIdentity(state.artifactSha256, "managed-type-token", type.token),
        observations: [
            {
                label: metadataLabel(type.full_name),
                properties: {
                    token: type.token,
                    namespace: type.namespace,
                    name: type.name,
                    full_name: type.full_name,
                    flags: type.flags,
                    extends_token: type.extends_token,
                },
                evidence: evidence,
            },
        ],
    });
};
/** Build a managed method application node. */
var methodNode = function (state, method, evidence) {
    return (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
        kind: "managed-method",
        identity: artifactLocalIdentity(state.artifactSha256, "managed-method-token", method.token),
        observations: [
            {
                label: metadataLabel(method.declaring_type === null
                    ? method.name
                    : "".concat(method.declaring_type, ".").concat(method.name)),
                properties: {
                    token: method.token,
                    declaring_type_token: method.declaring_type_token,
                    declaring_type: method.declaring_type,
                    name: method.name,
                    rva: method.rva,
                    signature_sha256: method.signature.raw_sha256,
                    signature_status: method.signature.parse_status,
                    body_status: method.body.status,
                    normalized_il_sha256: method.body.normalized_il_sha256,
                    il_size: method.body.il_size,
                },
                evidence: evidence,
            },
        ],
    });
};
/** Build a managed field application node. */
var fieldNode = function (state, field, evidence) {
    return (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
        kind: "managed-field",
        identity: artifactLocalIdentity(state.artifactSha256, "managed-field-token", field.token),
        observations: [
            {
                label: metadataLabel(field.declaring_type === null
                    ? field.name
                    : "".concat(field.declaring_type, ".").concat(field.name)),
                properties: {
                    token: field.token,
                    declaring_type_token: field.declaring_type_token,
                    declaring_type: field.declaring_type,
                    name: field.name,
                    flags: field.flags,
                    signature_sha256: field.signature.raw_sha256,
                    signature_status: field.signature.parse_status,
                },
                evidence: evidence,
            },
        ],
    });
};
/** Add P/Invoke import and native implementation boundary nodes. */
var addBoundaryNodes = function (state, artifactNode, parsed) {
    var _a;
    var boundaryInput = parsed.boundaries;
    if (boundaryInput === null)
        return;
    var boundaries = boundaryInput.result;
    var pinvokes = boundaries.pinvoke_imports, implementations = boundaries.native_implementations;
    var pinvokeCoverage = (0, managedApplicationGraphCoverage_js_1.managedSourceCoverage)(boundaries.coverage.state);
    var implementationCoverage = (0, managedApplicationGraphCoverage_js_1.managedSourceCoverage)(boundaries.coverage.state);
    var sourceEvidence = sourceManagedEvidence(state, boundaryInput.evidence, boundaries.coverage.state);
    var canJoinMemberTokens = parsed.members !== null &&
        (0, managedInspectionEvidence_js_1.managedTokenScopesMatch)(parsed.members.result.identity_scope.requires_mvid, boundaries.identity_scope.requires_mvid);
    for (var _i = 0, pinvokes_1 = pinvokes; _i < pinvokes_1.length; _i++) {
        var pinvoke = pinvokes_1[_i];
        var node = pinvokeNode(state, pinvoke, sourceEvidence);
        state.nodes.push(node);
        var method = pinvoke.member_token === null || !canJoinMemberTokens
            ? undefined
            : state.methodNodes.get(pinvoke.member_token);
        var memberEvidence = method === undefined || parsed.members === null
            ? undefined
            : parsed.members.evidence;
        var owner = method !== null && method !== void 0 ? method : artifactNode;
        state.edges.push((0, javascriptApplicationGraph_js_1.createJavaScriptApplicationEdge)({
            source_node_id: owner.node_id,
            target_node_id: node.node_id,
            relation: "imports",
            properties: {
                kind: "managed-pinvoke",
                import_name: pinvoke.import_name,
                import_scope_name: pinvoke.import_scope_name,
            },
            evidence: pinvokeAssociationEvidence(state, boundaryInput.evidence, pinvokeCoverage, memberEvidence),
        }));
    }
    for (var _b = 0, implementations_1 = implementations; _b < implementations_1.length; _b++) {
        var implementation = implementations_1[_b];
        var node = nativeImplementationNode(state, implementation, sourceEvidence);
        state.nodes.push(node);
        var owner = (_a = (canJoinMemberTokens
            ? state.methodNodes.get(implementation.token)
            : undefined)) !== null && _a !== void 0 ? _a : artifactNode;
        addContainsEdge(state, owner, node, {
            kind: "declares-managed-native-implementation",
            coverage: implementationCoverage,
        });
    }
};
exports.addBoundaryNodes = addBoundaryNodes;
/** Build a managed P/Invoke import application node. */
var pinvokeNode = function (state, pinvoke, evidence) {
    return (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
        kind: "managed-pinvoke-import",
        identity: artifactLocalIdentity(state.artifactSha256, "managed-pinvoke-token", pinvoke.token),
        observations: [
            {
                label: metadataLabel(pinvoke.import_name),
                properties: {
                    token: pinvoke.token,
                    member_token: pinvoke.member_token,
                    member_name: pinvoke.member_name,
                    import_name: pinvoke.import_name,
                    import_scope_name: pinvoke.import_scope_name,
                    char_set: pinvoke.char_set,
                    call_convention: pinvoke.call_convention,
                    verification: pinvoke.verification,
                },
                evidence: evidence,
            },
        ],
    });
};
/** Build a managed native implementation application node. */
var nativeImplementationNode = function (state, implementation, evidence) {
    return (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
        kind: "managed-native-implementation",
        identity: artifactLocalIdentity(state.artifactSha256, "managed-native-implementation-token", implementation.token),
        observations: [
            {
                label: metadataLabel(implementation.name),
                properties: {
                    token: implementation.token,
                    name: implementation.name,
                    rva: implementation.rva,
                    code_type: implementation.code_type,
                    managed_kind: implementation.managed_kind,
                    pinvoke_declared: implementation.pinvoke_declared,
                    boundary_kind: implementation.boundary_kind,
                    body_interpretation: implementation.body_interpretation,
                },
                evidence: evidence,
            },
        ],
    });
};
/** Add a contains relationship edge between two nodes. */
var addContainsEdge = function (state, source, target, options) {
    state.edges.push((0, javascriptApplicationGraph_js_1.createJavaScriptApplicationEdge)({
        source_node_id: source.node_id,
        target_node_id: target.node_id,
        relation: "contains",
        properties: { kind: options.kind },
        evidence: projectedManagedEvidence(state, "project-managed-contains", options.coverage),
    }));
};
/** Build an artifact-local key identity for a managed graph entity. */
var artifactLocalIdentity = function (artifactSha256, namespace, key) { return ({
    strategy: "artifact-local-key",
    stability: "artifact-version",
    artifact_sha256: artifactSha256,
    namespace: namespace,
    key: key,
}); };
/** Build managed static-analysis evidence for a graph observation. */
var sourceManagedEvidence = function (state, source, coverageState) {
    return createManagedEvidence(state, source.operation, (0, managedApplicationGraphCoverage_js_1.managedSourceCoverage)(coverageState), [source.evidence_id]);
};
var projectedManagedEvidence = function (state, operation, coverage) {
    if (coverage === void 0) { coverage = (0, managedApplicationGraphCoverage_js_1.managedSourceCoverage)("complete"); }
    return createManagedEvidence(state, operation, coverage, state.evidenceLinks);
};
var pinvokeAssociationEvidence = function (state, boundaryEvidence, coverage, memberEvidence) {
    return createManagedEvidence(state, boundaryEvidence.operation, coverage, __spreadArray([
        boundaryEvidence.evidence_id
    ], (memberEvidence === undefined ? [] : [memberEvidence.evidence_id]), true));
};
var createManagedEvidence = function (state, operation, coverage, evidenceIds) { return ({
    authority: "managed-static-analysis",
    state: "observed",
    confidence: "exact",
    artifact: {
        available: true,
        artifact_id: "art_".concat(state.artifactSha256),
        sha256: state.artifactSha256,
    },
    location: {
        available: true,
        value: {
            kind: "artifact-path",
            path: graphArtifactPath(state.artifactPath),
        },
    },
    extractor: {
        name: "rea-dotnet-static",
        version: "1",
        operation: operation,
        executable_sha256: null,
    },
    coverage: coverage,
    limitations: coverage.status === "complete"
        ? []
        : [
            "The source managed Evidence slice is incomplete; unreturned or unavailable items remain unobserved.",
        ],
    evidence_ids: __spreadArray([], evidenceIds, true),
}); };
/** Sanitize an artifact path into a managed graph location. */
var graphArtifactPath = function (path) {
    var name = (0, node_path_1.basename)(path).replaceAll(/[^A-Za-z0-9._-]/gu, "_");
    return "managed/".concat(name.length === 0 ? "artifact.pe" : name);
};
