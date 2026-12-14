"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rawBinarySelectionError = exports.admitRawBinary = exports.validateRawBinaryLength = exports.parseRawBinaryEntryPoint = exports.rawBinaryEntryPointSchema = exports.binaryArchitectureSchema = exports.BINARY_ARCHITECTURES = void 0;
var zod_1 = require("zod");
var result_js_1 = require("./result.js");
/** Caller-visible CPU families admitted for headerless raw binaries. */
exports.BINARY_ARCHITECTURES = [
    "x86",
    "x86_64",
    "arm",
    "arm64",
    "6502",
    "m68k",
];
/** Provider-neutral CPU family for a caller-supplied raw-binary load. */
exports.binaryArchitectureSchema = zod_1.z.enum(exports.BINARY_ARCHITECTURES);
var RAW_BINARY_ENTRY_POINT = /^0x[0-9A-Fa-f]{1,16}$/u;
/** Hexadecimal load and entry address; file offset 0 is mapped here. */
exports.rawBinaryEntryPointSchema = zod_1.z
    .string()
    .regex(RAW_BINARY_ENTRY_POINT, {
    message: "entry_point must be a hexadecimal address of the form 0x…",
});
/** Parse a caller-supplied hex entry while preserving the source spelling. */
var parseRawBinaryEntryPoint = function (value) {
    if (!RAW_BINARY_ENTRY_POINT.test(value))
        return (0, result_js_1.err)("entry_point must be a hexadecimal address of the form 0x…");
    var parsed = BigInt(value);
    return (0, result_js_1.ok)({
        source: value,
        canonical: "0x".concat(parsed.toString(16)),
        value: parsed,
    });
};
exports.parseRawBinaryEntryPoint = parseRawBinaryEntryPoint;
/** Reject empty or non-integral file extents for a headerless image. */
var validateRawBinaryLength = function (length) {
    return Number.isSafeInteger(length) && length >= 1
        ? (0, result_js_1.ok)(null)
        : (0, result_js_1.err)("raw-binary requires at least one file byte");
};
exports.validateRawBinaryLength = validateRawBinaryLength;
var addressWidth = function (architecture) {
    return architecture === "6502"
        ? 0xffffn
        : architecture === "x86" ||
            architecture === "arm" ||
            architecture === "m68k"
            ? 0xffffffffn
            : 0xffffffffffffffffn;
};
/** Validate architecture, entry, and that the mapped image fits the CPU width. */
var admitRawBinary = function (input) {
    var architecture = exports.binaryArchitectureSchema.safeParse(input.architecture);
    if (!architecture.success)
        return (0, result_js_1.err)({
            reason: "raw-binary format requires architecture (x86, x86_64, arm, arm64, 6502, or m68k)",
            constraint: "load_selection_rejected",
        });
    if (typeof input.entryPoint !== "string")
        return (0, result_js_1.err)({
            reason: "raw-binary format requires entry_point as a hexadecimal address of the form 0x…",
            constraint: "load_selection_rejected",
        });
    var entry = (0, exports.parseRawBinaryEntryPoint)(input.entryPoint);
    if (!entry.ok)
        return (0, result_js_1.err)({
            reason: entry.error,
            constraint: "load_selection_rejected",
        });
    if ((architecture.data === "arm" || architecture.data === "arm64") &&
        entry.value.value % 4n !== 0n)
        return (0, result_js_1.err)({
            reason: "raw-binary ".concat(architecture.data, " entry_point ").concat(entry.value.canonical, " must be 4-byte aligned"),
            constraint: "load_selection_rejected",
        });
    // 68000-family instruction words are fetched from even addresses.
    if (architecture.data === "m68k" && entry.value.value % 2n !== 0n)
        return (0, result_js_1.err)({
            reason: "raw-binary m68k entry_point ".concat(entry.value.canonical, " must be 2-byte aligned"),
            constraint: "load_selection_rejected",
        });
    var length = (0, exports.validateRawBinaryLength)(input.fileBytes);
    if (!length.ok)
        return (0, result_js_1.err)({
            reason: length.error,
            constraint: "file_format_rejected",
        });
    var last = entry.value.value + BigInt(input.fileBytes) - 1n;
    var max = addressWidth(architecture.data);
    if (entry.value.value > max || last > max)
        return (0, result_js_1.err)({
            reason: "raw-binary mapping from ".concat(entry.value.canonical, " must fit in the ").concat(architecture.data, " address width"),
            constraint: "load_selection_rejected",
        });
    return (0, result_js_1.ok)({
        architecture: architecture.data,
        entryPoint: entry.value.canonical,
        entryPointSource: entry.value.source,
    });
};
exports.admitRawBinary = admitRawBinary;
/** Describe the format/architecture/entry pairing without performing I/O. */
var rawBinarySelectionError = function (input) {
    var hasArchitecture = input.architecture !== undefined;
    var hasEntry = input.entryPoint !== undefined;
    if (input.format === "raw-binary") {
        if (!hasArchitecture || !hasEntry)
            return "format=raw-binary requires architecture and entry_point";
        return undefined;
    }
    if (hasArchitecture || hasEntry)
        return "architecture and entry_point apply only with format=raw-binary";
    return undefined;
};
exports.rawBinarySelectionError = rawBinarySelectionError;
