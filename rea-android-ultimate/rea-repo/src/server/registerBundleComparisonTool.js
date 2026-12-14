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
exports.registerBundleComparisonTool = void 0;
var EvidenceBundleFiles_js_1 = require("../application/EvidenceBundleFiles.js");
var bundleComparison_js_1 = require("../domain/bundleComparison.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var runDerivedOperation_js_1 = require("./runDerivedOperation.js");
var sessionEvidence_js_1 = require("./sessionEvidence.js");
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var analysisAdmission_js_1 = require("./analysisAdmission.js");
var admittedToolOperation_js_1 = require("./admittedToolOperation.js");
/** Register canonical Evidence bundle comparison. */
var registerBundleComparisonTool = function (server, session, contract, resources) {
    var admission = (0, analysisAdmission_js_1.withAdmittedAnalysis)({ kind: "session", session: session });
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, admission, contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var _a, left, right, computed, comparison, sourceRecords, recordedSources, evidence, recorded;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0: return [4 /*yield*/, Promise.all([
                                    (0, EvidenceBundleFiles_js_1.readImmutableEvidenceBundle)(input.left_bundle_path, context.mcpReq.signal, resources),
                                    (0, EvidenceBundleFiles_js_1.readImmutableEvidenceBundle)(input.right_bundle_path, context.mcpReq.signal, resources),
                                ])];
                            case 1:
                                _a = _b.sent(), left = _a[0], right = _a[1];
                                if (!left.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(left, contract)];
                                if (!right.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(right, contract)];
                                return [4 /*yield*/, (0, runDerivedOperation_js_1.runDerivedOperation)(context, contract.name, function () { return (0, bundleComparison_js_1.compareBundles)(left.value, right.value, input.record_pairs); })];
                            case 2:
                                computed = _b.sent();
                                if (!computed.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(computed, contract)];
                                comparison = computed.value;
                                sourceRecords = __spreadArray([], new Map(__spreadArray(__spreadArray([], left.value.records, true), right.value.records, true).map(function (record) { return [
                                    record.evidence_id,
                                    record,
                                ]; })).values(), true);
                                recordedSources = (0, sessionEvidence_js_1.recordSessionEvidenceSources)(function (evidence) { return session.recordEvidence(evidence); }, sourceRecords);
                                if (!recordedSources.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(recordedSources, contract)];
                                evidence = (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.BUNDLE_COMPARISON_PROVIDER, {
                                    predicateType: "rea.bundle-comparison",
                                    operation: contract.name,
                                    parameters: {
                                        left_bundle_sha256: comparison.left_bundle_sha256,
                                        right_bundle_sha256: comparison.right_bundle_sha256,
                                        record_pairs: input.record_pairs,
                                    },
                                    result: jsonValue_js_1.jsonValueSchema.parse(comparison),
                                    confidence: "derived",
                                    authority: "analyst-inference",
                                    limitations: comparison.limitations,
                                    evidenceLinks: sourceRecords.map(function (_a) {
                                        var evidence_id = _a.evidence_id;
                                        return evidence_id;
                                    }),
                                });
                                recorded = session.recordEvidence(evidence);
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(evidence, contract, recorded)];
                        }
                    });
                }); })];
        });
    }); });
};
exports.registerBundleComparisonTool = registerBundleComparisonTool;
