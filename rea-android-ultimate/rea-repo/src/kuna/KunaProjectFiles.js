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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.scanKunaAssembly = exports.parseKunaInventory = exports.scanKunaProjectSource = exports.parseKunaExportSummary = void 0;
var zod_1 = require("zod");
var result_js_1 = require("../domain/result.js");
// Rendered by kuna-console's `render_c`: `// Function: {name} @ 0x{addr:x}`,
// or `... @ 0x{addr:x}  (error: {message})` for a failed function. A name
// can itself contain " @ ", so the address is the last such field.
var HEADER = /^\/\/ Function: (.+) @ (0x[0-9a-f]+)(?: {2}\(error: (.*)\))?$/u;
var HEADER_PREFIX = "// Function: ";
/** Kuna's completed-export summary on stdout: `functions: N ok, M failed`. */
var SUMMARY = /functions: (\d+) ok, (\d+) failed/u;
/** Read the completed-file summary Kuna prints after finalizing an export. */
var parseKunaExportSummary = function (stdout) {
    var match = SUMMARY.exec(stdout);
    if ((match === null || match === void 0 ? void 0 : match[1]) === undefined || match[2] === undefined)
        return undefined;
    return { decompiled: Number(match[1]), failed: Number(match[2]) };
};
exports.parseKunaExportSummary = parseKunaExportSummary;
/** A structural line longer than this is not one Kuna wrote. */
var MAX_KEPT_LINE_BYTES = 64 * 1024;
/**
 * Stream a file's lines, keeping the text of only the lines whose first
 * `headBytes` bytes `keep` accepts. Every other line is skipped without being
 * buffered, so a large export is never held in memory.
 */
var scanLines = function (chunks, headBytes, keep) { return __awaiter(void 0, void 0, void 0, function () {
    var lines, offset, lineStart, line, lineBytes, decided, chunk, position, newline, end, segment, e_1_1, head;
    var _a, chunks_1, chunks_1_1;
    var _b, e_1, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                lines = [];
                offset = 0;
                lineStart = 0;
                line = [];
                lineBytes = 0;
                decided = false;
                _e.label = 1;
            case 1:
                _e.trys.push([1, 6, 7, 12]);
                _a = true, chunks_1 = __asyncValues(chunks);
                _e.label = 2;
            case 2: return [4 /*yield*/, chunks_1.next()];
            case 3:
                if (!(chunks_1_1 = _e.sent(), _b = chunks_1_1.done, !_b)) return [3 /*break*/, 5];
                _d = chunks_1_1.value;
                _a = false;
                chunk = _d;
                position = 0;
                while (position < chunk.length) {
                    newline = chunk.indexOf(0x0a, position);
                    end = newline === -1 ? chunk.length : newline;
                    if (line !== undefined) {
                        segment = chunk.subarray(position, end);
                        line.push(segment);
                        lineBytes += segment.length;
                        if (!decided && (lineBytes >= headBytes || newline !== -1)) {
                            decided = true;
                            if (!keep(Buffer.concat(line).subarray(0, headBytes)))
                                line = undefined;
                        }
                        if (line !== undefined && lineBytes > MAX_KEPT_LINE_BYTES)
                            return [2 /*return*/, (0, result_js_1.err)("the line at byte ".concat(String(lineStart), " is too long"))];
                    }
                    if (newline === -1)
                        break;
                    if (line !== undefined)
                        lines.push({
                            offset: lineStart,
                            text: Buffer.concat(line).toString("utf8"),
                        });
                    position = newline + 1;
                    lineStart = offset + position;
                    line = [];
                    lineBytes = 0;
                    decided = false;
                }
                offset += chunk.length;
                _e.label = 4;
            case 4:
                _a = true;
                return [3 /*break*/, 2];
            case 5: return [3 /*break*/, 12];
            case 6:
                e_1_1 = _e.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 12];
            case 7:
                _e.trys.push([7, , 10, 11]);
                if (!(!_a && !_b && (_c = chunks_1.return))) return [3 /*break*/, 9];
                return [4 /*yield*/, _c.call(chunks_1)];
            case 8:
                _e.sent();
                _e.label = 9;
            case 9: return [3 /*break*/, 11];
            case 10:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 11: return [7 /*endfinally*/];
            case 12:
                if (line !== undefined && lineBytes > 0) {
                    head = Buffer.concat(line);
                    if (decided || keep(head.subarray(0, headBytes)))
                        lines.push({ offset: lineStart, text: head.toString("utf8") });
                }
                return [2 /*return*/, (0, result_js_1.ok)({ lines: lines, bytes: offset })];
        }
    });
}); };
var HEADER_PREFIX_BYTES = Buffer.from(HEADER_PREFIX);
/**
 * Split a finished export's `.c` into its function blocks.
 *
 * The `#include` preamble precedes the first header. The header count must
 * equal the functions Kuna reported, and every address must be distinct; an
 * export that fails either check is not a usable function inventory.
 */
