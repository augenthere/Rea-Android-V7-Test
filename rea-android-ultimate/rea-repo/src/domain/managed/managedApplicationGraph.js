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
exports.projectManagedApplicationGraph = exports.managedApplicationGraphResultSchema = exports.projectManagedApplicationGraphInputSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var evidence_js_1 = require("../evidence.js");
var javascriptApplicationGraph_js_1 = require("../javascript/javascriptApplicationGraph.js");
var managedArtifact_js_1 = require("./managedArtifact.js");
var managedApplicationGraphCoverage_js_1 = require("./managedApplicationGraphCoverage.js");
var managedApplicationGraphNodes_js_1 = require("./managedApplicationGraphNodes.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var managedInspectionEvidence_js_1 = require("./managedInspectionEvidence.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var textSchema = zod_1.z.string().min(1);
/** Authenticated managed Evidence records projected into the application graph. */
exports.projectManagedApplicationGraphInputSchema = zod_1.z
    .strictObject({
    managed_artifact: evidence_js_1.evidenceSchema.optional(),
    managed_members: evidence_js_1.evidenceSchema.optional(),
    managed_native_boundaries: evidence_js_1.evidenceSchema.optional(),
})
    .superRefine(function (input, context) {
    if (input.managed_artifact === undefined &&
        input.managed_members === undefined &&
        input.managed_native_boundaries === undefined)
        context.addIssue({
            code: "custom",
            message: "At least one managed artifact, member, or native-boundary Evidence record is required",
        });
});
/** Managed-code projection result containing a validated application graph. */
exports.managedApplicationGraphResultSchema = zod_1.z.strictObject({
    projection_id: (0, digests_js_2.prefixedDigestSchema)("magp"),
    root_artifact_sha256: digests_js_1.digestSchema,
    source_evidence: zod_1.z.strictObject({
        managed_artifact_evidence_id: evidenceIdSchema.nullable(),
        managed_members_evidence_id: evidenceIdSchema.nullable(),
        managed_native_boundaries_evidence_id: evidenceIdSchema.nullable(),
    }),
    summary: zod_1.z.strictObject({
        graph_nodes: zod_1.z.number().int().min(0),
        graph_edges: zod_1.z.number().int().min(0),
        assemblies: zod_1.z.number().int().min(0),
        modules: zod_1.z.number().int().min(0),
        types: zod_1.z.number().int().min(0),
        methods: zod_1.z.number().int().min(0),
        fields: zod_1.z.number().int().min(0),
        pinvoke_imports: zod_1.z.number().int().min(0),
        native_implementations: zod_1.z.number().int().min(0),
    }),
    graph: javascriptApplicationGraph_js_1.javascriptApplicationGraphSchema,
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete-within-inputs", "partial"]),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(1).max(3),
    limitations: zod_1.z.array(textSchema),
});
var sha256 = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("Managed application graph canonicalization failed");
    return (0, node_crypto_1.createHash)("sha256").update(serialized).digest("hex");
};
/** Project authenticated managed Evidence records into the application graph. */
var projectManagedApplicationGraph = function (input) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    var parsed = parseManagedInputs(input);
    var artifactIdentity = chooseArtifact(parsed);
    assertSameArtifact(parsed, artifactIdentity.sha256);
    assertConsistentModuleIdentity(parsed);
    var evidenceLinks = [
        (_a = parsed.artifact) === null || _a === void 0 ? void 0 : _a.evidence.evidence_id,
        (_b = parsed.members) === null || _b === void 0 ? void 0 : _b.evidence.evidence_id,
        (_c = parsed.boundaries) === null || _c === void 0 ? void 0 : _c.evidence.evidence_id,
    ].filter(function (id) { return id !== undefined; });
    var state = {
        nodes: [],
        edges: [],
        artifactSha256: artifactIdentity.sha256,
        artifactPath: artifactIdentity.path,
        evidenceLinks: evidenceLinks,
        typeNodes: new Map(),
        methodNodes: new Map(),
        fieldNodes: new Map(),
    };
    var artifactNode = (0, managedApplicationGraphNodes_js_1.addArtifactNode)(state);
    (0, managedApplicationGraphNodes_js_1.addArtifactIdentityNodes)(state, artifactNode, parsed);
    (0, managedApplicationGraphNodes_js_1.addMemberNodes)(state, artifactNode, parsed);
    (0, managedApplicationGraphNodes_js_1.addBoundaryNodes)(state, artifactNode, parsed);
    var omissions = omittedCounts(parsed);
    var limitations = projectionLimitations(parsed, omissions);
    var graph = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationGraph)({
        schema: "JavaScriptApplicationGraph",
        root_node_ids: [artifactNode.node_id],
        nodes: state.nodes,
        edges: state.edges,
        coverage: (0, managedApplicationGraphCoverage_js_1.managedGraphEvidenceCoverage)(omissions),
        limitations: limitations,
    });
    var withoutId = {
        root_artifact_sha256: state.artifactSha256,
        source_evidence: {
            managed_artifact_evidence_id: (_e = (_d = parsed.artifact) === null || _d === void 0 ? void 0 : _d.evidence.evidence_id) !== null && _e !== void 0 ? _e : null,
            managed_members_evidence_id: (_g = (_f = parsed.members) === null || _f === void 0 ? void 0 : _f.evidence.evidence_id) !== null && _g !== void 0 ? _g : null,
            managed_native_boundaries_evidence_id: (_j = (_h = parsed.boundaries) === null || _h === void 0 ? void 0 : _h.evidence.evidence_id) !== null && _j !== void 0 ? _j : null,
        },
        summary: {
            graph_nodes: graph.nodes.length,
            graph_edges: graph.edges.length,
            assemblies: countNodes(graph.nodes, "managed-assembly"),
            modules: countNodes(graph.nodes, "managed-module"),
            types: countNodes(graph.nodes, "managed-type"),
            methods: countNodes(graph.nodes, "managed-method"),
            fields: countNodes(graph.nodes, "managed-field"),
            pinvoke_imports: countNodes(graph.nodes, "managed-pinvoke-import"),
            native_implementations: countNodes(graph.nodes, "managed-native-implementation"),
        },
        graph: graph,
        coverage: (0, managedApplicationGraphCoverage_js_1.managedGraphResultCoverage)(omissions),
        evidence_links: evidenceLinks,
        limitations: limitations,
    };
    return exports.managedApplicationGraphResultSchema.parse(__assign(__assign({}, withoutId), { projection_id: "magp_".concat(sha256(withoutId)) }));
};
exports.projectManagedApplicationGraph = projectManagedApplicationGraph;
var countNodes = function (nodes, kind) { return nodes.filter(function (node) { return node.kind === kind; }).length; };
var parseManagedInputs = function (input) { return ({
    artifact: input.managed_artifact === undefined
        ? null
        : (0, managedInspectionEvidence_js_1.parseManagedInspectionEvidence)(input.managed_artifact, "inspect_managed_artifact", managedArtifact_js_1.managedArtifactInspectionSchema),
    members: input.managed_members === undefined
        ? null
        : (0, managedInspectionEvidence_js_1.parseManagedInspectionEvidence)(input.managed_members, "inspect_managed_members", managedArtifact_js_1.managedMemberInspectionSchema),
    boundaries: input.managed_native_boundaries === undefined
        ? null
        : (0, managedInspectionEvidence_js_1.parseManagedInspectionEvidence)(input.managed_native_boundaries, "inspect_managed_native_boundaries", managedArtifact_js_1.managedNativeBoundaryInspectionSchema),
}); };
var chooseArtifact = function (parsed) {
    var _a, _b, _c, _d, _e;
    var result = (_d = (_b = (_a = parsed.artifact) === null || _a === void 0 ? void 0 : _a.result) !== null && _b !== void 0 ? _b : (_c = parsed.members) === null || _c === void 0 ? void 0 : _c.result) !== null && _d !== void 0 ? _d : (_e = parsed.boundaries) === null || _e === void 0 ? void 0 : _e.result;
    if (result === undefined)
        throw new TypeError("Managed graph projection requires managed Evidence");
    return { sha256: result.artifact.sha256, path: result.artifact.path };
};
var assertSameArtifact = function (parsed, sha256Value) {
    var _a, _b, _c;
    for (var _i = 0, _d = [
        (_a = parsed.artifact) === null || _a === void 0 ? void 0 : _a.result,
        (_b = parsed.members) === null || _b === void 0 ? void 0 : _b.result,
        (_c = parsed.boundaries) === null || _c === void 0 ? void 0 : _c.result,
    ]; _i < _d.length; _i++) {
        var result = _d[_i];
        if (result !== undefined && result.artifact.sha256 !== sha256Value)
            throw new TypeError("Managed graph projection inputs must describe the same artifact SHA-256");
    }
};
/** Reject contradictory known module identities while leaving null fields unknown. */
var assertConsistentModuleIdentity = function (parsed) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
    var mvidClaims = [
        (_b = (_a = parsed.artifact) === null || _a === void 0 ? void 0 : _a.result.module) === null || _b === void 0 ? void 0 : _b.mvid,
        (_d = (_c = parsed.members) === null || _c === void 0 ? void 0 : _c.result.module) === null || _d === void 0 ? void 0 : _d.mvid,
        (_e = parsed.members) === null || _e === void 0 ? void 0 : _e.result.identity_scope.requires_mvid,
        (_g = (_f = parsed.boundaries) === null || _f === void 0 ? void 0 : _f.result.module) === null || _g === void 0 ? void 0 : _g.mvid,
        (_h = parsed.boundaries) === null || _h === void 0 ? void 0 : _h.result.identity_scope.requires_mvid,
    ]
        .filter(function (mvid) { return mvid !== undefined && mvid !== null; })
        .map(function (mvid) { return mvid.toLowerCase(); });
    if (new Set(mvidClaims).size > 1)
        throw new TypeError("Managed graph inputs report conflicting known module MVIDs or token scopes");
    var modules = [
        (_j = parsed.artifact) === null || _j === void 0 ? void 0 : _j.result.module,
        (_k = parsed.members) === null || _k === void 0 ? void 0 : _k.result.module,
        (_l = parsed.boundaries) === null || _l === void 0 ? void 0 : _l.result.module,
    ].filter(function (module) {
        return module !== undefined && module !== null;
    });
    var _loop_1 = function (field) {
        var values = new Set(modules.map(function (module) { return module[field]; }));
        if (values.size > 1)
            throw new TypeError("Managed graph inputs report conflicting module ".concat(field, " values"));
    };
    for (var _i = 0, _m = ["name", "generation", "token", "row_offset"]; _i < _m.length; _i++) {
        var field = _m[_i];
        _loop_1(field);
    }
    var _loop_2 = function (field) {
        var values = new Set(modules
            .map(function (module) { var _a; return (_a = module[field]) === null || _a === void 0 ? void 0 : _a.toLowerCase(); })
            .filter(function (value) { return value !== undefined; }));
        if (values.size > 1)
            throw new TypeError("Managed graph inputs report conflicting module ".concat(field, " values"));
    };
    for (var _o = 0, _p = ["enc_id", "enc_base_id"]; _o < _p.length; _o++) {
        var field = _p[_o];
        _loop_2(field);
    }
};
var omittedCounts = function (parsed) {
    var _a, _b, _c, _d, _e, _f;
    return (0, managedApplicationGraphCoverage_js_1.assessManagedGraphOmissions)({
        artifact: (_b = (_a = parsed.artifact) === null || _a === void 0 ? void 0 : _a.result) !== null && _b !== void 0 ? _b : null,
        members: (_d = (_c = parsed.members) === null || _c === void 0 ? void 0 : _c.result) !== null && _d !== void 0 ? _d : null,
        boundaries: (_f = (_e = parsed.boundaries) === null || _e === void 0 ? void 0 : _e.result) !== null && _f !== void 0 ? _f : null,
    });
};
var projectionLimitations = function (parsed, omissions) { return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
    "Managed graph projection preserves static metadata observations only; it does not execute managed code, load assemblies, or map managed tokens to native addresses."
], (parsed.members === null
    ? [
        "Managed member Evidence was not supplied; type, method, and field nodes are absent.",
    ]
    : []), true), (parsed.artifact === null
    ? [
        "Managed artifact Evidence was not supplied; assembly identity observations are absent.",
    ]
    : []), true), (parsed.boundaries === null
    ? [
        "Managed native-boundary Evidence was not supplied; P/Invoke and native-implementation nodes are absent.",
    ]
    : []), true), (omissions.partialInput
    ? ["At least one supplied managed Evidence record has partial coverage."]
    : []), true), (omissions.selectedTypes === null
    ? []
    : [
        "Managed member Evidence selected only these declaring types: ".concat(omissions.selectedTypes.join(", "), "; type, method, and field nodes of other types are omitted, not absent."),
    ]), true), (omissions.unscopedTokenRelationships
    ? [
        "Managed boundary tokens were not linked to member nodes because matching module MVID scope was not established.",
    ]
    : []), true); };
