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
exports.registerProcessComparisonTool = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidenceBundle_js_1 = require("../domain/evidenceBundle.js");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var processComparison_js_1 = require("../domain/process/processComparison.js");
var processCaptureParsing_js_1 = require("../domain/process/processCaptureParsing.js");
var result_js_1 = require("../domain/result.js");
var recordDerivedEvidence_js_1 = require("./recordDerivedEvidence.js");
var sessionEvidence_js_1 = require("./sessionEvidence.js");
var runDerivedOperation_js_1 = require("./runDerivedOperation.js");
var processEvidenceProvider_js_1 = require("../domain/process/processEvidenceProvider.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var analysisAdmission_js_1 = require("./analysisAdmission.js");
var admittedToolOperation_js_1 = require("./admittedToolOperation.js");
var PROCESS_CAPTURE_EVIDENCE = {
    operation: "capture_process_scenario",
    predicate: "rea.process-capture",
};
var sourceLocations = function (left, right) { return __spreadArray(__spreadArray([], (left !== null && left !== void 0 ? left : []), true), (right !== null && right !== void 0 ? right : []), true); };
/**
 * Parse one side and name the failed constraint: tampered Evidence, Evidence
 * from another workflow, or an invalid capture result.
 */
var parseCaptureSide = function (operation, side, value) {
    var record;
    try {
        record = (0, evidence_js_1.parseEvidence)(value);
    }
    catch (cause) {
        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("".concat(side, " Evidence failed validation"), {
            cause: cause,
            userMessage: "The ".concat(side, " Evidence failed validation (").concat((0, evidenceBundle_js_1.describeValidationFailure)(cause), "). Supply unmodified capture Evidence from capture_process_scenario."),
        }));
    }
    if (record.operation !== PROCESS_CAPTURE_EVIDENCE.operation ||
        record.predicate_type !== PROCESS_CAPTURE_EVIDENCE.predicate)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
            {
                path: [side],
                reason: "invalid_value",
                message: "Expected process capture Evidence (operation ".concat(PROCESS_CAPTURE_EVIDENCE.operation, ", predicate ").concat(PROCESS_CAPTURE_EVIDENCE.predicate, "); the ").concat(side, " Evidence has operation ").concat(record.operation, " and predicate ").concat(record.predicate_type, "."),
            },
        ]));
    if (!(0, processEvidenceProvider_js_1.isProcessEvidenceProvider)(record.provider))
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
            {
                path: [side, "provider"],
                reason: "invalid_value",
                message: "The ".concat(side, " Evidence provider ").concat(record.provider.id, " v").concat(record.provider.version, " (").concat(record.provider.name, ") is not the current or supported legacy ").concat(processEvidenceProvider_js_1.PROCESS_PROVIDER.id, " v").concat(processEvidenceProvider_js_1.PROCESS_PROVIDER.version, " process capture provider."),
            },
        ]));
    try {
        return (0, result_js_1.ok)({
            record: record,
            capture: (0, processCaptureParsing_js_1.parseProcessCapture)(record.normalized_result),
        });
    }
    catch (cause) {
        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("".concat(side, " process capture failed validation"), {
            cause: cause,
            userMessage: "The ".concat(side, " Evidence has an invalid process capture result (").concat((0, evidenceBundle_js_1.describeValidationFailure)(cause), "). Recreate the capture with capture_process_scenario."),
        }));
    }
};
/** Register deterministic process-capture comparison and contradiction tracking. */
var registerProcessComparisonTool = function (server, session, contract, now) {
    if (now === void 0) { now = Date.now; }
    var admission = (0, analysisAdmission_js_1.withAdmittedAnalysis)({ kind: "session", session: session });
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, admission, contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var left, right, _a, leftRecord, leftCapture, _b, rightRecord, rightCapture, computed, comparison, evidence, recordedSources;
                    return __generator(this, function (_c) {
                        switch (_c.label) {
                            case 0:
                                left = parseCaptureSide(contract.name, "left", input.left);
                                if (!left.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(left, contract)];
                                right = parseCaptureSide(contract.name, "right", input.right);
                                if (!right.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(right, contract)];
                                _a = left.value, leftRecord = _a.record, leftCapture = _a.capture;
                                _b = right.value, rightRecord = _b.record, rightCapture = _b.capture;
                                return [4 /*yield*/, (0, runDerivedOperation_js_1.runDerivedOperation)(context, contract.name, function () {
                                        return (0, processComparison_js_1.compareProcessCaptures)(leftCapture, rightCapture, __assign(__assign(__assign({}, (input.max_capture_age_ms === undefined
                                            ? {}
                                            : { maxCaptureAgeMs: input.max_capture_age_ms })), (input.trace_spec === undefined
                                            ? {}
                                            : { traceSpecification: input.trace_spec })), { now: now }));
                                    })];
                            case 1:
                                computed = _c.sent();
                                if (!computed.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(computed, contract)];
                                comparison = computed.value;
                                evidence = (0, evidence_js_1.createEvidence)(undefined, processEvidenceProvider_js_1.PROCESS_PROVIDER, {
                                    predicateType: "rea.process-comparison",
                                    operation: contract.name,
                                    parameters: __assign(__assign({ left_evidence_id: leftRecord.evidence_id, right_evidence_id: rightRecord.evidence_id, left_normalization: leftCapture.normalization, right_normalization: rightCapture.normalization }, (input.max_capture_age_ms === undefined
                                        ? {}
                                        : { max_capture_age_ms: input.max_capture_age_ms })), (input.trace_spec === undefined
                                        ? {}
                                        : { trace_spec: jsonValue_js_1.jsonValueSchema.parse(input.trace_spec) })),
                                    result: jsonValue_js_1.jsonValueSchema.parse(comparison),
                                    confidence: "derived",
                                    authority: "analyst-inference",
                                    limitations: comparison.limitations,
                                    locations: sourceLocations(leftRecord.locations, rightRecord.locations),
                                    evidenceLinks: [leftRecord.evidence_id, rightRecord.evidence_id],
                                });
                                recordedSources = (0, sessionEvidence_js_1.recordSessionEvidenceSources)(function (evidence) { return session.recordEvidence(evidence); }, [leftRecord, rightRecord]);
                                if (!recordedSources.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(recordedSources, contract)];
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(evidence, contract, (0, recordDerivedEvidence_js_1.recordDerivedEvidence)(session, evidence, comparisonUnknownInput({
                                        left_evidence_id: leftRecord.evidence_id,
                                        right_evidence_id: rightRecord.evidence_id,
                                        comparison_evidence_id: evidence.evidence_id,
                                    }, comparison)))];
                        }
                    });
                }); })];
        });
    }); });
};
exports.registerProcessComparisonTool = registerProcessComparisonTool;
var comparisonUnknownInput = function (parsed, comparison) {
    if (comparison.status === "unchanged")
        return undefined;
    var differingScopes = [
        ["terminal", comparison.terminal],
        ["interaction", comparison.interaction],
        ["exit", comparison.exit],
        ["filesystem", comparison.filesystem],
        ["process", comparison.process],
    ]
        .filter(function (_a) {
        var status = _a[1];
        return status !== "unchanged";
    })
        .map(function (_a) {
        var scope = _a[0];
        return scope;
    })
        .join(", ");
    var contradictory = comparison.status === "changed" &&
        parsed.left_evidence_id !== parsed.right_evidence_id;
    // Unknown identity uses the question, not its supporting records. Bind the
    // question to this comparison so distinct capture pairs and policies coexist.
    return {
        question: "".concat(contradictory ? "Process captures disagree" : "Process comparison is ".concat(comparison.status), " across: ").concat(differingScopes, " (comparison ").concat(parsed.comparison_evidence_id, ")"),
        severity: "high",
        domain: "process-comparison",
        supporting_evidence_ids: contradictory
            ? [parsed.left_evidence_id]
            : __spreadArray([], new Set([parsed.left_evidence_id, parsed.right_evidence_id]), true),
        contradicting_evidence_ids: contradictory ? [parsed.right_evidence_id] : [],
        required_authority: "controlled-replay",
        required_confidence: "observed",
        required_environment: null,
        recommended_probes: [
            {
                operation: "capture_process_scenario",
                rationale: "Repeat both scenarios under the same controlled environment.",
            },
        ],
        relationships: [],
    };
};
