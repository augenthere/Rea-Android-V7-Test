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
exports.mapHopperFileOffset = mapHopperFileOffset;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var machoContainer_js_1 = require("../domain/apple/machoContainer.js");
var result_js_1 = require("../domain/result.js");
var OPERATION = "address_to_file_offset";
var MAX_FAT_ARCHITECTURES = 128;
var PREFIX_BYTES = 8 + MAX_FAT_ARCHITECTURES * 32;
var observationSchema = zod_1.z.strictObject({
    address: zod_1.z.string().regex(/^0x[0-9a-f]+$/u),
    provider_file_offset: zod_1.z
        .number()
        .int()
        .nonnegative()
        .max(Number.MAX_SAFE_INTEGER),
    provider_source_path: zod_1.z.string().nullable(),
    provider_image_header_hex: zod_1.z
        .string()
        .regex(/^[a-f0-9]{24}$/u)
        .nullable(),
});
/** Bind native image-relative offsets to coordinates in the admitted source bytes. */
function mapHopperFileOffset(target, value, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var parsed, observation, partial, unavailable, captured, snapshot, reason, mapped, cause_1, reason, code;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    parsed = observationSchema.safeParse(value);
                    if (!parsed.success)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Hopper's native file mapping observation is malformed"))];
                    observation = parsed.data;
                    partial = function (reason) { return (__assign(__assign({ operation: OPERATION }, observation), { original_file_offset: { available: false, reason: reason } })); };
                    unavailable = function (reason) {
                        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("hopper", OPERATION, reason, {
                            partialObservation: partial(reason),
                        }));
                    };
                    if (target.kind !== "executable")
                        return [2 /*return*/, unavailable("The selected database digest does not identify its original executable bytes. Open that executable to verify original-file coordinates; read_bytes still exposes the database's native bytes.")];
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                                partialObservation: partial("Source verification was cancelled"),
                            }))];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, snapshotFromPath(target.path, signal)];
                case 2:
                    captured = _a.sent();
                    if (!captured.ok)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, target.path, captured.error, {
                                partialObservation: partial(captured.error),
                            }))];
                    snapshot = captured.value;
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                                partialObservation: partial("Source verification was cancelled"),
                            }))];
                    if (snapshot.sha256 !== target.sha256) {
                        reason = "Source ".concat(target.path, " differs from the admitted artifact: expected SHA-256 ").concat(target.sha256, ", observed ").concat(snapshot.sha256, ". Reopen the changed source for a new analysis identity.");
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, target.path, reason, {
                                partialObservation: partial(reason),
                            }))];
                    }
                    mapped = originalOffset(snapshot, observation);
                    if (!mapped.ok)
                        return [2 /*return*/, unavailable(mapped.error)];
                    return [2 /*return*/, (0, result_js_1.ok)({
                            address: observation.address,
                            file_offset: mapped.value + observation.provider_file_offset,
                            provider_file_offset: observation.provider_file_offset,
                            image_base_file_offset: mapped.value,
                            source_path: target.path,
                        })];
                case 3:
                    cause_1 = _a.sent();
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                                cause: cause_1,
                                partialObservation: partial("Source verification was cancelled"),
                            }))];
                    reason = "Cannot verify original source bytes: ".concat(cause_1 instanceof Error ? cause_1.message : String(cause_1));
                    code = typeof cause_1 === "object" && cause_1 !== null && "code" in cause_1
                        ? cause_1.code
                        : undefined;
                    if (code === "EACCES" || code === "EPERM")
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisAccessDeniedError(OPERATION, target.path, code, {
                                cause: cause_1,
                                partialObservation: partial(reason),
                            }))];
                    return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(target.path, reason, {
                            cause: cause_1,
                            partialObservation: partial(reason),
                        }))];
                case 4: return [2 /*return*/];
            }
        });
    });
}
function snapshotFromPath(path, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var file, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, (0, promises_1.open)(path, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NONBLOCK)];
                case 1:
                    file = _b.sent();
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, , 5, 7]);
                    return [4 /*yield*/, file.stat()];
                case 3:
                    if (!(_b.sent()).isFile())
                        return [2 /*return*/, (0, result_js_1.err)("Source ".concat(path, " is no longer a regular file. Restore the admitted executable or reopen a regular source."))];
                    _a = result_js_1.ok;
                    return [4 /*yield*/, readSourceSnapshot(file, signal)];
                case 4: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
                case 5: return [4 /*yield*/, file.close()];
                case 6:
                    _b.sent();
                    return [7 /*endfinally*/];
                case 7: return [2 /*return*/];
            }
        });
    });
}
function fatLayout(prefix) {
    var magic = prefix.length < 4 ? 0 : prefix.readUInt32BE(0);
    if (![0xcafebabe, 0xbebafeca, 0xcafebabf, 0xbfbafeca].includes(magic))
        return (0, result_js_1.ok)(null);
    if (prefix.length < 8)
        return (0, result_js_1.err)("The original FAT header is truncated");
    var littleEndian = magic === 0xbebafeca || magic === 0xbfbafeca;
    var wide = magic === 0xcafebabf || magic === 0xbfbafeca;
    var count = littleEndian ? prefix.readUInt32LE(4) : prefix.readUInt32BE(4);
    if (count === 0 || count > MAX_FAT_ARCHITECTURES)
        return (0, result_js_1.err)("FAT architecture count is outside the supported 1..128 range");
    var tableEnd = 8 + count * (wide ? 32 : 20);
    var table = prefix.subarray(8, tableEnd);
    var parsed = (0, machoContainer_js_1.readFatSliceDeclarations)(table, { count: count, wide: wide, littleEndian: littleEndian });
    if (parsed.status !== "parsed")
        return (0, result_js_1.err)(parsed.reason);
    if (wide) {
        for (var _i = 0, _a = parsed.slices; _i < _a.length; _i++) {
            var slice = _a[_i];
            if ((littleEndian
                ? table.readUInt32LE(slice.index * 32 + 28)
                : table.readUInt32BE(slice.index * 32 + 28)) !== 0)
                return (0, result_js_1.err)("FAT64 architecture ".concat(slice.index, " has a nonzero reserved field"));
        }
    }
    return (0, result_js_1.ok)({ slices: parsed.slices, tableEnd: tableEnd });
}
function readSourceSnapshot(file, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var prefix, hash, size, layout, headers, capture, _a, _b, _c, chunk, bytes, e_1_1;
        var _d, e_1, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    prefix = Buffer.alloc(PREFIX_BYTES);
                    hash = (0, node_crypto_1.createHash)("sha256");
                    size = 0;
                    headers = new Map();
                    capture = function (bytes, position) {
                        if ((layout === null || layout === void 0 ? void 0 : layout.ok) !== true || layout.value === null)
                            return;
                        for (var _i = 0, _a = layout.value.slices; _i < _a.length; _i++) {
                            var slice = _a[_i];
                            var start = Math.max(position, slice.offset);
                            var end = Math.min(position + bytes.length, slice.offset + 12);
                            if (end <= start)
                                continue;
                            var header = headers.get(slice.index);
                            if (header === undefined) {
                                header = Buffer.alloc(12);
                                headers.set(slice.index, header);
                            }
                            bytes.copy(header, start - slice.offset, start - position, end - position);
                        }
                    };
                    _g.label = 1;
                case 1:
                    _g.trys.push([1, 6, 7, 12]);
                    _a = true, _b = __asyncValues(file.createReadStream(__assign({ start: 0, autoClose: false }, (signal === undefined ? {} : { signal: signal }))));
                    _g.label = 2;
                case 2: return [4 /*yield*/, _b.next()];
                case 3:
                    if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 5];
                    _f = _c.value;
                    _a = false;
                    chunk = _f;
                    bytes = Buffer.from(chunk);
                    hash.update(bytes);
                    if (size < prefix.length)
                        bytes.copy(prefix, size, 0, Math.min(bytes.length, prefix.length - size));
                    if (layout === undefined && size + bytes.length >= prefix.length) {
                        layout = fatLayout(prefix);
                        capture(prefix, 0);
                    }
                    capture(bytes, size);
                    size += bytes.length;
                    _g.label = 4;
                case 4:
                    _a = true;
                    return [3 /*break*/, 2];
                case 5: return [3 /*break*/, 12];
                case 6:
                    e_1_1 = _g.sent();
                    e_1 = { error: e_1_1 };
                    return [3 /*break*/, 12];
                case 7:
                    _g.trys.push([7, , 10, 11]);
                    if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 9];
                    return [4 /*yield*/, _e.call(_b)];
                case 8:
                    _g.sent();
                    _g.label = 9;
                case 9: return [3 /*break*/, 11];
                case 10:
                    if (e_1) throw e_1.error;
                    return [7 /*endfinally*/];
                case 11: return [7 /*endfinally*/];
                case 12:
                    if (layout === undefined) {
                        layout = fatLayout(prefix.subarray(0, size));
                        capture(prefix.subarray(0, size), 0);
                    }
                    return [2 /*return*/, { layout: layout, headers: headers, size: size, sha256: hash.digest("hex") }];
            }
        });
    });
}
function originalOffset(snapshot, observation) {
    var _a;
    var layout = snapshot.layout, size = snapshot.size, headers = snapshot.headers;
    if (!layout.ok)
        return layout;
    if (layout.value === null)
        return observation.provider_file_offset < size
            ? (0, result_js_1.ok)(0)
            : (0, result_js_1.err)("Provider mapping lies outside the admitted executable bytes");
    var header = observation.provider_image_header_hex === null
        ? null
        : Buffer.from(observation.provider_image_header_hex, "hex");
    var loadedMagic = header === null || header === void 0 ? void 0 : header.readUInt32BE(0);
    if (header === null ||
        loadedMagic === undefined ||
        ![0xfeedface, 0xfeedfacf, 0xcefaedfe, 0xcffaedfe].includes(loadedMagic))
        return (0, result_js_1.err)("Hopper did not expose the loaded Mach-O header needed to identify its FAT slice");
    var little = loadedMagic === 0xcefaedfe || loadedMagic === 0xcffaedfe;
    var cpu = little ? header.readUInt32LE(4) : header.readUInt32BE(4);
    var subtype = little ? header.readUInt32LE(8) : header.readUInt32BE(8);
    var matches = [];
    var ranges = __spreadArray([], layout.value.slices, true).sort(function (a, b) { return a.offset - b.offset; });
    for (var index = 1; index < ranges.length; index++) {
        var previous = ranges[index - 1];
        var current = ranges[index];
        if (previous !== undefined &&
            current !== undefined &&
            current.offset < previous.offset + previous.size)
            return (0, result_js_1.err)("Original FAT slices overlap");
    }
    for (var _i = 0, _b = layout.value.slices; _i < _b.length; _i++) {
        var slice = _b[_i];
        var reason = (0, machoContainer_js_1.validateFatSlice)(slice, size, layout.value.tableEnd);
        if (reason !== null)
            return (0, result_js_1.err)(reason);
        var embedded = headers.get(slice.index);
        if (slice.size < 12 || embedded === undefined)
            return (0, result_js_1.err)("FAT architecture ".concat(slice.index, " has a truncated Mach-O header"));
        var embeddedMagic = embedded.readUInt32BE(0);
        if (![0xfeedface, 0xfeedfacf, 0xcefaedfe, 0xcffaedfe].includes(embeddedMagic))
            return (0, result_js_1.err)("FAT architecture ".concat(slice.index, " does not contain a Mach-O image"));
        var embeddedLittle = embeddedMagic === 0xcefaedfe || embeddedMagic === 0xcffaedfe;
        var identityError = (0, machoContainer_js_1.validateFatSlice)(slice, size, layout.value.tableEnd, {
            cpuType: embeddedLittle
                ? embedded.readUInt32LE(4)
                : embedded.readUInt32BE(4),
            cpuSubtype: embeddedLittle
                ? embedded.readUInt32LE(8)
                : embedded.readUInt32BE(8),
        });
        if (identityError !== null)
            return (0, result_js_1.err)(identityError);
        if (slice.cpuType === cpu && slice.cpuSubtype === subtype)
            matches.push(slice);
    }
    var selected = matches.length === 1 ? matches[0] : undefined;
    if (selected === undefined)
        return (0, result_js_1.err)("Original FAT slice matching Hopper's loaded header is ".concat(matches.length === 0 ? "missing" : "ambiguous"));
    if (((_a = headers.get(selected.index)) === null || _a === void 0 ? void 0 : _a.equals(header)) !== true)
        return (0, result_js_1.err)("Original FAT slice header disagrees with Hopper's loaded header");
    if (observation.provider_file_offset >= selected.size)
        return (0, result_js_1.err)("Provider mapping lies outside the loaded FAT slice");
    if (!Number.isSafeInteger(selected.offset + observation.provider_file_offset))
        return (0, result_js_1.err)("Original file offset exceeds the exact JSON integer range");
    return (0, result_js_1.ok)(selected.offset);
}
