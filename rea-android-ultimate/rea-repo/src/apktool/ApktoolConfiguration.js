"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.apktoolConfigurationAvailability = exports.inspectApktoolClient = exports.parseApktoolVersionOutput = exports.apktoolInvocation = exports.ApktoolConfigurationFailure = exports.resolveApktoolCommand = exports.APKTOOL_COMMAND_ENV = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var node_path_1 = require("node:path");
var promises_1 = require("node:fs/promises");
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var androidToolchain_js_1 = require("../platform/androidToolchain.js");
var AbortablePromise_js_1 = require("../process/AbortablePromise.js");
var ProviderDeadline_js_1 = require("../process/ProviderDeadline.js");
var node_crypto_1 = require("node:crypto");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var semver_1 = require("semver");
var WindowsBatchCommand_js_1 = require("../process/WindowsBatchCommand.js");
/** Environment key selecting the caller's apktool launcher. */
exports.APKTOOL_COMMAND_ENV = "REA_APKTOOL_COMMAND";
var VERSION_TIMEOUT_MS = 20000;
var VERSION_MAX_OUTPUT_BYTES = 64 * 1024;
/**
 * Preserve an explicit launcher, or resolve the default Windows command before
 * choosing native versus batch process creation. POSIX keeps execFile's PATH
 * lookup. The resolved selection is reused for the version and decode runs.
 */
