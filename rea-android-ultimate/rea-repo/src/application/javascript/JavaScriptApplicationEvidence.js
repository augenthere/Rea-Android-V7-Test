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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createOwnedJavaScriptApplicationEvidenceCooperatively = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var immutableJson_js_1 = require("../../domain/immutableJson.js");
var JavaScriptApplicationEvidenceGraph_js_1 = require("./JavaScriptApplicationEvidenceGraph.js");
var JavaScriptAnalysisControl_js_1 = require("./JavaScriptAnalysisControl.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
/** Create owned analysis Evidence while allowing request cancellation during sealing and hashing. */
var createOwnedJavaScriptApplicationEvidenceCooperatively = function (input, result, signal, progress) { return __awaiter(void 0, void 0, void 0, function () {
    var snapshot, evidence;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, reportEvidencePhase(progress, "seal_javascript_application_result", "Sealing the complete application analysis result")];
            case 1:
                _a.sent();
                return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)((0, immutableJson_js_1.freezeOwnedJsonSnapshotSteps)(result), signal)];
            case 2:
                snapshot = _a.sent();
                return [4 /*yield*/, reportEvidencePhase(progress, "validate_javascript_application_evidence", "Validating the immutable application Evidence JSON")];
            case 3:
                _a.sent();
                // The Evidence envelope consumes the completed immutable validation cache.
                return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)((0, jsonValue_js_1.jsonValueValidationSteps)(snapshot), signal)];
            case 4:
                // The Evidence envelope consumes the completed immutable validation cache.
                _a.sent();
                return [4 /*yield*/, reportEvidencePhase(progress, "hash_javascript_application_evidence", "Hashing the complete application analysis Evidence")];
            case 5:
                _a.sent();
                return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)((0, evidence_js_1.createImmutableEvidenceSteps)(applicationSubject(snapshot), InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_PROVIDER, applicationObservation(input, snapshot)), signal)];
            case 6:
                evidence = _a.sent();
                return [2 /*return*/, (0, JavaScriptApplicationEvidenceGraph_js_1.rememberOwnedApplicationGraphEvidence)(evidence, snapshot)];
        }
    });
}); };
exports.createOwnedJavaScriptApplicationEvidenceCooperatively = createOwnedJavaScriptApplicationEvidenceCooperatively;
var reportEvidencePhase = function (progress, phase, message) {
    var _a;
    return (_a = progress === null || progress === void 0 ? void 0 : progress.report({ phase: phase, completed: 0, total: 1, message: message })) !== null && _a !== void 0 ? _a : Promise.resolve();
};
var applicationSubject = function (result) { return ({
    path: result.input_path,
    sha256: result.root_artifact_sha256,
    format: result.format,
}); };
var applicationObservation = function (input, result) { return ({
    predicateType: "rea.javascript-application-analysis",
    operation: "analyze_javascript_application",
    parameters: parameters(input),
    result: result,
    rawResult: null,
    confidence: "derived",
    authority: "shipped-artifact",
    environment: null,
    limitations: result.limitations,
    locations: [{ kind: "artifact-path", path: "artifact-root" }],
}); };
var parameters = function (input) { return (__assign(__assign(__assign(__assign(__assign({ format: input.format, integrity_policy: input.integrity_policy }, (input.max_semantic_nodes === undefined
    ? {}
    : { max_semantic_nodes: input.max_semantic_nodes })), (input.max_semantic_nodes_per_file === undefined
    ? {}
    : { max_semantic_nodes_per_file: input.max_semantic_nodes_per_file })), (input.source_paths === undefined
    ? {}
    : { source_paths: input.source_paths })), (input.max_heap_mb === undefined
    ? {}
    : { max_heap_mb: input.max_heap_mb })), (input.analysis_timeout_ms === undefined
    ? {}
    : { analysis_timeout_ms: input.analysis_timeout_ms }))); };
