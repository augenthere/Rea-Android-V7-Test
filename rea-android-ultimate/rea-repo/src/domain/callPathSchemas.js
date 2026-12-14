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
Object.defineProperty(exports, "__esModule", { value: true });
exports.callPathResultSchema = exports.callPathInputSchema = exports.parseCallPathAddress = void 0;
var zod_1 = require("zod");
var emptyArraySchema_js_1 = require("./emptyArraySchema.js");
var evidence_js_1 = require("./evidence.js");
var digests_js_1 = require("./../domain/digests.js");
var addressSchema = zod_1.z
    .string()
    .regex(/^(?:(?:[A-Za-z0-9._~\x2d]|%[0-9A-F]{2})+:)?0x(?:0|[1-9a-f][0-9a-f]*)$/u);
var inputAddressSchema = zod_1.z
    .string()
    .regex(/^(?:(?:[A-Za-z0-9._~\x2d]|%[0-9a-fA-F]{2})+:)?0[xX][0-9a-fA-F]+$/u)
    .transform(function (address) {
    var separator = address.lastIndexOf(":") + 1;
    var space = address
        .slice(0, separator)
        .replace(/%[0-9a-fA-F]{2}/gu, function (escape) { return escape.toUpperCase(); });
    return "".concat(space, "0x").concat(BigInt(address.slice(separator)).toString(16));
});
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
/** Normalize a hexadecimal offset while preserving its optional address space. */
var parseCallPathAddress = function (input) {
    return inputAddressSchema.parse(input);
};
exports.parseCallPathAddress = parseCallPathAddress;
/** Strict input for explicit call-path reconstruction from complete dossiers. */
exports.callPathInputSchema = zod_1.z.strictObject({
    functions: zod_1.z.array(evidence_js_1.evidenceSchema).min(1),
    start: zod_1.z.object({ address: inputAddressSchema }).strict(),
    goal: zod_1.z.object({ address: inputAddressSchema }).strict(),
});
var citedNodeSchema = zod_1.z.object({
    address: addressSchema,
    name: zod_1.z.string().nullable(),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(1),
});
var citedEdgeSchema = zod_1.z.object({
    source: addressSchema,
    target: addressSchema,
    evidence_links: zod_1.z.array(evidenceIdSchema).min(1),
});
var pathSchema = zod_1.z
    .object({
    hops: zod_1.z.number().int().min(0),
    nodes: zod_1.z.array(citedNodeSchema).min(1),
    edges: zod_1.z.array(citedEdgeSchema),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(1),
})
    .superRefine(function (path, context) {
    var edgesConnectNodes = path.edges.every(function (edge, index) {
        var _a, _b;
        return edge.source === ((_a = path.nodes[index]) === null || _a === void 0 ? void 0 : _a.address) &&
            edge.target === ((_b = path.nodes[index + 1]) === null || _b === void 0 ? void 0 : _b.address);
    });
    if (path.hops !== path.edges.length ||
        path.nodes.length !== path.edges.length + 1 ||
        !edgesConnectNodes)
        context.addIssue({
            code: "custom",
            message: "Path hops and edges must connect the ordered nodes",
        });
});
var resultContextShape = {
    start: addressSchema,
    goal: addressSchema,
    explored: zod_1.z.object({
        nodes: zod_1.z.number().int().min(0),
        edges: zod_1.z.number().int().min(0),
        depth_reached: zod_1.z.number().int().min(0),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(1),
    limitations: zod_1.z.array(zod_1.z.string()),
};
/** Evidence-cited directed call-path result containing every shortest path. */
exports.callPathResultSchema = zod_1.z.union([
    zod_1.z.object(__assign(__assign({}, resultContextShape), { status: zod_1.z.literal("found"), shortest_hops: zod_1.z.number().int().min(0), search_scope: zod_1.z.object({ exhaustive: zod_1.z.boolean() }), paths: zod_1.z.array(pathSchema).min(1) })),
    zod_1.z.object(__assign(__assign({}, resultContextShape), { status: zod_1.z.literal("not_found"), shortest_hops: zod_1.z.null(), search_scope: zod_1.z.object({ exhaustive: zod_1.z.literal(true) }), paths: emptyArraySchema_js_1.emptyArraySchema })),
    zod_1.z.object(__assign(__assign({}, resultContextShape), { status: zod_1.z.literal("unknown"), shortest_hops: zod_1.z.null(), search_scope: zod_1.z.object({ exhaustive: zod_1.z.literal(false) }), paths: emptyArraySchema_js_1.emptyArraySchema })),
]);
