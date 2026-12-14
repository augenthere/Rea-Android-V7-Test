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
exports.inferJsonShape = exports.jsonShapeSchema = void 0;
var zod_1 = require("zod");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var jsonValueTypeSchema = zod_1.z.enum([
    "object",
    "array",
    "string",
    "number",
    "boolean",
    "null",
]);
var jsonShapePathSegmentSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.object({ kind: zod_1.z.literal("property"), name: zod_1.z.string() }),
    zod_1.z.object({ kind: zod_1.z.literal("array-element") }),
]);
/** Value-free structural summary of one approved JSON payload. */
exports.jsonShapeSchema = zod_1.z.object({
    root_type: jsonValueTypeSchema,
    node_count: zod_1.z.number().int().min(1),
    max_depth_observed: zod_1.z.number().int().min(0),
    properties: zod_1.z.array(zod_1.z.object({
        path: zod_1.z.array(jsonShapePathSegmentSchema).min(1),
        types: zod_1.z.array(jsonValueTypeSchema).min(1),
        observations: zod_1.z.number().int().min(1),
    })),
});
var arrayElementKey = Symbol("array-element");
/** Parse approved JSON and immediately discard values after iterative shape inference. */
var inferJsonShape = function (text) {
    var root;
    try {
        root = JSON.parse(text);
    }
    catch (cause) {
        // Invalid JSON is represented by the null return.
        void cause;
        return null;
    }
    var rootShape = {
        path: [],
        types: new Set(),
        observations: 0,
    };
    // Each structural path owns one accumulator, shared by all matching array rows.
    var childShape = function (parent, key) {
        var _a;
        var children = ((_a = parent.children) !== null && _a !== void 0 ? _a : (parent.children = new Map()));
        var existing = children.get(key);
        if (existing !== undefined)
            return existing;
        var node = {
            path: __spreadArray(__spreadArray([], parent.path, true), [
                typeof key === "string"
                    ? { kind: "property", name: key }
                    : { kind: "array-element" },
            ], false),
            types: new Set(),
            observations: 0,
        };
        children.set(key, node);
        return node;
    };
    var pending = [{ value: root, shape: rootShape }];
    var nodeCount = 0;
    var maxDepthObserved = 0;
    while (pending.length > 0) {
        var current = pending.pop();
        if (current === undefined)
            break;
        nodeCount += 1;
        maxDepthObserved = Math.max(maxDepthObserved, current.shape.path.length);
        current.shape.types.add(jsonValueType(current.value));
        current.shape.observations += 1;
        if (Array.isArray(current.value)) {
            if (current.value.length === 0)
                continue;
            var shape = childShape(current.shape, arrayElementKey);
            for (var index = current.value.length - 1; index >= 0; index -= 1)
                pending.push({ value: current.value[index], shape: shape });
            continue;
        }
        if (!isRecord(current.value))
            continue;
        var allEntries = Object.entries(current.value);
        for (var index = allEntries.length - 1; index >= 0; index -= 1) {
            var entry = allEntries[index];
            if (entry === undefined)
                continue;
            var name_1 = entry[0], value = entry[1];
            pending.push({ value: value, shape: childShape(current.shape, name_1) });
        }
    }
    // Preorder over sorted siblings gives canonical paths without repeatedly
    // comparing their shared prefixes. Each returned path owns its segments.
    var properties = [];
    var shapes = orderedChildren(rootShape);
    while (shapes.length > 0) {
        var shape = shapes.pop();
        if (shape === undefined)
            break;
        properties.push({
            path: shape.path.map(function (segment) { return (__assign({}, segment)); }),
            types: __spreadArray([], shape.types, true).sort(),
            observations: shape.observations,
        });
        for (var _i = 0, _a = orderedChildren(shape); _i < _a.length; _i++) {
            var child = _a[_i];
            shapes.push(child);
        }
    }
    return {
        root_type: jsonValueType(root),
        node_count: nodeCount,
        max_depth_observed: maxDepthObserved,
        properties: properties,
    };
};
exports.inferJsonShape = inferJsonShape;
var jsonValueType = function (value) {
    if (value === null)
        return "null";
    if (Array.isArray(value))
        return "array";
    switch (typeof value) {
        case "string":
            return "string";
        case "number":
            return "number";
        case "boolean":
            return "boolean";
        default:
            return "object";
    }
};
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
/** Reverse sibling order for the traversal stack; array elements sort first. */
var orderedChildren = function (node) {
    var _a;
    return __spreadArray([], ((_a = node.children) !== null && _a !== void 0 ? _a : []), true).sort(function (_a, _b) {
        var left = _a[0];
        var right = _b[0];
        return left === right
            ? 0
            : left === arrayElementKey
                ? 1
                : right === arrayElementKey
                    ? -1
                    : (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(right, left);
    })
        .map(function (_a) {
        var child = _a[1];
        return child;
    });
};
