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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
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
exports.validateJadxConfiguration = exports.resolveJadxConfigurationInputs = exports.resolveJadxOperationTimeout = exports.inspectJadxAvailability = exports.projectJadxFailureOutcome = exports.JADX_FAILURE_KINDS = void 0;
var node_fs_1 = require("node:fs");
var hostPlatform_js_1 = require("../platform/hostPlatform.js");
var androidToolchain_js_1 = require("../platform/androidToolchain.js");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var WindowsAuthority_js_1 = require("../process/WindowsAuthority.js");
var WindowsNativeLoader_js_1 = require("../windows/WindowsNativeLoader.js");
var providerStartupTimeout_js_1 = require("../config/providerStartupTimeout.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var ZipArtifactReader_js_1 = require("../artifacts/ZipArtifactReader.js");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var JadxRelease_js_1 = require("./JadxRelease.js");
var JAVA_MODULE_LISTING_TIMEOUT_MS = 10000;
var JAVA_MODULE_LISTING_MAX_OUTPUT_BYTES = 1024 * 1024;
// Bound ZIP metadata allocation during discovery. The audited 0.7.1 JAR's
// central directory occupies 2,294,350 bytes; class bodies are not read here.
var JAR_METADATA_READ_MAX_BYTES = 8 * 1024 * 1024;
/** Runtime mirror of JadxFailureKind for validating the loose diagnostics tag. */
exports.JADX_FAILURE_KINDS = [
    "windows_native_artifact",
    "windows_native_runtime",
    "java_runtime",
    "java_home",
    "jvm_options",
    "operation_timeout",
    "jar",
    "java_probe",
    "unsupported_host",
];
/**
 * Project the boundary-owned remediation and classification for a failure
 * kind. A null kind (missing or corrupt tag) keeps JAR guidance, matching
 * the previous fallthrough for unclassified failures.
 */
var projectJadxFailureOutcome = function (kind, configured) {
    var drift = configured ? "config_drift" : "missing_analysis_engine";
    switch (kind) {
        case "windows_native_artifact":
            return {
                remediation: JadxRelease_js_1.JADX_WINDOWS_NATIVE_REMEDIATION,
                classification: "missing_dependency",
            };
        case "windows_native_runtime":
            return {
                remediation: JadxRelease_js_1.JADX_WINDOWS_NATIVE_REMEDIATION,
                classification: "runtime_failure",
            };
        case "java_runtime":
            return {
                remediation: JadxRelease_js_1.JADX_JAVA_RUNTIME_REMEDIATION,
                classification: "missing_dependency",
            };
        case "java_home":
            return {
                remediation: JadxRelease_js_1.JADX_JAVA_RUNTIME_REMEDIATION,
                classification: drift,
            };
        case "jvm_options":
            return {
                remediation: JadxRelease_js_1.JADX_JVM_OPTIONS_REMEDIATION,
                classification: drift,
            };
        case "operation_timeout":
            return {
                remediation: JadxRelease_js_1.JADX_OPERATION_TIMEOUT_REMEDIATION,
                classification: drift,
            };
        case "jar":
            return {
                remediation: JadxRelease_js_1.JADX_JAR_CONFIGURATION_REMEDIATION,
                classification: drift,
            };
        case "java_probe":
            return {
                remediation: JadxRelease_js_1.JADX_JAVA_PROBE_REMEDIATION,
                classification: drift,
            };
        case "unsupported_host":
            return {
                remediation: JadxRelease_js_1.JADX_UNSUPPORTED_HOST_REMEDIATION,
                classification: "unsupported_host",
            };
        case null:
            return {
                remediation: JadxRelease_js_1.JADX_JAR_CONFIGURATION_REMEDIATION,
                classification: drift,
            };
    }
};
exports.projectJadxFailureOutcome = projectJadxFailureOutcome;
var JadxConfigurationFailure = /** @class */ (function (_super) {
    __extends(JadxConfigurationFailure, _super);
    function JadxConfigurationFailure(code, message, diagnostics, kind, options) {
        var _this = _super.call(this, message, options) || this;
        _this.code = code;
        _this.diagnostics = diagnostics;
        _this.kind = kind;
        return _this;
    }
    return JadxConfigurationFailure;
}(Error));
/** Inspect the same JAR and Java prerequisites that gate actual execution. */
var inspectJadxAvailability = function (environment, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var operationTimeoutMs, configuration, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                operationTimeoutMs = readOperationTimeout(environment);
                return [4 /*yield*/, readJadxConfigurationInputs(environment, signal)];
            case 1:
                configuration = _a.sent();
                return [4 /*yield*/, validateJadxConfigurationContents(configuration, environment, signal)];
            case 2:
                _a.sent();
                return [2 /*return*/, {
                        status: "available",
                        code: null,
                        reason: null,
                        diagnostics: {
                            configured: true,
                            java_executable: configuration.java,
                            jdk_compiler: true,
                            jar_path: configuration.jar,
                            operation_timeout_ms: operationTimeoutMs,
                        },
                    }];
            case 3:
                cause_1 = _a.sent();
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw cause_1;
                if (cause_1 instanceof JadxConfigurationFailure)
                    return [2 /*return*/, {
                            status: "unavailable",
                            code: cause_1.code,
                            reason: cause_1.message,
                            diagnostics: __assign(__assign({}, cause_1.diagnostics), { failure_kind: cause_1.kind }),
                        }];
                throw cause_1;
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.inspectJadxAvailability = inspectJadxAvailability;
/**
 * Resolve the whole-operation deadline before any admission work starts, so
 * one value bounds the provider operation and each upstream call.
 */
var resolveJadxOperationTimeout = function (environment, operation) {
    try {
        return (0, result_js_1.ok)(readOperationTimeout(environment));
    }
    catch (cause) {
        if (!(cause instanceof JadxConfigurationFailure))
            throw cause;
        return (0, result_js_1.err)(projectConfigurationFailure(operation, cause));
    }
};
exports.resolveJadxOperationTimeout = resolveJadxOperationTimeout;
/** Resolve caller-selected paths and JVM options without probing their contents. */
var resolveJadxConfigurationInputs = function (environment, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, readJadxConfigurationInputs(environment, signal)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_2 = _a.sent();
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw cause_2;
                if (!(cause_2 instanceof JadxConfigurationFailure))
                    throw cause_2;
                throw projectConfigurationFailure(operation, cause_2);
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.resolveJadxConfigurationInputs = resolveJadxConfigurationInputs;
/** Probe Java and archive prerequisites before starting a new engine session. */
var validateJadxConfiguration = function (configuration, environment, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, validateJadxConfigurationContents(configuration, environment, signal)];
            case 1:
                _a.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_3 = _a.sent();
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw cause_3;
                if (!(cause_3 instanceof JadxConfigurationFailure))
                    throw cause_3;
                throw projectConfigurationFailure(operation, cause_3);
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.validateJadxConfiguration = validateJadxConfiguration;
var readJadxConfigurationInputs = function (environment, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var jar, java;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                requireSupportedHost();
                return [4 /*yield*/, resolveJar(environment)];
            case 1:
                jar = _a.sent();
                return [4 /*yield*/, resolveJava(environment, signal)];
            case 2:
                java = _a.sent();
                return [4 /*yield*/, requireJavaHomeExecutable(environment.JAVA_HOME, java)];
            case 3:
                _a.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [2 /*return*/, { jar: jar, java: java, jvmArguments: resolveJvmArguments(environment) }];
        }
    });
}); };
var validateJadxConfigurationContents = function (configuration, environment, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [4 /*yield*/, inspectJavaRuntime(configuration.java, environment, signal)];
            case 1:
                _a.sent();
                return [4 /*yield*/, requireEngineArchive(configuration.jar, signal)];
            case 2:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
var projectConfigurationFailure = function (operation, cause) {
    var output = cause.diagnostics;
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("jadx", operation, cause.message, __assign({ cause: cause, userMessage: cause.message }, (typeof output.stdout === "string" && typeof output.stderr === "string"
        ? {
            capturedOutput: {
                stdout: output.stdout,
                stderr: output.stderr,
                truncated: output.output_truncated === true,
            },
        }
        : {})));
};
var requireEngineArchive = function (jar, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var missing, reader, _a, _b, _c, entry, e_1_1, cause_4, reason;
    var _d, e_1, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                missing = new Set([
                    "com/atxx/jhmcp/JadxSession.class",
                    "com/atxx/jhmcp/SessionHolder.class",
                    "jadx/api/JadxDecompiler.class",
                    "com/google/gson/Gson.class",
                    "io/modelcontextprotocol/kotlin/sdk/server/Server.class",
                ]);
                reader = new ZipArtifactReader_js_1.ZipArtifactReader(jar, "zip", JAR_METADATA_READ_MAX_BYTES);
                _g.label = 1;
            case 1:
                _g.trys.push([1, 14, 15, 17]);
                _g.label = 2;
            case 2:
                _g.trys.push([2, 7, 8, 13]);
                _a = true, _b = __asyncValues(reader.entries(signal));
                _g.label = 3;
            case 3: return [4 /*yield*/, _b.next()];
            case 4:
                if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 6];
                _f = _c.value;
                _a = false;
                entry = _f;
                if (entry.kind === "file" && !entry.encrypted)
                    missing.delete(entry.path);
                if (missing.size === 0)
                    return [2 /*return*/];
                _g.label = 5;
            case 5:
                _a = true;
                return [3 /*break*/, 3];
            case 6: return [3 /*break*/, 13];
            case 7:
                e_1_1 = _g.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 13];
            case 8:
                _g.trys.push([8, , 11, 12]);
                if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 10];
                return [4 /*yield*/, _e.call(_b)];
            case 9:
                _g.sent();
                _g.label = 10;
            case 10: return [3 /*break*/, 12];
            case 11:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 12: return [7 /*endfinally*/];
            case 13: return [3 /*break*/, 17];
            case 14:
                cause_4 = _g.sent();
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw cause_4;
                reason = cause_4 instanceof Error ? cause_4.message : String(cause_4);
                throw configurationFailure("version_unresolved", "Cannot inspect REA_JADX_MCP_JAR ".concat(jar, " as a Java archive: ").concat(reason, ". ").concat(JadxRelease_js_1.JADX_JAR_CONFIGURATION_REMEDIATION), {
                    jar_path: jar,
                    phase: "jar-inspection",
                    archive_error: reason,
                    maximum_metadata_read_bytes: JAR_METADATA_READ_MAX_BYTES,
                }, "jar", cause_4);
            case 15: return [4 /*yield*/, reader.close()];
            case 16:
                _g.sent();
                return [7 /*endfinally*/];
            case 17: throw configurationFailure("unsupported_version", "REA_JADX_MCP_JAR ".concat(jar, " does not contain the required metadata bridge classes: ").concat(__spreadArray([], missing, true).join(", "), ". ").concat(JadxRelease_js_1.JADX_JAR_CONFIGURATION_REMEDIATION), { jar_path: jar, phase: "jar-inspection", missing_classes: __spreadArray([], missing, true) }, "jar");
        }
    });
}); };
var requireSupportedHost = function () {
    if (process.platform === "linux" ||
        process.platform === "darwin" ||
        (0, hostPlatform_js_1.isAndroidHost)())
        return;
    if (process.platform === "win32" && process.arch === "x64") {
        var loaded = (0, WindowsNativeLoader_js_1.systemWindowsNativeAuthority)();
        if (loaded.available) {
            if (loaded.authority.inspection.protocolStdin === true)
                return;
            throw configurationFailure("runtime_missing", "The bundled Windows native artifact lacks owned protocol stdin; use a matching current Windows x64 REA package.", {
                platform: process.platform,
                architecture: process.arch,
                phase: "process-ownership",
                owned_protocol_stdin: false,
            }, "windows_native_artifact");
        }
        var readiness = (0, WindowsAuthority_js_1.inspectWindowsNativeReadiness)(process.platform, loaded);
        throw configurationFailure(readiness.available ? "runtime_unavailable" : readiness.code, readiness.available
            ? "Windows native readiness disagreed with the native loader result."
            : readiness.reason, __assign({ platform: process.platform, architecture: process.arch, phase: "process-ownership", owned_protocol_stdin: false }, (readiness.available
            ? {}
            : {
                failure_stage: readiness.failureStage,
                remediation: readiness.remediation,
            })), readiness.available
            ? "windows_native_runtime"
            : readiness.code === "unsupported_host"
                ? "unsupported_host"
                : readiness.code === "runtime_missing"
                    ? "windows_native_artifact"
                    : "windows_native_runtime");
    }
    throw configurationFailure("unsupported_host", "Android JADX subprocess ownership is unsupported on ".concat(process.platform, "/").concat(process.arch, "; use Linux, macOS, Windows x64, or Android arm64 with its bundled native controls."), { platform: process.platform, architecture: process.arch }, "unsupported_host");
};
var resolveJar = function (environment) { return __awaiter(void 0, void 0, void 0, function () {
    var jar, discovered, cause_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                jar = environment.REA_JADX_MCP_JAR;
                if ((jar === undefined || !(0, node_path_1.isAbsolute)(jar)) &&
                    (0, hostPlatform_js_1.isAndroidHost)()) {
                    discovered = (0, androidToolchain_js_1.findJadxJar)();
                    if (discovered !== undefined)
                        jar = discovered;
                }
                if (jar === undefined || !(0, node_path_1.isAbsolute)(jar))
                    throw configurationFailure("not_configured", JadxRelease_js_1.JADX_JAR_CONFIGURATION_REMEDIATION, { jar_configured: false }, "jar");
                _a.label = 1;
            case 1:
                _a.trys.push([1, 5, , 6]);
                return [4 /*yield*/, (0, promises_1.access)(jar, node_fs_1.constants.R_OK)];
            case 2:
                _a.sent();
                return [4 /*yield*/, (0, promises_1.stat)(jar)];
            case 3:
                if (!(_a.sent()).isFile())
                    throw configurationFailure("executable_missing", "REA_JADX_MCP_JAR is not a regular file: ".concat(jar), { jar_path: jar }, "jar");
                return [4 /*yield*/, (0, promises_1.realpath)(jar)];
            case 4: return [2 /*return*/, _a.sent()];
            case 5:
                cause_5 = _a.sent();
                if (cause_5 instanceof JadxConfigurationFailure)
                    throw cause_5;
                throw configurationFailure("executable_missing", "Cannot read REA_JADX_MCP_JAR ".concat(jar, ": ").concat(cause_5 instanceof Error ? cause_5.message : String(cause_5)), { jar_path: jar }, "jar", cause_5);
            case 6: return [2 /*return*/];
        }
    });
}); };
var resolveJava = function (environment, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var executable, path, _i, _a, directory, selected, candidate, cause_6;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                executable = process.platform === "win32" ? "java.exe" : "java";
                if (!(environment.JAVA_HOME === undefined)) return [3 /*break*/, 10];
                if (process.platform !== "win32")
                    return [2 /*return*/, executable];
                path = (_c = (_b = Object.entries(environment).find(function (_a) {
                    var key = _a[0];
                    return key.toLowerCase() === "path";
                })) === null || _b === void 0 ? void 0 : _b[1]) !== null && _c !== void 0 ? _c : "";
                _i = 0, _a = __spreadArray([process.cwd()], path.split(node_path_1.delimiter), true);
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 9];
                directory = _a[_i];
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                selected = directory.startsWith('"') && directory.endsWith('"')
                    ? directory.slice(1, -1)
                    : directory;
                candidate = (0, node_path_1.resolve)(selected, executable);
                _d.label = 2;
            case 2:
                _d.trys.push([2, 7, , 8]);
                return [4 /*yield*/, (0, promises_1.access)(candidate, node_fs_1.constants.R_OK | node_fs_1.constants.X_OK)];
            case 3:
                _d.sent();
                return [4 /*yield*/, (0, promises_1.stat)(candidate)];
            case 4:
                if (!(_d.sent()).isFile()) return [3 /*break*/, 6];
                return [4 /*yield*/, (0, promises_1.realpath)(candidate)];
            case 5: return [2 /*return*/, _d.sent()];
            case 6: return [3 /*break*/, 8];
            case 7:
                cause_6 = _d.sent();
                if (typeof cause_6 === "object" &&
                    cause_6 !== null &&
                    "code" in cause_6 &&
                    (cause_6.code === "ENOENT" || cause_6.code === "ENOTDIR"))
                    return [3 /*break*/, 8];
                throw configurationFailure("runtime_missing", "Cannot inspect selected Java executable ".concat(candidate, ": ").concat(errorText(cause_6)), { java_executable: candidate }, "java_runtime", cause_6);
            case 8:
                _i++;
                return [3 /*break*/, 1];
            case 9: throw configurationFailure("runtime_missing", "Cannot find java.exe on the selected Windows PATH. Select a full JDK with JAVA_HOME or PATH, then verify it with java --list-modules. REA does not install Java.", { java_executable: executable }, "java_runtime");
            case 10:
                if ((0, node_path_1.isAbsolute)(environment.JAVA_HOME))
                    return [2 /*return*/, (0, node_path_1.join)(environment.JAVA_HOME, "bin", executable)];
                throw configurationFailure("open_options_invalid", "JAVA_HOME must select an existing JDK by absolute path; omit it to use java on PATH.", { java_home: environment.JAVA_HOME }, "java_home");
        }
    });
}); };
var requireJavaHomeExecutable = function (javaHome, java) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (javaHome === undefined)
                    return [2 /*return*/];
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.access)(java, node_fs_1.constants.R_OK | node_fs_1.constants.X_OK)];
            case 2:
                _a.sent();
                return [4 /*yield*/, (0, promises_1.stat)(java)];
            case 3:
                if ((_a.sent()).isFile())
                    return [2 /*return*/];
                throw configurationFailure("runtime_missing", "JAVA_HOME java is not a regular file: ".concat(java), { java_executable: java }, "java_runtime");
            case 4:
                cause_7 = _a.sent();
                if (cause_7 instanceof JadxConfigurationFailure)
                    throw cause_7;
                throw configurationFailure("runtime_missing", "Cannot execute JAVA_HOME java ".concat(java, ": ").concat(cause_7 instanceof Error ? cause_7.message : String(cause_7)), { java_executable: java }, "java_runtime", cause_7);
            case 5: return [2 /*return*/];
        }
    });
}); };
var resolveJvmArguments = function (environment) {
    var result = [];
    result.push.apply(result, (0, hostPlatform_js_1.androidJvmArguments)());
    if ((0, hostPlatform_js_1.isAndroidHost)() &&
        environment.REA_JADX_HEAP_MIB === undefined) {
        var suggested = (0, hostPlatform_js_1.defaultAndroidJvmHeapMib)();
        if (suggested !== undefined) {
            result.push("-Xmx".concat(suggested, "m"));
        }
    }
    for (var _i = 0, _a = [
        ["REA_JADX_HEAP_MIB", "-Xmx", "m"],
        ["REA_JADX_ACTIVE_PROCESSOR_COUNT", "-XX:ActiveProcessorCount=", ""],
    ]; _i < _a.length; _i++) {
        var _b = _a[_i], name_1 = _b[0], prefix = _b[1], suffix = _b[2];
        var value = environment[name_1];
        if (value === undefined)
            continue;
        if (!/^[1-9]\d*$/u.test(value) || !Number.isSafeInteger(Number(value)))
            throw configurationFailure("open_options_invalid", "".concat(name_1, " must be a positive safe integer; received ").concat(value, "."), { setting: name_1, value: value }, "jvm_options");
        if (name_1 === "REA_JADX_ACTIVE_PROCESSOR_COUNT" &&
            Number(value) > 2147483647)
            throw configurationFailure("open_options_invalid", "".concat(name_1, " exceeds the JVM's signed 32-bit processor-count range."), { setting: name_1, value: value }, "jvm_options");
        result.push("".concat(prefix).concat(value).concat(suffix));
    }
    return result;
};
var readOperationTimeout = function (environment) {
    var value = environment.REA_JADX_OPERATION_TIMEOUT_MS;
    if (value === undefined)
        return JadxRelease_js_1.DEFAULT_JADX_OPERATION_TIMEOUT_MS;
    var parsed = providerStartupTimeout_js_1.providerStartupTimeoutSchema.safeParse(value);
    if (parsed.success)
        return parsed.data;
    throw configurationFailure("open_options_invalid", "REA_JADX_OPERATION_TIMEOUT_MS must be a decimal millisecond count from 1 to 2147483647; received ".concat(value, "."), { setting: "REA_JADX_OPERATION_TIMEOUT_MS", value: value }, "operation_timeout");
};
var inspectJavaRuntime = function (java, environment, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var stdout, stderr, cause_8, output, diagnostics, compiler, major;
    var _a;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _c.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)(java, ["--list-modules"], __assign({ env: __assign({}, environment), timeout: JAVA_MODULE_LISTING_TIMEOUT_MS, maxBuffer: JAVA_MODULE_LISTING_MAX_OUTPUT_BYTES }, (signal === undefined ? {} : { signal: signal })))];
            case 1:
                (_a = _c.sent(), stdout = _a.stdout, stderr = _a.stderr);
                return [3 /*break*/, 3];
            case 2:
                cause_8 = _c.sent();
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw cause_8;
                output = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause_8);
                if (output === undefined)
                    throw cause_8;
                diagnostics = {
                    java_executable: java,
                    phase: "module-inspection",
                    exit_code: typeof output.code === "number" ? output.code : null,
                    process_error_code: typeof output.code === "string" ? output.code : null,
                    signal: output.signal,
                    killed: output.killed,
                    stdout: output.stdout,
                    stderr: output.stderr,
                    output_truncated: output.outputTruncated,
                };
                if (output.outputTruncated)
                    throw configurationFailure("version_unresolved", "The selected Java launcher ".concat(java, " exceeded the ").concat(JAVA_MODULE_LISTING_MAX_OUTPUT_BYTES / (1024 * 1024), " MiB output budget while listing modules. REA retained partial output but could not establish compiler or version availability. Inspect the selected launcher for verbose or unbounded output; ") +
                        "java --list-modules should return a concise module listing.", __assign(__assign({}, diagnostics), { failure: "output_limit", output_limit_bytes: JAVA_MODULE_LISTING_MAX_OUTPUT_BYTES }), "java_probe", cause_8);
                if (output.killed)
                    throw configurationFailure("version_unresolved", "The selected Java launcher ".concat(java, " was terminated or did not finish the module-listing probe within ").concat(JAVA_MODULE_LISTING_TIMEOUT_MS / 1000, " seconds. Inspect the launcher and its startup responsiveness, then verify it returns compiler and version modules with java --list-modules."), __assign(__assign({}, diagnostics), { failure: "probe_terminated", deadline_ms: JAVA_MODULE_LISTING_TIMEOUT_MS }), "java_probe", cause_8);
                throw configurationFailure("runtime_missing", "Cannot inspect selected Java runtime ".concat(java, ": ").concat(output.stderr.trim() || errorText(cause_8), ". Select a full JDK including jdk.compiler via JAVA_HOME or PATH; verify it with java --list-modules."), diagnostics, "java_runtime", cause_8);
            case 3:
                compiler = /^jdk\.compiler(?:@|$)/mu.test(stdout);
                if (!compiler)
                    throw configurationFailure("runtime_missing", "Selected Java runtime ".concat(java, " does not provide jdk.compiler. Select a full JDK including jdk.compiler via JAVA_HOME or PATH; verify it with java --list-modules. A JRE cannot compile REA's source bridge."), {
                        java_executable: java,
                        phase: "module-inspection",
                        jdk_compiler: false,
                        stdout: stdout,
                        stderr: stderr,
                        output_truncated: false,
                    }, "java_runtime");
                major = (_b = /^java\.base@(\d+)(?:[.+_-]|$)/mu.exec(stdout)) === null || _b === void 0 ? void 0 : _b[1];
                if (major === undefined)
                    throw configurationFailure("version_unresolved", "The selected Java launcher ".concat(java, " did not report a parseable java.base version in its module listing. Inspect the launcher output and verify it with java --list-modules."), {
                        java_executable: java,
                        phase: "module-inspection",
                        jdk_compiler: true,
                        java_major: null,
                        stdout: stdout,
                        stderr: stderr,
                        output_truncated: false,
                    }, "java_probe");
                if (Number(major) < 17)
                    throw configurationFailure("unsupported_version", "Selected Java runtime ".concat(java, " must be JDK 17 or newer and include jdk.compiler; verify it with java --list-modules."), {
                        java_executable: java,
                        phase: "module-inspection",
                        jdk_compiler: true,
                        java_major: major !== null && major !== void 0 ? major : null,
                        stdout: stdout,
                        stderr: stderr,
                        output_truncated: false,
                    }, "java_runtime");
                return [2 /*return*/];
        }
    });
}); };
var configurationFailure = function (code, message, diagnostics, kind, cause) {
    return new JadxConfigurationFailure(code, message, diagnostics, kind, cause === undefined ? undefined : { cause: cause });
};
var errorText = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
