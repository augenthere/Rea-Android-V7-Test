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
exports.inspectBundleKeyedArchive = exports.decodeKeyedArchiveBytes = void 0;
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var plist_1 = require("plist");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var plistValue_js_1 = require("../../domain/apple/plistValue.js");
var plistNumbers_js_1 = require("../../domain/apple/plistNumbers.js");
var PlistNumberLiterals_js_1 = require("./PlistNumberLiterals.js");
var propertyListKeys_js_1 = require("../../domain/propertyListKeys.js");
var keyedArchive_js_1 = require("../../domain/apple/keyedArchive.js");
var DirectoryArtifactReader_js_1 = require("../DirectoryArtifactReader.js");
var ArtifactReader_js_1 = require("../ArtifactReader.js");
var propertyListXmlText_js_1 = require("../../domain/propertyListXmlText.js");
var appleArchiveFormat_js_1 = require("../../domain/apple/appleArchiveFormat.js");
var InterfaceBuilderDecodeBudget_js_1 = require("./InterfaceBuilderDecodeBudget.js");
var MAX_BYTES = 64 * 1024 * 1024;
/** Decoded representation budget, the same 8:1 ratio Interface Builder uses. */
var MAX_DECODE_BYTES = 8 * MAX_BYTES;
/** Parse inert plist bytes, preserving data and dates with explicit typed values. */
var decodeKeyedArchiveBytes = function (bytes, selection) {
    if (bytes.length > MAX_BYTES)
        throw new RangeError("Keyed archive exceeds 64 MiB");
    if ((0, appleArchiveFormat_js_1.hasNibArchiveSignature)(bytes))
        throw new keyedArchive_js_1.KeyedArchiveKindError("Selected file is a compiled NIBArchive, not a Foundation plist archive; decode it with decode_interface_builder", "nib-archive");
    var binary = (0, appleArchiveFormat_js_1.hasBinaryPlistSignature)(bytes);
    var xmlText = binary ? undefined : (0, propertyListXmlText_js_1.decodeXmlPlistText)(bytes);
    // plist.parseBinary recurses on every object reference and copies shared
    // containers, so a few hundred bytes can exhaust memory or the stack.
    // RangeError reports a resource limit; a reference cycle is malformed.
    var binaryExpansion = binary
        ? (0, InterfaceBuilderDecodeBudget_js_1.estimateBinaryPlistExpansion)(bytes, MAX_DECODE_BYTES, {
            budget: "the keyed archive decode budget",
            fail: function (kind, message) {
                return kind === "cycle"
                    ? new TypeError("binary plist object references form a cycle, which a property list cannot represent")
                    : new RangeError(message);
            },
            bounds: "decoder",
            numberProjection: true,
        })
        : undefined;
    var binaryNumberMetadata = binary
        ? (0, PlistNumberLiterals_js_1.scanBinaryPlistNumberLiterals)(bytes)
        : undefined;
    var parsed = binaryExpansion !== undefined
        ? {
            value: (0, plist_1.parseBinary)((0, PlistNumberLiterals_js_1.decodeBinaryPlistNumbers)(bytes, binaryNumberMetadata)),
            omittedPrototypeKeys: binaryExpansion.binaryPrototypeKeyObserved
                ? null
                : 0,
        }
        : (0, propertyListKeys_js_1.parseXmlPropertyList)(xmlText !== null && xmlText !== void 0 ? xmlText : "");
    var _a = (0, plistValue_js_1.projectPlistValue)(parsed.value), plistValue = _a.value, unknownRealCount = _a.unknownRealCount, unknownDateCount = _a.unknownDateCount;
    var graph = (0, keyedArchive_js_1.projectKeyedArchive)(plistValue, selection);
    var numbers = (0, plistNumbers_js_1.createPlistNumberProjection)(binary
        ? binaryNumberMetadata.literals
        : (0, PlistNumberLiterals_js_1.xmlPlistNumberLiterals)(xmlText !== null && xmlText !== void 0 ? xmlText : ""));
    // Classify the serialized graph before projecting values to typed decimals.
    // Numeric IDs, node kinds, references and pagination retain their original meaning.
    var roots = Object.fromEntries(Object.entries(graph.roots).map(function (_a) {
        var name = _a[0], value = _a[1];
        return [
            name,
            numbers.project(value),
        ];
    }));
    var objects = graph.objects.map(function (object) { return (__assign(__assign({}, object), { value: numbers.project(object.value) })); });
    return __assign(__assign({ archive_format: binary ? "binary-plist" : "xml-plist" }, graph), { roots: roots, objects: objects, limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], graph.limitations, true), numbers.limitations(), true), (parsed.omittedPrototypeKeys === 0
            ? []
            : [(0, propertyListKeys_js_1.omittedPrototypeKeysLimitation)(parsed.omittedPrototypeKeys)]), true), (unknownRealCount === 0
            ? []
            : [
                "".concat(String(unknownRealCount), " non-finite real value(s) are reported as { \"$plist_type\": \"real\", \"value\": null } because JSON evidence cannot preserve NaN vs infinity."),
            ]), true), (unknownDateCount === 0
            ? []
            : [(0, plistValue_js_1.unknownDateLimitation)(unknownDateCount)]), true) });
};
exports.decodeKeyedArchiveBytes = decodeKeyedArchiveBytes;
/**
 * Point to the workflow that reads the selected kind of file on this host.
 * decode_interface_builder is portable; inspect_plist requires macOS.
 */
