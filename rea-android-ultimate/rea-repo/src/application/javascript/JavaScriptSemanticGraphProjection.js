"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.semanticFamilyStatus = exports.createSemanticCallSiteLookup = exports.createSemanticNodeRangeLookup = exports.createSemanticCallableOwnerLookup = void 0;
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
/** Index one immutable file IR; read retained callable membership at query time. */
var createSemanticCallableOwnerLookup = function (ir, nodes) {
    var entries = ir.callables
        .map(function (callable, order) { return ({
        callableId: callable.callableId,
        range: callable.location,
        order: order,
        priority: positionKey(callable.location),
    }); })
        .sort(function (left, right) {
        return pointCompare(left.range.start, right.range.start) ||
            left.order - right.order;
    });
    var tree = buildSourceIntervalTree(entries, 0, entries.length);
    return function (location) {
        if (location === null || tree === null || nodes.size === 0)
            return undefined;
        var pending = [tree];
        var best;
        var result;
        while (pending.length > 0) {
            var current = pending.pop();
            if (current === undefined ||
                pointCompare(current.minimumStart, location.start) > 0 ||
                pointCompare(current.maximumEnd, location.end) < 0)
                continue;
            var candidate = current.entry;
            if (contains(candidate.range, location)) {
                var node = nodes.get(candidate.callableId);
                var rank = best === undefined
                    ? 1
                    : (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(candidate.priority, best.priority) ||
                        best.order - candidate.order;
                if (node !== undefined && rank > 0) {
                    best = candidate;
                    result = node;
                }
            }
            if (current.left !== null)
                pending.push(current.left);
            if (current.right !== null)
                pending.push(current.right);
        }
        return result;
    };
};
exports.createSemanticCallableOwnerLookup = createSemanticCallableOwnerLookup;
var buildSourceIntervalTree = function (entries, start, end) {
    var _a, _b;
    if (start >= end)
        return null;
    var middle = Math.floor((start + end) / 2);
    var entry = entries[middle];
    if (entry === undefined)
        return null;
    // This recursion follows a balanced index, not the producer's nesting depth.
    var left = buildSourceIntervalTree(entries, start, middle);
    var right = buildSourceIntervalTree(entries, middle + 1, end);
    var minimumEnd = entry.range.end;
    var maximumEnd = entry.range.end;
    for (var _i = 0, _c = [left, right]; _i < _c.length; _i++) {
        var child = _c[_i];
        if (child !== null && pointCompare(child.minimumEnd, minimumEnd) < 0)
            minimumEnd = child.minimumEnd;
        if (child !== null && pointCompare(child.maximumEnd, maximumEnd) > 0)
            maximumEnd = child.maximumEnd;
    }
    return {
        entry: entry,
        minimumStart: (_a = left === null || left === void 0 ? void 0 : left.minimumStart) !== null && _a !== void 0 ? _a : entry.range.start,
        maximumStart: (_b = right === null || right === void 0 ? void 0 : right.maximumStart) !== null && _b !== void 0 ? _b : entry.range.start,
        minimumEnd: minimumEnd,
        maximumEnd: maximumEnd,
        left: left,
        right: right,
    };
};
/** Index an immutable node list; return contained ranges in producer order. */
var createSemanticNodeRangeLookup = function (nodes) {
    var entries = nodes
        .flatMap(function (node, order) {
        var range = node.identity.source_range;
        return range === null ? [] : [{ node: node, range: range, order: order }];
    })
        .sort(function (left, right) {
        return pointCompare(left.range.start, right.range.start) ||
            left.order - right.order;
    });
    var tree = buildSourceIntervalTree(entries, 0, entries.length);
    return function (range) {
        if (tree === null)
            return [];
        var pending = [tree];
        var matches = [];
        while (pending.length > 0) {
            var current = pending.pop();
            if (current === undefined ||
                pointCompare(current.maximumStart, range.start) < 0 ||
                pointCompare(current.minimumEnd, range.end) > 0)
                continue;
            if (contains(range, current.entry.range))
                matches.push(current.entry);
            if (current.left !== null)
                pending.push(current.left);
            if (current.right !== null)
                pending.push(current.right);
        }
        return matches
            .sort(function (left, right) { return left.order - right.order; })
            .map(function (_a) {
            var node = _a.node;
            return node;
        });
    };
};
exports.createSemanticNodeRangeLookup = createSemanticNodeRangeLookup;
/** Index exact call ranges, preserving the first producer occurrence. */
var createSemanticCallSiteLookup = function (ir, nodes) {
    var identifiers = new Map();
    for (var _i = 0, _a = ir.callSites; _i < _a.length; _i++) {
        var call = _a[_i];
        var key = rangeKey(call.location);
        if (!identifiers.has(key))
            identifiers.set(key, call.callSiteId);
    }
    return function (range) {
        var identifier = identifiers.get(rangeKey(range));
        return identifier === undefined ? undefined : nodes.get(identifier);
    };
};
exports.createSemanticCallSiteLookup = createSemanticCallSiteLookup;
var rangeKey = function (range) {
    return "".concat(range.start.line, ":").concat(range.start.column, "-").concat(range.end.line, ":").concat(range.end.column);
};
/** Report extractor support without treating missing families as absence. */
var semanticFamilyStatus = function (family) {
    if (![
        "call-flow",
        "boundary",
        "child-process",
        "closure",
        "configuration",
        "data-flow",
        "event",
        "object-flow",
        "promise-ownership",
        "request",
        "resource-lifecycle",
        "timer",
    ].includes(family))
        return "unsupported";
    return "partial";
};
exports.semanticFamilyStatus = semanticFamilyStatus;
var contains = function (outer, inner) {
    return pointCompare(outer.start, inner.start) <= 0 &&
        pointCompare(outer.end, inner.end) >= 0;
};
var pointCompare = function (left, right) { return left.line - right.line || left.column - right.column; };
var positionKey = function (range) {
    return "".concat(String(range.start.line).padStart(12, "0"), ":").concat(String(range.start.column).padStart(12, "0"));
};
