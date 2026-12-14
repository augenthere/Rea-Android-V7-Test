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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerCompareManagedMembers = void 0;
var admittedToolOperation_js_1 = require("../admittedToolOperation.js");
var sessionEvidence_js_1 = require("../sessionEvidence.js");
var ManagedMemberComparisonService_js_1 = require("../../application/managed/ManagedMemberComparisonService.js");
var managedMemberComparison_js_1 = require("../../domain/managed/managedMemberComparison.js");
var toolLogging_js_1 = require("../toolLogging.js");
var toolRegistrationOptions_js_1 = require("../toolRegistrationOptions.js");
var contract_js_1 = require("./contract.js");
var evidence_js_1 = require("./evidence.js");
var compareContract = (0, contract_js_1.managedWorkflowContract)("compare_managed_members");
/** Register the managed member comparison workflow tool. */
var registerCompareManagedMembers = function (server, options) {
    server.registerTool(compareContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(compareContract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, options.withAdmittedAnalysis, compareContract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var leftResolved, rightResolved, left, right, parsed, result, recorded, comparison, unknown, output;
                    var _a, _b;
                    return __generator(this, function (_c) {
                        switch (_c.label) {
                            case 0:
                                leftResolved = (0, evidence_js_1.resolveManagedEvidence)(input.left);
                                rightResolved = (0, evidence_js_1.resolveManagedEvidence)(input.right);
                                if (!leftResolved.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(leftResolved, compareContract)];
                                if (!rightResolved.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(rightResolved, compareContract)];
                                left = leftResolved.value[0];
                                right = rightResolved.value[0];
                                if (left === undefined || right === undefined)
                                    throw new TypeError("Managed comparison Evidence resolution failed");
                                parsed = { left: left, right: right };
                                return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(options.logger, compareContract.name, function () {
                                        return Promise.resolve((0, ManagedMemberComparisonService_js_1.compareManagedMembersEvidenceValidated)(parsed));
                                    })];
                            case 1:
                                result = _c.sent();
                                if (!result.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(result, compareContract)];
                                recorded = (0, sessionEvidence_js_1.recordSessionEvidenceSources)(options.recordEvidence, [parsed.left, parsed.right]);
                                if (!recorded.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(recorded, compareContract)];
                                comparison = managedMemberComparison_js_1.managedMemberComparisonResultSchema.parse(result.value.normalized_result);
                                unknown = comparison.summary.unknown > 0;
                                output = unknown
                                    ? (_a = options.recordEvidenceWithUnknown) === null || _a === void 0 ? void 0 : _a.call(options, result.value, {
                                        question: "Which managed members remain unmatched or ambiguous across these versions?",
                                        severity: "medium",
                                        domain: "managed-member-comparison",
                                        supporting_evidence_ids: [result.value.evidence_id],
                                        contradicting_evidence_ids: [],
                                        required_authority: "shipped-artifact",
                                        required_confidence: "observed",
                                        required_environment: null,
                                        recommended_probes: [
                                            {
                                                operation: "inspect_managed_members",
                                                rationale: "Review the inspection Evidence coverage and limit diagnostics; this operation has no page override, so unresolved members must remain unknown.",
                                            },
                                        ],
                                        relationships: [],
                                    })
                                    : (_b = options.recordEvidence) === null || _b === void 0 ? void 0 : _b.call(options, result.value);
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(result.value, compareContract, output)];
                        }
                    });
                }); })];
        });
    }); });
};
exports.registerCompareManagedMembers = registerCompareManagedMembers;
