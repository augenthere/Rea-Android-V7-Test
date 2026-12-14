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
Object.defineProperty(exports, "__esModule", { value: true });
exports.readStableFile = exports.readFileContents = void 0;
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var node_path_1 = require("node:path");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ReferenceSourceReaderErrors_js_1 = require("./ReferenceSourceReaderErrors.js");
var ReferenceSourceReaderValidate_js_1 = require("./ReferenceSourceReaderValidate.js");
var READ_CHUNK_BYTES = 64 * 1024;
var prepareFileRead = function (request, handle) { return __awaiter(void 0, void 0, void 0, function () {
    var path, expected, signal, before;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                path = request.path, expected = request.expected, signal = request.signal;
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(signal)) {
                    return [2 /*return*/, {
                            status: "failed",
                            entry: (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", "cancelled", "File read cancelled", (0, ReferenceSourceReaderErrors_js_1.safeSize)(expected.size)),
                        }];
                }
                return [4 /*yield*/, handle.stat({ bigint: true })];
            case 1:
                before = _a.sent();
                if (!(0, ReferenceSourceReaderValidate_js_1.sameFile)(expected, before)) {
                    return [2 /*return*/, {
                            status: "failed",
                            entry: (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", "changed", "File changed before it was read", (0, ReferenceSourceReaderErrors_js_1.safeSize)(before.size)),
                        }];
                }
                return [2 /*return*/, { status: "ready", before: before }];
        }
    });
}); };
/** Read a stable-size file through its borrowed descriptor; growth is a change. */
var readFileContents = function (request) { return __awaiter(void 0, void 0, void 0, function () {
    var handle, path, signal, chunks, total, remaining, chunkBytes, chunk, read;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                handle = request.handle, path = request.path, signal = request.signal;
                chunks = [];
                total = 0;
                _a.label = 1;
            case 1:
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
                    return [2 /*return*/, {
                            status: "failed",
                            entry: (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", "cancelled", "File read cancelled", total),
                        }];
                remaining = request.expectedSize - BigInt(total);
                chunkBytes = remaining >= BigInt(READ_CHUNK_BYTES)
                    ? READ_CHUNK_BYTES
                    : Number(remaining) + 1;
                chunk = Buffer.allocUnsafe(chunkBytes);
                return [4 /*yield*/, handle.read(chunk, 0, chunk.byteLength, null)];
            case 2:
                read = _a.sent();
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
                    return [2 /*return*/, {
                            status: "failed",
                            entry: (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", "cancelled", "File read cancelled", total),
                        }];
                if (read.bytesRead === 0)
                    return [3 /*break*/, 4];
                total += read.bytesRead;
                if (BigInt(total) > request.expectedSize)
                    return [2 /*return*/, {
                            status: "failed",
                            entry: (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", "changed", "File grew while it was read", total),
                        }];
                chunks.push(chunk.subarray(0, read.bytesRead));
                _a.label = 3;
            case 3: return [3 /*break*/, 1];
            case 4: return [2 /*return*/, { status: "ok", chunks: chunks, total: total }];
        }
    });
}); };
exports.readFileContents = readFileContents;
var finalizeFileRead = function (request) { return __awaiter(void 0, void 0, void 0, function () {
    var root, rootIdentity, absolute, path, handle, before, parentBefore, chunks, total, after, parentAfter;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                root = request.root, rootIdentity = request.rootIdentity, absolute = request.absolute, path = request.path, handle = request.handle, before = request.before, parentBefore = request.parentBefore, chunks = request.chunks, total = request.total;
                return [4 /*yield*/, handle.stat({ bigint: true })];
            case 1:
                after = _a.sent();
                return [4 /*yield*/, (0, ReferenceSourceReaderValidate_js_1.validateDirectory)(root, rootIdentity, (0, node_path_1.dirname)(absolute), request.signal)];
            case 2:
                parentAfter = _a.sent();
                if (!parentAfter.ok || !(0, ReferenceSourceReaderValidate_js_1.sameFile)(parentBefore.stats, parentAfter.stats))
                    return [2 /*return*/, (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", "changed", "Parent directory changed while file was read", total)];
                if (!(0, ReferenceSourceReaderValidate_js_1.sameFile)(before, after) || BigInt(total) !== after.size)
                    return [2 /*return*/, (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", "changed", "File changed while it was read", total)];
                return [2 /*return*/, {
                        status: "read",
                        kind: "file",
                        path: path,
                        bytes: Buffer.concat(chunks, total),
                        size: total,
                    }];
        }
    });
}); };
var readStableFile = function (request) { return __awaiter(void 0, void 0, void 0, function () {
    var owner, cleanup, entry, result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, , 2, 5]);
                return [4 /*yield*/, readStableFileEntry(request, function (admitted) {
                        owner = admitted;
                    })];
            case 1:
                entry = _a.sent();
                return [3 /*break*/, 5];
            case 2:
                if (!(owner !== undefined)) return [3 /*break*/, 4];
                return [4 /*yield*/, request.resources.release({
                        kind: "file-handle",
                        handle: owner,
                        resource: request.absolute,
                    })];
            case 3:
                result = _a.sent();
                if (result.kind === "failed")
                    cleanup = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(result.cause, request.absolute);
                _a.label = 4;
            case 4: return [7 /*endfinally*/];
            case 5: return [2 /*return*/, __assign({ entry: entry }, (cleanup === undefined ? {} : { cleanup: cleanup }))];
        }
    });
}); };
exports.readStableFile = readStableFile;
var readStableFileEntry = function (request, retain) { return __awaiter(void 0, void 0, void 0, function () {
    var root, rootIdentity, absolute, path, expected, signal, parentBefore, handle, prepared, contents, cause_1, message;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                root = request.root, rootIdentity = request.rootIdentity, absolute = request.absolute, path = request.path, expected = request.expected, signal = request.signal;
                _a.label = 1;
            case 1:
                _a.trys.push([1, 7, , 8]);
                return [4 /*yield*/, (0, ReferenceSourceReaderValidate_js_1.validateDirectory)(root, rootIdentity, (0, node_path_1.dirname)(absolute), signal)];
            case 2:
                parentBefore = _a.sent();
                if (!parentBefore.ok)
                    return [2 /*return*/, (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", parentBefore.code, parentBefore.message, (0, ReferenceSourceReaderErrors_js_1.safeSize)(expected.size))];
                return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(absolute, {
                        symlinks: "reject",
                        signal: signal,
                    })];
            case 3:
                handle = _a.sent();
                retain(new OwnedFileHandle_js_1.OwnedFileHandle(handle));
                return [4 /*yield*/, prepareFileRead(request, handle)];
            case 4:
                prepared = _a.sent();
                if (prepared.status === "failed")
                    return [2 /*return*/, prepared.entry];
                return [4 /*yield*/, (0, exports.readFileContents)(__assign({ handle: handle, path: path, expectedSize: prepared.before.size }, (signal === undefined ? {} : { signal: signal })))];
            case 5:
                contents = _a.sent();
                if (contents.status === "failed")
                    return [2 /*return*/, contents.entry];
                return [4 /*yield*/, finalizeFileRead(__assign({ root: root, rootIdentity: rootIdentity, absolute: absolute, path: path, handle: handle, before: prepared.before, parentBefore: parentBefore, chunks: contents.chunks, total: contents.total }, (signal === undefined ? {} : { signal: signal })))];
            case 6: return [2 /*return*/, _a.sent()];
            case 7:
                cause_1 = _a.sent();
                if (cause_1 instanceof RegularFile_js_1.RegularFileAdmissionFailure) {
                    retain(cause_1.owner);
                    cause_1 = cause_1.cause;
                }
                if ((0, OwnedRegularFile_js_1.regularFileCancellation)(cause_1) !== undefined || (0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
                    return [2 /*return*/, (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", "cancelled", "File read cancelled", (0, ReferenceSourceReaderErrors_js_1.safeSize)(expected.size))];
                if (cause_1 instanceof RegularFile_js_1.NonRegularFileReadError)
                    return [2 /*return*/, (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", "changed", "File is no longer a regular file", (0, ReferenceSourceReaderErrors_js_1.safeSize)(expected.size))];
                message = (0, ReferenceSourceReaderErrors_js_1.filesystemFailureDetail)(cause_1, "File could not be read safely");
                if (message === undefined)
                    throw cause_1;
                return [2 /*return*/, (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "file", "io", message, (0, ReferenceSourceReaderErrors_js_1.safeSize)(expected.size))];
            case 8: return [2 /*return*/];
        }
    });
}); };
