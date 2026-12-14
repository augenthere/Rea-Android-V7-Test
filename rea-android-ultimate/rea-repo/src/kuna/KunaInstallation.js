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
Object.defineProperty(exports, "__esModule", { value: true });
exports.inspectKunaInstallation = exports.kunaChildEnvironment = exports.createKunaFileCloseScope = void 0;
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var result_js_1 = require("../domain/result.js");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var StableFileHash_js_1 = require("../filesystem/StableFileHash.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var KunaConfiguration_js_1 = require("./KunaConfiguration.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
/** `kuna --version` exits before loading specs or an input; it needs no budget beyond this. */
var VERSION_PROBE_TIMEOUT_MS = 10000;
var VERSION_PROBE_MAX_OUTPUT_BYTES = 64 * 1024;
/** Release CI prints exactly `kuna <MAJOR.MINOR>`; source builds print the Cargo version. */
var VERSION_LINE = /^kuna (\d+\.\d+(?:\.\d+)?)\r?\n?$/u;
/** Adapt retained descriptor owners into leases and bind errors to exact owners. */
var createKunaFileCloseScope = function (parent) {
    var leases = new Map();
    return {
        owner: {
            retain: function (owner, resource) {
                var lease = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return owner.close(); }, [resource]);
                leases.set(owner, lease);
                parent.retain({ close: function () { return lease.release(); } }, resource);
            },
            run: function (operation) { return parent.run(operation); },
        },
        bindFailure: function (failure, error) { var _a; return (_a = leases.get(failure.owner)) === null || _a === void 0 ? void 0 : _a.bindCleanupError(error); },
    };
};
exports.createKunaFileCloseScope = createKunaFileCloseScope;
/**
 * Environment for every Kuna child. Kuna unpacks its built-in SLEIGH tree into
 * the per-user cache under HOME (macOS) or XDG_CACHE_HOME (Linux), so both
 * point inside REA's own cache root instead of the user's.
 */
