"use strict";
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
exports.registerArtifactComparisonTool = void 0;
var artifactComparison_js_1 = require("../domain/artifactComparison.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var ArtifactComparisonEvidence_js_1 = require("../application/artifacts/ArtifactComparisonEvidence.js");
var recordDerivedEvidence_js_1 = require("./recordDerivedEvidence.js");
var runDerivedOperation_js_1 = require("./runDerivedOperation.js");
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var analysisAdmission_js_1 = require("./analysisAdmission.js");
var admittedToolOperation_js_1 = require("./admittedToolOperation.js");
/** Register Evidence-backed deterministic artifact comparison. */
var registerArtifactComparisonTool = function (server, session, contract) {
    var admission = (0, analysisAdmission_js_1.withAdmittedAnalysis)({ kind: "session", session: session });
    var evidenceById = function (evidenceId) {
        var _a, _b;
        return (_b = (_a = session.evidenceForAnalysis) === null || _a === void 0 ? void 0 : _a.call(session, evidenceId)) !== null && _b !== void 0 ? _b : session.evidenceById(evidenceId);
    };
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, admission, contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var computed, _a, left, right, comparison, sources, _i, sources_1, source, recordedSource, leftEvidenceIds, rightEvidenceIds, evidence;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0: return [4 /*yield*/, (0, runDerivedOperation_js_1.runDerivedOperation)(context, contract.name, function () {
                                    var suppliedLeft = (0, evidence_js_1.parseEvidence)(input.left);
                                    var suppliedRight = (0, evidence_js_1.parseEvidence)(input.right);
                                    var resolvedLeft = (0, ArtifactComparisonEvidence_js_1.resolveArtifactComparisonEvidence)(suppliedLeft, evidenceById);
                                    if (!resolvedLeft.ok)
                                        throw resolvedLeft.error;
                                    var resolvedRight = (0, ArtifactComparisonEvidence_js_1.resolveArtifactComparisonEvidence)(suppliedRight, evidenceById);
                                    if (!resolvedRight.ok)
                                        throw resolvedRight.error;
                                    var left = resolvedLeft.value;
                                    var right = resolvedRight.value;
                                    return { left: left, right: right, comparison: (0, artifactComparison_js_1.compareArtifacts)(left, right) };
                                })];
                            case 1:
                                computed = _b.sent();
                                if (!computed.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(computed, contract)];
                                _a = computed.value, left = _a.left, right = _a.right, comparison = _a.comparison;
                                sources = [left, right];
                                for (_i = 0, sources_1 = sources; _i < sources_1.length; _i++) {
                                    source = sources_1[_i];
                                    recordedSource = session.recordEvidence(source);
                                    if (!recordedSource.ok)
                                        return [2 /*return*/, server.delivery.toCallToolResult(recordedSource, contract)];
                                }
                                leftEvidenceIds = [left.evidence_id];
                                rightEvidenceIds = [right.evidence_id];
                                evidence = (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.ARTIFACT_COMPARISON_PROVIDER, {
                                    predicateType: "rea.artifact-comparison",
                                    operation: contract.name,
                                    parameters: {
                                        left_evidence_ids: leftEvidenceIds,
                                        right_evidence_ids: rightEvidenceIds,
                                    },
                                    result: jsonValue_js_1.jsonValueSchema.parse(comparison),
                                    confidence: "derived",
                                    authority: "analyst-inference",
                                    limitations: comparison.limitations,
                                    evidenceLinks: __spreadArray(__spreadArray([], leftEvidenceIds, true), rightEvidenceIds, true),
                                });
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(evidence, contract, (0, recordDerivedEvidence_js_1.recordDerivedEvidence)(session, evidence, artifactUnknownInput(left, right, comparison.status, evidence.evidence_id)))];
                        }
                    });
                }); })];
        });
    }); });
};
exports.registerArtifactComparisonTool = registerArtifactComparisonTool;
var artifactUnknownInput = function (left, right, status, comparisonEvidenceId) {
    if (status === "unchanged")
        return undefined;
    var contradictory = (status === "changed" || status === "contradiction") &&
        left.evidence_id !== right.evidence_id;
    return {
        question: "Artifact comparison is ".concat(status, " (comparison ").concat(comparisonEvidenceId, ")"),
        severity: status === "unknown" || status === "truncated" ? "high" : "medium",
        domain: "artifact-comparison",
        supporting_evidence_ids: contradictory
            ? [left.evidence_id]
            : __spreadArray([], new Set([left.evidence_id, right.evidence_id]), true),
        contradicting_evidence_ids: contradictory ? [right.evidence_id] : [],
        required_authority: "shipped-artifact",
        required_confidence: "observed",
        required_environment: null,
        recommended_probes: [
            {
                operation: "inspect_artifact",
                rationale: "Inspect both artifacts and compare their complete graphs.",
            },
        ],
        relationships: [],
    };
};
