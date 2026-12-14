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
exports.decodeSazCapture = void 0;
var ZipArtifactReader_js_1 = require("../../artifacts/ZipArtifactReader.js");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var webNetworkCapture_js_1 = require("../../domain/webNetworkCapture.js");
var CaptureRelease_js_1 = require("./CaptureRelease.js");
var CaptureFormatError_js_1 = require("./CaptureFormatError.js");
var SazHttp_js_1 = require("./SazHttp.js");
var SazMetadata_js_1 = require("./SazMetadata.js");
var SazProjection_js_1 = require("./SazProjection.js");
/** Decode native SAZ sessions without extracting files, running Fiddler or converting to HAR. */
var decodeSazCapture = function (snapshotPath, sensitiveValues) { return __awaiter(void 0, void 0, void 0, function () {
    var reader, groups, inventory, paths, declaredBytes, _a, _b, _c, entry, match, group, e_1_1, records, _i, groups_1, _d, session_id, entries, source, _e, entries_1, entry, stream, chunks, length_1, _f, stream_1, stream_1_1, chunk, e_2_1, bytes, container, cause_1;
    var _g, e_1, _h, _j, _k, e_2, _l, _m;
    var _o, _p;
    return __generator(this, function (_q) {
        switch (_q.label) {
            case 0:
                reader = new ZipArtifactReader_js_1.ZipArtifactReader(snapshotPath, "zip", webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.inputBytes);
                _q.label = 1;
            case 1:
                _q.trys.push([1, 33, 34, 36]);
                groups = new Map();
                inventory = [];
                paths = new Set();
                declaredBytes = 0;
                _q.label = 2;
            case 2:
                _q.trys.push([2, 7, 8, 13]);
                _a = true, _b = __asyncValues(reader.entries());
                _q.label = 3;
            case 3: return [4 /*yield*/, _b.next()];
            case 4:
                if (!(_c = _q.sent(), _g = _c.done, !_g)) return [3 /*break*/, 6];
                _j = _c.value;
                _a = false;
                entry = _j;
                if (paths.has(entry.path))
                    throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ contains duplicate archive member names.");
                paths.add(entry.path);
                if (entry.encrypted)
                    throw new CaptureFormatError_js_1.CaptureFormatError("unsupported", "Encrypted SAZ archives are unsupported; export an unencrypted copy from Fiddler Everywhere.");
                if (entry.kind !== "file" && entry.kind !== "directory")
                    throw new CaptureFormatError_js_1.CaptureFormatError("unsupported", "SAZ archive links are unsupported.");
                if (entry.declaredSize !== null) {
                    if (!Number.isSafeInteger(entry.declaredSize) || entry.declaredSize < 0)
                        throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ member size is invalid.");
                    declaredBytes += entry.declaredSize;
                }
                if (declaredBytes > webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.inputBytes)
                    throw new CaptureFormatError_js_1.CaptureFormatError("expanded-limit", "SAZ expanded members exceed the 32 MiB complete-evidence budget.");
                inventory.push({
                    path: entry.path,
                    kind: entry.kind,
                    bytes: entry.declaredSize,
                });
                if (entry.kind !== "file")
                    return [3 /*break*/, 5];
                match = /^raw\/(\d+)_(c\.txt|s\.txt|m\.xml|w\.txt|g\.txt)$/.exec(entry.path);
                if ((match === null || match === void 0 ? void 0 : match[1]) !== undefined) {
                    group = (_o = groups.get(match[1])) !== null && _o !== void 0 ? _o : [];
                    group.push(entry);
                    groups.set(match[1], group);
                }
                else if (entry.path.startsWith("raw/")) {
                    throw new CaptureFormatError_js_1.CaptureFormatError("unsupported", "SAZ contains an unrecognized raw session member.");
                }
                _q.label = 5;
            case 5:
                _a = true;
                return [3 /*break*/, 3];
            case 6: return [3 /*break*/, 13];
            case 7:
                e_1_1 = _q.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 13];
            case 8:
                _q.trys.push([8, , 11, 12]);
                if (!(!_a && !_g && (_h = _b.return))) return [3 /*break*/, 10];
                return [4 /*yield*/, _h.call(_b)];
            case 9:
                _q.sent();
                _q.label = 10;
            case 10: return [3 /*break*/, 12];
            case 11:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 12: return [7 /*endfinally*/];
            case 13:
                if (groups.size === 0)
                    throw new CaptureFormatError_js_1.CaptureFormatError("format", "Archive contains no SAZ session members.");
                records = [];
                _i = 0, groups_1 = groups;
                _q.label = 14;
            case 14:
                if (!(_i < groups_1.length)) return [3 /*break*/, 32];
                _d = groups_1[_i], session_id = _d[0], entries = _d[1];
                source = {
                    session_id: session_id,
                    request: null,
                    response: null,
                    metadata: null,
                    websocket: null,
                    grpc: null,
                };
                _e = 0, entries_1 = entries;
                _q.label = 15;
            case 15:
                if (!(_e < entries_1.length)) return [3 /*break*/, 30];
                entry = entries_1[_e];
                return [4 /*yield*/, reader.open(entry)];
            case 16:
                stream = _q.sent();
                chunks = [];
                length_1 = 0;
                _q.label = 17;
            case 17:
                _q.trys.push([17, 22, 23, 28]);
                _f = true, stream_1 = (e_2 = void 0, __asyncValues(stream));
                _q.label = 18;
            case 18: return [4 /*yield*/, stream_1.next()];
            case 19:
                if (!(stream_1_1 = _q.sent(), _k = stream_1_1.done, !_k)) return [3 /*break*/, 21];
                _m = stream_1_1.value;
                _f = false;
                chunk = _m;
                if (!Buffer.isBuffer(chunk))
                    throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ member stream returned non-byte data.");
                length_1 += chunk.length;
                if (length_1 > ((_p = entry.declaredSize) !== null && _p !== void 0 ? _p : 0))
                    throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ member exceeds its declared size.");
                chunks.push(chunk);
                _q.label = 20;
            case 20:
                _f = true;
                return [3 /*break*/, 18];
            case 21: return [3 /*break*/, 28];
            case 22:
                e_2_1 = _q.sent();
                e_2 = { error: e_2_1 };
                return [3 /*break*/, 28];
            case 23:
                _q.trys.push([23, , 26, 27]);
                if (!(!_f && !_k && (_l = stream_1.return))) return [3 /*break*/, 25];
                return [4 /*yield*/, _l.call(stream_1)];
            case 24:
                _q.sent();
                _q.label = 25;
            case 25: return [3 /*break*/, 27];
            case 26:
                if (e_2) throw e_2.error;
                return [7 /*endfinally*/];
            case 27: return [7 /*endfinally*/];
            case 28:
                if (length_1 !== entry.declaredSize)
                    throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ member does not match its declared size.");
                bytes = Buffer.concat(chunks, length_1);
                if (entry.path.endsWith("_c.txt"))
                    source.request = __assign({ member: entry.path }, (0, SazHttp_js_1.decodeSazHttp)(bytes, true));
                else if (entry.path.endsWith("_s.txt"))
                    source.response = __assign({ member: entry.path }, (0, SazHttp_js_1.decodeSazHttp)(bytes, false));
                else if (entry.path.endsWith("_m.xml"))
                    source.metadata = {
                        member: entry.path,
                        document: (0, SazMetadata_js_1.decodeSazMetadata)(bytes),
                    };
                else
                    source[entry.path.endsWith("_w.txt") ? "websocket" : "grpc"] = {
                        member: entry.path,
                        messages: bytes,
                    };
                _q.label = 29;
            case 29:
                _e++;
                return [3 /*break*/, 15];
            case 30:
                records.push(__assign(__assign({ ordinal: records.length, location: {
                        kind: "archive-members",
                        members: entries.map(function (entry) { return entry.path; }),
                    } }, (0, SazProjection_js_1.projectSazRecord)(source, sensitiveValues)), { limitations: [] }));
                _q.label = 31;
            case 31:
                _i++;
                return [3 /*break*/, 14];
            case 32:
                container = (0, SazProjection_js_1.projectSazRecord)({ members: inventory }, sensitiveValues);
                return [2 /*return*/, {
                        decoder: __assign({}, CaptureRelease_js_1.SAZ_CAPTURE_PROVIDER_IDENTITY),
                        container: {
                            reported: container.reported,
                            numeric_literals: container.numeric_literals,
                            redactions: container.redactions,
                            records_pointer: null,
                        },
                        total_records: records.length,
                        records: records,
                    }];
            case 33:
                cause_1 = _q.sent();
                if (cause_1 instanceof CaptureFormatError_js_1.CaptureFormatError)
                    throw cause_1;
                if (cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause_1.reason === "limit")
                    throw new CaptureFormatError_js_1.CaptureFormatError("expanded-limit", "SAZ archive exceeds the ZIP reader's resource budget.");
                throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ archive or session data is malformed or fails ZIP integrity validation.");
            case 34: return [4 /*yield*/, reader.close()];
            case 35:
                _q.sent();
                return [7 /*endfinally*/];
            case 36: return [2 /*return*/];
        }
    });
}); };
exports.decodeSazCapture = decodeSazCapture;
