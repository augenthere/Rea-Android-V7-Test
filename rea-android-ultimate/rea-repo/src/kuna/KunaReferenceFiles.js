"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _KunaCallGraphReader_instances, _KunaCallGraphReader_nodes, _KunaCallGraphReader_targets, _KunaCallGraphReader_orders, _KunaCallGraphReader_callers, _KunaCallGraphReader_callees, _KunaCallGraphReader_edgeCount, _KunaCallGraphReader_hasIndirectCalls, _KunaCallGraphReader_index, _KunaCallGraphReader_invalidEdges;
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseKunaIncomingReferences = exports.KunaCallGraphReader = exports.KUNA_XREF_OUTPUT_BYTES = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var result_js_1 = require("../domain/result.js");
var KunaAddress_js_1 = require("./KunaAddress.js");
var KunaJson_js_1 = require("./KunaJson.js");
var KunaJsonStream_js_1 = require("./KunaJsonStream.js");
/** The raw xref budget also bounds its materialized rows. */
exports.KUNA_XREF_OUTPUT_BYTES = 16 * 1024 * 1024;
var addressKeys = new Set(["address", "from_address", "to_address"]);
var address = zod_1.z.string().regex(/^0x(?:0|[1-9a-f][0-9a-f]{0,15})$/u);
var count = zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
var kind = zod_1.z.enum(["call", "jump", "data", "read", "write"]);
var graphHeader = zod_1.z.object({
    schemaVersion: zod_1.z.literal(4),
    binary: zod_1.z.object({
        sourcePath: zod_1.z.string(),
        functionCount: count,
        edgeCount: count,
    }),
});
var graphNode = zod_1.z.object({
    address: address,
    name: zod_1.z.string().min(1),
    kind: zod_1.z.string().min(1),
    hasIndirectCalls: zod_1.z.boolean(),
    forwardsTo: address.nullable(),
    codeC: zod_1.z.null(),
    assembly: zod_1.z.null(),
    error: zod_1.z.null(),
});
var graphEdge = zod_1.z.object({
    callerAddress: address,
    calleeAddress: address,
    kind: kind,
    calleeOrder: count,
});
var fieldsOf = function (schema, excluded) {
    return new Set(Object.keys(schema.shape).filter(function (key) { return !excluded.includes(key); }));
};
var GRAPH_DOCUMENT = {
    header: new Set(["schemaVersion"]),
    sections: new Map([
        ["binary", new Set(Object.keys(graphHeader.shape.binary.shape))],
    ]),
    rows: new Map([
        [
            "functions",
            {
                fields: fieldsOf(graphNode, [
                    "address",
                    "forwardsTo",
                    "codeC",
                    "assembly",
                    "error",
                ]),
                addresses: new Set(["address", "forwardsTo"]),
                empty: new Set(),
                // `--functions ''` requests no bodies; one is refused unassembled.
                nulls: new Set(["codeC", "assembly", "error"]),
            },
        ],
        [
            "edges",
            {
                fields: fieldsOf(graphEdge, ["callerAddress", "calleeAddress"]),
                addresses: new Set(["callerAddress", "calleeAddress"]),
                empty: new Set(),
                nulls: new Set(),
            },
        ],
    ]),
};
/**
 * Validates `kuna decompile-graph --functions ''` as Kuna writes it and
 * retains only the facts call queries use.
 */
