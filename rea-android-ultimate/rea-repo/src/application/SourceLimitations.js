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
exports.renderSourceLimitations = exports.sourceLimitationKey = void 0;
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
/** Stable exact-provenance key for deduplication before rendering. */
var sourceLimitationKey = function (_a) {
    var provider = _a.provider, operation = _a.operation, limitation = _a.limitation;
    return JSON.stringify([
        provider.id,
        provider.name,
        provider.version,
        operation,
        limitation,
    ]);
};
exports.sourceLimitationKey = sourceLimitationKey;
/** Render unique source caveats without losing their provider or operation. */
var renderSourceLimitations = function (limitations) {
    var _a;
    var groups = new Map();
    for (var _i = 0, limitations_1 = limitations; _i < limitations_1.length; _i++) {
        var _b = limitations_1[_i], provider = _b.provider, operation = _b.operation, limitation = _b.limitation;
        var key = JSON.stringify([
            provider.id,
            provider.name,
            provider.version,
            limitation,
        ]);
        var group = (_a = groups.get(key)) !== null && _a !== void 0 ? _a : {
            provider: provider,
            limitation: limitation,
            operations: new Set(),
        };
        group.operations.add(operation);
        groups.set(key, group);
    }
    return __spreadArray([], groups.values(), true).map(function (_a) {
        var provider = _a.provider, limitation = _a.limitation, operations = _a.operations;
        var version = provider.version === null ? "" : " ".concat(provider.version);
        var operationList = __spreadArray([], operations, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
        return "".concat(provider.name, " (").concat(provider.id).concat(version, ") ").concat(operationList.join(", "), ": ").concat(limitation);
    })
        .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
exports.renderSourceLimitations = renderSourceLimitations;
