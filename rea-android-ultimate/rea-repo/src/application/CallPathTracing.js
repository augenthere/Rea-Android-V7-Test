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
exports.traceCallPath = void 0;
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var result_js_1 = require("../domain/result.js");
var ProcedureAddressResolution_js_1 = require("./ProcedureAddressResolution.js");
/** Trace direct caller/callee relationships until the graph is exhausted or the goal is reached. */
var traceCallPath = function (call, callRelationship, input, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var start, goal, resolved, resolvedInput, state, address, current, expanded;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, ProcedureAddressResolution_js_1.resolveProcedureAddress)(call, input.start, signal)];
            case 1:
                start = _a.sent();
                if (!start.ok)
                    return [2 /*return*/, start];
                if (!(input.goal !== undefined)) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, ProcedureAddressResolution_js_1.resolveProcedureAddress)(call, input.goal, signal)];
            case 2:
                resolved = _a.sent();
                if (!resolved.ok)
                    return [2 /*return*/, resolved];
                goal = resolved.value;
                _a.label = 3;
            case 3:
                resolvedInput = __assign(__assign({ start: start.value }, (goal === undefined ? {} : { goal: goal })), { direction: input.direction });
                if (isAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("trace_call_path"))];
                state = createTraceState(resolvedInput);
                _a.label = 4;
            case 4:
                if (!(state.queueIndex < state.queue.length &&
                    state.traversalPath.length === 0)) return [3 /*break*/, 6];
                if (isAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("trace_call_path"))];
                address = state.queue[state.queueIndex++];
                if (address === undefined)
                    return [3 /*break*/, 6];
                current = state.visited.get(address);
                if (current === undefined)
                    return [3 /*break*/, 4];
                return [4 /*yield*/, expandAddress(callRelationship, __assign({ input: resolvedInput, state: state, address: address, current: current }, (signal === undefined ? {} : { signal: signal })))];
            case 5:
                expanded = _a.sent();
                if (!expanded.ok)
                    return [2 /*return*/, expanded];
                if (expanded.value)
                    return [3 /*break*/, 6];
                return [3 /*break*/, 4];
            case 6:
                if (isAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("trace_call_path"))];
                return [2 /*return*/, (0, result_js_1.ok)(projectTrace(resolvedInput, state))];
        }
    });
}); };
exports.traceCallPath = traceCallPath;
var createTraceState = function (input) { return ({
    visited: new Map([[input.start, { depth: 0, path: [input.start] }]]),
    queue: [input.start],
    edges: new Map(),
    failures: [],
    residual: new Set(),
    limitations: new Set(),
    relationshipCoverage: new Map(),
    queueIndex: 0,
    traversalPath: input.goal === input.start ? [input.start] : [],
}); };
var expandAddress = function (call, expansion) { return __awaiter(void 0, void 0, void 0, function () {
    var input, state, address, current, signal, relation, tool, result, related, _i, _a, limitation, coverage, _b, _c, diagnostic, _d, _e, limitation, _f, _g, relatedAddress, path;
    var _h, _j, _k;
    return __generator(this, function (_l) {
        switch (_l.label) {
            case 0:
                input = expansion.input, state = expansion.state, address = expansion.address, current = expansion.current, signal = expansion.signal;
                relation = input.direction === "forward" ? "callees" : "callers";
                tool = input.direction === "forward" ? "procedure_callees" : "procedure_callers";
                return [4 /*yield*/, call(tool, { procedure: address }, signal, "provider")];
            case 1:
                result = _l.sent();
                if (!result.ok) {
                    if (result.error._tag === "AnalysisCancelledError" ||
                        (signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        return [2 /*return*/, result];
                }
                if (isAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("trace_call_path"))];
                if (!result.ok) {
                    state.failures.push({
                        address: address,
                        error: (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error),
                    });
                    state.residual.add("Call relationships were unavailable for ".concat(address, "."));
                    return [2 /*return*/, (0, result_js_1.ok)(false)];
                }
                related = (0, hopperValues_js_1.parseRelatedAddresses)(result.value.result, relation, tool);
                if (!related.ok) {
                    state.failures.push({
                        address: address,
                        error: (0, analysisErrorProjection_js_1.projectAnalysisError)(related.error),
                    });
                    state.residual.add("Call relationships were unreadable for ".concat(address, "."));
                    return [2 /*return*/, (0, result_js_1.ok)(false)];
                }
                for (_i = 0, _a = result.value.limitations; _i < _a.length; _i++) {
                    limitation = _a[_i];
                    state.limitations.add(limitation);
                }
                coverage = (_h = result.value.relationshipCoverage) !== null && _h !== void 0 ? _h : {
                    status: "unknown",
                    reason: "Provider did not report relationship coverage.",
                };
                state.relationshipCoverage.set(address, coverage);
                for (_b = 0, _c = "diagnostics" in coverage &&
                    Array.isArray(coverage.diagnostics)
                    ? coverage.diagnostics
                    : []; _b < _c.length; _b++) {
                    diagnostic = _c[_b];
                    state.limitations.add(diagnostic);
                }
                if (coverage.status === "partial")
                    for (_d = 0, _e = coverage.limitations; _d < _e.length; _d++) {
                        limitation = _e[_d];
                        state.residual.add("Call relationships for ".concat(address, " are limited: ").concat(limitation));
                    }
                else if (coverage.status === "unknown")
                    state.residual.add("Call relationship coverage is unknown for ".concat(address, ": ").concat(coverage.reason));
                for (_f = 0, _g = sortedUniqueAddresses(related.value); _f < _g.length; _f++) {
                    relatedAddress = _g[_f];
                    recordEdge(input, state, {
                        address: address,
                        relatedAddress: relatedAddress,
                        discoveryDepth: current.depth + 1,
                    });
                    path = (_k = (_j = state.visited.get(relatedAddress)) === null || _j === void 0 ? void 0 : _j.path) !== null && _k !== void 0 ? _k : __spreadArray(__spreadArray([], current.path, true), [
                        relatedAddress,
                    ], false);
                    if (state.visited.has(relatedAddress)) {
                        if (relatedAddress === input.goal) {
                            state.traversalPath = path;
                            return [2 /*return*/, (0, result_js_1.ok)(true)];
                        }
                        continue;
                    }
                    state.visited.set(relatedAddress, {
                        depth: current.depth + 1,
                        path: path,
                    });
                    if (relatedAddress === input.goal) {
                        state.traversalPath = path;
                        return [2 /*return*/, (0, result_js_1.ok)(true)];
                    }
                    state.queue.push(relatedAddress);
                }
                return [2 /*return*/, (0, result_js_1.ok)(false)];
        }
    });
}); };
var recordEdge = function (input, state, edge) {
    var sourceAddress = input.direction === "forward" ? edge.address : edge.relatedAddress;
    var targetAddress = input.direction === "forward" ? edge.relatedAddress : edge.address;
    var edgeKey = "".concat(sourceAddress, "\0").concat(targetAddress);
    if (state.edges.has(edgeKey))
        return;
    state.edges.set(edgeKey, {
        source_address: sourceAddress,
        target_address: targetAddress,
        discovery_depth: edge.discoveryDepth,
    });
};
var projectTrace = function (input, state) {
    var _a;
    return ({
        start: input.start,
        goal: (_a = input.goal) !== null && _a !== void 0 ? _a : null,
        direction: input.direction,
        goal_status: input.goal === undefined
            ? "not_requested"
            : state.traversalPath.length > 0
                ? "reached"
                : state.residual.size > 0
                    ? "unknown"
                    : "not_reached",
        nodes: __spreadArray([], state.visited.entries(), true).map(function (_a) {
            var address = _a[0], depth = _a[1].depth;
            return ({ address: address, depth: depth });
        })
            .sort(function (left, right) {
            return left.depth - right.depth || compareAddress(left.address, right.address);
        }),
        edges: __spreadArray([], state.edges.values(), true).sort(function (left, right) {
            return left.discovery_depth - right.discovery_depth ||
                compareAddress(left.source_address, right.source_address) ||
                compareAddress(left.target_address, right.target_address);
        }),
        traversal_path: state.traversalPath,
        failures: state.failures,
        traversal: {
            nodes_visited: state.visited.size,
        },
        relationship_coverage: Object.fromEntries(__spreadArray([], state.relationshipCoverage.entries(), true).sort(function (_a, _b) {
            var left = _a[0];
            var right = _b[0];
            return compareAddress(left, right);
        })),
        truncated: state.residual.size > 0,
        residual_unknowns: __spreadArray([], state.residual, true),
        limitations: __spreadArray([
            "Direct provider call relationships may omit unresolved indirect calls."
        ], state.limitations, true),
    });
};
var compareAddress = function (left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
};
var sortedUniqueAddresses = function (addresses) {
    return __spreadArray([], new Set(addresses), true).sort(compareAddress);
};
var isAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
