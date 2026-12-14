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
Object.defineProperty(exports, "__esModule", { value: true });
exports.adbConfigurationAvailability = exports.inspectAdbClient = exports.parseAdbVersionOutput = exports.AdbConfigurationFailure = exports.resolveAdbBinary = exports.ADB_BINARY_ENV = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var node_path_1 = require("node:path");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var AdbCommand_js_1 = require("./AdbCommand.js");
/** Environment key selecting the caller's adb binary. */
exports.ADB_BINARY_ENV = "REA_ADB_PATH";
var VERSION_TIMEOUT_MS = 10000;
var VERSION_MAX_OUTPUT_BYTES = 64 * 1024;
/**
 * Resolve the caller-supplied adb binary. `REA_ADB_PATH` must be absolute so
 * the selection stays explicit; without it, adb is resolved from `PATH` by
 * the platform exec at run time, like any bring-your-own tool.
 */
var resolveAdbBinary = function (environment) {
    var configured = environment[exports.ADB_BINARY_ENV];
    if (configured === undefined || configured.trim() === "")
        return { binary: "adb", pathSource: "path" };
    if (!(0, node_path_1.isAbsolute)(configured))
        throw new AdbConfigurationFailure("not_absolute", "".concat(exports.ADB_BINARY_ENV, " must be an absolute path to the adb binary"), { configured_path: configured });
    return { binary: configured, pathSource: "environment" };
};
exports.resolveAdbBinary = resolveAdbBinary;
var AdbConfigurationFailure = /** @class */ (function (_super) {
    __extends(AdbConfigurationFailure, _super);
    function AdbConfigurationFailure(code, message, diagnostics, options) {
        if (diagnostics === void 0) { diagnostics = {}; }
        var _this = _super.call(this, message, options) || this;
        _this.code = code;
        _this.diagnostics = diagnostics;
        return _this;
    }
    return AdbConfigurationFailure;
}(Error));
exports.AdbConfigurationFailure = AdbConfigurationFailure;
/**
 * Parse `adb version` output. The first line carries the protocol version,
 * `Version ` the build version (no colon), and `Installed as` the binary path.
 */
var parseAdbVersionOutput = function (stdout) {
    var build = /^Version\s+(\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?)\s*$/mu.exec(stdout);
    var installed = /^Installed as\s+(.+)$/mu.exec(stdout);
    return {
        version: build === null ? null : build[1].trim(),
        installedPath: installed === null ? null : installed[1].trim(),
    };
};
exports.parseAdbVersionOutput = parseAdbVersionOutput;
/**
 * Probe the selected adb binary without contacting devices. `adb version`
 * never starts the adb server, so this stays a pure client check.
 */
var inspectAdbClient = function (selection, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, stdout, stderr, identity, hasRecognizedProtocolVersion, cause_1, failure, diagnostics, options;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)(selection.binary, ["version"], __assign({ timeout: VERSION_TIMEOUT_MS, stopSignal: "SIGTERM", maxBuffer: VERSION_MAX_OUTPUT_BYTES }, (signal === undefined ? {} : { signal: signal })))];
            case 1:
                _a = _b.sent(), stdout = _a.stdout, stderr = _a.stderr;
                identity = (0, exports.parseAdbVersionOutput)(stdout);
                hasRecognizedProtocolVersion = /^Android Debug Bridge version\s+\d+\.\d+\.\d+\s*$/mu.test(stdout);
                if (identity.version === null && !hasRecognizedProtocolVersion)
                    throw new AdbConfigurationFailure("version_unresolved", "The selected adb binary exited successfully but did not report a recognizable protocol or build version", {
                        selected_binary: selection.binary,
                        path_source: selection.pathSource,
                        version_probe: "unrecognized_output",
                        stdout: stdout,
                        stderr: stderr,
                    });
                return [2 /*return*/, identity];
            case 2:
                cause_1 = _b.sent();
                if (cause_1 instanceof AdbConfigurationFailure)
                    throw cause_1;
                failure = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause_1);
                if (cause_1 instanceof ExecFileOutput_js_1.ExecFileOutputCancelledError)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError("inspect_adb_client", __assign({ cause: cause_1.cause }, (failure === undefined
                        ? {}
                        : { capturedOutput: (0, AdbCommand_js_1.adbCommandCapturedOutput)(failure) })));
                diagnostics = __assign({ selected_binary: selection.binary, path_source: selection.pathSource }, (failure === undefined ? {} : { exit_code: failure.code }));
                options = __assign({ cause: cause_1, diagnostics: diagnostics }, (failure === undefined
                    ? {}
                    : { capturedOutput: (0, AdbCommand_js_1.adbCommandCapturedOutput)(failure) }));
                if ((failure === null || failure === void 0 ? void 0 : failure.outputTruncated) === true)
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_adb_client", "memory", "adb version output exceeded the ".concat(String(VERSION_MAX_OUTPUT_BYTES), "-byte capture budget"), { max_output_bytes: VERSION_MAX_OUTPUT_BYTES }, options);
                if ((failure === null || failure === void 0 ? void 0 : failure.code) === "ETIMEDOUT")
                    throw new analysisErrorCore_js_1.AnalysisTimeoutError("inspect_adb_client", VERSION_TIMEOUT_MS, options);
                if ((failure === null || failure === void 0 ? void 0 : failure.code) === "ENOENT")
                    throw new AdbConfigurationFailure("binary_missing", "The selected adb binary was not found: ".concat(selection.binary), {
                        selected_binary: selection.binary,
                        path_source: selection.pathSource,
                        remediation: "Set ".concat(exports.ADB_BINARY_ENV, " to an absolute path to an existing adb binary"),
                    }, { cause: cause_1 });
                throw new AdbConfigurationFailure("version_unresolved", "The selected adb binary did not report a usable version", __assign({ selected_binary: selection.binary }, (failure === undefined
                    ? {}
                    : {
                        exit_code: failure.code,
                        stderr_excerpt: failure.stderr.slice(0, 512),
                    })), { cause: cause_1 });
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.inspectAdbClient = inspectAdbClient;
/** Availability in the shape shared by every provider. */
var rejectionCodeOf = function (code) {
    return code === "binary_missing"
        ? "executable_missing"
        : code === "not_absolute"
            ? "not_configured"
            : "version_unresolved";
};
var adbConfigurationAvailability = function (cause) {
    return ({
        status: "unavailable",
        code: rejectionCodeOf(cause.code),
        reason: cause.message,
        diagnostics: __assign({}, cause.diagnostics),
    });
};
exports.adbConfigurationAvailability = adbConfigurationAvailability;