var keyedArchiveKindRemediation = function (kind, platform) {
    if (kind === "nib-archive")
        return "Decode compiled NIBArchive files with decode_interface_builder on the app bundle.";
    return platform === "darwin"
        ? "Inspect an ordinary property list with inspect_plist; inspect_keyed_archive decodes NSKeyedArchiver archives only."
        : "Select an NSKeyedArchiver archive; inspect_keyed_archive decodes only those. inspect_plist, which reads ordinary property lists, requires a macOS host.";
};
/** Read exactly one regular, contained bundle entry without following symlinks. */
var inspectBundleKeyedArchive = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var selected, reader, wanted_1, entry, _a, _b, _c, candidate, e_1_1, stream, chunks, size, _d, stream_1, stream_1_1, chunk, bytes_1, e_2_1, bytes;
    var _e, e_1, _f, _g, _h, e_2, _j, _k;
    var _l, _m, _o;
    return __generator(this, function (_p) {
        switch (_p.label) {
            case 0:
                selected = keyedArchive_js_1.keyedArchiveInputSchema.parse(input.parameters);
                if (selected.path.startsWith("/") ||
                    selected.path
                        .split("/")
                        .some(function (part) { return part === ".." || part === "." || part.length === 0; }))
                    throw archivePathError("invalid_format", selected.path === "."
                        ? "Select a keyed archive path relative to the active app bundle."
                        : "Archive path must be a canonical relative bundle path without empty, '.', or '..' segments: ".concat(selected.path));
                reader = new DirectoryArtifactReader_js_1.DirectoryArtifactReader(input.bundlePath);
                _p.label = 1;
            case 1:
                _p.trys.push([1, , 27, 29]);
                wanted_1 = selected.path.normalize("NFC");
                entry = void 0;
                _p.label = 2;
            case 2:
                _p.trys.push([2, 7, 8, 13]);
                _a = true, _b = __asyncValues(reader.entries(input.signal, function (directory) {
                    return wanted_1.startsWith("".concat(directory.normalize("NFC"), "/"));
                }));
                _p.label = 3;
            case 3: return [4 /*yield*/, _b.next()];
            case 4:
                if (!(_c = _p.sent(), _e = _c.done, !_e)) return [3 /*break*/, 6];
                _g = _c.value;
                _a = false;
                candidate = _g;
                if (candidate.path.normalize("NFC") !== wanted_1)
                    return [3 /*break*/, 5];
                if (candidate.kind !== "file")
                    throw archivePathError("invalid_value", "Archive path selects a ".concat(candidate.kind, ", not a regular file: ").concat(selected.path));
                if (((_l = candidate.declaredSize) !== null && _l !== void 0 ? _l : 0) > MAX_BYTES)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "Keyed archive exceeds 64 MiB");
                if (entry !== undefined)
                    throw archivePathError("invalid_value", "Archive path matches multiple Unicode-equivalent bundle entries; selection is ambiguous: ".concat(selected.path));
                entry = candidate;
                _p.label = 5;
            case 5:
                _a = true;
                return [3 /*break*/, 3];
            case 6: return [3 /*break*/, 13];
            case 7:
                e_1_1 = _p.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 13];
            case 8:
                _p.trys.push([8, , 11, 12]);
                if (!(!_a && !_e && (_f = _b.return))) return [3 /*break*/, 10];
                return [4 /*yield*/, _f.call(_b)];
            case 9:
                _p.sent();
                _p.label = 10;
            case 10: return [3 /*break*/, 12];
            case 11:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 12: return [7 /*endfinally*/];
            case 13:
                if (entry === undefined)
                    throw archivePathError("invalid_value", "No regular file exists at ".concat(selected.path, " in the active app bundle."));
                return [4 /*yield*/, reader.open(entry, input.signal)];
            case 14:
                stream = _p.sent();
                chunks = [];
                size = 0;
                _p.label = 15;
            case 15:
                _p.trys.push([15, 20, 21, 26]);
                _d = true, stream_1 = __asyncValues(stream);
                _p.label = 16;
            case 16: return [4 /*yield*/, stream_1.next()];
            case 17:
                if (!(stream_1_1 = _p.sent(), _h = stream_1_1.done, !_h)) return [3 /*break*/, 19];
                _k = stream_1_1.value;
                _d = false;
                chunk = _k;
                if ((_m = input.signal) === null || _m === void 0 ? void 0 : _m.aborted) {
                    stream.destroy();
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Archive inspection cancelled");
                }
                bytes_1 = zod_1.z.instanceof(Buffer).parse(chunk);
                size += bytes_1.length;
                if (size > MAX_BYTES) {
                    stream.destroy();
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "Keyed archive exceeds 64 MiB");
                }
                chunks.push(bytes_1);
                _p.label = 18;
            case 18:
                _d = true;
                return [3 /*break*/, 16];
            case 19: return [3 /*break*/, 26];
            case 20:
                e_2_1 = _p.sent();
                e_2 = { error: e_2_1 };
                return [3 /*break*/, 26];
            case 21:
                _p.trys.push([21, , 24, 25]);
                if (!(!_d && !_h && (_j = stream_1.return))) return [3 /*break*/, 23];
                return [4 /*yield*/, _j.call(stream_1)];
            case 22:
                _p.sent();
                _p.label = 23;
            case 23: return [3 /*break*/, 25];
            case 24:
                if (e_2) throw e_2.error;
                return [7 /*endfinally*/];
            case 25: return [7 /*endfinally*/];
            case 26:
                bytes = Buffer.concat(chunks, size);
                try {
                    return [2 /*return*/, keyedArchive_js_1.keyedArchiveResultSchema.parse(__assign({ target_sha256: input.targetSha256, archive_path: entry.path, archive_sha256: (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex") }, (0, exports.decodeKeyedArchiveBytes)(bytes, selected)))];
                }
                catch (cause) {
                    if (cause instanceof analysisErrorCore_js_1.AnalysisInputError)
                        throw cause;
                    // An intact file of another kind is not a damaged archive.
                    if (cause instanceof keyedArchive_js_1.KeyedArchiveKindError)
                        throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("inspect_keyed_archive", (0, node_path_1.join)(input.bundlePath, entry.path), cause.message, {
                            cause: cause,
                            remediationAction: keyedArchiveKindRemediation(cause.kind, (_o = input.platform) !== null && _o !== void 0 ? _o : process.platform),
                        });
                    throw new ArtifactReader_js_1.ArtifactReaderFailure(cause instanceof RangeError ? "limit" : "format", "Cannot decode selected Foundation keyed archive: ".concat(cause instanceof Error ? cause.message : String(cause)), { cause: cause });
                }
                return [3 /*break*/, 29];
            case 27: return [4 /*yield*/, reader.close()];
            case 28:
                _p.sent();
                return [7 /*endfinally*/];
            case 29: return [2 /*return*/];
        }
    });
}); };
exports.inspectBundleKeyedArchive = inspectBundleKeyedArchive;
/** A caller-selected archive path, not the artifact, failed its constraint. */
var archivePathError = function (reason, message) {
    return new analysisErrorCore_js_1.AnalysisInputError("inspect_keyed_archive", undefined, [
        { path: ["path"], reason: reason, message: message },
    ]);
};