var KunaCallGraphReader = /** @class */ (function (_super) {
    __extends(KunaCallGraphReader, _super);
    function KunaCallGraphReader() {
        var _this = _super.call(this, "kuna:call-graph", "Kuna's call graph", GRAPH_DOCUMENT) || this;
        _KunaCallGraphReader_instances.add(_this);
        _KunaCallGraphReader_nodes.set(_this, new Map());
        /** Callees of every edge by caller, which also detects repeated edges. */
        _KunaCallGraphReader_targets.set(_this, new Map());
        /** Callee orders by caller; each caller's must be 0..n-1. */
        _KunaCallGraphReader_orders.set(_this, new Map());
        _KunaCallGraphReader_callers.set(_this, new Map());
        _KunaCallGraphReader_callees.set(_this, new Map());
        _KunaCallGraphReader_edgeCount.set(_this, 0);
        _KunaCallGraphReader_hasIndirectCalls.set(_this, false);
        return _this;
    }
    KunaCallGraphReader.prototype.finish = function (input) {
        var completed = this.complete();
        if (!completed.ok)
            return completed;
        var header = graphHeader.safeParse(completed.value.header);
        if (!header.success)
            return (0, result_js_1.err)(this.unusable("the graph header is not Kuna's schema 4"));
        if (header.data.binary.sourcePath !== input)
            return (0, result_js_1.err)(this.unusable("graph names a different input"));
        if (header.data.binary.functionCount !== __classPrivateFieldGet(this, _KunaCallGraphReader_nodes, "f").size ||
            header.data.binary.edgeCount !== __classPrivateFieldGet(this, _KunaCallGraphReader_edgeCount, "f"))
            return (0, result_js_1.err)(this.unusable("graph counts disagree with examined rows"));
        var invalid = __classPrivateFieldGet(this, _KunaCallGraphReader_instances, "m", _KunaCallGraphReader_invalidEdges).call(this);
        // These indexes only validate edges; queries never read them.
        __classPrivateFieldGet(this, _KunaCallGraphReader_targets, "f").clear();
        __classPrivateFieldGet(this, _KunaCallGraphReader_orders, "f").clear();
        if (invalid !== undefined)
            return (0, result_js_1.err)(this.unusable(invalid));
        for (var _i = 0, _a = [__classPrivateFieldGet(this, _KunaCallGraphReader_callers, "f"), __classPrivateFieldGet(this, _KunaCallGraphReader_callees, "f")]; _i < _a.length; _i++) {
            var index = _a[_i];
            for (var _b = 0, _c = index.values(); _b < _c.length; _b++) {
                var list = _c[_b];
                list.sort(KunaAddress_js_1.compareKunaAddresses);
            }
        }
        return (0, result_js_1.ok)({
            nodes: __classPrivateFieldGet(this, _KunaCallGraphReader_nodes, "f"),
            callers: __classPrivateFieldGet(this, _KunaCallGraphReader_callers, "f"),
            callees: __classPrivateFieldGet(this, _KunaCallGraphReader_callees, "f"),
            edgeCount: __classPrivateFieldGet(this, _KunaCallGraphReader_edgeCount, "f"),
            hasIndirectCalls: __classPrivateFieldGet(this, _KunaCallGraphReader_hasIndirectCalls, "f"),
            bytes: completed.value.bytes,
            sha256: completed.value.sha256,
        });
    };
    KunaCallGraphReader.prototype.acceptRow = function (member, fields) {
        if (member === "edges") {
            __classPrivateFieldGet(this, _KunaCallGraphReader_instances, "m", _KunaCallGraphReader_index).call(this, (0, KunaJsonStream_js_1.parseKunaRow)(graphEdge, "graph edge", fields));
            return;
        }
        var node = (0, KunaJsonStream_js_1.parseKunaRow)(graphNode, "graph function", fields);
        if (__classPrivateFieldGet(this, _KunaCallGraphReader_nodes, "f").has(node.address))
            throw new Error("graph repeats a function address");
        __classPrivateFieldGet(this, _KunaCallGraphReader_nodes, "f").set(node.address, node);
        __classPrivateFieldSet(this, _KunaCallGraphReader_hasIndirectCalls, __classPrivateFieldGet(this, _KunaCallGraphReader_hasIndirectCalls, "f") || node.hasIndirectCalls, "f");
    };
    KunaCallGraphReader.prototype.discardRows = function () {
        for (var _i = 0, _a = [
            __classPrivateFieldGet(this, _KunaCallGraphReader_nodes, "f"),
            __classPrivateFieldGet(this, _KunaCallGraphReader_targets, "f"),
            __classPrivateFieldGet(this, _KunaCallGraphReader_orders, "f"),
            __classPrivateFieldGet(this, _KunaCallGraphReader_callers, "f"),
            __classPrivateFieldGet(this, _KunaCallGraphReader_callees, "f"),
        ]; _i < _a.length; _i++) {
            var index = _a[_i];
            index.clear();
        }
    };
    return KunaCallGraphReader;
}(KunaJsonStream_js_1.KunaJsonDocumentReader));
exports.KunaCallGraphReader = KunaCallGraphReader;
_KunaCallGraphReader_nodes = new WeakMap(), _KunaCallGraphReader_targets = new WeakMap(), _KunaCallGraphReader_orders = new WeakMap(), _KunaCallGraphReader_callers = new WeakMap(), _KunaCallGraphReader_callees = new WeakMap(), _KunaCallGraphReader_edgeCount = new WeakMap(), _KunaCallGraphReader_hasIndirectCalls = new WeakMap(), _KunaCallGraphReader_instances = new WeakSet(), _KunaCallGraphReader_index = function _KunaCallGraphReader_index(edge) {
    var _a, _b, _c, _d;
    var caller = edge.callerAddress, callee = edge.calleeAddress;
    __classPrivateFieldSet(this, _KunaCallGraphReader_edgeCount, __classPrivateFieldGet(this, _KunaCallGraphReader_edgeCount, "f") + 1, "f");
    var targets = (_a = __classPrivateFieldGet(this, _KunaCallGraphReader_targets, "f").get(caller)) !== null && _a !== void 0 ? _a : new Set();
    if (targets.has(callee))
        throw new Error("graph repeats an edge");
    targets.add(callee);
    __classPrivateFieldGet(this, _KunaCallGraphReader_targets, "f").set(caller, targets);
    var order = (_b = __classPrivateFieldGet(this, _KunaCallGraphReader_orders, "f").get(caller)) !== null && _b !== void 0 ? _b : new Set();
    if (order.has(edge.calleeOrder))
        throw new Error("graph repeats a callee order");
    order.add(edge.calleeOrder);
    __classPrivateFieldGet(this, _KunaCallGraphReader_orders, "f").set(caller, order);
    if (edge.kind !== "call")
        return;
    var incoming = (_c = __classPrivateFieldGet(this, _KunaCallGraphReader_callers, "f").get(callee)) !== null && _c !== void 0 ? _c : [];
    incoming.push(caller);
    __classPrivateFieldGet(this, _KunaCallGraphReader_callers, "f").set(callee, incoming);
    var outgoing = (_d = __classPrivateFieldGet(this, _KunaCallGraphReader_callees, "f").get(caller)) !== null && _d !== void 0 ? _d : [];
    outgoing.push(callee);
    __classPrivateFieldGet(this, _KunaCallGraphReader_callees, "f").set(caller, outgoing);
}, _KunaCallGraphReader_invalidEdges = function _KunaCallGraphReader_invalidEdges() {
    for (var _i = 0, _a = __classPrivateFieldGet(this, _KunaCallGraphReader_targets, "f"); _i < _a.length; _i++) {
        var _b = _a[_i], caller = _b[0], targets = _b[1];
        if (!__classPrivateFieldGet(this, _KunaCallGraphReader_nodes, "f").has(caller))
            return "graph edge has an unknown endpoint";
        for (var _c = 0, targets_1 = targets; _c < targets_1.length; _c++) {
            var callee = targets_1[_c];
            if (!__classPrivateFieldGet(this, _KunaCallGraphReader_nodes, "f").has(callee))
                return "graph edge has an unknown endpoint";
        }
    }
    for (var _d = 0, _e = __classPrivateFieldGet(this, _KunaCallGraphReader_orders, "f").values(); _d < _e.length; _d++) {
        var order = _e[_d];
        for (var index = 0; index < order.size; index += 1)
            if (!order.has(index))
                return "graph callee orders are incomplete";
    }
    return undefined;
};
var xrefFunction = zod_1.z.object({
    name: zod_1.z.string().min(1),
    address: address,
    address_hex: address,
});
var xrefRow = zod_1.z.object({
    address: address,
    address_hex: address,
    kind: kind,
    from_address: address,
    from_address_hex: address,
    to_address: address,
    to_address_hex: address,
    from_function: xrefFunction.nullable(),
    to_function: xrefFunction.nullable(),
    instruction: zod_1.z.string(),
});
var xrefsDocument = zod_1.z.object({
    binary: zod_1.z.string(),
    direction: zod_1.z.literal("to"),
    count: count,
    target: zod_1.z.object({
        address: address,
        address_hex: address,
        name: zod_1.z.string().nullable(),
        aliases: zod_1.z.array(xrefFunction),
    }),
    xrefs: zod_1.z.array(zod_1.z.unknown()),
});
/** Native --to unifies forwarding aliases; REA xrefs asks for the exact address. */
var parseKunaIncomingReferences = function (text, input, target) {
    try {
        var document_1 = xrefsDocument.parse((0, KunaJson_js_1.parseKunaJson)(text, exports.KUNA_XREF_OUTPUT_BYTES, addressKeys));
        if (document_1.binary !== input ||
            document_1.target.address !== target ||
            document_1.target.address_hex !== target)
            throw new Error("xref document names a different input or target");
        if (document_1.count !== document_1.xrefs.length)
            throw new Error("xref count disagrees with examined rows");
        var aliases = new Set([target]);
        for (var _i = 0, _a = document_1.target.aliases; _i < _a.length; _i++) {
            var alias = _a[_i];
            if (alias.address !== alias.address_hex)
                throw new Error("xref alias address disagrees with its hex field");
            aliases.add(alias.address);
        }
        var addresses = new Set();
        var excludedAliasRows = 0;
        for (var _b = 0, _c = document_1.xrefs; _b < _c.length; _b++) {
            var raw = _c[_b];
            var row = xrefRow.parse(raw);
            if (row.address !== row.address_hex ||
                row.address !== row.from_address ||
                row.from_address !== row.from_address_hex ||
                row.to_address !== row.to_address_hex)
                throw new Error("xref endpoints disagree with numeric or directional fields");
            for (var _d = 0, _e = [row.from_function, row.to_function]; _d < _e.length; _d++) {
                var fn = _e[_d];
                if (fn !== null && fn.address !== fn.address_hex)
                    throw new Error("xref function address disagrees with its hex field");
            }
            if (!aliases.has(row.to_address))
                throw new Error("xref row targets neither the requested address nor an advertised alias");
            if (row.to_address === target)
                addresses.add(row.from_address);
            else
                excludedAliasRows += 1;
        }
        return (0, result_js_1.ok)({
            addresses: __spreadArray([], addresses, true).sort(KunaAddress_js_1.compareKunaAddresses),
            rows: document_1.xrefs.length,
            excludedAliasRows: excludedAliasRows,
            bytes: Buffer.byteLength(text),
            sha256: (0, node_crypto_1.createHash)("sha256").update(text).digest("hex"),
        });
    }
    catch (cause) {
        return (0, result_js_1.err)(cause instanceof Error ? cause.message : String(cause));
    }
};
exports.parseKunaIncomingReferences = parseKunaIncomingReferences;
