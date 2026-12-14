"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.javaScriptSourceSelectionSchema = exports.javaScriptSourcePathsSchema = void 0;
var zod_1 = require("zod");
/** Exact inventoried paths selected for text acquisition and static analysis. */
exports.javaScriptSourcePathsSchema = zod_1.z
    .array(zod_1.z.string().min(1))
    .min(1)
    .describe("Exact relevant file paths from the artifact inventory, relative to the application root, analyzed in first-request order before unselected scopes; no globs or implicit dependencies. Omit to analyze all sources.");
/** Caller scope retained independently of analysis success or completeness. */
exports.javaScriptSourceSelectionSchema = zod_1.z.strictObject({
    requested_paths: exports.javaScriptSourcePathsSchema,
    unselected_files: zod_1.z.number().int().min(0),
});
