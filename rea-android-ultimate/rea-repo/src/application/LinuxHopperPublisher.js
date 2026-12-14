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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _LinuxHopperPublisher_instances, _LinuxHopperPublisher_resources, _LinuxHopperPublisher_feed, _LinuxHopperPublisher_verifyArchive, _LinuxHopperPublisher_retainVerifiedArchive, _LinuxHopperPublisher_publishCacheStage, _LinuxHopperPublisher_acquireCacheLease, _LinuxHopperPublisher_failedCachePublication, _LinuxHopperPublisher_inspectLauncher, _LinuxHopperPublisher_runOperation, _LinuxHopperPublisher_hashFileWithResources, _LinuxHopperPublisher_cachedPackage, _LinuxHopperPublisher_assertCacheFile, _LinuxHopperPublisher_packageLauncherHash, _LinuxHopperPublisher_read, _LinuxHopperPublisher_withTemporary, _LinuxHopperPublisher_withOwnedResource;
Object.defineProperty(exports, "__esModule", { value: true });
exports.retryLinuxHopperPublisherCleanup = exports.LinuxHopperPublisher = exports.linuxHopperReleaseCacheDirectory = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var homeDirectory_js_1 = require("../config/homeDirectory.js");
var result_js_1 = require("../domain/result.js");
var StableFileHash_js_1 = require("../filesystem/StableFileHash.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var BoundedFileBytes_js_1 = require("../process/BoundedFileBytes.js");
var DetachedPgpSignature_js_1 = require("../process/DetachedPgpSignature.js");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var ProviderDeadline_js_1 = require("../process/ProviderDeadline.js");
var HopperLease_js_1 = require("../process/HopperLease.js");
var HopperDownload_js_1 = require("./HopperDownload.js");
var HopperReleaseFeed_js_1 = require("./HopperReleaseFeed.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
/** Metadata/key inspection budget, independent of the compressed package budget. */
var RELEASE_METADATA_BYTES = 1024 * 1024;
/** Small feed/key requests must not consume the full package-download deadline. */
var RELEASE_METADATA_TIMEOUT_MS = 10000;
var cacheRecordSchema = zod_1.z.object({
    format: zod_1.z.literal("rea-signed-hopper-release-v1"),
    family: zod_1.z.enum(["deb", "rpm", "arch"]),
    release: zod_1.z.unknown(),
});
/** Retain failed ephemeral cleanup independently of the caller's lifetime. */
var pendingCleanup = new Set();
/** Immutable cryptographic facts, bounded to eight packages for this process lifetime. */
var packageProofs = new Map();
var liveLauncherProofs = new Map();
var retainProof = function (cache, key, proof) {
    cache.delete(key);
    cache.set(key, proof);
    var oldest = cache.keys().next().value;
    if (cache.size > 8 && oldest !== undefined)
        cache.delete(oldest);
};
/** One owner for the selected cache location, shared with the approval plan. */
var linuxHopperReleaseCacheDirectory = function (environment) {
    try {
        var supplied = environment.XDG_CACHE_HOME || undefined;
        if (supplied !== undefined && !(0, node_path_1.isAbsolute)(supplied))
            return (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError("verification_unavailable", "XDG_CACHE_HOME must be an absolute filesystem path."));
        return (0, result_js_1.ok)((0, node_path_1.join)(supplied !== null && supplied !== void 0 ? supplied : (0, node_path_1.join)((0, homeDirectory_js_1.homeDirectoryFromEnvironment)(environment, "linux"), ".cache"), "rea", "hopper-releases"));
    }
    catch (cause) {
        return (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError("verification_unavailable", "The Hopper release cache location could not be resolved.", { cause: cause }));
    }
};
exports.linuxHopperReleaseCacheDirectory = linuxHopperReleaseCacheDirectory;
/** Authenticated package facts shared by setup, doctor, and the launch boundary. */
var LinuxHopperPublisher = /** @class */ (function () {
    function LinuxHopperPublisher(environment, packageFamily) {
        _LinuxHopperPublisher_instances.add(this);
        this.environment = environment;
        this.packageFamily = packageFamily;
        _LinuxHopperPublisher_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _LinuxHopperPublisher_feed.set(this, void 0);
    }
    Object.defineProperty(LinuxHopperPublisher.prototype, "cacheRoot", {
        get: function () {
            var location = (0, exports.linuxHopperReleaseCacheDirectory)(this.environment);
            if (!location.ok)
                throw location.error;
            return location.value;
        },
        enumerable: false,
        configurable: true
    });
    LinuxHopperPublisher.prototype.currentRelease = function (family, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var response, cause_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        if (!(__classPrivateFieldGet(this, _LinuxHopperPublisher_feed, "f") === undefined)) return [3 /*break*/, 2];
                        return [4 /*yield*/, (0, HopperDownload_js_1.downloadHopperPackage)(HopperReleaseFeed_js_1.HOPPER_RELEASES_URL, __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), { maxBytes: RELEASE_METADATA_BYTES, timeoutMs: RELEASE_METADATA_TIMEOUT_MS }))];
                    case 1:
                        response = _a.sent();
                        if (!response.ok)
                            throw new HopperReleaseFeed_js_1.HopperReleaseError("release_metadata", "The official Hopper release feed is unavailable.");
                        __classPrivateFieldSet(this, _LinuxHopperPublisher_feed, (0, HopperReleaseFeed_js_1.parseLinuxHopperReleases)(JSON.parse(decodeUtf8(response.bytes))), "f");
                        _a.label = 2;
                    case 2:
                        if (!__classPrivateFieldGet(this, _LinuxHopperPublisher_feed, "f").ok)
                            return [2 /*return*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_feed, "f")];
                        return [2 /*return*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_feed, "f").value[family]];
                    case 3:
                        cause_1 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(releaseFailure(cause_1, signal, "release_metadata"))];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    LinuxHopperPublisher.prototype.verifyArchive = function (family, release, archive, signal, suppliedPublicKey) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_runOperation).call(this, signal, function (resources) {
                        return __classPrivateFieldGet(_this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_verifyArchive).call(_this, family, release, archive, signal, suppliedPublicKey, resources);
                    })];
            });
        });
    };
    /** Durable evidence contains the signed bytes; an editable digest receipt cannot authorize a build. */
    LinuxHopperPublisher.prototype.retainVerifiedArchive = function (verified, archive, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_runOperation).call(this, signal, function (resources) {
                        return __classPrivateFieldGet(_this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_retainVerifiedArchive).call(_this, verified, archive, signal, resources);
                    })];
            });
        });
    };
    LinuxHopperPublisher.prototype.inspectLauncher = function (path, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_runOperation).call(this, signal, function (resources) {
                        return __classPrivateFieldGet(_this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_inspectLauncher).call(_this, path, signal, resources);
                    })];
            });
        });
    };
    LinuxHopperPublisher.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f").close()];
                    case 1:
                        _a.sent();
                        pendingCleanup.delete(__classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f"));
                        return [3 /*break*/, 3];
                    case 2:
                        cause_2 = _a.sent();
                        pendingCleanup.add(__classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f"));
                        throw cause_2;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    /** Hash an installed launcher under this publisher's cleanup lifetime. */
    LinuxHopperPublisher.prototype.hashLauncher = function (path) {
        return __awaiter(this, void 0, void 0, function () {
            var result;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_runOperation).call(this, undefined, function (resources) { return __awaiter(_this, void 0, void 0, function () {
                            var _a;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        _a = result_js_1.ok;
                                        return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_hashFileWithResources).call(this, path, undefined, resources)];
                                    case 1: return [2 /*return*/, _a.apply(void 0, [(_b.sent()).sha256])];
                                }
                            });
                        }); })];
                    case 1:
                        result = _a.sent();
                        if (!result.ok)
                            throw result.error;
                        return [2 /*return*/, result.value];
                }
            });
        });
    };
    return LinuxHopperPublisher;
}());
exports.LinuxHopperPublisher = LinuxHopperPublisher;
_LinuxHopperPublisher_resources = new WeakMap(), _LinuxHopperPublisher_feed = new WeakMap(), _LinuxHopperPublisher_instances = new WeakSet(), _LinuxHopperPublisher_verifyArchive = function _LinuxHopperPublisher_verifyArchive(family, release, archive, signal, suppliedPublicKey, resources) {
    return __awaiter(this, void 0, void 0, function () {
        var bytes_1, publicKey, response, packageSha256, proofKey, existingProof, verified, mainExeHash, cause_3;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 6, , 7]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_read).call(this, archive, HopperDownload_js_1.HOPPER_DOWNLOAD_BYTES, signal, resources)];
                case 1:
                    bytes_1 = _a.sent();
                    if (bytes_1.length !== Number(release.file_length) ||
                        (0, node_crypto_1.createHash)("sha1").update(bytes_1).digest("hex") !== release.file_hash)
                        return [2 /*return*/, (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "The Hopper package does not match the selected release bytes."))];
                    publicKey = suppliedPublicKey;
                    if (!(publicKey === undefined)) return [3 /*break*/, 3];
                    return [4 /*yield*/, (0, HopperDownload_js_1.downloadHopperPackage)(HopperReleaseFeed_js_1.HOPPER_PUBLIC_KEY_URL, __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), { maxBytes: RELEASE_METADATA_BYTES, timeoutMs: RELEASE_METADATA_TIMEOUT_MS }))];
                case 2:
                    response = _a.sent();
                    if (!response.ok)
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("verification_unavailable", "The official Hopper public key is unavailable.");
                    publicKey = decodeUtf8(response.bytes);
                    _a.label = 3;
                case 3:
                    packageSha256 = (0, node_crypto_1.createHash)("sha256").update(bytes_1).digest("hex");
                    proofKey = (0, node_crypto_1.createHash)("sha256")
                        .update(JSON.stringify([
                        family,
                        packageSha256,
                        publicKey,
                        release.signature,
                        release.main_exe_hash,
                    ]))
                        .digest("hex");
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    existingProof = packageProofs.get(proofKey);
                    if (existingProof !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(__assign({ release: release, family: family, packageSha256: packageSha256, publicKey: publicKey }, existingProof))];
                    return [4 /*yield*/, (0, DetachedPgpSignature_js_1.verifyDetachedPgpSignature)(bytes_1, Buffer.from(release.signature, "base64"), publicKey, HopperReleaseFeed_js_1.HOPPER_LINUX_PRIMARY_FINGERPRINT, signal)];
                case 4:
                    verified = _a.sent();
                    if (!verified.ok)
                        return [2 /*return*/, (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError(verified.error.reason === "cancelled"
                                ? "cancelled"
                                : "publisher_verification_failed", verified.error.message, { cause: verified.error }))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_withTemporary).call(this, function (root, temporaryResources) { return __awaiter(_this, void 0, void 0, function () {
                            var snapshot;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        snapshot = (0, node_path_1.join)(root, "package");
                                        return [4 /*yield*/, (0, promises_1.writeFile)(snapshot, bytes_1, { flag: "wx", mode: 384 })];
                                    case 1:
                                        _a.sent();
                                        return [2 /*return*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_packageLauncherHash).call(this, family, snapshot, root, signal, temporaryResources)];
                                }
                            });
                        }); })];
                case 5:
                    mainExeHash = _a.sent();
                    if (mainExeHash !== release.main_exe_hash)
                        return [2 /*return*/, (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "The signed ".concat(family, " package launcher SHA-256 ").concat(mainExeHash, " differs from the release main_exe_hash ").concat(release.main_exe_hash, ".")))];
                    retainProof(packageProofs, proofKey, verified.value);
                    return [2 /*return*/, (0, result_js_1.ok)(__assign({ release: release, family: family, packageSha256: packageSha256, publicKey: publicKey }, verified.value))];
                case 6:
                    cause_3 = _a.sent();
                    return [2 /*return*/, (0, result_js_1.err)(releaseFailure(cause_3, signal, "verification_unavailable"))];
                case 7: return [2 /*return*/];
            }
        });
    });
}, _LinuxHopperPublisher_retainVerifiedArchive = function _LinuxHopperPublisher_retainVerifiedArchive(verified, archive, signal, resources) {
    return __awaiter(this, void 0, void 0, function () {
        var parent_1, target_1, lease, cause_4;
        var _this = this;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _c.trys.push([0, 5, , 6]);
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [4 /*yield*/, (0, promises_1.mkdir)(this.cacheRoot, { recursive: true, mode: 448 })];
                case 1:
                    _c.sent();
                    return [4 /*yield*/, (0, promises_1.lstat)(this.cacheRoot)];
                case 2:
                    parent_1 = _c.sent();
                    if (!parent_1.isDirectory() ||
                        parent_1.isSymbolicLink() ||
                        parent_1.uid !== ((_a = process.getuid) === null || _a === void 0 ? void 0 : _a.call(process)))
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("verification_unavailable", "The Hopper release cache is not a caller-owned directory.");
                    target_1 = (0, node_path_1.join)(this.cacheRoot, verified.release.main_exe_hash);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_acquireCacheLease).call(this, verified.release.main_exe_hash, signal)];
                case 3:
                    lease = _c.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_withOwnedResource).call(this, {
                            kind: "lease",
                            resource: (_b = lease.socketPath) !== null && _b !== void 0 ? _b : "hopper-release-cache-lease",
                            lease: lease,
                        }, function () { return __awaiter(_this, void 0, void 0, function () {
                            var _this = this;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                        return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_withTemporary).call(this, function (stage, temporaryResources) { return __awaiter(_this, void 0, void 0, function () {
                                                return __generator(this, function (_a) {
                                                    switch (_a.label) {
                                                        case 0: return [4 /*yield*/, (0, promises_1.copyFile)(archive, (0, node_path_1.join)(stage, "archive"))];
                                                        case 1:
                                                            _a.sent();
                                                            return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_hashFileWithResources).call(this, (0, node_path_1.join)(stage, "archive"), signal, temporaryResources)];
                                                        case 2:
                                                            if ((_a.sent()).sha256 !== verified.packageSha256)
                                                                throw new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "The verified package changed before cache retention.");
                                                            return [4 /*yield*/, (0, promises_1.writeFile)((0, node_path_1.join)(stage, "public-key.asc"), verified.publicKey, {
                                                                    flag: "wx",
                                                                    mode: 384,
                                                                })];
                                                        case 3:
                                                            _a.sent();
                                                            return [4 /*yield*/, (0, promises_1.writeFile)((0, node_path_1.join)(stage, "release.json"), JSON.stringify({
                                                                    format: "rea-signed-hopper-release-v1",
                                                                    family: verified.family,
                                                                    release: verified.release,
                                                                }) + "\n", { flag: "wx", mode: 384 })];
                                                        case 4:
                                                            _a.sent();
                                                            return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_publishCacheStage).call(this, stage, target_1, verified.release.main_exe_hash, signal, resources)];
                                                        case 5:
                                                            _a.sent();
                                                            return [2 /*return*/];
                                                    }
                                                });
                                            }); }, this.cacheRoot)];
                                    case 1:
                                        _a.sent();
                                        return [2 /*return*/];
                                }
                            });
                        }); })];
                case 4:
                    _c.sent();
                    return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                case 5:
                    cause_4 = _c.sent();
                    return [2 /*return*/, (0, result_js_1.err)(releaseFailure(cause_4, signal, "verification_unavailable"))];
                case 6: return [2 /*return*/];
            }
        });
    });
}, _LinuxHopperPublisher_publishCacheStage = function _LinuxHopperPublisher_publishCacheStage(stage, target, digest, signal, resources) {
    return __awaiter(this, void 0, void 0, function () {
        var existing, previous, backup, moved, cause_5, replacement;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_cachedPackage).call(this, digest, signal, resources)];
                case 1:
                    existing = _b.sent();
                    if (existing.ok)
                        return [2 /*return*/];
                    if (!(existing.error.reason === "cache_missing")) return [3 /*break*/, 3];
                    return [4 /*yield*/, (0, promises_1.rename)(stage, target)];
                case 2:
                    _b.sent();
                    return [2 /*return*/];
                case 3:
                    if (![
                        "integrity",
                        "release_metadata",
                        "publisher_verification_failed",
                    ].includes(existing.error.reason))
                        throw existing.error;
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [4 /*yield*/, (0, promises_1.lstat)(target)];
                case 4:
                    previous = _b.sent();
                    if (!previous.isDirectory() ||
                        previous.isSymbolicLink() ||
                        previous.uid !== ((_a = process.getuid) === null || _a === void 0 ? void 0 : _a.call(process)))
                        throw existing.error;
                    backup = "".concat(target, ".backup-").concat((0, node_crypto_1.randomUUID)());
                    return [4 /*yield*/, (0, promises_1.rename)(target, backup)];
                case 5:
                    _b.sent();
                    _b.label = 6;
                case 6:
                    _b.trys.push([6, 9, , 12]);
                    return [4 /*yield*/, (0, promises_1.lstat)(backup)];
                case 7:
                    moved = _b.sent();
                    if (moved.dev !== previous.dev || moved.ino !== previous.ino)
                        throw new Error("The Hopper cache entry changed during repair.");
                    return [4 /*yield*/, (0, promises_1.rename)(stage, target)];
                case 8:
                    _b.sent();
                    return [3 /*break*/, 12];
                case 9:
                    cause_5 = _b.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_cachedPackage).call(this, digest, signal, resources)];
                case 10:
                    replacement = _b.sent();
                    if (replacement.ok)
                        return [2 /*return*/];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_failedCachePublication).call(this, target, backup, [cause_5, replacement.error], replacement.error.reason === "cleanup_failed")];
                case 11:
                    _b.sent();
                    return [3 /*break*/, 12];
                case 12: return [2 /*return*/];
            }
        });
    });
}, _LinuxHopperPublisher_acquireCacheLease = function _LinuxHopperPublisher_acquireCacheLease(digest, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var deadline, runId, delay, acquired, remaining;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    deadline = performance.now() + 120000;
                    runId = (0, node_crypto_1.randomUUID)();
                    delay = 25;
                    _a.label = 1;
                case 1:
                    if (!true) return [3 /*break*/, 4];
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [4 /*yield*/, (0, HopperLease_js_1.acquireHopperReleaseCacheLease)({
                            cacheDirectory: this.cacheRoot,
                            launcherSha256: digest,
                            runId: runId,
                        })];
                case 2:
                    acquired = _a.sent();
                    if (acquired.acquired)
                        return [2 /*return*/, acquired.lease];
                    remaining = deadline - performance.now();
                    if (remaining <= 0)
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("verification_unavailable", "Another approved Hopper setup still owns this release cache. Retry after it finishes.");
                    return [4 /*yield*/, (0, ProviderDeadline_js_1.waitForAbortableDelay)(Math.min(delay, remaining), signal)];
                case 3:
                    _a.sent();
                    delay = Math.min(delay * 2, 200);
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _LinuxHopperPublisher_failedCachePublication = function _LinuxHopperPublisher_failedCachePublication(target_2, backup_1, causes_1) {
    return __awaiter(this, arguments, void 0, function (target, backup, causes, cleanupFailed) {
        var preserved, cause_6;
        if (cleanupFailed === void 0) { cleanupFailed = false; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    preserved = backup;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    // Under the publication lease, restore the previous directory on failure.
                    // POSIX rename cannot replace another nonempty evidence directory.
                    return [4 /*yield*/, (0, promises_1.rename)(backup, target)];
                case 2:
                    // Under the publication lease, restore the previous directory on failure.
                    // POSIX rename cannot replace another nonempty evidence directory.
                    _a.sent();
                    preserved = target;
                    return [3 /*break*/, 4];
                case 3:
                    cause_6 = _a.sent();
                    causes.push(cause_6);
                    return [3 /*break*/, 4];
                case 4: throw new HopperReleaseFeed_js_1.HopperReleaseError(cleanupFailed ? "cleanup_failed" : "verification_unavailable", "The Hopper cache repair did not finish; previous evidence is preserved at ".concat(preserved, ". Retry approved setup."), {
                    cause: new AggregateError(causes, "Hopper cache publication and recovery outcomes"),
                });
            }
        });
    });
}, _LinuxHopperPublisher_inspectLauncher = function _LinuxHopperPublisher_inspectLauncher(path, signal, resources) {
    return __awaiter(this, void 0, void 0, function () {
        var observed, cached, processProof, family_1, selected_1, verified, identity, cause_7;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 9, , 10]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_hashFileWithResources).call(this, path, signal, resources)];
                case 1:
                    observed = _a.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_cachedPackage).call(this, observed.sha256, signal, resources)];
                case 2:
                    cached = _a.sent();
                    if (!cached.ok) return [3 /*break*/, 4];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_hashFileWithResources).call(this, path, signal, resources)];
                case 3:
                    if ((_a.sent())
                        .sha256 !== observed.sha256)
                        return [2 /*return*/, (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "The Hopper launcher changed during publisher verification."))];
                    return [2 /*return*/, (0, result_js_1.ok)(launcherIdentity(cached.value, "signed_package_cache"))];
                case 4:
                    if (cached.error.reason !== "cache_missing")
                        return [2 /*return*/, cached];
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    processProof = liveLauncherProofs.get(observed.sha256);
                    if (processProof !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, processProof), { source: "verified_process_cache" }))];
                    return [4 /*yield*/, this.packageFamily()];
                case 5:
                    family_1 = _a.sent();
                    if (family_1 === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError("verification_unavailable", "No native Linux package family is available for Hopper publisher verification."))];
                    return [4 /*yield*/, this.currentRelease(family_1, signal)];
                case 6:
                    selected_1 = _a.sent();
                    if (!selected_1.ok)
                        return [2 /*return*/, selected_1];
                    if (selected_1.value.main_exe_hash !== observed.sha256)
                        return [2 /*return*/, (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError("unsupported_hopper_build", "The selected Hopper launcher does not match an authenticated cached release or the official current Linux demo."))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_withTemporary).call(this, function (root, temporaryResources) { return __awaiter(_this, void 0, void 0, function () {
                            var response, archive, verified;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, (0, HopperDownload_js_1.downloadHopperPackage)(selected_1.value.filename, signal === undefined ? {} : { signal: signal })];
                                    case 1:
                                        response = _a.sent();
                                        if (!response.ok)
                                            throw new HopperReleaseFeed_js_1.HopperReleaseError("download", "The official Hopper package is unavailable for publisher verification.");
                                        archive = (0, node_path_1.join)(root, "archive");
                                        return [4 /*yield*/, (0, promises_1.writeFile)(archive, response.bytes, { flag: "wx", mode: 384 })];
                                    case 2:
                                        _a.sent();
                                        return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_verifyArchive).call(this, family_1, selected_1.value, archive, signal, undefined, temporaryResources)];
                                    case 3:
                                        verified = _a.sent();
                                        if (!verified.ok)
                                            throw verified.error;
                                        return [2 /*return*/, verified.value];
                                }
                            });
                        }); })];
                case 7:
                    verified = _a.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_hashFileWithResources).call(this, path, signal, resources)];
                case 8:
                    if ((_a.sent()).sha256 !==
                        observed.sha256)
                        return [2 /*return*/, (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "The Hopper launcher changed during publisher verification."))];
                    identity = launcherIdentity(verified, "signed_vendor_release");
                    retainProof(liveLauncherProofs, observed.sha256, identity);
                    return [2 /*return*/, (0, result_js_1.ok)(identity)];
                case 9:
                    cause_7 = _a.sent();
                    return [2 /*return*/, (0, result_js_1.err)(releaseFailure(cause_7, signal, "verification_unavailable"))];
                case 10: return [2 /*return*/];
            }
        });
    });
}, _LinuxHopperPublisher_runOperation = function _LinuxHopperPublisher_runOperation(signal, operation) {
    return __awaiter(this, void 0, void 0, function () {
        var cause_8;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f").run(function () { return __awaiter(_this, void 0, void 0, function () {
                            var resources, result, cause_9, cleanup, owner;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        resources = new ArtifactResourceScope_js_1.ArtifactResourceScope();
                                        _a.label = 1;
                                    case 1:
                                        _a.trys.push([1, 3, , 4]);
                                        return [4 /*yield*/, operation(resources)];
                                    case 2:
                                        result = _a.sent();
                                        return [3 /*break*/, 4];
                                    case 3:
                                        cause_9 = _a.sent();
                                        result = (0, result_js_1.err)(releaseFailure(cause_9, signal, "verification_unavailable"));
                                        return [3 /*break*/, 4];
                                    case 4: return [4 /*yield*/, resources.close().then(function () { return ({ ok: true }); }, function (cause) { return ({ ok: false, cause: cause }); })];
                                    case 5:
                                        cleanup = _a.sent();
                                        if (!cleanup.ok) {
                                            owner = {
                                                kind: "lease",
                                                resource: "hopper-publisher-operation-resources",
                                                lease: { release: function () { return resources.close(); } },
                                            };
                                            __classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f").retain(owner);
                                            pendingCleanup.add(__classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f"));
                                            throw new HopperReleaseFeed_js_1.HopperReleaseError("cleanup_failed", "Hopper publisher retained operation resource cleanup.", {
                                                cause: new AggregateError(result.ok ? [cleanup.cause] : [result.error, cleanup.cause], "Publisher operation and resource cleanup outcomes"),
                                            });
                                        }
                                        return [2 /*return*/, result];
                                }
                            });
                        }); })];
                case 1: return [2 /*return*/, _a.sent()];
                case 2:
                    cause_8 = _a.sent();
                    return [2 /*return*/, (0, result_js_1.err)(releaseFailure(cause_8, signal, "verification_unavailable"))];
                case 3: return [2 /*return*/];
            }
        });
    });
}, _LinuxHopperPublisher_hashFileWithResources = function _LinuxHopperPublisher_hashFileWithResources(path, signal, resources) {
    return __awaiter(this, void 0, void 0, function () {
        var retainedOwner, cause_10, hashFailure, owner, released, cancellation;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 4]);
                    return [4 /*yield*/, (0, StableFileHash_js_1.hashStableFile)(path, __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), { retainFailedClose: function (handle) {
                                retainedOwner = {
                                    kind: "file-handle",
                                    resource: path,
                                    handle: handle,
                                };
                                resources.retain(retainedOwner);
                                if (resources === __classPrivateFieldGet(_this, _LinuxHopperPublisher_resources, "f"))
                                    pendingCleanup.add(resources);
                            } }))];
                case 1: return [2 /*return*/, _a.sent()];
                case 2:
                    cause_10 = _a.sent();
                    if (!(cause_10 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure))
                        throw cause_10;
                    hashFailure = cause_10;
                    owner = retainedOwner !== null && retainedOwner !== void 0 ? retainedOwner : {
                        kind: "file-handle",
                        resource: path,
                        handle: hashFailure.owner,
                    };
                    return [4 /*yield*/, resources.release(owner)];
                case 3:
                    released = _a.sent();
                    if (released.kind === "failed") {
                        if (resources === __classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f"))
                            pendingCleanup.add(resources);
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("cleanup_failed", "Hopper publisher retained file descriptor cleanup for ".concat(path, "."), {
                            cause: new AggregateError([cause_10, released.cause], "Stable file hash and descriptor cleanup failed", { cause: cause_10 }),
                        });
                    }
                    if (hashFailure.outcome.kind === "failed") {
                        if ((0, OwnedRegularFile_js_1.regularFileCancellation)(hashFailure) !== undefined)
                            throw hashFailure.outcome.cause;
                        throw new StableFileHash_js_1.StableFileHashFailure(path, hashFailure.outcome.cause);
                    }
                    cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(hashFailure);
                    if (cancellation !== undefined)
                        throw new OwnedRegularFile_js_1.RegularFileCancelled(path, hashFailure.owner, {
                            outcome: hashFailure.outcome,
                            reason: cancellation.reason,
                        });
                    return [2 /*return*/, hashFailure.outcome.value];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _LinuxHopperPublisher_cachedPackage = function _LinuxHopperPublisher_cachedPackage(digest, signal, resources) {
    return __awaiter(this, void 0, void 0, function () {
        var root, directory, cause_11, _i, _a, name_1, metadata, value, parsed, release, keyBytes, key, cause_12;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 11, , 12]);
                    root = (0, node_path_1.join)(this.cacheRoot, digest);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, promises_1.lstat)(root)];
                case 2:
                    directory = _b.sent();
                    if (!directory.isDirectory() || directory.isSymbolicLink())
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "The retained Hopper cache entry is not a regular directory.");
                    return [3 /*break*/, 4];
                case 3:
                    cause_11 = _b.sent();
                    if (cause_11 instanceof Error && Reflect.get(cause_11, "code") === "ENOENT") {
                        return [2 /*return*/, (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError("cache_missing", "No retained signed Hopper package identifies this launcher.", { cause: cause_11 }))];
                    }
                    throw cause_11;
                case 4:
                    _i = 0, _a = ["release.json", "public-key.asc", "archive"];
                    _b.label = 5;
                case 5:
                    if (!(_i < _a.length)) return [3 /*break*/, 8];
                    name_1 = _a[_i];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_assertCacheFile).call(this, (0, node_path_1.join)(root, name_1))];
                case 6:
                    _b.sent();
                    _b.label = 7;
                case 7:
                    _i++;
                    return [3 /*break*/, 5];
                case 8: return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_read).call(this, (0, node_path_1.join)(root, "release.json"), RELEASE_METADATA_BYTES, signal, resources)];
                case 9:
                    metadata = _b.sent();
                    value = void 0;
                    try {
                        value = JSON.parse(decodeUtf8(metadata));
                    }
                    catch (cause) {
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("release_metadata", "The retained Hopper package metadata is malformed.", { cause: cause });
                    }
                    parsed = cacheRecordSchema.safeParse(value);
                    if (!parsed.success)
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("release_metadata", "The retained Hopper package metadata is malformed.");
                    release = (0, HopperReleaseFeed_js_1.parseLinuxHopperRelease)(parsed.data.release, parsed.data.family);
                    if (!release.ok)
                        return [2 /*return*/, release];
                    if (release.value.main_exe_hash !== digest)
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "The retained Hopper metadata does not identify this launcher.");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_read).call(this, (0, node_path_1.join)(root, "public-key.asc"), RELEASE_METADATA_BYTES, signal, resources)];
                case 10:
                    keyBytes = _b.sent();
                    key = void 0;
                    try {
                        key = decodeUtf8(keyBytes);
                    }
                    catch (cause) {
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("publisher_verification_failed", "The retained Hopper public key is malformed.", { cause: cause });
                    }
                    return [2 /*return*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_verifyArchive).call(this, parsed.data.family, release.value, (0, node_path_1.join)(root, "archive"), signal, key, resources)];
                case 11:
                    cause_12 = _b.sent();
                    return [2 /*return*/, (0, result_js_1.err)(releaseFailure(cause_12, signal, "verification_unavailable"))];
                case 12: return [2 /*return*/];
            }
        });
    });
}, _LinuxHopperPublisher_assertCacheFile = function _LinuxHopperPublisher_assertCacheFile(path) {
    return __awaiter(this, void 0, void 0, function () {
        var stats, cause_13;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, (0, promises_1.lstat)(path)];
                case 1:
                    stats = _a.sent();
                    if (!stats.isFile() || stats.isSymbolicLink())
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "Required Hopper evidence is not a regular file: ".concat(path, "."));
                    return [3 /*break*/, 3];
                case 2:
                    cause_13 = _a.sent();
                    if (cause_13 instanceof Error && Reflect.get(cause_13, "code") === "ENOENT")
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "Required Hopper evidence is missing: ".concat(path, "."), { cause: cause_13 });
                    throw cause_13;
                case 3: return [2 /*return*/];
            }
        });
    });
}, _LinuxHopperPublisher_packageLauncherHash = function _LinuxHopperPublisher_packageLauncherHash(family, archive, root, signal, resources) {
    return __awaiter(this, void 0, void 0, function () {
        var commandOptions, output, rows, matches, digest, extracted;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    commandOptions = {
                        env: this.environment,
                        signal: signal,
                        timeout: 120000,
                        stopSignal: "SIGKILL",
                        maxBuffer: RELEASE_METADATA_BYTES,
                    };
                    if (!(family === "rpm")) return [3 /*break*/, 2];
                    return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)("rpm", [
                            "-qp",
                            "--nosignature",
                            "--nodigest",
                            "--qf",
                            "%{FILEDIGESTALGO}\n[%{FILENAMES}\t%{FILEDIGESTS}\n]",
                            archive,
                        ], commandOptions)];
                case 1:
                    output = _b.sent();
                    rows = output.stdout.split("\n");
                    if (rows.shift() !== "8")
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "The signed RPM header does not use SHA-256 file digests.");
                    matches = rows.filter(function (row) {
                        return row.startsWith("/opt/hopper/bin/Hopper\t");
                    });
                    digest = (_a = matches[0]) === null || _a === void 0 ? void 0 : _a.split("\t")[1];
                    if (matches.length !== 1 ||
                        digest === undefined ||
                        !/^[a-f0-9]{64}$/u.test(digest))
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "The signed RPM header has no unique Hopper launcher digest.");
                    return [2 /*return*/, digest];
                case 2:
                    extracted = (0, node_path_1.join)(root, "extracted");
                    return [4 /*yield*/, (0, promises_1.mkdir)(extracted, { mode: 448 })];
                case 3:
                    _b.sent();
                    if (!(family === "deb")) return [3 /*break*/, 5];
                    return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)("dpkg-deb", ["--extract", archive, extracted], commandOptions)];
                case 4:
                    _b.sent();
                    return [3 /*break*/, 7];
                case 5: return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)("tar", ["-xf", archive, "-C", extracted, "--", "opt/hopper/bin/Hopper"], commandOptions)];
                case 6:
                    _b.sent();
                    _b.label = 7;
                case 7: return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_instances, "m", _LinuxHopperPublisher_hashFileWithResources).call(this, (0, node_path_1.join)(extracted, "opt", "hopper", "bin", "Hopper"), signal, resources)];
                case 8: return [2 /*return*/, (_b.sent()).sha256];
            }
        });
    });
}, _LinuxHopperPublisher_read = function _LinuxHopperPublisher_read(path, limit, signal, resources) {
    var _this = this;
    return (0, RegularFileRead_js_1.withRegularFile)(path, function (handle, stats) { return __awaiter(_this, void 0, void 0, function () {
        var bytes;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (stats.size > limit)
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "Retained Hopper evidence exceeds its resource byte budget.");
                    return [4 /*yield*/, (0, BoundedFileBytes_js_1.readBoundedFileBytes)(handle, stats.size, signal)];
                case 1:
                    bytes = _a.sent();
                    if (bytes === undefined)
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("integrity", "Retained Hopper evidence changed during inspection.");
                    return [2 /*return*/, bytes];
            }
        });
    }); }, { signal: signal, symlinks: "reject", resources: resources }).catch(function (cause) {
        if (resources === __classPrivateFieldGet(_this, _LinuxHopperPublisher_resources, "f") &&
            cause instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
            pendingCleanup.add(resources);
        throw cause;
    });
}, _LinuxHopperPublisher_withTemporary = function _LinuxHopperPublisher_withTemporary(operation, parent) {
    return __awaiter(this, void 0, void 0, function () {
        var root, temporaryResources, dependency, outcome, cause_14, released, cleanupCause_1;
        var _a;
        var _this = this;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create(__assign({ prefix: "rea-hopper-publisher-" }, (parent === undefined ? {} : { parent: parent })))];
                case 1:
                    root = _b.sent();
                    temporaryResources = new ArtifactResourceScope_js_1.ArtifactResourceScope();
                    dependency = {
                        kind: "lease",
                        resource: root.path,
                        lease: {
                            release: function () { return __awaiter(_this, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, temporaryResources.close()];
                                        case 1:
                                            _a.sent();
                                            return [4 /*yield*/, root.close()];
                                        case 2:
                                            _a.sent();
                                            return [2 /*return*/];
                                    }
                                });
                            }); },
                        },
                    };
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    _a = {
                        ok: true
                    };
                    return [4 /*yield*/, operation(root.path, temporaryResources)];
                case 3:
                    outcome = (_a.value = _b.sent(),
                        _a);
                    return [3 /*break*/, 5];
                case 4:
                    cause_14 = _b.sent();
                    outcome = { ok: false, cause: cause_14 };
                    return [3 /*break*/, 5];
                case 5: return [4 /*yield*/, temporaryResources.close().then(function () { return ({ ok: true }); }, function (cause) { return ({ ok: false, cause: cause }); })];
                case 6:
                    released = _b.sent();
                    if (!released.ok) {
                        __classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f").retain(dependency);
                        pendingCleanup.add(__classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f"));
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("cleanup_failed", "Hopper publisher verification retained temporary cleanup ownership for ".concat(root.path, "."), {
                            cause: new AggregateError(outcome.ok ? [released.cause] : [outcome.cause, released.cause], "Temporary operation and descendant cleanup outcomes"),
                        });
                    }
                    _b.label = 7;
                case 7:
                    _b.trys.push([7, 9, , 10]);
                    return [4 /*yield*/, root.close()];
                case 8:
                    _b.sent();
                    return [3 /*break*/, 10];
                case 9:
                    cleanupCause_1 = _b.sent();
                    __classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f").retain(dependency);
                    pendingCleanup.add(__classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f"));
                    throw new HopperReleaseFeed_js_1.HopperReleaseError("cleanup_failed", "Hopper publisher verification retained temporary cleanup ownership for ".concat(root.path, "."), {
                        cause: new AggregateError(outcome.ok ? [cleanupCause_1] : [outcome.cause, cleanupCause_1], "Temporary operation and cleanup outcomes"),
                    });
                case 10:
                    if (!outcome.ok)
                        throw outcome.cause;
                    return [2 /*return*/, outcome.value];
            }
        });
    });
}, _LinuxHopperPublisher_withOwnedResource = function _LinuxHopperPublisher_withOwnedResource(owner, operation) {
    return __awaiter(this, void 0, void 0, function () {
        var outcome, cause_15, cleanup, causes;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    _a = { ok: true };
                    return [4 /*yield*/, operation()];
                case 1:
                    outcome = (_a.value = _b.sent(), _a);
                    return [3 /*break*/, 3];
                case 2:
                    cause_15 = _b.sent();
                    outcome = { ok: false, cause: cause_15 };
                    return [3 /*break*/, 3];
                case 3:
                    if (__classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f").hasPending) {
                        __classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f").retain(owner);
                        pendingCleanup.add(__classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f"));
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("cleanup_failed", "Hopper publisher verification retained cleanup ownership for ".concat(owner.resource, "."), {
                            cause: new AggregateError(outcome.ok ? [] : [outcome.cause], "Publisher operation and descendant cleanup outcomes"),
                        });
                    }
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f").release(owner)];
                case 4:
                    cleanup = _b.sent();
                    if (cleanup.kind === "failed") {
                        pendingCleanup.add(__classPrivateFieldGet(this, _LinuxHopperPublisher_resources, "f"));
                        causes = outcome.ok
                            ? [cleanup.cause]
                            : [outcome.cause, cleanup.cause];
                        throw new HopperReleaseFeed_js_1.HopperReleaseError("cleanup_failed", "Hopper publisher verification retained cleanup ownership for ".concat(owner.resource, "."), {
                            cause: new AggregateError(causes, "Publisher inspection and cleanup outcomes"),
                        });
                    }
                    if (!outcome.ok)
                        throw outcome.cause;
                    return [2 /*return*/, outcome.value];
            }
        });
    });
};
/** Retry only resources retained by this producer after failed cleanup. */
var retryLinuxHopperPublisherCleanup = function () { return __awaiter(void 0, void 0, void 0, function () {
    var causes, observations, _i, pendingCleanup_1, scope, cause_16, cleanup;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                causes = [];
                observations = [];
                _i = 0, pendingCleanup_1 = pendingCleanup;
                _a.label = 1;
            case 1:
                if (!(_i < pendingCleanup_1.length)) return [3 /*break*/, 6];
                scope = pendingCleanup_1[_i];
                _a.label = 2;
            case 2:
                _a.trys.push([2, 4, , 5]);
                return [4 /*yield*/, scope.close()];
            case 3:
                _a.sent();
                pendingCleanup.delete(scope);
                return [3 /*break*/, 5];
            case 4:
                cause_16 = _a.sent();
                causes.push(cause_16);
                observations.push(ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_16, "hopper-publisher-verification"));
                return [3 /*break*/, 5];
            case 5:
                _i++;
                return [3 /*break*/, 1];
            case 6:
                if (causes.length > 0) {
                    cleanup = {
                        reason: observations.map(function (_a) {
                            var reason = _a.reason;
                            return reason;
                        }).join("; "),
                        resources: __spreadArray([], new Set(observations.flatMap(function (_a) {
                            var resources = _a.resources;
                            return resources;
                        })), true),
                    };
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Hopper publisher cleanup remains incomplete: ".concat(cleanup.resources.join(", ")), {
                        cause: new AggregateError(causes, "Hopper publisher cleanup failures"),
                        cleanup: cleanup,
                    });
                }
                return [2 /*return*/];
        }
    });
}); };
exports.retryLinuxHopperPublisherCleanup = retryLinuxHopperPublisherCleanup;
var decodeUtf8 = function (bytes) {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
};
var releaseFailure = function (cause, signal, fallback) {
    if (cause instanceof HopperReleaseFeed_js_1.HopperReleaseError)
        return cause;
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined)
        return new HopperReleaseFeed_js_1.HopperReleaseError("cleanup_failed", "Hopper publisher cleanup remains incomplete.", { cause: cause });
    var cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause);
    if (cancellation !== undefined)
        return new HopperReleaseFeed_js_1.HopperReleaseError("cancelled", "Hopper publisher verification was cancelled.", { cause: cancellation.reason });
    if (!(cause instanceof StableFileHash_js_1.StableFileHashFailure) && (signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        return new HopperReleaseFeed_js_1.HopperReleaseError("cancelled", "Hopper publisher verification was cancelled.", { cause: cause });
    return new HopperReleaseFeed_js_1.HopperReleaseError(fallback, "Hopper publisher verification could not complete.", { cause: cause });
};
var launcherIdentity = function (verified, source) { return ({
    sha256: verified.release.main_exe_hash,
    version: verified.release.version,
    primaryFingerprint: verified.primaryFingerprint,
    signingFingerprint: verified.signingFingerprint,
    source: source,
}); };
