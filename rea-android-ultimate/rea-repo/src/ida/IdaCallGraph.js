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
exports.readCallGraphCallees = exports.unavailableCallGraph = exports.isX86OnlyTarget = exports.UNRECOGNIZED_CALLEE_LIMITATION = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var zod_1 = require("zod");
var IdaProtocolValues_js_1 = require("./IdaProtocolValues.js");
/** The graph only emits edges whose destinations IDA recognizes as functions. */
exports.UNRECOGNIZED_CALLEE_LIMITATION = "This relationship read does not establish calls to targets IDA does not recognize as functions; imports and other non-function call targets remain unknown.";
var TRUNCATED_LIMITATION = "Upstream callgraph was truncated; additional callees remain unknown.";
var POSSIBLY_TRUNCATED_LIMITATION = "Upstream callgraph may be truncated; additional callees may remain unknown.";
var expectedReadFailure = function (cause) {
    return cause instanceof analysisErrorCore_js_1.AnalysisProtocolError ||
        cause instanceof analysisErrorCore_js_1.AnalysisOutputError ||
        cause instanceof zod_1.ZodError;
};
var errorReason = function (cause) {
    return cause instanceof Error ? cause.message : "Unknown upstream read failure";
};
var X86_FAMILIES = new Set(["x86", "x86_64"]);
/**
 * True only when every slice the file can load is x86-family. Upstream `callees`
 * recognises x86 call instructions only, so any other or unproven processor
 * must use the processor-neutral call graph for function edges.
 */
var isX86OnlyTarget = function (target) {
    return target.kind === "executable" &&
        // IDA can load a managed PE with the CLI loader instead of as x86 code.
        !(target.format === "pe" && target.managed) &&
        X86_FAMILIES.has(target.architecture) &&
        target.availableArchitectures.every(function (family) { return X86_FAMILIES.has(family); });
};
exports.isX86OnlyTarget = isX86OnlyTarget;
/** No function edges can be observed when the server lacks the graph tool. */
var unavailableCallGraph = function (reason) { return ({
    callees: [],
    limitations: [
        exports.UNRECOGNIZED_CALLEE_LIMITATION,
        "Upstream callgraph was unavailable (".concat(reason, "); callee edges remain unknown."),
    ],
    coverage: {
        status: "unknown",
        reason: "Upstream callgraph was unavailable (".concat(reason, "); callee edges remain unknown."),
        diagnostics: [exports.UNRECOGNIZED_CALLEE_LIMITATION],
    },
}); };
exports.unavailableCallGraph = unavailableCallGraph;
/**
 * Read only the outgoing call edges of one procedure from upstream `callgraph`.
 * `max_depth: 0` includes the root's edges without scanning child functions.
 * Any failure to obtain a consistent root graph is a producer fault that
 * fails the read, like a failing `callees` request: a tool error, a truncated
 * transport reply, an error row, an unreadable reply and a reply for another
 * root all fail the read. Cancellation still propagates. Truncation the upstream
 * declares inside a valid reply stays a limitation.
 */
