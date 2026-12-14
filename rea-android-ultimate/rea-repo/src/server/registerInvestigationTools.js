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
exports.registerInvestigationTools = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var callPath_js_1 = require("../domain/callPath.js");
var changedBehavior_js_1 = require("../domain/changedBehavior.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var staticRuntimeCorrelation_js_1 = require("../domain/staticRuntimeCorrelation.js");
var helpers_js_1 = require("./registerInvestigationTools/helpers.js");
var runDerivedOperation_js_1 = require("./runDerivedOperation.js");
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var analysisAdmission_js_1 = require("./analysisAdmission.js");
var admittedToolOperation_js_1 = require("./admittedToolOperation.js");
var reconstructionVerification_js_1 = require("../domain/reconstructionVerification.js");
/** Register Evidence-composed differential investigation workflows. */
var registerInvestigationTools = function (server, session) {
    var admission = (0, analysisAdmission_js_1.withAdmittedAnalysis)({ kind: "session", session: session });
    registerChangedBehavior(server, session, admission, (0, toolContracts_js_1.toolContract)("find_changed_behavior"));
    registerCallPath(server, session, admission, (0, toolContracts_js_1.toolContract)("build_call_path"));
    registerStaticRuntime(server, session, admission, (0, toolContracts_js_1.toolContract)("correlate_static_and_runtime"));
    registerReconstruction(server, session, admission, (0, toolContracts_js_1.toolContract)("verify_reconstruction"));
};
exports.registerInvestigationTools = registerInvestigationTools;
var registerChangedBehavior = function (server, session, admission, contract) {
    var registration = (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract);
    server.registerTool(contract.name, __assign(__assign({}, registration), { inputSchema: (0, toolRegistrationOptions_js_1.applicationValidatedInputSchema)(registration.inputSchema) }), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, admission, contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var computed, _a, result, comparisonEvidenceIds, closure, links, evidence, recorded;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0: return [4 /*yield*/, (0, runDerivedOperation_js_1.runDerivedOperation)(context, contract.name, function () { return (0, changedBehavior_js_1.findChangedBehavior)(input); })];
                            case 1:
                                computed = _b.sent();
                                if (!computed.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(computed, contract)];
                                _a = computed.value, result = _a.result, comparisonEvidenceIds = _a.comparisonEvidenceIds;
                                closure = (0, helpers_js_1.evidenceClosure)(session, result.evidence_links);
                                if (!closure.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(closure, contract)];
                                links = closure.value;
                                evidence = (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.CHANGED_BEHAVIOR_PROVIDER, {
                                    predicateType: "rea.changed-behavior",
                                    operation: contract.name,
                                    parameters: {
                                        comparison_evidence_ids: __spreadArray([], comparisonEvidenceIds, true),
                                    },
                                    result: jsonValue_js_1.jsonValueSchema.parse(result),
                                    confidence: "derived",
                                    authority: "analyst-inference",
                                    limitations: result.limitations,
                                    evidenceLinks: links,
                                });
                                recorded = (0, helpers_js_1.recordWorkflowEvidence)(session, evidence, (0, helpers_js_1.isIncomplete)(result.behavior_status), {
                                    question: "Did both versions behave the same under a complete controlled replay?",
                                    domain: "changed-behavior",
                                    requiredAuthority: "controlled-replay",
                                    requiredConfidence: "observed",
                                    probes: [
                                        {
                                            operation: "capture_process_scenario",
                                            rationale: "Capture both versions under the same bounded scenario and environment.",
                                        },
                                    ],
                                });
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(evidence, contract, recorded)];
                        }
                    });
                }); })];
        });
    }); });
};
var registerCallPath = function (server, session, admission, contract) {
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, admission, contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var closure, links, computed, result, evidence, recorded;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                closure = (0, helpers_js_1.evidenceClosure)(session, (0, helpers_js_1.functionEvidenceIds)(input.functions));
                                if (!closure.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(closure, contract)];
                                links = closure.value;
                                return [4 /*yield*/, (0, runDerivedOperation_js_1.runDerivedOperation)(context, contract.name, function () { return (0, callPath_js_1.buildCallPath)(input); })];
                            case 1:
                                computed = _a.sent();
                                if (!computed.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(computed, contract)];
                                result = computed.value;
                                evidence = (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.CALL_PATH_PROVIDER, {
                                    predicateType: "rea.call-path",
                                    operation: contract.name,
                                    parameters: {
                                        start: input.start.address,
                                        goal: input.goal.address,
                                    },
                                    result: jsonValue_js_1.jsonValueSchema.parse(result),
                                    confidence: "derived",
                                    authority: "analyst-inference",
                                    limitations: result.limitations,
                                    evidenceLinks: links,
                                });
                                recorded = (0, helpers_js_1.recordWorkflowEvidence)(session, evidence, result.status === "unknown", {
                                    question: "Can the requested call path be established from complete analysis?",
                                    domain: "call-path",
                                    requiredAuthority: "shipped-artifact",
                                    requiredConfidence: "derived",
                                    probes: [
                                        {
                                            operation: "analyze_function",
                                            rationale: "Collect complete callee dossiers for the reported frontier addresses.",
                                        },
                                    ],
                                });
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(evidence, contract, recorded)];
                        }
                    });
                }); })];
        });
    }); });
};
var registerStaticRuntime = function (server, session, admission, contract) {
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, admission, contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var closure, links, computed, result, evidence;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                closure = (0, helpers_js_1.evidenceClosure)(session, (0, helpers_js_1.comparisonClosure)(__spreadArray(__spreadArray([], input.static_comparisons, true), input.runtime_comparisons, true)));
                                if (!closure.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(closure, contract)];
                                links = closure.value;
                                return [4 /*yield*/, (0, runDerivedOperation_js_1.runDerivedOperation)(context, contract.name, function () { return (0, staticRuntimeCorrelation_js_1.correlateStaticAndRuntime)(input); })];
                            case 1:
                                computed = _a.sent();
                                if (!computed.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(computed, contract)];
                                result = computed.value;
                                evidence = (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.STATIC_RUNTIME_PROVIDER, {
                                    predicateType: "rea.static-runtime-correlation",
                                    operation: contract.name,
                                    parameters: {
                                        mapping_count: input.mappings.length,
                                    },
                                    result: jsonValue_js_1.jsonValueSchema.parse(result),
                                    confidence: "inferred",
                                    authority: "analyst-inference",
                                    limitations: result.limitations,
                                    evidenceLinks: links,
                                });
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(evidence, contract, (0, helpers_js_1.recordWorkflowEvidence)(session, evidence, result.status === "unknown" || result.status === "truncated", {
                                        question: "Does runtime behavior match the available static analysis?",
                                        domain: "static-runtime-correlation",
                                        requiredAuthority: null,
                                        requiredConfidence: "derived",
                                        probes: [
                                            {
                                                operation: "capture_process_scenario",
                                                rationale: "Repeat runtime observations and complete the mapped static comparison Evidence.",
                                            },
                                        ],
                                    }))];
                        }
                    });
                }); })];
        });
    }); });
};
var registerReconstruction = function (server, session, admission, contract) {
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, admission, contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var owned, computed, result, closure, links, evidence;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                owned = session.exportEvidenceBundle();
                                return [4 /*yield*/, (0, runDerivedOperation_js_1.runDerivedOperation)(context, contract.name, function () { return (0, reconstructionVerification_js_1.verifyReconstruction)(input.specification, owned); })];
                            case 1:
                                computed = _a.sent();
                                if (!computed.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(computed, contract)];
                                result = computed.value;
                                closure = (0, helpers_js_1.evidenceClosure)(session, result.evidence_links);
                                if (!closure.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(closure, contract)];
                                links = closure.value;
                                evidence = (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.RECONSTRUCTION_PROVIDER, {
                                    predicateType: "rea.reconstruction-verification",
                                    operation: contract.name,
                                    parameters: {
                                        specification_sha256: result.specification_sha256,
                                        claim_ids: input.specification.claims.map(function (_a) {
                                            var id = _a.claim_id;
                                            return id;
                                        }),
                                    },
                                    result: jsonValue_js_1.jsonValueSchema.parse(result),
                                    confidence: "derived",
                                    authority: "analyst-inference",
                                    limitations: result.limitations,
                                    evidenceLinks: links,
                                });
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(evidence, contract, (0, helpers_js_1.recordWorkflowEvidence)(session, evidence, result.status === "unknown", {
                                        question: "Does the reconstruction satisfy every declared claim?",
                                        domain: "reconstruction-verification",
                                        requiredAuthority: null,
                                        requiredConfidence: "derived",
                                        probes: result.recommended_probes.map(function (_a) {
                                            var operation = _a.operation, rationale = _a.rationale;
                                            return ({ operation: operation, rationale: rationale });
                                        }),
                                    }))];
                        }
                    });
                }); })];
        });
    }); });
};
