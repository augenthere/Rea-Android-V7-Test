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
exports.systemMacHopperInstallHost = exports.installMacHopperBundle = exports.installMacHopper = exports.macHopperInstallDisclosure = void 0;
var node_crypto_1 = require("node:crypto");
var node_child_process_1 = require("node:child_process");
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var node_util_1 = require("node:util");
var zod_1 = require("zod");
var homeDirectory_js_1 = require("../config/homeDirectory.js");
var hopperPublisher_js_1 = require("../domain/hopperPublisher.js");
var MacCodeSignature_js_1 = require("../process/MacCodeSignature.js");
var MacHopperPaths_js_1 = require("./MacHopperPaths.js");
var HopperDownload_js_1 = require("./HopperDownload.js");
var execFileAsync = (0, node_util_1.promisify)(node_child_process_1.execFile);
var RELEASES_URL = "https://www.hopperapp.com/include/files-api.php?request=releases&public=true";
var DOWNLOAD_PREFIX = "https://www.hopperapp.com:443/downloader/public/";
var HOPPER_PUBLISHER_REQUIREMENT = (0, MacCodeSignature_js_1.macDeveloperIdRequirement)(hopperPublisher_js_1.HOPPER_PUBLISHER.bundleIdentifier, hopperPublisher_js_1.HOPPER_PUBLISHER.teamIdentifier);
/** Stable network and command effects disclosed before macOS Hopper setup. */
exports.macHopperInstallDisclosure = {
    networkOrigins: [RELEASES_URL, DOWNLOAD_PREFIX],
    commands: [
        "hdiutil attach -readonly -nobrowse -mountpoint <private-mount> <verified-hopper.dmg>",
        "codesign --verify --deep --strict <mounted-hopper.app>",
        "codesign --verify --strict '-R".concat(HOPPER_PUBLISHER_REQUIREMENT, "' <mounted-hopper.app>"),
        "ditto <mounted-hopper.app> <user-Applications-stage>",
        "open <installed-hopper.app>",
    ],
};
/** Download, verify, and install Hopper into the current user's Applications directory. */
var installMacHopper = function () {
    var args_1 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args_1[_i] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([], args_1, true), void 0, function (options, host) {
        var temporary, mounted, bundleCleanupFailure, installStage, result, cause_1, cleanupFailure, temporaryPath_1, mountPath_1, cleanup, cause_2, retainedCleanupFailure;
        var _a;
        if (options === void 0) { options = {}; }
        if (host === void 0) { host = (0, exports.systemMacHopperInstallHost)((0, homeDirectory_js_1.homeDirectoryFromEnvironment)(process.env, process.platform), process.env); }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    mounted = false;
                    installStage = "release_metadata";
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (function () { return __awaiter(void 0, void 0, void 0, function () {
                            var metadata, parsed, release, archive, destination, destinationExists, packagePath, mountPath, source, verification, installation, launcherPath, openFailure, cause_3;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, host.download(RELEASES_URL)];
                                    case 1:
                                        metadata = _a.sent();
                                        if (!metadata.ok)
                                            return [2 /*return*/, { status: "failed", reason: "release_metadata" }];
                                        parsed = releasesSchema.safeParse(parseJson(metadata.bytes));
                                        if (!parsed.success)
                                            return [2 /*return*/, { status: "failed", reason: "release_metadata" }];
                                        release = parsed.data["OS X"];
                                        if (!release.filename.startsWith(DOWNLOAD_PREFIX))
                                            return [2 /*return*/, { status: "failed", reason: "release_metadata" }];
                                        installStage = "download";
                                        return [4 /*yield*/, host.download(release.filename)];
                                    case 2:
                                        archive = _a.sent();
                                        if (!archive.ok)
                                            return [2 /*return*/, { status: "failed", reason: "download" }];
                                        installStage = "integrity";
                                        if (!integrityMatches(archive.bytes, release))
                                            return [2 /*return*/, { status: "failed", reason: "integrity" }];
                                        installStage = "destination_exists";
                                        destination = host.destination();
                                        return [4 /*yield*/, host.destinationExists(destination)];
                                    case 3:
                                        destinationExists = _a.sent();
                                        if (destinationExists && options.replaceExisting !== true)
                                            return [2 /*return*/, { status: "failed", reason: "destination_exists" }];
                                        installStage = "mount";
                                        return [4 /*yield*/, host.createTemporaryDirectory()];
                                    case 4:
                                        temporary = _a.sent();
                                        packagePath = (0, node_path_1.join)(temporary, "hopper.dmg");
                                        mountPath = (0, node_path_1.join)(temporary, "mounted");
                                        return [4 /*yield*/, host.createMountDirectory(mountPath)];
                                    case 5:
                                        _a.sent();
                                        return [4 /*yield*/, host.writePackage(packagePath, archive.bytes)];
                                    case 6:
                                        _a.sent();
                                        return [4 /*yield*/, host.mount(packagePath, mountPath)];
                                    case 7:
                                        if (!(_a.sent()))
                                            return [2 /*return*/, { status: "failed", reason: "mount" }];
                                        mounted = true;
                                        installStage = "bundle";
                                        return [4 /*yield*/, host.appBundle(mountPath)];
                                    case 8:
                                        source = _a.sent();
                                        if (source === undefined)
                                            return [2 /*return*/, { status: "failed", reason: "bundle" }];
                                        return [4 /*yield*/, host.validBundle(source)];
                                    case 9:
                                        verification = _a.sent();
                                        if (verification === "invalid_signature")
                                            return [2 /*return*/, { status: "failed", reason: "bundle" }];
                                        if (verification === "unverified_publisher")
                                            return [2 /*return*/, { status: "failed", reason: "publisher_verification_failed" }];
                                        installStage = "copy";
                                        return [4 /*yield*/, host.installBundle(source, destination, destinationExists)];
                                    case 10:
                                        installation = _a.sent();
                                        if (installation.status === "failed")
                                            return [2 /*return*/, __assign({ status: "failed", reason: installation.reason, diagnostic: installation.diagnostic }, (installation.cleanupFailure === undefined
                                                    ? {}
                                                    : { cleanupFailure: installation.cleanupFailure }))];
                                        bundleCleanupFailure = installation.cleanupFailure;
                                        launcherPath = (0, node_path_1.join)(destination, "Contents/MacOS/hopper");
                                        _a.label = 11;
                                    case 11:
                                        _a.trys.push([11, 13, , 14]);
                                        return [4 /*yield*/, host.openApplication(destination)];
                                    case 12:
                                        _a.sent();
                                        return [3 /*break*/, 14];
                                    case 13:
                                        cause_3 = _a.sent();
                                        openFailure = failureMessage(cause_3);
                                        return [3 /*break*/, 14];
                                    case 14: return [2 /*return*/, __assign({ status: "installed", launcherPath: launcherPath }, (openFailure === undefined ? {} : { openFailure: openFailure }))];
                                }
                            });
                        }); })()];
                case 2:
                    result = _b.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_1 = _b.sent();
                    result = {
                        status: "failed",
                        reason: installStage,
                        diagnostic: failureMessage(cause_1),
                    };
                    return [3 /*break*/, 4];
                case 4:
                    if (!(temporary !== undefined)) return [3 /*break*/, 8];
                    temporaryPath_1 = temporary;
                    mountPath_1 = (0, node_path_1.join)(temporary, "mounted");
                    cleanup = function () { return __awaiter(void 0, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    if (!mounted) return [3 /*break*/, 2];
                                    return [4 /*yield*/, host.unmount(mountPath_1)];
                                case 1:
                                    _a.sent();
                                    mounted = false;
                                    _a.label = 2;
                                case 2: return [4 /*yield*/, host.cleanup(temporaryPath_1)];
                                case 3:
                                    _a.sent();
                                    return [2 /*return*/];
                            }
                        });
                    }); };
                    _b.label = 5;
                case 5:
                    _b.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, cleanup()];
                case 6:
                    _b.sent();
                    return [3 /*break*/, 8];
                case 7:
                    cause_2 = _b.sent();
                    cleanupFailure = "Hopper DMG cleanup failed: ".concat(failureMessage(cause_2));
                    (_a = host.retainCleanup) === null || _a === void 0 ? void 0 : _a.call(host, cleanup);
                    return [3 /*break*/, 8];
                case 8:
                    retainedCleanupFailure = [
                        bundleCleanupFailure,
                        cleanupFailure,
                        result.cleanupFailure,
                    ]
                        .filter(function (failure) { return failure !== undefined; })
                        .join(" ");
                    return [2 /*return*/, retainedCleanupFailure === ""
                            ? result
                            : __assign(__assign({}, result), { cleanupFailure: retainedCleanupFailure })];
            }
        });
    });
};
exports.installMacHopper = installMacHopper;
/** Replace a bundle through a fresh same-volume root owned by this transaction. */
var installMacHopperBundle = function (source, destination, replaceExisting, operations, retainCleanup) { return __awaiter(void 0, void 0, void 0, function () {
    var stagingRoot, stagedBundle, previousBundle, originalBackedUp, newCommitted, failureReason, cause_4, diagnostics, rollbackCause_1, cleanupFailure, cleanupCause_1, cleanupFailure, cause_5, cleanupFailure;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, operations.createStagingRoot((0, node_path_1.dirname)(destination))];
            case 1:
                stagingRoot = _a.sent();
                stagedBundle = (0, node_path_1.join)(stagingRoot, "new.app");
                previousBundle = (0, node_path_1.join)(stagingRoot, "previous.app");
                originalBackedUp = false;
                newCommitted = false;
                failureReason = "copy";
                _a.label = 2;
            case 2:
                _a.trys.push([2, 8, , 17]);
                return [4 /*yield*/, operations.copyBundle(source, stagedBundle)];
            case 3:
                _a.sent();
                failureReason = "launcher_missing";
                return [4 /*yield*/, operations.requireLauncher((0, node_path_1.join)(stagedBundle, "Contents/MacOS/hopper"))];
            case 4:
                _a.sent();
                failureReason = "copy";
                if (!replaceExisting) return [3 /*break*/, 6];
                return [4 /*yield*/, operations.rename(destination, previousBundle)];
            case 5:
                _a.sent();
                originalBackedUp = true;
                _a.label = 6;
            case 6: return [4 /*yield*/, operations.rename(stagedBundle, destination)];
            case 7:
                _a.sent();
                newCommitted = true;
                return [3 /*break*/, 17];
            case 8:
                cause_4 = _a.sent();
                diagnostics = [failureMessage(cause_4)];
                if (!(originalBackedUp && !newCommitted)) return [3 /*break*/, 13];
                _a.label = 9;
            case 9:
                _a.trys.push([9, 12, , 13]);
                return [4 /*yield*/, operations.pathExists(destination)];
            case 10:
                if (_a.sent())
                    throw new Error("destination now contains another installation; preserving the previous bundle in its owned staging root");
                return [4 /*yield*/, operations.rename(previousBundle, destination)];
            case 11:
                _a.sent();
                originalBackedUp = false;
                return [3 /*break*/, 13];
            case 12:
                rollbackCause_1 = _a.sent();
                diagnostics.push("rollback failed: ".concat(failureMessage(rollbackCause_1)));
                cleanupFailure = "The previous Hopper bundle remains owned at ".concat(previousBundle, "; cleanup will retry restoration only if the destination is empty.");
                retainCleanup(function () { return __awaiter(void 0, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                if (!originalBackedUp) return [3 /*break*/, 3];
                                return [4 /*yield*/, operations.pathExists(destination)];
                            case 1:
                                if (_a.sent())
                                    throw new Error("Hopper destination is occupied; preserving owned backup ".concat(previousBundle));
                                return [4 /*yield*/, operations.rename(previousBundle, destination)];
                            case 2:
                                _a.sent();
                                originalBackedUp = false;
                                _a.label = 3;
                            case 3: return [4 /*yield*/, operations.removeStagingRoot(stagingRoot)];
                            case 4:
                                _a.sent();
                                return [2 /*return*/];
                        }
                    });
                }); });
                return [2 /*return*/, {
                        status: "failed",
                        reason: failureReason,
                        diagnostic: diagnostics.join("; "),
                        cleanupFailure: cleanupFailure,
                    }];
            case 13:
                _a.trys.push([13, 15, , 16]);
                return [4 /*yield*/, operations.removeStagingRoot(stagingRoot)];
            case 14:
                _a.sent();
                return [3 /*break*/, 16];
            case 15:
                cleanupCause_1 = _a.sent();
                cleanupFailure = "Hopper staging root cleanup failed: ".concat(failureMessage(cleanupCause_1));
                retainCleanup(function () { return operations.removeStagingRoot(stagingRoot); });
                diagnostics.push(cleanupFailure);
                return [2 /*return*/, {
                        status: "failed",
                        reason: failureReason,
                        diagnostic: diagnostics.join("; "),
                        cleanupFailure: cleanupFailure,
                    }];
            case 16: return [2 /*return*/, {
                    status: "failed",
                    reason: failureReason,
                    diagnostic: diagnostics.join("; "),
                }];
            case 17:
                _a.trys.push([17, 19, , 20]);
                return [4 /*yield*/, operations.removeStagingRoot(stagingRoot)];
            case 18:
                _a.sent();
                return [2 /*return*/, { status: "installed" }];
            case 19:
                cause_5 = _a.sent();
                cleanupFailure = "Hopper staging root cleanup failed after installation committed: ".concat(failureMessage(cause_5));
                retainCleanup(function () { return operations.removeStagingRoot(stagingRoot); });
                return [2 /*return*/, { status: "installed", cleanupFailure: cleanupFailure }];
            case 20: return [2 /*return*/];
        }
    });
}); };
exports.installMacHopperBundle = installMacHopperBundle;
/** Compose installer paths and subprocesses from one selected caller context. */
var systemMacHopperInstallHost = function (homeDirectory, environment) {
    var pendingCleanup = new Set();
    return {
        download: HopperDownload_js_1.downloadHopperPackage,
        createTemporaryDirectory: function () { return (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-hopper-mac-")); },
        createMountDirectory: function (path) { return (0, promises_1.mkdir)(path); },
        writePackage: function (path, bytes) { return (0, promises_1.writeFile)(path, bytes, { mode: 384 }); },
        mount: function (packagePath, mountPath) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, execFileAsync("hdiutil", [
                                "attach",
                                "-readonly",
                                "-nobrowse",
                                "-mountpoint",
                                mountPath,
                                packagePath,
                            ], { env: environment })];
                        case 1:
                            _a.sent();
                            return [2 /*return*/, true];
                    }
                });
            });
        },
        unmount: function (mountPath) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, execFileAsync("hdiutil", ["detach", mountPath, "-force"], {
                                env: environment,
                            })];
                        case 1:
                            _a.sent();
                            return [2 /*return*/];
                    }
                });
            });
        },
        appBundle: function (mountPath) {
            return __awaiter(this, void 0, void 0, function () {
                var entries, app;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, promises_1.readdir)(mountPath, { withFileTypes: true })];
                        case 1:
                            entries = _a.sent();
                            app = entries.find(function (entry) { return entry.isDirectory() && /^Hopper.*\.app$/iu.test(entry.name); });
                            return [2 /*return*/, app === undefined ? undefined : (0, node_path_1.join)(mountPath, app.name)];
                    }
                });
            });
        },
        validBundle: function (appPath) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, commandSucceeds("codesign", ["--verify", "--deep", "--strict", appPath], environment)];
                        case 1:
                            if (!(_a.sent()))
                                return [2 /*return*/, "invalid_signature"];
                            return [4 /*yield*/, commandSucceeds("codesign", [
                                    "--verify",
                                    "--strict",
                                    "-R".concat(HOPPER_PUBLISHER_REQUIREMENT),
                                    appPath,
                                ], environment)];
                        case 2:
                            if (!(_a.sent()))
                                return [2 /*return*/, "unverified_publisher"];
                            return [2 /*return*/, "verified"];
                    }
                });
            });
        },
        destinationExists: function (path) {
            return __awaiter(this, void 0, void 0, function () {
                var cause_6;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 2, , 3]);
                            return [4 /*yield*/, (0, promises_1.access)(path)];
                        case 1:
                            _a.sent();
                            return [2 /*return*/, true];
                        case 2:
                            cause_6 = _a.sent();
                            if (isMissingPath(cause_6))
                                return [2 /*return*/, false];
                            throw cause_6;
                        case 3: return [2 /*return*/];
                    }
                });
            });
        },
        installBundle: function (source, destination, replaceExisting) {
            return (0, exports.installMacHopperBundle)(source, destination, replaceExisting, {
                createStagingRoot: function (parent) {
                    return __awaiter(this, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, (0, promises_1.mkdir)(parent, { recursive: true })];
                                case 1:
                                    _a.sent();
                                    return [2 /*return*/, (0, promises_1.mkdtemp)((0, node_path_1.join)(parent, ".rea-hopper-stage-"))];
                            }
                        });
                    });
                },
                copyBundle: function (bundle, staged) { return __awaiter(void 0, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, execFileAsync("ditto", [bundle, staged], {
                                    env: environment,
                                })];
                            case 1:
                                _a.sent();
                                return [2 /*return*/];
                        }
                    });
                }); },
                requireLauncher: function (path) { return (0, promises_1.access)(path).then(function () { return undefined; }); },
                pathExists: pathExists,
                rename: promises_1.rename,
                removeStagingRoot: function (path) { return (0, promises_1.rm)(path, { recursive: true }); },
            }, function (cleanup) { return pendingCleanup.add(cleanup); });
        },
        openApplication: function (path) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, execFileAsync("open", [path], { env: environment })];
                        case 1:
                            _a.sent();
                            return [2 /*return*/];
                    }
                });
            });
        },
        cleanup: function (path) { return (0, promises_1.rm)(path, { recursive: true, force: true }); },
        retainCleanup: function (cleanup) { return pendingCleanup.add(cleanup); },
        close: function () {
            return __awaiter(this, void 0, void 0, function () {
                var failure, _i, pendingCleanup_1, cleanup, cause_7;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _i = 0, pendingCleanup_1 = pendingCleanup;
                            _a.label = 1;
                        case 1:
                            if (!(_i < pendingCleanup_1.length)) return [3 /*break*/, 6];
                            cleanup = pendingCleanup_1[_i];
                            _a.label = 2;
                        case 2:
                            _a.trys.push([2, 4, , 5]);
                            return [4 /*yield*/, cleanup()];
                        case 3:
                            _a.sent();
                            pendingCleanup.delete(cleanup);
                            return [3 /*break*/, 5];
                        case 4:
                            cause_7 = _a.sent();
                            failure !== null && failure !== void 0 ? failure : (failure = "Hopper installer cleanup remains incomplete: ".concat(failureMessage(cause_7)));
                            return [3 /*break*/, 5];
                        case 5:
                            _i++;
                            return [3 /*break*/, 1];
                        case 6: return [2 /*return*/, failure];
                    }
                });
            });
        },
        destination: function () { return (0, MacHopperPaths_js_1.macHopperUserApplicationPath)(homeDirectory); },
    };
};
exports.systemMacHopperInstallHost = systemMacHopperInstallHost;
var parseJson = function (bytes) {
    return JSON.parse(new TextDecoder().decode(bytes));
};
var integrityMatches = function (bytes, release) {
    return bytes.byteLength === Number(release.file_length) &&
        bytes.byteLength <= HopperDownload_js_1.HOPPER_DOWNLOAD_BYTES &&
        (0, node_crypto_1.createHash)("sha1").update(bytes).digest("hex") === release.file_hash;
};
var commandSucceeds = function (command, args, environment) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, execFileAsync(command, args, { env: environment })];
            case 1:
                _a.sent();
                return [2 /*return*/, true];
            case 2:
                cause_8 = _a.sent();
                if (typeof cause_8 === "object" &&
                    cause_8 !== null &&
                    "code" in cause_8 &&
                    typeof cause_8.code === "number")
                    return [2 /*return*/, false];
                throw cause_8;
            case 3: return [2 /*return*/];
        }
    });
}); };
var failureMessage = function (cause) {
    return cause instanceof Error
        ? [
            cause.message,
            "stderr" in cause && typeof cause.stderr === "string"
                ? cause.stderr.trim()
                : "",
        ]
            .filter(function (value) { return value !== ""; })
            .join(": ")
        : String(cause);
};
var isMissingPath = function (cause) {
    return typeof cause === "object" &&
        cause !== null &&
        "code" in cause &&
        cause.code === "ENOENT";
};
var pathExists = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_9;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.access)(path)];
            case 1:
                _a.sent();
                return [2 /*return*/, true];
            case 2:
                cause_9 = _a.sent();
                if (isMissingPath(cause_9))
                    return [2 /*return*/, false];
                throw cause_9;
            case 3: return [2 /*return*/];
        }
    });
}); };
var releaseSchema = zod_1.z.object({
    filename: zod_1.z.string().url(),
    file_length: zod_1.z.string().regex(/^\d+$/u),
    file_hash: zod_1.z.string().regex(/^[a-f0-9]{40}$/u),
});
var releasesSchema = zod_1.z.object({ "OS X": releaseSchema });
