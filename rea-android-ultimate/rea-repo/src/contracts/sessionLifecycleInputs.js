"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.closeBinaryInputSchema = exports.openBinaryInputSchema = void 0;
var node_path_1 = require("node:path");
var dosCom_js_1 = require("../domain/dosCom.js");
var localPath_js_1 = require("../domain/localPath.js");
var rawBinary_js_1 = require("../domain/rawBinary.js");
var zod_1 = require("zod");
var providerSelection_js_1 = require("./providerSelection.js");
/** Caller-supplied analysis snapshot path; must name its destination absolutely. */
var snapshotPathSchema = localPath_js_1.localPathStringSchema
    .refine(node_path_1.isAbsolute, {
    message: "snapshot_path must be an absolute local filesystem path (for example /tmp/rea/analysis.json or C:\\rea\\analysis.json)",
})
    .describe("Absolute local filesystem path for the analysis snapshot; relative paths are rejected.");
/** Caller-supplied analysis target path; must name the target absolutely. */
var binaryTargetPathSchema = localPath_js_1.localPathStringSchema
    .refine(node_path_1.isAbsolute, {
    message: "path must be an absolute local filesystem path (for example /tmp/fixture.bin or C:\\analysis\\fixture.bin)",
})
    .describe("Absolute local filesystem path for the analysis target; relative paths are rejected.");
/** Input contract for opening a target with an optional staged snapshot. */
exports.openBinaryInputSchema = zod_1.z
    .strictObject({
    path: binaryTargetPathSchema,
    format: dosCom_js_1.executableFormatHintSchema
        .optional()
        .describe("Explicit headerless interpretation: dos-com or raw-binary. Omission preserves header-based detection."),
    architecture: rawBinary_js_1.binaryArchitectureSchema
        .optional()
        .describe("Caller-supplied CPU family. Required with format=raw-binary; rejected otherwise."),
    entry_point: rawBinary_js_1.rawBinaryEntryPointSchema
        .optional()
        .describe("Caller-supplied load and entry address (0xhex). File offset 0 is mapped here. Required with format=raw-binary; rejected otherwise."),
    provider_id: providerSelection_js_1.analysisProviderSelectorSchema.optional(),
    snapshot_path: snapshotPathSchema.optional(),
})
    .superRefine(function (value, context) {
    var pairing = (0, rawBinary_js_1.rawBinarySelectionError)(__assign(__assign(__assign({}, (value.format === undefined ? {} : { format: value.format })), (value.architecture === undefined
        ? {}
        : { architecture: value.architecture })), (value.entry_point === undefined
        ? {}
        : { entryPoint: value.entry_point })));
    if (pairing === undefined)
        return;
    context.addIssue({
        code: "custom",
        path: value.format === "raw-binary"
            ? value.architecture === undefined
                ? ["architecture"]
                : ["entry_point"]
            : value.architecture === undefined
                ? ["entry_point"]
                : ["architecture"],
        message: pairing,
    });
});
/** Input contract for closing a target after an optional atomic snapshot. */
exports.closeBinaryInputSchema = zod_1.z.strictObject({
    snapshot_path: snapshotPathSchema.optional(),
    overwrite: zod_1.z.boolean().default(false),
});
