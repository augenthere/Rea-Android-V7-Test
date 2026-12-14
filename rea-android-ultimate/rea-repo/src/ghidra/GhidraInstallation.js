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
exports.discoverGhidraInstallationOnPath = exports.systemGhidraInstallationHost = exports.ghidraJavaEnvironment = exports.ghidraInstallationDiagnostics = exports.inspectGhidraInstallation = void 0;
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var GhidraJavaProbe_js_1 = require("./GhidraJavaProbe.js");
var result_js_1 = require("../domain/result.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var GhidraExecutableHeader_js_1 = require("./GhidraExecutableHeader.js");
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var GhidraInstallationProperties_js_1 = require("./GhidraInstallationProperties.js");
var node_fs_1 = require("node:fs");
var node_fs_2 = require("node:fs");
var node_path_1 = require("node:path");
var binaryTarget_js_1 = require("../domain/binaryTarget.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var GhidraInstallationPolicy_js_1 = require("./GhidraInstallationPolicy.js");
var GhidraReleasePolicy_js_1 = require("./GhidraReleasePolicy.js");
var NATIVE_PLATFORMS = {
    linux: { x64: "linux_x86_64", arm64: "linux_arm_64" },
    darwin: { x64: "mac_x86_64", arm64: "mac_arm_64" },
    win32: { x64: "win_x86_64" },
};
/** Executable format each supported host runs its own Ghidra native tools as. */
var NATIVE_TOOL_FORMATS = {
    linux: "elf",
    darwin: "mach-o",
    win32: "pe",
};
/** Node architecture identifiers as the executable-header parser reports them. */
var NATIVE_ARCHITECTURES = [
    { node: "x64", binary: "x86_64" },
    { node: "ia32", binary: "x86" },
    { node: "arm", binary: "arm" },
    { node: "arm64", binary: "arm64" },
];
/**
 * Judge a native decompiler by its own executable header instead of the
 * directory name that admits it.
 *
 * Only a header that positively contradicts the host is `incompatible`. An
 * absent, unreadable, truncated, or unrecognized header stays `unknown`, so a
 * file the other checks already accept is never refused on missing evidence.
 */
var assessNativeDecompiler = function (path, platform, architecture, probe) {
    var _a, _b;
    var expectedFormat = NATIVE_TOOL_FORMATS[platform];
    var expectedArchitecture = (_a = NATIVE_ARCHITECTURES.find(function (_a) {
        var node = _a.node;
        return node === architecture;
    })) === null || _a === void 0 ? void 0 : _a.binary;
    if (expectedFormat === undefined || expectedArchitecture === undefined)
        return {
            status: "unknown",
            detail: "".concat(path, " is executable, but no native tool format is defined for ").concat(platform, "/").concat(architecture),
        };
    var parsed = probe === undefined
        ? undefined
        : (0, binaryTarget_js_1.parseExecutableHeader)(probe.bytes, architecture, probe.size);
    if (probe !== undefined && parsed !== undefined && !parsed.ok) {
        // FAT parsing selects a host slice. A validated foreign slice can still
        // prove that its complete architecture table excludes this host. If the
        // host is listed but its slice is malformed, preserve the unknown outcome.
        for (var _i = 0, NATIVE_ARCHITECTURES_1 = NATIVE_ARCHITECTURES; _i < NATIVE_ARCHITECTURES_1.length; _i++) {
            var node = NATIVE_ARCHITECTURES_1[_i].node;
            if (node === architecture)
                continue;
            var alternative = (0, binaryTarget_js_1.parseExecutableHeader)(probe.bytes, node, probe.size);
            if (alternative.ok &&
                !alternative.value.availableArchitectures.some(function (available) { return available === expectedArchitecture; })) {
                parsed = alternative;
                break;
            }
        }
    }
    if (parsed === undefined || !parsed.ok)
        return {
            status: "unknown",
            detail: "".concat(path, " is executable, but its executable format for ").concat(platform, "/").concat(architecture, " could not be established"),
        };
    var observed = "".concat(parsed.value.format, " ").concat(parsed.value.architecture);
    var expected = "".concat(expectedFormat, " ").concat(expectedArchitecture);
    var formatMatches = (0, binaryTargetTypes_js_1.isMachOFormat)(expectedFormat)
        ? (0, binaryTargetTypes_js_1.isMachOFormat)(parsed.value.format)
        : parsed.value.format === expectedFormat;
    if (formatMatches && parsed.value.architecture === expectedArchitecture)
        return {
            status: "compatible",
            detail: "".concat(path, " reports ").concat(observed, ", which matches ").concat(platform, "/").concat(architecture),
        };
    var nativeDirectory = (_b = NATIVE_PLATFORMS[platform]) === null || _b === void 0 ? void 0 : _b[architecture];
    var executable = platform === "win32" ? "decompile.exe" : "decompile";
    return {
        status: "incompatible",
        detail: "".concat(path, " reports ").concat(observed, ", but ").concat(platform, "/").concat(architecture, " requires ").concat(expected),
        remediation: "Provide an executable Ghidra/Features/Decompiler/os/".concat(nativeDirectory !== null && nativeDirectory !== void 0 ? nativeDirectory : "<platform>", "/").concat(executable, " built for ").concat(expected, ", or its build/os equivalent. REA does not build or install native tools."),
    };
};
/** Inspect an installation without importing a target or modifying Ghidra. */
var inspectGhidraInstallation = function (options_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([options_1], args_1, true), void 0, function (options, host) {
        var platform, architecture, coordinates, checks, failed, javaObservation, observation;
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
        if (host === void 0) { host = (0, exports.systemGhidraInstallationHost)(); }
        return __generator(this, function (_p) {
            switch (_p.label) {
                case 0:
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("ghidra:installation", {
                            cause: options.signal.reason,
                        });
                    platform = (_b = options.platform) !== null && _b !== void 0 ? _b : process.platform;
                    architecture = (_c = options.architecture) !== null && _c !== void 0 ? _c : process.arch;
                    return [4 /*yield*/, installationCoordinates(options, platform, architecture, host)];
                case 1:
                    coordinates = _p.sent();
                    checks = installationChecks({
                        coordinates: coordinates,
                        platform: platform,
                        architecture: architecture,
                        javaHome: options.javaHome,
                        host: host,
                    });
                    failed = checks.find(function (check) {
                        return check.status === "failed";
                    });
                    javaObservation = (_d = coordinates.java) !== null && _d !== void 0 ? _d : (_e = coordinates.javaProbeFailure) === null || _e === void 0 ? void 0 : _e.properties;
                    observation = __assign(__assign(__assign(__assign(__assign(__assign(__assign({ platform: platform, architecture: architecture, applicationPropertiesPath: coordinates.applicationPropertiesPath, configurationDirectoryName: (_g = (_f = coordinates.properties) === null || _f === void 0 ? void 0 : _f.configurationDirectoryName) !== null && _g !== void 0 ? _g : null, nativeDecompilerPath: coordinates.nativeDecompilerPath }, (coordinates.nativeDecompilerHeader.ok
                        ? {}
                        : {
                            nativeDecompilerHeaderFailure: coordinates.nativeDecompilerHeader.error,
                        })), { javaCommand: coordinates.javaCommand }), (coordinates.javaProbeFailure === undefined
                        ? {}
                        : { javaProbeFailure: coordinates.javaProbeFailure })), ((javaObservation === null || javaObservation === void 0 ? void 0 : javaObservation.vmName) == null
                        ? {}
                        : { javaVmName: javaObservation.vmName })), ((javaObservation === null || javaObservation === void 0 ? void 0 : javaObservation.osArch) == null
                        ? {}
                        : { javaOsArch: javaObservation.osArch })), ((javaObservation === null || javaObservation === void 0 ? void 0 : javaObservation.osName) == null
                        ? {}
                        : { javaOsName: javaObservation.osName })), { checks: checks });
                    if (failed !== undefined)
                        return [2 /*return*/, __assign(__assign({ status: "unavailable" }, observation), { installDir: coordinates.installDir, analyzeHeadlessPath: coordinates.analyzeHeadlessPath, providerVersion: (_j = (_h = coordinates.properties) === null || _h === void 0 ? void 0 : _h.providerVersion) !== null && _j !== void 0 ? _j : null, javaHome: (_l = (_k = javaObservation === null || javaObservation === void 0 ? void 0 : javaObservation.home) !== null && _k !== void 0 ? _k : options.javaHome) !== null && _l !== void 0 ? _l : null, javaVersion: (_m = javaObservation === null || javaObservation === void 0 ? void 0 : javaObservation.version) !== null && _m !== void 0 ? _m : null, rejection: { code: failed.code, reason: failed.remediation } })];
                    if ((_o = options.signal) === null || _o === void 0 ? void 0 : _o.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("ghidra:installation", {
                            cause: options.signal.reason,
                            diagnostics: (0, exports.ghidraInstallationDiagnostics)(availableInstallation(coordinates, observation)),
                        });
                    return [2 /*return*/, availableInstallation(coordinates, observation)];
            }
        });
    });
};
exports.inspectGhidraInstallation = inspectGhidraInstallation;
var availableInstallation = function (coordinates, observation) {
    var _a;
    var providerVersion = (_a = coordinates.properties) === null || _a === void 0 ? void 0 : _a.providerVersion;
    if (coordinates.installDir === null ||
        coordinates.applicationPropertiesPath === null ||
        coordinates.analyzeHeadlessPath === null ||
        providerVersion === null ||
        providerVersion === undefined ||
        coordinates.java === undefined)
        throw new TypeError("Passing Ghidra installation checks produced incomplete coordinates");
    return __assign(__assign({ status: "available" }, observation), { installDir: coordinates.installDir, analyzeHeadlessPath: coordinates.analyzeHeadlessPath, applicationPropertiesPath: coordinates.applicationPropertiesPath, providerVersion: providerVersion, javaHome: coordinates.java.home, javaVersion: coordinates.java.version });
};
var installationCoordinates = function (options, platform, architecture, host) { return __awaiter(void 0, void 0, void 0, function () {
    var path, installDir, applicationPropertiesPath, analyzeHeadlessPath, decompilerPlatform, decompilerExecutable, nativeDecompilerPath, properties, _a, nativeDecompilerHeader, _b, javaCommand, javaProbe, _c;
    var _d, _e, _f, _g, _h;
    return __generator(this, function (_j) {
        switch (_j.label) {
            case 0:
                path = platform === "win32" ? node_path_1.win32 : node_path_1.posix;
                installDir = (_f = (_d = options.installDir) !== null && _d !== void 0 ? _d : (_e = host.discoverInstallDirOnPath) === null || _e === void 0 ? void 0 : _e.call(host, options.environment, platform)) !== null && _f !== void 0 ? _f : null;
                applicationPropertiesPath = installDir === null
                    ? null
                    : path.join(installDir, "Ghidra", "application.properties");
                analyzeHeadlessPath = installDir === null
                    ? null
                    : path.join(installDir, "support", platform === "win32" ? "analyzeHeadless.bat" : "analyzeHeadless");
                decompilerPlatform = (_g = NATIVE_PLATFORMS[platform]) === null || _g === void 0 ? void 0 : _g[architecture];
                decompilerExecutable = platform === "win32" ? "decompile.exe" : "decompile";
                nativeDecompilerPath = installDir === null || decompilerPlatform === undefined
                    ? null
                    : ((_h = [
                        path.join(installDir, "Ghidra", "Features", "Decompiler", "os", decompilerPlatform, decompilerExecutable),
                        path.join(installDir, "Ghidra", "Features", "Decompiler", "build", "os", decompilerPlatform, decompilerExecutable),
                    ].find(function (candidate) { return host.executable(candidate); })) !== null && _h !== void 0 ? _h : null);
                if (!(applicationPropertiesPath === null)) return [3 /*break*/, 1];
                _a = undefined;
                return [3 /*break*/, 3];
            case 1: return [4 /*yield*/, host.readText(applicationPropertiesPath, __assign({ resourceOwner: options.resourceOwner }, (options.signal === undefined ? {} : { signal: options.signal })))];
            case 2:
                _a = _j.sent();
                _j.label = 3;
            case 3:
                properties = _a;
                if (!(nativeDecompilerPath === null || host.executableHeader === undefined)) return [3 /*break*/, 4];
                _b = (0, result_js_1.ok)(undefined);
                return [3 /*break*/, 6];
            case 4: return [4 /*yield*/, host.executableHeader(nativeDecompilerPath, __assign({ resourceOwner: options.resourceOwner }, (options.signal === undefined ? {} : { signal: options.signal })))];
            case 5:
                _b = _j.sent();
                _j.label = 6;
            case 6:
                nativeDecompilerHeader = _b;
                if (!nativeDecompilerHeader.ok &&
                    (nativeDecompilerHeader.error instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
                        nativeDecompilerHeader.error.cleanupIncomplete))
                    throw nativeDecompilerHeader.error;
                javaCommand = (function () {
                    var _a, _b;
                    if (options.javaHome !== undefined)
                        return path.join(options.javaHome, "bin", platform === "win32" ? "java.exe" : "java");
                    if (platform !== "darwin")
                        return platform === "win32" ? "java.exe" : "java";
                    // Check the caller's PATH, never a file named java in the working directory.
                    var javaOnPath = (_a = options.environment.PATH) === null || _a === void 0 ? void 0 : _a.split(":").some(function (directory) {
                        return path.isAbsolute(directory) &&
                            host.executable(path.join(directory, "java"));
                    });
                    if (javaOnPath)
                        return "java";
                    // Prefer the Homebrew prefix matching the process architecture.
                    var prefixes = architecture === "arm64"
                        ? ["/opt/homebrew", "/usr/local"]
                        : ["/usr/local", "/opt/homebrew"];
                    return ((_b = prefixes
                        .map(function (prefix) {
                        return path.join(prefix, "opt/openjdk/libexec/openjdk.jdk/Contents/Home/bin/java");
                    })
                        .find(function (candidate) { return host.executable(candidate); })) !== null && _b !== void 0 ? _b : "java");
                })();
                if (!(options.javaHome === undefined || path.isAbsolute(options.javaHome))) return [3 /*break*/, 8];
                return [4 /*yield*/, host.probeJava(javaCommand, (0, exports.ghidraJavaEnvironment)(options.javaHome, options.environment, platform), __assign({ resourceOwner: options.resourceOwner }, (options.signal === undefined ? {} : { signal: options.signal })))];
            case 7:
                _c = _j.sent();
                return [3 /*break*/, 9];
            case 8:
                _c = undefined;
                _j.label = 9;
            case 9:
                javaProbe = _c;
                if (javaProbe !== undefined &&
                    !javaProbe.ok &&
                    javaProbe.error instanceof analysisErrorBase_js_1.AnalysisError)
                    throw javaProbe.error;
                return [2 /*return*/, {
                        installDir: installDir,
                        applicationPropertiesPath: applicationPropertiesPath,
                        analyzeHeadlessPath: analyzeHeadlessPath,
                        nativeDecompilerPath: nativeDecompilerPath,
                        nativeDecompilerHeader: nativeDecompilerHeader,
                        properties: properties === undefined
                            ? undefined
                            : (0, GhidraInstallationPolicy_js_1.ghidraApplicationProperties)(properties),
                        javaCommand: javaCommand,
                        java: (javaProbe === null || javaProbe === void 0 ? void 0 : javaProbe.ok) === true ? javaProbe.value : undefined,
                        javaProbeFailure: javaProbe !== undefined &&
                            !javaProbe.ok &&
                            !(javaProbe.error instanceof analysisErrorBase_js_1.AnalysisError)
                            ? javaProbe.error
                            : undefined,
                    }];
        }
    });
}); };
var installationChecks = function (_a) {
    var _b, _c, _d;
    var coordinates = _a.coordinates, platform = _a.platform, architecture = _a.architecture, javaHome = _a.javaHome, host = _a.host;
    return [
        configurationCheck(coordinates.installDir, javaHome, platform),
        installationCheck({
            name: "platform",
            passed: NATIVE_PLATFORMS[platform] !== undefined,
            code: "unsupported_host",
            detail: platform,
            remediation: "Use Linux or macOS x64/arm64, or Windows x64 with matching native Ghidra tools. On Android, Ghidra's native decompiler is unavailable; use JADX or apktool instead.",
        }),
        installationCheck({
            name: "architecture",
            passed: ((_b = NATIVE_PLATFORMS[platform]) === null || _b === void 0 ? void 0 : _b[architecture]) !== undefined,
            code: "unsupported_host",
            detail: architecture,
            remediation: "Use x64/arm64 on Linux or macOS, or x64 on Windows.",
        }),
        installationCheck({
            name: "installation",
            passed: coordinates.properties !== undefined,
            code: "executable_missing",
            detail: (_c = coordinates.applicationPropertiesPath) !== null && _c !== void 0 ? _c : "Ghidra application properties unavailable",
            remediation: "Point GHIDRA_INSTALL_DIR at the root of an extracted official Ghidra release.",
        }),
        versionCheck(coordinates.properties),
        installationCheck({
            name: "headless",
            passed: coordinates.analyzeHeadlessPath !== null &&
                host.executable(coordinates.analyzeHeadlessPath),
            code: "executable_missing",
            detail: (_d = coordinates.analyzeHeadlessPath) !== null && _d !== void 0 ? _d : "analyzeHeadless unavailable",
            remediation: "Restore support/analyzeHeadless or support/analyzeHeadless.bat from the official Ghidra release.",
        }),
        nativeDecompilerCheck({ coordinates: coordinates, platform: platform, architecture: architecture }),
        javaCheck(coordinates.java, coordinates.javaCommand, javaHome, coordinates.properties, platform, coordinates.javaProbeFailure),
    ];
};
/**
 * REA's configuration parser, and so the MCP server and analysis, accept only
 * absolute paths; a relative one that happens to resolve here must not pass.
 */
var configurationCheck = function (installDir, javaHome, platform) {
    var isAbsolute = (platform === "win32" ? node_path_1.win32 : node_path_1.posix).isAbsolute;
    var relative = __spreadArray(__spreadArray([], (installDir !== null && !isAbsolute(installDir)
        ? ["GHIDRA_INSTALL_DIR"]
        : []), true), (javaHome !== undefined && !isAbsolute(javaHome) ? ["JAVA_HOME"] : []), true);
    if (installDir === null || relative.length === 0)
        return installationCheck({
            name: "configuration",
            passed: installDir !== null,
            code: "not_configured",
            detail: installDir !== null && installDir !== void 0 ? installDir : "GHIDRA_INSTALL_DIR is not set",
            remediation: "Set GHIDRA_INSTALL_DIR to an extracted Ghidra ".concat((0, GhidraReleasePolicy_js_1.ghidraReleaseLine)(), " release directory."),
        });
    var settings = relative.join(" and ");
    return installationCheck({
        name: "configuration",
        passed: false,
        code: "not_configured",
        detail: "".concat(settings, " must be absolute"),
        remediation: "Set ".concat(settings, " to ").concat(relative.length === 1 ? "an absolute path" : "absolute paths", ". REA's analysis and MCP server reject relative paths even when they resolve from the current directory."),
    });
};
/** Project an installation probe into caller-visible, bounded diagnostics. */
var ghidraInstallationDiagnostics = function (inspection) {
    var _a, _b, _c;
    return (__assign(__assign(__assign(__assign({ install_dir: inspection.installDir, analyze_headless_path: inspection.analyzeHeadlessPath, native_decompiler_path: inspection.nativeDecompilerPath }, (inspection.nativeDecompilerHeaderFailure === undefined
        ? {}
        : {
            native_decompiler_header_failure: (0, analysisErrorProjection_js_1.projectAnalysisError)(inspection.nativeDecompilerHeaderFailure),
        })), { application_properties_path: inspection.applicationPropertiesPath, provider_version: inspection.providerVersion, java_command: inspection.javaCommand }), (inspection.javaProbeFailure === undefined
        ? {}
        : {
            java_probe_failure: __assign(__assign(__assign(__assign(__assign({ code: inspection.javaProbeFailure.code }, (inspection.javaProbeFailure.processErrorCode === undefined
                ? {}
                : {
                    process_error_code: inspection.javaProbeFailure.processErrorCode,
                })), { detail: inspection.javaProbeFailure.detail }), (inspection.javaProbeFailure.cancellation === undefined
                ? {}
                : { cancellation_observed: true })), (inspection.javaProbeFailure.properties === undefined
                ? {}
                : { properties: __assign({}, inspection.javaProbeFailure.properties) })), (inspection.javaProbeFailure.output === undefined
                ? {}
                : { output: __assign({}, inspection.javaProbeFailure.output) })),
        })), { java_home: inspection.javaHome, java_version: inspection.javaVersion, java_vm_name: (_a = inspection.javaVmName) !== null && _a !== void 0 ? _a : null, java_os_arch: (_b = inspection.javaOsArch) !== null && _b !== void 0 ? _b : null, java_os_name: (_c = inspection.javaOsName) !== null && _c !== void 0 ? _c : null, platform: inspection.platform, architecture: inspection.architecture, checks: inspection.checks.map(function (check) { return ({
            name: check.name,
            ok: check.status === "passed",
            code: check.status === "failed" ? check.code : null,
            detail: check.detail,
        }); }) }));
};
exports.ghidraInstallationDiagnostics = ghidraInstallationDiagnostics;
/** Environment that makes an explicitly selected JDK win over PATH discovery. */
var ghidraJavaEnvironment = function (javaHome, environment, platform) {
    var _a;
    if (platform === void 0) { platform = process.platform; }
    var selectedEnvironment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment, platform);
    var boundedEnvironment = __assign(__assign({}, selectedEnvironment), { _JAVA_OPTIONS: "", JAVA_TOOL_OPTIONS: "", JDK_JAVA_OPTIONS: "", GHIDRA_JAVA_OPTIONS: "" });
    return javaHome === undefined
        ? boundedEnvironment
        : __assign(__assign({}, boundedEnvironment), { JAVA_HOME: javaHome, PATH: "".concat((platform === "win32" ? node_path_1.win32 : node_path_1.posix).join(javaHome, "bin")).concat(platform === "win32" ? node_path_1.win32.delimiter : node_path_1.posix.delimiter).concat((_a = selectedEnvironment.PATH) !== null && _a !== void 0 ? _a : "") });
};
exports.ghidraJavaEnvironment = ghidraJavaEnvironment;
var installationCheck = function (options) {
    return options.passed
        ? {
            status: "passed",
            name: options.name,
            detail: options.detail,
        }
        : {
            status: "failed",
            name: options.name,
            code: options.code,
            detail: options.detail,
            remediation: options.remediation,
        };
};
/** Require a present native decompiler without positively incompatible bytes. */
var nativeDecompilerCheck = function (_a) {
    var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
    var coordinates = _a.coordinates, platform = _a.platform, architecture = _a.architecture;
    var path = coordinates.nativeDecompilerPath;
    var compatibility = path === null
        ? undefined
        : !coordinates.nativeDecompilerHeader.ok
            ? {
                status: "unknown",
                detail: "".concat(path, " header is unknown: ").concat(coordinates.nativeDecompilerHeader.error.message),
            }
            : assessNativeDecompiler(path, platform, architecture, coordinates.nativeDecompilerHeader.value);
    // Ghidra resolves its native decompiler directory from the JVM's os.arch,
    // not the host process architecture. A JDK running under emulation (for
    // example x86_64 under Rosetta on Apple silicon) selects a directory that
    // was never validated, so every analysis fails after a passing doctor.
    // Ghidra resolves the OS directory from the JVM os.name/os.arch pair, so a
    // JVM reporting a non-host os.name (for example through -Dos.name=Windows)
    // selects a different OS directory even when os.arch matches.
    var osArch = (_f = (_c = (_b = coordinates.java) === null || _b === void 0 ? void 0 : _b.osArch) !== null && _c !== void 0 ? _c : (_e = (_d = coordinates.javaProbeFailure) === null || _d === void 0 ? void 0 : _d.properties) === null || _e === void 0 ? void 0 : _e.osArch) !== null && _f !== void 0 ? _f : undefined;
    var osName = (_l = (_h = (_g = coordinates.java) === null || _g === void 0 ? void 0 : _g.osName) !== null && _h !== void 0 ? _h : (_k = (_j = coordinates.javaProbeFailure) === null || _j === void 0 ? void 0 : _j.properties) === null || _k === void 0 ? void 0 : _k.osName) !== null && _l !== void 0 ? _l : undefined;
    var selectedDirectory = jvmOsArchNativeDirectory(platform, osArch);
    var validatedDirectory = (_m = NATIVE_PLATFORMS[platform]) === null || _m === void 0 ? void 0 : _m[architecture];
    // Without a JVM observation the java check reports the missing runtime;
    // the decompiler directory cannot be selected, so this check defers to it.
    if (coordinates.java !== undefined) {
        if (selectedDirectory === undefined)
            return installationCheck({
                name: "native_decompiler",
                passed: false,
                code: "executable_missing",
                detail: osArch === undefined
                    ? "The Java probe did not report os.arch; the JVM-selected native decompiler directory is unknown and cannot be matched to the validated host directory"
                    : "JVM reports unrecognized os.arch=".concat(osArch, "; its selected native decompiler directory is unknown and cannot be matched to the validated host directory"),
                remediation: "Point JAVA_HOME at a JDK whose reported architecture maps to the validated Ghidra decompiler (".concat(validatedDirectory !== null && validatedDirectory !== void 0 ? validatedDirectory : "unsupported host", "). REA does not build or install native tools."),
            });
        if (validatedDirectory !== undefined &&
            selectedDirectory !== validatedDirectory &&
            path !== null)
            return installationCheck({
                name: "native_decompiler",
                passed: false,
                code: "executable_missing",
                detail: "JVM reports os.arch=".concat(osArch, ", so Ghidra selects its native decompiler from os/").concat(selectedDirectory, ", but the validated decompiler targets ").concat(validatedDirectory, " (host ").concat(platform, "/").concat(architecture, ")"),
                remediation: "Point JAVA_HOME at a JDK whose architecture matches the built decompiler (".concat(validatedDirectory, "). REA does not build or install native tools."),
            });
        if (osName === undefined)
            return installationCheck({
                name: "native_decompiler",
                passed: false,
                code: "executable_missing",
                detail: "The Java probe did not report os.name; the JVM-selected native decompiler OS directory is unknown and cannot be matched to the validated host platform",
                remediation: "Point JAVA_HOME at a JDK whose reported operating system matches the host platform (".concat(platform, "). REA does not build or install native tools."),
            });
        if (!jvmOsNameMatchesPlatform(platform, osName) && path !== null)
            return installationCheck({
                name: "native_decompiler",
                passed: false,
                code: "executable_missing",
                detail: "JVM reports os.name=".concat(osName, ", which does not match the validated host platform ").concat(platform, " (host ").concat(platform, "/").concat(architecture, ")"),
                remediation: "Point JAVA_HOME at a JDK whose reported operating system matches the host platform (".concat(platform, "). REA does not build or install native tools."),
            });
    }
    return installationCheck({
        name: "native_decompiler",
        passed: path !== null && (compatibility === null || compatibility === void 0 ? void 0 : compatibility.status) !== "incompatible",
        code: "executable_missing",
        detail: (_o = compatibility === null || compatibility === void 0 ? void 0 : compatibility.detail) !== null && _o !== void 0 ? _o : "Matching native decompiler for ".concat(platform, "/").concat(architecture, " was not found"),
        remediation: (compatibility === null || compatibility === void 0 ? void 0 : compatibility.status) === "incompatible"
            ? compatibility.remediation
            : "Provide an executable Ghidra/Features/Decompiler/os/".concat((_q = (_p = NATIVE_PLATFORMS[platform]) === null || _p === void 0 ? void 0 : _p[architecture]) !== null && _q !== void 0 ? _q : "<platform>", "/").concat(platform === "win32" ? "decompile.exe" : "decompile", ", or its build/os equivalent. REA does not build or install native tools."),
    });
};
/**
 * Whether a JVM os.name value selects the host platform's native OS directory.
 * Unknown values never align with the validated host directory; admission
 * must not treat them as matching.
 */
var jvmOsNameMatchesPlatform = function (platform, osName) {
    var normalized = osName.toLowerCase();
    if (platform === "win32")
        return normalized.startsWith("windows");
    if (platform === "darwin")
        return normalized.startsWith("mac") || normalized.startsWith("darwin");
    if (platform === "linux")
        return normalized.startsWith("linux");
    return false;
};
/**
 * Map a JVM os.arch value to the Ghidra native directory that JVM selects.
 * Unknown values stay unknown; admission must not treat them as aligned with
 * the validated host directory.
 */
var jvmOsArchNativeDirectory = function (platform, osArch) {
    var _a;
    if (osArch === undefined)
        return undefined;
    var normalized = osArch.toLowerCase();
    var node = normalized === "x86_64" || normalized === "amd64" || normalized === "x64"
        ? "x64"
        : normalized === "aarch64" || normalized === "arm64"
            ? "arm64"
            : undefined;
    return node === undefined ? undefined : (_a = NATIVE_PLATFORMS[platform]) === null || _a === void 0 ? void 0 : _a[node];
};
var versionCheck = function (properties) {
    var raw = properties === null || properties === void 0 ? void 0 : properties.providerVersion;
    var parseError = properties === null || properties === void 0 ? void 0 : properties.parseError;
    return installationCheck({
        name: "version",
        passed: parseError == null && (0, GhidraReleasePolicy_js_1.ghidraReleaseAccepted)(raw),
        code: parseError != null
            ? "version_unresolved"
            : (0, GhidraReleasePolicy_js_1.ghidraReleaseCompatibility)(raw).status === "unsupported"
                ? "unsupported_version"
                : "version_unresolved",
        detail: parseError == null
            ? (0, GhidraReleasePolicy_js_1.ghidraVersionDetail)(raw)
            : "application.properties could not be parsed: ".concat(parseError),
        remediation: "Install a Ghidra ".concat((0, GhidraReleasePolicy_js_1.ghidraReleaseLine)(), " release (verified with ").concat(GhidraReleasePolicy_js_1.SUPPORTED_GHIDRA_VERSION, "), or update REA for another Ghidra line."),
    });
};
var javaCheck = function (observation, command, configuredHome, properties, platform, failure) {
    var _a, _b, _c;
    var requirement = (0, GhidraInstallationPolicy_js_1.ghidraJavaRequirement)(properties);
    var range = (0, GhidraInstallationPolicy_js_1.ghidraJavaRangeLabel)(requirement);
    var supported = observation !== undefined &&
        (0, GhidraInstallationPolicy_js_1.ghidraJavaMajorAccepted)(observation.major, requirement) &&
        observation.bits === 64 &&
        observation.runtime === "jdk";
    var bitness = observation === undefined
        ? undefined
        : observation.bits === null
            ? "bitness unknown".concat(observation.unparsedBits === undefined ? "" : " (sun.arch.data.model = ".concat(JSON.stringify(observation.unparsedBits), ")"))
            : "".concat(String(observation.bits), "-bit");
    var knownMismatch = observation !== undefined &&
        (!(0, GhidraInstallationPolicy_js_1.ghidraJavaMajorAccepted)(observation.major, requirement) ||
            (observation.bits !== null && observation.bits !== 64) ||
            observation.runtime !== "jdk");
    var detail = observation === undefined
        ? requirement.unresolved === null
            ? ((_a = failure === null || failure === void 0 ? void 0 : failure.detail) !== null && _a !== void 0 ? _a : "".concat(command, ": Java probe was not attempted"))
            : "".concat((_b = failure === null || failure === void 0 ? void 0 : failure.detail) !== null && _b !== void 0 ? _b : command, "; ").concat(requirement.unresolved)
        : "".concat(observation.version, "; ").concat(bitness, "; ").concat(observation.runtime === "jdk" ? "JDK" : "runtime only", "; ").concat(observation.home, "; accepted ").concat(range);
    return installationCheck({
        name: "java",
        passed: supported,
        code: requirement.unresolved !== null
            ? "version_unresolved"
            : observation === undefined
                ? ((_c = failure === null || failure === void 0 ? void 0 : failure.code) !== null && _c !== void 0 ? _c : "version_unresolved")
                : knownMismatch
                    ? "unsupported_version"
                    : "version_unresolved",
        detail: detail,
        remediation: javaRemediation(requirement, configuredHome, range, platform),
    });
};
var javaRemediation = function (requirement, configuredHome, range, platform) {
    if (requirement.unresolved !== null)
        return "The Ghidra installation's Java bounds could not be read (".concat(requirement.unresolved, "). Install a 64-bit full JDK inside the declared application.java.min and application.java.max.");
    return configuredHome === undefined
        ? "Select ".concat(range, " on PATH, or set JAVA_HOME to its installation root before starting REA.").concat(platform === "darwin" ? " Homebrew OpenJDK can be keg-only: set JAVA_HOME to the selected formula's libexec/openjdk.jdk/Contents/Home (for example /opt/homebrew/opt/openjdk/libexec/openjdk.jdk/Contents/Home or /usr/local/opt/openjdk/libexec/openjdk.jdk/Contents/Home). The installed JDK must satisfy the declared Ghidra Java bounds." : "")
        : "Update JAVA_HOME to the root of ".concat(range, " installation.");
};
var systemGhidraInstallationHost = function () { return ({
    readText: GhidraInstallationProperties_js_1.readGhidraInstallationProperties,
    executableHeader: GhidraExecutableHeader_js_1.readGhidraExecutableHeader,
    executable: function (path) {
        try {
            (0, node_fs_2.accessSync)(path, node_fs_1.constants.X_OK);
            return (0, node_fs_2.statSync)(path).isFile();
        }
        catch (cause) {
            // best-effort cleanup: optional executable probing; failure means missing.
            void cause;
            return false;
        }
    },
    probeJava: GhidraJavaProbe_js_1.probeGhidraJava,
    discoverInstallDirOnPath: exports.discoverGhidraInstallationOnPath,
}); };
exports.systemGhidraInstallationHost = systemGhidraInstallationHost;
/** Find a PATH launcher whose real target is inside a complete Ghidra tree. */
var discoverGhidraInstallationOnPath = function (environment, platform) {
    if (platform !== process.platform)
        return undefined;
    var path = platform === "win32" ? node_path_1.win32 : node_path_1.posix;
    var pathValue = environment.PATH;
    if (pathValue === undefined || pathValue.length === 0)
        return undefined;
    var launchers = platform === "win32"
        ? ["ghidra.bat", "ghidraRun.bat", "ghidra.exe", "ghidraRun.exe"]
        : ["ghidra", "ghidraRun"];
    for (var _i = 0, _a = pathValue.split(node_path_1.delimiter); _i < _a.length; _i++) {
        var directory = _a[_i];
        if (directory.length === 0)
            continue;
        for (var _b = 0, launchers_1 = launchers; _b < launchers_1.length; _b++) {
            var launcher = launchers_1[_b];
            var resolved = void 0;
            try {
                var candidate = path.resolve(directory, launcher);
                if (!executablePath(candidate))
                    continue;
                resolved = (0, node_fs_2.realpathSync)(candidate);
            }
            catch (cause) {
                void cause;
                continue;
            }
            var root = (0, node_path_1.dirname)(resolved);
            var properties = path.join(root, "Ghidra", "application.properties");
            var headless = path.join(root, "support", platform === "win32" ? "analyzeHeadless.bat" : "analyzeHeadless");
            try {
                if ((0, node_fs_2.statSync)(properties).isFile() && executablePath(headless))
                    return root;
            }
            catch (cause) {
                void cause;
            }
        }
    }
    return undefined;
};
exports.discoverGhidraInstallationOnPath = discoverGhidraInstallationOnPath;
var executablePath = function (path) {
    try {
        (0, node_fs_2.accessSync)(path, node_fs_1.constants.X_OK);
        return (0, node_fs_2.statSync)(path).isFile();
    }
    catch (cause) {
        // best-effort cleanup: optional executable probing; failure means missing.
        void cause;
        return false;
    }
};
