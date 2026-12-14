"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.binarySessionInputSchema = void 0;
var zod_1 = require("zod");
var node_path_1 = require("node:path");
var localPath_js_1 = require("../domain/localPath.js");
/** Optional expectations used to compare the live session with its caller. */
exports.binarySessionInputSchema = zod_1.z.strictObject({
    expected_package_version: zod_1.z.string().min(1).optional(),
    expected_catalog_digest: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .optional(),
    expected_server_path: localPath_js_1.localPathStringSchema
        .refine(node_path_1.isAbsolute, {
        message: "expected_server_path must be an absolute local filesystem path (for example /opt/rea/dist/main.js)",
    })
        .describe("Absolute local filesystem path expected for the running server; relative paths are rejected.")
        .optional(),
});