var resolveApktoolCommand = function (environment_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([environment_1], args_1, true), void 0, function (environment, platform, signal) {
        var selectedEnvironment, configured, discovered, extensions, _a, extensions_1, extension, directories, deadline, lookupInterruption, _b, directories_1, entry, directory, _c, extensions_2, extension, candidate, metadata, cause_1, code;
        var _d, _e;
        if (platform === void 0) { platform = process.platform; }
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("inspect_apktool_client");
                    selectedEnvironment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment, platform);
                    configured = selectedEnvironment[exports.APKTOOL_COMMAND_ENV];
                    if (configured !== undefined && configured.trim() !== "") {
                        if (!(platform === "win32"
                            ? node_path_1.win32.isAbsolute(configured)
                            : (0, node_path_1.isAbsolute)(configured)))
                            throw new ApktoolConfigurationFailure("not_absolute", "".concat(exports.APKTOOL_COMMAND_ENV, " must be an absolute path to the apktool launcher"), { configured_command: configured });
                        return [2 /*return*/, { command: configured, commandSource: "environment" }];
                    }
                    if (platform === "android") {
                        discovered = (0, androidToolchain_js_1.androidApktoolCommand)();
                        if (discovered !== undefined)
                            return [2 /*return*/, { command: discovered, commandSource: "path" }];
                        return [2 /*return*/, { command: "apktool", commandSource: "path" }];
                    }
                    if (platform !== "win32")
                        return [2 /*return*/, { command: "apktool", commandSource: "path" }];
                    extensions = ((_d = selectedEnvironment.PATHEXT) !== null && _d !== void 0 ? _d : ".EXE;.COM;.BAT;.CMD")
                        .split(";")
                        .filter(function (extension) { return extension !== ""; });
                    for (_a = 0, extensions_1 = extensions; _a < extensions_1.length; _a++) {
                        extension = extensions_1[_a];
                        if (!extension.startsWith(".") || /[\\/:\0]/u.test(extension))
                            throw new ApktoolConfigurationFailure("command_unresolved", "Windows PATHEXT must contain filename extensions, not paths", {
                                selected_command: "apktool",
                                command_source: "path",
                                invalid_extension: extension,
                            });
                    }
                    directories = ((_e = selectedEnvironment.PATH) !== null && _e !== void 0 ? _e : "")
                        .split(";")
                        .filter(function (directory) { return directory !== ""; });
                    if (selectedEnvironment.NODEFAULTCURRENTDIRECTORYINEXEPATH === undefined)
                        directories.unshift(process.cwd());
                    deadline = new ProviderDeadline_js_1.ProviderStartupDeadline(VERSION_TIMEOUT_MS, signal);
                    lookupInterruption = function () {
                        return deadline.interruption === "cancelled"
                            ? new analysisErrorCore_js_1.AnalysisCancelledError("inspect_apktool_client")
                            : new analysisErrorCore_js_1.AnalysisTimeoutError("inspect_apktool_client", VERSION_TIMEOUT_MS, {
                                diagnostics: { phase: "windows_path_lookup" },
                            });
                    };
                    _f.label = 1;
                case 1:
                    _f.trys.push([1, , 10, 11]);
                    _b = 0, directories_1 = directories;
                    _f.label = 2;
                case 2:
                    if (!(_b < directories_1.length)) return [3 /*break*/, 9];
                    entry = directories_1[_b];
                    directory = entry.startsWith('"') && entry.endsWith('"')
                        ? entry.slice(1, -1)
                        : entry;
                    _c = 0, extensions_2 = extensions;
                    _f.label = 3;
                case 3:
                    if (!(_c < extensions_2.length)) return [3 /*break*/, 8];
                    extension = extensions_2[_c];
                    if (deadline.interruption !== undefined)
                        throw lookupInterruption();
                    candidate = node_path_1.win32.resolve(directory, "apktool".concat(extension));
                    _f.label = 4;
                case 4:
                    _f.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)((0, promises_1.stat)(candidate), deadline.signal)];
                case 5:
                    metadata = _f.sent();
                    if (metadata === AbortablePromise_js_1.ABORTED || deadline.interruption !== undefined)
                        throw lookupInterruption();
                    if (metadata.isFile())
                        return [2 /*return*/, { command: candidate, commandSource: "path" }];
                    return [3 /*break*/, 7];
                case 6:
                    cause_1 = _f.sent();
                    if (deadline.interruption !== undefined)
                        throw lookupInterruption();
                    code = typeof cause_1 === "object" && cause_1 !== null
                        ? Reflect.get(cause_1, "code")
                        : undefined;
                    if (code === "ENOENT" || code === "ENOTDIR")
                        return [3 /*break*/, 7];
                    throw new ApktoolConfigurationFailure("command_unresolved", "The PATH-selected apktool launcher could not be inspected: ".concat(candidate), __assign({ selected_command: "apktool", command_source: "path", candidate_path: candidate }, (typeof code === "string" ? { filesystem_error: code } : {})), { cause: cause_1 });
                case 7:
                    _c++;
                    return [3 /*break*/, 3];
                case 8:
                    _b++;
                    return [3 /*break*/, 2];
                case 9: return [3 /*break*/, 11];
                case 10:
                    deadline.dispose();
                    return [7 /*endfinally*/];
                case 11: throw new ApktoolConfigurationFailure("command_missing", "The apktool launcher was not found on the selected Windows PATH/PATHEXT", {
                    selected_command: "apktool",
                    command_source: "path",
                    remediation: "Set ".concat(exports.APKTOOL_COMMAND_ENV, " to an absolute apktool launcher, or add its directory and extension to PATH and PATHEXT"),
                });
            }
        });
    });
};
exports.resolveApktoolCommand = resolveApktoolCommand;
var ApktoolConfigurationFailure = /** @class */ (function (_super) {
    __extends(ApktoolConfigurationFailure, _super);
    function ApktoolConfigurationFailure(code, message, diagnostics, options) {
        if (diagnostics === void 0) { diagnostics = {}; }
        var _this = _super.call(this, message, options) || this;
        _this.code = code;
        _this.diagnostics = diagnostics;
        _this.cleanup = options === null || options === void 0 ? void 0 : options.cleanup;
        return _this;
    }
    return ApktoolConfigurationFailure;
}(Error));
exports.ApktoolConfigurationFailure = ApktoolConfigurationFailure;
/**
 * Run the selected launcher directly, or through cmd.exe when Windows can
 * only execute it there (the Chocolatey `apktool.bat` and `java -jar`
 * wrapper scripts). Throws WindowsBatchCommandError when a token cannot be
 * passed to cmd.exe safely.
 */
