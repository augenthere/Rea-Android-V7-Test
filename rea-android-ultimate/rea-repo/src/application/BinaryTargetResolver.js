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
exports.classifyBinaryTargetFilesystemFailure = exports.parseBinaryTarget = void 0;
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var node_fs_1 = require("node:fs");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var MipsElfMetadata_js_1 = require("./MipsElfMetadata.js");
var AppBundleExecutable_js_1 = require("./AppBundleExecutable.js");
var dosCom_js_1 = require("../domain/dosCom.js");
var rawBinary_js_1 = require("../domain/rawBinary.js");
var dosMz_js_1 = require("../domain/dosMz.js");
var appleArchiveFormat_js_1 = require("../domain/apple/appleArchiveFormat.js");
var zipPackageFormat_js_1 = require("../domain/zipPackageFormat.js");
var binaryTarget_js_1 = require("../domain/binaryTarget.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
var XML_PLIST_PROBE_CHUNK_BYTES = 64 * 1024;
/**
 * Resolve and classify a readable local target before a provider is selected.
 * FAT Mach-O inputs select only a host-compatible architecture so setup remains
 * non-interactive; unsupported or ambiguous inputs are returned as typed errors.
 */
var parseBinaryTarget = function (input_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([input_1], args_1, true), void 0, function (input, options) {
        var cwd, hostArchitecture, targetKind, formatHint, signal, architecture, entryPoint, candidate, canonical, sourcePath, resolved, _a, path, infoPlist, bundle, handle, metadata, admitted, _b, pairing, length_1, _c, artifactFormat, _d, _e, identity, detected, _f, _g, cause_1, cancellation, failure;
        var _h, _j, _k, _l, _m;
        var _o, _p;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_q) {
            switch (_q.label) {
                case 0:
                    cwd = (_o = options.cwd) !== null && _o !== void 0 ? _o : process.cwd();
                    hostArchitecture = (_p = options.hostArchitecture) !== null && _p !== void 0 ? _p : process.arch;
                    targetKind = options.targetKind, formatHint = options.formatHint, signal = options.signal, architecture = options.architecture, entryPoint = options.entryPoint;
                    candidate = (0, callerPath_js_1.absoluteCallerPath)(input, { cwd: cwd });
                    _q.label = 1;
                case 1:
                    _q.trys.push([1, 24, , 25]);
                    throwIfTargetResolutionCancelled(signal);
                    return [4 /*yield*/, (0, promises_1.access)(candidate, node_fs_1.constants.R_OK)];
                case 2:
                    _q.sent();
                    throwIfTargetResolutionCancelled(signal);
                    return [4 /*yield*/, (0, promises_1.realpath)(candidate)];
                case 3:
                    canonical = _q.sent();
                    sourcePath = process.platform === "win32" ? candidate : canonical;
                    throwIfTargetResolutionCancelled(signal);
                    return [4 /*yield*/, resolveAppBundle(canonical)];
                case 4:
                    resolved = _q.sent();
                    throwIfTargetResolutionCancelled(signal);
                    if (!resolved.ok)
                        return [2 /*return*/, (0, result_js_1.err)(resolved.error)];
                    _a = resolved.value, path = _a.executable, infoPlist = _a.infoPlist;
                    bundle = infoPlist === undefined ? {} : { bundleInfoPlist: infoPlist };
                    return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(path, {
                            symlinks: "reject",
                            signal: signal,
                        })];
                case 5:
                    handle = _q.sent();
                    _q.label = 6;
                case 6:
                    _q.trys.push([6, , 21, 23]);
                    throwIfTargetResolutionCancelled(signal);
                    return [4 /*yield*/, handle.stat()];
                case 7:
                    metadata = _q.sent();
                    throwIfTargetResolutionCancelled(signal);
                    if (!(formatHint === "raw-binary")) return [3 /*break*/, 9];
                    if (targetKind !== undefined && targetKind !== "executable")
                        return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, "raw-binary format requires an executable target kind", { constraint: "load_selection_rejected" }))];
                    admitted = (0, rawBinary_js_1.admitRawBinary)({
                        architecture: architecture,
                        entryPoint: entryPoint,
                        fileBytes: metadata.size,
                    });
                    if (!admitted.ok)
                        return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, admitted.error.reason, {
                                constraint: admitted.error.constraint,
                            }))];
                    _b = result_js_1.ok;
                    _h = {
                        path: path,
                        sourcePath: sourcePath
                    };
                    return [4 /*yield*/, sha256Handle(handle, path, metadata, signal)];
                case 8: return [2 /*return*/, _b.apply(void 0, [(_h.sha256 = _q.sent(),
                            _h.kind = "executable",
                            _h.format = "raw-binary",
                            _h.architecture = admitted.value.architecture,
                            _h.availableArchitectures = [admitted.value.architecture],
                            _h.entryPoint = admitted.value.entryPoint,
                            _h.entryPointSource = admitted.value.entryPointSource,
                            _h)])];
                case 9:
                    pairing = (0, rawBinary_js_1.rawBinarySelectionError)(__assign(__assign({}, (formatHint === undefined ? {} : { format: formatHint })), { architecture: architecture, entryPoint: entryPoint }));
                    if (pairing !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, pairing, {
                                constraint: "load_selection_rejected",
                            }))];
                    if (!(formatHint === "dos-com")) return [3 /*break*/, 11];
                    if (targetKind !== undefined && targetKind !== "executable")
                        return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, "DOS COM format requires an executable target kind", { constraint: "load_selection_rejected" }))];
                    length_1 = (0, dosCom_js_1.validateDosComLength)(metadata.size);
                    if (!length_1.ok)
                        return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, length_1.error, {
                                constraint: "file_format_rejected",
                            }))];
                    _c = result_js_1.ok;
                    _j = {
                        path: path,
                        sourcePath: sourcePath
                    };
                    return [4 /*yield*/, sha256Handle(handle, path, metadata, signal)];
                case 10: return [2 /*return*/, _c.apply(void 0, [(_j.sha256 = _q.sent(),
                            _j.kind = "executable",
                            _j.format = "dos-com",
                            _j.architecture = "x86",
                            _j.availableArchitectures = ["x86"],
                            _j)])];
                case 11:
                    if (!(targetKind === "database")) return [3 /*break*/, 12];
                    _d = undefined;
                    return [3 /*break*/, 14];
                case 12: return [4 /*yield*/, detectArtifactFormat(path, handle, signal)];
                case 13:
                    _d = _q.sent();
                    _q.label = 14;
                case 14:
                    artifactFormat = _d;
                    if (!(targetKind === "database" ||
                        (targetKind === undefined && path.toLowerCase().endsWith(".hop")))) return [3 /*break*/, 16];
                    _e = result_js_1.ok;
                    _k = {
                        path: path,
                        sourcePath: sourcePath
                    };
                    return [4 /*yield*/, sha256Handle(handle, path, metadata, signal)];
                case 15: return [2 /*return*/, _e.apply(void 0, [(_k.sha256 = _q.sent(),
                            _k.kind = "database",
                            _k.format = "analysis-database",
                            _k)])];
                case 16:
                    if (!(artifactFormat !== undefined)) return [3 /*break*/, 18];
                    _l = {
                        path: path,
                        sourcePath: sourcePath
                    };
                    return [4 /*yield*/, sha256Handle(handle, path, metadata, signal)];
                case 17:
                    identity = (_l.sha256 = _q.sent(),
                        _l);
                    return [2 /*return*/, isArchiveFormat(artifactFormat)
                            ? (0, result_js_1.ok)(__assign(__assign({}, identity), { kind: "archive", format: artifactFormat }))
                            : (0, result_js_1.ok)(__assign(__assign({}, identity), { kind: "artifact", format: artifactFormat }))];
                case 18: return [4 /*yield*/, readExecutableMetadata(handle, hostArchitecture, signal)];
                case 19:
                    detected = _q.sent();
                    if (!detected.ok)
                        return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, detected.error, {
                                constraint: "file_format_rejected",
                            }))];
                    _f = result_js_1.ok;
                    _g = [__assign({ path: path, sourcePath: sourcePath }, bundle)];
                    _m = {};
                    return [4 /*yield*/, sha256Handle(handle, path, metadata, signal)];
                case 20: return [2 /*return*/, _f.apply(void 0, [__assign.apply(void 0, [__assign.apply(void 0, _g.concat([(_m.sha256 = _q.sent(), _m.kind = "executable", _m)])), detected.value])])];
                case 21: return [4 /*yield*/, handle.close()];
                case 22:
                    _q.sent();
                    return [7 /*endfinally*/];
                case 23: return [3 /*break*/, 25];
                case 24:
                    cause_1 = _q.sent();
                    if (cause_1 instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                        return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                    cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause_1);
                    if (cancellation !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("resolve_binary_target", {
                                cause: cancellation.reason,
                            }))];
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true && cause_1 === signal.reason)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("resolve_binary_target", { cause: cause_1 }))];
                    if (cause_1 instanceof configurationErrors_js_1.BinaryTargetError)
                        return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                    if (!(cause_1 instanceof Error))
                        throw cause_1;
                    failure = (0, exports.classifyBinaryTargetFilesystemFailure)(candidate, cause_1);
                    if (failure === undefined)
                        throw cause_1;
                    return [2 /*return*/, (0, result_js_1.err)(failure)];
                case 25: return [2 /*return*/];
            }
        });
    });
};
exports.parseBinaryTarget = parseBinaryTarget;
/** Classify a filesystem failure while reading a previously selected target. */
var classifyBinaryTargetFilesystemFailure = function (path, cause) {
    if (!(cause instanceof Error))
        return undefined;
    var code = filesystemErrorCode(cause);
    return code === undefined
        ? undefined
        : new configurationErrors_js_1.BinaryTargetError(path, targetFailureReason(code, cause.message), {
            cause: cause,
        });
};
exports.classifyBinaryTargetFilesystemFailure = classifyBinaryTargetFilesystemFailure;
var filesystemErrorCode = function (cause) {
    var code = Reflect.get(cause, "code");
    return typeof code === "string" ? code : undefined;
};
var targetFailureReason = function (code, detail) {
    switch (code) {
        case "ENOENT":
        case "ENOTDIR":
            return "target does not exist or a path component is not a directory: ".concat(detail);
        case "EACCES":
        case "EPERM":
            return "permission denied while reading target: ".concat(detail);
        case "EISDIR":
            return "target is a directory, not a readable file: ".concat(detail);
        case "ENOTFILE":
            return "target is not a regular file";
        case "ELOOP":
            return "target changed while being opened: ".concat(detail);
        default:
            return "target could not be read (".concat(code, "): ").concat(detail);
    }
};
var throwIfTargetResolutionCancelled = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new analysisErrorCore_js_1.AnalysisCancelledError("resolve_binary_target");
};
var detectArtifactFormat = function (path, handle, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var lower, magic, observed, named, size, trailer, read, xmlProbe, xmlState, chunk, bytesRead, read, size;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                throwIfTargetResolutionCancelled(signal);
                lower = path.toLowerCase();
                magic = Buffer.alloc(4096);
                return [4 /*yield*/, handle.read(magic, 0, magic.length, 0)];
            case 1:
                observed = _b.sent();
                throwIfTargetResolutionCancelled(signal);
                if (observed.bytesRead >= 8 &&
                    magic.subarray(0, 8).equals(Buffer.from([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0])))
                    throw new configurationErrors_js_1.BinaryTargetError(path, "WebAssembly v1 artifacts are not supported by the native opening route", { constraint: "wasm_requires_static_inspection" });
                if ((0, zipPackageFormat_js_1.hasZipSignature)(magic.subarray(0, observed.bytesRead))) {
                    // The HarmonyOS App Pack suffix `.app` is a root-input concept; a nested
                    // ZIP member ending in `.app` keeps the generic zip classification.
                    if (lower.endsWith(".app"))
                        return [2 /*return*/, "app-pack"];
                    return [2 /*return*/, (_a = (0, zipPackageFormat_js_1.zipPackageFormatForPath)(lower)) !== null && _a !== void 0 ? _a : "zip"];
                }
                // Binary plists, including keyed archives, often use other extensions.
                if ((0, appleArchiveFormat_js_1.hasBinaryPlistSignature)(magic.subarray(0, observed.bytesRead)))
                    return [2 /*return*/, "plist"];
                named = namedArtifactFormat(lower);
                if (named !== undefined)
                    return [2 /*return*/, named];
                if (lower.endsWith(".pkg") &&
                    observed.bytesRead >= 4 &&
                    magic.subarray(0, 4).equals(Buffer.from("xar!")))
                    return [2 /*return*/, "pkg"];
                if (!lower.endsWith(".dmg")) return [3 /*break*/, 4];
                throwIfTargetResolutionCancelled(signal);
                return [4 /*yield*/, handle.stat()];
            case 2:
                size = (_b.sent()).size;
                throwIfTargetResolutionCancelled(signal);
                if (!(size >= 512)) return [3 /*break*/, 4];
                trailer = Buffer.alloc(4);
                return [4 /*yield*/, handle.read(trailer, 0, trailer.length, size - 512)];
            case 3:
                read = _b.sent();
                throwIfTargetResolutionCancelled(signal);
                if (read.bytesRead === 4 && trailer.equals(Buffer.from("koly")))
                    return [2 /*return*/, "dmg"];
                _b.label = 4;
            case 4:
                xmlProbe = (0, appleArchiveFormat_js_1.createXmlPlistSignatureProbe)();
                xmlState = xmlProbe.write(magic.subarray(0, observed.bytesRead));
                if (xmlState === "matched")
                    return [2 /*return*/, "plist"];
                chunk = Buffer.alloc(XML_PLIST_PROBE_CHUNK_BYTES);
                bytesRead = observed.bytesRead;
                _b.label = 5;
            case 5:
                if (!(xmlState === "pending" && bytesRead < appleArchiveFormat_js_1.MAX_XML_PLIST_PROBE_BYTES)) return [3 /*break*/, 7];
                throwIfTargetResolutionCancelled(signal);
                return [4 /*yield*/, handle.read(chunk, 0, Math.min(chunk.length, appleArchiveFormat_js_1.MAX_XML_PLIST_PROBE_BYTES - bytesRead), bytesRead)];
            case 6:
                read = _b.sent();
                throwIfTargetResolutionCancelled(signal);
                if (read.bytesRead === 0)
                    return [3 /*break*/, 7];
                bytesRead += read.bytesRead;
                xmlState = xmlProbe.write(chunk.subarray(0, read.bytesRead));
                if (xmlState === "matched")
                    return [2 /*return*/, "plist"];
                return [3 /*break*/, 5];
            case 7:
                if (!(bytesRead === appleArchiveFormat_js_1.MAX_XML_PLIST_PROBE_BYTES)) return [3 /*break*/, 9];
                return [4 /*yield*/, handle.stat()];
            case 8:
                size = (_b.sent()).size;
                throwIfTargetResolutionCancelled(signal);
                if (size > bytesRead)
                    throw new configurationErrors_js_1.BinaryTargetError(path, "XML plist prolog was not found within the 1 MiB format probe limit", { constraint: "file_format_rejected" });
                _b.label = 9;
            case 9: return [2 /*return*/, undefined];
        }
    });
}); };
var namedArtifactFormat = function (lowerPath) {
    if (lowerPath.endsWith(".asar"))
        return "asar";
    if (lowerPath.endsWith(".plist"))
        return "plist";
    if (lowerPath.endsWith(".map"))
        return "source-map";
    return /\.(?:m?js|cjs)$/u.test(lowerPath) ? "javascript" : undefined;
};
var isArchiveFormat = function (format) {
    return (0, zipPackageFormat_js_1.isZipPackageFormat)(format) || ["asar", "dmg", "pkg"].includes(format);
};
var sha256Handle = function (handle, path, initial, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var hash, chunk, position, observed, _a, opened, currentPath;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                hash = (0, node_crypto_1.createHash)("sha256");
                chunk = Buffer.allocUnsafe(64 * 1024);
                position = 0;
                _b.label = 1;
            case 1:
                if (!true) return [3 /*break*/, 3];
                throwIfTargetResolutionCancelled(signal);
                return [4 /*yield*/, handle.read(chunk, 0, Math.min(chunk.length, initial.size - position + 1), position)];
            case 2:
                observed = _b.sent();
                throwIfTargetResolutionCancelled(signal);
                if (observed.bytesRead === 0)
                    return [3 /*break*/, 3];
                hash.update(chunk.subarray(0, observed.bytesRead));
                position += observed.bytesRead;
                if (position > initial.size)
                    throw new configurationErrors_js_1.BinaryTargetError(path, "target grew while being read");
                return [3 /*break*/, 1];
            case 3:
                throwIfTargetResolutionCancelled(signal);
                return [4 /*yield*/, Promise.all([handle.stat(), (0, promises_1.lstat)(path)])];
            case 4:
                _a = _b.sent(), opened = _a[0], currentPath = _a[1];
                if (!(0, RegularFile_js_1.sameRegularFileState)(initial, opened) ||
                    !(0, RegularFile_js_1.sameRegularFileState)(initial, currentPath) ||
                    position !== initial.size)
                    throw new configurationErrors_js_1.BinaryTargetError(path, "target changed while being read");
                return [2 /*return*/, hash.digest("hex")];
        }
    });
}); };
var resolveAppBundle = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var metadata;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.stat)(path)];
            case 1:
                metadata = _a.sent();
                if (!metadata.isDirectory())
                    return [2 /*return*/, (0, result_js_1.ok)({ executable: path })];
                if ((0, node_path_1.extname)(path).toLowerCase() !== ".app")
                    return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, "this opening route requires a file or app bundle", {
                            constraint: "directory_requires_file",
                        }))];
                return [2 /*return*/, (0, AppBundleExecutable_js_1.resolveAppBundleExecutable)(path)];
        }
    });
}); };
var readExecutableMetadata = function (handle, hostArchitecture, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var prefix, prefixRead, bytes, fileSize, windowsHeader, signatureBytes, offset, signature, observedSignature, tableEnd, headerBytes, table, observed, magic, little, count, required, header, headerRead, parsed, declarations;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                throwIfTargetResolutionCancelled(signal);
                prefix = Buffer.alloc(4096);
                return [4 /*yield*/, handle.read(prefix, 0, prefix.length, 0)];
            case 1:
                prefixRead = _a.sent();
                throwIfTargetResolutionCancelled(signal);
                bytes = prefix.subarray(0, prefixRead.bytesRead);
                return [4 /*yield*/, handle.stat()];
            case 2:
                fileSize = (_a.sent()).size;
                throwIfTargetResolutionCancelled(signal);
                if (!(bytes.length >= 2 && bytes[0] === 0x4d && bytes[1] === 0x5a)) return [3 /*break*/, 7];
                windowsHeader = (0, dosMz_js_1.observeMzWindowsHeader)(bytes, fileSize);
                signatureBytes = void 0;
                if (!(windowsHeader.state === "signature-needed")) return [3 /*break*/, 4];
                offset = windowsHeader.offset;
                signature = Buffer.alloc(Math.min(4, fileSize - offset));
                return [4 /*yield*/, handle.read(signature, 0, signature.length, offset)];
            case 3:
                observedSignature = _a.sent();
                throwIfTargetResolutionCancelled(signal);
                signatureBytes = signature.subarray(0, observedSignature.bytesRead);
                windowsHeader = (0, dosMz_js_1.observeMzWindowsHeader)(bytes, fileSize, signatureBytes);
                _a.label = 4;
            case 4:
                if (windowsHeader.state === "declared") {
                    if (windowsHeader.offset < 64)
                        return [2 /*return*/, (0, result_js_1.err)("invalid Windows new-header offset in MZ image")];
                    return [2 /*return*/, readPeMetadata(handle, windowsHeader.offset, bytes, fileSize, signal)];
                }
                tableEnd = bytes.length >= 28
                    ? bytes.readUInt16LE(24) + bytes.readUInt16LE(6) * 4
                    : 0;
                headerBytes = bytes.length >= 28 ? bytes.readUInt16LE(8) * 16 : 0;
                if (!(tableEnd > bytes.length &&
                    tableEnd <= headerBytes &&
                    tableEnd <= fileSize)) return [3 /*break*/, 6];
                table = Buffer.alloc(tableEnd);
                return [4 /*yield*/, handle.read(table, 0, table.length, 0)];
            case 5:
                observed = _a.sent();
                throwIfTargetResolutionCancelled(signal);
                return [2 /*return*/, (0, binaryTarget_js_1.parseExecutableHeader)(table.subarray(0, observed.bytesRead), hostArchitecture, fileSize)];
            case 6: return [2 /*return*/, (0, binaryTarget_js_1.parseExecutableHeader)(bytes, hostArchitecture, fileSize, signatureBytes)];
            case 7:
                if (!(bytes.length >= 8)) return [3 /*break*/, 9];
                magic = bytes.readUInt32BE(0);
                if (![0xcafebabf, 0xbfbafeca].includes(magic)) return [3 /*break*/, 9];
                little = magic === 0xbfbafeca;
                count = little ? bytes.readUInt32LE(4) : bytes.readUInt32BE(4);
                required = 8 + count * 32;
                if (!(count <= 128 && required > bytes.length)) return [3 /*break*/, 9];
                header = Buffer.alloc(required);
                return [4 /*yield*/, handle.read(header, 0, header.length, 0)];
            case 8:
                headerRead = _a.sent();
                throwIfTargetResolutionCancelled(signal);
                return [2 /*return*/, (0, binaryTarget_js_1.parseExecutableHeader)(header.subarray(0, headerRead.bytesRead), hostArchitecture, fileSize)];
            case 9:
                parsed = (0, binaryTarget_js_1.parseExecutableHeader)(bytes, hostArchitecture, fileSize);
                if (!parsed.ok ||
                    parsed.value.architecture !== "mips" ||
                    parsed.value.mips.elfClass !== 32)
                    return [2 /*return*/, parsed];
                return [4 /*yield*/, (0, MipsElfMetadata_js_1.readMipsElfMetadata)(handle, parsed.value.mips, function () { return throwIfTargetResolutionCancelled(signal); })];
            case 10:
                declarations = _a.sent();
                if (!declarations.ok)
                    return [2 /*return*/, declarations];
                return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, parsed.value), { mips: __assign(__assign(__assign(__assign({}, parsed.value.mips), { abiFlags: declarations.value.abiFlags, gnuAttributes: declarations.value.gnuAttributes }), (declarations.value.sharedLoad === undefined
                            ? {}
                            : { sharedLoad: declarations.value.sharedLoad })), (declarations.value.limitations.length === 0
                            ? {}
                            : { limitations: declarations.value.limitations })) }))];
        }
    });
}); };
var readPeMetadata = function (handle, offset, mzPrefix, fileSize, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var fileHeader, fileHeaderRead, windowsHeader, optionalHeaderSize, numberOfSections, record, recordRead, codeView;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                throwIfTargetResolutionCancelled(signal);
                fileHeader = Buffer.alloc(24);
                return [4 /*yield*/, handle.read(fileHeader, 0, fileHeader.length, offset)];
            case 1:
                fileHeaderRead = _a.sent();
                throwIfTargetResolutionCancelled(signal);
                if (fileHeaderRead.bytesRead !== fileHeader.length)
                    return [2 /*return*/, (0, result_js_1.err)("invalid or truncated PE header")];
                windowsHeader = (0, dosMz_js_1.observeMzWindowsHeader)(mzPrefix, fileSize, fileHeader.subarray(0, 4));
                if (windowsHeader.state !== "declared")
                    return [2 /*return*/, (0, result_js_1.err)("invalid Windows new-header signature in MZ image")];
                if (["NE", "LE", "LX"].includes(windowsHeader.signature))
                    return [2 /*return*/, (0, result_js_1.err)("unsupported ".concat(windowsHeader.signature, " executable in MZ image"))];
                optionalHeaderSize = fileHeader.readUInt16LE(20);
                if (optionalHeaderSize > 4096)
                    return [2 /*return*/, (0, result_js_1.err)("invalid PE optional header size")];
                numberOfSections = fileHeader.readUInt16LE(6);
                record = Buffer.alloc(24 + optionalHeaderSize);
                return [4 /*yield*/, handle.read(record, 0, record.length, offset)];
            case 2:
                recordRead = _a.sent();
                throwIfTargetResolutionCancelled(signal);
                if (recordRead.bytesRead !== record.length)
                    return [2 /*return*/, (0, result_js_1.err)("invalid or truncated PE header")];
                return [4 /*yield*/, readPeCodeView(handle, offset, numberOfSections, record.subarray(24), optionalHeaderSize, signal)];
            case 3:
                codeView = _a.sent();
                return [2 /*return*/, (0, binaryTarget_js_1.parsePeRecord)(record, codeView)];
        }
    });
}); };
var readPeCodeView = function (handle, peOffset, numberOfSections, optionalHeader, optionalHeaderSize, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var debugDir, sectionTableOffset, sectionTableSize, sectionTable, sectionRead, debugFileOffset, maxDebugSize, debugDirectoryBuffer, debugDirRead, numEntries, j, entryOffset, type, sizeOfData, pointerToRawData, addressOfRawData, mapped, maxCodeViewRead, codeViewBuffer, codeViewRead, parsed;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                throwIfTargetResolutionCancelled(signal);
                debugDir = (0, binaryTarget_js_1.peDebugDirectoryEntry)(optionalHeader);
                if (debugDir === undefined || numberOfSections > 96)
                    return [2 /*return*/, undefined];
                sectionTableOffset = peOffset + 24 + optionalHeaderSize;
                sectionTableSize = numberOfSections * 40;
                sectionTable = Buffer.alloc(sectionTableSize);
                return [4 /*yield*/, handle.read(sectionTable, 0, sectionTableSize, sectionTableOffset)];
            case 1:
                sectionRead = _a.sent();
                throwIfTargetResolutionCancelled(signal);
                if (sectionRead.bytesRead !== sectionTableSize)
                    return [2 /*return*/, undefined];
                debugFileOffset = (0, binaryTarget_js_1.peRvaToFileOffset)(debugDir.debugRva, sectionTable, numberOfSections, debugDir.sizeOfHeaders, Math.min(debugDir.debugSize, 4096));
                if (debugFileOffset === undefined)
                    return [2 /*return*/, undefined];
                maxDebugSize = Math.min(debugDir.debugSize, 4096);
                debugDirectoryBuffer = Buffer.alloc(maxDebugSize);
                return [4 /*yield*/, handle.read(debugDirectoryBuffer, 0, maxDebugSize, debugFileOffset)];
            case 2:
                debugDirRead = _a.sent();
                throwIfTargetResolutionCancelled(signal);
                numEntries = Math.floor(debugDirRead.bytesRead / 28);
                j = 0;
                _a.label = 3;
            case 3:
                if (!(j < numEntries)) return [3 /*break*/, 6];
                entryOffset = j * 28;
                type = debugDirectoryBuffer.readUInt32LE(entryOffset + 12);
                if (type !== 2)
                    return [3 /*break*/, 5]; // IMAGE_DEBUG_TYPE_CODEVIEW
                sizeOfData = debugDirectoryBuffer.readUInt32LE(entryOffset + 16);
                pointerToRawData = debugDirectoryBuffer.readUInt32LE(entryOffset + 24);
                if (pointerToRawData === 0) {
                    addressOfRawData = debugDirectoryBuffer.readUInt32LE(entryOffset + 20);
                    mapped = (0, binaryTarget_js_1.peRvaToFileOffset)(addressOfRawData, sectionTable, numberOfSections, debugDir.sizeOfHeaders, Math.min(sizeOfData, 4096));
                    if (mapped === undefined)
                        return [3 /*break*/, 5];
                    pointerToRawData = mapped;
                }
                if (sizeOfData < 16)
                    return [3 /*break*/, 5];
                maxCodeViewRead = Math.min(sizeOfData, 4096);
                codeViewBuffer = Buffer.alloc(maxCodeViewRead);
                return [4 /*yield*/, handle.read(codeViewBuffer, 0, maxCodeViewRead, pointerToRawData)];
            case 4:
                codeViewRead = _a.sent();
                throwIfTargetResolutionCancelled(signal);
                parsed = (0, binaryTarget_js_1.parseCodeViewData)(codeViewBuffer.subarray(0, codeViewRead.bytesRead), sizeOfData);
                if (parsed !== undefined)
                    return [2 /*return*/, parsed];
                _a.label = 5;
            case 5:
                j++;
                return [3 /*break*/, 3];
            case 6: return [2 /*return*/, undefined];
        }
    });
}); };
