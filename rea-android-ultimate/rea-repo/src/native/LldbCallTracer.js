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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _LldbCallTracer_instances, _LldbCallTracer_tail, _LldbCallTracer_pendingCleanup, _LldbCallTracer_trace, _LldbCallTracer_close, _LldbCallTracer_serialize, _LldbCallTracer_retryPendingCleanup, _LldbCallTracer_run;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LldbCallTracer = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var nativeCallObservation_js_1 = require("../domain/native/nativeCallObservation.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var safeJson_js_1 = require("../domain/safeJson.js");
var ProviderProcess_js_1 = require("../process/ProviderProcess.js");
var ProcessOwnership_js_1 = require("../process/ProcessOwnership.js");
var ProcessOwnershipObservation_js_1 = require("../process/ProcessOwnershipObservation.js");
var ProviderDeadline_js_1 = require("../process/ProviderDeadline.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var CommandRunner_js_1 = require("./CommandRunner.js");
var NativeCallObservation_js_1 = require("./NativeCallObservation.js");
var LldbRetainedObservations_js_1 = require("./LldbRetainedObservations.js");
var OPERATION = "observe_native_calls";
var PROVIDER = "native-macos";
var LLDB_REQUIREMENT = "LLDB from Xcode or the Command Line Tools is not available";
/** Captured target output kept per stream; the rest is counted, not stored. */
var MAX_OUTPUT_BYTES = 1024 * 1024;
/** LLDB startup, symbol loading and teardown beyond the observation window. */
var DEADLINE_GRACE_MS = 60000;
var DIAGNOSTIC_BYTES = 16 * 1024;
var BRIDGE = (0, node_url_1.fileURLToPath)(new URL("../../bridge/native/rea_lldb_tracer.py", import.meta.url));
/** JSON the LLDB bridge writes after a completed run. */
var tracedSchema = zod_1.z.strictObject({
    status: zod_1.z.literal("traced"),
    version: zod_1.z.string(),
    pid: zod_1.z.number().int().positive(),
    outcome: zod_1.z.enum([
        "exited",
        "duration-elapsed",
        "event-limit",
        "stop-limit",
        "resource-limit",
    ]),
    exit_status: zod_1.z.number().int().nullable(),
    exit_description: zod_1.z.string().nullable(),
    killed: zod_1.z.boolean(),
    terminated: zod_1.z.boolean(),
    target_identity: zod_1.z.strictObject({
        loaded_image_sha256: zod_1.z.null(),
        selected_file_sha256: zod_1.z
            .string()
            .regex(/^[0-9a-f]{64}$/u)
            .nullable(),
        file_device: zod_1.z.string().nullable(),
        file_inode: zod_1.z.string().nullable(),
        module_path: zod_1.z.string().nullable(),
        module_uuid: zod_1.z.string().nullable(),
        stable: zod_1.z.boolean(),
    }),
    resource_limit_reached: zod_1.z.boolean(),
    breakpoint_locations_truncated: zod_1.z.boolean().optional(),
    target_output: zod_1.z.strictObject({
        stdout_bytes: zod_1.z.number().int().nonnegative(),
        stderr_bytes: zod_1.z.number().int().nonnegative(),
        stdout_truncated: zod_1.z.boolean(),
        stderr_truncated: zod_1.z.boolean(),
        stdout_complete: zod_1.z.boolean(),
        stderr_complete: zod_1.z.boolean(),
    }),
    elapsed_ms: zod_1.z.number().nonnegative(),
    breakpoints: zod_1.z.array(zod_1.z.strictObject({
        index: zod_1.z.number().int().nonnegative(),
        location_count: zod_1.z.number().int().nonnegative(),
        locations: zod_1.z.array(nativeCallObservation_js_1.nativeCodeLocationSchema),
    })),
    events: zod_1.z.array(nativeCallObservation_js_1.nativeCallEventSchema),
    other_stops: zod_1.z.array(zod_1.z.string()),
});
var tracerOutputSchema = zod_1.z.discriminatedUnion("status", [
    tracedSchema,
    zod_1.z.strictObject({
        status: zod_1.z.enum([
            "target-error",
            "target-integrity-error",
            "target-identity-unavailable",
            "launch-error",
            "tracer-error",
        ]),
        error: zod_1.z.string().nullable(),
        target_process_created: zod_1.z.boolean().optional(),
        target_process_exit_observed: zod_1.z.boolean().optional(),
    }),
]);
/** Remediation for a target LLDB may not debug. */
var ATTACH_REMEDIATION = "Allow debugging for this user (Developer Tools access: `DevToolsSecurity -enable`, or membership in the _developer group). A hardened-runtime target is debuggable only with the com.apple.security.get-task-allow entitlement; inspect_signature reports hardened_runtime and entitlements.";
/** Production tracer: `lldb --batch` running the REA LLDB bridge. */
var LldbCallTracer = /** @class */ (function () {
    function LldbCallTracer(environment, launch, resolveTool) {
        if (launch === void 0) { launch = runLldb; }
        if (resolveTool === void 0) { resolveTool = function (tool, signal) {
            return (0, CommandRunner_js_1.resolveXcrunTool)(tool, _this.environment, signal);
        }; }
        var _this = this;
        _LldbCallTracer_instances.add(this);
        this.launch = launch;
        this.resolveTool = resolveTool;
        _LldbCallTracer_tail.set(this, Promise.resolve());
        _LldbCallTracer_pendingCleanup.set(this, void 0);
        this.environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment);
    }
    LldbCallTracer.prototype.trace = function (request, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, __classPrivateFieldGet(this, _LldbCallTracer_instances, "m", _LldbCallTracer_serialize).call(this, function () { return __classPrivateFieldGet(_this, _LldbCallTracer_instances, "m", _LldbCallTracer_trace).call(_this, request, signal); })];
            });
        });
    };
    /** Retry retained LLDB cleanup without abandoning its process or runtime owner. */
    LldbCallTracer.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, __classPrivateFieldGet(this, _LldbCallTracer_instances, "m", _LldbCallTracer_serialize).call(this, function () { return __classPrivateFieldGet(_this, _LldbCallTracer_instances, "m", _LldbCallTracer_close).call(_this); })];
            });
        });
    };
    return LldbCallTracer;
}());
exports.LldbCallTracer = LldbCallTracer;
_LldbCallTracer_tail = new WeakMap(), _LldbCallTracer_pendingCleanup = new WeakMap(), _LldbCallTracer_instances = new WeakSet(), _LldbCallTracer_trace = function _LldbCallTracer_trace(request, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var pendingCleanup, lldb, root, paths, result, cause_1, partialObservation, retained, resources, _a, cause_2, partialObservation;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _LldbCallTracer_instances, "m", _LldbCallTracer_retryPendingCleanup).call(this)];
                case 1:
                    pendingCleanup = _c.sent();
                    if (pendingCleanup !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(pendingCleanup)];
                    return [4 /*yield*/, this.resolveTool("lldb", signal)];
                case 2:
                    lldb = _c.sent();
                    if (!lldb.ok)
                        return [2 /*return*/, (0, result_js_1.err)(lldb.error.reason === "cancelled"
                                ? new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION)
                                : new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(PROVIDER, OPERATION, LLDB_REQUIREMENT, { userMessage: LLDB_REQUIREMENT }))];
                    return [4 /*yield*/, PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-lldb-" })];
                case 3:
                    root = _c.sent();
                    paths = lldbRuntimePaths(root.path);
                    _c.label = 4;
                case 4:
                    _c.trys.push([4, 6, , 11]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _LldbCallTracer_instances, "m", _LldbCallTracer_run).call(this, lldb.value, root, request, signal)];
                case 5:
                    result = _c.sent();
                    return [3 /*break*/, 11];
                case 6:
                    cause_1 = _c.sent();
                    return [4 /*yield*/, partialNativeObservation({
                            request: request,
                            pidPath: paths.pid,
                            stdoutPath: paths.stdoutCapture,
                            stderrPath: paths.stderrCapture,
                            observationPath: paths.observations,
                            version: null,
                            reason: "tracer-failure",
                        })];
                case 7:
                    partialObservation = _c.sent();
                    retained = __classPrivateFieldGet(this, _LldbCallTracer_pendingCleanup, "f");
                    if (!(retained === undefined)) return [3 /*break*/, 8];
                    _a = [];
                    return [3 /*break*/, 10];
                case 8: return [4 /*yield*/, lldbCleanupResources(retained)];
                case 9:
                    _a = _c.sent();
                    _c.label = 10;
                case 10:
                    resources = _a;
                    result = (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(PROVIDER, OPERATION, __assign({ cause: cause_1, diagnostics: {
                            reason: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                        }, partialObservation: partialObservation }, (retained === undefined
                        ? {}
                        : {
                            cleanup: {
                                reason: "LLDB trace failed while owned resources remain",
                                resources: resources,
                            },
                        }))));
                    return [3 /*break*/, 11];
                case 11:
                    if (((_b = __classPrivateFieldGet(this, _LldbCallTracer_pendingCleanup, "f")) === null || _b === void 0 ? void 0 : _b.root) === root)
                        return [2 /*return*/, result];
                    _c.label = 12;
                case 12:
                    _c.trys.push([12, 14, , 15]);
                    return [4 /*yield*/, root.close()];
                case 13:
                    _c.sent();
                    return [3 /*break*/, 15];
                case 14:
                    cause_2 = _c.sent();
                    __classPrivateFieldSet(this, _LldbCallTracer_pendingCleanup, {
                        root: root,
                        supervisor: undefined,
                        pidPath: paths.pid,
                        targetIdentity: undefined,
                        processStopped: true,
                        targetStopped: true,
                    }, "f");
                    partialObservation = result.ok
                        ? partialObservationFromTrace(request, result.value)
                        : result.error.partialObservation;
                    return [2 /*return*/, (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError(PROVIDER, [root.path], __assign({ reason: cause_2 instanceof Error ? cause_2.message : String(cause_2) }, (result.ok
                            ? {}
                            : {
                                execution_failure: (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error).code,
                                primary_failure: result.error.message,
                            })), __assign({ operation: OPERATION, cause: result.ok
                                ? cause_2
                                : new AggregateError([result.error, cause_2], "LLDB trace and runtime cleanup both failed") }, (partialObservation === undefined ? {} : { partialObservation: partialObservation }))))];
                case 15:
                    if (result.ok && (signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                                partialObservation: partialObservationFromTrace(request, result.value, "cancelled"),
                            }))];
                    return [2 /*return*/, result];
            }
        });
    });
}, _LldbCallTracer_close = function _LldbCallTracer_close() {
    return __awaiter(this, void 0, void 0, function () {
        var failure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _LldbCallTracer_instances, "m", _LldbCallTracer_retryPendingCleanup).call(this)];
                case 1:
                    failure = _a.sent();
                    return [2 /*return*/, failure === undefined ? (0, result_js_1.ok)(null) : (0, result_js_1.err)(failure)];
            }
        });
    });
}, _LldbCallTracer_serialize = function _LldbCallTracer_serialize(operation) {
    var call = __classPrivateFieldGet(this, _LldbCallTracer_tail, "f").then(operation, operation);
    __classPrivateFieldSet(this, _LldbCallTracer_tail, call.then(function () { return undefined; }, function () { return undefined; }), "f");
    return call;
}, _LldbCallTracer_retryPendingCleanup = function _LldbCallTracer_retryPendingCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var owner, firstFailure, stopped, targetTermination, cause_3, resources;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    owner = __classPrivateFieldGet(this, _LldbCallTracer_pendingCleanup, "f");
                    if (owner === undefined)
                        return [2 /*return*/, undefined];
                    if (!!owner.processStopped) return [3 /*break*/, 2];
                    return [4 /*yield*/, ((_a = owner.supervisor) === null || _a === void 0 ? void 0 : _a.stop())];
                case 1:
                    stopped = _c.sent();
                    if ((stopped === null || stopped === void 0 ? void 0 : stopped.status) === "incomplete")
                        firstFailure = stopped.reason;
                    else {
                        (_b = owner.supervisor) === null || _b === void 0 ? void 0 : _b.dispose();
                        owner.processStopped = true;
                    }
                    _c.label = 2;
                case 2:
                    if (!(firstFailure === undefined && !owner.targetStopped)) return [3 /*break*/, 4];
                    return [4 /*yield*/, ensureTerminated(owner.pidPath, owner.targetIdentity, true)];
                case 3:
                    targetTermination = _c.sent();
                    if (targetTermination !== "terminated")
                        firstFailure = targetTerminationReason(targetTermination);
                    else
                        owner.targetStopped = true;
                    _c.label = 4;
                case 4:
                    if (!(firstFailure === undefined)) return [3 /*break*/, 8];
                    _c.label = 5;
                case 5:
                    _c.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, owner.root.close()];
                case 6:
                    _c.sent();
                    __classPrivateFieldSet(this, _LldbCallTracer_pendingCleanup, undefined, "f");
                    return [2 /*return*/, undefined];
                case 7:
                    cause_3 = _c.sent();
                    firstFailure = cause_3 instanceof Error ? cause_3.message : String(cause_3);
                    return [3 /*break*/, 8];
                case 8: return [4 /*yield*/, lldbCleanupResources(owner)];
                case 9:
                    resources = _c.sent();
                    return [2 /*return*/, new providerCleanupError_js_1.ProviderCleanupError(PROVIDER, resources, {
                            reason: firstFailure !== null && firstFailure !== void 0 ? firstFailure : "LLDB cleanup remains incomplete",
                            resources: resources,
                        }, { operation: OPERATION })];
            }
        });
    });
}, _LldbCallTracer_run = function _LldbCallTracer_run(lldb, root, request, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var directory, paths, input, exited, retained, output, _a, bridgeObservedExit, targetTermination, _b, _c, terminated, cleanupDetails, lifecycleCleanup, _d, partialReason, getPartialObservation, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, stdout, stderr, partial;
        var _0, _1, _2, _3, _4, _5;
        var _6;
        return __generator(this, function (_7) {
            switch (_7.label) {
                case 0:
                    directory = root.path;
                    paths = lldbRuntimePaths(directory);
                    input = request.input;
                    return [4 /*yield*/, (0, promises_1.writeFile)(paths.config, JSON.stringify({
                            executable: request.executable,
                            architecture: request.architecture,
                            expected_sha256: request.expectedSha256,
                            arguments: input.arguments,
                            environment: input.environment,
                            working_directory: (_6 = input.working_directory) !== null && _6 !== void 0 ? _6 : null,
                            breakpoints: input.breakpoints.map(function (breakpoint) {
                                var _a, _b;
                                return breakpoint.kind === "function"
                                    ? __assign(__assign({}, breakpoint), { module: (_a = breakpoint.module) !== null && _a !== void 0 ? _a : null }) : __assign(__assign({}, breakpoint), { class_name: (_b = breakpoint.class_name) !== null && _b !== void 0 ? _b : null });
                            }),
                            duration_ms: input.duration_ms,
                            max_events: input.max_events,
                            argument_registers: input.argument_registers,
                            backtrace_frames: input.backtrace_frames,
                            max_output_bytes: MAX_OUTPUT_BYTES,
                            stdout_path: paths.stdout,
                            stderr_path: paths.stderr,
                            stdout_capture_path: paths.stdoutCapture,
                            stderr_capture_path: paths.stderrCapture,
                            result_path: paths.result,
                            pid_path: paths.pid,
                            identity_ack_path: paths.identityAck,
                            observation_path: paths.observations,
                        }), { mode: 384 })];
                case 1:
                    _7.sent();
                    return [4 /*yield*/, this.launch(lldb.path, [
                            "--batch",
                            "--no-lldbinit",
                            "--no-use-colors",
                            "-o",
                            "command script import ".concat(quote(BRIDGE)),
                            "-o",
                            "rea_trace ".concat(paths.config),
                        ], __assign({ deadlineMs: input.duration_ms + DEADLINE_GRACE_MS, pidPath: paths.pid, identityAckPath: paths.identityAck, environment: this.environment }, (signal === undefined ? {} : { signal: signal })))];
                case 2:
                    exited = _7.sent();
                    retained = {
                        root: root,
                        supervisor: exited.cleanupOwner,
                        pidPath: paths.pid,
                        targetIdentity: exited.targetIdentity,
                        processStopped: exited.cleanupOwner === undefined,
                        targetStopped: !exited.targetLaunched,
                    };
                    __classPrivateFieldSet(this, _LldbCallTracer_pendingCleanup, retained, "f");
                    if (!(exited.kind === "exited")) return [3 /*break*/, 4];
                    return [4 /*yield*/, readTracerOutput(paths.result)];
                case 3:
                    _a = _7.sent();
                    return [3 /*break*/, 5];
                case 4:
                    _a = undefined;
                    _7.label = 5;
                case 5:
                    output = _a;
                    bridgeObservedExit = output !== undefined &&
                        output.status !== "traced" &&
                        output.target_process_exit_observed === true;
                    if (!(exited.targetLaunched && !bridgeObservedExit)) return [3 /*break*/, 7];
                    return [4 /*yield*/, ensureTerminated(paths.pid, exited.targetIdentity, true)];
                case 6:
                    _b = _7.sent();
                    return [3 /*break*/, 8];
                case 7:
                    _b = "terminated";
                    _7.label = 8;
                case 8:
                    targetTermination = _b;
                    _c = output !== undefined &&
                        output.status !== "traced" &&
                        output.target_process_created === false;
                    if (!_c) return [3 /*break*/, 10];
                    return [4 /*yield*/, readTargetPid(paths.pid)];
                case 9:
                    _c = (_7.sent()) === undefined;
                    _7.label = 10;
                case 10:
                    if (_c)
                        targetTermination = "terminated";
                    retained.targetStopped = targetTermination === "terminated";
                    if (retained.processStopped && retained.targetStopped)
                        __classPrivateFieldSet(this, _LldbCallTracer_pendingCleanup, undefined, "f");
                    terminated = targetTermination === "terminated";
                    cleanupDetails = __spreadArray([
                        exited.cleanupFailure
                    ], (terminated ? [] : [targetTerminationReason(targetTermination)]), true).filter(function (detail) { return detail !== undefined; });
                    if (!(cleanupDetails.length === 0)) return [3 /*break*/, 11];
                    _d = undefined;
                    return [3 /*break*/, 13];
                case 11:
                    _0 = {
                        reason: cleanupDetails.join("; ")
                    };
                    return [4 /*yield*/, lldbCleanupResources(retained)];
                case 12:
                    _d = (_0.resources = _7.sent(),
                        _0);
                    _7.label = 13;
                case 13:
                    lifecycleCleanup = _d;
                    partialReason = exited.kind === "cancelled"
                        ? "cancelled"
                        : exited.kind === "timeout"
                            ? "timeout"
                            : exited.cleanupFailure !== undefined
                                ? "cleanup-failure"
                                : "tracer-failure";
                    getPartialObservation = function (reason) {
                        if (reason === void 0) { reason = partialReason; }
                        return partialNativeObservation({
                            request: request,
                            pidPath: paths.pid,
                            stdoutPath: paths.stdoutCapture,
                            stderrPath: paths.stderrCapture,
                            observationPath: paths.observations,
                            version: (output === null || output === void 0 ? void 0 : output.status) === "traced" ? output.version : null,
                            reason: reason,
                        });
                    };
                    if (!(exited.kind === "cancelled")) return [3 /*break*/, 15];
                    _e = result_js_1.err;
                    _f = analysisErrorCore_js_1.AnalysisCancelledError.bind;
                    _g = [void 0, OPERATION];
                    _h = [__assign({}, (lifecycleCleanup === undefined
                            ? {}
                            : { cleanup: lifecycleCleanup }))];
                    _1 = {};
                    return [4 /*yield*/, getPartialObservation()];
                case 14: return [2 /*return*/, _e.apply(void 0, [new (_f.apply(analysisErrorCore_js_1.AnalysisCancelledError, _g.concat([__assign.apply(void 0, _h.concat([(_1.partialObservation = _7.sent(), _1)]))])))()])];
                case 15:
                    if (!(exited.kind === "timeout")) return [3 /*break*/, 17];
                    _j = result_js_1.err;
                    _k = analysisErrorCore_js_1.AnalysisTimeoutError.bind;
                    _l = [void 0, OPERATION,
                        input.duration_ms + DEADLINE_GRACE_MS];
                    _m = [__assign({}, (lifecycleCleanup === undefined
                            ? {}
                            : { cleanup: lifecycleCleanup }))];
                    _2 = {};
                    return [4 /*yield*/, getPartialObservation()];
                case 16: return [2 /*return*/, _j.apply(void 0, [new (_k.apply(analysisErrorCore_js_1.AnalysisTimeoutError, _l.concat([__assign.apply(void 0, _m.concat([(_2.partialObservation = _7.sent(), _2)]))])))()])];
                case 17:
                    if (!(output !== undefined && output.status !== "traced")) return [3 /*break*/, 19];
                    _o = result_js_1.err;
                    _p = tracerFailure;
                    _q = [output, lifecycleCleanup];
                    return [4 /*yield*/, getPartialObservation()];
                case 18: return [2 /*return*/, _o.apply(void 0, [_p.apply(void 0, _q.concat([_7.sent()]))])];
                case 19:
                    if (!(exited.cleanupFailure !== undefined)) return [3 /*break*/, 22];
                    _r = result_js_1.err;
                    _s = providerCleanupError_js_1.ProviderCleanupError.bind;
                    _t = [void 0, PROVIDER];
                    return [4 /*yield*/, lldbCleanupResources(retained)];
                case 20:
                    _t = _t.concat([_7.sent(), __assign({ reason: "LLDB process-group cleanup could not be verified", cleanup_failure: exited.cleanupFailure }, (lifecycleCleanup === undefined
                            ? {}
                            : { target_cleanup: lifecycleCleanup }))]);
                    _3 = {
                        operation: OPERATION
                    };
                    return [4 /*yield*/, getPartialObservation()];
                case 21: return [2 /*return*/, _r.apply(void 0, [new (_s.apply(providerCleanupError_js_1.ProviderCleanupError, _t.concat([(_3.partialObservation = _7.sent(),
                                _3)])))()])];
                case 22:
                    if (!!terminated) return [3 /*break*/, 25];
                    _u = result_js_1.err;
                    _v = providerCleanupError_js_1.ProviderCleanupError.bind;
                    _w = [void 0, PROVIDER];
                    return [4 /*yield*/, lldbCleanupResources(retained)];
                case 23:
                    _w = _w.concat([_7.sent(), __assign({ reason: "LLDB target process termination could not be verified" }, (lifecycleCleanup === undefined
                            ? {}
                            : { target_cleanup: lifecycleCleanup }))]);
                    _4 = {
                        operation: OPERATION
                    };
                    return [4 /*yield*/, getPartialObservation()];
                case 24: return [2 /*return*/, _u.apply(void 0, [new (_v.apply(providerCleanupError_js_1.ProviderCleanupError, _w.concat([(_4.partialObservation = _7.sent(),
                                _4)])))()])];
                case 25:
                    if (!(output === undefined)) return [3 /*break*/, 27];
                    _x = result_js_1.err;
                    _y = providerAdapterError_js_1.ProviderAdapterError.bind;
                    _z = [void 0, PROVIDER, OPERATION];
                    _5 = { diagnostics: __assign({ reason: "LLDB exited without a tracer result", exit_code: exited.exitCode, lldb_output: exited.output }, (lifecycleCleanup === undefined
                            ? {}
                            : { target_cleanup: lifecycleCleanup })) };
                    return [4 /*yield*/, getPartialObservation()];
                case 26: return [2 /*return*/, _x.apply(void 0, [new (_y.apply(providerAdapterError_js_1.ProviderAdapterError, _z.concat([__assign.apply(void 0, [(_5.partialObservation = _7.sent(), _5), (lifecycleCleanup === undefined
                                    ? {}
                                    : { cleanup: lifecycleCleanup })])])))()])];
                case 27: return [4 /*yield*/, capturedOutput(paths.stdoutCapture, output.target_output.stdout_bytes, output.target_output.stdout_truncated, output.target_output.stdout_complete)];
                case 28:
                    stdout = _7.sent();
                    return [4 /*yield*/, capturedOutput(paths.stderrCapture, output.target_output.stderr_bytes, output.target_output.stderr_truncated, output.target_output.stderr_complete)];
                case 29:
                    stderr = _7.sent();
                    if (!(!stdout.ok || !stderr.ok)) return [3 /*break*/, 31];
                    return [4 /*yield*/, getPartialObservation("capture-failure")];
                case 30:
                    partial = _7.sent();
                    return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(PROVIDER, OPERATION, __assign({ partialObservation: partial, diagnostics: __assign(__assign(__assign({ reason: "LLDB target output capture could not be read" }, (stdout.ok ? {} : { stdout_capture_error: stdout.error })), (stderr.ok ? {} : { stderr_capture_error: stderr.error })), (lifecycleCleanup === undefined
                                ? {}
                                : { target_cleanup: lifecycleCleanup })) }, (lifecycleCleanup === undefined
                            ? {}
                            : { cleanup: lifecycleCleanup }))))];
                case 31: return [2 /*return*/, (0, result_js_1.ok)({
                        debugger: __assign(__assign({}, lldb), { version: output.version }),
                        run: output,
                        stdout: stdout.value,
                        stderr: stderr.value,
                        terminated: terminated,
                    })];
            }
        });
    });
};
/** LLDB command arguments are quoted; the bridge path is REA's own install path. */
var quote = function (value) {
    return "\"".concat(value.replaceAll("\\", "\\\\").replaceAll('"', '\\"'), "\"");
};
/** Preserve a decoded bridge failure's type independently of cleanup outcome. */
var tracerFailure = function (output, cleanup, partialObservation) {
    var _a;
    var options = __assign(__assign({}, (cleanup === undefined ? {} : { cleanup: cleanup })), (partialObservation === undefined ? {} : { partialObservation: partialObservation }));
    var message = (_a = output.error) !== null && _a !== void 0 ? _a : "no LLDB error text";
    if (output.status === "target-integrity-error")
        return new evidenceErrors_js_1.EvidenceIntegrityError(message || "The launched native target did not match its session digest", options);
    if (output.status === "target-identity-unavailable")
        return new providerAdapterError_js_1.ProviderAdapterError(PROVIDER, OPERATION, __assign(__assign({}, options), { diagnostics: {
                reason: message,
                constraint: "target process start identity could not be verified",
            } }));
    if (output.status === "tracer-error")
        return new providerAdapterError_js_1.ProviderAdapterError(PROVIDER, OPERATION, __assign(__assign({}, options), { diagnostics: { reason: "LLDB bridge failed: ".concat(message) } }));
    if (output.status === "target-error")
        return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(PROVIDER, OPERATION, "lldb-target-unloadable: ".concat(message), options);
    // debugserver reports denied task access as an attach failure.
    return /attach|not allowed|permission|denied|debugserver/iu.test(message)
        ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(PROVIDER, OPERATION, "debugger-attach-denied: ".concat(message), __assign({ userMessage: ATTACH_REMEDIATION }, options))
        : new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(PROVIDER, OPERATION, "launch-failed: ".concat(message), options);
};
var partialNativeObservation = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, journal, pid, stdout, stderr;
    var _b, _c, _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0: return [4 /*yield*/, Promise.all([
                    (0, LldbRetainedObservations_js_1.readLldbObservationJournal)(options.observationPath),
                    readTargetPid(options.pidPath),
                    (0, LldbRetainedObservations_js_1.readPartialCapture)(options.stdoutPath),
                    (0, LldbRetainedObservations_js_1.readPartialCapture)(options.stderrPath),
                ])];
            case 1:
                _a = _g.sent(), journal = _a[0], pid = _a[1], stdout = _a[2], stderr = _a[3];
                return [2 /*return*/, (0, LldbRetainedObservations_js_1.projectLldbPartialObservation)({
                        target: {
                            path: options.request.executable,
                            sha256: options.request.expectedSha256,
                            architecture: options.request.architecture,
                            arguments: options.request.input.arguments,
                            environment: options.request.input.environment,
                            working_directory: (_b = options.request.input.working_directory) !== null && _b !== void 0 ? _b : null,
                        },
                        pid: pid,
                        stdout: (_c = stdout === null || stdout === void 0 ? void 0 : stdout.capture) !== null && _c !== void 0 ? _c : null,
                        stderr: (_d = stderr === null || stderr === void 0 ? void 0 : stderr.capture) !== null && _d !== void 0 ? _d : null,
                        version: options.version,
                        journal: journal.parsed,
                        journalLimitations: journal.limitations,
                        limitations: __spreadArray(__spreadArray([], ((_e = stdout === null || stdout === void 0 ? void 0 : stdout.limitations) !== null && _e !== void 0 ? _e : []), true), ((_f = stderr === null || stderr === void 0 ? void 0 : stderr.limitations) !== null && _f !== void 0 ? _f : []), true),
                        reason: options.reason,
                    })];
        }
    });
}); };
var partialObservationFromTrace = function (request, trace, reason) {
    if (reason === void 0) { reason = "cleanup-failure"; }
    var observation = (0, NativeCallObservation_js_1.projectNativeCalls)({
        path: request.executable,
        sha256: request.expectedSha256,
        architecture: request.architecture,
    }, request.input, trace);
    return __assign(__assign({ kind: "native-call-observation" }, observation), { coverage: __assign(__assign({}, observation.coverage), { status: "partial", reason: reason }) });
};
var lldbRuntimePaths = function (directory) { return ({
    config: (0, node_path_1.join)(directory, "config.json"),
    result: (0, node_path_1.join)(directory, "result.json"),
    pid: (0, node_path_1.join)(directory, "pid"),
    identityAck: (0, node_path_1.join)(directory, "identity.ack"),
    stdout: (0, node_path_1.join)(directory, "stdout"),
    stderr: (0, node_path_1.join)(directory, "stderr"),
    stdoutCapture: (0, node_path_1.join)(directory, "stdout.capture"),
    stderrCapture: (0, node_path_1.join)(directory, "stderr.capture"),
    observations: (0, node_path_1.join)(directory, "observations.jsonl"),
}); };
var readTracerOutput = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var text, _a, parsed, output;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.readFile)(path, "utf8")];
            case 1:
                text = _b.sent();
                return [3 /*break*/, 3];
            case 2:
                _a = _b.sent();
                return [2 /*return*/, undefined];
            case 3:
                parsed = (0, safeJson_js_1.safeParseJson)(text);
                if (!parsed.ok)
                    return [2 /*return*/, undefined];
                output = tracerOutputSchema.safeParse(parsed.value);
                return [2 /*return*/, output.success ? output.data : undefined];
        }
    });
}); };
var capturedOutput = function (path, observedBytes, truncated, complete) { return __awaiter(void 0, void 0, void 0, function () {
    var handle, size, captureHandle_1, _a, buffer, bytesRead, captured, cause_4, failure, closeCause_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 5, , 10]);
                return [4 /*yield*/, (0, promises_1.open)(path, "r")];
            case 1:
                handle = _b.sent();
                return [4 /*yield*/, handle.stat()];
            case 2:
                size = (_b.sent()).size;
                captureHandle_1 = handle;
                return [4 /*yield*/, (0, LldbRetainedObservations_js_1.readBoundedPrefix)(Math.min(size, MAX_OUTPUT_BYTES), function (target, offset, length, position) { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, captureHandle_1.read(target, offset, length, position)];
                            case 1: return [2 /*return*/, (_a.sent()).bytesRead];
                        }
                    }); }); })];
            case 3:
                _a = _b.sent(), buffer = _a.buffer, bytesRead = _a.bytesRead;
                captured = {
                    text: buffer.subarray(0, bytesRead).toString("utf8"),
                    bytes: observedBytes,
                    truncated: truncated || size > MAX_OUTPUT_BYTES,
                    complete: complete && bytesRead >= Math.min(observedBytes, MAX_OUTPUT_BYTES),
                };
                return [4 /*yield*/, handle.close()];
            case 4:
                _b.sent();
                handle = undefined;
                return [2 /*return*/, (0, result_js_1.ok)(captured)];
            case 5:
                cause_4 = _b.sent();
                failure = cause_4 instanceof Error ? cause_4.message : String(cause_4);
                if (!(handle !== undefined)) return [3 /*break*/, 9];
                _b.label = 6;
            case 6:
                _b.trys.push([6, 8, , 9]);
                return [4 /*yield*/, handle.close()];
            case 7:
                _b.sent();
                return [3 /*break*/, 9];
            case 8:
                closeCause_1 = _b.sent();
                return [2 /*return*/, (0, result_js_1.err)("".concat(failure, "; closing capture file failed: ").concat(closeCause_1 instanceof Error ? closeCause_1.message : String(closeCause_1)))];
            case 9: return [2 /*return*/, (0, result_js_1.err)(failure)];
            case 10: return [2 /*return*/];
        }
    });
}); };
var lldbCleanupResources = function (owner) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, _b, _c, _d;
    var _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                _a = [__spreadArray([], (owner.processStopped ? [] : ["lldb-process-group"]), true)];
                if (!owner.targetStopped) return [3 /*break*/, 1];
                _b = [];
                return [3 /*break*/, 3];
            case 1:
                _c = "native-target:".concat;
                _d = String;
                return [4 /*yield*/, readTargetPid(owner.pidPath)];
            case 2:
                _b = [
                    _c.apply("native-target:", [_d.apply(void 0, [(_e = (_f.sent())) !== null && _e !== void 0 ? _e : "unknown"])])
                ];
                _f.label = 3;
            case 3: return [2 /*return*/, __spreadArray.apply(void 0, [__spreadArray.apply(void 0, _a.concat([(_b), true])), [
                        owner.root.path,
                    ], false])];
        }
    });
}); };
/** Supervise LLDB as an owned process group while observing its target PID identity. */
var runLldb = function (executable, arguments_, options) { return __awaiter(void 0, void 0, void 0, function () {
    var deadline, targetIdentity, supervisor, retained, finish, launched_1, identityAckWritten, pid, observation, _a, interruption_1, snapshot, interruption, cause_5, interruption;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                if (((_b = options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true)
                    return [2 /*return*/, {
                            kind: "cancelled",
                            targetLaunched: false,
                            targetIdentity: undefined,
                            cleanupFailure: undefined,
                        }];
                deadline = new ProviderDeadline_js_1.ProviderStartupDeadline(options.deadlineMs, options.signal);
                retained = false;
                finish = function (outcome) { return __awaiter(void 0, void 0, void 0, function () {
                    var stopped;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, (supervisor === null || supervisor === void 0 ? void 0 : supervisor.stop())];
                            case 1:
                                stopped = _a.sent();
                                retained = (stopped === null || stopped === void 0 ? void 0 : stopped.status) === "incomplete";
                                return [2 /*return*/, __assign(__assign(__assign({}, (deadline.interruption === undefined
                                        ? outcome
                                        : { kind: deadline.interruption })), { targetLaunched: supervisor !== undefined, targetIdentity: targetIdentity, cleanupFailure: (stopped === null || stopped === void 0 ? void 0 : stopped.status) === "incomplete" ? stopped.reason : undefined }), (retained && supervisor !== undefined
                                        ? { cleanupOwner: supervisor }
                                        : {}))];
                        }
                    });
                }); };
                _d.label = 1;
            case 1:
                _d.trys.push([1, 17, 19, 20]);
                return [4 /*yield*/, (0, ProviderProcess_js_1.spawnOwnedProviderProcess)({
                        command: executable,
                        arguments: arguments_,
                        runId: (0, node_crypto_1.randomUUID)(),
                        expectedCommand: executable,
                        signal: deadline.signal,
                        hostEnvironment: options.environment,
                    })];
            case 2:
                launched_1 = _d.sent();
                supervisor = new ProviderProcess_js_1.ProviderProcessSupervisor(__assign(__assign({}, launched_1), { ownsProcessLifetime: true, cleanup: function () { return (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(launched_1.ownership); } }), { maxDiagnosticBytes: DIAGNOSTIC_BYTES });
                identityAckWritten = false;
                _d.label = 3;
            case 3: return [4 /*yield*/, supervisor.waitForOutputClose(20)];
            case 4:
                if (!!(_d.sent())) return [3 /*break*/, 15];
                return [4 /*yield*/, readTargetPid(options.pidPath)];
            case 5:
                pid = _d.sent();
                if (!(pid !== undefined && !identityAckWritten)) return [3 /*break*/, 11];
                observation = void 0;
                _d.label = 6;
            case 6:
                _d.trys.push([6, 8, , 9]);
                return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.observeProcessStartIdentity)(pid)];
            case 7:
                observation = _d.sent();
                return [3 /*break*/, 9];
            case 8:
                _a = _d.sent();
                observation = undefined;
                return [3 /*break*/, 9];
            case 9:
                if ((observation === null || observation === void 0 ? void 0 : observation.state) === "readable")
                    targetIdentity = observation.identity;
                return [4 /*yield*/, (0, promises_1.writeFile)(options.identityAckPath, (observation === null || observation === void 0 ? void 0 : observation.state) === "readable" ? "readable" : "unavailable", { mode: 384 })];
            case 10:
                _d.sent();
                identityAckWritten = true;
                _d.label = 11;
            case 11:
                interruption_1 = deadline.interruption;
                if (!(interruption_1 !== undefined)) return [3 /*break*/, 13];
                return [4 /*yield*/, finish({ kind: interruption_1 })];
            case 12: return [2 /*return*/, _d.sent()];
            case 13: return [4 /*yield*/, (0, ProviderDeadline_js_1.waitForAbortableDelay)(20, deadline.signal)];
            case 14:
                _d.sent();
                return [3 /*break*/, 3];
            case 15:
                snapshot = supervisor.snapshot();
                interruption = deadline.interruption;
                return [4 /*yield*/, finish(interruption === undefined
                        ? {
                            kind: "exited",
                            exitCode: (_c = snapshot.exitCode) !== null && _c !== void 0 ? _c : null,
                            output: "".concat(snapshot.stdout.text).concat(snapshot.stderr.text).slice(-DIAGNOSTIC_BYTES),
                        }
                        : { kind: interruption })];
            case 16: return [2 /*return*/, _d.sent()];
            case 17:
                cause_5 = _d.sent();
                interruption = deadline.interruption;
                return [4 /*yield*/, finish(interruption === undefined
                        ? {
                            kind: "exited",
                            exitCode: null,
                            output: cause_5 instanceof Error ? cause_5.message : String(cause_5),
                        }
                        : { kind: interruption })];
            case 18: return [2 /*return*/, _d.sent()];
            case 19:
                if (!retained)
                    supervisor === null || supervisor === void 0 ? void 0 : supervisor.dispose();
                deadline.dispose();
                return [7 /*endfinally*/];
            case 20: return [2 /*return*/];
        }
    });
}); };
/**
 * Confirm target exit, and signal a survivor only when its OS start identity
 * still matches the one captured while it was stopped at entry.
 */
