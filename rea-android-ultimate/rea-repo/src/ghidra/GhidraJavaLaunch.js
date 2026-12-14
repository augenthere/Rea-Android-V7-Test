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
exports.ghidraJavaLaunch = exports.GhidraLaunchSupportError = exports.GHIDRA_LAUNCH_SUPPORT_CAPTURE_BYTES = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var node_path_1 = require("node:path");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
exports.GHIDRA_LAUNCH_SUPPORT_CAPTURE_BYTES = 64 * 1024;
var GhidraLaunchSupportError = /** @class */ (function (_super) {
    __extends(GhidraLaunchSupportError, _super);
    function GhidraLaunchSupportError(phase, cause) {
        var _this = _super.call(this, "Ghidra LaunchSupport ".concat(phase, " failed"), { cause: cause }) || this;
        _this.name = "GhidraLaunchSupportError";
        _this.cancellation =
            cause instanceof ExecFileOutput_js_1.ExecFileOutputCancelledError
                ? { reason: cause.cause }
                : undefined;
        var outcome = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause);
        _this.outcome =
            outcome === undefined
                ? undefined
                : __assign(__assign({}, outcome), { killed: _this.cancellation === undefined ? outcome.killed : null, outputTruncated: _this.cancellation === undefined ? outcome.outputTruncated : null });
        return _this;
    }
    return GhidraLaunchSupportError;
}(Error));
exports.GhidraLaunchSupportError = GhidraLaunchSupportError;
/** JVM option environments remove quotes, including quotes inside an option. */
var jvmEnvironmentArguments = function (value) {
    var arguments_ = [];
    var argument = "";
    var quote;
    for (var _i = 0, value_1 = value; _i < value_1.length; _i++) {
        var character = value_1[_i];
        if (quote !== undefined) {
            if (character === quote)
                quote = undefined;
            else
                argument += character;
        }
        else if (character === "'" || character === '"')
            quote = character;
        else if (/\s/u.test(character)) {
            if (argument !== "")
                arguments_.push(argument);
            argument = "";
        }
        else
            argument += character;
    }
    if (quote !== undefined)
        throw new Error("Invalid quoted Ghidra LaunchSupport JVM environment option");
    if (argument !== "")
        arguments_.push(argument);
    return arguments_;
};
var rejectJvmPlatformOverrides = function (arguments_) {
    if (arguments_.some(function (argument) { return /^-Dos\.(?:arch|name)(?:=|$)/u.test(argument); }))
        throw new Error("Ghidra LaunchSupport may not override os.arch or os.name; the native decompiler was validated for the inspected JVM platform.");
};
/** Launch coordinates obtained from Ghidra's own release configuration helper. */
var ghidraJavaLaunch = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var supportRoot, installRoot, selectedJavaHome, command, isolatedProperties, supportArguments, environment, supportOutput, configuredEnvironment, _i, _a, line, separator, sourceKey, key, configuredMaxHeap, _b, _c, key, configuredArguments, vmArguments;
    var _d, _e, _f, _g;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0:
                supportRoot = (0, node_path_1.dirname)(options.analyzeHeadlessPath);
                installRoot = (0, node_path_1.dirname)(supportRoot);
                selectedJavaHome = (_d = options.javaHome) !== null && _d !== void 0 ? _d : options.environment.JAVA_HOME;
                command = selectedJavaHome === undefined
                    ? options.platform === "win32"
                        ? "java.exe"
                        : "java"
                    : (0, node_path_1.join)(selectedJavaHome, "bin", options.platform === "win32" ? "java.exe" : "java");
                isolatedProperties = [
                    "-Duser.home=".concat(options.homeRoot),
                    "-Djava.io.tmpdir=".concat(options.tempRoot),
                ];
                supportArguments = __spreadArray(__spreadArray(__spreadArray([], isolatedProperties, true), (/^(?:OpenJDK|Java HotSpot\(TM\)) (?:64-Bit )?(?:Server|Client|Zero) VM$/u.test((_e = options.javaVmName) !== null && _e !== void 0 ? _e : "")
                    ? ["-Xlog:disable", "-Xlog:all=warning:stderr"]
                    : []), true), [
                    "-cp",
                    (0, node_path_1.join)(supportRoot, "LaunchSupport.jar"),
                    "LaunchSupport",
                    installRoot,
                ], false);
                environment = __assign({}, (0, snapshotEnvironment_js_1.snapshotEnvironment)(options.environment, options.platform));
                supportOutput = function (phase) { return __awaiter(void 0, void 0, void 0, function () {
                    var cause_1;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                _a.trys.push([0, 2, , 3]);
                                return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)(command, __spreadArray(__spreadArray([], supportArguments, true), [phase], false), __assign({ env: environment, maxBuffer: exports.GHIDRA_LAUNCH_SUPPORT_CAPTURE_BYTES, 
                                        // Wait for the helper's exit on abort so no probe outlives its owner.
                                        stopSignal: "SIGTERM" }, (options.signal === undefined ? {} : { signal: options.signal })))];
                            case 1: return [2 /*return*/, _a.sent()];
                            case 2:
                                cause_1 = _a.sent();
                                throw new GhidraLaunchSupportError(phase, cause_1);
                            case 3: return [2 /*return*/];
                        }
                    });
                }); };
                return [4 /*yield*/, supportOutput("-envvars")];
            case 1:
                configuredEnvironment = _h.sent();
                options.onStderr("-envvars", configuredEnvironment.stderr);
                for (_i = 0, _a = configuredEnvironment.stdout.split(/\r?\n/u); _i < _a.length; _i++) {
                    line = _a[_i];
                    if (line === "")
                        continue;
                    separator = line.indexOf("=");
                    sourceKey = line.slice(0, separator);
                    key = options.platform === "win32" ? sourceKey.toUpperCase() : sourceKey;
                    if (separator < 1 || !/^[A-Za-z_][A-Za-z0-9_]*$/u.test(key))
                        throw new Error("Invalid Ghidra LaunchSupport environment entry: ".concat(line));
                    if (((_f = environment[key]) !== null && _f !== void 0 ? _f : "") === "")
                        environment[key] = line.slice(separator + 1);
                }
                configuredMaxHeap = environment.GHIDRA_HEADLESS_MAXMEM || environment.GHIDRA_MAXMEM || "2G";
                // The merged environment becomes the analysis JVM's environment, and the
                // JVM applies these options variables automatically. An injected
                // -Dos.arch/-Dos.name there selects an unvalidated native directory without
                // appearing in vmArguments, so reject the effective values as well.
                for (_b = 0, _c = [
                    "JAVA_TOOL_OPTIONS",
                    "_JAVA_OPTIONS",
                    "JDK_JAVA_OPTIONS",
                ]; _b < _c.length; _b++) {
                    key = _c[_b];
                    rejectJvmPlatformOverrides(jvmEnvironmentArguments((_g = environment[key]) !== null && _g !== void 0 ? _g : ""));
                }
                return [4 /*yield*/, supportOutput("-vmargs")];
            case 2:
                configuredArguments = _h.sent();
                options.onStderr("-vmargs", configuredArguments.stderr);
                vmArguments = configuredArguments.stdout
                    .split(/\r?\n/u)
                    .filter(function (line) { return line !== ""; });
                if (vmArguments.some(function (argument) { return !argument.startsWith("-") || argument.includes("\0"); }))
                    throw new Error("Invalid Ghidra LaunchSupport JVM argument");
                rejectJvmPlatformOverrides(vmArguments);
                return [2 /*return*/, {
                        command: command,
                        environment: environment,
                        configuredMaxHeap: configuredMaxHeap,
                        arguments: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], vmArguments, true), (options.platform === "darwin" ? ["-Xdock:name=Ghidra-Headless"] : []), true), [
                            "-Xmx".concat(configuredMaxHeap),
                            "-XX:ParallelGCThreads=2",
                            "-XX:CICompilerCount=2",
                            "-Djava.awt.headless=true"
                        ], false), isolatedProperties, true), [
                            "-showversion",
                            "-cp",
                            (0, node_path_1.join)(installRoot, "Ghidra", "Framework", "Utility", "lib", "Utility.jar"),
                            "ghidra.Ghidra",
                            "ghidra.app.util.headless.AnalyzeHeadless"
                        ], false), options.arguments, true),
                    }];
        }
    });
}); };
exports.ghidraJavaLaunch = ghidraJavaLaunch;
