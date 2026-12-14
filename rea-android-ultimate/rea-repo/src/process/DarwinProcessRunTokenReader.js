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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
var _DarwinProcessOwnershipInspectionError_cleanupOwner;
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDarwinProcessRunTokenReader = exports.DarwinProcessOwnershipInspectionError = exports.resolveSwiftcCompileTimeoutMs = exports.SWIFTC_INTERRUPT = void 0;
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var zod_1 = require("zod");
var providerStartupTimeout_js_1 = require("../config/providerStartupTimeout.js");
var result_js_1 = require("../domain/result.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var safeJson_js_1 = require("../domain/safeJson.js");
var boundedUtf8Text_js_1 = require("./boundedUtf8Text.js");
var ExecFileOutput_js_1 = require("./ExecFileOutput.js");
var responseSchema = zod_1.z.strictObject({
    results: zod_1.z.array(zod_1.z.discriminatedUnion("state", [
        zod_1.z.strictObject({
            pid: zod_1.z.number().int().positive(),
            state: zod_1.z.literal("readable"),
            run_id: zod_1.z.string().optional(),
            reason: zod_1.z.null().optional(),
        }),
        zod_1.z.strictObject({
            pid: zod_1.z.number().int().positive(),
            state: zod_1.z.literal("unavailable"),
            run_id: zod_1.z.union([zod_1.z.string(), zod_1.z.null()]).optional(),
            reason: zod_1.z.string().min(1),
        }),
    ])),
});
var identityResponseSchema = zod_1.z.strictObject({
    results: zod_1.z.array(zod_1.z.discriminatedUnion("state", [
        zod_1.z.strictObject({
            pid: zod_1.z.number().int().positive(),
            state: zod_1.z.literal("readable"),
            identity: zod_1.z.string().min(1),
            reason: zod_1.z.null().optional(),
        }),
        zod_1.z.strictObject({
            pid: zod_1.z.number().int().positive(),
            state: zod_1.z.literal("unavailable"),
            identity: zod_1.z.null().optional(),
            reason: zod_1.z.string().min(1),
        }),
    ])),
});
var sourceFiles = [
    (0, node_url_1.fileURLToPath)(new URL("../../bridge/process/ProcessRunTokenReader.swift", import.meta.url)),
    (0, node_url_1.fileURLToPath)(new URL("../../bridge/process/ProcessRunTokenReaderMain.swift", import.meta.url)),
];
/**
 * swift-driver runs each frontend job in its own process group. On SIGINT it
 * stops those jobs and deletes their objects before exiting; on SIGTERM it
 * exits while a job can still write objects under TMPDIR.
 */
exports.SWIFTC_INTERRUPT = "SIGINT";
/**
 * Resolve the Darwin ownership-helper compile deadline from an explicit option
 * or `REA_SWIFTC_COMPILE_TIMEOUT_MS`. The default matches the measured fresh
 * Swift SDK cache on the supported Intel macOS VM (about 88s), so compilation
 * stays bounded independently of short provider version probes. Invalid ambient
 * values fall back to the default; `parseConfig` still rejects them at CLI/MCP
 * admission.
 */
var resolveSwiftcCompileTimeoutMs = function (options) {
    var _a;
    if (options === void 0) { options = {}; }
    if (options.compileTimeoutMs !== undefined)
        return options.compileTimeoutMs;
    var raw = ((_a = options.environment) !== null && _a !== void 0 ? _a : process.env)
        .REA_SWIFTC_COMPILE_TIMEOUT_MS;
    if (raw === undefined)
        return providerStartupTimeout_js_1.DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS;
    var parsed = providerStartupTimeout_js_1.providerStartupTimeoutSchema.safeParse(raw);
    return parsed.success ? parsed.data : providerStartupTimeout_js_1.DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS;
};
exports.resolveSwiftcCompileTimeoutMs = resolveSwiftcCompileTimeoutMs;
/** Bound on compiler diagnostics embedded in the inspection failure text. */
var STDERR_EXCERPT_LIMIT = 512;
/** The native Darwin process-ownership reader could not be prepared. */
var DarwinProcessOwnershipInspectionError = /** @class */ (function (_super) {
    __extends(DarwinProcessOwnershipInspectionError, _super);
    function DarwinProcessOwnershipInspectionError(message, options) {
        var _this = this;
        var _a = options !== null && options !== void 0 ? options : {}, compilerOutcome = _a.compilerOutcome, capturedOutput = _a.capturedOutput, cleanupFailure = _a.cleanupFailure, cleanupOwner = _a.cleanupOwner, cancellation = _a.cancellation, errorOptions = __rest(_a, ["compilerOutcome", "capturedOutput", "cleanupFailure", "cleanupOwner", "cancellation"]);
        _this = _super.call(this, message, errorOptions) || this;
        _DarwinProcessOwnershipInspectionError_cleanupOwner.set(_this, void 0);
        _this.name = "DarwinProcessOwnershipInspectionError";
        _this.compilerOutcome = compilerOutcome;
        _this.capturedOutput = capturedOutput;
        __classPrivateFieldSet(_this, _DarwinProcessOwnershipInspectionError_cleanupOwner, cleanupOwner, "f");
        _this.cleanupFailure = cleanupFailure;
        _this.cancellation = cancellation;
        return _this;
    }
    Object.defineProperty(DarwinProcessOwnershipInspectionError.prototype, "cleanupOwner", {
        get: function () {
            return __classPrivateFieldGet(this, _DarwinProcessOwnershipInspectionError_cleanupOwner, "f");
        },
        enumerable: false,
        configurable: true
    });
    /** Preserve the physical preparation failure while following the exact cleanup owner. */
    DarwinProcessOwnershipInspectionError.prototype.withCleanupFailure = function (cleanup, owner) {
        var combined = this.cleanupFailure === undefined || this.cleanupFailure === cleanup
            ? cleanup
            : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(this.cleanupFailure, cleanup).bindCleanupDependencies([this.cleanupFailure, cleanup]);
        return new DarwinProcessOwnershipInspectionError(this.message, __assign(__assign(__assign(__assign(__assign({}, (Object.hasOwn(this, "cause") ? { cause: this.cause } : {})), (this.compilerOutcome === undefined
            ? {}
            : { compilerOutcome: this.compilerOutcome })), (this.capturedOutput === undefined
            ? {}
            : { capturedOutput: this.capturedOutput })), { cleanupFailure: combined, cleanupOwner: owner !== null && owner !== void 0 ? owner : this.cleanupOwner }), (this.cancellation === undefined
            ? {}
            : { cancellation: this.cancellation })));
    };
    return DarwinProcessOwnershipInspectionError;
}(Error));
exports.DarwinProcessOwnershipInspectionError = DarwinProcessOwnershipInspectionError;
_DarwinProcessOwnershipInspectionError_cleanupOwner = new WeakMap();
var MAX_COMPILER_OUTPUT_BYTES = 8 * 1024;
var compilerFailureFacts = function (cause, timeoutMs) {
    var failure = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause);
    if (failure === undefined)
        return undefined;
    var stderr = (0, boundedUtf8Text_js_1.boundedUtf8Text)(failure.stderr, MAX_COMPILER_OUTPUT_BYTES);
    var stdout = (0, boundedUtf8Text_js_1.boundedUtf8Text)(failure.stdout, MAX_COMPILER_OUTPUT_BYTES);
    var outcome = failure.code === "ETIMEDOUT"
        ? "timed_out"
        : typeof failure.code === "number"
            ? "exited"
            : failure.signal !== null
                ? "signaled"
                : failure.code === "ENOENT"
                    ? "spawn_failed"
                    : "failed";
    return {
        outcome: __assign(__assign(__assign({ outcome: outcome, code: failure.code, signal: failure.signal, stderr: stderr.text }, (failure.stderrBytes === undefined
            ? {}
            : { stderrBytes: failure.stderrBytes })), { stderrTruncated: stderr.truncated, outputTruncated: failure.outputTruncated, killed: failure.killed }), (outcome === "timed_out" ? { timeoutMs: timeoutMs } : {})),
        capturedOutput: __assign(__assign(__assign({ stdout: stdout.text, stderr: stderr.text, truncated: stdout.truncated || stderr.truncated || failure.outputTruncated }, (failure.stdoutBytes === undefined
            ? {}
            : { stdout_bytes: failure.stdoutBytes })), (failure.stderrBytes === undefined
            ? {}
            : { stderr_bytes: failure.stderrBytes })), { exit_code: typeof failure.code === "number" ? failure.code : null, signal: failure.signal }),
    };
};
var compilerOutcomeDescription = function (outcome, fallbackCode) {
    var _a;
    if (outcome === undefined)
        return "compiler result: ".concat(String(fallbackCode));
    if (outcome.outcome === "exited")
        return "compiler result: exit code ".concat(String(outcome.code));
    if (outcome.outcome === "timed_out")
        return "compiler result: timed out after ".concat(String(outcome.timeoutMs), " ms");
    if (outcome.outcome === "signaled")
        return "compiler result: stopped by signal ".concat((_a = outcome.signal) !== null && _a !== void 0 ? _a : "an unknown signal");
    return "compiler result: ".concat(String(outcome.code));
};
var compilerInspectionError = function (cause, timeoutMs, compiler) {
    var _a, _b;
    var facts = compilerFailureFacts(cause, timeoutMs);
    var outcome = facts === null || facts === void 0 ? void 0 : facts.outcome;
    var code = (_a = outcome === null || outcome === void 0 ? void 0 : outcome.code) !== null && _a !== void 0 ? _a : "unknown";
    var description = compilerOutcomeDescription(outcome, code);
    var launcher = compiler.kind === "xcrun"
        ? "xcrun"
        : "the selected Swift compiler (REA_DARWIN_SWIFTC_PATH)";
    var prefix = code === "ENOENT"
        ? "macOS process ownership inspection requires the Apple Swift compiler via ".concat(launcher)
        : "macOS process ownership helper compilation failed via ".concat(launcher);
    var stderr = (0, boundedUtf8Text_js_1.boundedUtf8Text)((_b = outcome === null || outcome === void 0 ? void 0 : outcome.stderr) !== null && _b !== void 0 ? _b : "", STDERR_EXCERPT_LIMIT);
    var diagnostics = stderr.text.trim();
    var truncated = stderr.truncated ||
        (outcome === null || outcome === void 0 ? void 0 : outcome.stderrTruncated) === true ||
        (outcome === null || outcome === void 0 ? void 0 : outcome.outputTruncated) === true;
    var suffix = diagnostics
        ? ": ".concat(diagnostics).concat(truncated ? "… [diagnostics truncated]" : "")
        : outcome === undefined
            ? ": ".concat(cause instanceof Error ? cause.message : String(cause))
            : ": no compiler diagnostics were captured";
    return new DarwinProcessOwnershipInspectionError("".concat(prefix, " (").concat(description, ")").concat(suffix), __assign({ cause: cause }, (facts === undefined
        ? {}
        : {
            compilerOutcome: facts.outcome,
            capturedOutput: facts.capturedOutput,
        })));
};
var abortReason = function (signal) {
    if (signal.reason !== undefined)
        return signal.reason;
    var error = new Error("The operation was aborted");
    error.name = "AbortError";
    return error;
};
var isExpectedAbort = function (cause, signal) {
    return signal.aborted &&
        (cause === signal.reason ||
            (cause instanceof Error && cause.name === "AbortError"));
};
var waitForCompilation = function (operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!(signal === undefined)) return [3 /*break*/, 2];
                _a = { kind: "completed" };
                return [4 /*yield*/, operation.promise];
            case 1: return [2 /*return*/, (_a.result = _b.sent(), _a)];
            case 2: return [2 /*return*/, new Promise(function (resolve) {
                    var completed = false;
                    var finish = function (outcome) {
                        if (completed)
                            return;
                        completed = true;
                        signal.removeEventListener("abort", onAbort);
                        resolve(outcome);
                    };
                    var onAbort = function () {
                        // Finalization belongs to an already observed physical failure.
                        if (operation.primaryFailure !== undefined)
                            return;
                        finish({ kind: "cancelled", reason: signal.reason });
                    };
                    signal.addEventListener("abort", onAbort, { once: true });
                    void operation.promise.then(function (result) {
                        return finish({ kind: "completed", result: result });
                    });
                    if (signal.aborted)
                        onAbort();
                })];
        }
    });
}); };
/** Compile and retain the narrow Darwin sysctl reader for this REA process. */
var createDarwinProcessRunTokenReader = function (options) {
    var _a, _b;
    if (options === void 0) { options = {}; }
    var compiler = (_a = options.compiler) !== null && _a !== void 0 ? _a : {
        kind: "xcrun",
        executable: "/usr/bin/xcrun",
    };
    var compilerTimeoutMs = (0, exports.resolveSwiftcCompileTimeoutMs)(options);
    var moduleCachePath = (_b = options.moduleCachePath) !== null && _b !== void 0 ? _b : "";
    var root;
    var executable;
    var compilation;
    var closePromise;
    var closed = false;
    var exitCleanupInstalled = false;
    var cleanupAtExit = function () {
        if (root !== undefined)
            (0, node_fs_1.rmSync)(root.path, { recursive: true, force: true });
    };
    var cleanupRoot = function (target) {
        var _a;
        if (target === void 0) { target = root; }
        if (target === undefined)
            return Promise.resolve();
        (_a = target.cleanupPromise) !== null && _a !== void 0 ? _a : (target.cleanupPromise = Promise.resolve()
            .then(function () { return __awaiter(void 0, void 0, void 0, function () {
            var cause_1, failure;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, (0, promises_1.rm)(target.path, { recursive: true, force: true })];
                    case 1:
                        _b.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_1 = _b.sent();
                        failure = new providerCleanupError_js_1.ProviderCleanupError("process-ownership", [target.path], {
                            reason: "The Darwin ownership helper root remains owned until removal succeeds.",
                        }, { cause: cause_1, operation: "prepare_owned_process" });
                        if (target.cleanupAnchor === undefined)
                            target.cleanupAnchor = failure;
                        else
                            failure.bindCleanupDependencies([target.cleanupAnchor]);
                        throw failure;
                    case 3:
                        (_a = target.cleanupAnchor) === null || _a === void 0 ? void 0 : _a.resolveCleanup();
                        target.cleanupAnchor = undefined;
                        if (root !== target)
                            return [2 /*return*/];
                        root = undefined;
                        executable = undefined;
                        if (exitCleanupInstalled)
                            process.removeListener("exit", cleanupAtExit);
                        exitCleanupInstalled = false;
                        return [2 /*return*/];
                }
            });
        }); })
            .catch(function (cause) {
            target.cleanupPromise = undefined;
            throw cause;
        }));
        return target.cleanupPromise;
    };
    var runCompilation = function (operation) { return __awaiter(void 0, void 0, void 0, function () {
        var signal, operationRoot, output, compilerTemporary, compilerEnvironment, compilerArguments, cause_2, cause_3, cleanup_1, primary;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    signal = operation.controller.signal;
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 11, , 16]);
                    if (compiler.kind === "swiftc" &&
                        (!(0, node_path_1.isAbsolute)(compiler.executable) || !(0, node_path_1.isAbsolute)(compiler.sdkRoot))) {
                        throw new DarwinProcessOwnershipInspectionError("Direct Darwin helper compilation requires absolute REA_DARWIN_SWIFTC_PATH and SDKROOT paths selecting a compatible installed Swift compiler and macOS SDK.");
                    }
                    _a = {};
                    return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-process-token-"))];
                case 2:
                    operationRoot = (_a.path = _b.sent(),
                        _a);
                    root = operationRoot;
                    process.once("exit", cleanupAtExit);
                    exitCleanupInstalled = true;
                    if (signal.aborted || closed)
                        throw abortReason(signal);
                    output = (0, node_path_1.join)(operationRoot.path, "reader");
                    compilerTemporary = (0, node_path_1.join)(operationRoot.path, "tmp");
                    return [4 /*yield*/, (0, promises_1.mkdir)(compilerTemporary)];
                case 3:
                    _b.sent();
                    compilerEnvironment = __assign(__assign({}, process.env), { TMPDIR: compilerTemporary });
                    compilerArguments = compiler.kind === "xcrun" ? ["swiftc"] : ["-sdk", compiler.sdkRoot];
                    if (compiler.kind === "swiftc")
                        compilerEnvironment.SDKROOT = compiler.sdkRoot;
                    if (!(moduleCachePath === "")) return [3 /*break*/, 4];
                    // Use Swift's reusable default cache for REA's internal helper compilation.
                    delete compilerEnvironment.CLANG_MODULE_CACHE_PATH;
                    return [3 /*break*/, 6];
                case 4: return [4 /*yield*/, (0, promises_1.mkdir)(moduleCachePath, { recursive: true })];
                case 5:
                    _b.sent();
                    compilerArguments.push("-module-cache-path", moduleCachePath);
                    compilerEnvironment.CLANG_MODULE_CACHE_PATH = moduleCachePath;
                    _b.label = 6;
                case 6:
                    compilerArguments.push.apply(compilerArguments, __spreadArray(__spreadArray([], sourceFiles, false), ["-o", output], false));
                    _b.label = 7;
                case 7:
                    _b.trys.push([7, 9, , 10]);
                    return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)(compiler.executable, compilerArguments, {
                            timeout: compilerTimeoutMs,
                            maxBuffer: 1024 * 1024,
                            signal: signal,
                            stopSignal: exports.SWIFTC_INTERRUPT,
                            env: compilerEnvironment,
                        })];
                case 8:
                    _b.sent();
                    return [3 /*break*/, 10];
                case 9:
                    cause_2 = _b.sent();
                    if (isExpectedAbort(cause_2, signal))
                        throw cause_2;
                    throw compilerInspectionError(cause_2, compilerTimeoutMs, compiler);
                case 10:
                    if (signal.aborted || closed)
                        throw abortReason(signal);
                    executable = output;
                    return [2 /*return*/, output];
                case 11:
                    cause_3 = _b.sent();
                    operation.primaryFailure = { cause: cause_3 };
                    if (!(operationRoot !== undefined)) return [3 /*break*/, 15];
                    _b.label = 12;
                case 12:
                    _b.trys.push([12, 14, , 15]);
                    return [4 /*yield*/, cleanupRoot(operationRoot)];
                case 13:
                    _b.sent();
                    return [3 /*break*/, 15];
                case 14:
                    cleanup_1 = _b.sent();
                    if (!(cleanup_1 instanceof providerCleanupError_js_1.ProviderCleanupError))
                        throw cleanup_1;
                    primary = cause_3 instanceof DarwinProcessOwnershipInspectionError
                        ? cause_3
                        : new DarwinProcessOwnershipInspectionError("Darwin process ownership helper preparation failed", { cause: cause_3 });
                    throw primary.withCleanupFailure(cleanup_1, {
                        close: function () { return cleanupRoot(operationRoot); },
                    });
                case 15: throw cause_3;
                case 16: return [2 /*return*/];
            }
        });
    }); };
    var beginCompilation = function () {
        var controller = new AbortController();
        var operation = {
            controller: controller,
            promise: Promise.resolve()
                .then(function () { return runCompilation(operation); })
                .then(result_js_1.ok, result_js_1.err)
                .finally(function () {
                operation.settled = true;
                if (compilation === operation)
                    compilation = undefined;
            }),
            waiters: 0,
            aborting: false,
            settled: false,
        };
        compilation = operation;
        return operation;
    };
    var compile = function (signal) { return __awaiter(void 0, void 0, void 0, function () {
        var operation, waited_1, waited, finalized;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (closed)
                        throw new Error("Darwin process token reader is closed");
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    _a.label = 1;
                case 1:
                    if (!true) return [3 /*break*/, 9];
                    if (closed)
                        throw new Error("Darwin process token reader is closed");
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    if (executable !== undefined)
                        return [2 /*return*/, executable];
                    if (!(compilation === undefined && root !== undefined)) return [3 /*break*/, 3];
                    return [4 /*yield*/, cleanupRoot()];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 1];
                case 3:
                    operation = compilation;
                    if (!((operation === null || operation === void 0 ? void 0 : operation.aborting) === true)) return [3 /*break*/, 5];
                    return [4 /*yield*/, waitForCompilation(operation, signal)];
                case 4:
                    waited_1 = _a.sent();
                    if (waited_1.kind === "cancelled")
                        throw waited_1.reason;
                    if (!waited_1.result.ok &&
                        waited_1.result.error instanceof
                            DarwinProcessOwnershipInspectionError &&
                        waited_1.result.error.cleanupFailure !== undefined)
                        throw waited_1.result.error;
                    return [3 /*break*/, 1];
                case 5:
                    operation !== null && operation !== void 0 ? operation : (operation = beginCompilation());
                    operation.waiters += 1;
                    return [4 /*yield*/, waitForCompilation(operation, signal)];
                case 6:
                    waited = _a.sent();
                    operation.waiters -= 1;
                    if (!(operation.waiters === 0 &&
                        !operation.settled &&
                        !operation.aborting)) return [3 /*break*/, 8];
                    operation.aborting = true;
                    operation.controller.abort();
                    return [4 /*yield*/, operation.promise];
                case 7:
                    finalized = _a.sent();
                    if (waited.kind === "cancelled" &&
                        !finalized.ok &&
                        finalized.error instanceof DarwinProcessOwnershipInspectionError &&
                        finalized.error.cleanupFailure !== undefined) {
                        throw new DarwinProcessOwnershipInspectionError("Darwin process ownership helper preparation was cancelled", {
                            cause: waited.reason,
                            cancellation: { reason: waited.reason },
                            cleanupFailure: finalized.error.cleanupFailure,
                            cleanupOwner: finalized.error.cleanupOwner,
                        });
                    }
                    _a.label = 8;
                case 8:
                    if (waited.kind === "cancelled")
                        throw waited.reason;
                    if (!waited.result.ok)
                        throw waited.result.error;
                    return [2 /*return*/, waited.result.value];
                case 9: return [2 /*return*/];
            }
        });
    }); };
    var read = function (processes, signal) { return __awaiter(void 0, void 0, void 0, function () {
        var binary, pids, stdout, decoded, parsed, requested, observations, _i, _a, result;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    if (processes.length === 0)
                        return [2 /*return*/, new Map()];
                    return [4 /*yield*/, compile(signal)];
                case 1:
                    binary = _c.sent();
                    pids = processes.map(function (_a) {
                        var pid = _a.pid;
                        return String(pid);
                    });
                    return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)(binary, pids, __assign({ timeout: 15000 }, (signal === undefined ? {} : { signal: signal })))];
                case 2:
                    stdout = (_c.sent()).stdout;
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    decoded = (0, safeJson_js_1.safeParseJson)(stdout);
                    if (!decoded.ok)
                        throw new Error("macOS process token helper returned invalid JSON: ".concat(decoded.error), { cause: decoded.cause });
                    parsed = responseSchema.safeParse(decoded.value);
                    if (!parsed.success)
                        throw new Error("macOS process token helper returned an invalid response", {
                            cause: parsed.error,
                        });
                    requested = new Set(processes.map(function (_a) {
                        var pid = _a.pid;
                        return pid;
                    }));
                    observations = new Map();
                    for (_i = 0, _a = parsed.data.results; _i < _a.length; _i++) {
                        result = _a[_i];
                        if (!requested.has(result.pid) || observations.has(result.pid))
                            throw new Error("macOS process token helper returned an unexpected PID set");
                        observations.set(result.pid, result.state === "readable"
                            ? { state: "readable", runId: result.run_id }
                            : {
                                state: "unavailable",
                                reason: (_b = result.reason) !== null && _b !== void 0 ? _b : "process token observation is unavailable",
                            });
                    }
                    if (observations.size !== requested.size)
                        throw new Error("macOS process token helper returned an incomplete PID set");
                    return [2 /*return*/, observations];
            }
        });
    }); };
    var identities = function (processes, signal) { return __awaiter(void 0, void 0, void 0, function () {
        var binary, pids, stdout, decoded, parsed, requested, observations, _i, _a, result;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (processes.length === 0)
                        return [2 /*return*/, new Map()];
                    return [4 /*yield*/, compile(signal)];
                case 1:
                    binary = _b.sent();
                    pids = processes.map(function (_a) {
                        var pid = _a.pid;
                        return String(pid);
                    });
                    return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)(binary, __spreadArray(["--identities"], pids, true), __assign({ timeout: 15000 }, (signal === undefined ? {} : { signal: signal })))];
                case 2:
                    stdout = (_b.sent()).stdout;
                    decoded = (0, safeJson_js_1.safeParseJson)(stdout);
                    if (!decoded.ok)
                        throw new Error("macOS process identity helper returned invalid JSON: ".concat(decoded.error), { cause: decoded.cause });
                    parsed = identityResponseSchema.safeParse(decoded.value);
                    if (!parsed.success)
                        throw new Error("macOS process identity helper returned an invalid response", {
                            cause: parsed.error,
                        });
                    requested = new Set(processes.map(function (_a) {
                        var pid = _a.pid;
                        return pid;
                    }));
                    observations = new Map();
                    for (_i = 0, _a = parsed.data.results; _i < _a.length; _i++) {
                        result = _a[_i];
                        if (!requested.has(result.pid) || observations.has(result.pid))
                            throw new Error("macOS process identity helper returned an unexpected PID set");
                        observations.set(result.pid, result.state === "readable"
                            ? { state: "readable", identity: result.identity }
                            : { state: "unavailable", reason: result.reason });
                    }
                    if (observations.size !== requested.size)
                        throw new Error("macOS process identity helper returned an incomplete PID set");
                    return [2 /*return*/, observations];
            }
        });
    }); };
    var close = function () {
        if (closePromise !== undefined)
            return closePromise;
        closed = true;
        var pendingClose = (function () { return __awaiter(void 0, void 0, void 0, function () {
            var operation;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        operation = compilation;
                        if (!(operation !== undefined && !operation.settled)) return [3 /*break*/, 2];
                        operation.aborting = true;
                        operation.controller.abort();
                        return [4 /*yield*/, operation.promise];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [4 /*yield*/, cleanupRoot()];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); })().catch(function (cause) {
            if (closePromise === pendingClose)
                closePromise = undefined;
            throw cause;
        });
        closePromise = pendingClose;
        return closePromise;
    };
    return { read: read, identities: identities, prepare: compile, close: close };
};
exports.createDarwinProcessRunTokenReader = createDarwinProcessRunTokenReader;
