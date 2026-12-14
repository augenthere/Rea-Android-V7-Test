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
var _EvmoleInterfaceProvider_instances, _EvmoleInterfaceProvider_resources, _EvmoleInterfaceProvider_tail, _EvmoleInterfaceProvider_closing, _EvmoleInterfaceProvider_closePromise, _EvmoleInterfaceProvider_pendingCleanup, _EvmoleInterfaceProvider_inspect, _EvmoleInterfaceProvider_closedError, _EvmoleInterfaceProvider_retire;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvmoleInterfaceProvider = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var zod_1 = require("zod");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var readStableArtifact_js_1 = require("../artifacts/readStableArtifact.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var evidence_js_1 = require("../domain/evidence.js");
var evmInterface_js_1 = require("../domain/evm/evmInterface.js");
var solidityMetadata_js_1 = require("../domain/evm/solidityMetadata.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var OwnedCommand_js_2 = require("../process/OwnedCommand.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var EvmoleFailures_js_1 = require("./EvmoleFailures.js");
var EvmoleInterfaceAdapter_js_1 = require("./EvmoleInterfaceAdapter.js");
var EvmoleRelease_js_1 = require("./EvmoleRelease.js");
var EvmBytecodeCarrier_js_1 = require("./EvmBytecodeCarrier.js");
var EvmWorkerLimits_js_1 = require("./EvmWorkerLimits.js");
var OPERATION = "inspect_evm_interface";
var HOST_REQUIREMENT = "Initial real-verified offline EVM interface profile supports Linux x64 only.";
var replySchema = zod_1.z.discriminatedUnion("ok", [
    zod_1.z.strictObject({
        ok: zod_1.z.literal(true),
        version: zod_1.z.literal("0.9.3"),
        bytecode: zod_1.z.strictObject({
            sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
            bytes: zod_1.z.number().int().nonnegative(),
            hex: zod_1.z.string().regex(/^(?:[a-f0-9]{2})*$/),
            metadata: solidityMetadata_js_1.solidityMetadataSchema.optional(),
        }),
        raw: EvmoleInterfaceAdapter_js_1.evmoleInterfaceReplySchema,
    }),
    zod_1.z.strictObject({
        ok: zod_1.z.literal(false),
        reason: zod_1.z.enum(["format", "decoder", "output-limit", "unsupported"]),
        message: zod_1.z.string(),
    }),
]);
var compactErrorProjection = function (error) {
    var projection = (0, analysisErrorProjection_js_1.projectAnalysisError)(error);
    if (error.capturedOutput === undefined)
        return projection;
    // The cleanup result owns this exact captured stream. Other diagnostics and
    // partial Evidence retain their original fields, including stdout/stderr.
    var details = __assign({}, projection.details);
    delete details.captured_output;
    return __assign(__assign({}, projection), { details: details });
};
var evmExecutionEvidence = function (input, execution) {
    var _a;
    return (0, evidence_js_1.createEvidence)((_a = execution.subject) !== null && _a !== void 0 ? _a : undefined, execution.provider, __assign(__assign({ operation: OPERATION, parameters: input, result: execution.result }, (execution.rawResult === null ? {} : { rawResult: execution.rawResult })), { confidence: "inferred", locations: execution.locations, limitations: execution.limitations }));
};
var evmCleanupFailure = function (input, result, resources, reason, output, cause) {
    var _a;
    var partialObservation = result.ok
        ? evmExecutionEvidence(input, result.value)
        : result.error.partialObservation;
    var capturedOutput = result.ok
        ? output
        : ((_a = result.error.capturedOutput) !== null && _a !== void 0 ? _a : output);
    return new providerCleanupError_js_1.ProviderCleanupError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, resources, __assign({ reason: reason, previous_error: result.ok ? null : compactErrorProjection(result.error) }, (capturedOutput === undefined
        ? {}
        : { captured_output: __assign({}, capturedOutput) })), __assign(__assign({ operation: OPERATION }, (cause === undefined ? {} : { cause: cause })), (partialObservation === undefined ? {} : { partialObservation: partialObservation })));
};
/** Run unchanged EVMole/WASM in an owned worker; no target, chain or network execution. */
var EvmoleInterfaceProvider = /** @class */ (function () {
    function EvmoleInterfaceProvider(environment, launcher, createRuntime) {
        if (environment === void 0) { environment = process.env; }
        if (createRuntime === void 0) { createRuntime = function () { return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-evm-interface-" }); }; }
        _EvmoleInterfaceProvider_instances.add(this);
        this.environment = environment;
        this.launcher = launcher;
        this.createRuntime = createRuntime;
        _EvmoleInterfaceProvider_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _EvmoleInterfaceProvider_tail.set(this, Promise.resolve());
        _EvmoleInterfaceProvider_closing.set(this, false);
        _EvmoleInterfaceProvider_closePromise.set(this, void 0);
        _EvmoleInterfaceProvider_pendingCleanup.set(this, void 0);
    }
    /** Bind recovered interface candidates to both original carrier and decoded byte identity. */
    EvmoleInterfaceProvider.prototype.inspect = function (input, options) {
        var _this = this;
        if (__classPrivateFieldGet(this, _EvmoleInterfaceProvider_closing, "f"))
            return Promise.resolve((0, result_js_1.err)(__classPrivateFieldGet(this, _EvmoleInterfaceProvider_instances, "m", _EvmoleInterfaceProvider_closedError).call(this)));
        var operation = __classPrivateFieldGet(this, _EvmoleInterfaceProvider_tail, "f").then(function () { return __awaiter(_this, void 0, void 0, function () {
            var cause_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _EvmoleInterfaceProvider_closing, "f"))
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _EvmoleInterfaceProvider_instances, "m", _EvmoleInterfaceProvider_closedError).call(this))];
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _EvmoleInterfaceProvider_resources, "f").run(function () { return __classPrivateFieldGet(_this, _EvmoleInterfaceProvider_instances, "m", _EvmoleInterfaceProvider_inspect).call(_this, input, options); })];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        cause_1 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)((0, EvmoleFailures_js_1.evmInterfaceFailure)(cause_1, "artifact-read", input.path))];
                    case 4: return [2 /*return*/];
                }
            });
        }); });
        __classPrivateFieldSet(this, _EvmoleInterfaceProvider_tail, operation.then(function () { return undefined; }, function () { return undefined; }), "f");
        return operation;
    };
    EvmoleInterfaceProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                __classPrivateFieldSet(this, _EvmoleInterfaceProvider_closing, true, "f");
                __classPrivateFieldSet(this, _EvmoleInterfaceProvider_closePromise, (_a = __classPrivateFieldGet(this, _EvmoleInterfaceProvider_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _EvmoleInterfaceProvider_tail, "f")
                    .then(function () { return __awaiter(_this, void 0, void 0, function () {
                    var outcomes, failures, resources;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, Promise.allSettled([
                                    __classPrivateFieldGet(this, _EvmoleInterfaceProvider_instances, "m", _EvmoleInterfaceProvider_retire).call(this),
                                    __classPrivateFieldGet(this, _EvmoleInterfaceProvider_resources, "f").close(),
                                ])];
                            case 1:
                                outcomes = _a.sent();
                                failures = outcomes.flatMap(function (outcome) {
                                    return outcome.status === "rejected"
                                        ? [outcome.reason]
                                        : outcome.value === undefined
                                            ? []
                                            : [outcome.value];
                                });
                                if (failures.length > 0) {
                                    resources = failures.flatMap(function (failure) {
                                        return failure instanceof providerCleanupError_js_1.ProviderCleanupError
                                            ? failure.cleanupResources
                                            : failure instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                                                failure.cleanup !== undefined
                                                ? failure.cleanup.resources
                                                : ["artifact-resources"];
                                    });
                                    throw new providerCleanupError_js_1.ProviderCleanupError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, __spreadArray([], new Set(resources), true), {
                                        failures: failures.map(function (failure) {
                                            return failure instanceof Error ? failure.message : String(failure);
                                        }),
                                    }, { operation: OPERATION, cause: new AggregateError(failures) });
                                }
                                return [2 /*return*/];
                        }
                    });
                }); })
                    .catch(function (cause) {
                    __classPrivateFieldSet(_this, _EvmoleInterfaceProvider_closePromise, undefined, "f");
                    throw cause;
                }), "f");
                return [2 /*return*/, __classPrivateFieldGet(this, _EvmoleInterfaceProvider_closePromise, "f")];
            });
        });
    };
    return EvmoleInterfaceProvider;
}());
exports.EvmoleInterfaceProvider = EvmoleInterfaceProvider;
_EvmoleInterfaceProvider_resources = new WeakMap(), _EvmoleInterfaceProvider_tail = new WeakMap(), _EvmoleInterfaceProvider_closing = new WeakMap(), _EvmoleInterfaceProvider_closePromise = new WeakMap(), _EvmoleInterfaceProvider_pendingCleanup = new WeakMap(), _EvmoleInterfaceProvider_instances = new WeakSet(), _EvmoleInterfaceProvider_inspect = function _EvmoleInterfaceProvider_inspect(input, options) {
    return __awaiter(this, void 0, void 0, function () {
        var pending, root, processOwner, processCleanup, retainedOutput, phase, workerLimits, limiter, result, cause_2, reason, inheritedLimits, cause_3, reason, limits, carrier, snapshotPath, requestPath, replyPath, _a, _ambientNodeOptions, environment, execution, capturedOutput, reply, file, cause_4, cleanup, selectedBytes, selectedHex, decodedHash, limitations, validated, report, cause_5, fileFailure, markerCleanupFailure, marker, markerFailure_1, cause_6, retainedRoot;
        var _b, _c, _d, _e, _f, _g, _h, _j;
        return __generator(this, function (_k) {
            switch (_k.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _EvmoleInterfaceProvider_instances, "m", _EvmoleInterfaceProvider_retire).call(this)];
                case 1:
                    pending = _k.sent();
                    if (pending !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(pending)];
                    phase = "configuration";
                    limiter = (_b = this.environment.REA_EVM_PRLIMIT_COMMAND) !== null && _b !== void 0 ? _b : "/usr/bin/prlimit";
                    _k.label = 2;
                case 2:
                    _k.trys.push([2, 21, , 26]);
                    if ((_c = options === null || options === void 0 ? void 0 : options.signal) === null || _c === void 0 ? void 0 : _c.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
                    if (process.platform !== "linux" || process.arch !== "x64")
                        throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, OPERATION, HOST_REQUIREMENT, { userMessage: HOST_REQUIREMENT });
                    _k.label = 3;
                case 3:
                    _k.trys.push([3, 6, , 7]);
                    if (!(0, node_path_1.isAbsolute)(limiter))
                        throw new Error("REA_EVM_PRLIMIT_COMMAND must be an absolute executable path.");
                    return [4 /*yield*/, (0, promises_1.access)(limiter, node_fs_1.constants.X_OK)];
                case 4:
                    _k.sent();
                    return [4 /*yield*/, (0, promises_1.stat)(limiter)];
                case 5:
                    if (!(_k.sent()).isFile())
                        throw new Error("Configured prlimit must be a regular executable file, not a directory.");
                    return [3 /*break*/, 7];
                case 6:
                    cause_2 = _k.sent();
                    reason = "Offline EVM interface inspection requires caller-supplied util-linux prlimit: ".concat(limiter, "; ").concat(cause_2 instanceof Error ? cause_2.message : String(cause_2));
                    throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, OPERATION, reason, { cause: cause_2, userMessage: reason });
                case 7:
                    inheritedLimits = void 0;
                    _k.label = 8;
                case 8:
                    _k.trys.push([8, 10, , 11]);
                    return [4 /*yield*/, (0, promises_1.readFile)("/proc/self/limits", "utf8")];
                case 9:
                    inheritedLimits = _k.sent();
                    return [3 /*break*/, 11];
                case 10:
                    cause_3 = _k.sent();
                    reason = "Could not read inherited Linux resource limits at /proc/self/limits: ".concat(cause_3 instanceof Error ? cause_3.message : String(cause_3));
                    throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, OPERATION, reason, { cause: cause_3, userMessage: reason });
                case 11:
                    limits = (0, EvmWorkerLimits_js_1.selectEvmWorkerLimits)(inheritedLimits);
                    if (!limits.ok)
                        throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, OPERATION, limits.error, { userMessage: limits.error });
                    workerLimits = limits.value;
                    phase = "artifact-read";
                    return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(input.path, EvmoleRelease_js_1.EVM_INTERFACE_LIMITS.inputBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _EvmoleInterfaceProvider_resources, "f"))];
                case 12:
                    carrier = _k.sent();
                    phase = "worker";
                    return [4 /*yield*/, this.createRuntime()];
                case 13:
                    root = _k.sent();
                    snapshotPath = (0, node_path_1.join)(root.path, "carrier.snapshot");
                    requestPath = (0, node_path_1.join)(root.path, "request.json");
                    replyPath = (0, node_path_1.join)(root.path, "reply.json");
                    return [4 /*yield*/, (0, promises_1.writeFile)(snapshotPath, carrier.bytes, __assign({ flag: "wx", mode: 384 }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })))];
                case 14:
                    _k.sent();
                    return [4 /*yield*/, (0, promises_1.writeFile)(requestPath, JSON.stringify({
                            snapshot_path: snapshotPath,
                            reply_path: replyPath,
                            failure_marker_path: (0, node_path_1.join)(root.path, "resource.failure"),
                            encoding: input.encoding,
                        }), { flag: "wx", mode: 384 })];
                case 15:
                    _k.sent();
                    _a = this.environment, _ambientNodeOptions = _a.NODE_OPTIONS, environment = __rest(_a, ["NODE_OPTIONS"]);
                    return [4 /*yield*/, (0, OwnedCommand_js_2.runOwnedCommand)({
                            command: limiter,
                            arguments: [
                                "--as=".concat(String(workerLimits.addressSpaceBytes), ":"),
                                "--fsize=".concat(String(workerLimits.fileSizeBytes), ":"),
                                "--core=0:",
                                "--cpu=".concat(String(workerLimits.cpuSeconds), ":"),
                                "--",
                                process.execPath,
                                "--max-old-space-size=256",
                                "--v8-pool-size=1",
                                "--disable-wasm-trap-handler",
                                (0, node_url_1.fileURLToPath)(new URL("./EvmoleInterfaceWorker.js", import.meta.url)),
                                requestPath,
                            ],
                            cwd: root.path,
                            expectedCommand: null,
                            runId: "rea-evm-interface-".concat((0, node_crypto_1.randomUUID)()),
                            hostEnvironment: environment,
                        }, {
                            timeoutMs: EvmoleRelease_js_1.EVM_INTERFACE_LIMITS.timeoutMs,
                            diagnosticBytes: EvmoleRelease_js_1.EVM_INTERFACE_LIMITS.diagnosticBytes,
                        }, __assign(__assign(__assign({}, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })), (this.launcher === undefined ? {} : { launcher: this.launcher })), { retainCleanup: function (owner, cleanup) {
                                processOwner = owner;
                                processCleanup = {
                                    reason: cleanup.reason,
                                    resources: owner.launch.ownership === undefined
                                        ? ["owned-worker"]
                                        : (0, OwnedCommand_js_1.ownedCommandResources)(owner.launch.ownership, root === null || root === void 0 ? void 0 : root.path),
                                };
                            } }))];
                case 16:
                    execution = _k.sent();
                    capturedOutput = (0, EvmoleFailures_js_1.capturedEvmOutput)(execution);
                    retainedOutput = capturedOutput;
                    reply = void 0;
                    _k.label = 17;
                case 17:
                    _k.trys.push([17, 19, , 20]);
                    return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(replyPath, EvmoleRelease_js_1.EVM_INTERFACE_LIMITS.outputBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _EvmoleInterfaceProvider_resources, "f"))];
                case 18:
                    file = _k.sent();
                    reply = replySchema.parse(JSON.parse(file.bytes.toString("utf8")));
                    return [3 /*break*/, 20];
                case 19:
                    cause_4 = _k.sent();
                    cleanup = cause_4 instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause_4.cleanup : undefined;
                    if ((_d = options === null || options === void 0 ? void 0 : options.signal) === null || _d === void 0 ? void 0 : _d.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, __assign({ cause: options.signal.reason, capturedOutput: capturedOutput }, (cleanup === undefined ? {} : { cleanup: cleanup })));
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Owned interface worker reply failed for ".concat(input.path, ": ").concat(cause_4 instanceof Error ? cause_4.message : String(cause_4)), __assign({ cause: cause_4, capturedOutput: capturedOutput }, (cleanup === undefined ? {} : { cleanup: cleanup })));
                case 20:
                    if (!reply.ok) {
                        if (reply.reason === "unsupported")
                            throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(OPERATION, input.path, reply.message, { capturedOutput: capturedOutput });
                        if (reply.reason === "format")
                            throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { capturedOutput: capturedOutput }, [
                                {
                                    path: ["path"],
                                    reason: "invalid_format",
                                    message: reply.message,
                                },
                            ]);
                        if (reply.reason === "output-limit")
                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, reply.message, {
                                capturedOutput: capturedOutput,
                            });
                        throw new providerAdapterError_js_1.ProviderAdapterError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, OPERATION, {
                            diagnostics: {
                                phase: phase,
                                failure_kind: reply.reason,
                                reason: reply.message,
                                stdout: execution.stdout.text,
                                stderr: execution.stderr.text,
                                captured_output: __assign({}, capturedOutput),
                            },
                        });
                    }
                    selectedBytes = (0, EvmBytecodeCarrier_js_1.decodeEvmBytecodeCarrier)(carrier.bytes, input.encoding);
                    selectedHex = Buffer.from(selectedBytes).toString("hex");
                    decodedHash = (0, node_crypto_1.createHash)("sha256")
                        .update(selectedBytes)
                        .digest("hex");
                    if (decodedHash !== reply.bytecode.sha256 ||
                        selectedHex !== reply.bytecode.hex ||
                        selectedBytes.length !== reply.bytecode.bytes)
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Decoded bytecode representation does not match the selected carrier, encoding or reported SHA-256.", { capturedOutput: capturedOutput });
                    limitations = [
                        "Configured worker resource soft limits: address_space_bytes=".concat(String(workerLimits.addressSpaceBytes), ", cpu_seconds=").concat(String(workerLimits.cpuSeconds), ", file_size_bytes=").concat(String(workerLimits.fileSizeBytes), ". Selected from inherited tighter limits; original hard limits are retained. Effective worker limits are not independently probed."),
                        "Upstream may also report terminal metadata while recovering selectors. Its reported values are retained in raw_result, but integer precision and non-text-key coverage are unknown in the JS binding; complete original bytecode remains available.",
                        "Recovered selectors, argument strings and mutability are upstream inferences, not verified ABI signatures or names. Empty results do not prove the absence of callable dispatch.",
                        "Bytecode kind, hardfork and deployed-contract authenticity are unknown. This inspection performs no target runtime execution, chain/RPC lookup or network request.",
                        "Original carrier and decoded bytecode SHA-256 are distinct identities; SHA-256 is not the Ethereum Keccak code hash.",
                        "Terminal CBOR metadata is an independently decoded candidate, not proof of Solidity origin, source identity or deployment. Nested or unsupported values retain explicit unavailable interpretation and original byte ranges.",
                        "The owned worker has a 256 MiB JavaScript heap, 3 GiB virtual address-space limit and 30-second deadline. Virtual address space is distinct from resident memory; limits fail without partial success.",
                    ];
                    validated = evmInterface_js_1.evmInterfaceSchema.safeParse({
                        artifact: {
                            path: input.path,
                            sha256: carrier.sha256,
                            bytes: carrier.bytes.length,
                            encoding: input.encoding,
                        },
                        bytecode: __assign(__assign({}, reply.bytecode), { digest_algorithm: "sha256", kind: "unknown", deployment_authenticity: "unknown", hardfork: "unknown" }),
                        evidence_kind: "inferred",
                        functions: (0, EvmoleInterfaceAdapter_js_1.projectEvmoleInterface)(reply.raw).functions,
                        discovery_completeness: "unknown",
                        runtime_execution: "not-performed",
                        diagnostics: {
                            stdout: execution.stdout.text,
                            stderr: execution.stderr.text,
                            truncated: capturedOutput.truncated,
                        },
                        limitations: limitations,
                    });
                    if (!validated.success)
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Interface worker returned invalid bytecode-relative evidence: ".concat((_f = (_e = validated.error.issues[0]) === null || _e === void 0 ? void 0 : _e.message) !== null && _f !== void 0 ? _f : "schema mismatch"), { capturedOutput: capturedOutput });
                    report = validated.data;
                    result = (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(report, EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY, {
                        rawResult: reply.raw,
                        subject: { path: input.path, format: "file", sha256: carrier.sha256 },
                        locations: [{ kind: "artifact-path", path: input.path }],
                        limitations: limitations,
                    }));
                    return [3 /*break*/, 26];
                case 21:
                    cause_5 = _k.sent();
                    if (cause_5 instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                        cause_5.cleanupOwner !== undefined)
                        processOwner = cause_5.cleanupOwner;
                    fileFailure = void 0;
                    markerCleanupFailure = void 0;
                    if (!(cause_5 instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                        ((_g = cause_5.snapshot) === null || _g === void 0 ? void 0 : _g.exitCode) === EvmoleRelease_js_1.EVM_FILE_SIZE_FAILURE_EXIT &&
                        cause_5.snapshot.signal === null &&
                        root !== undefined)) return [3 /*break*/, 25];
                    _k.label = 22;
                case 22:
                    _k.trys.push([22, 24, , 25]);
                    return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)((0, node_path_1.join)(root.path, "resource.failure"), 1, undefined, undefined, __classPrivateFieldGet(this, _EvmoleInterfaceProvider_resources, "f"))];
                case 23:
                    marker = _k.sent();
                    if (!marker.bytes.equals(Buffer.from("F")))
                        throw new Error("Private worker failure marker does not match the observed exit status.");
                    fileFailure = { verified: true, failure: null };
                    return [3 /*break*/, 25];
                case 24:
                    markerFailure_1 = _k.sent();
                    if (markerFailure_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                        markerFailure_1.cleanup !== undefined)
                        markerCleanupFailure = ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(cause_5, markerFailure_1.cleanup);
                    fileFailure = {
                        verified: false,
                        failure: markerFailure_1 instanceof Error
                            ? markerFailure_1.message
                            : String(markerFailure_1),
                    };
                    return [3 /*break*/, 25];
                case 25:
                    result = (0, result_js_1.err)(markerCleanupFailure !== undefined
                        ? (0, EvmoleFailures_js_1.evmInterfaceFailure)(markerCleanupFailure, "artifact-read", input.path, workerLimits, limiter, fileFailure)
                        : ((_h = options === null || options === void 0 ? void 0 : options.signal) === null || _h === void 0 ? void 0 : _h.aborted) &&
                            (cause_5 === options.signal.reason ||
                                (cause_5 instanceof Error && cause_5.name === "AbortError"))
                            ? new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, __assign(__assign({ cause: cause_5 }, (retainedOutput === undefined
                                ? {}
                                : { capturedOutput: retainedOutput })), (cause_5 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                                cause_5.cleanup !== undefined
                                ? { cleanup: cause_5.cleanup }
                                : {})))
                            : (0, EvmoleFailures_js_1.evmInterfaceFailure)(cause_5, phase, input.path, workerLimits, limiter, fileFailure));
                    return [3 /*break*/, 26];
                case 26:
                    if (processOwner !== undefined) {
                        __classPrivateFieldSet(this, _EvmoleInterfaceProvider_pendingCleanup, {
                            root: root,
                            process: processOwner,
                        }, "f");
                        if (processCleanup === undefined)
                            return [2 /*return*/, result];
                        return [2 /*return*/, (0, result_js_1.err)(evmCleanupFailure(input, result, __spreadArray([], new Set(__spreadArray(__spreadArray([], (root === undefined ? [] : [root.path]), true), processCleanup.resources, true)), true), processCleanup.reason, retainedOutput, processOwner))];
                    }
                    if (!(root !== undefined)) return [3 /*break*/, 30];
                    _k.label = 27;
                case 27:
                    _k.trys.push([27, 29, , 30]);
                    return [4 /*yield*/, root.close()];
                case 28:
                    _k.sent();
                    return [3 /*break*/, 30];
                case 29:
                    cause_6 = _k.sent();
                    retainedRoot = root;
                    __classPrivateFieldSet(this, _EvmoleInterfaceProvider_pendingCleanup, { root: retainedRoot, process: undefined }, "f");
                    root = undefined;
                    return [2 /*return*/, (0, result_js_1.err)(evmCleanupFailure(input, result, [retainedRoot.path], cause_6 instanceof Error ? cause_6.message : String(cause_6), retainedOutput, cause_6))];
                case 30: return [2 /*return*/, result.ok && ((_j = options === null || options === void 0 ? void 0 : options.signal) === null || _j === void 0 ? void 0 : _j.aborted)
                        ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, retainedOutput === undefined
                            ? undefined
                            : { capturedOutput: retainedOutput }))
                        : result];
            }
        });
    });
}, _EvmoleInterfaceProvider_closedError = function _EvmoleInterfaceProvider_closedError() {
    return new providerCleanupError_js_1.ProviderCleanupError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, [], { reason: "Provider is closing" }, { operation: OPERATION });
}, _EvmoleInterfaceProvider_retire = function _EvmoleInterfaceProvider_retire() {
    return __awaiter(this, void 0, void 0, function () {
        var pending, stopped, root, cause_7;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    pending = __classPrivateFieldGet(this, _EvmoleInterfaceProvider_pendingCleanup, "f");
                    if (pending === undefined)
                        return [2 /*return*/, undefined];
                    if (!(pending.process !== undefined)) return [3 /*break*/, 2];
                    return [4 /*yield*/, pending.process.stop()];
                case 1:
                    stopped = _a.sent();
                    if (stopped.status === "incomplete")
                        return [2 /*return*/, new providerCleanupError_js_1.ProviderCleanupError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, __spreadArray(__spreadArray([], (pending.root === undefined ? [] : [pending.root.path]), true), (pending.process.launch.ownership === undefined
                                ? ["owned-worker"]
                                : (0, OwnedCommand_js_1.ownedCommandResources)(pending.process.launch.ownership)), true), { reason: stopped.reason }, { operation: OPERATION })];
                    pending.process = undefined;
                    _a.label = 2;
                case 2:
                    if (!(pending.root !== undefined)) return [3 /*break*/, 6];
                    root = pending.root;
                    _a.label = 3;
                case 3:
                    _a.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, root.close()];
                case 4:
                    _a.sent();
                    pending.root = undefined;
                    return [3 /*break*/, 6];
                case 5:
                    cause_7 = _a.sent();
                    return [2 /*return*/, new providerCleanupError_js_1.ProviderCleanupError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, [root.path], { reason: cause_7 instanceof Error ? cause_7.message : String(cause_7) }, { operation: OPERATION, cause: cause_7 })];
                case 6:
                    __classPrivateFieldSet(this, _EvmoleInterfaceProvider_pendingCleanup, undefined, "f");
                    return [2 /*return*/, undefined];
            }
        });
    });
};
