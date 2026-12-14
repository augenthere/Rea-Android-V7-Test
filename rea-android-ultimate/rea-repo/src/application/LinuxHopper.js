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
exports.linuxPackageManagerCommands = exports.formatCommandForDisplay = exports.linuxSharedLibrariesAvailable = exports.inspectLinuxHopperLauncher = exports.systemLinuxHopperPublisher = exports.systemLinuxHopperInstallHost = exports.linuxHopperLauncherCandidates = exports.systemLinuxHopperLauncherCandidates = exports.REA_MANAGED_LINUX_HOPPER_LAUNCHER = exports.linuxHopperLauncherPath = exports.installLinuxHopper = exports.readLinuxDistribution = exports.parseLinuxDistribution = exports.LinuxHopperTemporaryCleanupOwner = exports.supportsReaHost = exports.linuxHopperInstallDisclosure = void 0;
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var ExecFileBoundedOutput_js_1 = require("../process/ExecFileBoundedOutput.js");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var HopperDownload_js_1 = require("./HopperDownload.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var result_js_1 = require("../domain/result.js");
var HopperReleaseFeed_js_1 = require("./HopperReleaseFeed.js");
var LinuxHopperPublisher_js_1 = require("./LinuxHopperPublisher.js");
/** Package-manager output retained per stream without stopping the command. */
var PACKAGE_MANAGER_OUTPUT_BYTES = 64 * 1024;
/** Describe the release and package-manager commands without downloading or writing. */
var linuxHopperInstallDisclosure = function (family, isRoot) {
    return {
        networkOrigins: [
            HopperReleaseFeed_js_1.HOPPER_RELEASES_URL,
            HopperReleaseFeed_js_1.HOPPER_PUBLIC_KEY_URL,
            HopperReleaseFeed_js_1.HOPPER_DOWNLOAD_PREFIX,
        ],
        integrity: "Detached PGP signature \u00B7 primary ".concat(HopperReleaseFeed_js_1.HOPPER_LINUX_PRIMARY_FINGERPRINT, " \u00B7 package byte identity and installed launcher SHA-256 from the official feed"),
        commands: (0, exports.linuxPackageManagerCommands)(family, "<verified-hopper.".concat(family, ">"), isRoot).map(function (_a) {
            var executable = _a.executable, args = _a.args;
            return (0, exports.formatCommandForDisplay)(executable, args);
        }),
    };
};
exports.linuxHopperInstallDisclosure = linuxHopperInstallDisclosure;
/**
 * Whether REA's analysis providers run on this distribution. A recognized
 * package family means a glibc host with a known package layout, which is what
 * the providers need; downloading and installing the official Hopper package
 * additionally requires a distribution on its tested list.
 */
var supportsReaHost = function (distribution) { return (distribution === null || distribution === void 0 ? void 0 : distribution.packageFamily) !== undefined; };
exports.supportsReaHost = supportsReaHost;
/** Own failed temporary cleanup until a later retry succeeds. */
var LinuxHopperTemporaryCleanupOwner = /** @class */ (function () {
    function LinuxHopperTemporaryCleanupOwner() {
        this.pending = new Map();
    }
    LinuxHopperTemporaryCleanupOwner.prototype.retain = function (failure) {
        this.pending.set(failure.path, failure);
    };
    LinuxHopperTemporaryCleanupOwner.prototype.retry = function (cleanup) {
        return __awaiter(this, void 0, void 0, function () {
            var failures, _i, _a, path, cause_1, reason;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        failures = [];
                        _i = 0, _a = this.pending.keys();
                        _b.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 6];
                        path = _a[_i];
                        _b.label = 2;
                    case 2:
                        _b.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, cleanup(path)];
                    case 3:
                        _b.sent();
                        this.pending.delete(path);
                        return [3 /*break*/, 5];
                    case 4:
                        cause_1 = _b.sent();
                        reason = cause_1 instanceof Error ? cause_1.message : String(cause_1);
                        failures.push("Linux Hopper temporary cleanup failed for ".concat(path, ": ").concat(reason));
                        return [3 /*break*/, 5];
                    case 5:
                        _i++;
                        return [3 /*break*/, 1];
                    case 6: return [2 /*return*/, failures.length === 0 ? undefined : failures.join("; ")];
                }
            });
        });
    };
    return LinuxHopperTemporaryCleanupOwner;
}());
exports.LinuxHopperTemporaryCleanupOwner = LinuxHopperTemporaryCleanupOwner;
/** Parse an os-release document without executing its shell syntax. */
var parseLinuxDistribution = function (text) {
    var _a;
    var fields = new Map();
    for (var _i = 0, _b = text.split("\n"); _i < _b.length; _i++) {
        var line = _b[_i];
        var match = /^([A-Z_]+)=(.*)$/u.exec(line.trim());
        if (match === null)
            continue;
        var key = match[1];
        var encoded = match[2];
        if (key === undefined || encoded === undefined)
            continue;
        var quote = encoded[0];
        var quoted = (quote === "'" || quote === '"') && encoded.endsWith(quote);
        var value = !quoted
            ? encoded
            : quote === "'"
                ? encoded.slice(1, -1)
                : encoded.slice(1, -1).replace(/\\(["\\$`])/gu, "$1");
        fields.set(key, value);
    }
    var id = ((_a = fields.get("ID")) !== null && _a !== void 0 ? _a : "unknown").toLowerCase();
    var versionId = fields.get("VERSION_ID");
    var packageFamily = packageFamilyFor(id, fields.get("ID_LIKE"));
    var hopperSetupSupported = packageFamily !== undefined &&
        (id === "arch" ||
            id === "cachyos" ||
            (id === "omarchy" && packageFamily === "arch") ||
            (id === "ubuntu" && versionAtLeast(versionId, 24)) ||
            (id === "fedora" && versionAtLeast(versionId, 41)) ||
            (id === "nobara" && versionAtLeast(versionId, 44)));
    var identity = __assign({ id: id }, (versionId === undefined ? {} : { versionId: versionId }));
    return hopperSetupSupported
        ? __assign(__assign({}, identity), { packageFamily: packageFamily, hopperSetupSupported: true }) : __assign(__assign({}, identity), { packageFamily: packageFamily, hopperSetupSupported: false });
};
exports.parseLinuxDistribution = parseLinuxDistribution;
/** Read and classify the current Linux distribution. */
var readLinuxDistribution = function () { return __awaiter(void 0, void 0, void 0, function () {
    var _a, cause_2;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = exports.parseLinuxDistribution;
                return [4 /*yield*/, (0, promises_1.readFile)("/etc/os-release", "utf8")];
            case 1: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
            case 2:
                cause_2 = _b.sent();
                // best-effort cleanup: optional host probing; unknown distribution means unsupported.
                void cause_2;
                return [2 /*return*/, undefined];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.readLinuxDistribution = readLinuxDistribution;
/** Download, verify, install, and read back the official Hopper Linux package. */
var installLinuxHopper = function () {
    var args_1 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args_1[_i] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([], args_1, true), void 0, function (host, options) {
        var distribution, temporary, result, cause_3, cause_4;
        var _a;
        if (host === void 0) { host = (0, exports.systemLinuxHopperInstallHost)(process.env); }
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                        return [2 /*return*/, { status: "failed", reason: "cancelled" }];
                    return [4 /*yield*/, host.distribution()];
                case 1:
                    distribution = _b.sent();
                    if ((distribution === null || distribution === void 0 ? void 0 : distribution.hopperSetupSupported) !== true)
                        return [2 /*return*/, { status: "failed", reason: "unsupported_host" }];
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, (function () { return __awaiter(void 0, void 0, void 0, function () {
                            var selected, release, archiveDownload, archive, verified, retained, install, launcherPath, launcherStatus;
                            var _a;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0: return [4 /*yield*/, host.release(distribution.packageFamily, options.signal)];
                                    case 1:
                                        selected = _b.sent();
                                        if (!selected.ok)
                                            return [2 /*return*/, {
                                                    status: "failed",
                                                    verificationFailure: selected.error,
                                                    reason: selected.error.reason === "cancelled"
                                                        ? "cancelled"
                                                        : "release_metadata",
                                                }];
                                        release = selected.value;
                                        return [4 /*yield*/, host.download(release.filename, options)];
                                    case 2:
                                        archiveDownload = _b.sent();
                                        if (!archiveDownload.ok)
                                            return [2 /*return*/, { status: "failed", reason: "download" }];
                                        return [4 /*yield*/, host.createTemporaryDirectory()];
                                    case 3:
                                        temporary = _b.sent();
                                        archive = (0, node_path_1.join)(temporary, "hopper.".concat(distribution.packageFamily));
                                        return [4 /*yield*/, host.writeArchive(archive, archiveDownload.bytes)];
                                    case 4:
                                        _b.sent();
                                        return [4 /*yield*/, host.verifyArchive(distribution.packageFamily, release, archive, options.signal)];
                                    case 5:
                                        verified = _b.sent();
                                        if (!verified.ok)
                                            return [2 /*return*/, {
                                                    status: "failed",
                                                    verificationFailure: verified.error,
                                                    reason: verified.error.reason === "cache_missing"
                                                        ? "verification_unavailable"
                                                        : verified.error.reason,
                                                }];
                                        return [4 /*yield*/, host.retainVerifiedArchive(verified.value, archive, options.signal)];
                                    case 6:
                                        retained = _b.sent();
                                        if (!retained.ok)
                                            return [2 /*return*/, {
                                                    status: "failed",
                                                    verificationFailure: retained.error,
                                                    reason: retained.error.reason === "cache_missing"
                                                        ? "verification_unavailable"
                                                        : retained.error.reason,
                                                }];
                                        if (((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                                            return [2 /*return*/, { status: "failed", reason: "cancelled" }];
                                        return [4 /*yield*/, host.installPackage(distribution.packageFamily, archive)];
                                    case 7:
                                        install = _b.sent();
                                        if (install.status === "failed")
                                            return [2 /*return*/, {
                                                    status: "failed",
                                                    reason: "authorization_or_package_manager",
                                                    packageFailure: install.failure,
                                                }];
                                        launcherPath = "/opt/hopper/bin/Hopper";
                                        return [4 /*yield*/, host.launcherStatus(launcherPath, release.main_exe_hash)];
                                    case 8:
                                        launcherStatus = _b.sent();
                                        if (launcherStatus !== "ready")
                                            return [2 /*return*/, {
                                                    status: "failed",
                                                    reason: launcherStatus === "missing" ? "launcher_missing" : launcherStatus,
                                                }];
                                        return [2 /*return*/, { status: "installed", launcherPath: launcherPath }];
                                }
                            });
                        }); })()];
                case 3:
                    result = _b.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_3 = _b.sent();
                    result = {
                        status: "failed",
                        reason: isAbortCause(cause_3) ? "cancelled" : "download",
                    };
                    return [3 /*break*/, 5];
                case 5:
                    if (temporary === undefined)
                        return [2 /*return*/, result];
                    _b.label = 6;
                case 6:
                    _b.trys.push([6, 8, , 9]);
                    return [4 /*yield*/, host.cleanup(temporary)];
                case 7:
                    _b.sent();
                    return [2 /*return*/, result];
                case 8:
                    cause_4 = _b.sent();
                    return [2 /*return*/, __assign(__assign({}, result), { cleanupFailure: {
                                path: temporary,
                                reason: cause_4 instanceof Error ? cause_4.message : String(cause_4),
                            } })];
                case 9: return [2 /*return*/];
            }
        });
    });
};
exports.installLinuxHopper = installLinuxHopper;
/** Canonical launcher path for a legacy user-local Linux Hopper installation. */
var linuxHopperLauncherPath = function (home) {
    return (0, node_path_1.join)(home, ".local/share/rea/hopper/bin/Hopper");
};
exports.linuxHopperLauncherPath = linuxHopperLauncherPath;
/** REA's managed Linux install path, preferred when no explicit launcher is set. */
exports.REA_MANAGED_LINUX_HOPPER_LAUNCHER = "/opt/hopper/bin/Hopper";
/** Other system-wide Hopper paths used by package installations. */
exports.systemLinuxHopperLauncherCandidates = [
    "/opt/hopper-v4/bin/hopper",
    "/usr/bin/hopper",
];
/** Probe REA-managed and user-local installs before arbitrary system builds. */
var linuxHopperLauncherCandidates = function (home) { return __spreadArray([
    exports.REA_MANAGED_LINUX_HOPPER_LAUNCHER,
    (0, exports.linuxHopperLauncherPath)(home)
], exports.systemLinuxHopperLauncherCandidates, true); };
exports.linuxHopperLauncherCandidates = linuxHopperLauncherCandidates;
/** Compose package-manager and linker checks from the selected caller environment. */
var systemLinuxHopperInstallHost = function (environment) {
    var publisher = (0, exports.systemLinuxHopperPublisher)(environment);
    return {
        distribution: exports.readLinuxDistribution,
        release: function (family, signal) { return publisher.currentRelease(family, signal); },
        download: HopperDownload_js_1.downloadHopperPackage,
        createTemporaryDirectory: function () { return (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-hopper-")); },
        writeArchive: function (path, bytes) { return (0, promises_1.writeFile)(path, bytes, { mode: 384 }); },
        installPackage: function (family, archive) {
            return installSystemPackage(family, archive, environment);
        },
        verifyArchive: function (family, release, archive, signal) {
            return publisher.verifyArchive(family, release, archive, signal);
        },
        retainVerifiedArchive: function (verified, archive, signal) {
            return publisher.retainVerifiedArchive(verified, archive, signal);
        },
        launcherStatus: function (path, expectedSha256) {
            return __awaiter(this, void 0, void 0, function () {
                var linked, cause_5;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 4, , 5]);
                            return [4 /*yield*/, (0, promises_1.access)(path)];
                        case 1:
                            _a.sent();
                            return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)("ldd", [path], {
                                    env: environment,
                                })];
                        case 2:
                            linked = _a.sent();
                            if (!(0, exports.linuxSharedLibrariesAvailable)("".concat(linked.stdout, "\n").concat(linked.stderr)))
                                return [2 /*return*/, "runtime_dependencies"];
                            return [4 /*yield*/, publisher.hashLauncher(path)];
                        case 3: return [2 /*return*/, (_a.sent()) === expectedSha256
                                ? "ready"
                                : "unsupported_hopper_build"];
                        case 4:
                            cause_5 = _a.sent();
                            if (cause_5 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure ||
                                (cause_5 instanceof HopperReleaseFeed_js_1.HopperReleaseError &&
                                    cause_5.reason === "cleanup_failed") ||
                                (cause_5 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                                    cause_5.cleanup !== undefined))
                                return [2 /*return*/, "cleanup_failed"];
                            // best-effort cleanup: optional launcher probing; unreadable means missing.
                            void cause_5;
                            return [2 /*return*/, "missing"];
                        case 5: return [2 /*return*/];
                    }
                });
            });
        },
        cleanup: function (path) { return (0, promises_1.rm)(path, { recursive: true, force: true }); },
        close: function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, publisher.close()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, (0, LinuxHopperPublisher_js_1.retryLinuxHopperPublisherCleanup)()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); },
    };
};
exports.systemLinuxHopperInstallHost = systemLinuxHopperInstallHost;
var systemLinuxHopperPublisher = function (environment) {
    return new LinuxHopperPublisher_js_1.LinuxHopperPublisher(environment, function () { return __awaiter(void 0, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, (0, exports.readLinuxDistribution)()];
            case 1: return [2 /*return*/, (_a = (_b.sent())) === null || _a === void 0 ? void 0 : _a.packageFamily];
        }
    }); }); });
};
exports.systemLinuxHopperPublisher = systemLinuxHopperPublisher;
/** Read-only authentication; persistent package retention belongs to approved setup. */
var inspectLinuxHopperLauncher = function (path, environment, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var publisher, result, cause_6;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                publisher = (0, exports.systemLinuxHopperPublisher)(environment);
                return [4 /*yield*/, publisher.inspectLauncher(path, signal)];
            case 1:
                result = _a.sent();
                _a.label = 2;
            case 2:
                _a.trys.push([2, 5, , 6]);
                return [4 /*yield*/, publisher.close()];
            case 3:
                _a.sent();
                return [4 /*yield*/, (0, LinuxHopperPublisher_js_1.retryLinuxHopperPublisherCleanup)()];
            case 4:
                _a.sent();
                return [2 /*return*/, result];
            case 5:
                cause_6 = _a.sent();
                return [2 /*return*/, (0, result_js_1.err)(new HopperReleaseFeed_js_1.HopperReleaseError("cleanup_failed", "Hopper publisher verification retains incomplete cleanup.", {
                        cause: new AggregateError(result.ok ? [cause_6] : [result.error, cause_6], "Publisher verification outcomes"),
                    }))];
            case 6: return [2 /*return*/];
        }
    });
}); };
exports.inspectLinuxHopperLauncher = inspectLinuxHopperLauncher;
/** Interpret ldd output conservatively so a present but broken launcher is unhealthy. */
var linuxSharedLibrariesAvailable = function (output) {
    return !/(?:=>\s+not found|error while loading shared libraries)/iu.test(output);
};
exports.linuxSharedLibrariesAvailable = linuxSharedLibrariesAvailable;
var installSystemPackage = function (family, archive, environment) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, _a, command, output;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _i = 0, _a = (0, exports.linuxPackageManagerCommands)(family, archive, ((_b = process.getuid) === null || _b === void 0 ? void 0 : _b.call(process)) === 0);
                _c.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                command = _a[_i];
                return [4 /*yield*/, (0, ExecFileBoundedOutput_js_1.execFileBoundedOutput)(command.executable, command.args, {
                        env: environment,
                        limit: PACKAGE_MANAGER_OUTPUT_BYTES,
                    })];
            case 2:
                output = _c.sent();
                if (output.exitCode !== 0) {
                    return [2 /*return*/, {
                            status: "failed",
                            failure: {
                                command: (0, exports.formatCommandForDisplay)(command.executable, command.args),
                                exitCode: output.exitCode,
                                // The streams stay separate; their original interleaved order
                                // is not recoverable after capture.
                                stdout: output.stdout,
                                stderr: output.stderr,
                                outputTruncated: output.outputTruncated,
                            },
                        }];
                }
                _c.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, { status: "installed" }];
        }
    });
}); };
/** Preserve argument boundaries in a command shown to the user. */
var formatCommandForDisplay = function (executable, args) {
    return __spreadArray([executable], args, true).map(function (part) {
        return /^[A-Za-z0-9_./:@%+=,-]+$/u.test(part) ? part : JSON.stringify(part);
    })
        .join(" ");
};
exports.formatCommandForDisplay = formatCommandForDisplay;
/** Select the native package manager and authorization boundary without shell evaluation. */
var linuxPackageManagerCommands = function (family, archive, isRoot) {
    var runtimeDependencies = family === "deb"
        ? ["xvfb", "xauth", "python3", "libx11-6", "libxtst6"]
        : family === "rpm"
            ? [
                "xorg-x11-server-Xvfb",
                "xorg-x11-xauth",
                "python3",
                "libX11",
                "libXtst",
            ]
            : ["xorg-server-xvfb", "xorg-xauth", "python", "libx11", "libxtst"];
    var commands = family === "deb"
        ? [__spreadArray(["apt-get", "install", "-y", archive], runtimeDependencies, true)]
        : family === "rpm"
            ? [__spreadArray(["dnf", "install", "-y", archive], runtimeDependencies, true)]
            : [
                __spreadArray(["pacman", "-S", "--needed", "--noconfirm"], runtimeDependencies, true),
                ["pacman", "-U", "--noconfirm", archive],
            ];
    return commands.map(function (command) {
        var executable = isRoot ? command[0] : "pkexec";
        if (executable === undefined)
            throw new Error("package command is empty");
        return { executable: executable, args: isRoot ? command.slice(1) : command };
    });
};
exports.linuxPackageManagerCommands = linuxPackageManagerCommands;
var packageFamilyFor = function (id, idLike) {
    var _a;
    var identities = new Set(__spreadArray([
        id
    ], ((_a = idLike === null || idLike === void 0 ? void 0 : idLike.toLowerCase().split(/\s+/u)) !== null && _a !== void 0 ? _a : []), true));
    if (identities.has("ubuntu") || identities.has("debian"))
        return "deb";
    if (identities.has("fedora") || identities.has("rhel"))
        return "rpm";
    if (identities.has("arch"))
        return "arch";
    return undefined;
};
var versionAtLeast = function (version, minimum) {
    var _a;
    return version !== undefined &&
        Number.parseInt((_a = version.split(".")[0]) !== null && _a !== void 0 ? _a : "0", 10) >= minimum;
};
var isAbortCause = function (cause) {
    return cause instanceof Error && cause.name === "AbortError";
};
