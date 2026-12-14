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
var _ApktoolProvider_instances, _ApktoolProvider_pendingCommandOwners, _ApktoolProvider_retainProbeOwner, _ApktoolProvider_shutdown, _ApktoolProvider_active, _ApktoolProvider_closing, _ApktoolProvider_closePromise, _ApktoolProvider_inspectAvailability, _ApktoolProvider_execute, _ApktoolProvider_track, _ApktoolProvider_drainAndClean;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApktoolProvider = exports.APKTOOL_PROVIDER_IDENTITY = void 0;
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var node_stream_1 = require("node:stream");
var promises_2 = require("node:stream/promises");
var providerConfigurationRefusal_js_1 = require("../domain/providerConfigurationRefusal.js");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var apktoolResourceAnalysis_js_1 = require("../domain/apktool/apktoolResourceAnalysis.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var result_js_1 = require("../domain/result.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var WindowsBatchCommand_js_1 = require("../process/WindowsBatchCommand.js");
var ApktoolConfiguration_js_1 = require("./ApktoolConfiguration.js");
var ApktoolDecodeOutput_js_1 = require("./ApktoolDecodeOutput.js");
/** Stable identity for the Apktool resource-decoding provider. */
exports.APKTOOL_PROVIDER_IDENTITY = {
    id: "apktool",
    name: "Apktool",
    version: null,
};
var DECODE_TIMEOUT_MS = 600000;
var DECODE_MAX_OUTPUT_BYTES = 4 * 1024 * 1024;
var MANIFEST_MAX_BYTES = 512 * 1024;
var STRINGS_XML_MAX_BYTES = 8 * 1024 * 1024;
var MAX_STRINGS = 2000;
var MAX_DECODED_ENTRIES_VISITED = 100000;
var STDERR_EXCERPT_BYTES = 512;
var throwIfCancelled = function (operation, signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
};
/** Read at most the byte budget plus one byte, before decoding UTF-8. */
var readBoundedText = function (path, budget, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var file, bytes, length_1, result, truncated, decoder;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.open)(path, "r").catch(function (cause) {
                    if (cause.code === "ENOENT")
                        return null;
                    throw cause;
                })];
            case 1:
                file = _a.sent();
                if (file === null)
                    return [2 /*return*/, { text: null, truncated: false }];
                _a.label = 2;
            case 2:
                _a.trys.push([2, , 6, 8]);
                throwIfCancelled(operation, signal);
                bytes = Buffer.alloc(budget + 1);
                length_1 = 0;
                _a.label = 3;
            case 3:
                if (!(length_1 < bytes.length)) return [3 /*break*/, 5];
                throwIfCancelled(operation, signal);
                return [4 /*yield*/, file.read(bytes, length_1, bytes.length - length_1, null)];
            case 4:
                result = _a.sent();
                if (result.bytesRead === 0)
                    return [3 /*break*/, 5];
                length_1 += result.bytesRead;
                return [3 /*break*/, 3];
            case 5:
                throwIfCancelled(operation, signal);
                truncated = length_1 > budget;
                // A prefix may end within a UTF-8 character; omit those trailing bytes.
                try {
                    decoder = new TextDecoder("utf-8", { fatal: true });
                    return [2 /*return*/, {
                            text: decoder.decode(bytes.subarray(0, Math.min(length_1, budget)), {
                                stream: truncated,
                            }),
                            truncated: truncated,
                        }];
                }
                catch (cause) {
                    throw new analysisErrorCore_js_1.AnalysisProtocolError("apktool produced invalid UTF-8 in ".concat(path), { cause: cause });
                }
                return [3 /*break*/, 8];
            case 6: return [4 /*yield*/, file.close()];
            case 7:
                _a.sent();
                return [7 /*endfinally*/];
            case 8: return [2 /*return*/];
        }
    });
}); };
var localeQualifier = function (locale) {
    return locale.replace(/^([a-z]{2,3})-([A-Z]{2}|[0-9]{3})$/u, "$1-r$2");
};
/** A probe whose launched processes could not be confirmed stopped. */
var probeCleanupFailure = function (operation, failure, cleanup) {
    return new providerCleanupError_js_1.ProviderCleanupError(exports.APKTOOL_PROVIDER_IDENTITY.id, cleanup.resources, { reason: cleanup.reason, probe_failure: failure.message }, { operation: operation, cause: failure });
};
var runApktool = function (operation, selection, arguments_, limits, signal, environment, onCleanupOwner) { return __awaiter(void 0, void 0, void 0, function () {
    var invocation, reason, output, cause_1, output, capturedOutput, cleanup;
    var _a, _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                try {
                    invocation = (0, ApktoolConfiguration_js_1.apktoolInvocation)(selection, arguments_, environment);
                }
                catch (cause) {
                    if (!(cause instanceof WindowsBatchCommand_js_1.WindowsBatchCommandError))
                        throw cause;
                    reason = "The apktool batch launcher cannot receive REA's decode paths through cmd.exe: ".concat(cause.message);
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(exports.APKTOOL_PROVIDER_IDENTITY.id, operation, reason, { cause: cause, userMessage: reason }))];
                }
                _d.label = 1;
            case 1:
                _d.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)({
                        command: invocation.command,
                        arguments: invocation.arguments,
                        windowsVerbatimArguments: invocation.windowsVerbatimArguments,
                        // Apktool launchers are commonly interpreter scripts, so ownership is
                        // proved by the run token rather than the launcher's argv prefix.
                        expectedCommand: null,
                        runId: (0, node_crypto_1.randomUUID)(),
                        hostEnvironment: environment,
                    }, {
                        timeoutMs: limits.timeoutMs,
                        diagnosticBytes: limits.maxOutputBytes,
                    }, signal === undefined ? {} : { signal: signal })];
            case 2:
                output = _d.sent();
                return [2 /*return*/, (0, result_js_1.ok)({ stdout: output.stdout.text, stderr: output.stderr.text })];
            case 3:
                cause_1 = _d.sent();
                if (!(cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("apktool failed for ".concat(operation), { cause: cause_1 }))];
                if (cause_1.cleanupOwner !== undefined)
                    onCleanupOwner(cause_1.cleanupOwner);
                output = cause_1.snapshot;
                capturedOutput = output === null
                    ? undefined
                    : {
                        stdout: output.stdout.text,
                        stderr: output.stderr.text,
                        truncated: output.diagnosticTruncated === true,
                        stdout_bytes: output.stdout.bytes,
                        stderr_bytes: output.stderr.bytes,
                        exit_code: (_a = output.exitCode) !== null && _a !== void 0 ? _a : null,
                        signal: (_b = output.signal) !== null && _b !== void 0 ? _b : null,
                    };
                cleanup = cause_1.cleanupFailure === null
                    ? undefined
                    : {
                        reason: cause_1.cleanupFailure,
                        resources: cause_1.resources,
                    };
                if (cause_1.reason === "cancelled")
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign(__assign({ cause: cause_1 }, (cleanup === undefined ? {} : { cleanup: cleanup })), (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput }))))];
                if (cause_1.reason === "timeout")
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisTimeoutError(operation, limits.timeoutMs, __assign(__assign({ cause: cause_1 }, (cleanup === undefined ? {} : { cleanup: cleanup })), (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput }))))];
                if (cause_1.reason === "output-limit")
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "apktool output exceeded the ".concat(String(limits.maxOutputBytes), "-byte capture budget"), { max_output_bytes: limits.maxOutputBytes }, __assign(__assign({ cause: cause_1 }, (cleanup === undefined ? {} : { cleanup: cleanup })), (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput }))))];
                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, selection.command, (output === null || output === void 0 ? void 0 : output.stderr.text.trim().slice(0, STDERR_EXCERPT_BYTES)) ||
                        "apktool exited with code ".concat(String((_c = output === null || output === void 0 ? void 0 : output.exitCode) !== null && _c !== void 0 ? _c : "unknown"), " for ").concat(operation), __assign(__assign({ cause: cause_1 }, (cleanup === undefined ? {} : { cleanup: cleanup })), (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput }))))];
            case 4: return [2 /*return*/];
        }
    });
}); };
/** Count files while bounding streamed directory-entry traversal. */
var countDecodedFiles = function (root, signal, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var count, capped, visited, directories, locales, directory, _a, _b, _c, entry, path, match, _d, e_1_1;
    var _e, e_1, _f, _g;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0:
                count = 0;
                capped = false;
                visited = 0;
                directories = [root];
                locales = [];
                _h.label = 1;
            case 1:
                if (!(directories.length > 0 && !capped)) return [3 /*break*/, 19];
                throwIfCancelled(operation, signal);
                directory = directories.pop();
                _h.label = 2;
            case 2:
                _h.trys.push([2, 12, 13, 18]);
                _a = true;
                e_1 = void 0;
                return [4 /*yield*/, (0, promises_1.opendir)(directory)];
            case 3:
                _b = (__asyncValues.apply(void 0, [_h.sent()]));
                _h.label = 4;
            case 4: return [4 /*yield*/, _b.next()];
            case 5:
                if (!(_c = _h.sent(), _e = _c.done, !_e)) return [3 /*break*/, 11];
                _g = _c.value;
                _a = false;
                entry = _g;
                throwIfCancelled(operation, signal);
                if (visited >= MAX_DECODED_ENTRIES_VISITED) {
                    capped = true;
                    return [3 /*break*/, 11];
                }
                visited += 1;
                path = (0, node_path_1.join)(directory, entry.name);
                if (!entry.isDirectory()) return [3 /*break*/, 9];
                directories.push(path);
                if (!(directory === (0, node_path_1.join)(root, "res"))) return [3 /*break*/, 8];
                match = /^values-(.+)$/u.exec(entry.name);
                _d = match !== null &&
                    apktoolResourceAnalysis_js_1.androidLocaleQualifierSchema.safeParse(match[1]).success;
                if (!_d) return [3 /*break*/, 7];
                return [4 /*yield*/, (0, promises_1.access)((0, node_path_1.join)(path, "strings.xml")).then(function () { return true; }, function () { return false; })];
            case 6:
                _d = (_h.sent());
                _h.label = 7;
            case 7:
                if (_d)
                    locales.push(match[1]);
                _h.label = 8;
            case 8: return [3 /*break*/, 10];
            case 9:
                if (entry.isFile())
                    count += 1;
                _h.label = 10;
            case 10:
                _a = true;
                return [3 /*break*/, 4];
            case 11: return [3 /*break*/, 18];
            case 12:
                e_1_1 = _h.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 18];
            case 13:
                _h.trys.push([13, , 16, 17]);
                if (!(!_a && !_e && (_f = _b.return))) return [3 /*break*/, 15];
                return [4 /*yield*/, _f.call(_b)];
            case 14:
                _h.sent();
                _h.label = 15;
            case 15: return [3 /*break*/, 17];
            case 16:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 17: return [7 /*endfinally*/];
            case 18: return [3 /*break*/, 1];
            case 19: return [2 /*return*/, { count: count, capped: capped, locales: locales.sort() }];
        }
    });
}); };
/**
 * Apktool resource decoding over a caller-selected launcher.
 *
 * Decoding happens in a provider-owned temporary workspace that is removed
 * once the requested facts are projected; smali production is skipped
 * (`--no-src`) because Java-source recovery belongs to the JADX family.
 */
