"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _SemanticPropertyPathCoverage_root;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SemanticPropertyPathCoverage = exports.semanticPropertyPathKeyMatches = exports.semanticArrayIndex = void 0;
/** Read only canonical JavaScript array indices, excluding named properties. */
var semanticArrayIndex = function (key) {
    var index = Number(key);
    return Number.isInteger(index) &&
        index >= 0 &&
        index < 4294967295 &&
        String(index) === String(key)
        ? index
        : null;
};
exports.semanticArrayIndex = semanticArrayIndex;
/** Test an exact key, wildcard, or copied-slot selection against an own key. */
var semanticPropertyPathKeyMatches = function (key, name) {
    if (key === null)
        return true;
    if (typeof key !== "object")
        return String(key) === name;
    if (key.excludedKeys.includes(name))
        return false;
    if (key.startIndex === undefined)
        return true;
    var index = (0, exports.semanticArrayIndex)(name);
    return index !== null && index >= key.startIndex;
};
exports.semanticPropertyPathKeyMatches = semanticPropertyPathKeyMatches;
var coverageNode = function () { return ({
    terminal: false,
    exact: new Map(),
    selectors: new Map(),
}); };
/** Index exact effect prefixes without widening distinct member paths. */
var SemanticPropertyPathCoverage = /** @class */ (function () {
    function SemanticPropertyPathCoverage() {
        _SemanticPropertyPathCoverage_root.set(this, coverageNode());
    }
    /** Retain a path only when no previously retained prefix covers it. */
    SemanticPropertyPathCoverage.prototype.retain = function (path) {
        if (this.covers(path))
            return false;
        var node = __classPrivateFieldGet(this, _SemanticPropertyPathCoverage_root, "f");
        for (var _i = 0, path_1 = path; _i < path_1.length; _i++) {
            var key = path_1[_i];
            if (key !== null && typeof key !== "object") {
                var name_1 = String(key);
                var child = node.exact.get(name_1);
                if (child === undefined) {
                    child = coverageNode();
                    node.exact.set(name_1, child);
                }
                node = child;
            }
            else {
                var identity = JSON.stringify(key);
                var selected = node.selectors.get(identity);
                if (selected === undefined) {
                    selected = { key: key, node: coverageNode() };
                    node.selectors.set(identity, selected);
                }
                node = selected.node;
            }
        }
        node.terminal = true;
        node.exact.clear();
        node.selectors.clear();
        return true;
    };
    /** Query retained prefixes without changing the coverage index. */
    SemanticPropertyPathCoverage.prototype.covers = function (path) {
        var pending = [{ node: __classPrivateFieldGet(this, _SemanticPropertyPathCoverage_root, "f"), offset: 0 }];
        while (pending.length > 0) {
            var current = pending.pop();
            if (current === undefined)
                break;
            if (current.node.terminal)
                return true;
            var key = path[current.offset];
            if (key === undefined)
                continue;
            if (key !== null && typeof key !== "object") {
                var exact = current.node.exact.get(String(key));
                if (exact !== undefined)
                    pending.push({ node: exact, offset: current.offset + 1 });
            }
            for (var _i = 0, _a = current.node.selectors.values(); _i < _a.length; _i++) {
                var selected = _a[_i];
                if (keyCovers(selected.key, key))
                    pending.push({ node: selected.node, offset: current.offset + 1 });
            }
        }
        return false;
    };
    return SemanticPropertyPathCoverage;
}());
exports.SemanticPropertyPathCoverage = SemanticPropertyPathCoverage;
_SemanticPropertyPathCoverage_root = new WeakMap();
var keyCovers = function (covering, key) {
    if (covering === null)
        return true;
    if (key === null)
        return false;
    if (typeof key !== "object")
        return typeof covering === "object"
            ? (0, exports.semanticPropertyPathKeyMatches)(covering, String(key))
            : String(covering) === String(key);
    return (typeof covering === "object" &&
        covering.excludedKeys.every(function (name) { return key.excludedKeys.includes(name); }) &&
        (covering.startIndex === undefined ||
            (key.startIndex !== undefined && covering.startIndex <= key.startIndex)));
};
