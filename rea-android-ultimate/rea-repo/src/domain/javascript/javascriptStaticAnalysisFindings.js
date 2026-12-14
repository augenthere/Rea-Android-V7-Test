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
exports.finalizeLocatedFindings = exports.addFindingOnce = exports.addLocatedFinding = exports.JavaScriptModuleRangeIndex = void 0;
/** Incremental point lookup preserving insertion-order precedence for overlaps. */
var JavaScriptModuleRangeIndex = /** @class */ (function () {
    /** Create an empty offset index bounded by the analyzed source length. */
    function JavaScriptModuleRangeIndex(sourceLength) {
        this.root = {};
        this.nextOrder = 0;
        this.end = Math.max(1, sourceLength + 1);
    }
    /** Add a module range in the same discovery order used by the analysis pass. */
    JavaScriptModuleRangeIndex.prototype.add = function (range) {
        var indexed = { order: this.nextOrder, range: range };
        this.nextOrder += 1;
        var start = Math.max(0, range.start);
        var end = Math.min(this.end, range.end + 1);
        if (start < end)
            this.insert(this.root, 0, this.end, start, end, indexed);
    };
    /** Return the first discovered inclusive range containing an offset. */
    JavaScriptModuleRangeIndex.prototype.find = function (offset) {
        if (offset === null ||
            offset === undefined ||
            !Number.isSafeInteger(offset) ||
            offset < 0 ||
            offset >= this.end)
            return undefined;
        var node = this.root;
        var low = 0;
        var high = this.end;
        var best;
        while (node !== undefined) {
            if (node.best !== undefined &&
                (best === undefined || node.best.order < best.order))
                best = node.best;
            if (high - low <= 1)
                break;
            var middle = low + Math.floor((high - low) / 2);
            if (offset < middle) {
                node = node.left;
                high = middle;
            }
            else {
                node = node.right;
                low = middle;
            }
        }
        return best === null || best === void 0 ? void 0 : best.range;
    };
    JavaScriptModuleRangeIndex.prototype.insert = function (node, low, high, queryLow, queryHigh, value) {
        var _a, _b;
        if (queryLow <= low && high <= queryHigh) {
            if (node.best === undefined || value.order < node.best.order)
                node.best = value;
            return;
        }
        var middle = low + Math.floor((high - low) / 2);
        if (queryLow < middle) {
            (_a = node.left) !== null && _a !== void 0 ? _a : (node.left = {});
            this.insert(node.left, low, middle, queryLow, queryHigh, value);
        }
        if (queryHigh > middle) {
            (_b = node.right) !== null && _b !== void 0 ? _b : (node.right = {});
            this.insert(node.right, middle, high, queryLow, queryHigh, value);
        }
    };
    return JavaScriptModuleRangeIndex;
}());
exports.JavaScriptModuleRangeIndex = JavaScriptModuleRangeIndex;
/** Add one module-attributable finding once per source location. */
var addLocatedFinding = function (context, input) {
    return (0, exports.addFindingOnce)(context.accumulator, "".concat(input.key, "\0").concat(String(input.node.start)), function () {
        var _a;
        return input.collection.push({
            offset: (_a = input.node.start) !== null && _a !== void 0 ? _a : -1,
            value: input.value,
        });
    });
};
exports.addLocatedFinding = addLocatedFinding;
/** Reserve one deterministic finding key before mutating an accumulator. */
var addFindingOnce = function (accumulator, key, add) {
    if (accumulator.seen.has(key))
        return;
    accumulator.seen.add(key);
    add();
};
exports.addFindingOnce = addFindingOnce;
/** Attach recovered bundle-module ownership to findings after traversal. */
var finalizeLocatedFindings = function (values, modules) {
    return values.map(function (_a) {
        var _b;
        var offset = _a.offset, value = _a.value;
        var module = modules.find(offset);
        return __assign(__assign(__assign({}, value), { module_key: (_b = module === null || module === void 0 ? void 0 : module.key) !== null && _b !== void 0 ? _b : null }), (module === undefined ? {} : { module_runtime: module.runtime }));
    });
};
exports.finalizeLocatedFindings = finalizeLocatedFindings;
