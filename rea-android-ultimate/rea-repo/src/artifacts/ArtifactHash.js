"use strict";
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
exports.hashReadable = exports.abortIfNeeded = exports.ARTIFACT_CLASSIFICATION_PREFIX_BYTES = void 0;
var node_crypto_1 = require("node:crypto");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var StreamBytes_js_1 = require("./StreamBytes.js");
var appleArchiveFormat_js_1 = require("../domain/apple/appleArchiveFormat.js");
/** Bounded classification evidence; this is not an executable format size limit. */
exports.ARTIFACT_CLASSIFICATION_PREFIX_BYTES = 8192;
/** Preserve the inventory cancellation reason at a stream boundary. */
var abortIfNeeded = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Artifact inventory cancelled", { cause: signal.reason });
};
exports.abortIfNeeded = abortIfNeeded;
/** Hash every stream byte and retain its bounded classification prefix. */
var hashReadable = function (stream, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var hash, prefixes, prefixBytes, xmlProbe, bytes, raw, chunk, chunkOffset, limit, selected, e_1_1;
    var _a, stream_1, stream_1_1;
    var _b, e_1, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                hash = (0, node_crypto_1.createHash)("sha256");
                prefixes = [];
                prefixBytes = 0;
                xmlProbe = (0, appleArchiveFormat_js_1.createXmlPlistSignatureProbe)();
                bytes = 0;
                _e.label = 1;
            case 1:
                _e.trys.push([1, 6, 7, 12]);
                _a = true, stream_1 = __asyncValues(stream);
                _e.label = 2;
            case 2: return [4 /*yield*/, stream_1.next()];
            case 3:
                if (!(stream_1_1 = _e.sent(), _b = stream_1_1.done, !_b)) return [3 /*break*/, 5];
                _d = stream_1_1.value;
                _a = false;
                raw = _d;
                (0, exports.abortIfNeeded)(signal);
                chunk = (0, StreamBytes_js_1.streamChunkToBuffer)(raw);
                bytes += chunk.length;
                hash.update(chunk);
                chunkOffset = 0;
                while (chunkOffset < chunk.length &&
                    (prefixBytes < exports.ARTIFACT_CLASSIFICATION_PREFIX_BYTES ||
                        (xmlProbe.state === "pending" &&
                            prefixBytes < appleArchiveFormat_js_1.MAX_XML_PLIST_PROBE_BYTES))) {
                    limit = prefixBytes < exports.ARTIFACT_CLASSIFICATION_PREFIX_BYTES
                        ? exports.ARTIFACT_CLASSIFICATION_PREFIX_BYTES
                        : appleArchiveFormat_js_1.MAX_XML_PLIST_PROBE_BYTES;
                    selected = chunk.subarray(chunkOffset, Math.min(chunkOffset + limit - prefixBytes, chunk.length));
                    prefixes.push(selected);
                    prefixBytes += selected.length;
                    chunkOffset += selected.length;
                    xmlProbe.write(selected);
                }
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
                if (!(!_a && !_b && (_c = stream_1.return))) return [3 /*break*/, 9];
                return [4 /*yield*/, _c.call(stream_1)];
            case 8:
                _e.sent();
                _e.label = 9;
            case 9: return [3 /*break*/, 11];
            case 10:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 11: return [7 /*endfinally*/];
            case 12:
                (0, exports.abortIfNeeded)(signal);
                return [2 /*return*/, { sha256: hash.digest("hex"), bytes: bytes, prefix: Buffer.concat(prefixes) }];
        }
    });
}); };
exports.hashReadable = hashReadable;
