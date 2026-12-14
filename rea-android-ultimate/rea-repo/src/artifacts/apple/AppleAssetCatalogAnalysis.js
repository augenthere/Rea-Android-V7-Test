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
exports.collectInterfaceBuilderResourceKeys = exports.analyzeAppleAssetCatalogs = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var DirectoryArtifactReader_js_1 = require("../DirectoryArtifactReader.js");
var ArtifactReader_js_1 = require("../ArtifactReader.js");
var InterfaceBuilderAnalysis_js_1 = require("./InterfaceBuilderAnalysis.js");
var appleAssetCatalog_js_1 = require("../../domain/apple/appleAssetCatalog.js");
var ExecFileOutput_js_1 = require("../../process/ExecFileOutput.js");
var ASSETUTIL = "/usr/bin/assetutil";
var MAX_CATALOG_BYTES = 64 * 1024 * 1024;
var MAX_TOTAL_METADATA_BYTES = 64 * 1024 * 1024;
/** Inspect compiled asset catalog metadata without extracting rendition bytes. */
var analyzeAppleAssetCatalogs = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var page, interfaceBuilderCancel, interfaceBuilderAnalysis, catalogs, uninspected, cause_1, analyzed, interfaceBuilder, resourceReferences, result;
    var _a;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                if (process.platform !== "darwin" && input.runAssetUtil === undefined)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Apple asset catalog inspection requires macOS assetutil");
                page = appleAssetCatalog_js_1.appleAssetCatalogInputSchema.parse((_b = input.page) !== null && _b !== void 0 ? _b : {});
                interfaceBuilderCancel = new AbortController();
                interfaceBuilderAnalysis = ((_c = input.analyzeInterfaceBuilder) !== null && _c !== void 0 ? _c : InterfaceBuilderAnalysis_js_1.analyzeInterfaceBuilderBundle)({
                    bundlePath: input.bundlePath,
                    targetSha256: input.targetSha256,
                    signal: input.signal === undefined
                        ? interfaceBuilderCancel.signal
                        : AbortSignal.any([input.signal, interfaceBuilderCancel.signal]),
                }).then(function (value) { return ({ ok: true, value: value }); }, function (error) { return ({ ok: false, error: error }); });
                _d.label = 1;
            case 1:
                _d.trys.push([1, 3, , 5]);
                return [4 /*yield*/, collectAssetCatalogs(input)];
            case 2:
                (_a = _d.sent(), catalogs = _a.catalogs, uninspected = _a.uninspected);
                return [3 /*break*/, 5];
            case 3:
                cause_1 = _d.sent();
                interfaceBuilderCancel.abort();
                return [4 /*yield*/, interfaceBuilderAnalysis];
            case 4:
                _d.sent();
                throw cause_1;
            case 5: return [4 /*yield*/, interfaceBuilderAnalysis];
            case 6:
                analyzed = _d.sent();
                if (!analyzed.ok)
                    throw analyzed.error;
                interfaceBuilder = analyzed.value;
                resourceReferences = (0, exports.collectInterfaceBuilderResourceKeys)(interfaceBuilder.graph.nodes);
                result = (0, appleAssetCatalog_js_1.projectAppleAssetCatalogPage)({
                    targetSha256: input.targetSha256,
                    catalogs: catalogs,
                    offset: page.offset,
                    limit: page.limit,
                    resourceReferences: resourceReferences,
                });
                return [2 /*return*/, __assign(__assign({}, result), { limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], result.limitations, true), (catalogs.length === 0
                            ? [
                                "No compiled Assets.car catalog was found among the app bundle's regular files (symlinks are not followed); any resource keys are reported as unmatched.",
                            ]
                            : []), true), (uninspected.length === 0
                            ? []
                            : [
                                "Asset catalog entries that are not regular files were not inspected, so resource keys reported as unmatched may resolve there: ".concat(uninspected.join(", ")),
                            ]), true), [
                            "Exact resource-key joins use only recognized image or asset key fields on decoded Interface Builder resource objects; other archive resource references are not inferred."
                        ], false), (interfaceBuilder.graph.truncated
                            ? [
                                "Interface Builder resource-key joins may be incomplete because the decoded UI graph was truncated.",
                            ]
                            : []), true) })];
        }
    });
}); };
exports.analyzeAppleAssetCatalogs = analyzeAppleAssetCatalogs;
/** Inspect every regular Assets.car in the bundle; non-file entries are listed. */
var collectAssetCatalogs = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var reader, catalogs, uninspected, totalMetadataBytes, _a, _b, _c, entry, inspected, e_1_1;
    var _d, e_1, _e, _f;
    var _g;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0:
                reader = new DirectoryArtifactReader_js_1.DirectoryArtifactReader(input.bundlePath);
                catalogs = [];
                uninspected = [];
                totalMetadataBytes = 0;
                _h.label = 1;
            case 1:
                _h.trys.push([1, , 15, 17]);
                _h.label = 2;
            case 2:
                _h.trys.push([2, 8, 9, 14]);
                _a = true, _b = __asyncValues(reader.entries(input.signal));
                _h.label = 3;
            case 3: return [4 /*yield*/, _b.next()];
            case 4:
                if (!(_c = _h.sent(), _d = _c.done, !_d)) return [3 /*break*/, 7];
                _f = _c.value;
                _a = false;
                entry = _f;
                // Reader paths are `/`-separated; only an entry named exactly
                // Assets.car is a compiled catalog, not e.g. NotAssets.car.
                if (entry.path.split("/").at(-1) !== "Assets.car")
                    return [3 /*break*/, 6];
                if (entry.kind !== "file") {
                    uninspected.push("".concat(entry.path, " (").concat(entry.kind, ")"));
                    return [3 /*break*/, 6];
                }
                return [4 /*yield*/, inspectAssetCatalogEntry(__assign({ reader: reader, entry: entry, runAssetUtil: (_g = input.runAssetUtil) !== null && _g !== void 0 ? _g : (function (path, signal) { return runAssetUtil(path, input.environment, signal); }) }, (input.signal === undefined ? {} : { signal: input.signal })))];
            case 5:
                inspected = _h.sent();
                totalMetadataBytes += inspected.metadataBytes;
                if (totalMetadataBytes > MAX_TOTAL_METADATA_BYTES)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "Combined asset catalog metadata exceeds ".concat(MAX_TOTAL_METADATA_BYTES, " bytes"));
                catalogs.push(inspected.catalog);
                _h.label = 6;
            case 6:
                _a = true;
                return [3 /*break*/, 3];
            case 7: return [3 /*break*/, 14];
            case 8:
                e_1_1 = _h.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 14];
            case 9:
                _h.trys.push([9, , 12, 13]);
                if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 11];
                return [4 /*yield*/, _e.call(_b)];
            case 10:
                _h.sent();
                _h.label = 11;
            case 11: return [3 /*break*/, 13];
            case 12:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 13: return [7 /*endfinally*/];
            case 14: return [3 /*break*/, 17];
            case 15: return [4 /*yield*/, reader.close()];
            case 16:
                _h.sent();
                return [7 /*endfinally*/];
            case 17:
                // Without any readable catalog, unmatched resource keys would overstate an
                // absence that a skipped catalog entry may contradict.
                if (catalogs.length === 0 && uninspected.length > 0)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Asset catalog entries are not regular files and were not inspected: ".concat(uninspected.join(", ")));
                return [2 /*return*/, { catalogs: catalogs, uninspected: uninspected }];
        }
    });
}); };
var inspectAssetCatalogEntry = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var entry, reader, signal, sha256, before, output, after, _a, parsed;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                entry = input.entry, reader = input.reader, signal = input.signal;
                return [4 /*yield*/, digestBounded(reader, entry, signal)];
            case 1:
                sha256 = _b.sent();
                return [4 /*yield*/, (0, promises_1.lstat)(entry.adapterKey, { bigint: true })];
            case 2:
                before = _b.sent();
                if (!before.isFile() ||
                    !(0, ArtifactReader_js_1.sameArtifactSourceIdentity)(entry.sourceIdentity, before))
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Asset catalog changed before inspection: ".concat(entry.path));
                return [4 /*yield*/, input.runAssetUtil(entry.adapterKey, signal)];
            case 3:
                output = _b.sent();
                return [4 /*yield*/, (0, promises_1.lstat)(entry.adapterKey, { bigint: true })];
            case 4:
                after = _b.sent();
                _a = !after.isFile() ||
                    !(0, ArtifactReader_js_1.sameArtifactSourceIdentity)(entry.sourceIdentity, after);
                if (_a) return [3 /*break*/, 6];
                return [4 /*yield*/, digestBounded(reader, entry, signal)];
            case 5:
                _a = (_b.sent()) !== sha256;
                _b.label = 6;
            case 6:
                if (_a)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Asset catalog changed during inspection: ".concat(entry.path));
                try {
                    parsed = JSON.parse(output);
                }
                catch (cause) {
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "assetutil returned invalid JSON for ".concat(entry.path), { cause: cause });
                }
                try {
                    return [2 /*return*/, {
                            catalog: {
                                path: entry.path,
                                sha256: sha256,
                                records: (0, appleAssetCatalog_js_1.parseAppleAssetCatalogRecords)(parsed),
                            },
                            metadataBytes: Buffer.byteLength(output, "utf8"),
                        }];
                }
                catch (cause) {
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "assetutil returned an unsupported record for ".concat(entry.path), { cause: cause });
                }
                return [2 /*return*/];
        }
    });
}); };
/** Return only explicit image or asset fields from decoded resource objects. */
var collectInterfaceBuilderResourceKeys = function (nodes) {
    return nodes.flatMap(function (node) {
        if (node.kind !== "resource")
            return [];
        var source = node.evidence.find(function (item) { return item.artifact_path !== null && item.artifact_sha256 !== null; });
        var sourcePath = source === null || source === void 0 ? void 0 : source.artifact_path;
        var sourceArchiveSha256 = source === null || source === void 0 ? void 0 : source.artifact_sha256;
        if (sourcePath == null || sourceArchiveSha256 == null)
            return [];
        return (0, appleAssetCatalog_js_1.appleResourceKeyFields)(node.attributes).flatMap(function (_a) {
            var field = _a[0], value = _a[1];
            return [
                {
                    sourceNodeId: node.id,
                    sourcePath: sourcePath,
                    sourceArchiveSha256: sourceArchiveSha256,
                    field: field,
                    key: value,
                },
            ];
        });
    });
};
exports.collectInterfaceBuilderResourceKeys = collectInterfaceBuilderResourceKeys;
var runAssetUtil = function (path, environment, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_2, code;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)(ASSETUTIL, ["--info", path], __assign({ env: environment, timeout: 60000, maxBuffer: MAX_CATALOG_BYTES }, (signal === undefined ? {} : { signal: signal })))];
            case 1: return [2 /*return*/, (_a.sent()).stdout];
            case 2:
                cause_2 = _a.sent();
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Asset catalog inspection cancelled");
                code = typeof cause_2 === "object" && cause_2 !== null && "code" in cause_2
                    ? cause_2.code
                    : undefined;
                throw new ArtifactReader_js_1.ArtifactReaderFailure(code === "ENOENT"
                    ? "unavailable"
                    : code === "ETIMEDOUT" || code === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER"
                        ? "limit"
                        : "io", "assetutil failed".concat(code === undefined ? "" : " (".concat(String(code), ")")), { cause: cause_2 });
            case 3: return [2 /*return*/];
        }
    });
}); };
var digestBounded = function (reader, entry, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var stream, hash, length, _a, stream_1, stream_1_1, chunk, bytes, e_2_1;
    var _b, e_2, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                if (entry.declaredSize === null || entry.declaredSize > MAX_CATALOG_BYTES)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "Asset catalog exceeds ".concat(MAX_CATALOG_BYTES, " bytes: ").concat(entry.path));
                return [4 /*yield*/, reader.open(entry, signal)];
            case 1:
                stream = _e.sent();
                hash = (0, node_crypto_1.createHash)("sha256");
                length = 0;
                _e.label = 2;
            case 2:
                _e.trys.push([2, 7, 8, 13]);
                _a = true, stream_1 = __asyncValues(stream);
                _e.label = 3;
            case 3: return [4 /*yield*/, stream_1.next()];
            case 4:
                if (!(stream_1_1 = _e.sent(), _b = stream_1_1.done, !_b)) return [3 /*break*/, 6];
                _d = stream_1_1.value;
                _a = false;
                chunk = _d;
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Asset catalog inspection cancelled");
                bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
                length += bytes.length;
                if (length > MAX_CATALOG_BYTES)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "Asset catalog exceeds byte limit: ".concat(entry.path));
                hash.update(bytes);
                _e.label = 5;
            case 5:
                _a = true;
                return [3 /*break*/, 3];
            case 6: return [3 /*break*/, 13];
            case 7:
                e_2_1 = _e.sent();
                e_2 = { error: e_2_1 };
                return [3 /*break*/, 13];
            case 8:
                _e.trys.push([8, , 11, 12]);
                if (!(!_a && !_b && (_c = stream_1.return))) return [3 /*break*/, 10];
                return [4 /*yield*/, _c.call(stream_1)];
            case 9:
                _e.sent();
                _e.label = 10;
            case 10: return [3 /*break*/, 12];
            case 11:
                if (e_2) throw e_2.error;
                return [7 /*endfinally*/];
            case 12: return [7 /*endfinally*/];
            case 13: return [2 /*return*/, hash.digest("hex")];
        }
    });
}); };
