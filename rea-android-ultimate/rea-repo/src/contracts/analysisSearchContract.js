"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analysisSearchInput = void 0;
var zod_1 = require("zod");
/** Shared provider search input fields. */
exports.analysisSearchInput = {
    pattern: zod_1.z
        .string()
        .min(1)
        .describe("The literal text or regex pattern to search for"),
    mode: zod_1.z.enum(["literal", "regex"]).default("literal"),
    case_sensitive: zod_1.z.boolean().default(false).describe("Whether to match case"),
    document: zod_1.z.string().optional().describe("The document name"),
};
