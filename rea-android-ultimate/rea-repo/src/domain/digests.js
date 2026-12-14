"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isDigest = exports.prefixedDigestSchema = exports.digestSchema = exports.SHA256_PATTERN = void 0;
var zod_1 = require("zod");
/**
 * Canonical digest and identifier shapes.
 *
 * These were previously a hand-copied regex in ~30 modules: 32 local
 * `digestSchema` definitions plus a distinct literal for each of roughly
 * thirty `prefix_hash` identifier families. Nothing kept them in step, so a
 * change to what counts as a digest had to be found and repeated by hand.
 *
 * One owner means the shape is stated once, and a new identifier family
 * cannot accidentally invent its own spelling of "lowercase sha256".
 */
/** Lowercase hex SHA-256, as every digest in the system is emitted. */
exports.SHA256_PATTERN = /^[a-f0-9]{64}$/u;
/** A bare artifact/content digest. */
exports.digestSchema = zod_1.z.string().regex(exports.SHA256_PATTERN);
/**
 * A namespaced identifier: `<prefix>_<64 lowercase hex>`. Prefixes keep
 * identifiers from different families apart at a glance and make a
 * mis-pasted identifier from another family fail validation rather than
 * resolve to the wrong object.
 */
var prefixedDigestSchema = function (prefix) {
    return zod_1.z
        .string()
        .regex(new RegExp("^".concat(prefix, "_[a-f0-9]{64}$"), "u"), "Expected a ".concat(prefix, "_ prefixed lowercase sha256 digest"));
};
exports.prefixedDigestSchema = prefixedDigestSchema;
/** True when `value` is a bare digest. */
var isDigest = function (value) {
    return typeof value === "string" && exports.SHA256_PATTERN.test(value);
};
exports.isDigest = isDigest;
