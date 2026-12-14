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
exports.createPromptCompletionSource = void 0;
var zod_1 = require("zod");
var canonicalOrdering_js_1 = require("../domain/canonicalOrdering.js");
var EvidenceMcpServer_js_1 = require("./EvidenceMcpServer.js");
var artifactInventoryEvidence_js_1 = require("../domain/artifactInventoryEvidence.js");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var processCaptureParsing_js_1 = require("../domain/process/processCaptureParsing.js");
var documentListSchema = zod_1.z.array(zod_1.z.string().min(1));
var providerStatusSchema = zod_1.z.object({
    analysis_provider_candidates: zod_1.z.array(zod_1.z.object({ provider: zod_1.z.object({ id: zod_1.z.string().min(1) }) })),
});
/** Build live completion over the active provider and session ledger. */
var createPromptCompletionSource = function (analysis, session) { return ({
    complete: function (kind, value, context) {
        return __awaiter(this, void 0, void 0, function () {
            var candidates, prefix, nonEmpty;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, completionCandidates(kind, analysis, session, context)];
                    case 1:
                        candidates = _a.sent();
                        prefix = normalize(value);
                        nonEmpty = candidates.filter(function (candidate) { return candidate.length > 0; });
                        return [2 /*return*/, (0, canonicalOrdering_js_1.uniqueSorted)(nonEmpty).filter(function (candidate) {
                                return normalize(candidate).startsWith(prefix);
                            })];
                }
            });
        });
    },
}); };
exports.createPromptCompletionSource = createPromptCompletionSource;
var completionCandidates = function (kind, analysis, session, context) { return __awaiter(void 0, void 0, void 0, function () {
    var _a;
    return __generator(this, function (_b) {
        switch (kind) {
            case "document":
                return [2 /*return*/, documentCandidates(analysis, session)];
            case "procedure":
                return [2 /*return*/, procedureCandidates(analysis, session, (_a = context === null || context === void 0 ? void 0 : context.arguments) === null || _a === void 0 ? void 0 : _a.document)];
            case "provider":
                return [2 /*return*/, providerCandidates(session)];
            case "evidence":
            case "capture":
            case "manifest":
            case "occurrence":
                return [2 /*return*/, evidenceCandidates(kind, session)];
            case "unknown":
                return [2 /*return*/, unknownCandidates(session)];
        }
        return [2 /*return*/];
    });
}); };
var documentCandidates = function (analysis, session) { return __awaiter(void 0, void 0, void 0, function () {
    var result, parsed;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, completionInventoryLookup(analysis, session, "list_documents", {})];
            case 1:
                result = _a.sent();
                if (result === undefined)
                    return [2 /*return*/, []];
                if (!result.ok)
                    return [2 /*return*/, []];
                parsed = documentListSchema.safeParse(result.value.result);
                return [2 /*return*/, parsed.success ? parsed.data : []];
        }
    });
}); };
var procedureCandidates = function (analysis, session, document) { return __awaiter(void 0, void 0, void 0, function () {
    var byAddress, input, result, parsed, _i, _a, item, addressesByName, _b, byAddress_1, _c, address, name_1, addresses, candidates, _d, addressesByName_1, _e, name_2, addresses;
    var _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                byAddress = new Map();
                input = document === undefined || document.length === 0 ? {} : { document: document };
                return [4 /*yield*/, completionInventoryLookup(analysis, session, "list_procedures", input)];
            case 1:
                result = _g.sent();
                if (result === undefined)
                    return [2 /*return*/, []];
                if (result.ok) {
                    parsed = zod_1.z
                        .array(zod_1.z.object({ address: zod_1.z.string(), value: zod_1.z.string() }))
                        .safeParse(result.value.result);
                    if (parsed.success)
                        for (_i = 0, _a = parsed.data; _i < _a.length; _i++) {
                            item = _a[_i];
                            if (!byAddress.has(item.address))
                                byAddress.set(item.address, item.value);
                        }
                }
                addressesByName = new Map();
                for (_b = 0, byAddress_1 = byAddress; _b < byAddress_1.length; _b++) {
                    _c = byAddress_1[_b], address = _c[0], name_1 = _c[1];
                    addresses = (_f = addressesByName.get(name_1)) !== null && _f !== void 0 ? _f : new Set();
                    addresses.add(address);
                    addressesByName.set(name_1, addresses);
                }
                candidates = __spreadArray([], byAddress.keys(), true);
                for (_d = 0, addressesByName_1 = addressesByName; _d < addressesByName_1.length; _d++) {
                    _e = addressesByName_1[_d], name_2 = _e[0], addresses = _e[1];
                    if (addresses.size === 1 && name_2.length > 0)
                        candidates.push(name_2);
                }
                return [2 /*return*/, candidates];
        }
    });
}); };
var completionInventoryLookup = function (analysis, session, operation, parameters) { return __awaiter(void 0, void 0, void 0, function () {
    var signal, options, result, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                signal = (0, EvidenceMcpServer_js_1.currentMcpRequestSignal)();
                options = signal === undefined ? {} : { signal: signal };
                if (!(session === undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, analysis.execute(operation, parameters, options)];
            case 1:
                _a = _b.sent();
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, session.executeIfProviderReady(operation, parameters, options)];
            case 3:
                _a = _b.sent();
                _b.label = 4;
            case 4:
                result = _a;
                return [2 /*return*/, (signal === null || signal === void 0 ? void 0 : signal.aborted) === true ? undefined : result];
        }
    });
}); };
var providerCandidates = function (session) { return __awaiter(void 0, void 0, void 0, function () {
    var signal, parsed, _a, _b, candidates;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if (session === undefined)
                    return [2 /*return*/, []];
                signal = (0, EvidenceMcpServer_js_1.currentMcpRequestSignal)();
                _b = (_a = providerStatusSchema).safeParse;
                return [4 /*yield*/, session.status(signal === undefined ? {} : { signal: signal })];
            case 1:
                parsed = _b.apply(_a, [_c.sent()]);
                if (!parsed.success)
                    return [2 /*return*/, []];
                candidates = parsed.data.analysis_provider_candidates.map(function (_a) {
                    var provider = _a.provider;
                    return provider.id;
                });
                return [2 /*return*/, __spreadArray(["auto"], candidates, true)];
        }
    });
}); };
var evidenceCandidates = function (kind, session) {
    if (session === undefined)
        return [];
    var candidates = [];
    for (var _i = 0, _a = session.exportEvidenceBundle().records; _i < _a.length; _i++) {
        var evidence = _a[_i];
        candidates.push.apply(candidates, evidenceValues(kind, evidence));
    }
    return candidates;
};
var evidenceValues = function (kind, evidence) {
    if (kind === "evidence")
        return [evidence.evidence_id];
    if (kind === "capture")
        return isProcessCaptureEvidence(evidence) ? [evidence.evidence_id] : [];
    if (evidence.operation === "inventory_artifact" ||
        evidence.operation === "inspect_artifact")
        return artifactInventoryValues(kind, evidence);
    return [];
};
var artifactInventoryValues = function (kind, evidence) {
    try {
        var inventory = (0, artifactInventoryEvidence_js_1.parseArtifactInventoryEvidence)(evidence).inventory;
        return kind === "manifest"
            ? [inventory.manifest.manifest_id]
            : inventory.occurrences.map(function (_a) {
                var id = _a.occurrence_id;
                return id;
            });
    }
    catch (cause) {
        if (cause instanceof TypeError ||
            cause instanceof zod_1.z.ZodError ||
            cause instanceof evidenceErrors_js_1.EvidenceIntegrityError)
            return [];
        throw cause;
    }
};
var isProcessCaptureEvidence = function (evidence) {
    if (evidence.operation !== "capture_process_scenario")
        return false;
    try {
        (0, processCaptureParsing_js_1.parseProcessCapture)(evidence.normalized_result);
        return true;
    }
    catch (cause) {
        if (cause instanceof TypeError || cause instanceof zod_1.z.ZodError)
            return false;
        throw cause;
    }
};
var unknownCandidates = function (session) {
    return session === undefined
        ? []
        : session
            .listUnknowns()
            .filter(function (_a) {
            var status = _a.status;
            return status !== "resolved";
        })
            .map(function (_a) {
            var id = _a.unknown_id;
            return id;
        });
};
var normalize = function (value) {
    return value.normalize("NFKC").toLowerCase();
};
