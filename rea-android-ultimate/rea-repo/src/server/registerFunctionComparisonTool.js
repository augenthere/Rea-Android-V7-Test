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
exports.registerFunctionComparisonTool = void 0;
var evidence_js_1 = require("../domain/evidence.js");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var result_js_1 = require("../domain/result.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var recordDerivedEvidence_js_1 = require("./recordDerivedEvidence.js");
var sessionEvidence_js_1 = require("./sessionEvidence.js");
var runDerivedOperation_js_1 = require("./runDerivedOperation.js");
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var analysisAdmission_js_1 = require("./analysisAdmission.js");
var admittedToolOperation_js_1 = require("./admittedToolOperation.js");
var functionComparison_js_1 = require("../domain/functionComparison.js");
var canonicalOrdering_js_1 = require("../domain/canonicalOrdering.js");
/** Register explicit Evidence-backed function comparison. */
var registerFunctionComparisonTool = function (server, session, contract) {
    var admission = (0, analysisAdmission_js_1.withAdmittedAnalysis)({ kind: "session", session: session });
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, admission, contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var leftEvidence, rightEvidence, leftIds, rightIds, computed, comparison, recordedSources, evidence, recorded;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                try {
                                    leftEvidence = (0, evidence_js_1.parseEvidence)(input.left);
                                    rightEvidence = (0, evidence_js_1.parseEvidence)(input.right);
                                }
                                catch (cause) {
                                    return [2 /*return*/, server.delivery.toCallToolResult((0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError(cause instanceof Error ? cause.message : "Invalid Evidence")), contract)];
                                }
                                if (leftEvidence.operation !== "analyze_function" ||
                                    rightEvidence.operation !== "analyze_function" ||
                                    leftEvidence.predicate_type !== "rea.analysis" ||
                                    rightEvidence.predicate_type !== "rea.analysis")
                                    return [2 /*return*/, server.delivery.toCallToolResult((0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Expected analyze_function Evidence")), contract)];
                                leftIds = [leftEvidence.evidence_id];
                                rightIds = [rightEvidence.evidence_id];
                                return [4 /*yield*/, (0, runDerivedOperation_js_1.runDerivedOperation)(context, contract.name, function () { return (0, functionComparison_js_1.compareFunctions)(leftEvidence, rightEvidence); })];
                            case 1:
                                computed = _a.sent();
                                if (!computed.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(computed, contract)];
                                comparison = computed.value;
                                recordedSources = (0, sessionEvidence_js_1.recordSessionEvidenceSources)(function (evidence) { return session.recordEvidence(evidence); }, [leftEvidence, rightEvidence]);
                                if (!recordedSources.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(recordedSources, contract)];
                                evidence = (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.FUNCTION_COMPARISON_PROVIDER, {
                                    predicateType: "rea.function-comparison",
                                    operation: contract.name,
                                    parameters: {
                                        left_evidence_id: leftEvidence.evidence_id,
                                        right_evidence_id: rightEvidence.evidence_id,
                                    },
                                    result: jsonValue_js_1.jsonValueSchema.parse(comparison),
                                    confidence: "derived",
                                    authority: "analyst-inference",
                                    limitations: comparison.limitations,
                                    evidenceLinks: __spreadArray(__spreadArray([], leftIds, true), rightIds, true),
                                });
                                recorded = (0, recordDerivedEvidence_js_1.recordDerivedEvidence)(session, evidence, comparisonUnknownInput(comparison, leftIds, rightIds, evidence.evidence_id));
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(evidence, contract, recorded)];
                        }
                    });
                }); })];
        });
    }); });
};
exports.registerFunctionComparisonTool = registerFunctionComparisonTool;
var comparisonUnknownInput = function (comparison, leftIds, rightIds, comparisonEvidenceId) {
    return functionUnknownInput({
        status: comparison.status,
        dimensions: comparison.dimensions
            .filter(function (_a) {
            var status = _a.status;
            return comparison.status === "unknown"
                ? status === "unknown"
                : status === "changed";
        })
            .map(function (_a) {
            var dimension = _a.dimension;
            return dimension;
        }),
        leftIds: leftIds,
        rightIds: rightIds,
        comparisonEvidenceId: comparisonEvidenceId,
    });
};
var functionUnknownInput = function (_a) {
    var status = _a.status, dimensions = _a.dimensions, leftIds = _a.leftIds, rightIds = _a.rightIds, comparisonEvidenceId = _a.comparisonEvidenceId;
    if (status === "unchanged")
        return undefined;
    var supportingIds = __spreadArray([], new Set(__spreadArray(__spreadArray(__spreadArray([], leftIds, true), rightIds, true), [comparisonEvidenceId], false)), true);
    var contradictingIds = rightIds.filter(function (id) { return !leftIds.includes(id); });
    var contradictory = status === "changed";
    return {
        question: "Function comparison is ".concat(status, " (comparison ").concat(comparisonEvidenceId, ")"),
        severity: status === "changed" ? "medium" : "high",
        domain: "function-comparison",
        comparison_conclusion_scope: {
            comparison_evidence_id: comparisonEvidenceId,
            dimensions: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], (status === "unknown" || dimensions.length === 0
                ? ["overall"]
                : []), true), dimensions, true)),
        },
        supporting_evidence_ids: contradictory
            ? __spreadArray(__spreadArray([], leftIds, true), [comparisonEvidenceId], false) : supportingIds,
        contradicting_evidence_ids: contradictory ? contradictingIds : [],
        required_authority: "shipped-artifact",
        required_confidence: "observed",
        required_environment: null,
        recommended_probes: [
            {
                operation: "analyze_function",
                rationale: "Capture complete dossiers for both functions under the same target context.",
            },
        ],
        relationships: [],
    };
};
