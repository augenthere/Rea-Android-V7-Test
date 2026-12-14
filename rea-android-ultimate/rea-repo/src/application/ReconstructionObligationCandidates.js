"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.deriveReconstructionObligationCandidates = exports.MissingReviewEvidenceError = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var evidenceBundle_js_1 = require("../domain/evidenceBundle.js");
var processCaptureParsing_js_1 = require("../domain/process/processCaptureParsing.js");
var JavaScriptApplicationEvidenceGraph_js_1 = require("./javascript/JavaScriptApplicationEvidenceGraph.js");
var ReconstructionObligationPolicies_js_1 = require("./ReconstructionObligationPolicies.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
/** Caller input cites review Evidence that its bundle does not contain. */
var MissingReviewEvidenceError = /** @class */ (function (_super) {
    __extends(MissingReviewEvidenceError, _super);
    function MissingReviewEvidenceError(evidenceId) {
        var _this = _super.call(this, "Reviewed obligation Evidence is missing: ".concat(evidenceId)) || this;
        _this.name = "MissingReviewEvidenceError";
        return _this;
    }
    return MissingReviewEvidenceError;
}(TypeError));
exports.MissingReviewEvidenceError = MissingReviewEvidenceError;
/** Derive conservative candidates from graph, process, and reviewed inputs. */
var deriveReconstructionObligationCandidates = function (bundleInput, reviewed) {
    var bundle = (0, evidenceBundle_js_1.parseEvidenceBundle)(bundleInput);
    var records = new Map(bundle.records.map(function (record) { return [record.evidence_id, record]; }));
    var candidates = new Map();
    var limitations = new Set();
    for (var _i = 0, _a = bundle.records; _i < _a.length; _i++) {
        var evidence = _a[_i];
        deriveApplicationCandidates(evidence, records, candidates, limitations);
        deriveProcessCandidate(evidence, candidates, limitations);
    }
    for (var _b = 0, reviewed_1 = reviewed; _b < reviewed_1.length; _b++) {
        var obligation = reviewed_1[_b];
        addCandidate(candidates, reviewedCandidate(obligation, records));
    }
    return {
        candidates: __spreadArray([], candidates.values(), true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.obligation_id, right.obligation_id);
        }),
        limitations: __spreadArray([], limitations, true).sort(),
    };
};
exports.deriveReconstructionObligationCandidates = deriveReconstructionObligationCandidates;
var deriveApplicationCandidates = function (evidence, records, candidates, limitations) {
    var _a, _b, _c, _d;
    if (![
        "analyze_javascript_application",
        "reconcile_javascript_runtime",
        "project_managed_application_graph",
    ].includes(evidence.operation))
        return;
    try {
        var parsed = (0, JavaScriptApplicationEvidenceGraph_js_1.parseApplicationGraphEvidence)(evidence);
        if (!parsed.ok) {
            limitations.add("Application Evidence ".concat(evidence.evidence_id, " could not generate candidates because it failed graph validation."));
            return;
        }
        var source_1 = parsed.value;
        var _loop_1 = function (node) {
            var candidatePolicy = (0, ReconstructionObligationPolicies_js_1.applicationObligationPolicy)(node.kind);
            if (candidatePolicy === undefined) {
                if (node.kind === "unknown")
                    limitations.add("Application graph ".concat(source_1.graph.graph_id, " contains unresolved node ").concat(node.node_id, "; reconstruction obligations remain unknown."));
                return "continue";
            }
            var reference = node.observations.map(function (observation) {
                return graphReference(evidence, records, observation.evidence, "".concat(source_1.graph.graph_id, "/node/").concat(node.node_id, "/observation/").concat(observation.observation_id));
            });
            addCandidate(candidates, generatedCandidate({
                key: "application:".concat(node.node_id, ":").concat(candidatePolicy.family),
                title: (_b = (_a = node.observations[0]) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : "".concat(node.kind, " boundary"),
                policy: candidatePolicy,
                artifactSha256: source_1.rootArtifactSha256,
                applicationNodeId: node.node_id,
                semanticNodeId: null,
                location: "application-graph:".concat(source_1.graph.graph_id, "/nodes/").concat(node.node_id),
                authorityReferences: reference,
            }));
        };
        for (var _i = 0, _e = source_1.graph.nodes; _i < _e.length; _i++) {
            var node = _e[_i];
            _loop_1(node);
        }
        if (source_1.semanticGraph !== null) {
            var evidenceContexts = new Map(source_1.semanticGraph.evidence_contexts.map(function (context) { return [
                context.context_id,
                context,
            ]; }));
            for (var _f = 0, _g = source_1.semanticGraph.nodes; _f < _g.length; _f++) {
                var node = _g[_f];
                var candidatePolicy = (0, ReconstructionObligationPolicies_js_1.semanticObligationPolicy)(node.kind);
                if (candidatePolicy === undefined)
                    continue;
                var evidenceContext = evidenceContexts.get(node.evidence.context_id);
                if (evidenceContext === undefined)
                    throw new TypeError("Semantic evidence reference names an absent context");
                addCandidate(candidates, generatedCandidate({
                    key: "semantic:".concat(node.node_id, ":").concat(candidatePolicy.family),
                    title: (_c = node.label) !== null && _c !== void 0 ? _c : "".concat(node.kind, " semantic boundary"),
                    policy: candidatePolicy,
                    artifactSha256: node.identity.artifact_sha256,
                    applicationNodeId: (_d = node.application_node_ids[0]) !== null && _d !== void 0 ? _d : null,
                    semanticNodeId: node.node_id,
                    location: "semantic-graph:".concat(source_1.semanticGraph.graph_id, "/nodes/").concat(node.node_id),
                    authorityReferences: [
                        graphReference(evidence, records, evidenceContext, "".concat(source_1.semanticGraph.graph_id, "/node/").concat(node.node_id)),
                    ],
                }));
            }
        }
        if (source_1.graph.coverage.status !== "complete")
            limitations.add("Application graph ".concat(source_1.graph.graph_id, " coverage is ").concat(source_1.graph.coverage.status, "; omitted candidates remain unknown."));
    }
    catch (cause) {
        limitations.add("Application Evidence ".concat(evidence.evidence_id, " could not generate candidates: ").concat(errorMessage(cause)));
    }
};
var deriveProcessCandidate = function (evidence, candidates, limitations) {
    if (evidence.operation !== "capture_process_scenario" ||
        evidence.predicate_type !== "rea.process-capture")
        return;
    try {
        var capture = (0, processCaptureParsing_js_1.parseProcessCapture)(evidence.normalized_result);
        var observedCases = __spreadArray([
            {
                kind: capture.exit.code === 0 ? "positive" : "negative",
                evidence_id: evidence.evidence_id,
                location: "/normalized_result/exit",
            },
            {
                kind: "teardown",
                evidence_id: evidence.evidence_id,
                location: "/normalized_result/settlement",
            }
        ], (capture.exit.signal !== null || capture.exit.reason !== "exited"
            ? [
                {
                    kind: "cancellation",
                    evidence_id: evidence.evidence_id,
                    location: "/normalized_result/exit",
                },
            ]
            : []), true);
        if (capture.manifest.executable_sha256 === null) {
            limitations.add("Process capture ".concat(evidence.evidence_id, " has no validated executable artifact identity; packaged-process lifecycle obligation was not bound to an artifact."));
            return;
        }
        addCandidate(candidates, {
            obligation_id: obligationId("process:".concat(capture.manifest.executable_sha256, ":").concat(capture.manifest.full_scenario_sha256)),
            obligation_version: 1,
            title: "Captured packaged-process lifecycle",
            origin: "generated",
            application_layer: "process",
            family: "packaged-process-lifecycle",
            target: {
                artifact_sha256: capture.manifest.executable_sha256,
                application_node_id: null,
                semantic_node_id: null,
                location: "/evidence/".concat(evidence.evidence_id, "/normalized_result"),
            },
            authority_references: [
                {
                    evidence_id: evidence.evidence_id,
                    authority: evidence.authority,
                    state: "observed",
                    location: "/normalized_result",
                },
            ],
            source_state: "observed",
            observed_cases: observedCases,
            required: true,
            required_case_kinds: ["positive", "negative", "cancellation", "teardown"],
            required_original_authority: "process",
            required_fixture_authority: "packaged-process",
            required_verifier_authority: "packaged-process",
            requires_parser_type: false,
            dependency_obligation_ids: [],
            residual_unknown_ids: [],
            unavailable_authority: capture.residual_unknowns.map(function (_a) {
                var scope = _a.scope, reason = _a.reason;
                return "".concat(scope, ": ").concat(reason);
            }),
            required_next_evidence: capture.truncated
                ? ["Repeat the packaged-process capture without truncation."]
                : [],
            definitionCount: 1,
            disposition: "active",
        });
        if (capture.truncated)
            limitations.add("Process Evidence ".concat(evidence.evidence_id, " is truncated; absence and upper bounds remain unknown."));
    }
    catch (cause) {
        limitations.add("Process Evidence ".concat(evidence.evidence_id, " could not generate candidates: ").concat(errorMessage(cause)));
    }
};
var generatedCandidate = function (_a) {
    var key = _a.key, title = _a.title, candidatePolicy = _a.policy, artifactSha256 = _a.artifactSha256, applicationNodeId = _a.applicationNodeId, semanticNodeId = _a.semanticNodeId, location = _a.location, authorityReferences = _a.authorityReferences;
    return ({
        obligation_id: obligationId(key),
        obligation_version: 1,
        title: title,
        origin: "generated",
        application_layer: candidatePolicy.applicationLayer,
        family: candidatePolicy.family,
        target: {
            artifact_sha256: artifactSha256,
            application_node_id: applicationNodeId,
            semantic_node_id: semanticNodeId,
            location: location,
        },
        authority_references: authorityReferences,
        source_state: sourceState(authorityReferences),
        observed_cases: [],
        required: true,
        required_case_kinds: candidatePolicy.cases,
        required_original_authority: candidatePolicy.originalAuthority,
        required_fixture_authority: candidatePolicy.fixtureAuthority,
        required_verifier_authority: candidatePolicy.verifierAuthority,
        requires_parser_type: candidatePolicy.requiresParserType,
        dependency_obligation_ids: [],
        residual_unknown_ids: [],
        unavailable_authority: [],
        required_next_evidence: [
            "Obtain ".concat(candidatePolicy.originalAuthority, " authority for this finite ").concat(candidatePolicy.family, " claim."),
        ],
        definitionCount: 1,
        disposition: "active",
    });
};
var reviewedCandidate = function (obligation, records) {
    var reviewEvidenceIds = obligation.review_evidence_ids, disposition = obligation.disposition, definition = __rest(obligation, ["review_evidence_ids", "disposition"]);
    return __assign(__assign({}, definition), { origin: "reviewed", authority_references: reviewEvidenceIds.map(function (evidenceId) {
            var evidence = records.get(evidenceId);
            if (evidence === undefined)
                throw new MissingReviewEvidenceError(evidenceId);
            return {
                evidence_id: evidenceId,
                authority: evidence.authority,
                state: reviewedEvidenceState(evidence),
                location: "/evidence/".concat(evidenceId),
            };
        }), source_state: "reviewed", observed_cases: [], definitionCount: 1, disposition: disposition });
};
var graphReference = function (envelope, records, graphEvidence, location) {
    var _a, _b;
    var linkedId = (_a = graphEvidence.evidence_ids.find(function (evidenceId) { return records.has(evidenceId); })) !== null && _a !== void 0 ? _a : envelope.evidence_id;
    var linked = (_b = records.get(linkedId)) !== null && _b !== void 0 ? _b : envelope;
    var runtimeAuthority = [
        "passive-cdp-runtime",
        "controlled-replay",
    ].includes(graphEvidence.authority);
    return {
        evidence_id: linked.evidence_id,
        authority: linked.authority,
        state: runtimeAuthority && graphEvidence.state === "observed"
            ? "observed"
            : graphEvidence.state === "unknown" ||
                graphEvidence.state === "unavailable"
                ? "unknown"
                : "candidate",
        location: location,
    };
};
var reviewedEvidenceState = function (evidence) {
    if (evidence.operation === "capture_process_scenario" &&
        evidence.predicate_type === "rea.process-capture" &&
        evidence.confidence === "observed")
        return "observed";
    if (evidence.authority === "external-service" &&
        evidence.confidence === "observed")
        return "observed";
    if (evidence.authority === "shipped-artifact")
        return "candidate";
    return "reviewed";
};
var addCandidate = function (candidates, candidate) {
    var current = candidates.get(candidate.obligation_id);
    if (current === undefined) {
        candidates.set(candidate.obligation_id, candidate);
        return;
    }
    candidates.set(candidate.obligation_id, __assign(__assign({}, current), { authority_references: uniqueBy(__spreadArray(__spreadArray([], current.authority_references, true), candidate.authority_references, true), function (reference) {
            return "".concat(reference.evidence_id, ":").concat(reference.state, ":").concat(reference.location);
        }), observed_cases: uniqueBy(__spreadArray(__spreadArray([], current.observed_cases, true), candidate.observed_cases, true), function (item) { return "".concat(item.kind, ":").concat(item.evidence_id, ":").concat(item.location); }), source_state: sourceState(__spreadArray(__spreadArray([], current.authority_references, true), candidate.authority_references, true)), 
        // Each observation keeps its own unresolved authority and next steps.
        unavailable_authority: uniqueBy(__spreadArray(__spreadArray([], current.unavailable_authority, true), candidate.unavailable_authority, true), function (item) { return item; }), required_next_evidence: uniqueBy(__spreadArray(__spreadArray([], current.required_next_evidence, true), candidate.required_next_evidence, true), function (item) { return item; }), 
        // A generated ID digests its derivation key, so two generated candidates
        // with one ID are the same claim seen by several records. Only another
        // reviewed definition can introduce a competing definition.
        definitionCount: current.origin === "generated" && candidate.origin === "generated"
            ? current.definitionCount
            : current.definitionCount + candidate.definitionCount }));
};
var sourceState = function (references) {
    if (references.some(function (_a) {
        var state = _a.state;
        return state === "observed";
    }))
        return "observed";
    if (references.some(function (_a) {
        var state = _a.state;
        return state === "candidate";
    }))
        return "candidate";
    if (references.some(function (_a) {
        var state = _a.state;
        return state === "reviewed";
    }))
        return "reviewed";
    return "unknown";
};
var uniqueBy = function (values, key) {
    return __spreadArray([], new Map(values.map(function (value) { return [key(value), value]; })).values(), true).sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(key(left), key(right)); });
};
var obligationId = function (key) {
    return "obl_".concat(digest({ schema: "ReconstructionObligation", key: key }));
};
var digest = function (value) {
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("Reconstruction obligation key is not canonical JSON");
    return (0, node_crypto_1.createHash)("sha256").update(encoded).digest("hex");
};
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : "unknown validation failure";
};