var ApktoolProvider = /** @class */ (function () {
    function ApktoolProvider(options) {
        if (options === void 0) { options = {}; }
        var _this = this;
        var _a;
        _ApktoolProvider_instances.add(this);
        this.workspaces = new Set();
        _ApktoolProvider_pendingCommandOwners.set(this, new Map());
        /** A version probe whose cleanup is unresolved is retried on close. */
        _ApktoolProvider_retainProbeOwner.set(this, function (owner) {
            __classPrivateFieldGet(_this, _ApktoolProvider_pendingCommandOwners, "f").set(owner, "apktool version probe");
        });
        _ApktoolProvider_shutdown.set(this, new AbortController());
        _ApktoolProvider_active.set(this, new Set());
        _ApktoolProvider_closing.set(this, false);
        _ApktoolProvider_closePromise.set(this, void 0);
        this.selectedEnvironment =
            options.environment === undefined
                ? undefined
                : (0, snapshotEnvironment_js_1.snapshotEnvironment)(options.environment);
        this.removeWorkspace =
            (_a = options.removeWorkspace) !== null && _a !== void 0 ? _a : (function (path) { return (0, promises_1.rm)(path, { recursive: true, force: true }); });
    }
    ApktoolProvider.prototype.operationEnvironment = function () {
        var _a;
        var ambient = (0, snapshotEnvironment_js_1.snapshotEnvironment)(process.env);
        if (this.selectedEnvironment === undefined)
            return ambient;
        // Child inheritance is sampled per operation. An explicit map keeps its
        // launcher choice authoritative, including an omitted command selecting PATH.
        return (0, snapshotEnvironment_js_1.snapshotEnvironment)(__assign(__assign(__assign({}, ambient), this.selectedEnvironment), (_a = {}, _a[ApktoolConfiguration_js_1.APKTOOL_COMMAND_ENV] = this.selectedEnvironment[ApktoolConfiguration_js_1.APKTOOL_COMMAND_ENV], _a)));
    };
    /** Probe the selected apktool launcher; decodes nothing. */
    ApktoolProvider.prototype.inspectAvailability = function (signal) {
        if (__classPrivateFieldGet(this, _ApktoolProvider_closing, "f"))
            return Promise.reject(new analysisErrorCore_js_1.AnalysisCancelledError("inspect_apktool_client"));
        var operationSignal = signal === undefined
            ? __classPrivateFieldGet(this, _ApktoolProvider_shutdown, "f").signal
            : AbortSignal.any([signal, __classPrivateFieldGet(this, _ApktoolProvider_shutdown, "f").signal]);
        return __classPrivateFieldGet(this, _ApktoolProvider_instances, "m", _ApktoolProvider_track).call(this, __classPrivateFieldGet(this, _ApktoolProvider_instances, "m", _ApktoolProvider_inspectAvailability).call(this, operationSignal));
    };
    /** Retain failed cleanup ownership and retry it on close. */
    ApktoolProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                __classPrivateFieldSet(this, _ApktoolProvider_closing, true, "f");
                __classPrivateFieldGet(this, _ApktoolProvider_shutdown, "f").abort();
                __classPrivateFieldSet(this, _ApktoolProvider_closePromise, (_a = __classPrivateFieldGet(this, _ApktoolProvider_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _ApktoolProvider_instances, "m", _ApktoolProvider_drainAndClean).call(this).catch(function (cause) {
                    __classPrivateFieldSet(_this, _ApktoolProvider_closePromise, undefined, "f");
                    throw cause;
                }), "f");
                return [2 /*return*/, __classPrivateFieldGet(this, _ApktoolProvider_closePromise, "f")];
            });
        });
    };
    ApktoolProvider.prototype.execute = function (request, options) {
        if (__classPrivateFieldGet(this, _ApktoolProvider_closing, "f"))
            return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation)));
        var signal = (options === null || options === void 0 ? void 0 : options.signal) === undefined
            ? __classPrivateFieldGet(this, _ApktoolProvider_shutdown, "f").signal
            : AbortSignal.any([options.signal, __classPrivateFieldGet(this, _ApktoolProvider_shutdown, "f").signal]);
        return __classPrivateFieldGet(this, _ApktoolProvider_instances, "m", _ApktoolProvider_track).call(this, __classPrivateFieldGet(this, _ApktoolProvider_instances, "m", _ApktoolProvider_execute).call(this, request, signal));
    };
    ApktoolProvider.prototype.decodeResources = function (operation, selection, environment, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var root, workspace, snapshot, framework, cleanupFailure, removeWorkspace, failureWithCleanup, source, sourceAdmissionFailed, sourceInfo, sourceSize_1, copiedBytes_1, sourceHash_1, boundedSource, finalSourceInfo, sha256, snapshotInfo, decoded, yml, metadata, manifestRead, manifest, packageName, stringsDirectory, stringsRead, _a, stringsXml, parsedStrings, bounded, files, coverage, cause_2, cancellation;
            var _this = this;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-apktool-"))];
                    case 1:
                        root = _c.sent();
                        this.workspaces.add(root);
                        workspace = (0, node_path_1.join)(root, "decoded");
                        snapshot = (0, node_path_1.join)(root, "input.apk");
                        framework = (0, node_path_1.join)(root, "framework");
                        cleanupFailure = null;
                        removeWorkspace = function () { return __awaiter(_this, void 0, void 0, function () {
                            var _a;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        if (__spreadArray([], __classPrivateFieldGet(this, _ApktoolProvider_pendingCommandOwners, "f").values(), true).includes(root)) {
                                            cleanupFailure = "The decode workspace is retained until its apktool process stops: ".concat(root);
                                            return [2 /*return*/];
                                        }
                                        _b.label = 1;
                                    case 1:
                                        _b.trys.push([1, 3, , 4]);
                                        return [4 /*yield*/, this.removeWorkspace(root)];
                                    case 2:
                                        _b.sent();
                                        this.workspaces.delete(root);
                                        return [3 /*break*/, 4];
                                    case 3:
                                        _a = _b.sent();
                                        cleanupFailure = "The decode workspace could not be removed: ".concat(root);
                                        return [3 /*break*/, 4];
                                    case 4: return [2 /*return*/];
                                }
                            });
                        }); };
                        failureWithCleanup = function (failure) {
                            return cleanupFailure === null
                                ? failure
                                : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(failure, new providerCleanupError_js_1.ProviderCleanupError(exports.APKTOOL_PROVIDER_IDENTITY.id, [root], { reason: cleanupFailure }, { operation: operation }), operation);
                        };
                        sourceAdmissionFailed = false;
                        _c.label = 2;
                    case 2:
                        _c.trys.push([2, 22, 24, 26]);
                        throwIfCancelled(operation, signal);
                        sourceAdmissionFailed = true;
                        return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(input.path, __assign({ symlinks: "follow" }, (signal === undefined ? {} : { signal: signal })))];
                    case 3:
                        source = _c.sent();
                        return [4 /*yield*/, source.stat()];
                    case 4:
                        sourceInfo = _c.sent();
                        sourceAdmissionFailed = false;
                        sourceSize_1 = sourceInfo.size;
                        copiedBytes_1 = 0;
                        sourceHash_1 = (0, node_crypto_1.createHash)("sha256");
                        boundedSource = new node_stream_1.Transform({
                            transform: function (chunk, _encoding, callback) {
                                copiedBytes_1 += chunk.length;
                                if (copiedBytes_1 > sourceSize_1) {
                                    callback(new analysisErrorCore_js_1.AnalysisInputError(operation, {
                                        cause: new Error("The selected APK changed while being copied: ".concat(input.path)),
                                    }));
                                    return;
                                }
                                sourceHash_1.update(chunk);
                                callback(null, chunk);
                            },
                        });
                        return [4 /*yield*/, (0, promises_2.pipeline)(source.createReadStream(__assign({ start: 0, end: sourceSize_1, autoClose: false }, (signal === undefined ? {} : { signal: signal }))), boundedSource, (0, node_fs_1.createWriteStream)(snapshot, { flags: "wx", mode: 384 }), signal === undefined ? {} : { signal: signal })];
                    case 5:
                        _c.sent();
                        return [4 /*yield*/, source.stat()];
                    case 6:
                        finalSourceInfo = _c.sent();
                        if (copiedBytes_1 !== sourceSize_1 ||
                            !(0, RegularFile_js_1.sameRegularFileState)(sourceInfo, finalSourceInfo))
                            throw new analysisErrorCore_js_1.AnalysisInputError(operation, {
                                cause: new Error("The selected APK changed while being copied: ".concat(input.path)),
                            });
                        sha256 = sourceHash_1.digest("hex");
                        return [4 /*yield*/, source.close()];
                    case 7:
                        _c.sent();
                        source = undefined;
                        return [4 /*yield*/, (0, promises_1.chmod)(snapshot, 256)];
                    case 8:
                        _c.sent();
                        throwIfCancelled(operation, signal);
                        return [4 /*yield*/, (0, promises_1.stat)(snapshot)];
                    case 9:
                        snapshotInfo = _c.sent();
                        return [4 /*yield*/, (0, promises_1.mkdir)(workspace)];
                    case 10:
                        _c.sent();
                        return [4 /*yield*/, (0, promises_1.mkdir)(framework)];
                    case 11:
                        _c.sent();
                        return [4 /*yield*/, runApktool(operation, selection, [
                                "d",
                                "--no-src",
                                "-f",
                                "-o",
                                workspace,
                                "--frame-path",
                                framework,
                                snapshot,
                            ], {
                                timeoutMs: DECODE_TIMEOUT_MS,
                                maxOutputBytes: DECODE_MAX_OUTPUT_BYTES,
                            }, signal, environment, function (owner) { return __classPrivateFieldGet(_this, _ApktoolProvider_pendingCommandOwners, "f").set(owner, root); })];
                    case 12:
                        decoded = _c.sent();
                        if (!!decoded.ok) return [3 /*break*/, 14];
                        return [4 /*yield*/, removeWorkspace()];
                    case 13:
                        _c.sent();
                        return [2 /*return*/, (0, result_js_1.err)(failureWithCleanup(decoded.error))];
                    case 14:
                        throwIfCancelled(operation, signal);
                        return [4 /*yield*/, readBoundedText((0, node_path_1.join)(workspace, "apktool.yml"), MANIFEST_MAX_BYTES, operation, signal)];
                    case 15:
                        yml = _c.sent();
                        if (yml.text === null || yml.truncated) {
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("apktool produced missing or oversized apktool.yml: ".concat(input.path));
                        }
                        metadata = (0, ApktoolDecodeOutput_js_1.parseApktoolYml)(yml.text);
                        return [4 /*yield*/, readBoundedText((0, node_path_1.join)(workspace, "AndroidManifest.xml"), MANIFEST_MAX_BYTES, operation, signal)];
                    case 16:
                        manifestRead = _c.sent();
                        manifest = manifestRead.text;
                        packageName = manifest === null || manifestRead.truncated
                            ? null
                            : (0, ApktoolDecodeOutput_js_1.parseManifestPackage)(manifest);
                        stringsDirectory = input.locale === undefined
                            ? "values"
                            : "values-".concat(localeQualifier(input.locale));
                        if (!input.include_strings) return [3 /*break*/, 18];
                        return [4 /*yield*/, readBoundedText((0, node_path_1.join)(workspace, "res", stringsDirectory, "strings.xml"), STRINGS_XML_MAX_BYTES, operation, signal)];
                    case 17:
                        _a = _c.sent();
                        return [3 /*break*/, 19];
                    case 18:
                        _a = { text: null, truncated: false };
                        _c.label = 19;
                    case 19:
                        stringsRead = _a;
                        stringsXml = stringsRead.truncated ? null : stringsRead.text;
                        parsedStrings = stringsXml === null
                            ? { entries: [], unparsedCount: 0 }
                            : (0, ApktoolDecodeOutput_js_1.parseDecodedStrings)(stringsXml);
                        bounded = parsedStrings.entries.slice(0, MAX_STRINGS);
                        return [4 /*yield*/, countDecodedFiles(workspace, signal, operation)];
                    case 20:
                        files = _c.sent();
                        throwIfCancelled(operation, signal);
                        coverage = (stringsXml !== null && parsedStrings.entries.length > MAX_STRINGS) ||
                            manifestRead.truncated ||
                            stringsRead.truncated ||
                            parsedStrings.unparsedCount > 0 ||
                            files.capped
                            ? "partial"
                            : "complete";
                        return [4 /*yield*/, removeWorkspace()];
                    case 21:
                        _c.sent();
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                                client: client,
                                target: { path: input.path, bytes: snapshotInfo.size, sha256: sha256 },
                                metadata: {
                                    version_name: metadata.versionName,
                                    version_code: metadata.versionCode,
                                    min_sdk_version: metadata.minSdkVersion,
                                    target_sdk_version: metadata.targetSdkVersion,
                                    package_name: packageName,
                                },
                                manifest: manifest,
                                strings: bounded,
                                locale: (_b = input.locale) !== null && _b !== void 0 ? _b : null,
                                locales: files.locales,
                                decoded_file_count: files.count,
                                coverage: coverage,
                            }, provider, {
                                limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
                                    "Decoding skips smali (--no-src); Java-source recovery belongs to the JADX family"
                                ], (input.locale !== undefined &&
                                    stringsRead.text === null &&
                                    input.include_strings
                                    ? ["No strings.xml was found for locale ".concat(input.locale)]
                                    : []), true), (input.include_strings &&
                                    stringsRead.text === null &&
                                    input.locale === undefined
                                    ? [
                                        "No default res/values/strings.xml was found in the decoded workspace",
                                    ]
                                    : []), true), (parsedStrings.unparsedCount > 0
                                    ? [
                                        "String entries omitted due to malformed XML or unsupported markup: ".concat(String(parsedStrings.unparsedCount)),
                                    ]
                                    : []), true), (parsedStrings.entries.length > MAX_STRINGS
                                    ? [
                                        "strings reports the first ".concat(String(MAX_STRINGS), " of ").concat(String(parsedStrings.entries.length), " entries"),
                                    ]
                                    : []), true), (manifestRead.truncated
                                    ? [
                                        "manifest is truncated at ".concat(String(MANIFEST_MAX_BYTES), " bytes"),
                                    ]
                                    : []), true), (stringsRead.truncated
                                    ? [
                                        "strings.xml exceeds the ".concat(String(STRINGS_XML_MAX_BYTES), "-byte projection budget"),
                                    ]
                                    : []), true), (files.capped
                                    ? [
                                        "Decoded workspace enumeration stopped after ".concat(String(MAX_DECODED_ENTRIES_VISITED), " entries; decoded_file_count and locales may be partial"),
                                    ]
                                    : []), true), (cleanupFailure === null ? [] : [cleanupFailure]), true),
                            }))];
                    case 22:
                        cause_2 = _c.sent();
                        return [4 /*yield*/, removeWorkspace()];
                    case 23:
                        _c.sent();
                        cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause_2);
                        if (cancellation !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(failureWithCleanup(new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                                    cause: cancellation.reason,
                                })))];
                        return [2 /*return*/, (0, result_js_1.err)(failureWithCleanup((signal === null || signal === void 0 ? void 0 : signal.aborted) === true
                                ? new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause_2 })
                                : sourceAdmissionFailed
                                    ? new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause_2 })
                                    : cause_2 instanceof analysisErrorCore_js_1.AnalysisInputError
                                        ? cause_2
                                        : cause_2 instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
                                            cause_2 instanceof analysisErrorCore_js_1.AnalysisProtocolError
                                            ? cause_2
                                            : new analysisErrorCore_js_1.AnalysisProtocolError("Apktool resource projection failed", {
                                                cause: cause_2,
                                            })))];
                    case 24: return [4 /*yield*/, (source === null || source === void 0 ? void 0 : source.close().catch(function () { return undefined; }))];
                    case 25:
                        _c.sent();
                        return [7 /*endfinally*/];
                    case 26: return [2 /*return*/];
                }
            });
        });
    };
    return ApktoolProvider;
}());
exports.ApktoolProvider = ApktoolProvider;
_ApktoolProvider_pendingCommandOwners = new WeakMap(), _ApktoolProvider_retainProbeOwner = new WeakMap(), _ApktoolProvider_shutdown = new WeakMap(), _ApktoolProvider_active = new WeakMap(), _ApktoolProvider_closing = new WeakMap(), _ApktoolProvider_closePromise = new WeakMap(), _ApktoolProvider_instances = new WeakSet(), _ApktoolProvider_inspectAvailability = function _ApktoolProvider_inspectAvailability(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var environment, selection, cause_3;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    environment = this.operationEnvironment();
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 5]);
                    return [4 /*yield*/, (0, ApktoolConfiguration_js_1.resolveApktoolCommand)(environment, process.platform, signal)];
                case 2:
                    selection = _a.sent();
                    return [4 /*yield*/, (0, ApktoolConfiguration_js_1.inspectApktoolClient)(selection, signal, environment, process.platform, __classPrivateFieldGet(this, _ApktoolProvider_retainProbeOwner, "f"))];
                case 3:
                    _a.sent();
                    throwIfCancelled("inspect_apktool_client", signal);
                    return [2 /*return*/, {
                            status: "available",
                            code: null,
                            reason: null,
                            diagnostics: {
                                selected_command: selection.command,
                                command_source: selection.commandSource,
                            },
                        }];
                case 4:
                    cause_3 = _a.sent();
                    if (cause_3 instanceof ApktoolConfiguration_js_1.ApktoolConfigurationFailure) {
                        if (cause_3.cleanup !== undefined)
                            throw probeCleanupFailure("inspect_apktool_client", cause_3, cause_3.cleanup);
                        return [2 /*return*/, (0, ApktoolConfiguration_js_1.apktoolConfigurationAvailability)(cause_3)];
                    }
                    throw cause_3;
                case 5: return [2 /*return*/];
            }
        });
    });
}, _ApktoolProvider_execute = function _ApktoolProvider_execute(request, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var environment, selection, identity, cause_4, client, provider;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                    environment = this.operationEnvironment();
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 5]);
                    return [4 /*yield*/, (0, ApktoolConfiguration_js_1.resolveApktoolCommand)(environment, process.platform, signal)];
                case 2:
                    selection = _a.sent();
                    return [4 /*yield*/, (0, ApktoolConfiguration_js_1.inspectApktoolClient)(selection, signal, environment, process.platform, __classPrivateFieldGet(this, _ApktoolProvider_retainProbeOwner, "f"))];
                case 3:
                    identity = _a.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_4 = _a.sent();
                    if (cause_4 instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
                        cause_4 instanceof analysisErrorCore_js_1.AnalysisTimeoutError)
                        return [2 /*return*/, (0, result_js_1.err)(cause_4)];
                    if (cause_4 instanceof ApktoolConfiguration_js_1.ApktoolConfigurationFailure) {
                        if (cause_4.cleanup !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(probeCleanupFailure(request.operation, cause_4, cause_4.cleanup))];
                        return [2 /*return*/, (0, result_js_1.err)((0, providerConfigurationRefusal_js_1.providerConfigurationRefusal)(exports.APKTOOL_PROVIDER_IDENTITY.id, request.operation, cause_4))];
                    }
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("apktool version probe failed for ".concat(request.operation), { cause: cause_4 }))];
                case 5:
                    if (signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                    client = {
                        command: selection.command,
                        command_source: selection.commandSource,
                        apktool_version: identity.version,
                    };
                    provider = __assign(__assign({}, exports.APKTOOL_PROVIDER_IDENTITY), { version: identity.version });
                    if (request.operation === "inspect_apktool_client")
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({ client: client }, provider))];
                    return [2 /*return*/, this.decodeResources(request.operation, selection, environment, client, provider, request.input, signal)];
            }
        });
    });
}, _ApktoolProvider_track = function _ApktoolProvider_track(operation) {
    var _this = this;
    var settled = operation.then(function () { return undefined; }, function () { return undefined; });
    __classPrivateFieldGet(this, _ApktoolProvider_active, "f").add(settled);
    void settled.then(function () { return __classPrivateFieldGet(_this, _ApktoolProvider_active, "f").delete(settled); });
    return operation;
}, _ApktoolProvider_drainAndClean = function _ApktoolProvider_drainAndClean() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, retained, _i, _a, _b, owner, root, stopped, cause_5, _c, _d, path, cause_6;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0: return [4 /*yield*/, Promise.all(__classPrivateFieldGet(this, _ApktoolProvider_active, "f"))];
                case 1:
                    _e.sent();
                    failures = [];
                    retained = [];
                    _i = 0, _a = __classPrivateFieldGet(this, _ApktoolProvider_pendingCommandOwners, "f");
                    _e.label = 2;
                case 2:
                    if (!(_i < _a.length)) return [3 /*break*/, 7];
                    _b = _a[_i], owner = _b[0], root = _b[1];
                    _e.label = 3;
                case 3:
                    _e.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, owner.stop()];
                case 4:
                    stopped = _e.sent();
                    if (stopped.status === "incomplete")
                        throw new Error(stopped.reason);
                    __classPrivateFieldGet(this, _ApktoolProvider_pendingCommandOwners, "f").delete(owner);
                    return [3 /*break*/, 6];
                case 5:
                    cause_5 = _e.sent();
                    retained.push(root);
                    failures.push(new Error("apktool process cleanup remains incomplete for ".concat(root, ": ").concat(cause_5 instanceof Error ? cause_5.message : String(cause_5)), { cause: cause_5 }));
                    return [3 /*break*/, 6];
                case 6:
                    _i++;
                    return [3 /*break*/, 2];
                case 7:
                    // Ownership stays retained for a later close; report it as typed cleanup.
                    if (failures.length > 0)
                        throw new providerCleanupError_js_1.ProviderCleanupError(exports.APKTOOL_PROVIDER_IDENTITY.id, retained, {
                            reason: failures
                                .map(function (failure) {
                                return failure instanceof Error ? failure.message : String(failure);
                            })
                                .join("; "),
                        }, {
                            operation: "close",
                            cause: new AggregateError(failures, "Apktool process cleanup failed"),
                        });
                    _c = 0, _d = this.workspaces;
                    _e.label = 8;
                case 8:
                    if (!(_c < _d.length)) return [3 /*break*/, 13];
                    path = _d[_c];
                    _e.label = 9;
                case 9:
                    _e.trys.push([9, 11, , 12]);
                    return [4 /*yield*/, this.removeWorkspace(path)];
                case 10:
                    _e.sent();
                    this.workspaces.delete(path);
                    return [3 /*break*/, 12];
                case 11:
                    cause_6 = _e.sent();
                    failures.push(cause_6);
                    return [3 /*break*/, 12];
                case 12:
                    _c++;
                    return [3 /*break*/, 8];
                case 13:
                    if (failures.length > 0)
                        throw new AggregateError(failures, "Apktool workspace cleanup failed");
                    return [2 /*return*/];
            }
        });
    });
};