var scanKunaProjectSource = function (chunks, summary) { return __awaiter(void 0, void 0, void 0, function () {
    var scanned, headers, _i, _a, _b, offset, text, match, total, expected, failed, addresses, functions, _c, _d, _e, index, header, end;
    var _f, _g, _h;
    return __generator(this, function (_j) {
        switch (_j.label) {
            case 0: return [4 /*yield*/, scanLines(chunks, HEADER_PREFIX_BYTES.length, function (head) {
                    return head.equals(HEADER_PREFIX_BYTES);
                })];
            case 1:
                scanned = _j.sent();
                if (!scanned.ok)
                    return [2 /*return*/, scanned];
                headers = [];
                for (_i = 0, _a = scanned.value.lines; _i < _a.length; _i++) {
                    _b = _a[_i], offset = _b.offset, text = _b.text;
                    match = HEADER.exec(text);
                    if ((match === null || match === void 0 ? void 0 : match[1]) === undefined || match[2] === undefined)
                        return [2 /*return*/, (0, result_js_1.err)("unrecognized function header at byte ".concat(String(offset)))];
                    headers.push({
                        name: match[1],
                        address: match[2],
                        error: (_f = match[3]) !== null && _f !== void 0 ? _f : null,
                        offset: offset,
                    });
                }
                total = scanned.value.bytes;
                expected = summary.decompiled + summary.failed;
                if (headers.length !== expected)
                    return [2 /*return*/, (0, result_js_1.err)("the .c holds ".concat(String(headers.length), " function headers but Kuna reported ").concat(String(expected), " functions"))];
                failed = headers.filter(function (_a) {
                    var error = _a.error;
                    return error !== null;
                }).length;
                if (failed !== summary.failed)
                    return [2 /*return*/, (0, result_js_1.err)("the .c marks ".concat(String(failed), " failed functions but Kuna reported ").concat(String(summary.failed)))];
                addresses = new Set();
                functions = [];
                for (_c = 0, _d = headers.entries(); _c < _d.length; _c++) {
                    _e = _d[_c], index = _e[0], header = _e[1];
                    if (addresses.has(header.address))
                        return [2 /*return*/, (0, result_js_1.err)("the .c repeats address ".concat(header.address))];
                    addresses.add(header.address);
                    end = (_h = (_g = headers[index + 1]) === null || _g === void 0 ? void 0 : _g.offset) !== null && _h !== void 0 ? _h : total;
                    functions.push({
                        name: header.name,
                        address: header.address,
                        cOffset: header.offset,
                        cLength: end - header.offset,
                        error: header.error,
                    });
                }
                return [2 /*return*/, (0, result_js_1.ok)(functions)];
        }
    });
}); };
exports.scanKunaProjectSource = scanKunaProjectSource;
var inventorySchema = zod_1.z.object({
    functions: zod_1.z.array(zod_1.z.object({
        name: zod_1.z.string(),
        address_hex: zod_1.z.string().regex(/^0x[0-9a-f]+$/u),
        aliases: zod_1.z.array(zod_1.z.string()),
        size: zod_1.z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
    })),
});
/** Parse the callable-symbol inventory `kuna functions --json` writes. */
var parseKunaInventory = function (text) {
    var _a, _b;
    var value;
    try {
        value = JSON.parse(text);
    }
    catch (_c) {
        return (0, result_js_1.err)("the function inventory is not JSON");
    }
    var parsed = inventorySchema.safeParse(value);
    if (!parsed.success)
        return (0, result_js_1.err)("the function inventory does not match Kuna's document: ".concat((_b = (_a = parsed.error.issues[0]) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : "invalid"));
    return (0, result_js_1.ok)(parsed.data.functions.map(function (entry) { return ({
        name: entry.name,
        address: entry.address_hex,
        aliases: entry.aliases,
        size: entry.size,
    }); }));
};
exports.parseKunaInventory = parseKunaInventory;
// Rendered by kuna-console: `{name}:  ; 0x{addr:x}` at column 0, optionally
// followed by ` = dat_{addr:x}` in the data tail. A code label's listing runs
// to the next label, the next `; --- ` section marker, or the end of the file.
var LABEL = /^(.+):  ; (0x[0-9a-f]+)(?: = dat_[0-9a-f]+)?$/u;
var SECTION_MARKER = "; --- ";
var DATA_MARKER = "; --- data ---";
var SPACE = 0x20;
var TAB = 0x09;
/** Index the labels of an export's `.asm` without holding the file in memory. */
var scanKunaAssembly = function (chunks) { return __awaiter(void 0, void 0, void 0, function () {
    var scanned, code, data, inData, open, close, _i, _a, _b, offset, text, match;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0: return [4 /*yield*/, scanLines(chunks, 1, function (head) { return head[0] !== SPACE && head[0] !== TAB && head.length > 0; })];
            case 1:
                scanned = _c.sent();
                if (!scanned.ok)
                    return [2 /*return*/, scanned];
                code = new Map();
                data = new Map();
                inData = false;
                close = function (end) {
                    if (open === undefined)
                        return;
                    code.set(open.address, __assign(__assign({}, open), { length: end - open.offset }));
                    open = undefined;
                };
                for (_i = 0, _a = scanned.value.lines; _i < _a.length; _i++) {
                    _b = _a[_i], offset = _b.offset, text = _b.text;
                    if (text.startsWith(SECTION_MARKER)) {
                        close(offset);
                        if (text.startsWith(DATA_MARKER))
                            inData = true;
                        continue;
                    }
                    match = LABEL.exec(text);
                    if ((match === null || match === void 0 ? void 0 : match[1]) === undefined || match[2] === undefined)
                        continue;
                    if (inData) {
                        if (!data.has(match[2]))
                            data.set(match[2], match[1]);
                        continue;
                    }
                    close(offset);
                    if (code.has(match[2]))
                        return [2 /*return*/, (0, result_js_1.err)("the .asm repeats code address ".concat(match[2]))];
                    open = { name: match[1], address: match[2], offset: offset };
                }
                close(scanned.value.bytes);
                return [2 /*return*/, (0, result_js_1.ok)({ code: code, data: data })];
        }
    });
}); };
exports.scanKunaAssembly = scanKunaAssembly;
