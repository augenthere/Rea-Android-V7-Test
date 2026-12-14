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
exports.recordWorkflowUnknowns = exports.workflowSnapshotRecord = exports.createWorkflowEvidence = exports.executeComposedWorkflow = void 0;
var InvestigationProviders_js_1 = require("./InvestigationProviders.js");
var result_js_1 = require("../domain/result.js");
var analysisProfile_js_1 = require("../domain/analysisProfile.js");
var evidence_js_1 = require("../domain/evidence.js");
var unknownRegistryError_js_1 = require("../domain/unknownRegistryError.js");
var SourceLimitations_js_1 = require("./SourceLimitations.js");
/** Retain the limits of exactly the observations used by one composed call. */
var executeComposedWorkflow = function (analysis, execute) { return __awaiter(void 0, void 0, void 0, function () {
    var limitations, result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                limitations = new Map();
                return [4 /*yield*/, execute({
                        execute: function (operation, parameters, options) { return __awaiter(void 0, void 0, void 0, function () {
                            var execution, _i, _a, limitation, fact;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0: return [4 /*yield*/, analysis.execute(operation, parameters, options)];
                                    case 1:
                                        execution = _b.sent();
                                        if (execution.ok)
                                            for (_i = 0, _a = execution.value.limitations; _i < _a.length; _i++) {
                                                limitation = _a[_i];
                                                fact = {
                                                    provider: execution.value.provider,
                                                    operation: operation,
                                                    limitation: limitation,
                                                };
                                                limitations.set((0, SourceLimitations_js_1.sourceLimitationKey)(fact), fact);
                                            }
                                        return [2 /*return*/, execution];
                                }
                            });
                        }); },
                    })];
            case 1:
                result = _a.sent();
                if (!result.ok)
                    return [2 /*return*/, result];
                return [2 /*return*/, (0, result_js_1.ok)({
                        result: result.value,
                        limitations: (0, SourceLimitations_js_1.renderSourceLimitations)(__spreadArray([], limitations.values(), true)),
                    })];
        }
    });
}); };
exports.executeComposedWorkflow = executeComposedWorkflow;
/** Build the shared Evidence record for a successful composed binary workflow. */
var createWorkflowEvidence = function (input) {
    return (0, evidence_js_1.createEvidence)(input.target, InvestigationProviders_js_1.REA_WORKFLOW_PROVIDER, __assign(__assign(__assign({ operation: input.operation, parameters: input.parameters, result: input.result }, (input.upstreamProfile === undefined
        ? {}
        : {
            analysisProfile: (0, InvestigationProviders_js_1.workflowAnalysisProfile)(input.upstreamProfile, input.operation),
        })), { confidence: "derived", limitations: __spreadArray([
            "Derived by an REA composed workflow."
        ], input.upstreamLimitations, true) }), (input.operation === "batch_decompile"
        ? { locations: batchProcedureLocations(input.result) }
        : {})));
};
exports.createWorkflowEvidence = createWorkflowEvidence;
var batchProcedureLocations = function (result) {
    if (result === null ||
        typeof result !== "object" ||
        Array.isArray(result) ||
        !Array.isArray(result.items))
        return [];
    var addresses = new Set();
    for (var _i = 0, _a = result.items; _i < _a.length; _i++) {
        var item = _a[_i];
        if (item === null || typeof item !== "object" || Array.isArray(item))
            continue;
        var procedure = item.procedure;
        if (procedure !== null &&
            typeof procedure === "object" &&
            !Array.isArray(procedure) &&
            procedure.status === "resolved" &&
            typeof procedure.address === "string")
            addresses.add(procedure.address);
    }
    return __spreadArray([], addresses, true).map(function (address) { return ({ kind: "address", address: address }); });
};
/** Convert workflow Evidence into its exact replay binding, when it has a profile. */
var workflowSnapshotRecord = function (evidence, operation) {
    if (evidence.analysis_profile === null)
        return undefined;
    return {
        operation: operation,
        parameters: evidence.parameters,
        execution: {
            result: evidence.normalized_result,
            rawResult: evidence.raw_result,
            provider: analysisProfile_js_1.committedProviderSchema.parse(evidence.provider),
            analysisProfile: analysisProfile_js_1.analysisProfileSchema.parse(evidence.analysis_profile),
            limitations: evidence.limitations,
            locations: evidence.locations,
            subject: evidence.subject === null
                ? null
                : __assign({ path: evidence.subject.local_path, sha256: evidence.subject.digest.sha256, format: evidence.subject.format }, (evidence.subject.architecture === null
                    ? {}
                    : { architecture: evidence.subject.architecture })),
        },
    };
};
exports.workflowSnapshotRecord = workflowSnapshotRecord;
/** Retain residual workflow questions using the shared investigation policy. */
var recordWorkflowUnknowns = function (_a) {
    var name = _a.name, result = _a.result, evidenceId = _a.evidenceId, recordUnknown = _a.recordUnknown;
    if (!["trace_feature", "trace_call_path", "inspect_native_api"].includes(name) ||
        recordUnknown === undefined ||
        typeof result !== "object" ||
        result === null ||
        Array.isArray(result) ||
        !Array.isArray(result.residual_unknowns))
        return { ok: true, value: null };
    for (var _i = 0, _b = result.residual_unknowns; _i < _b.length; _i++) {
        var question = _b[_i];
        if (typeof question !== "string")
            continue;
        var recorded = recordUnknown({
            question: question,
            severity: "medium",
            domain: name === "inspect_native_api" ? "native-api" : "control-flow",
            supporting_evidence_ids: [evidenceId],
            contradicting_evidence_ids: [],
            required_authority: "shipped-artifact",
            required_confidence: "observed",
            required_environment: null,
            recommended_probes: [
                {
                    operation: name,
                    rationale: name === "inspect_native_api"
                        ? "Confirm the unsupported boundary with a capable provider or ABI probe."
                        : "Continue with a focused query or another available provider.",
                },
            ],
            relationships: [],
        });
        if (!recorded.ok &&
            !(recorded.error instanceof unknownRegistryError_js_1.UnknownRegistryError &&
                recorded.error.reason === "already-exists"))
            return recorded;
    }
    return { ok: true, value: null };
};
exports.recordWorkflowUnknowns = recordWorkflowUnknowns;