var kunaChildEnvironment = function (configuration) {
    var home = (0, node_path_1.join)(configuration.cacheRoot, "home");
    return {
        HOME: home,
        XDG_CACHE_HOME: (0, node_path_1.join)(home, ".cache"),
        NO_COLOR: "1",
    };
};
exports.kunaChildEnvironment = kunaChildEnvironment;
var failure = function (code, reason, diagnostics) { return (0, result_js_1.err)({ code: code, reason: reason, diagnostics: diagnostics }); };
var message = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
/** Resolve, version-probe and fingerprint the configured executable. */
var inspectKunaInstallation = function (environment, options) { return __awaiter(void 0, void 0, void 0, function () {
    var configuration, command, executable, cause_1, deadline, stdout, cause_2, output, version, fingerprint, script, cause_3;
    var _a;
    var _b, _c, _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                configuration = (0, KunaConfiguration_js_1.readKunaConfiguration)(environment, options.platform);
                if (!configuration.ok)
                    return [2 /*return*/, failure(configuration.error.code, configuration.error.reason, __assign({ configured: configuration.error.code !== "not_configured" }, (configuration.error.setting === null
                            ? {}
                            : { setting: configuration.error.setting })))];
                command = configuration.value.command;
                _g.label = 1;
            case 1:
                _g.trys.push([1, 5, , 6]);
                return [4 /*yield*/, (0, promises_1.realpath)(command)];
            case 2:
                executable = _g.sent();
                return [4 /*yield*/, (0, promises_1.access)(executable, node_fs_1.constants.X_OK)];
            case 3:
                _g.sent();
                return [4 /*yield*/, (0, promises_1.stat)(executable)];
            case 4:
                if (!(_g.sent()).isFile())
                    return [2 /*return*/, failure("executable_missing", "REA_KUNA_COMMAND is not a regular file: ".concat(command, ". ").concat(KunaRelease_js_1.KUNA_COMMAND_REMEDIATION), { command: command })];
                return [3 /*break*/, 6];
            case 5:
                cause_1 = _g.sent();
                (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                return [2 /*return*/, failure("executable_missing", "Cannot execute REA_KUNA_COMMAND ".concat(command, ": ").concat(message(cause_1), ". ").concat(KunaRelease_js_1.KUNA_COMMAND_REMEDIATION), { command: command })];
            case 6:
                deadline = (_b = options.probeTimeoutMs) !== null && _b !== void 0 ? _b : VERSION_PROBE_TIMEOUT_MS;
                _g.label = 7;
            case 7:
                _g.trys.push([7, 9, , 10]);
                return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)(executable, ["--version"], __assign({ env: (0, exports.kunaChildEnvironment)(configuration.value), timeout: deadline, maxBuffer: VERSION_PROBE_MAX_OUTPUT_BYTES, 
                        // Escalate to SIGKILL so an executable that ignores SIGTERM cannot hang doctor.
                        stopSignal: "SIGTERM" }, (options.signal === undefined ? {} : { signal: options.signal })))];
            case 8:
                (stdout = (_g.sent()).stdout);
                return [3 /*break*/, 10];
            case 9:
                cause_2 = _g.sent();
                (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                output = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause_2);
                return [2 /*return*/, failure("version_unresolved", "".concat(executable, " --version failed: ").concat((output === null || output === void 0 ? void 0 : output.stderr.trim()) || message(cause_2), ". ").concat(KunaRelease_js_1.KUNA_VERSION_PROBE_REMEDIATION), {
                        command: command,
                        executable: executable,
                        exit_code: typeof (output === null || output === void 0 ? void 0 : output.code) === "number" ? output.code : null,
                        signal: (_c = output === null || output === void 0 ? void 0 : output.signal) !== null && _c !== void 0 ? _c : null,
                        killed: (_d = output === null || output === void 0 ? void 0 : output.killed) !== null && _d !== void 0 ? _d : false,
                        output_truncated: (_e = output === null || output === void 0 ? void 0 : output.outputTruncated) !== null && _e !== void 0 ? _e : false,
                        deadline_ms: deadline,
                    })];
            case 10:
                version = (_f = VERSION_LINE.exec(stdout)) === null || _f === void 0 ? void 0 : _f[1];
                if (version === undefined)
                    return [2 /*return*/, failure("version_unresolved", "".concat(executable, " --version printed no recognizable Kuna version. ").concat(KunaRelease_js_1.KUNA_VERSION_PROBE_REMEDIATION), { command: command, executable: executable, stdout: stdout.slice(0, 256) })];
                _g.label = 11;
            case 11:
                _g.trys.push([11, 13, , 14]);
                return [4 /*yield*/, options.fileCloseResources.run(function () { return __awaiter(void 0, void 0, void 0, function () {
                        var fingerprint, script;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, (0, StableFileHash_js_1.hashStableFile)(executable, __assign(__assign({}, (options.signal === undefined ? {} : { signal: options.signal })), { retainFailedClose: function (owner) {
                                            return options.fileCloseResources.retain(owner, executable);
                                        } }))];
                                case 1:
                                    fingerprint = _a.sent();
                                    return [4 /*yield*/, startsWithShebang(executable, options.fileCloseResources)];
                                case 2:
                                    script = _a.sent();
                                    (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                                    return [2 /*return*/, { fingerprint: fingerprint, script: script }];
                            }
                        });
                    }); })];
            case 12:
                (_a = _g.sent(), fingerprint = _a.fingerprint, script = _a.script);
                return [3 /*break*/, 14];
            case 13:
                cause_3 = _g.sent();
                if (cause_3 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure ||
                    (0, OwnedRegularFile_js_1.regularFileCancellation)(cause_3) !== undefined)
                    throw cause_3;
                return [2 /*return*/, failure("executable_missing", "Cannot fingerprint ".concat(executable, ": ").concat(message((0, StableFileHash_js_1.stableFileHashCause)(cause_3))), { command: command, executable: executable })];
            case 14: return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({ configuration: configuration.value, executable: executable, version: version, verified: version === KunaRelease_js_1.KUNA_VERIFIED_VERSION }, fingerprint), { script: script }))];
        }
    });
}); };
exports.inspectKunaInstallation = inspectKunaInstallation;
var startsWithShebang = function (path, fileCloseResources) {
    return (0, OwnedRegularFile_js_1.withOwnedRegularFile)(path, {
        symlinks: "follow",
        retainFailedClose: function (owner) { return fileCloseResources.retain(owner, path); },
    }, function (handle) { return __awaiter(void 0, void 0, void 0, function () {
        var prefix, bytesRead;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    prefix = Buffer.alloc(2);
                    return [4 /*yield*/, handle.read(prefix, 0, 2, 0)];
                case 1:
                    bytesRead = (_a.sent()).bytesRead;
                    return [2 /*return*/, bytesRead === 2 && prefix.toString("latin1") === "#!"];
            }
        });
    }); });
};
