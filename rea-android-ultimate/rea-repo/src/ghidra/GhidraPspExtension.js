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
exports.resolveGhidraPspExtension = exports.inspectGhidraPspExtension = exports.ghidraPspExtensionSchema = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var result_js_1 = require("../domain/result.js");
var GhidraJavaProperties_js_1 = require("./GhidraJavaProperties.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var OwnedDirectoryHandle_js_1 = require("../filesystem/OwnedDirectoryHandle.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
/** Installed processor code and data, distinct from REA's analysis-extension ABI. */
exports.ghidraPspExtensionSchema = zod_1.z.strictObject({
    id: zod_1.z.literal("ghidra-allegrex"),
    root: zod_1.z.string().refine(node_path_1.isAbsolute),
    ghidra_version: zod_1.z.string().min(1),
    sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
});
// Resource bounds for scanning a caller-installed extension, not target limits.
var MAX_ENTRIES = 1024;
var MAX_BYTES = 64 * 1024 * 1024;
var MAX_DEPTH = 16;
var REQUIRED = [
    "Module.manifest",
    "extension.properties",
    "data/languages/allegrex.ldefs",
    "data/languages/allegrex.sla",
    "data/languages/allegrex.pspec",
    "data/languages/allegrex.cspec",
];
/** Read-only fingerprint of all installed files; no home scanning or installation. */
var inspectGhidraPspExtension = function (root, ghidraVersion, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, resources.run(function () {
                        return fingerprint(root, ghidraVersion, resources, signal);
                    })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_1 = _a.sent();
                throw ghidraPspInspectionError(cause_1);
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.inspectGhidraPspExtension = inspectGhidraPspExtension;
var fingerprint = function (root, ghidraVersion, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, files, entries, visit, _i, REQUIRED_1, required, hash, bytesRead, properties, _loop_1, _b, files_1, relative, parsedProperties, property;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                _a = !(0, node_path_1.isAbsolute)(root);
                if (_a) return [3 /*break*/, 2];
                return [4 /*yield*/, (0, promises_1.realpath)(root)];
            case 1:
                _a = (_c.sent()) !== root;
                _c.label = 2;
            case 2:
                if (_a)
                    throw new Error("The installed Allegrex directory must be a canonical non-symlink path.");
                files = [];
                entries = 1;
                visit = function (relative, depth) { return __awaiter(void 0, void 0, void 0, function () {
                    var path, metadata, children, _i, children_1, child;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                if (depth > MAX_DEPTH)
                                    throw new Error("Allegrex extension directory nesting exceeds the inspection limit.");
                                path = (0, node_path_1.join)(root, relative);
                                return [4 /*yield*/, (0, promises_1.lstat)(path)];
                            case 1:
                                metadata = _a.sent();
                                if (!metadata.isDirectory()) return [3 /*break*/, 7];
                                return [4 /*yield*/, readChildren(path, MAX_ENTRIES - entries, resources, signal)];
                            case 2:
                                children = _a.sent();
                                entries += children.length;
                                children.sort();
                                _i = 0, children_1 = children;
                                _a.label = 3;
                            case 3:
                                if (!(_i < children_1.length)) return [3 /*break*/, 6];
                                child = children_1[_i];
                                return [4 /*yield*/, visit(relative === "" ? child : "".concat(relative, "/").concat(child), depth + 1)];
                            case 4:
                                _a.sent();
                                _a.label = 5;
                            case 5:
                                _i++;
                                return [3 /*break*/, 3];
                            case 6: return [3 /*break*/, 8];
                            case 7:
                                if (metadata.isFile()) {
                                    files.push(relative);
                                }
                                else
                                    throw new Error("Allegrex extension entries must be regular files or directories: ".concat(relative));
                                _a.label = 8;
                            case 8: return [2 /*return*/];
                        }
                    });
                }); };
                return [4 /*yield*/, visit("", 0)];
            case 3:
                _c.sent();
                for (_i = 0, REQUIRED_1 = REQUIRED; _i < REQUIRED_1.length; _i++) {
                    required = REQUIRED_1[_i];
                    if (!files.includes(required))
                        throw new Error("Missing installed Allegrex component: ".concat(required));
                }
                if (!files.some(function (path) { return path.startsWith("lib/") && path.endsWith(".jar"); }))
                    throw new Error("The installed Allegrex extension has no loader JAR.");
                hash = (0, node_crypto_1.createHash)("sha256");
                bytesRead = 0;
                properties = Buffer.alloc(0);
                _loop_1 = function (relative) {
                    var path;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                path = (0, node_path_1.join)(root, relative);
                                return [4 /*yield*/, (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(path, resources, signal, function (handle) { return __awaiter(void 0, void 0, void 0, function () {
                                        var before, buffer, offset, chunks, bytesRead_1, chunk, _a, _b, _c, _d, _e;
                                        return __generator(this, function (_f) {
                                            switch (_f.label) {
                                                case 0: return [4 /*yield*/, handle.stat()];
                                                case 1:
                                                    before = _f.sent();
                                                    if (!Number.isSafeInteger(before.size) ||
                                                        before.size > MAX_BYTES - bytesRead)
                                                        throw new Error("Allegrex extension bytes exceed the inspection limit.");
                                                    if (relative === "extension.properties" && before.size > 65536)
                                                        throw new Error("Allegrex extension properties exceed the inspection limit.");
                                                    hash.update(JSON.stringify([relative, before.size]));
                                                    buffer = Buffer.alloc(Math.min(65536, before.size + 1));
                                                    offset = 0;
                                                    chunks = [];
                                                    _f.label = 2;
                                                case 2:
                                                    if (!(offset <= before.size)) return [3 /*break*/, 4];
                                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                                    return [4 /*yield*/, handle.read(buffer, 0, Math.min(buffer.length, before.size - offset + 1), offset)];
                                                case 3:
                                                    bytesRead_1 = (_f.sent()).bytesRead;
                                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                                    if (bytesRead_1 === 0)
                                                        return [3 /*break*/, 4];
                                                    offset += bytesRead_1;
                                                    if (offset > before.size)
                                                        throw new Error("Allegrex component changed during inspection: ".concat(relative));
                                                    chunk = buffer.subarray(0, bytesRead_1);
                                                    hash.update(chunk);
                                                    if (relative === "extension.properties")
                                                        chunks.push(Buffer.from(chunk));
                                                    return [3 /*break*/, 2];
                                                case 4:
                                                    if (offset !== before.size)
                                                        throw new Error("Truncated Allegrex component: ".concat(relative));
                                                    _b = RegularFile_js_1.sameRegularFileState;
                                                    _c = [before];
                                                    return [4 /*yield*/, handle.stat()];
                                                case 5:
                                                    _a = !_b.apply(void 0, _c.concat([_f.sent()]));
                                                    if (_a) return [3 /*break*/, 7];
                                                    _d = RegularFile_js_1.sameRegularFileState;
                                                    _e = [before];
                                                    return [4 /*yield*/, (0, promises_1.lstat)(path)];
                                                case 6:
                                                    _a = !_d.apply(void 0, _e.concat([_f.sent()]));
                                                    _f.label = 7;
                                                case 7:
                                                    if (_a)
                                                        throw new Error("Allegrex component changed during inspection: ".concat(relative));
                                                    bytesRead += before.size;
                                                    if (relative === "extension.properties")
                                                        properties = Buffer.concat(chunks);
                                                    return [2 /*return*/];
                                            }
                                        });
                                    }); })];
                            case 1:
                                _d.sent();
                                return [2 /*return*/];
                        }
                    });
                };
                _b = 0, files_1 = files;
                _c.label = 4;
            case 4:
                if (!(_b < files_1.length)) return [3 /*break*/, 7];
                relative = files_1[_b];
                return [5 /*yield**/, _loop_1(relative)];
            case 5:
                _c.sent();
                _c.label = 6;
            case 6:
                _b++;
                return [3 /*break*/, 4];
            case 7:
                parsedProperties = (0, GhidraJavaProperties_js_1.parseGhidraJavaProperties)(properties.toString("latin1"));
                if (!parsedProperties.ok)
                    throw new Error("Invalid Allegrex extension properties: ".concat(parsedProperties.error));
                property = function (name) {
                    return parsedProperties.value.get(name);
                };
                if (property("name") !== "ghidra-allegrex" ||
                    property("version") !== ghidraVersion)
                    throw new Error("Allegrex extension metadata does not match the selected Ghidra ".concat(ghidraVersion, "; install or rebuild a compatible extension."));
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                return [2 /*return*/, {
                        id: "ghidra-allegrex",
                        root: root,
                        ghidra_version: ghidraVersion,
                        sha256: hash.digest("hex"),
                    }];
        }
    });
}); };
/** Resolve prerequisites before opening or admitting cached PSP analysis. */
var resolveGhidraPspExtension = function (installation, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var root, _a, _b, cause_2;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _c.trys.push([0, 3, , 4]);
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                if (installation.status !== "available" ||
                    installation.platform !== "linux" ||
                    installation.architecture !== "x64")
                    throw new Error("The initial PSP profile requires a supported Linux x64 Ghidra installation.");
                _a = node_path_1.join;
                return [4 /*yield*/, (0, promises_1.realpath)(installation.installDir)];
            case 1:
                root = _a.apply(void 0, [_c.sent(), "Ghidra",
                    "Extensions",
                    "ghidra-allegrex"]);
                _b = result_js_1.ok;
                return [4 /*yield*/, (0, exports.inspectGhidraPspExtension)(root, installation.providerVersion, resources, signal)];
            case 2: return [2 /*return*/, _b.apply(void 0, [_c.sent()])];
            case 3:
                cause_2 = _c.sent();
                return [2 /*return*/, (0, result_js_1.err)(ghidraPspInspectionError(cause_2))];
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.resolveGhidraPspExtension = resolveGhidraPspExtension;
/** Preserve the producer's primary failure and its live cleanup dependencies. */
var ghidraPspInspectionError = function (cause) {
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    var cleanup = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause.cleanup : undefined;
    var primary = (0, ArtifactFileOperation_js_1.artifactFilePrimaryFailure)(cause);
    var reason = "PSP_EXTENSION_UNAVAILABLE: ".concat(primary instanceof Error ? primary.message : String(primary), " Use a compatible caller-installed ghidra-allegrex under GHIDRA_INSTALL_DIR/Ghidra/Extensions; REA does not install it.");
    var error = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "cancelled"
        ? new analysisErrorCore_js_1.AnalysisCancelledError("resolve_analysis_profile", {
            cause: (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause),
            cleanup: cleanup,
        })
        : new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("ghidra", "resolve_analysis_profile", reason, {
            cause: cause,
            userMessage: reason,
            cleanup: cleanup,
        });
    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, error);
    return error;
};
/** Close before descending, retaining the exact directory owner on uncertainty. */
var readChildren = function (path, remainingEntries, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var owner, _a, outcome, names, child, cause_3, lease, attempt, primary, error;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                _a = OwnedDirectoryHandle_js_1.OwnedDirectoryHandle.bind;
                return [4 /*yield*/, (0, promises_1.opendir)(path)];
            case 1:
                owner = new (_a.apply(OwnedDirectoryHandle_js_1.OwnedDirectoryHandle, [void 0, _b.sent()]))();
                _b.label = 2;
            case 2:
                _b.trys.push([2, 7, , 8]);
                names = [];
                _b.label = 3;
            case 3:
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                return [4 /*yield*/, owner.handle.read()];
            case 4:
                child = _b.sent();
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                if (child === null)
                    return [3 /*break*/, 6];
                if (names.length >= remainingEntries)
                    throw new Error("Allegrex extension inventory exceeds the inspection limit.");
                names.push(child.name);
                _b.label = 5;
            case 5: return [3 /*break*/, 3];
            case 6:
                outcome = { kind: "completed", names: names };
                return [3 /*break*/, 8];
            case 7:
                cause_3 = _b.sent();
                outcome = { kind: "failed", cause: cause_3 };
                return [3 /*break*/, 8];
            case 8:
                lease = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return owner.close(); }, [path]);
                return [4 /*yield*/, resources.release({
                        kind: "lease",
                        resource: path,
                        lease: lease,
                    })];
            case 9:
                attempt = _b.sent();
                if (attempt.kind === "failed") {
                    primary = outcome.kind === "failed"
                        ? outcome.cause
                        : (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            ? new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "PSP inspection cancelled during directory close", { cause: signal.reason })
                            : attempt.cause;
                    error = ghidraPspInspectionError(ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(primary, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(attempt.cause, path)));
                    lease.bindCleanupError(error);
                    throw error;
                }
                if (outcome.kind === "failed")
                    throw outcome.cause;
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                return [2 /*return*/, outcome.names];
        }
    });
}); };