var readTargetPid = function (pidPath) { return __awaiter(void 0, void 0, void 0, function () {
    var contents, pid, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.readFile)(pidPath, "utf8")];
            case 1:
                contents = (_b.sent()).trim();
                if (!/^[1-9]\d*$/u.test(contents))
                    return [2 /*return*/, undefined];
                pid = Number(contents);
                return [2 /*return*/, Number.isSafeInteger(pid) ? pid : undefined];
            case 2:
                _a = _b.sent();
                return [2 /*return*/, undefined];
            case 3: return [2 /*return*/];
        }
    });
}); };
/** Only signal a surviving target when its captured OS start identity still matches. */
var ensureTerminated = function (pidPath, identity, missingPidIsUnknown) { return __awaiter(void 0, void 0, void 0, function () {
    var pid, signalDisposition, attempt, result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, readTargetPid(pidPath)];
            case 1:
                pid = _a.sent();
                if (pid === undefined)
                    return [2 /*return*/, missingPidIsUnknown ? "identity-unavailable" : "terminated"];
                if (!Number.isSafeInteger(pid) || pid <= 0)
                    return [2 /*return*/, "identity-unavailable"];
                attempt = 0;
                _a.label = 2;
            case 2:
                if (!(attempt < 20)) return [3 /*break*/, 8];
                if (!alive(pid))
                    return [2 /*return*/, "terminated"];
                if (!(attempt === 10)) return [3 /*break*/, 5];
                if (!(identity === undefined)) return [3 /*break*/, 3];
                signalDisposition = "identity-unavailable";
                return [3 /*break*/, 5];
            case 3: return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.signalProcessWithStartIdentity)(pid, identity, "SIGKILL")];
            case 4:
                result = _a.sent();
                if (result === "gone")
                    return [2 /*return*/, "terminated"];
                if (result === "identity-changed")
                    signalDisposition = "identity-changed";
                else if (result === "unverified")
                    signalDisposition = "identity-unavailable";
                else if (result === "signaled")
                    signalDisposition = "signal-did-not-stop";
                _a.label = 5;
            case 5: return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 100); })];
            case 6:
                _a.sent();
                _a.label = 7;
            case 7:
                attempt++;
                return [3 /*break*/, 2];
            case 8: return [2 /*return*/, !alive(pid)
                    ? "terminated"
                    : (signalDisposition !== null && signalDisposition !== void 0 ? signalDisposition : "identity-unavailable")];
        }
    });
}); };
var targetTerminationReason = function (termination) {
    switch (termination) {
        case "terminated":
            return "target process terminated";
        case "identity-unavailable":
            return "target process start identity was unavailable; survivor was left untouched";
        case "identity-changed":
            return "target PID start identity changed; replacement process was left untouched";
        case "signal-did-not-stop":
            return "verified target did not exit after SIGKILL";
    }
};
var alive = function (pid) {
    try {
        process.kill(pid, 0);
        return true;
    }
    catch (cause) {
        return !(cause instanceof Error &&
            "code" in cause &&
            cause.code === "ESRCH");
    }
};
