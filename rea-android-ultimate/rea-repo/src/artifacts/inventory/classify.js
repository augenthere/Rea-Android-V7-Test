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
exports.classifyAndHashRootForInventory = exports.classifyAndHashRoot = void 0;
var RegularFile_js_1 = require("../../filesystem/RegularFile.js");
var ArtifactGraphConstruction_js_1 = require("./ArtifactGraphConstruction.js");
var ArtifactHash_js_1 = require("../ArtifactHash.js");
var appleArchiveFormat_js_1 = require("../../domain/apple/appleArchiveFormat.js");
var zipPackageFormat_js_1 = require("../../domain/zipPackageFormat.js");
var ArtifactReader_js_1 = require("../ArtifactReader.js");
var hashStableRootArtifact_js_1 = require("./hashStableRootArtifact.js");
/** Classify and hash one file root through the same stable open descriptor. */
var classifyAndHashRoot = function (path, directory, expectedMetadata, options) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, options.resourceScope.run(function () { return __awaiter(void 0, void 0, void 0, function () {
                var result, rootSource, owner, cleanupAttempt;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, exports.classifyAndHashRootForInventory)(path, directory, expectedMetadata, options)];
                        case 1:
                            result = _a.sent();
                            rootSource = result.rootSource;
                            if (!(rootSource !== undefined)) return [3 /*break*/, 3];
                            owner = {
                                kind: "file-handle",
                                handle: rootSource.owner,
                                resource: "root artifact descriptor for ".concat(path),
                            };
                            return [4 /*yield*/, options.resourceScope.release(owner)];
                        case 2:
                            cleanupAttempt = _a.sent();
                            if (cleanupAttempt.kind === "failed")
                                throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(cleanupAttempt.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanupAttempt.cause, owner.resource));
                            _a.label = 3;
                        case 3: return [2 /*return*/, { format: result.format, digest: result.digest }];
                    }
                });
            }); })];
    });
}); };
exports.classifyAndHashRoot = classifyAndHashRoot;
/** Classify a root and retain its admitted ZIP descriptor for child inventory. */
var classifyAndHashRootForInventory = function (path, directory, expectedMetadata, options) { return __awaiter(void 0, void 0, void 0, function () {
    var ownedHandle, handle, owner, outcome, initial, format, digest, retainSource, cause_1, cleanupAttempt;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (directory)
                    return [2 /*return*/, { format: "directory", digest: null, rootSource: undefined }];
                return [4 /*yield*/, (0, hashStableRootArtifact_js_1.openRootArtifact)(path, options.resourceScope, options.signal)];
            case 1:
                ownedHandle = _a.sent();
                handle = ownedHandle.handle;
                owner = {
                    kind: "file-handle",
                    handle: ownedHandle,
                    resource: "root artifact descriptor for ".concat(path),
                };
                _a.label = 2;
            case 2:
                _a.trys.push([2, 6, , 7]);
                return [4 /*yield*/, handle.stat()];
            case 3:
                initial = _a.sent();
                if (!(0, RegularFile_js_1.sameRegularFileState)(expectedMetadata, initial))
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Root artifact changed before inventory: ".concat(path));
                return [4 /*yield*/, classifyRootFormat(path, handle, options.signal)];
            case 4:
                format = _a.sent();
                return [4 /*yield*/, (0, hashStableRootArtifact_js_1.hashStableRootArtifactHandle)(path, handle, initial, options.signal)];
            case 5:
                digest = _a.sent();
                retainSource = (0, zipPackageFormat_js_1.isZipPackageFormat)(format) || format === "mach-o-universal";
                outcome = {
                    kind: "completed",
                    value: {
                        format: format,
                        digest: digest,
                        rootSource: retainSource
                            ? { handle: handle, initial: initial, owner: ownedHandle }
                            : undefined,
                    },
                };
                return [3 /*break*/, 7];
            case 6:
                cause_1 = _a.sent();
                outcome = { kind: "failed", cause: cause_1 };
                return [3 /*break*/, 7];
            case 7:
                if (!(outcome.kind === "failed" || outcome.value.rootSource === undefined)) return [3 /*break*/, 9];
                return [4 /*yield*/, options.resourceScope.release(owner)];
            case 8:
                cleanupAttempt = _a.sent();
                if (cleanupAttempt.kind === "failed")
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(outcome.kind === "failed" ? outcome.cause : cleanupAttempt.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanupAttempt.cause, owner.resource));
                _a.label = 9;
            case 9:
                if (outcome.kind === "failed")
                    throw outcome.cause;
                return [2 /*return*/, outcome.value];
        }
    });
}); };
exports.classifyAndHashRootForInventory = classifyAndHashRootForInventory;
var classifyRootFormat = function (path, handle, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var magic, observed, prefix, lower, _a, xmlProbe, chunks, prefixBytes, chunk, read, selected, _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                magic = Buffer.alloc(ArtifactHash_js_1.ARTIFACT_CLASSIFICATION_PREFIX_BYTES);
                return [4 /*yield*/, handle.read(magic, 0, magic.length, 0)];
            case 1:
                observed = _d.sent();
                prefix = magic.subarray(0, observed.bytesRead);
                lower = path.toLowerCase();
                if ((0, zipPackageFormat_js_1.hasZipSignature)(prefix))
                    return [2 /*return*/, zipRootPackageFormat(lower)];
                if (lower.endsWith(".pkg") &&
                    prefix.subarray(0, 4).equals(Buffer.from("xar!")))
                    return [2 /*return*/, "pkg"];
                _a = lower.endsWith(".dmg");
                if (!_a) return [3 /*break*/, 3];
                return [4 /*yield*/, hasKolyTrailer(handle)];
            case 2:
                _a = (_d.sent());
                _d.label = 3;
            case 3:
                if (_a)
                    return [2 /*return*/, "dmg"];
                xmlProbe = (0, appleArchiveFormat_js_1.createXmlPlistSignatureProbe)();
                xmlProbe.write(prefix);
                chunks = [prefix];
                prefixBytes = prefix.length;
                _d.label = 4;
            case 4:
                if (!(xmlProbe.state === "pending" &&
                    prefixBytes < appleArchiveFormat_js_1.MAX_XML_PLIST_PROBE_BYTES)) return [3 /*break*/, 6];
                (0, ArtifactHash_js_1.abortIfNeeded)(signal);
                chunk = Buffer.alloc(Math.min(64 * 1024, appleArchiveFormat_js_1.MAX_XML_PLIST_PROBE_BYTES - prefixBytes));
                return [4 /*yield*/, handle.read(chunk, 0, chunk.length, prefixBytes)];
            case 5:
                read = _d.sent();
                (0, ArtifactHash_js_1.abortIfNeeded)(signal);
                if (read.bytesRead === 0)
                    return [3 /*break*/, 6];
                selected = chunk.subarray(0, read.bytesRead);
                chunks.push(selected);
                prefixBytes += selected.length;
                xmlProbe.write(selected);
                return [3 /*break*/, 4];
            case 6:
                prefix = Buffer.concat(chunks);
                _b = ArtifactGraphConstruction_js_1.classifyArtifactContent;
                _c = [path, prefix];
                return [4 /*yield*/, handle.stat()];
            case 7: 
            // ASAR is chosen from its header pickle; any other suffix is a role hint.
            return [2 /*return*/, _b.apply(void 0, _c.concat([(_d.sent()).size]))
                    .format];
        }
    });
}); };
/** App Pack is a verified ZIP root role; nested .app members retain their observed format. */
var zipRootPackageFormat = function (lower) {
    var _a;
    return lower.endsWith(".app")
        ? "app-pack"
        : ((_a = (0, zipPackageFormat_js_1.zipPackageFormatForPath)(lower)) !== null && _a !== void 0 ? _a : "zip");
};
var hasKolyTrailer = function (handle) { return __awaiter(void 0, void 0, void 0, function () {
    var size, trailer, read;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, handle.stat()];
            case 1:
                size = (_a.sent()).size;
                if (size < 512)
                    return [2 /*return*/, false];
                trailer = Buffer.alloc(4);
                return [4 /*yield*/, handle.read(trailer, 0, trailer.length, size - 512)];
            case 2:
                read = _a.sent();
                return [2 /*return*/, read.bytesRead === 4 && trailer.equals(Buffer.from("koly"))];
        }
    });
}); };
