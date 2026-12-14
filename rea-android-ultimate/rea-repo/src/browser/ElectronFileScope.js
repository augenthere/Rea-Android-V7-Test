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
exports.authorizedElectronFile = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var AsarHeader_js_1 = require("../artifacts/AsarHeader.js");
/** Resolve one local file URL while rejecting remote hosts and encoded separators. */
var authorizedElectronFile = function (value) { return __awaiter(void 0, void 0, void 0, function () {
    var url, path, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (/%(?:2f|5c)/iu.test(value))
                    return [2 /*return*/, undefined];
                try {
                    url = new URL(value);
                }
                catch (cause) {
                    // Non-URL input cannot authorize a local file.
                    void cause;
                    return [2 /*return*/, undefined];
                }
                if (url.protocol !== "file:" ||
                    url.hostname !== "" ||
                    url.username !== "" ||
                    url.password !== "")
                    return [2 /*return*/, undefined];
                try {
                    path = (0, node_url_1.fileURLToPath)(url);
                }
                catch (cause) {
                    // Unconvertible file URLs cannot authorize a local file.
                    void cause;
                    return [2 /*return*/, undefined];
                }
                if (!(0, node_path_1.isAbsolute)(path) || path.includes("\0"))
                    return [2 /*return*/, undefined];
                _a.label = 1;
            case 1:
                _a.trys.push([1, 5, , 6]);
                return [4 /*yield*/, (0, promises_1.stat)(path)];
            case 2:
                if (!(_a.sent()).isFile()) return [3 /*break*/, 4];
                return [4 /*yield*/, (0, promises_1.realpath)(path)];
            case 3: return [2 /*return*/, _a.sent()];
            case 4: return [3 /*break*/, 6];
            case 5:
                cause_1 = _a.sent();
                // Electron serves packaged pages from inside app.asar, which the host
                // filesystem cannot stat; resolve those through the archive header below.
                void cause_1;
                return [3 /*break*/, 6];
            case 6: return [4 /*yield*/, authorizedAsarMember(path)];
            case 7: return [2 /*return*/, _a.sent()];
        }
    });
}); };
exports.authorizedElectronFile = authorizedElectronFile;
/**
 * Resolve `<archive>.asar/<member>` the way Electron's file protocol does: the
 * first `.asar` path component that is a regular file is the archive, and the
 * remainder must name a regular file in its header (packed or unpacked).
 */
var authorizedAsarMember = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var segments, index, archive, member, metadata, canonical, files, cause_2;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                segments = path.split(node_path_1.sep);
                index = 1;
                _b.label = 1;
            case 1:
                if (!(index < segments.length - 1)) return [3 /*break*/, 8];
                if (!((_a = segments[index]) !== null && _a !== void 0 ? _a : "").toLowerCase().endsWith(".asar"))
                    return [3 /*break*/, 7];
                archive = segments.slice(0, index + 1).join(node_path_1.sep);
                member = segments.slice(index + 1);
                if (member.some(function (part) { return part === "" || part === "." || part === ".."; }))
                    return [2 /*return*/, undefined];
                _b.label = 2;
            case 2:
                _b.trys.push([2, 6, , 7]);
                return [4 /*yield*/, (0, promises_1.stat)(archive)];
            case 3:
                metadata = _b.sent();
                if (!metadata.isFile())
                    return [3 /*break*/, 7];
                return [4 /*yield*/, (0, promises_1.realpath)(archive)];
            case 4:
                canonical = _b.sent();
                return [4 /*yield*/, asarFiles(canonical, metadata)];
            case 5:
                files = _b.sent();
                return [2 /*return*/, isAsarRegularFile(files, member)
                        ? node_path_1.join.apply(void 0, __spreadArray([canonical], member, false)) : undefined];
            case 6:
                cause_2 = _b.sent();
                // An unreadable or malformed archive cannot authorize its members.
                void cause_2;
                return [2 /*return*/, undefined];
            case 7:
                index += 1;
                return [3 /*break*/, 1];
            case 8: return [2 /*return*/, undefined];
        }
    });
}); };
// This is a retained-memory budget for JSON headers, shared across all archives.
var MAX_CACHED_HEADERS = 8;
var headerCache = new Map();
var archiveIdentity = function (metadata) {
    return "".concat(String(metadata.dev), ":").concat(String(metadata.ino), ":").concat(String(metadata.size), ":").concat(String(metadata.mtimeMs));
};
/** Read the two Chromium pickle headers on one handle before allocating JSON. */
var asarFiles = function (archive, metadata) { return __awaiter(void 0, void 0, void 0, function () {
    var identity, cached, handle, files, jsonBytes, opened, admitted, json, offset, part, _a, parsed, retainedBytes;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                identity = archiveIdentity(metadata);
                cached = headerCache.get(archive);
                if ((cached === null || cached === void 0 ? void 0 : cached.identity) === identity)
                    return [2 /*return*/, cached.files];
                return [4 /*yield*/, (0, promises_1.open)(archive, "r")];
            case 1:
                handle = _c.sent();
                _c.label = 2;
            case 2:
                _c.trys.push([2, , 9, 11]);
                return [4 /*yield*/, handle.stat()];
            case 3:
                opened = _c.sent();
                if (!opened.isFile() || archiveIdentity(opened) !== identity)
                    throw new Error("ASAR identity changed before header read");
                return [4 /*yield*/, (0, AsarHeader_js_1.admitAsarHeader)(handle)];
            case 4:
                admitted = _c.sent();
                jsonBytes = admitted.jsonBytes;
                json = Buffer.alloc(jsonBytes);
                offset = 0;
                _c.label = 5;
            case 5:
                if (!(offset < json.length)) return [3 /*break*/, 7];
                return [4 /*yield*/, handle.read(json, offset, json.length - offset, 16 + offset)];
            case 6:
                part = _c.sent();
                if (part.bytesRead === 0)
                    throw new Error("Truncated ASAR JSON header");
                offset += part.bytesRead;
                return [3 /*break*/, 5];
            case 7:
                _a = archiveIdentity;
                return [4 /*yield*/, handle.stat()];
            case 8:
                if (_a.apply(void 0, [_c.sent()]) !== identity)
                    throw new Error("ASAR identity changed during header read");
                parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(json));
                if (!isRecord(parsed) || !isRecord(parsed.files))
                    throw new Error("ASAR header has no file tree");
                files = parsed.files;
                return [3 /*break*/, 11];
            case 9: return [4 /*yield*/, handle.close()];
            case 10:
                _c.sent();
                return [7 /*endfinally*/];
            case 11:
                headerCache.delete(archive);
                headerCache.set(archive, { identity: identity, files: files, bytes: jsonBytes });
                retainedBytes = function () {
                    return __spreadArray([], headerCache.values(), true).reduce(function (sum, entry) { return sum + entry.bytes; }, 0);
                };
                while (headerCache.size > MAX_CACHED_HEADERS ||
                    retainedBytes() > AsarHeader_js_1.MAX_ASAR_HEADER_BYTES)
                    headerCache.delete((_b = headerCache.keys().next().value) !== null && _b !== void 0 ? _b : archive);
                return [2 /*return*/, files];
        }
    });
}); };
var isAsarRegularFile = function (files, member) {
    var node = { files: files };
    for (var _i = 0, member_1 = member; _i < member_1.length; _i++) {
        var part = member_1[_i];
        var children = isRecord(node) ? node.files : undefined;
        if (!isRecord(children) || !Object.hasOwn(children, part))
            return false;
        node = children[part];
    }
    return (isRecord(node) &&
        typeof node.size === "number" &&
        !("files" in node) &&
        !("link" in node));
};
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
