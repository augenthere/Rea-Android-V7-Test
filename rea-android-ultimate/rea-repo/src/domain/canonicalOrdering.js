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
exports.uniqueSorted = void 0;
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
/** Deduplicate and sort strings with canonical code-point ordering. */
var uniqueSorted = function (values) { return __spreadArray([], new Set(values), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints); };
exports.uniqueSorted = uniqueSorted;
