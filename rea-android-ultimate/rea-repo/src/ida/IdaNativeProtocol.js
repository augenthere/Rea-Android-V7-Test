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
exports.nativeTools = exports.nativeLiteralSearchPattern = exports.nativeXrefsSchema = exports.nativeCalleesSchema = exports.nativeDecompileSchema = exports.nativeDisassemblySchema = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var IdaProtocolValues_js_1 = require("./IdaProtocolValues.js");
/** Native MCP renders an assembly header followed by bare hexadecimal coordinates. */
var nativeAssemblySchema = IdaProtocolValues_js_1.disassemblySchema
    .omit({ lines: true })
    .extend({
    lines: zod_1.z.string(),
})
    .transform(function (asm) {
    var _a = asm.lines.split("\n"), header = _a[0], body = _a.slice(1);
    var match = header === null || header === void 0 ? void 0 : header.match(/^(.+) \((.*) @ (0x[0-9a-f]+)\):$/iu);
    if ((match === null || match === void 0 ? void 0 : match[1]) !== asm.name ||
        IdaProtocolValues_js_1.idaAddressSchema.parse(match === null || match === void 0 ? void 0 : match[3]) !== asm.start_ea)
        throw new analysisErrorCore_js_1.AnalysisProtocolError("Native IDA assembly header contradicts its function identity.");
    return __assign(__assign({}, asm), { lines: body.map(function (line) {
            var _a;
            var item = line.match(/^([0-9a-f]+)  (.*)$/iu);
            if (item === null)
                throw new analysisErrorCore_js_1.AnalysisProtocolError("Native IDA returned an unsupported assembly line.");
            return {
                address: IdaProtocolValues_js_1.idaAddressSchema.parse(item[1]),
                instruction: (_a = item[2]) !== null && _a !== void 0 ? _a : "",
            };
        }) });
});
/** Native assembly retains the same explicit pagination cursor as modern MCP. */
exports.nativeDisassemblySchema = zod_1.z.object({
    asm: nativeAssemblySchema.nullable(),
    error: zod_1.z.string().optional(),
    cursor: IdaProtocolValues_js_1.cursorSchema,
});
/** GUI decompilation reports the resolved entry and an explicit success/failure. */
exports.nativeDecompileSchema = zod_1.z.object({
    addr: IdaProtocolValues_js_1.idaAddressSchema,
    ok: zod_1.z.boolean(),
    pseudocode: zod_1.z.string().min(1).optional(),
    lines: zod_1.z.number().int().nonnegative().optional(),
    error: zod_1.z.string().optional(),
});
/** Native relationship successes explicitly carry null errors. Normalize that omission here. */
var nativeErrorSchema = zod_1.z
    .string()
    .nullish()
    .transform(function (value) { return value !== null && value !== void 0 ? value : undefined; });
exports.nativeCalleesSchema = zod_1.z
    .array(IdaProtocolValues_js_1.modernCalleesSchema.element
    .extend({ error: nativeErrorSchema })
    .transform(function (page) {
    if (page.error === undefined &&
        page.callees !== null &&
        page.more === undefined)
        throw new analysisErrorCore_js_1.AnalysisProtocolError("Native IDA callees omitted an explicit truncation marker.");
    return page;
}))
    .length(1);
exports.nativeXrefsSchema = zod_1.z
    .array(IdaProtocolValues_js_1.modernXrefsSchema.element.extend({ error: nativeErrorSchema }))
    .length(1);
/**
 * Native regexes fold bytes, while REA's insensitive literal search folds
 * Unicode strings. Include every non-ASCII value as a candidate, then apply
 * REA's exact predicate. Ill-formed UTF-16 cannot cross upstream JSON/UTF-8.
 */
var nativeLiteralSearchPattern = function (pattern, caseSensitive) {
    if (/[\uD800-\uDFFF]/u.test(pattern))
        return undefined;
    var literal = (caseSensitive ? pattern : pattern.toLowerCase()).replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
    // Spell ASCII variants explicitly rather than depending on an upstream locale.
    if (!caseSensitive)
        literal = literal.replace(/[a-z]/gu, function (char) { return "[".concat(char).concat(char.toUpperCase(), "]"); });
    return caseSensitive ? literal : "(?:".concat(literal, ")|[\\x80-\\xff]");
};
exports.nativeLiteralSearchPattern = nativeLiteralSearchPattern;
/** Read-only tools required from the native bridge; GUI lifecycle tools are excluded. */
exports.nativeTools = [
    "list_funcs",
    "lookup_funcs",
    "find_regex",
    "decompile",
    "disasm",
    "callees",
    "xrefs_to",
];
