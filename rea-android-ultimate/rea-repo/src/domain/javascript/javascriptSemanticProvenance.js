"use strict";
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
exports.semanticBuiltinNamespacePath = exports.semanticPrimitiveKey = exports.uniqueSemanticOrigins = exports.semanticOriginsProvenance = exports.semanticAmbiguousProvenance = exports.semanticUnresolvedProvenance = exports.semanticLocalProvenance = void 0;
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Construct exact local provenance without inventing module origins. */
var semanticLocalProvenance = function () { return ({
    status: "local",
    origins: [],
    reason: null,
}); };
exports.semanticLocalProvenance = semanticLocalProvenance;
/** Construct an unresolved provenance outcome with an actionable reason. */
var semanticUnresolvedProvenance = function (status, reason) { return ({ status: status, origins: [], reason: reason }); };
exports.semanticUnresolvedProvenance = semanticUnresolvedProvenance;
/** Construct ambiguous provenance while retaining every origin. */
var semanticAmbiguousProvenance = function (origins, reason) { return ({ status: "ambiguous", origins: origins, reason: reason }); };
exports.semanticAmbiguousProvenance = semanticAmbiguousProvenance;
/** Normalize exact module origins into one provenance classification. */
var semanticOriginsProvenance = function (origins) {
    var unique = (0, exports.uniqueSemanticOrigins)(origins);
    var origin = unique[0];
    return unique.length === 1 && origin !== undefined
        ? { status: "module", origins: [origin], reason: null }
        : (0, exports.semanticAmbiguousProvenance)(unique, "Multiple module origins.");
};
exports.semanticOriginsProvenance = semanticOriginsProvenance;
/** Deduplicate and canonically order module origins. */
var uniqueSemanticOrigins = function (origins) {
    return __spreadArray([], new Map(origins.map(function (origin) { return [semanticOriginKey(origin), origin]; })).values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(semanticOriginKey(left), semanticOriginKey(right));
    });
};
exports.uniqueSemanticOrigins = uniqueSemanticOrigins;
var semanticOriginKey = function (origin) {
    var _a;
    return JSON.stringify([
        origin.specifier,
        origin.importedPath,
        (_a = origin.resolutionMode) !== null && _a !== void 0 ? _a : "import",
    ]);
};
/** Canonically distinguish primitive values across type boundaries. */
var semanticPrimitiveKey = function (value) {
    return "".concat(value === null ? "null" : typeof value, ":").concat(JSON.stringify(value));
};
exports.semanticPrimitiveKey = semanticPrimitiveKey;
/** Match namespace paths only after the caller has identified a Node built-in. */
var semanticBuiltinNamespacePath = function (importedPath) {
    return importedPath.length === 0 ||
        (importedPath.length === 1 && importedPath[0] === "default");
};
exports.semanticBuiltinNamespacePath = semanticBuiltinNamespacePath;
