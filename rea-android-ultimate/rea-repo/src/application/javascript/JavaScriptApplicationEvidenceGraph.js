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
exports.parseNativeApplicationEvidence = exports.parseApplicationGraphEvidence = exports.rememberOwnedApplicationGraphEvidence = exports.applicationGraphEvidenceInputError = void 0;
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var evidence_js_1 = require("../../domain/evidence.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var result_js_1 = require("../../domain/result.js");
var zod_1 = require("zod");
var javascriptApplicationAnalysis_js_1 = require("../../domain/javascript/javascriptApplicationAnalysis.js");
var javascriptRuntimeReconciliationSchemas_js_1 = require("../../domain/javascript/javascriptRuntimeReconciliationSchemas.js");
var managedApplicationGraph_js_1 = require("../../domain/managed/managedApplicationGraph.js");
/** Convert typed parser issues into this workflow's caller-facing input error. */
var applicationGraphEvidenceInputError = function (operation, failure) {
    return new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, failure.issues);
};
exports.applicationGraphEvidenceInputError = applicationGraphEvidenceInputError;
var InvalidApplicationGraphEvidence = /** @class */ (function (_super) {
    __extends(InvalidApplicationGraphEvidence, _super);
    function InvalidApplicationGraphEvidence(issues) {
        var _this = _super.call(this, "Application graph Evidence failed input validation") || this;
        _this.issues = issues;
        return _this;
    }
    return InvalidApplicationGraphEvidence;
}(Error));
var ownedApplicationSources = new WeakMap();
/** Retain the producer-validated meaning of its exact immutable result snapshot. */
var rememberOwnedApplicationGraphEvidence = function (evidence, result) {
    if (!(0, evidence_js_1.isImmutableEvidence)(evidence) ||
        evidence.normalized_result !== result ||
        evidence.operation !== "analyze_javascript_application" ||
        !providerMatches(evidence, InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_PROVIDER))
        throw new TypeError("Owned application Evidence must bind its exact validated immutable result");
    ownedApplicationSources.set(evidence, Object.freeze(staticApplicationSourceForResult(evidence, result, [])));
    return evidence;
};
exports.rememberOwnedApplicationGraphEvidence = rememberOwnedApplicationGraphEvidence;
/** Parse and authenticate one REA-produced JavaScript Application Graph Evidence. */
var parseApplicationGraphEvidence = function (input, path) {
    if (path === void 0) { path = []; }
    return captureInputValidation(function () {
        var evidence = parseEvidenceInput(input, path);
        var owned = ownedApplicationSources.get(evidence);
        if (owned !== undefined)
            return owned;
        if (evidence.operation === "analyze_javascript_application") {
            requirePredicate(evidence, "rea.javascript-application-analysis", path);
            requireProvider(evidence, InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_PROVIDER, path);
            return staticApplicationSource(evidence, path);
        }
        if (evidence.operation === "reconcile_javascript_runtime") {
            requirePredicate(evidence, "rea.javascript-runtime-reconciliation", path);
            requireProvider(evidence, InvestigationProviders_js_1.JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER, path);
            return staticRuntimeSource(evidence, path);
        }
        if (evidence.operation === "project_managed_application_graph") {
            requirePredicate(evidence, "rea.managed-application-graph", path);
            requireProvider(evidence, InvestigationProviders_js_1.MANAGED_WORKFLOW_PROVIDER, path);
            return managedApplicationSource(evidence, path);
        }
        throw invalidEvidence(path, "operation", "Expected authenticated JavaScript analysis, runtime reconciliation, or managed application graph Evidence.");
    });
};
exports.parseApplicationGraphEvidence = parseApplicationGraphEvidence;
var staticApplicationSource = function (evidence, path) {
    var result = parseCallerValue(function (input) { return javascriptApplicationAnalysis_js_1.javascriptApplicationAnalysisResultSchema.parse(input); }, evidence.normalized_result, __spreadArray(__spreadArray([], path, true), ["normalized_result"], false));
    return staticApplicationSourceForResult(evidence, result, path);
};
var staticApplicationSourceForResult = function (evidence, result, path) {
    if (evidence.authority !== "shipped-artifact" ||
        evidence.confidence !== "derived")
        throw invalidEvidence(path, "authority", "JavaScript application Evidence must use shipped-artifact authority and derived confidence.");
    if (evidence.predicate_type !== "rea.javascript-application-analysis")
        throw invalidEvidence(path, "predicate_type", "JavaScript application Evidence predicate does not match its result shape.");
    parseCallerValue(function (input) { return javascriptApplicationAnalysis_js_1.analyzeJavaScriptApplicationInputSchema.parse(input); }, __assign({ input_path: result.input_path }, evidence.parameters), __spreadArray(__spreadArray([], path, true), ["parameters"], false));
    assertApplicationSubject(evidence, result, path);
    return {
        evidence: evidence,
        graph: result.graph,
        kind: "static-application",
        rootArtifactSha256: result.root_artifact_sha256,
        semanticGraph: result.semantic_graph,
    };
};
var staticRuntimeSource = function (evidence, path) {
    if (evidence.authority !== "analyst-inference" ||
        evidence.confidence !== "inferred")
        throw invalidEvidence(path, "authority", "Runtime reconciliation Evidence must use analyst-inference authority and inferred confidence.");
    var result = parseCallerValue(function (input) { return javascriptRuntimeReconciliationSchemas_js_1.javascriptRuntimeReconciliationResultSchema.parse(input); }, evidence.normalized_result, __spreadArray(__spreadArray([], path, true), ["normalized_result"], false));
    var unmatchedLink = result.evidence_links.find(function (evidenceId) { return !evidence.evidence_links.includes(evidenceId); });
    if (unmatchedLink !== undefined)
        throw invalidEvidence(__spreadArray(__spreadArray([], path, true), ["normalized_result"], false), "evidence_links", "Runtime reconciliation result references Evidence ".concat(unmatchedLink, " outside its envelope."));
    var applicationLayer = result.static_layers.find(function (_a) {
        var role = _a.role;
        return role === "application";
    });
    if (applicationLayer === undefined)
        throw invalidEvidence(__spreadArray(__spreadArray([], path, true), ["normalized_result"], false), "static_layers", "Runtime reconciliation Evidence must include its application layer.");
    return {
        evidence: evidence,
        graph: result.graph,
        kind: "static-runtime-reconciliation",
        rootArtifactSha256: applicationLayer.root_artifact_sha256,
        semanticGraph: null,
    };
};
var managedApplicationSource = function (evidence, path) {
    if (evidence.authority !== "analyst-inference" ||
        evidence.confidence !== "inferred")
        throw invalidEvidence(path, "authority", "Managed application graph Evidence must use analyst-inference authority and inferred confidence.");
    var result = parseCallerValue(function (input) { return managedApplicationGraph_js_1.managedApplicationGraphResultSchema.parse(input); }, evidence.normalized_result, __spreadArray(__spreadArray([], path, true), ["normalized_result"], false));
    var unmatchedLink = result.evidence_links.find(function (evidenceId) { return !evidence.evidence_links.includes(evidenceId); });
    if (unmatchedLink !== undefined)
        throw invalidEvidence(__spreadArray(__spreadArray([], path, true), ["normalized_result"], false), "evidence_links", "Managed application graph result references Evidence ".concat(unmatchedLink, " outside its envelope."));
    return {
        evidence: evidence,
        graph: result.graph,
        kind: "managed-application",
        rootArtifactSha256: result.root_artifact_sha256,
        semanticGraph: null,
    };
};
var assertApplicationSubject = function (evidence, result, path) {
    if (evidence.subject === null ||
        evidence.subject.digest.sha256 !== result.root_artifact_sha256 ||
        evidence.subject.format !== result.format ||
        evidence.subject.local_path !== result.input_path)
        throw invalidEvidence(path, "subject", "JavaScript application Evidence subject must match the analyzed artifact identity and input path.");
};
var providerMatches = function (evidence, provider) {
    return evidence.provider.id === provider.id &&
        evidence.provider.name === provider.name &&
        evidence.provider.version === provider.version;
};
var requirePredicate = function (evidence, expected, path) {
    if (evidence.predicate_type !== expected)
        throw invalidEvidence(path, "predicate_type", "Expected predicate ".concat(expected, " for operation ").concat(evidence.operation, "."));
};
var requireProvider = function (evidence, expected, path) {
    if (!providerMatches(evidence, expected))
        throw invalidEvidence(path, "provider", "Expected provider ".concat(expected.id, " v").concat(expected.version, " for operation ").concat(evidence.operation, "."));
};
/** Parse unique, artifact-bound Evidence that may extend a native handoff. */
var parseNativeApplicationEvidence = function (inputs, path) {
    if (path === void 0) { path = []; }
    return captureInputValidation(function () {
        var parsed = inputs.map(function (input, index) {
            return parseEvidenceInput(input, __spreadArray(__spreadArray([], path, true), [index], false));
        });
        var withoutSubject = parsed.findIndex(function (_a) {
            var subject = _a.subject;
            return subject === null;
        });
        if (withoutSubject !== -1)
            throw invalidEvidence(__spreadArray(__spreadArray([], path, true), [withoutSubject], false), "subject", "Native handoff Evidence requires an artifact subject.");
        var ids = parsed.map(function (_a) {
            var id = _a.evidence_id;
            return id;
        });
        if (new Set(ids).size !== ids.length)
            throw invalidEvidence(path, "evidence_id", "Native handoff Evidence must be unique.");
        return parsed;
    });
};
exports.parseNativeApplicationEvidence = parseNativeApplicationEvidence;
var captureInputValidation = function (operation) {
    try {
        return (0, result_js_1.ok)(operation());
    }
    catch (cause) {
        if (cause instanceof InvalidApplicationGraphEvidence)
            return (0, result_js_1.err)({ issues: cause.issues });
        throw cause;
    }
};
var parseEvidenceInput = function (input, path) {
    try {
        return (0, evidence_js_1.parseEvidence)(input);
    }
    catch (cause) {
        if (cause instanceof zod_1.z.ZodError)
            throw zodInputFailure(cause, input, path);
        throw cause;
    }
};
var parseCallerValue = function (parse, input, path) {
    try {
        return parse(input);
    }
    catch (cause) {
        if (cause instanceof zod_1.z.ZodError)
            throw zodInputFailure(cause, input, path);
        throw cause;
    }
};
var zodInputFailure = function (cause, input, path) {
    return new InvalidApplicationGraphEvidence((0, inputIssueProjection_js_1.projectInputIssues)(cause.issues, input).map(function (issue) { return (__assign(__assign({}, issue), { path: __spreadArray(__spreadArray([], path, true), issue.path, true) })); }));
};
var invalidEvidence = function (path, field, message) {
    return new InvalidApplicationGraphEvidence([
        { path: __spreadArray(__spreadArray([], path, true), [field], false), reason: "invalid_value", message: message },
    ]);
};
