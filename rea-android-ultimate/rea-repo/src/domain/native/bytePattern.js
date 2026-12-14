"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.byteSearchResultSchema = exports.validateBytePattern = exports.parseBytePattern = exports.bytePatternFields = void 0;
var zod_1 = require("zod");
var addressCoordinate_js_1 = require("./addressCoordinate.js");
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var result_js_1 = require("../result.js");
/** Byte pairs, with whole-byte wildcards; explicit masks can select individual bits. */
exports.bytePatternFields = {
    pattern: zod_1.z
        .string()
        .regex(/^([0-9a-fA-F]{2}|\?\?)(\s*([0-9a-fA-F]{2}|\?\?))*$/u),
    mask: zod_1.z
        .string()
        .regex(/^[0-9a-fA-F]{2}(\s*[0-9a-fA-F]{2})*$/u)
        .optional(),
};
/** Parse once at the input boundary, retaining typed correction issues. */
var parseBytePattern = function (pattern, mask) {
    var _a;
    var invalid = function (field, message) {
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("search_bytes", undefined, [
            { path: [field], reason: "invalid_value", message: message },
        ]));
    };
    if (!exports.bytePatternFields.pattern.safeParse(pattern).success)
        return invalid("pattern", "Use hexadecimal byte pairs or ?? wildcards");
    if (mask !== undefined && !exports.bytePatternFields.mask.safeParse(mask).success)
        return invalid("mask", "Use hexadecimal mask byte pairs");
    var pairs = (_a = pattern.replace(/\s/gu, "").match(/../gu)) !== null && _a !== void 0 ? _a : [];
    var maskPairs = mask === null || mask === void 0 ? void 0 : mask.replace(/\s/gu, "").match(/../gu);
    if (maskPairs && maskPairs.length !== pairs.length)
        return invalid("mask", "Mask length must equal pattern length");
    var bytes = pairs.map(function (pair) {
        return pair === "??" ? 0 : Number.parseInt(pair, 16);
    });
    var masks = pairs.map(function (pair, index) { var _a; return pair === "??" ? 0 : Number.parseInt((_a = maskPairs === null || maskPairs === void 0 ? void 0 : maskPairs[index]) !== null && _a !== void 0 ? _a : "ff", 16); });
    if (!masks.some(function (value) { return value !== 0; }))
        return invalid("pattern", "Pattern must constrain at least one bit");
    return (0, result_js_1.ok)({ bytes: bytes, masks: masks });
};
exports.parseBytePattern = parseBytePattern;
/** Shared semantic validation for public and provider inputs. */
var validateBytePattern = function (value, context) {
    var _a;
    var parsed = (0, exports.parseBytePattern)(value.pattern, value.mask);
    if (!parsed.ok)
        for (var _i = 0, _b = parsed.error.issues; _i < _b.length; _i++) {
            var issue = _b[_i];
            context.addIssue({
                code: "custom",
                path: __spreadArray([], issue.path, true),
                message: (_a = issue.message) !== null && _a !== void 0 ? _a : "Invalid byte pattern",
            });
        }
};
exports.validateBytePattern = validateBytePattern;
var coverageBlock = zod_1.z
    .strictObject({
    segment: zod_1.z.string(),
    start: zod_1.z.string(),
    end: zod_1.z.string(),
    bytes: zod_1.z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
})
    .superRefine(function (value, context) {
    var start = (0, addressCoordinate_js_1.addressCoordinate)(value.start);
    var end = (0, addressCoordinate_js_1.addressCoordinate)(value.end);
    if (start === null ||
        end === null ||
        start.space !== end.space ||
        start.offset > end.offset ||
        end.offset - start.offset + 1n !== BigInt(value.bytes))
        context.addIssue({
            code: "custom",
            message: "Byte coverage must equal its inclusive address range in one space",
        });
});
/** Inclusive page coverage; matches never span memory blocks. */
exports.byteSearchResultSchema = zod_1.z
    .strictObject({
    matches: zod_1.z
        .array(zod_1.z.strictObject({
        address: zod_1.z.string(),
        segment: zod_1.z.string(),
        file_offset: zod_1.z
            .number()
            .int()
            .nonnegative()
            .max(Number.MAX_SAFE_INTEGER)
            .nullable(),
        procedure: zod_1.z
            .strictObject({ address: zod_1.z.string(), name: zod_1.z.string() })
            .nullable(),
    }))
        .max(1000),
    searched: zod_1.z.strictObject({
        blocks: zod_1.z.array(coverageBlock),
        bytes: zod_1.z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
        skipped_uninitialized: zod_1.z.array(coverageBlock),
        skipped_not_loaded: zod_1.z.array(coverageBlock),
    }),
    complete: zod_1.z.boolean(),
    next_cursor: zod_1.z.string().min(1).nullable(),
})
    .superRefine(function (value, context) {
    if (value.complete !== (value.next_cursor === null) ||
        value.searched.bytes !==
            value.searched.blocks.reduce(function (sum, block) { return sum + block.bytes; }, 0))
        context.addIssue({
            code: "custom",
            message: "Byte search coverage and continuation disagree",
        });
});