var readCallGraphCallees = function (call, address) { return __awaiter(void 0, void 0, void 0, function () {
    var raw, parsed, row, rootAddress, edges, targets, limitations, diagnostics, coverageLimitations, truncated, saturated, names, raw_1, parsed_1, limitation, rows, _i, _a, item, query, _b, targets_1, target, item, limitation, cause_1, limitation;
    var _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0: return [4 /*yield*/, call("callgraph", { roots: [address], max_depth: 0 })];
            case 1:
                raw = _e.sent();
                parsed = IdaProtocolValues_js_1.modernCallGraphSchema.safeParse(raw);
                row = parsed.success ? parsed.data[0] : undefined;
                if (row === undefined)
                    throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA callgraph reply was unreadable.");
                if (row.error !== undefined)
                    throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA callgraph failed: ".concat(row.error));
                rootAddress = IdaProtocolValues_js_1.idaAddressSchema.safeParse(row.root);
                if (!rootAddress.success || rootAddress.data !== address)
                    throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA callgraph answered for a different root than ".concat(address, "."));
                edges = row.edges.filter(function (_a) {
                    var type = _a.type, from = _a.from;
                    return type === "call" && from === address;
                });
                targets = __spreadArray([], new Set(edges.map(function (_a) {
                    var to = _a.to;
                    return to;
                })), true).sort(function (left, right) {
                    return BigInt(left) < BigInt(right) ? -1 : BigInt(left) > BigInt(right) ? 1 : 0;
                });
                limitations = [exports.UNRECOGNIZED_CALLEE_LIMITATION];
                diagnostics = [exports.UNRECOGNIZED_CALLEE_LIMITATION];
                coverageLimitations = [];
                truncated = row.truncated === true ||
                    row.per_func_capped === true ||
                    ((_c = row.limit_reason) !== null && _c !== void 0 ? _c : null) !== null;
                saturated = row.max_edges_per_func !== undefined &&
                    edges.length >= row.max_edges_per_func;
                if (truncated) {
                    limitations.push(TRUNCATED_LIMITATION);
                    coverageLimitations.push(TRUNCATED_LIMITATION);
                }
                else if (saturated) {
                    limitations.push(POSSIBLY_TRUNCATED_LIMITATION);
                    coverageLimitations.push(POSSIBLY_TRUNCATED_LIMITATION);
                }
                names = new Map();
                if (!(targets.length > 0)) return [3 /*break*/, 5];
                _e.label = 2;
            case 2:
                _e.trys.push([2, 4, , 5]);
                return [4 /*yield*/, call("lookup_funcs", { queries: targets })];
            case 3:
                raw_1 = _e.sent();
                parsed_1 = IdaProtocolValues_js_1.modernLookupBatchSchema.safeParse(raw_1);
                if (!parsed_1.success) {
                    limitation = "IDA observed callee addresses but returned an unreadable name lookup result; the addresses are retained.";
                    limitations.push(limitation);
                    diagnostics.push(limitation);
                }
                else {
                    rows = new Map();
                    for (_i = 0, _a = parsed_1.data; _i < _a.length; _i++) {
                        item = _a[_i];
                        query = IdaProtocolValues_js_1.idaAddressSchema.safeParse(item.query);
                        if (!query.success || !targets.includes(query.data))
                            continue;
                        rows.set(query.data, rows.has(query.data) ? null : item);
                    }
                    for (_b = 0, targets_1 = targets; _b < targets_1.length; _b++) {
                        target = targets_1[_b];
                        item = rows.get(target);
                        if (((_d = item === null || item === void 0 ? void 0 : item.fn) === null || _d === void 0 ? void 0 : _d.address) === target && item.error === null)
                            names.set(target, item.fn.name);
                        else {
                            limitation = "IDA observed callee address ".concat(target, " but could not resolve its name").concat((item === null || item === void 0 ? void 0 : item.error) == null ? "" : ": ".concat(item.error), "; the address is retained.");
                            limitations.push(limitation);
                            diagnostics.push(limitation);
                        }
                    }
                }
                return [3 /*break*/, 5];
            case 4:
                cause_1 = _e.sent();
                if (cause_1 instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                    throw cause_1;
                if (!expectedReadFailure(cause_1))
                    throw cause_1;
                limitation = "IDA observed callee addresses but the name lookup failed (".concat(errorReason(cause_1), "); the addresses are retained.");
                limitations.push(limitation);
                diagnostics.push(limitation);
                return [3 /*break*/, 5];
            case 5: return [2 /*return*/, {
                    callees: targets.map(function (to) {
                        var _a;
                        return {
                            address: to,
                            name: (_a = names.get(to)) !== null && _a !== void 0 ? _a : to,
                        };
                    }),
                    limitations: limitations,
                    coverage: __assign(__assign({}, (coverageLimitations.length === 0
                        ? { status: "complete" }
                        : {
                            status: "partial",
                            limitations: coverageLimitations,
                        })), { diagnostics: diagnostics }),
                }];
        }
    });
}); };
exports.readCallGraphCallees = readCallGraphCallees;
