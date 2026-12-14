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
exports.compareManagedMemberPaths = exports.compareManagedMembersEvidenceValidated = void 0;
var zod_1 = require("zod");
var managedMemberComparison_js_1 = require("../../domain/managed/managedMemberComparison.js");
var managedMemberComparisonMatch_js_1 = require("../../domain/managed/managedMemberComparisonMatch.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidenceErrors_js_1 = require("../../domain/evidenceErrors.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var evidence_js_1 = require("../../domain/evidence.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var BinaryTargetResolver_js_1 = require("../BinaryTargetResolver.js");
var result_js_1 = require("../../domain/result.js");
var ManagedMemberInspector_js_1 = require("../../dotnet/ManagedMemberInspector.js");
var ManagedSnapshot_js_1 = require("../../dotnet/ManagedSnapshot.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var workflowInputError_js_1 = require("../workflowInputError.js");
/** Compare managed members from input parsed by a trusted adapter. */
var compareManagedMembersEvidenceValidated = function (input) {
    var operation = "compare_managed_members";
    try {
        var left = (0, managedMemberComparisonMatch_js_1.parseManagedMemberEvidence)(input.left);
        var right = (0, managedMemberComparisonMatch_js_1.parseManagedMemberEvidence)(input.right);
        var result = (0, managedMemberComparison_js_1.compareManagedMembers)({ evidenceId: left.evidenceId, result: left.result }, { evidenceId: right.evidenceId, result: right.result });
        return (0, result_js_1.ok)(createManagedMemberComparisonEvidence(input, result));
    }
    catch (cause) {
        return workflowFailure(operation, cause);
    }
};
exports.compareManagedMembersEvidenceValidated = compareManagedMembersEvidenceValidated;
/** Inspect two local PE artifacts and return one derived comparison Evidence. */
var compareManagedMemberPaths = function (input_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([input_1], args_1, true), void 0, function (input, dependencies, resources) {
        var operation, resolveTarget, readSnapshot, partialEvidence, _a, leftTarget, rightTarget, inspectTarget, left, right, result, cause_1;
        var _b, _c;
        if (dependencies === void 0) { dependencies = {}; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    operation = "compare_managed_members";
                    resolveTarget = (_b = dependencies.resolveTarget) !== null && _b !== void 0 ? _b : BinaryTargetResolver_js_1.parseBinaryTarget;
                    readSnapshot = (_c = dependencies.readSnapshot) !== null && _c !== void 0 ? _c : ManagedSnapshot_js_1.readManagedSnapshot;
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 5, , 6]);
                    return [4 /*yield*/, Promise.all([
                            resolveTarget(input.leftPath),
                            resolveTarget(input.rightPath),
                        ])];
                case 2:
                    _a = _d.sent(), leftTarget = _a[0], rightTarget = _a[1];
                    // Report an unopenable path like every other path-based command does,
                    // with the failed path and constraint, rather than a bare input error.
                    if (!leftTarget.ok)
                        return [2 /*return*/, (0, result_js_1.err)(leftTarget.error)];
                    if (!rightTarget.ok)
                        return [2 /*return*/, (0, result_js_1.err)(rightTarget.error)];
                    inspectTarget = function (target, selectedPath) { return __awaiter(void 0, void 0, void 0, function () {
                        var path, snapshot, cause_2, failure, inspection, evidence;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    path = target.path;
                                    _a.label = 1;
                                case 1:
                                    _a.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, readSnapshot(path, operation, resources === undefined ? {} : { resources: resources })];
                                case 2:
                                    snapshot = _a.sent();
                                    return [3 /*break*/, 4];
                                case 3:
                                    cause_2 = _a.sent();
                                    failure = (0, BinaryTargetResolver_js_1.classifyBinaryTargetFilesystemFailure)(path, cause_2);
                                    if (failure !== undefined)
                                        throw failure;
                                    throw cause_2;
                                case 4:
                                    if (snapshot.sha256 !== target.sha256)
                                        throw new evidenceErrors_js_1.EvidenceIntegrityError("Managed artifact digest changed after open: expected ".concat(target.sha256, ", observed ").concat(snapshot.sha256, " at ").concat(target.path));
                                    inspection = (0, ManagedMemberInspector_js_1.inspectManagedMembersBytes)(snapshot.bytes, target, {
                                        userStrings: false,
                                    });
                                    evidence = (0, evidence_js_1.createEvidence)(target, InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER, {
                                        operation: "inspect_managed_members",
                                        parameters: {},
                                        result: jsonValue_js_1.jsonValueSchema.parse(inspection),
                                        rawResult: null,
                                        limitations: inspection.limitations,
                                        locations: [{ kind: "artifact-path", path: selectedPath }],
                                    });
                                    return [2 /*return*/, { inspection: inspection, evidence: evidence }];
                            }
                        });
                    }); };
                    return [4 /*yield*/, inspectTarget(leftTarget.value, input.leftPath)];
                case 3:
                    left = _d.sent();
                    partialEvidence = left.evidence;
                    return [4 /*yield*/, inspectTarget(rightTarget.value, input.rightPath)];
                case 4:
                    right = _d.sent();
                    result = (0, managedMemberComparison_js_1.compareManagedMembers)({
                        evidenceId: left.evidence.evidence_id,
                        result: left.inspection,
                    }, {
                        evidenceId: right.evidence.evidence_id,
                        result: right.inspection,
                    });
                    return [2 /*return*/, (0, result_js_1.ok)(createManagedMemberComparisonEvidence({
                            left: left.evidence,
                            right: right.evidence,
                        }, result, { leftPath: input.leftPath, rightPath: input.rightPath }))];
                case 5:
                    cause_1 = _d.sent();
                    return [2 /*return*/, workflowFailure(operation, cause_1, partialEvidence)];
                case 6: return [2 /*return*/];
            }
        });
    });
};
exports.compareManagedMemberPaths = compareManagedMemberPaths;
var createManagedMemberComparisonEvidence = function (parameters, result, sourcePaths) {
    return (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.MANAGED_WORKFLOW_PROVIDER, {
        predicateType: "rea.managed-member-comparison",
        operation: "compare_managed_members",
        parameters: __assign({ left_evidence_id: parameters.left.evidence_id, right_evidence_id: parameters.right.evidence_id }, (sourcePaths === undefined
            ? {}
            : {
                left_path: sourcePaths.leftPath,
                right_path: sourcePaths.rightPath,
            })),
        result: jsonValue_js_1.jsonValueSchema.parse(result),
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: result.limitations,
        locations: sourcePaths === undefined
            ? []
            : [
                { kind: "artifact-path", path: sourcePaths.leftPath },
                { kind: "artifact-path", path: sourcePaths.rightPath },
            ],
        evidenceLinks: result.evidence_links,
    });
};
var workflowFailure = function (operation, cause, partialEvidence) {
    var failure = cause instanceof analysisErrorBase_js_1.AnalysisError
        ? cause
        : cause instanceof zod_1.z.ZodError || cause instanceof TypeError
            ? (0, workflowInputError_js_1.workflowInputError)(operation, cause)
            : new analysisErrorCore_js_1.AnalysisProtocolError("Managed member comparison produced an invalid result", { cause: cause });
    return (0, result_js_1.err)(partialEvidence === undefined
        ? failure
        : failure.retainPartialObservation(partialEvidence));
};
