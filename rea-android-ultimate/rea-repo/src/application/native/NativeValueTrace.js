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
exports.traceNativeValues = void 0;
var hopperValues_js_1 = require("../../domain/hopperValues.js");
var nativeInstruction_js_1 = require("../../domain/native/nativeInstruction.js");
var nativeValueTrace_js_1 = require("../../domain/native/nativeValueTrace.js");
var evidence_js_1 = require("../../domain/evidence.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var result_js_1 = require("../../domain/result.js");
var jsonSerialization_js_1 = require("../../domain/jsonSerialization.js");
var SourceLimitations_js_1 = require("../SourceLimitations.js");
var NODE_PAYLOAD_BYTES = 8 * 1024 * 1024;
/** Compose bounded high-p-code def-use graphs across exactly referenced call destinations. */
var traceNativeValues = function (analysis, parameters, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var input, nodes, edges, procedures, unknowns, sourceLimitations, callBindings, pending, attempted, visited, targetSha256, truncated, decompilations, callSites, bytes, nodeBudgetReached, retainNode, _loop_1, state_1, parametersByProcedure, returnsByProcedure, _i, nodes_1, node, parameters_2, returns, _a, callBindings_1, binding, parameters_3, _b, parameters_1, node, ordinal, _c, _d, node, page, pageIds, result;
    var _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
    return __generator(this, function (_q) {
        switch (_q.label) {
            case 0:
                input = nativeValueTrace_js_1.nativeValueTraceInputSchema.parse(parameters);
                nodes = [];
                edges = [];
                procedures = [];
                unknowns = [];
                sourceLimitations = [];
                callBindings = [];
                pending = [{ procedure: input.procedure, depth: 0 }];
                attempted = new Set();
                visited = new Set();
                truncated = false;
                decompilations = 0;
                callSites = 0;
                bytes = 0;
                nodeBudgetReached = false;
                retainNode = function (value) {
                    if (nodeBudgetReached)
                        return false;
                    if (nodes.length >= input.max_nodes) {
                        truncated = true;
                        nodeBudgetReached = true;
                        return false;
                    }
                    var size = 0;
                    // Reuse bounded JSON encoding to count escapes and UTF-8 expansion
                    // before allocating a complete serialized node that might not fit.
                    for (var _i = 0, _a = (0, jsonSerialization_js_1.jsonParts)(value); _i < _a.length; _i++) {
                        var part = _a[_i];
                        size += Buffer.byteLength(part);
                        if (size > NODE_PAYLOAD_BYTES - bytes) {
                            truncated = true;
                            nodeBudgetReached = true;
                            return false;
                        }
                    }
                    bytes += size;
                    nodes.push(value);
                    return true;
                };
                _loop_1 = function () {
                    var next, execution, parsed, dossier, address, evidence, evidenceId, flow, ids, operationIds, parameterIds, qualified, _r, _s, operation, node, _t, _u, parameter, parameterId, localId, suffix, id, _v, _w, use, source, _x, _y, edge, _loop_2, _z, _0, operation, state_2;
                    return __generator(this, function (_1) {
                        switch (_1.label) {
                            case 0:
                                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                                    return [2 /*return*/, { value: (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("trace_native_values")) }];
                                next = pending.shift();
                                if (next === undefined ||
                                    attempted.has(next.procedure) ||
                                    visited.has(next.procedure))
                                    return [2 /*return*/, "continue"];
                                if (decompilations >= input.max_functions) {
                                    truncated = true;
                                    unknowns.push({
                                        procedure: next.procedure,
                                        address: null,
                                        reason: "decompilation budget reached",
                                    });
                                    return [2 /*return*/, "break"];
                                }
                                // An exact selector is attempted once per trace, even on failure. Only
                                // successful dossiers establish canonical procedure identity in visited.
                                attempted.add(next.procedure);
                                return [4 /*yield*/, analysis.execute("analyze_function", { procedure: next.procedure }, __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), (next.depth > 0 ? { selectorOrigin: "provider" } : {})))];
                            case 1:
                                execution = _1.sent();
                                decompilations++;
                                if (!execution.ok) {
                                    if (execution.error._tag === "AnalysisCancelledError")
                                        return [2 /*return*/, { value: (0, result_js_1.err)(execution.error) }];
                                    unknowns.push({
                                        procedure: next.procedure,
                                        address: null,
                                        reason: execution.error.message,
                                    });
                                    return [2 /*return*/, "continue"];
                                }
                                parsed = hopperValues_js_1.functionDossierSchema.safeParse(execution.value.result);
                                if (!parsed.success || execution.value.subject === null)
                                    return [2 /*return*/, { value: (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("trace_native_values", "Function dossier lacks validated facts or artifact identity")) }];
                                dossier = parsed.data;
                                address = dossier.procedure.address;
                                if (visited.has(address))
                                    return [2 /*return*/, "continue"];
                                visited.add(next.procedure);
                                visited.add(address);
                                targetSha256 !== null && targetSha256 !== void 0 ? targetSha256 : (targetSha256 = execution.value.subject.sha256);
                                if (execution.value.subject.sha256 !== targetSha256)
                                    return [2 /*return*/, { value: (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("trace_native_values", "Cross-function target digest mismatch")) }];
                                evidence = (0, evidence_js_1.createEvidence)(execution.value.subject, execution.value.provider, __assign({ operation: "analyze_function", parameters: { procedure: next.procedure }, result: execution.value.result, rawResult: execution.value.rawResult, limitations: execution.value.limitations, locations: execution.value.locations }, (execution.value.analysisProfile === undefined
                                    ? {}
                                    : { analysisProfile: execution.value.analysisProfile })));
                                evidenceId = evidence.evidence_id;
                                procedures.push({
                                    address: address,
                                    depth: next.depth,
                                    evidence_id: evidenceId,
                                    provider: execution.value.provider.id,
                                    analysis_profile_digest: (_f = (_e = execution.value.analysisProfile) === null || _e === void 0 ? void 0 : _e.digest) !== null && _f !== void 0 ? _f : null,
                                });
                                flow = dossier.native_value_flow;
                                if (flow === null || !flow.available) {
                                    unknowns.push({
                                        procedure: address,
                                        address: null,
                                        reason: (_g = flow === null || flow === void 0 ? void 0 : flow.reason) !== null && _g !== void 0 ? _g : "Provider has no native def-use model",
                                    });
                                    return [2 /*return*/, "continue"];
                                }
                                if (flow.truncated) {
                                    truncated = true;
                                    unknowns.push({
                                        procedure: address,
                                        address: null,
                                        reason: "Provider p-code was truncated",
                                    });
                                }
                                ids = new Set();
                                operationIds = new Set(flow.operations.map(function (_a) {
                                    var id = _a.id;
                                    return id;
                                }));
                                parameterIds = new Map();
                                qualified = function (id) { return "".concat(address, "/").concat(id); };
                                for (_r = 0, _s = flow.operations; _r < _s.length; _r++) {
                                    operation = _s[_r];
                                    if (operation.block_membership === "detached" ||
                                        (operation.block_membership === "unavailable" && operation.is_dead))
                                        continue;
                                    node = {
                                        id: qualified(operation.id),
                                        procedure: address,
                                        evidence_id: evidenceId,
                                        operation: operation,
                                        kind: "operation",
                                        parameter: null,
                                    };
                                    if (!retainNode(node))
                                        break;
                                    ids.add(operation.id);
                                }
                                for (_t = 0, _u = flow.parameters; _t < _u.length; _t++) {
                                    parameter = _u[_t];
                                    parameterId = "parameter:".concat(parameter.ordinal);
                                    localId = parameterId;
                                    for (suffix = 1; operationIds.has(localId); suffix++)
                                        localId = "".concat(parameterId, "#").concat(suffix);
                                    id = qualified(localId);
                                    if (!retainNode({
                                        id: id,
                                        procedure: address,
                                        evidence_id: evidenceId,
                                        kind: "parameter",
                                        operation: null,
                                        parameter: parameter,
                                    }))
                                        break;
                                    parameterIds.set(parameter.ordinal, id);
                                }
                                for (_v = 0, _w = flow.parameter_uses; _v < _w.length; _v++) {
                                    use = _w[_v];
                                    source = parameterIds.get(use.ordinal);
                                    if (!ids.has(use.use) || source === undefined)
                                        continue;
                                    if (edges.length >= input.max_edges) {
                                        truncated = true;
                                        break;
                                    }
                                    edges.push({
                                        source: source,
                                        target: qualified(use.use),
                                        input_index: use.input_index,
                                        kind: "parameter-use",
                                        status: "derived",
                                        evidence_id: evidenceId,
                                    });
                                }
                                for (_x = 0, _y = flow.def_use; _x < _y.length; _x++) {
                                    edge = _y[_x];
                                    if (!ids.has(edge.definition) || !ids.has(edge.use))
                                        continue;
                                    if (edges.length >= input.max_edges) {
                                        truncated = true;
                                        break;
                                    }
                                    edges.push({
                                        source: qualified(edge.definition),
                                        target: qualified(edge.use),
                                        input_index: edge.input_index,
                                        kind: "def-use",
                                        status: "derived",
                                        evidence_id: evidenceId,
                                    });
                                }
                                _loop_2 = function (operation) {
                                    var resolved, targets, _2, _3, target, destination;
                                    return __generator(this, function (_4) {
                                        switch (_4.label) {
                                            case 0:
                                                if (!ids.has(operation.id) ||
                                                    !["CALL", "CALLIND"].includes(operation.opcode))
                                                    return [2 /*return*/, "continue"];
                                                if (callSites >= input.max_call_sites) {
                                                    truncated = true;
                                                    unknowns.push({
                                                        procedure: address,
                                                        address: operation.address,
                                                        reason: "Call-site resolution budget reached",
                                                    });
                                                    return [2 /*return*/, "break"];
                                                }
                                                callSites++;
                                                return [4 /*yield*/, analysis.execute("resolve_native_call_targets", { address: operation.address }, signal === undefined ? {} : { signal: signal })];
                                            case 1:
                                                resolved = _4.sent();
                                                if (!resolved.ok) {
                                                    if (resolved.error._tag === "AnalysisCancelledError")
                                                        return [2 /*return*/, { value: (0, result_js_1.err)(resolved.error) }];
                                                    unknowns.push({
                                                        procedure: address,
                                                        address: operation.address,
                                                        reason: resolved.error.message,
                                                    });
                                                    return [2 /*return*/, "continue"];
                                                }
                                                targets = nativeInstruction_js_1.nativeCallTargetsSchema.safeParse(resolved.value.result);
                                                if (!targets.success)
                                                    return [2 /*return*/, { value: (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("resolve_native_call_targets", "Invalid static call resolution")) }];
                                                sourceLimitations.push.apply(sourceLimitations, targets.data.limitations.map(function (limitation) { return ({
                                                    provider: resolved.value.provider,
                                                    operation: "resolve_native_call_targets",
                                                    limitation: limitation,
                                                }); }));
                                                if (targets.data.targets.length === 0)
                                                    unknowns.push({
                                                        procedure: address,
                                                        address: operation.address,
                                                        reason: "Call target ".concat(targets.data.status),
                                                    });
                                                for (_2 = 0, _3 = targets.data.targets; _2 < _3.length; _2++) {
                                                    target = _3[_2];
                                                    if (edges.length >= input.max_edges) {
                                                        truncated = true;
                                                        break;
                                                    }
                                                    destination = (_h = target.procedure) !== null && _h !== void 0 ? _h : target.address;
                                                    edges.push({
                                                        source: qualified(operation.id),
                                                        target: destination,
                                                        input_index: null,
                                                        kind: "call",
                                                        status: target.status,
                                                        evidence_id: evidenceId,
                                                    });
                                                    if (target.status !== "candidate")
                                                        callBindings.push({
                                                            caller: address,
                                                            callee: destination,
                                                            call: qualified(operation.id),
                                                            argument_count: Math.max(0, operation.inputs.length - 1),
                                                            output: operation.output !== null,
                                                            evidence_id: evidenceId,
                                                        });
                                                    if (next.depth < input.max_depth && target.status !== "candidate")
                                                        pending.push({ procedure: destination, depth: next.depth + 1 });
                                                    else if (!visited.has(destination)) {
                                                        truncated = true;
                                                        unknowns.push({
                                                            procedure: address,
                                                            address: operation.address,
                                                            reason: target.status === "candidate"
                                                                ? "Ambiguous call candidates were not traversed"
                                                                : "Call depth budget reached",
                                                        });
                                                    }
                                                }
                                                return [2 /*return*/];
                                        }
                                    });
                                };
                                _z = 0, _0 = flow.operations;
                                _1.label = 2;
                            case 2:
                                if (!(_z < _0.length)) return [3 /*break*/, 5];
                                operation = _0[_z];
                                return [5 /*yield**/, _loop_2(operation)];
                            case 3:
                                state_2 = _1.sent();
                                if (typeof state_2 === "object")
                                    return [2 /*return*/, state_2];
                                if (state_2 === "break")
                                    return [3 /*break*/, 5];
                                _1.label = 4;
                            case 4:
                                _z++;
                                return [3 /*break*/, 2];
                            case 5:
                                if (truncated &&
                                    (nodeBudgetReached ||
                                        nodes.length >= input.max_nodes ||
                                        edges.length >= input.max_edges ||
                                        bytes >= NODE_PAYLOAD_BYTES))
                                    return [2 /*return*/, "break"];
                                return [2 /*return*/];
                        }
                    });
                };
                _q.label = 1;
            case 1:
                if (!(pending.length > 0)) return [3 /*break*/, 3];
                return [5 /*yield**/, _loop_1()];
            case 2:
                state_1 = _q.sent();
                if (typeof state_1 === "object")
                    return [2 /*return*/, state_1.value];
                if (state_1 === "break")
                    return [3 /*break*/, 3];
                return [3 /*break*/, 1];
            case 3:
                if (targetSha256 === undefined)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("trace_native_values", "No seed function could be analyzed"))];
                parametersByProcedure = new Map();
                returnsByProcedure = new Map();
                for (_i = 0, nodes_1 = nodes; _i < nodes_1.length; _i++) {
                    node = nodes_1[_i];
                    if (node.kind === "parameter") {
                        parameters_2 = (_j = parametersByProcedure.get(node.procedure)) !== null && _j !== void 0 ? _j : [];
                        parameters_2.push(node);
                        parametersByProcedure.set(node.procedure, parameters_2);
                    }
                    else if (((_k = node.operation) === null || _k === void 0 ? void 0 : _k.opcode) === "RETURN" &&
                        node.operation.inputs.length > 1) {
                        returns = (_l = returnsByProcedure.get(node.procedure)) !== null && _l !== void 0 ? _l : [];
                        returns.push(node);
                        returnsByProcedure.set(node.procedure, returns);
                    }
                }
                for (_a = 0, callBindings_1 = callBindings; _a < callBindings_1.length; _a++) {
                    binding = callBindings_1[_a];
                    parameters_3 = (_m = parametersByProcedure.get(binding.callee)) !== null && _m !== void 0 ? _m : [];
                    if (parameters_3.length === 0)
                        unknowns.push({
                            procedure: binding.caller,
                            address: null,
                            reason: "Parameter bindings for ".concat(binding.callee, " are unavailable or omitted"),
                        });
                    for (_b = 0, parameters_1 = parameters_3; _b < parameters_1.length; _b++) {
                        node = parameters_1[_b];
                        ordinal = (_o = node.parameter) === null || _o === void 0 ? void 0 : _o.ordinal;
                        if (ordinal === undefined || ordinal >= binding.argument_count) {
                            unknowns.push({
                                procedure: binding.caller,
                                address: null,
                                reason: "Argument ".concat(ordinal !== null && ordinal !== void 0 ? ordinal : "unknown", " for ").concat(binding.callee, " was not recovered"),
                            });
                            continue;
                        }
                        if (edges.length >= input.max_edges) {
                            truncated = true;
                            break;
                        }
                        edges.push({
                            source: binding.call,
                            target: node.id,
                            input_index: ordinal + 1,
                            kind: "argument-binding",
                            status: "derived",
                            evidence_id: binding.evidence_id,
                        });
                    }
                    if (binding.output)
                        for (_c = 0, _d = (_p = returnsByProcedure.get(binding.callee)) !== null && _p !== void 0 ? _p : []; _c < _d.length; _c++) {
                            node = _d[_c];
                            if (edges.length >= input.max_edges) {
                                truncated = true;
                                break;
                            }
                            edges.push({
                                source: node.id,
                                target: binding.call,
                                input_index: 1,
                                kind: "return-binding",
                                status: "derived",
                                evidence_id: node.evidence_id,
                            });
                        }
                }
                page = nodes.slice(input.offset, input.offset + input.limit);
                pageIds = new Set(page.map(function (_a) {
                    var id = _a.id;
                    return id;
                }));
                result = nativeValueTrace_js_1.nativeValueTraceSchema.parse({
                    seed: input.procedure,
                    target_sha256: targetSha256,
                    nodes: page,
                    edges: edges.filter(function (_a) {
                        var source = _a.source;
                        return pageIds.has(source);
                    }),
                    procedures: procedures,
                    unknowns: unknowns,
                    total_nodes: nodes.length,
                    total_edges: edges.length,
                    decompilations: decompilations,
                    next_offset: input.offset + page.length < nodes.length
                        ? input.offset + page.length
                        : null,
                    truncated: truncated || page.length !== nodes.length,
                    limitations: __spreadArray([
                        "Static decompiler def-use graphs cover recovered block members; when membership is unavailable they exclude operations marked dead. Logical CALL argument positions bind to recovered HighParam ordinals and RETURN values bind to recovered CALL outputs; these are decompiler-derived dependencies, not original source or runtime observations. Missing parameters, variadic arguments and alias dependencies remain unknown.",
                        "LOAD and STORE are memory operations; object fields, persistent state and RNG semantics are not inferred from names or pseudocode.",
                        "Traversal caps depth, decompilations, call-site resolutions, nodes, edges and node payloads (8 MiB). Complete serialized output is bounded to 32 MiB. Pagination reruns analysis and returns edges whose source is on the node page; endpoints outside the page retain stable identities."
                    ], (0, SourceLimitations_js_1.renderSourceLimitations)(sourceLimitations), true),
                });
                if (Buffer.byteLength(JSON.stringify(result)) > 32 * 1024 * 1024)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("trace_native_values", "Graph output exceeds 32 MiB; lower max_nodes, max_edges or page limit"))];
                return [2 /*return*/, (0, result_js_1.ok)(result)];
        }
    });
}); };
exports.traceNativeValues = traceNativeValues;
