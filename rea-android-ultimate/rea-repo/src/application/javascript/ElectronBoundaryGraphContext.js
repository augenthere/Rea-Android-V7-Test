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
exports.electronRangeContains = exports.electronRangeKey = exports.addElectronInferenceEdge = exports.addElectronAstEdge = exports.electronObservationIdentity = exports.electronFindingSourceNode = void 0;
var javascriptStaticAnalysisHelpers_js_1 = require("../../domain/javascript/javascriptStaticAnalysisHelpers.js");
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
/** Resolve the file or recovered bundle module that owns one finding. */
var electronFindingSourceNode = function (context, file, moduleKey, runtime) {
    var _a;
    return moduleKey === null
        ? ((_a = context.assetNodes.get(file.path)) !== null && _a !== void 0 ? _a : context.fileNodes.get(file.path))
        : (0, JavaScriptArtifactGraphContext_js_1.sourceNodeFor)(context, file.path, moduleKey, runtime);
};
exports.electronFindingSourceNode = electronFindingSourceNode;
/** Observation-scoped identity shared safely across different artifact files. */
var electronObservationIdentity = function (context, scope, key) { return ({
    strategy: "observation-fingerprint",
    stability: "observation-only",
    observation_sha256: (0, javascriptStaticAnalysisHelpers_js_1.sha256Text)("".concat(context.snapshot.manifest.root_sha256, "\0").concat(scope, "\0").concat(key)),
    scope: scope,
}); };
exports.electronObservationIdentity = electronObservationIdentity;
/** Add a direct AST syntax relationship. */
var addElectronAstEdge = function (context, input) {
    context.accumulator.addEdge({
        source_node_id: input.source.node_id,
        target_node_id: input.target.node_id,
        relation: input.relation,
        properties: input.properties,
        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)(__assign({ sha256: input.file.sha256, path: input.file.path, range: input.range, operation: input.operation, coverage: input.coverage }, (input.limitations === undefined
            ? {}
            : { limitations: input.limitations }))),
    });
};
exports.addElectronAstEdge = addElectronAstEdge;
/** Add an Electron relationship that static syntax suggests but cannot prove. */
var addElectronInferenceEdge = function (context, input) {
    context.accumulator.addEdge({
        source_node_id: input.source.node_id,
        target_node_id: input.target.node_id,
        relation: input.relation,
        properties: input.properties,
        evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)(__assign(__assign({ sha256: input.file.sha256, path: input.file.path, range: input.range, operation: input.operation, coverage: input.coverage }, (input.confidence === undefined
            ? {}
            : { confidence: input.confidence })), (input.limitations === undefined
            ? {}
            : { limitations: input.limitations }))),
    });
};
exports.addElectronInferenceEdge = addElectronInferenceEdge;
/** Deterministic source-range key for artifact-local graph identities. */
var electronRangeKey = function (range) {
    return "".concat(String(range.start.line), ":").concat(String(range.start.column), "-").concat(String(range.end.line), ":").concat(String(range.end.column));
};
exports.electronRangeKey = electronRangeKey;
/** Test exact source-range containment without assuming runtime reachability. */
var electronRangeContains = function (outer, inner) {
    return comparePoint(outer.start, inner.start) <= 0 &&
        comparePoint(outer.end, inner.end) >= 0;
};
exports.electronRangeContains = electronRangeContains;
var comparePoint = function (left, right) {
    return left.line === right.line
        ? left.column - right.column
        : left.line - right.line;
};
