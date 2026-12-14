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
exports.invalidateSemanticMutationPaths = exports.invalidateSemanticEscapedPath = void 0;
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
/** Invalidate escaped object references without rewriting their containing slots. */
var invalidateSemanticEscapedPath = function (value, path) {
    if (value.status !== "object" && value.status !== "array")
        return value;
    var key = path[0], remaining = path.slice(1);
    if (key === undefined)
        return {
            status: "unknown",
            reason: "This object reference may have been mutated by a call.",
        };
    var invalidateChild = function (property) {
        return (0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)(key, property.name)
            ? __assign(__assign({}, property), { value: (0, exports.invalidateSemanticEscapedPath)(property.value, remaining) }) : property;
    };
    return value.status === "object"
        ? __assign(__assign({}, value), { properties: value.properties.map(invalidateChild) }) : __assign(__assign({}, value), { items: value.items.map(invalidateChild) });
};
exports.invalidateSemanticEscapedPath = invalidateSemanticEscapedPath;
/**
 * Invalidate only slots that explicit mutations can affect, as if applying each
 * path in order. Paths are grouped per slot so that many writes to one object
 * cost one pass over its slots rather than one pass per write.
 */
var invalidateSemanticMutationPaths = function (value, paths) {
    if (paths.length === 0)
        return value;
    // An unknown key or a replaced value leaves nothing that a later path can
    // restore, wherever it occurs in the sequence.
    if ((value.status !== "object" && value.status !== "array") ||
        paths.some(function (_a) {
            var key = _a[0];
            return key === undefined || key === null;
        }))
        return {
            status: "unknown",
            reason: "This property may have been mutated.",
        };
    // Writing an array length discards every item known before it.
    var reset = value.status === "array"
        ? paths.findLastIndex(function (_a) {
            var key = _a[0];
            return key === "length";
        })
        : -1;
    var base = reset < 0
        ? value
        : { status: "array", items: [], unknownItems: true, omittedItems: null };
    var slots = base.status === "object" ? base.properties : base.items;
    var slotsByName = new Map();
    slots.forEach(function (property, index) {
        var _a;
        var indexes = (_a = slotsByName.get(property.name)) !== null && _a !== void 0 ? _a : [];
        indexes.push(index);
        slotsByName.set(property.name, indexes);
    });
    var slotPaths = new Map();
    var replacedSlots = new Set();
    var select = function (index, remaining) {
        var _a;
        var selected = (_a = slotPaths.get(index)) !== null && _a !== void 0 ? _a : [];
        selected.push(remaining);
        slotPaths.set(index, selected);
        if (remaining.length === 0)
            replacedSlots.add(index);
    };
    // An added slot is already unknown, so later paths that select it are inert.
    var added = new Set();
    var _loop_1 = function (key, remaining) {
        if (key === undefined || key === null)
            return "continue";
        if (typeof key === "object") {
            slots.forEach(function (property, index) {
                if ((0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)(key, property.name))
                    select(index, remaining);
            });
            return "continue";
        }
        var indexes = slotsByName.get(String(key));
        if (indexes === undefined)
            added.add(String(key));
        else
            for (var _d = 0, indexes_1 = indexes; _d < indexes_1.length; _d++) {
                var index = indexes_1[_d];
                select(index, remaining);
            }
    };
    for (var _i = 0, _a = paths.slice(reset + 1); _i < _a.length; _i++) {
        var _b = _a[_i], key = _b[0], remaining = _b.slice(1);
        _loop_1(key, remaining);
    }
    var properties = slots.map(function (property, index) {
        var selected = slotPaths.get(index);
        return selected === undefined
            ? property
            : __assign(__assign(__assign({}, property), (replacedSlots.has(index)
                ? { presence: "unknown-coverage" }
                : {})), { value: (0, exports.invalidateSemanticMutationPaths)(property.value, selected) });
    });
    for (var _c = 0, added_1 = added; _c < added_1.length; _c++) {
        var name_1 = added_1[_c];
        properties.push({
            name: name_1,
            value: {
                status: "unknown",
                reason: "This property may have been mutated.",
            },
            presence: "unknown-coverage",
        });
    }
    return base.status === "object"
        ? __assign(__assign({}, base), { properties: properties }) : __assign(__assign({}, base), { items: properties });
};
exports.invalidateSemanticMutationPaths = invalidateSemanticMutationPaths;
