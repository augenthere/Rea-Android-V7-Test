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
exports.projectJavaScriptFacts = exports.javascriptFactRowSchema = exports.javascriptFactsViewRequestSchema = void 0;
var zod_1 = require("zod");
var javascriptApplicationGraphSchemas_js_1 = require("../javascript/javascriptApplicationGraphSchemas.js");
var propertyKeySchema = javascriptApplicationGraphSchemas_js_1.applicationNodeObservationSchema.shape.properties.keyType;
/** A homogeneous batch over exact retained observation locations and node kinds. */
exports.javascriptFactsViewRequestSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("javascript-facts"),
    where: zod_1.z
        .strictObject({
        paths: zod_1.z
            .array(zod_1.z.string())
            .optional()
            .describe("Exact Evidence artifact-path or source-range source strings. Omitted includes unknown locations; [] matches none. No filesystem lookup or path normalization."),
        kinds: zod_1.z.array(javascriptApplicationGraphSchemas_js_1.applicationNodeSchema.shape.kind).optional(),
    })
        .default({}),
    property_keys: zod_1.z
        .array(propertyKeySchema)
        .describe("Exact retained observation-property names to read; [] requests identities/provenance only. Missing properties remain omitted, distinct from retained null. No cross-observation merging or inferred values."),
    include_available_property_keys: zod_1.z
        .boolean()
        .default(false)
        .describe("Opt into original property names for each returned observation, without unselected values. Use with property_keys: [] to discover fields before reading them."),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
});
/** Original identities and provenance, with only caller-selected properties. */
exports.javascriptFactRowSchema = javascriptApplicationGraphSchemas_js_1.applicationNodeSchema
    .pick({ node_id: true, kind: true, identity: true })
    .extend(javascriptApplicationGraphSchemas_js_1.applicationNodeObservationSchema.pick({
    observation_id: true,
    source_map_reference: true,
    properties: true,
    evidence: true,
}).shape)
    .extend({
    available_property_keys: zod_1.z.array(propertyKeySchema).exactOptional(),
});
var observationPath = function (observation) {
    var location = observation.evidence.location;
    if (!location.available)
        return null;
    if (location.value.kind === "artifact-path")
        return location.value.path;
    if (location.value.kind === "source-range")
        return location.value.source;
    return null;
};
/** One scan, O(page) retained rows; never materialize a whole node or graph. */
var projectJavaScriptFacts = function (nodes, view) {
    var paths = view.where.paths === undefined ? null : new Set(view.where.paths);
    var kinds = view.where.kinds === undefined ? null : new Set(view.where.kinds);
    if ((paths === null || paths === void 0 ? void 0 : paths.size) === 0 || (kinds === null || kinds === void 0 ? void 0 : kinds.size) === 0)
        return { rows: [], total: 0 };
    var keys = __spreadArray([], new Set(view.property_keys), true);
    var rows = [];
    var total = 0;
    for (var _i = 0, nodes_1 = nodes; _i < nodes_1.length; _i++) {
        var node = nodes_1[_i];
        if (kinds !== null && !kinds.has(node.kind))
            continue;
        var _loop_1 = function (observation) {
            if (paths !== null) {
                var path = observationPath(observation);
                if (path === null || !paths.has(path))
                    return "continue";
            }
            total += 1;
            if (total <= view.offset || rows.length >= view.limit)
                return "continue";
            rows.push(__assign(__assign({ node_id: node.node_id, kind: node.kind, identity: node.identity, observation_id: observation.observation_id, source_map_reference: observation.source_map_reference }, (view.include_available_property_keys
                ? {
                    available_property_keys: Object.keys(observation.properties).sort(),
                }
                : {})), { properties: Object.fromEntries(keys.flatMap(function (key) {
                    var value = observation.properties[key];
                    return value !== undefined &&
                        Object.hasOwn(observation.properties, key)
                        ? [[key, value]]
                        : [];
                })), evidence: observation.evidence }));
        };
        for (var _a = 0, _b = node.observations; _a < _b.length; _a++) {
            var observation = _b[_a];
            _loop_1(observation);
        }
    }
    return { rows: rows, total: total };
};
exports.projectJavaScriptFacts = projectJavaScriptFacts;