var apktoolInvocation = function (selection, arguments_, environment, platform) {
    if (platform === void 0) { platform = process.platform; }
    return platform === "win32" && (0, WindowsBatchCommand_js_1.isWindowsBatchFile)(selection.command)
        ? __assign(__assign({}, (0, WindowsBatchCommand_js_1.windowsBatchCommand)({
            environment: environment,
            batchPath: selection.command,
            arguments: arguments_,
        })), { windowsVerbatimArguments: true }) : {
        command: selection.command,
        arguments: arguments_,
        windowsVerbatimArguments: false,
    };
};
exports.apktoolInvocation = apktoolInvocation;
/** Read the version from Apktool's single-line `--version` response. */
var parseApktoolVersionOutput = function (stdout) {
    var line = stdout
        .split(/\r?\n/u)
        .map(function (entry) { return entry.trim(); })
        .find(function (entry) { return entry !== ""; });
    if (line === undefined || (0, semver_1.valid)(line) === null)
        return { version: null, reportedVersion: line !== null && line !== void 0 ? line : null };
    return { version: line };
};
exports.parseApktoolVersionOutput = parseApktoolVersionOutput;
var supportsDocumentedApktoolVersion = function (version) {
    // Debian's verified 2.7.0-dirty build is a downstream build marker, not a
    // prerelease. Treat only that known marker as build metadata for the floor.
    var comparisonVersion = version.replace(/-dirty$/u, "+dirty");
    var parsedVersion = (0, semver_1.valid)(comparisonVersion);
    return parsedVersion !== null && (0, semver_1.gte)(parsedVersion, "2.7.0");
};
/** Probe the selected apktool launcher without decoding anything. */
var inspectApktoolClient = function (selection_1, signal_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([selection_1, signal_1], args_1, true), void 0, function (selection, signal, environment, platform, onCleanupOwner) {
        var hostEnvironment, invocation, stdout, stderr, output, cause_2, cleanup, cleanupDetails, snapshot, identity;
        var _a;
        if (environment === void 0) { environment = process.env; }
        if (platform === void 0) { platform = process.platform; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    hostEnvironment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment, platform);
                    try {
                        invocation = (0, exports.apktoolInvocation)(selection, ["--version"], hostEnvironment, platform);
                    }
                    catch (cause) {
                        if (!(cause instanceof WindowsBatchCommand_js_1.WindowsBatchCommandError))
                            throw cause;
                        throw new ApktoolConfigurationFailure("launcher_unsupported", "The selected apktool launcher cannot be run through cmd.exe: ".concat(cause.message), {
                            selected_command: selection.command,
                            command_source: selection.commandSource,
                            remediation: "Set ".concat(exports.APKTOOL_COMMAND_ENV, " to a launcher path without cmd.exe metacharacters (\" % ^ ! & | < >), or to a native apktool executable"),
                        }, { cause: cause });
                    }
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)({
                            command: invocation.command,
                            arguments: invocation.arguments,
                            windowsVerbatimArguments: invocation.windowsVerbatimArguments,
                            // Apktool launchers are commonly interpreter scripts, so ownership is
                            // proved by the run token rather than the launcher's argv prefix.
                            expectedCommand: null,
                            runId: (0, node_crypto_1.randomUUID)(),
                            hostEnvironment: hostEnvironment,
                        }, {
                            timeoutMs: VERSION_TIMEOUT_MS,
                            diagnosticBytes: VERSION_MAX_OUTPUT_BYTES,
                        }, signal === undefined ? {} : { signal: signal })];
                case 2:
                    output = _b.sent();
                    stdout = output.stdout.text;
                    stderr = output.stderr.text;
                    return [3 /*break*/, 4];
                case 3:
                    cause_2 = _b.sent();
                    if (cause_2 instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                        cause_2.cleanupOwner !== undefined)
                        onCleanupOwner === null || onCleanupOwner === void 0 ? void 0 : onCleanupOwner(cause_2.cleanupOwner);
                    cleanup = cause_2 instanceof OwnedCommand_js_1.OwnedCommandFailure && cause_2.cleanupFailure !== null
                        ? { reason: cause_2.cleanupFailure, resources: cause_2.resources }
                        : undefined;
                    cleanupDetails = cleanup === undefined ? {} : { cleanup: cleanup };
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true ||
                        (cause_2 instanceof OwnedCommand_js_1.OwnedCommandFailure && cause_2.reason === "cancelled"))
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("inspect_apktool_client", __assign({ cause: cause_2 }, cleanupDetails));
                    if (cause_2 instanceof OwnedCommand_js_1.OwnedCommandFailure && cause_2.reason === "timeout")
                        throw new analysisErrorCore_js_1.AnalysisTimeoutError("inspect_apktool_client", VERSION_TIMEOUT_MS, __assign({ cause: cause_2 }, cleanupDetails));
                    if (cause_2 instanceof Error &&
                        "code" in cause_2 &&
                        (cause_2.code === "ENOENT" || cause_2.code === "EACCES"))
                        throw new ApktoolConfigurationFailure("command_missing", "The selected apktool launcher was not found: ".concat(selection.command), {
                            selected_command: selection.command,
                            command_source: selection.commandSource,
                            remediation: "Set ".concat(exports.APKTOOL_COMMAND_ENV, " to an absolute apktool launcher (the upstream wrapper or a java -jar script)"),
                        }, { cause: cause_2 });
                    snapshot = cause_2 instanceof OwnedCommand_js_1.OwnedCommandFailure ? cause_2.snapshot : null;
                    throw new ApktoolConfigurationFailure("version_unresolved", "The selected apktool launcher did not report a usable version", __assign(__assign({ selected_command: selection.command }, (snapshot === null
                        ? {}
                        : {
                            exit_code: (_a = snapshot.exitCode) !== null && _a !== void 0 ? _a : null,
                            stderr_excerpt: snapshot.stderr.text.slice(0, 512),
                        })), (cause_2 instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                        cause_2.reason === "output-limit"
                        ? { max_output_bytes: VERSION_MAX_OUTPUT_BYTES }
                        : {})), __assign({ cause: cause_2 }, cleanupDetails));
                case 4:
                    identity = (0, exports.parseApktoolVersionOutput)(stdout);
                    if (identity.version === null)
                        throw new ApktoolConfigurationFailure("version_unresolved", "The selected apktool launcher exited successfully but did not report a recognizable version", {
                            selected_command: selection.command,
                            command_source: selection.commandSource,
                            version_probe: "unrecognized_output",
                            reported_version: identity.reportedVersion,
                            stdout: stdout,
                            stderr: stderr,
                        });
                    if (!supportsDocumentedApktoolVersion(identity.version))
                        throw new ApktoolConfigurationFailure("unsupported_version", "The selected Apktool version ".concat(identity.version, " is older than the supported minimum 2.7.0"), {
                            selected_command: selection.command,
                            command_source: selection.commandSource,
                            reported_version: identity.version,
                            minimum_version: "2.7.0",
                            remediation: "Use Apktool 2.7.0 or newer; see docs/apktool-resource-analysis.md.",
                        });
                    return [2 /*return*/, identity];
            }
        });
    });
};
exports.inspectApktoolClient = inspectApktoolClient;
/** Availability in the shape shared by every provider. */
var rejectionCodeOf = function (code) {
    return code === "command_missing"
        ? "executable_missing"
        : code === "not_absolute" ||
            code === "launcher_unsupported" ||
            code === "command_unresolved"
            ? "not_configured"
            : code === "unsupported_version"
                ? "unsupported_version"
                : "version_unresolved";
};
var apktoolConfigurationAvailability = function (cause) {
    return ({
        status: "unavailable",
        code: rejectionCodeOf(cause.code),
        reason: cause.message,
        diagnostics: __assign({}, cause.diagnostics),
    });
};
exports.apktoolConfigurationAvailability = apktoolConfigurationAvailability;
