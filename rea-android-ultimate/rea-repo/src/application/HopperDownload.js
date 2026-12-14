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
exports.downloadHopperPackage = exports.HOPPER_DOWNLOAD_BYTES = void 0;
/** Maximum admitted vendor response bytes, shared by Hopper setup adapters. */
exports.HOPPER_DOWNLOAD_BYTES = 100000000;
/** Bound observed response bytes before retaining them, including chunked bodies. */
var downloadHopperPackage = function (url_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([url_1], args_1, true), void 0, function (url, options) {
        var timeoutMs, deadline, maxBytes, response, refused, reader, chunks, bytes, chunk;
        var _a, _b, _c;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    timeoutMs = (_a = options.timeoutMs) !== null && _a !== void 0 ? _a : 120000;
                    if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 120000)
                        throw new RangeError("Invalid Hopper response time budget");
                    deadline = AbortSignal.timeout(timeoutMs);
                    maxBytes = (_b = options.maxBytes) !== null && _b !== void 0 ? _b : exports.HOPPER_DOWNLOAD_BYTES;
                    if (!Number.isSafeInteger(maxBytes) ||
                        maxBytes < 1 ||
                        maxBytes > exports.HOPPER_DOWNLOAD_BYTES)
                        throw new RangeError("Invalid Hopper response byte budget");
                    return [4 /*yield*/, fetch(url, {
                            headers: { accept: "application/json", "user-agent": "rea-installer" },
                            signal: options.signal === undefined
                                ? deadline
                                : AbortSignal.any([options.signal, deadline]),
                        })];
                case 1:
                    response = _d.sent();
                    refused = { ok: false, bytes: new Uint8Array() };
                    if (!(!response.ok ||
                        Number(response.headers.get("content-length")) > maxBytes)) return [3 /*break*/, 3];
                    return [4 /*yield*/, ((_c = response.body) === null || _c === void 0 ? void 0 : _c.cancel())];
                case 2:
                    _d.sent();
                    return [2 /*return*/, refused];
                case 3:
                    if (response.body === null)
                        return [2 /*return*/, { ok: true, bytes: new Uint8Array() }];
                    reader = response.body.getReader();
                    chunks = [];
                    bytes = 0;
                    _d.label = 4;
                case 4:
                    _d.trys.push([4, , 10, 11]);
                    _d.label = 5;
                case 5:
                    if (!true) return [3 /*break*/, 9];
                    return [4 /*yield*/, reader.read()];
                case 6:
                    chunk = _d.sent();
                    if (chunk.done)
                        return [2 /*return*/, { ok: true, bytes: Buffer.concat(chunks, bytes) }];
                    if (!(chunk.value.byteLength > maxBytes - bytes)) return [3 /*break*/, 8];
                    return [4 /*yield*/, reader.cancel()];
                case 7:
                    _d.sent();
                    return [2 /*return*/, refused];
                case 8:
                    chunks.push(chunk.value);
                    bytes += chunk.value.byteLength;
                    return [3 /*break*/, 5];
                case 9: return [3 /*break*/, 11];
                case 10:
                    reader.releaseLock();
                    return [7 /*endfinally*/];
                case 11: return [2 /*return*/];
            }
        });
    });
};
exports.downloadHopperPackage = downloadHopperPackage;
