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
exports.readNativeCallRoutes = void 0;
var zod_1 = require("zod");
var hopperValues_js_1 = require("../../domain/hopperValues.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var limitationsFrom = function (operation, provider, limitations) {
    return limitations.map(function (limitation) { return ({ provider: provider, operation: operation, limitation: limitation }); });
};
var referencesSchema = zod_1.z.object({
    reference_kinds_available: zod_1.z.boolean(),
    references: zod_1.z.array(zod_1.z.object({
        source_address: zod_1.z.string(),
        target_address: zod_1.z.string(),
        target_procedure: zod_1.z.object({ address: zod_1.z.string() }).nullable(),
        kind: hopperValues_js_1.referenceKindSchema,
    })),
    unresolved_calls: zod_1.z.array(zod_1.z.object({ address: zod_1.z.string(), reason: zod_1.z.string() })),
});
var typedCallRoutes = function (references) {
    var _a;
    var calls = references.filter(function (_a) {
        var kind = _a.kind;
        return kind.available && kind.call;
    });
    var countBySite = new Map();
    for (var _i = 0, calls_1 = calls; _i < calls_1.length; _i++) {
        var call = calls_1[_i];
        var targets = (_a = countBySite.get(call.source_address)) !== null && _a !== void 0 ? _a : new Set();
        targets.add(call.target_address);
        countBySite.set(call.source_address, targets);
    }
    return calls.map(function (call) {
        var _a, _b, _c, _d;
        return ({
            address: (_b = (_a = call.target_procedure) === null || _a === void 0 ? void 0 : _a.address) !== null && _b !== void 0 ? _b : call.target_address,
            site: call.source_address,
            relation: call.kind.available && (call.kind.computed || call.kind.indirect)
                ? "indirect_call"
                : "direct_call",
            resolution: ((_d = (_c = countBySite.get(call.source_address)) === null || _c === void 0 ? void 0 : _c.size) !== null && _d !== void 0 ? _d : 0) > 1
                ? "ambiguous"
                : call.kind.available && (call.kind.computed || call.kind.indirect)
                    ? "resolved"
                    : "observed",
        });
    });
};
/** Prefer typed static call references, preserving computed targets and targetless sites. */
var readNativeCallRoutes = function (analysis, procedure, signal, selectorOrigin) { return __awaiter(void 0, void 0, void 0, function () {
    var options, execution, unknowns, limitations, parsed_1, references, callees, parsed;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                options = __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), (selectorOrigin === undefined ? {} : { selectorOrigin: selectorOrigin }));
                return [4 /*yield*/, analysis.execute("procedure_references", { procedure: procedure, direction: "outgoing" }, options)];
            case 1:
                execution = _a.sent();
                unknowns = [];
                limitations = [];
                if (execution.ok) {
                    limitations = limitationsFrom("procedure_references", execution.value.provider, execution.value.limitations);
                    parsed_1 = referencesSchema.safeParse(execution.value.result);
                    if (!parsed_1.success)
                        return [2 /*return*/, {
                                ok: false,
                                error: new analysisErrorCore_js_1.AnalysisOutputError("procedure_references", "Invalid typed call references"),
                                unknowns: unknowns,
                                limitations: limitations,
                            }];
                    // Missing detailed reference flags do not invalidate observed targetless
                    // calls. Keep their producing provider even if another provider supplies
                    // the fallback callee inventory.
                    unknowns = parsed_1.data.unresolved_calls.map(function (call) { return (__assign(__assign({}, call), { provider: execution.value.provider })); });
                    references = parsed_1.data.references;
                    if (parsed_1.data.reference_kinds_available === true ||
                        (references.length > 0 && references.every(function (_a) {
                            var kind = _a.kind;
                            return kind.available;
                        }))) {
                        return [2 /*return*/, {
                                ok: true,
                                value: {
                                    provider: execution.value.provider,
                                    routes: typedCallRoutes(references),
                                    unknowns: unknowns,
                                    limitations: limitations,
                                },
                            }];
                    }
                }
                else if (execution.error._tag !== "AnalysisCapabilityUnavailableError")
                    return [2 /*return*/, {
                            ok: false,
                            error: execution.error,
                            unknowns: unknowns,
                            limitations: limitations,
                        }];
                return [4 /*yield*/, analysis.execute("procedure_callees", { procedure: procedure }, options)];
            case 2:
                callees = _a.sent();
                if (!callees.ok)
                    return [2 /*return*/, { ok: false, error: callees.error, unknowns: unknowns, limitations: limitations }];
                limitations = __spreadArray(__spreadArray([], limitations, true), limitationsFrom("procedure_callees", callees.value.provider, callees.value.limitations), true);
                parsed = (0, hopperValues_js_1.parseRelatedAddresses)(callees.value.result, "callees");
                return [2 /*return*/, parsed.ok
                        ? {
                            ok: true,
                            value: {
                                provider: callees.value.provider,
                                routes: parsed.value.map(function (address) { return ({
                                    address: address,
                                    site: procedure,
                                    relation: "provider_call",
                                    resolution: "inferred",
                                }); }),
                                unknowns: unknowns,
                                limitations: limitations,
                            },
                        }
                        : { ok: false, error: parsed.error, unknowns: unknowns, limitations: limitations }];
        }
    });
}); };
exports.readNativeCallRoutes = readNativeCallRoutes;
