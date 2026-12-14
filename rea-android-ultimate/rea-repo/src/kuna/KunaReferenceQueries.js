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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _KunaReferenceQueries_instances, _KunaReferenceQueries_graph, _KunaReferenceQueries_graphFailure, _KunaReferenceQueries_pendingGraph, _KunaReferenceQueries_xrefs, _KunaReferenceQueries_pendingXrefs, _KunaReferenceQueries_xrefBytes, _KunaReferenceQueries_loadGraph, _KunaReferenceQueries_relationships, _KunaReferenceQueries_source, _KunaReferenceQueries_cache, _KunaReferenceQueries_parsed;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaReferenceQueries = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var KunaReferenceFiles_js_1 = require("./KunaReferenceFiles.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
var KunaUnavailable_js_1 = require("./KunaUnavailable.js");
/** Charge raw JSON bytes conservatively; retained projections are smaller. */
var XREF_CACHE_BYTES = 16 * 1024 * 1024;
/** Also bound metadata for empty results and queued native queries. */
var XREF_CACHE_ENTRIES = 128;
var PENDING_XREF_QUERIES = 8;
/** Lazy session facts, shared producers and bounded exact-address xref reuse. */
var KunaReferenceQueries = /** @class */ (function () {
    function KunaReferenceQueries(work) {
        _KunaReferenceQueries_instances.add(this);
        this.work = work;
        _KunaReferenceQueries_graph.set(this, void 0);
        /** Deterministic buffer failures belong to the same session as its graph. */
        _KunaReferenceQueries_graphFailure.set(this, void 0);
        _KunaReferenceQueries_pendingGraph.set(this, void 0);
        _KunaReferenceQueries_xrefs.set(this, new Map());
        _KunaReferenceQueries_pendingXrefs.set(this, new Map());
        _KunaReferenceQueries_xrefBytes.set(this, 0);
    }
    KunaReferenceQueries.prototype.relationships = function (installation, address, operation, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var graph;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaReferenceQueries_instances, "m", _KunaReferenceQueries_loadGraph).call(this, installation, operation, signal)];
                    case 1:
                        graph = _a.sent();
                        return [2 /*return*/, graph.ok
                                ? __classPrivateFieldGet(this, _KunaReferenceQueries_instances, "m", _KunaReferenceQueries_relationships).call(this, graph.value, address, operation)
                                : graph];
                }
            });
        });
    };
    /** Only a validated graph can establish that an inventory-missing entry exists. */
    KunaReferenceQueries.prototype.functionAt = function (installation, address, operation, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var graph, node;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaReferenceQueries_instances, "m", _KunaReferenceQueries_loadGraph).call(this, installation, operation, signal)];
                    case 1:
                        graph = _a.sent();
                        if (!graph.ok)
                            return [2 /*return*/, graph];
                        node = graph.value.nodes.get(address);
                        return [2 /*return*/, (0, result_js_1.ok)(node === undefined
                                ? undefined
                                : {
                                    address: node.address,
                                    source: __classPrivateFieldGet(this, _KunaReferenceQueries_instances, "m", _KunaReferenceQueries_source).call(this, graph.value, node),
                                })];
                }
            });
        });
    };
    KunaReferenceQueries.prototype.incoming = function (installation, address, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var cached, pending, retired, current_1, release;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        cached = __classPrivateFieldGet(this, _KunaReferenceQueries_xrefs, "f").get(address);
                        if (cached !== undefined) {
                            __classPrivateFieldGet(this, _KunaReferenceQueries_xrefs, "f").delete(address);
                            __classPrivateFieldGet(this, _KunaReferenceQueries_xrefs, "f").set(address, cached);
                            return [2 /*return*/, (0, result_js_1.ok)(cached)];
                        }
                        pending = __classPrivateFieldGet(this, _KunaReferenceQueries_pendingXrefs, "f").get(address);
                        if (!((pending === null || pending === void 0 ? void 0 : pending.controller.signal.aborted) === true)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.work.wait(pending, signal, "xrefs")];
                    case 1:
                        retired = _a.sent();
                        if (!retired.ok && !(retired.error instanceof analysisErrorCore_js_1.AnalysisCancelledError))
                            return [2 /*return*/, retired];
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("xrefs"))];
                        return [2 /*return*/, this.incoming(installation, address, signal)];
                    case 2:
                        if (pending === undefined) {
                            if (__classPrivateFieldGet(this, _KunaReferenceQueries_pendingXrefs, "f").size >= PENDING_XREF_QUERIES)
                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError("xrefs", "capacity", "The session's native reference-query queue is full; await an existing query before starting another.", { limit_queries: PENDING_XREF_QUERIES }))];
                            pending = this.work.start(function (producerSignal) { return __awaiter(_this, void 0, void 0, function () {
                                var run;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, this.work.run({
                                                installation: installation,
                                                operation: "xrefs",
                                                arguments: function (input) { return ["xrefs", input, "--to", address, "--json"]; },
                                                timeoutMs: installation.configuration.projectTimeoutMs,
                                                outputBytes: KunaReferenceFiles_js_1.KUNA_XREF_OUTPUT_BYTES,
                                                signal: producerSignal,
                                            })];
                                        case 1:
                                            run = _a.sent();
                                            if (!run.ok)
                                                return [2 /*return*/, run];
                                            return [2 /*return*/, __classPrivateFieldGet(this, _KunaReferenceQueries_instances, "m", _KunaReferenceQueries_parsed).call(this, (0, KunaReferenceFiles_js_1.parseKunaIncomingReferences)(run.value.stdout.text, run.value.input, address), "incoming references")];
                                    }
                                });
                            }); }, function (value) { return __classPrivateFieldGet(_this, _KunaReferenceQueries_instances, "m", _KunaReferenceQueries_cache).call(_this, address, value); });
                            __classPrivateFieldGet(this, _KunaReferenceQueries_pendingXrefs, "f").set(address, pending);
                            current_1 = pending;
                            release = function () {
                                if (__classPrivateFieldGet(_this, _KunaReferenceQueries_pendingXrefs, "f").get(address) === current_1)
                                    __classPrivateFieldGet(_this, _KunaReferenceQueries_pendingXrefs, "f").delete(address);
                            };
                            void pending.promise.then(release, release);
                        }
                        return [2 /*return*/, this.work.wait(pending, signal, "xrefs")];
                }
            });
        });
    };
    /** Release parsed facts after the session has drained all owned producers. */
    KunaReferenceQueries.prototype.clear = function () {
        __classPrivateFieldSet(this, _KunaReferenceQueries_graph, undefined, "f");
        __classPrivateFieldSet(this, _KunaReferenceQueries_graphFailure, undefined, "f");
        __classPrivateFieldSet(this, _KunaReferenceQueries_pendingGraph, undefined, "f");
        __classPrivateFieldGet(this, _KunaReferenceQueries_xrefs, "f").clear();
        __classPrivateFieldGet(this, _KunaReferenceQueries_pendingXrefs, "f").clear();
        __classPrivateFieldSet(this, _KunaReferenceQueries_xrefBytes, 0, "f");
    };
    return KunaReferenceQueries;
}());
exports.KunaReferenceQueries = KunaReferenceQueries;
_KunaReferenceQueries_graph = new WeakMap(), _KunaReferenceQueries_graphFailure = new WeakMap(), _KunaReferenceQueries_pendingGraph = new WeakMap(), _KunaReferenceQueries_xrefs = new WeakMap(), _KunaReferenceQueries_pendingXrefs = new WeakMap(), _KunaReferenceQueries_xrefBytes = new WeakMap(), _KunaReferenceQueries_instances = new WeakSet(), _KunaReferenceQueries_loadGraph = function _KunaReferenceQueries_loadGraph(installation, operation, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var retired, pending_1, release;
        var _this = this;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _KunaReferenceQueries_graphFailure, "f") !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _KunaReferenceQueries_graphFailure, "f"))];
                    if (!(__classPrivateFieldGet(this, _KunaReferenceQueries_graph, "f") === undefined)) return [3 /*break*/, 3];
                    if (!(((_a = __classPrivateFieldGet(this, _KunaReferenceQueries_pendingGraph, "f")) === null || _a === void 0 ? void 0 : _a.controller.signal.aborted) === true)) return [3 /*break*/, 2];
                    return [4 /*yield*/, this.work.wait(__classPrivateFieldGet(this, _KunaReferenceQueries_pendingGraph, "f"), signal, operation)];
                case 1:
                    retired = _b.sent();
                    if (!retired.ok && !(retired.error instanceof analysisErrorCore_js_1.AnalysisCancelledError))
                        return [2 /*return*/, retired];
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    return [2 /*return*/, __classPrivateFieldGet(this, _KunaReferenceQueries_instances, "m", _KunaReferenceQueries_loadGraph).call(this, installation, operation, signal)];
                case 2:
                    if (__classPrivateFieldGet(this, _KunaReferenceQueries_pendingGraph, "f") === undefined) {
                        pending_1 = this.work.start(function (producerSignal) {
                            return _this.work.scan({
                                installation: installation,
                                operation: "kuna:call-graph",
                                arguments: function (input) { return [
                                    "decompile-graph",
                                    input,
                                    "--functions",
                                    "",
                                ]; },
                                timeoutMs: installation.configuration.projectTimeoutMs,
                            }, new KunaReferenceFiles_js_1.KunaCallGraphReader(), producerSignal, function (failure) {
                                __classPrivateFieldSet(_this, _KunaReferenceQueries_graphFailure, failure, "f");
                            });
                        }, function (value) {
                            __classPrivateFieldSet(_this, _KunaReferenceQueries_graph, value, "f");
                        });
                        __classPrivateFieldSet(this, _KunaReferenceQueries_pendingGraph, pending_1, "f");
                        release = function () {
                            if (__classPrivateFieldGet(_this, _KunaReferenceQueries_pendingGraph, "f") === pending_1)
                                __classPrivateFieldSet(_this, _KunaReferenceQueries_pendingGraph, undefined, "f");
                        };
                        void pending_1.promise.then(release, release);
                    }
                    return [2 /*return*/, this.work.wait(__classPrivateFieldGet(this, _KunaReferenceQueries_pendingGraph, "f"), signal, operation)];
                case 3: return [2 /*return*/, (0, result_js_1.ok)(__classPrivateFieldGet(this, _KunaReferenceQueries_graph, "f"))];
            }
        });
    });
}, _KunaReferenceQueries_relationships = function _KunaReferenceQueries_relationships(graph, address, operation) {
    var _a, _b;
    var node = graph.nodes.get(address);
    if (node === undefined)
        return (0, result_js_1.err)((0, KunaUnavailable_js_1.kunaUnavailable)(operation, "Kuna's graph has no function node at ".concat(address, "; its relationships are unknown.")));
    var identities = function (addresses) {
        return addresses.map(function (entryAddress) {
            var entry = graph.nodes.get(entryAddress); // The parser proved both endpoints.
            return {
                address: entry.address,
                name: entry.name,
                classification: null,
                body: {
                    available: false,
                    reason: "Kuna's graph reports no observed body ranges.",
                },
            };
        });
    };
    return (0, result_js_1.ok)({
        callers: identities((_a = graph.callers.get(address)) !== null && _a !== void 0 ? _a : []),
        callees: identities((_b = graph.callees.get(address)) !== null && _b !== void 0 ? _b : []),
        callersCoverage: graph.hasIndirectCalls
            ? {
                status: "partial",
                limited_directions: ["callers"],
                limitations: [
                    "Kuna reports unresolved indirect calls in the image; additional callers cannot be excluded.",
                ],
            }
            : { status: "complete" },
        calleesCoverage: node.hasIndirectCalls
            ? {
                status: "partial",
                limited_directions: ["callees"],
                limitations: [
                    "Kuna reports indirect calls in this function without every target; additional callees remain unknown.",
                ],
            }
            : { status: "complete" },
        source: __classPrivateFieldGet(this, _KunaReferenceQueries_instances, "m", _KunaReferenceQueries_source).call(this, graph, node),
    });
}, _KunaReferenceQueries_source = function _KunaReferenceQueries_source(graph, node) {
    return {
        kind: "kuna-call-graph",
        schema_version: 4,
        sha256: graph.sha256,
        bytes: graph.bytes,
        functions: graph.nodes.size,
        edges: graph.edgeCount,
        has_indirect_calls: graph.hasIndirectCalls,
        function: {
            address: node.address,
            has_indirect_calls: node.hasIndirectCalls,
            forwards_to: node.forwardsTo,
            forwarding_target_in_graph: node.forwardsTo === null ? null : graph.nodes.has(node.forwardsTo),
        },
    };
}, _KunaReferenceQueries_cache = function _KunaReferenceQueries_cache(address, value) {
    __classPrivateFieldGet(this, _KunaReferenceQueries_xrefs, "f").set(address, value);
    __classPrivateFieldSet(this, _KunaReferenceQueries_xrefBytes, __classPrivateFieldGet(this, _KunaReferenceQueries_xrefBytes, "f") + (value.bytes + 256), "f");
    while (__classPrivateFieldGet(this, _KunaReferenceQueries_xrefBytes, "f") > XREF_CACHE_BYTES ||
        __classPrivateFieldGet(this, _KunaReferenceQueries_xrefs, "f").size > XREF_CACHE_ENTRIES) {
        var oldest = __classPrivateFieldGet(this, _KunaReferenceQueries_xrefs, "f").entries().next().value;
        if (oldest === undefined)
            break;
        __classPrivateFieldGet(this, _KunaReferenceQueries_xrefs, "f").delete(oldest[0]);
        __classPrivateFieldSet(this, _KunaReferenceQueries_xrefBytes, __classPrivateFieldGet(this, _KunaReferenceQueries_xrefBytes, "f") - (oldest[1].bytes + 256), "f");
    }
}, _KunaReferenceQueries_parsed = function _KunaReferenceQueries_parsed(parsed, label) {
    return parsed.ok
        ? parsed
        : (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, "kuna:references", {
            userMessage: "Kuna's ".concat(label, " cannot be used: ").concat(parsed.error),
        }));
};
