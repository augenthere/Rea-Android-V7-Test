"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isPathWithinRoot = exports.localPathStringSchema = exports.nulFreeStringSchema = void 0;
var node_path_1 = require("node:path");
var zod_1 = require("zod");
/**
 * Reject OS-invalid NUL bytes in a local filesystem name. This is not a path
 * shape check: an empty or relative value is admitted here and narrowed by the
 * callers that need a nonempty or absolute path.
 *
 * The pattern spells NUL as `\x00` rather than `\u0000`. Both accept exactly the
 * same strings. The hex form also avoids the short `\0` spelling rejected by
 * strict schema consumers. A client can reject its entire tool request when
 * one advertised pattern cannot compile. See `offsetDateTimeSchema` for the
 * same hex-escape convention.
 */
exports.nulFreeStringSchema = zod_1.z
    .string()
    .regex(/^[^\x00]*$/u, "Local filesystem paths cannot contain NUL");
/** A selected local filesystem path: nonempty and free of NUL bytes. */
exports.localPathStringSchema = exports.nulFreeStringSchema.min(1);
/** Test lexical containment on the host platform; callers must resolve symlinks first. */
var isPathWithinRoot = function (root, path) {
    var value = (0, node_path_1.relative)(root, path);
    return (value === "" ||
        (value !== ".." && !value.startsWith("..".concat(node_path_1.sep)) && !(0, node_path_1.isAbsolute)(value)));
};
exports.isPathWithinRoot = isPathWithinRoot;
