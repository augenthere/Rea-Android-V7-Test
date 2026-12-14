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
exports.registerVerifyManagedNativeBoundaries = void 0;
var admittedToolOperation_js_1 = require("../admittedToolOperation.js");
var sessionEvidence_js_1 = require("../sessionEvidence.js");
var ManagedNativeVerificationService_js_1 = require("../../application/managed/ManagedNativeVerificationService.js");
var managedNativeVerificationSchemas_js_1 = require("../../domain/managed/managedNativeVerificationSchemas.js");
var toolLogging_js_1 = require("../toolLogging.js");
var toolRegistrationOptions_js_1 = require("../toolRegistrationOptions.js");
var contract_js_1 = require("./contract.js");
var evidence_js_1 = require("./evidence.js");
var nativeVerificationContract = (0, contract_js_1.managedWorkflowContract)("verify_managed_native_boundaries");
/** Register the managed/native boundary verification workflow tool. */
var registerVerifyManagedNativeBoundaries = function (server, options) {
    server.registerTool(nativeVerificationContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(nativeVerificationContract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, options.withAdmittedAnalysis, nativeVerificationContract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var managedBoundaries, nativeObservations, managedBoundary, parsed, result, recordedSources, verification, unknown, output;
                    var _a, _b;
                    return __generator(this, function (_c) {
                        switch (_c.label) {
                            case 0:
                                managedBoundaries = (0, evidence_js_1.resolveManagedBoundaryEvidence)(input.managed_boundaries);
                                if (!managedBoundaries.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(managedBoundaries, nativeVerificationContract)];
                                nativeObservations = (0, evidence_js_1.resolveNativeEvidence)(input.native_observations);
                                if (!nativeObservations.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(nativeObservations, nativeVerificationContract)];
                                managedBoundary = managedBoundaries.value[0];
                                if (managedBoundary === undefined)
                                    throw new TypeError("Managed boundary Evidence resolution failed");
                                parsed = __assign(__assign({}, input), { managed_boundaries: managedBoundary, native_observations: nativeObservations.value });
                                return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(options.logger, nativeVerificationContract.name, function () {
                                        return Promise.resolve((0, ManagedNativeVerificationService_js_1.verifyManagedNativeBoundariesEvidence)(parsed));
                                    })];
                            case 1:
                                result = _c.sent();
                                if (!result.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(result, nativeVerificationContract)];
                                recordedSources = (0, sessionEvidence_js_1.recordSessionEvidenceSources)(options.recordEvidence, __spreadArray([parsed.managed_boundaries], parsed.native_observations, true));
                                if (!recordedSources.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(recordedSources, nativeVerificationContract)];
                                verification = managedNativeVerificationSchemas_js_1.managedNativeVerificationResultSchema.parse(result.value.normalized_result);
                                unknown = verification.summary.unresolved > 0 ||
                                    verification.summary.contradicted > 0 ||
                                    verification.summary.native_body_unresolved > 0;
                                output = unknown
                                    ? (_a = options.recordEvidenceWithUnknown) === null || _a === void 0 ? void 0 : _a.call(options, result.value, {
                                        question: "Which managed/native boundaries remain unresolved or contradicted by the supplied native Evidence?",
                                        severity: "medium",
                                        domain: "managed-native-verification",
                                        supporting_evidence_ids: [result.value.evidence_id],
                                        contradicting_evidence_ids: [],
                                        required_authority: "shipped-artifact",
                                        required_confidence: "observed",
                                        required_environment: null,
                                        recommended_probes: [
                                            {
                                                operation: "inspect_managed_native_boundaries",
                                                rationale: "Review the inspection Evidence coverage and limit diagnostics; this operation has no page override, so unresolved declarations must remain unknown.",
                                            },
                                            {
                                                operation: "analyze_function",
                                                rationale: "Analyze the provider-resolved native function candidate for the declared export.",
                                            },
                                        ],
                                        relationships: [],
                                    })
                                    : (_b = options.recordEvidence) === null || _b === void 0 ? void 0 : _b.call(options, result.value);
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(result.value, nativeVerificationContract, output)];
                        }
                    });
                }); })];
        });
    }); });
};
exports.registerVerifyManagedNativeBoundaries = registerVerifyManagedNativeBoundaries;
