"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.digestExportShapeValue = exports.canonicalExportShapeValue = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
/**
 * Canonically encode one export-shape comparison value.
 *
 * Comparison identifiers hash the full result semantics, including each
 * change's presence object and the per-variant property inventories.
 */
var canonicalExportShapeValue = function (value) {
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("JavaScript export shape comparison could not canonicalize data");
    return encoded;
};
exports.canonicalExportShapeValue = canonicalExportShapeValue;
/** Derive one deterministic SHA-256 comparison identifier component. */
var digestExportShapeValue = function (value) {
    return (0, node_crypto_1.createHash)("sha256").update((0, exports.canonicalExportShapeValue)(value)).digest("hex");
};
exports.digestExportShapeValue = digestExportShapeValue;
