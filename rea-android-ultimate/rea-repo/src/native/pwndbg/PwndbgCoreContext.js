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
exports.recordedCrashStageOutput = exports.inspectPwndbgCore = void 0;
var ArtifactFileOperation_js_1 = require("../../artifacts/ArtifactFileOperation.js");
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var recordedCrash_js_1 = require("../../domain/native/recordedCrash.js");
var readStableArtifact_js_1 = require("../../artifacts/readStableArtifact.js");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var PwntoolsFailures_js_1 = require("../pwntools/PwntoolsFailures.js");
var PwntoolsRelease_js_1 = require("../pwntools/PwntoolsRelease.js");
var PwntoolsResourceLimits_js_1 = require("../pwntools/PwntoolsResourceLimits.js");
var OPERATION = "inspect_recorded_crash";
var replySchema = zod_1.z.discriminatedUnion("ok", [
    zod_1.z.strictObject({ ok: zod_1.z.literal(true), value: recordedCrash_js_1.recordedCrashDebuggerSchema }),
    zod_1.z.strictObject({
        ok: zod_1.z.literal(false),
        reason: zod_1.z.enum([
            "unavailable",
            "unsupported",
            "decoder",
            "format",
            "output-limit",
        ]),
        message: zod_1.z.string(),
    }),
]);
/** Add mapping candidates from an owned core-only debugger, using the existing snapshot. */
var inspectPwndbgCore = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var gdb, entry, venv, unavailable, checkCancelled, _i, _c, _d, key, path, kind, mode, information, cause_1, stage, requestPath, replyPath, output, failureContext, failure, execution, reply, raw, cause_2, error_1, error, cause_3, primary, _e, _f, _g;
    var _h, _j, _k, _l, _m, _o, _p, _q, _r, _s;
    var environment = _b.environment, rootPath = _b.rootPath, resources = _b.resources, diagnostics = _b.diagnostics, options = _b.options, runCommand = _b.runCommand, probePath = _b.probePath;
    return __generator(this, function (_t) {
        switch (_t.label) {
            case 0:
                gdb = (_h = environment.REA_PWNDBG_GDB) !== null && _h !== void 0 ? _h : "/usr/bin/gdb";
                entry = (_j = environment.REA_PWNDBG_GDBINIT) !== null && _j !== void 0 ? _j : "";
                venv = (_k = environment.REA_PWNDBG_VENV_PATH) !== null && _k !== void 0 ? _k : "";
                unavailable = function (message, cause) {
                    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("pwndbg-core", OPERATION, message, __assign(__assign({}, (cause === undefined ? {} : { cause: cause })), { userMessage: message, capturedOutput: diagnostics }));
                };
                checkCancelled = function () {
                    var _a;
                    if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                            capturedOutput: diagnostics,
                        });
                };
                checkCancelled();
                _i = 0, _c = [
                    ["REA_PWNDBG_GDB", gdb, "file"],
                    ["REA_PWNDBG_GDBINIT", entry, "file"],
                    ["REA_PWNDBG_VENV_PATH", venv, "directory"],
                ];
                _t.label = 1;
            case 1:
                if (!(_i < _c.length)) return [3 /*break*/, 10];
                _d = _c[_i], key = _d[0], path = _d[1], kind = _d[2];
                _t.label = 2;
            case 2:
                _t.trys.push([2, 8, , 9]);
                checkCancelled();
                if (!(0, node_path_1.isAbsolute)(path))
                    throw new Error("Expected an absolute caller-supplied path.");
                mode = key === "REA_PWNDBG_GDB" ? node_fs_1.constants.X_OK : node_fs_1.constants.R_OK;
                if (!(probePath !== undefined)) return [3 /*break*/, 4];
                return [4 /*yield*/, probePath(path, kind, mode)];
            case 3:
                _t.sent();
                return [3 /*break*/, 7];
            case 4: return [4 /*yield*/, (0, promises_1.access)(path, mode)];
            case 5:
                _t.sent();
                checkCancelled();
                return [4 /*yield*/, (0, promises_1.stat)(path)];
            case 6:
                information = _t.sent();
                checkCancelled();
                if (kind === "file" ? !information.isFile() : !information.isDirectory())
                    throw new Error("Expected a ".concat(kind, "."));
                _t.label = 7;
            case 7:
                checkCancelled();
                return [3 /*break*/, 9];
            case 8:
                cause_1 = _t.sent();
                if ((_l = options === null || options === void 0 ? void 0 : options.signal) === null || _l === void 0 ? void 0 : _l.aborted)
                    checkCancelled();
                throw unavailable("".concat(key, " is unavailable at ").concat(path, ": ").concat(cause_1 instanceof Error ? cause_1.message : String(cause_1), ". Configure the requested core-only context, or omit include_debugger_context for basic recorded evidence."), cause_1);
            case 9:
                _i++;
                return [3 /*break*/, 1];
            case 10:
                checkCancelled();
                stage = (0, node_path_1.join)(rootPath, "debugger");
                return [4 /*yield*/, (0, promises_1.mkdir)(stage, { mode: 448 })];
            case 11:
                _t.sent();
                requestPath = (0, node_path_1.join)(stage, "request.json");
                replyPath = (0, node_path_1.join)(stage, "reply.json");
                return [4 /*yield*/, (0, promises_1.writeFile)(requestPath, JSON.stringify({
                        snapshot_path: (0, node_path_1.join)(rootPath, "object.snapshot"),
                        reply_path: replyPath,
                        gdb: gdb,
                        gdbinit: entry,
                        venv: venv,
                    }), { flag: "wx", mode: 384 })];
            case 12:
                _t.sent();
                failureContext = {
                    operation: OPERATION,
                    providerId: "pwndbg-core",
                    precedingOutput: diagnostics,
                };
                failure = function (cause) {
                    var _a;
                    return (0, PwntoolsFailures_js_1.pwntoolsDecoderFailure)(cause, "debugger", gdb, (_a = environment.REA_PWNTOOLS_PYTHON) !== null && _a !== void 0 ? _a : "", {}, failureContext);
                };
                _t.label = 13;
            case 13:
                _t.trys.push([13, 19, , 23]);
                (_m = options === null || options === void 0 ? void 0 : options.signal) === null || _m === void 0 ? void 0 : _m.throwIfAborted();
                return [4 /*yield*/, runCommand({
                        command: (_o = environment.REA_PWNTOOLS_PYTHON) !== null && _o !== void 0 ? _o : "",
                        arguments: [
                            "-I",
                            (0, node_url_1.fileURLToPath)(new URL("../../../bridge/pwndbg/launch.py", import.meta.url)),
                            (0, node_path_1.join)(stage, "resource.failure"),
                            requestPath,
                        ],
                        cwd: stage,
                        runId: "rea-recorded-core-debugger-".concat((0, node_crypto_1.randomUUID)()),
                        hostEnvironment: __assign(__assign({}, environment), { PWNDBG_NO_AUTOUPDATE: "1", PWNDBG_VENV_PATH: venv, PWNLIB_NOTERM: "1", TERM: "dumb", HOME: stage, XDG_CACHE_HOME: (0, node_path_1.join)(stage, "cache"), XDG_CONFIG_HOME: (0, node_path_1.join)(stage, "config"), PYTHONNOUSERSITE: "1", OPENBLAS_NUM_THREADS: "1", OMP_NUM_THREADS: "1" }),
                    }, failure)];
            case 14:
                execution = _t.sent();
                output = (0, PwntoolsFailures_js_1.capturedPwntoolsOutput)(execution);
                reply = void 0;
                _t.label = 15;
            case 15:
                _t.trys.push([15, 17, , 18]);
                return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(replyPath, PwntoolsRelease_js_1.PWNTOOLS_LIMITS.outputBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, resources)];
            case 16:
                raw = _t.sent();
                reply = replySchema.parse(JSON.parse(raw.bytes.toString("utf8")));
                return [3 /*break*/, 18];
            case 17:
                cause_2 = _t.sent();
                if (cause_2 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                    (cause_2.reason === "cancelled" ||
                        (cause_2 instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure &&
                            cause_2.fileCleanupFailure.outcome.kind === "completed" &&
                            ((_p = options === null || options === void 0 ? void 0 : options.signal) === null || _p === void 0 ? void 0 : _p.aborted)))) {
                    error_1 = new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, __assign({ cause: cause_2.reason === "cancelled"
                            ? (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause_2)
                            : (_q = options === null || options === void 0 ? void 0 : options.signal) === null || _q === void 0 ? void 0 : _q.reason, capturedOutput: (0, exports.recordedCrashStageOutput)(diagnostics, output) }, (cause_2 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                        cause_2.cleanup !== undefined
                        ? { cleanup: cause_2.cleanup }
                        : {})));
                    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_2, error_1);
                    throw error_1;
                }
                error = new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Core-only debugger reply failed: ".concat(cause_2 instanceof Error ? cause_2.message : String(cause_2)), __assign(__assign({ cause: cause_2 }, (cause_2 instanceof ArtifactReader_js_1.ArtifactReaderFailure
                    ? { cleanup: cause_2.cleanup }
                    : {})), { capturedOutput: (0, exports.recordedCrashStageOutput)(diagnostics, output) }));
                (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_2, error);
                throw error;
            case 18:
                if (!reply.ok) {
                    if (reply.reason === "unavailable" || reply.reason === "unsupported")
                        throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("pwndbg-core", OPERATION, reply.message, {
                            userMessage: reply.message,
                            capturedOutput: (0, exports.recordedCrashStageOutput)(diagnostics, output),
                        });
                    if (reply.reason === "format" || reply.reason === "output-limit")
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, reply.message, {
                            capturedOutput: (0, exports.recordedCrashStageOutput)(diagnostics, output),
                        });
                    throw new providerAdapterError_js_1.ProviderAdapterError("pwndbg-core", OPERATION, {
                        diagnostics: {
                            stage: "debugger",
                            reason: reply.message,
                            captured_output: __assign({}, (0, exports.recordedCrashStageOutput)(diagnostics, output)),
                        },
                    });
                }
                if (reply.value.status !== "available")
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Requested debugger context returned no core evidence.", { capturedOutput: (0, exports.recordedCrashStageOutput)(diagnostics, output) });
                return [2 /*return*/, __assign(__assign({}, reply.value), { diagnostics: output })];
            case 19:
                cause_3 = _t.sent();
                if (cause_3 instanceof analysisErrorBase_js_1.AnalysisError && cause_3.cleanupIncomplete)
                    throw cause_3;
                if (!(((_r = options === null || options === void 0 ? void 0 : options.signal) === null || _r === void 0 ? void 0 : _r.aborted) &&
                    (cause_3 === options.signal.reason ||
                        (cause_3 instanceof Error && cause_3.name === "AbortError")))) return [3 /*break*/, 20];
                _e = new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                    capturedOutput: (0, exports.recordedCrashStageOutput)(diagnostics, output),
                });
                return [3 /*break*/, 22];
            case 20:
                _f = PwntoolsFailures_js_1.pwntoolsDecoderFailure;
                _g = [cause_3,
                    "debugger",
                    gdb, (_s = environment.REA_PWNTOOLS_PYTHON) !== null && _s !== void 0 ? _s : ""];
                return [4 /*yield*/, (0, PwntoolsResourceLimits_js_1.readPwntoolsFailureEvidence)(cause_3, stage, resources)];
            case 21:
                _e = _f.apply(void 0, _g.concat([_t.sent(), failureContext]));
                _t.label = 22;
            case 22:
                primary = _e;
                throw primary;
            case 23: return [2 /*return*/];
        }
    });
}); };
exports.inspectPwndbgCore = inspectPwndbgCore;
/** Preserve both stages' exact text and their independently observed truncation state. */
var recordedCrashStageOutput = function (basic, debuggerOutput) {
    return debuggerOutput === undefined
        ? basic
        : {
            stdout: "[core decoder]\n".concat(basic.stdout, "\n[debugger]\n").concat(debuggerOutput.stdout),
            stderr: "[core decoder]\n".concat(basic.stderr, "\n[debugger]\n").concat(debuggerOutput.stderr),
            truncated: basic.truncated || debuggerOutput.truncated,
        };
};
exports.recordedCrashStageOutput = recordedCrashStageOutput;
