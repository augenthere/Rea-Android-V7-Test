"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compactStringIdentityKey = void 0;
var canonicalDigest_js_1 = require("./canonicalDigest.js");
/** Retain short exact string keys or commit their value in a reserved digest namespace. */
var compactStringIdentityKey = function (value) {
    var prefix = "value-sha256:";
    var digestKey = "".concat(prefix).concat((0, canonicalDigest_js_1.digestCanonicalValue)(value, "String identity"));
    return value.length <= digestKey.length && !value.startsWith(prefix)
        ? value
        : digestKey;
};
exports.compactStringIdentityKey = compactStringIdentityKey;
