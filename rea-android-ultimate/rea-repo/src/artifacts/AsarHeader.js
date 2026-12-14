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
Object.defineProperty(exports, "__esModule", { value: true });
exports.admitAsarHeader = exports.MAX_ASAR_HEADER_BYTES = void 0;
var ArtifactReader_js_1 = require("./ArtifactReader.js");
/** Shared resource budget for the eagerly decoded ASAR header, not member bytes. */
exports.MAX_ASAR_HEADER_BYTES = 16 * 1024 * 1024;
/** Admit both Chromium pickle extents before an upstream decoder allocates them. */
var admitAsarHeader = function (handle) { return __awaiter(void 0, void 0, void 0, function () {
    var observed, prefix, read, headerBytes, payloadBytes, jsonBytes;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, handle.stat()];
            case 1:
                observed = _a.sent();
                if (!observed.isFile())
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "ASAR container is not a regular file");
                prefix = Buffer.alloc(16);
                return [4 /*yield*/, handle.read(prefix, 0, prefix.length, 0)];
            case 2:
                read = _a.sent();
                if (read.bytesRead !== prefix.length || prefix.readUInt32LE(0) !== 4)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "Truncated or invalid ASAR size pickle");
                headerBytes = prefix.readUInt32LE(4);
                payloadBytes = prefix.readUInt32LE(8);
                jsonBytes = prefix.readUInt32LE(12);
                if (headerBytes < 8 ||
                    headerBytes > observed.size - 8 ||
                    payloadBytes !== headerBytes - 4 ||
                    jsonBytes > payloadBytes - 4)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "ASAR header leaves its container or has invalid pickle extents");
                if (headerBytes > exports.MAX_ASAR_HEADER_BYTES)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "ASAR header exceeds the ".concat(String(exports.MAX_ASAR_HEADER_BYTES), " byte decode budget"));
                return [2 /*return*/, { archiveBytes: observed.size, headerBytes: headerBytes, jsonBytes: jsonBytes }];
        }
    });
}); };
exports.admitAsarHeader = admitAsarHeader;
