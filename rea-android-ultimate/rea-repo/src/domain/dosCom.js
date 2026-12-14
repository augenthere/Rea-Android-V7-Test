"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateDosComLength = exports.executableFormatHintSchema = void 0;
var zod_1 = require("zod");
var result_js_1 = require("./result.js");
/** Headerless executable interpretation explicitly selected by the caller. */
exports.executableFormatHintSchema = zod_1.z.enum(["dos-com", "raw-binary"]);
/** Validate the single 64 KiB COM segment, excluding its 256-byte PSP prefix. */
var validateDosComLength = function (length) {
    return Number.isSafeInteger(length) && length >= 1 && length <= 0xff00
        ? (0, result_js_1.ok)(null)
        : (0, result_js_1.err)("DOS COM requires 1..65280 file bytes (64 KiB segment minus the 256-byte PSP prefix)");
};
exports.validateDosComLength = validateDosComLength;
