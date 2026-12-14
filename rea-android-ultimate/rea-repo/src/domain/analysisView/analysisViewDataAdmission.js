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
exports.admitAnalysisViewData = void 0;
var types_1 = require("node:util/types");
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var jsonValue_js_1 = require("../jsonValue.js");
var result_js_1 = require("../result.js");
// Covers cloned member slots and per-member validation/entries/map scratch.
var MEMBER_BYTES = 256;
var CONTAINER_BYTES = 512;
var textBytes = function (length) { return 32 + length * 14; };
/** Inspect borrowed data without invoking accessors; only API-surface reserves bytes. */
var admitAnalysisViewData = function (value, inline, reserve) {
    var ancestors = new Set();
    // A single bounded stack preserves diagnostics without per-node path copies.
    var path = inline
        ? ["source", "evidence"]
        : ["source"];
    var invalid = function () {
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("inspect_analysis_view", undefined, [
            {
                path: __spreadArray([], path, true),
                reason: "invalid_value",
                message: "Parent data must contain bounded ordinary JSON data without cycles or accessors.",
            },
        ]));
    };
    var visit = function (item, depth) {
        // Proxy reflection and callable constructor metadata can execute caller code.
        if ((0, types_1.isProxy)(item) || typeof item === "function")
            return invalid();
        // Capture records add three levels before reported; inline Evidence adds one.
        if (depth > jsonValue_js_1.MAX_JSON_DEPTH + (inline ? 4 : 3) ||
            (typeof item === "object" && item !== null && ancestors.has(item)))
            return invalid();
        var member = reserve === null || reserve === void 0 ? void 0 : reserve(MEMBER_BYTES +
            (inline && typeof item === "string" ? textBytes(item.length) : 0) +
            (typeof item === "object" && item !== null ? CONTAINER_BYTES : 0));
        if (member !== undefined && !member.ok)
            return member;
        if (typeof item !== "object" || item === null)
            return (0, result_js_1.ok)(undefined);
        ancestors.add(item);
        var child = function (key) {
            path.push(key);
            var descriptor = Object.getOwnPropertyDescriptor(item, key);
            var admitted = descriptor === undefined || !Object.hasOwn(descriptor, "value")
                ? invalid()
                : visit(descriptor.value, depth + 1);
            path.pop();
            return admitted;
        };
        // Walk depth-first without copying the graph. Aliases are examined each time
        // the schema copies them, so byte reservations retain the same accounting.
        if (Array.isArray(item)) {
            // JSON validation iterates arrays and cloning calls map (which reads
            // constructor/species). Reject those traversal overrides without building
            // an input-sized key list. Other array metadata is omitted by JSON cloning.
            if (Object.getPrototypeOf(item) !== Array.prototype ||
                Object.hasOwn(item, Symbol.iterator) ||
                Object.hasOwn(item, "map") ||
                Object.hasOwn(item, "constructor"))
                return invalid();
            for (var index = 0; index < item.length; index += 1) {
                var admitted = child(index);
                if (!admitted.ok)
                    return admitted;
            }
        }
        else {
            var prototype = Object.getPrototypeOf(item);
            if (prototype !== Object.prototype && prototype !== null)
                return invalid();
            // Zod reads named fields even when they are non-enumerable.
            for (var _i = 0, _a = Object.getOwnPropertyNames(item); _i < _a.length; _i++) {
                var key = _a[_i];
                // Authentication hashes strings and keys alongside the schema clone.
                var keyAdmission = inline
                    ? reserve === null || reserve === void 0 ? void 0 : reserve(textBytes(key.length))
                    : undefined;
                if (keyAdmission !== undefined && !keyAdmission.ok)
                    return keyAdmission;
                var admitted = child(key);
                if (!admitted.ok)
                    return admitted;
            }
        }
        ancestors.delete(item);
        return (0, result_js_1.ok)(undefined);
    };
    return visit(value, 0);
};
exports.admitAnalysisViewData = admitAnalysisViewData;
