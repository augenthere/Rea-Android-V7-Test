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
exports.compareWasmInterfaces = void 0;
var wasmInterface_js_1 = require("../../domain/wasm/wasmInterface.js");
var promises_1 = require("node:timers/promises");
var wasmComparisonContracts_js_1 = require("../../contracts/wasm/wasmComparisonContracts.js");
var evidence_js_1 = require("../../domain/evidence.js");
var wasmArtifact_js_1 = require("../../domain/wasm/wasmArtifact.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var result_js_1 = require("../../domain/result.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var EvidenceInputResolver_js_1 = require("../EvidenceInputResolver.js");
var OPERATION = "compare_wasm_interfaces";
var parseInspection = function (raw) {
    var _a;
    var evidence = (0, evidence_js_1.parseEvidence)(raw);
    if (evidence.operation !== "inspect_wasm_artifact")
        throw new TypeError("Expected complete inspect_wasm_artifact Evidence");
    var result = wasmArtifact_js_1.wasmArtifactSchema.parse(evidence.normalized_result);
    if (((_a = evidence.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256) !== result.artifact.sha256 ||
        evidence.subject.local_path !== result.artifact.path ||
        evidence.parameters.path !== result.artifact.path)
        throw new TypeError("WASM Evidence subject/selection does not match normalized artifact identity");
    return { evidence: evidence, result: result };
};
/** Compare only producer-owned typed facts; no raw WAT or original file is reread. */
var compareWasmInterfaces = function (rawInput, options, lookup) { return __awaiter(void 0, void 0, void 0, function () {
    var parsed, resolved, left_1, right, scope_1, selected, groups, work, _i, _a, _b, side, inspection, _c, _d, entry, key, group, knownInventory, changes, summary, remaining, _e, _f, group, state, reason, l, r, compareText_1, coverage, limitations, report, cause_1;
    var _g, _h, _j, _k, _l, _m, _o, _p;
    return __generator(this, function (_q) {
        switch (_q.label) {
            case 0:
                if ((_g = options === null || options === void 0 ? void 0 : options.signal) === null || _g === void 0 ? void 0 : _g.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                parsed = wasmComparisonContracts_js_1.compareWasmInterfacesInputSchema.safeParse(rawInput);
                if (!parsed.success)
                    return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, parsed.error.issues, rawInput))];
                resolved = (0, EvidenceInputResolver_js_1.resolvePairedEvidenceRequest)(parsed.data, lookup);
                if (!resolved.ok)
                    return [2 /*return*/, resolved];
                _q.label = 1;
            case 1:
                _q.trys.push([1, 16, , 17]);
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 2:
                _q.sent();
                (_h = options === null || options === void 0 ? void 0 : options.signal) === null || _h === void 0 ? void 0 : _h.throwIfAborted();
                left_1 = parseInspection(resolved.value.left);
                right = parseInspection(resolved.value.right);
                scope_1 = parsed.data.scope;
                selected = function (entry) {
                    return scope_1 === "both" ||
                        entry.direction === (scope_1 === "imports" ? "import" : "export");
                };
                groups = new Map();
                work = 0;
                _i = 0, _a = [
                    ["left", left_1],
                    ["right", right],
                ];
                _q.label = 3;
            case 3:
                if (!(_i < _a.length)) return [3 /*break*/, 9];
                _b = _a[_i], side = _b[0], inspection = _b[1];
                _c = 0, _d = (_k = (_j = inspection.result.interface) === null || _j === void 0 ? void 0 : _j.entries) !== null && _k !== void 0 ? _k : [];
                _q.label = 4;
            case 4:
                if (!(_c < _d.length)) return [3 /*break*/, 8];
                entry = _d[_c];
                if (!(++work % 256 === 0)) return [3 /*break*/, 6];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 5:
                _q.sent();
                (_l = options === null || options === void 0 ? void 0 : options.signal) === null || _l === void 0 ? void 0 : _l.throwIfAborted();
                _q.label = 6;
            case 6:
                if (!selected(entry))
                    return [3 /*break*/, 7];
                key = JSON.stringify([entry.direction, entry.module, entry.name]);
                group = groups.get(key);
                if (group === undefined) {
                    group = { left: [], right: [], entry: entry };
                    groups.set(key, group);
                }
                group[side].push(entry);
                _q.label = 7;
            case 7:
                _c++;
                return [3 /*break*/, 4];
            case 8:
                _i++;
                return [3 /*break*/, 3];
            case 9:
                knownInventory = function (inspection) { var _a; return ((_a = inspection.result.interface) === null || _a === void 0 ? void 0 : _a.state) === "complete"; };
                changes = [];
                summary = {
                    added: 0,
                    removed: 0,
                    changed: 0,
                    unchanged: 0,
                    unknown: 0,
                };
                remaining = wasmInterface_js_1.WASM_INTERFACE_REPRESENTATION_BYTES;
                _e = 0, _f = groups.values();
                _q.label = 10;
            case 10:
                if (!(_e < _f.length)) return [3 /*break*/, 14];
                group = _f[_e];
                remaining -=
                    512 +
                        group.left.reduce(function (sum, entry) { return sum + (0, wasmInterface_js_1.wasmInterfaceEntryRepresentationBytes)(entry); }, 0) +
                        group.right.reduce(function (sum, entry) { return sum + (0, wasmInterface_js_1.wasmInterfaceEntryRepresentationBytes)(entry); }, 0);
                if (remaining < 0)
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "capacity", "WASM comparison exceeds typed interface representation capacity", { maximum_bytes: wasmInterface_js_1.WASM_INTERFACE_REPRESENTATION_BYTES });
                if (!(++work % 256 === 0)) return [3 /*break*/, 12];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 11:
                _q.sent();
                (_m = options === null || options === void 0 ? void 0 : options.signal) === null || _m === void 0 ? void 0 : _m.throwIfAborted();
                _q.label = 12;
            case 12:
                state = void 0;
                reason = null;
                l = group.left[0];
                r = group.right[0];
                if (group.left.length > 1 || group.right.length > 1) {
                    state = "unknown";
                    reason =
                        "Duplicate interface names are ambiguous; all occurrences retained";
                }
                else if (!knownInventory(left_1) || !knownInventory(right)) {
                    state = "unknown";
                    reason =
                        "Incomplete interface inventories cannot establish per-key uniqueness or absence";
                }
                else if ([l, r].some(function (entry) {
                    return entry !== undefined &&
                        (entry.signature === null ||
                            entry.issue !== null ||
                            entry.kind === "unknown");
                })) {
                    state = "unknown";
                    reason =
                        "Signature/type semantics were not admitted for every present entry";
                }
                else if (l === undefined)
                    state = "added";
                else if (r === undefined)
                    state = "removed";
                else if (l.kind !== r.kind)
                    state = "changed";
                else
                    state =
                        JSON.stringify(l.signature) === JSON.stringify(r.signature)
                            ? "unchanged"
                            : "changed";
                summary[state]++;
                changes.push({
                    direction: group.entry.direction,
                    module: group.entry.module,
                    name: group.entry.name,
                    state: state,
                    left: group.left,
                    right: group.right,
                    reason: reason,
                });
                _q.label = 13;
            case 13:
                _e++;
                return [3 /*break*/, 10];
            case 14:
                compareText_1 = function (a, b) {
                    return a < b ? -1 : a > b ? 1 : 0;
                };
                changes.sort(function (a, b) {
                    var _a, _b;
                    return compareText_1(a.direction, b.direction) ||
                        compareText_1((_a = a.module) !== null && _a !== void 0 ? _a : "", (_b = b.module) !== null && _b !== void 0 ? _b : "") ||
                        compareText_1(a.name, b.name);
                });
                coverage = left_1.result.interface === undefined &&
                    right.result.interface === undefined
                    ? "unknown"
                    : !knownInventory(left_1) || !knownInventory(right) || summary.unknown > 0
                        ? "partial"
                        : "complete-within-inputs";
                limitations = [
                    "Exact declared interface equality is not runtime/ABI compatibility, successful linking or original-source identity.",
                    "Typed facts come from the selected validated WABT decoding; unsupported signature semantics and duplicate names remain unknown.",
                ];
                report = wasmComparisonContracts_js_1.wasmInterfaceComparisonSchema.parse({
                    left: {
                        evidence_id: left_1.evidence.evidence_id,
                        artifact: left_1.result.artifact,
                    },
                    right: {
                        evidence_id: right.evidence.evidence_id,
                        artifact: right.result.artifact,
                    },
                    scope: scope_1,
                    coverage: coverage,
                    changes: changes,
                    summary: summary,
                    limitations: limitations,
                });
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 15:
                _q.sent();
                (_o = options === null || options === void 0 ? void 0 : options.signal) === null || _o === void 0 ? void 0 : _o.throwIfAborted();
                return [2 /*return*/, (0, result_js_1.ok)((0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.ARTIFACT_COMPARISON_PROVIDER, {
                        operation: OPERATION,
                        predicateType: "rea.wasm-interface-comparison",
                        parameters: {
                            left_evidence_id: left_1.evidence.evidence_id,
                            right_evidence_id: right.evidence.evidence_id,
                            scope: scope_1,
                        },
                        result: report,
                        confidence: "derived",
                        authority: "analyst-inference",
                        limitations: limitations,
                        evidenceLinks: [left_1.evidence.evidence_id, right.evidence.evidence_id],
                    }))];
            case 16:
                cause_1 = _q.sent();
                if ((_p = options === null || options === void 0 ? void 0 : options.signal) === null || _p === void 0 ? void 0 : _p.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                    return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause_1 }, [
                        {
                            path: [],
                            reason: "invalid_value",
                            message: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                        },
                    ]))];
            case 17: return [2 /*return*/];
        }
    });
}); };
exports.compareWasmInterfaces = compareWasmInterfaces;
