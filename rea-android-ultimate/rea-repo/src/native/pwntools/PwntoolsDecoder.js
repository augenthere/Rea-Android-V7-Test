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
var _PwntoolsDecoder_instances, _PwntoolsDecoder_tail, _PwntoolsDecoder_admissions, _PwntoolsDecoder_resources, _PwntoolsDecoder_closing, _PwntoolsDecoder_closePromise, _PwntoolsDecoder_pendingCleanup, _PwntoolsDecoder_enqueue, _PwntoolsDecoder_inspect, _PwntoolsDecoder_runCommand, _PwntoolsDecoder_closedError, _PwntoolsDecoder_completeCleanup, _PwntoolsDecoder_retireProcess, _PwntoolsDecoder_retire;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PwntoolsDecoder = void 0;
var ArtifactFileOperation_js_1 = require("../../artifacts/ArtifactFileOperation.js");
var PwntoolsFailures_js_1 = require("./PwntoolsFailures.js");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var zod_1 = require("zod");
var readStableArtifact_js_1 = require("../../artifacts/readStableArtifact.js");
var ArtifactResourceScope_js_1 = require("../../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../../domain/analysisErrorProjection.js");
var analysisErrorCleanup_js_1 = require("../../domain/analysisErrorCleanup.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var result_js_1 = require("../../domain/result.js");
var OwnedCommand_js_1 = require("../../process/OwnedCommand.js");
var PendingOperations_js_1 = require("../../process/PendingOperations.js");
var PwntoolsResourceLimits_js_1 = require("./PwntoolsResourceLimits.js");
var PrivateRuntimeRoot_js_1 = require("../../process/PrivateRuntimeRoot.js");
var PwntoolsRelease_js_1 = require("./PwntoolsRelease.js");
var PwntoolsInputLimit_js_1 = require("./PwntoolsInputLimit.js");
var HOST_REQUIREMENT = "The initial real-verified pwntools artifact profile supports Linux x64 only.";
/** Thin owned-process adapter; all ELF parsing and heuristics come from unchanged upstream code. */
var PwntoolsDecoder = /** @class */ (function () {
    function PwntoolsDecoder(profile, environment, launcher, createRuntime) {
        if (createRuntime === void 0) { createRuntime = function () { return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-artifact-decoder-" }); }; }
        _PwntoolsDecoder_instances.add(this);
        this.profile = profile;
        this.environment = environment;
        this.launcher = launcher;
        this.createRuntime = createRuntime;
        _PwntoolsDecoder_tail.set(this, Promise.resolve());
        _PwntoolsDecoder_admissions.set(this, new PendingOperations_js_1.PendingOperations());
        _PwntoolsDecoder_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _PwntoolsDecoder_closing.set(this, false);
        _PwntoolsDecoder_closePromise.set(this, void 0);
        _PwntoolsDecoder_pendingCleanup.set(this, void 0);
        this.identity = profile.identity;
    }
    /** Snapshot one explicit artifact and return complete static observations without launching the selected object as a host process. */
    PwntoolsDecoder.prototype.inspect = function (input, options) {
        var _this = this;
        return __classPrivateFieldGet(this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_enqueue).call(this, function () { return __classPrivateFieldGet(_this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_inspect).call(_this, input, options); }, options);
    };
    /** Finalize an admitted inspection before publishing its outcome; rejected admission acquires nothing and does not close the provider. */
    PwntoolsDecoder.prototype.inspectAndClose = function (input, options) {
        var _this = this;
        return __classPrivateFieldGet(this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_enqueue).call(this, function () {
            __classPrivateFieldSet(_this, _PwntoolsDecoder_closing, true, "f");
            return __classPrivateFieldGet(_this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_inspect).call(_this, input, options);
        }, options);
    };
    /** Drain the running inspection, reject queued acquisition, and retry retained processes before deleting their files. */
    PwntoolsDecoder.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _PwntoolsDecoder_closing, true, "f");
        __classPrivateFieldSet(this, _PwntoolsDecoder_closePromise, (_a = __classPrivateFieldGet(this, _PwntoolsDecoder_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _PwntoolsDecoder_tail, "f")
            .then(function () { return __awaiter(_this, void 0, void 0, function () {
            var failure, cause_1, cause_2, observation, resourceFailure;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_retire).call(this)];
                    case 1:
                        failure = _d.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_1 = _d.sent();
                        failure = new providerCleanupError_js_1.ProviderCleanupError(this.identity.id, [(_c = (_b = (_a = __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f")) === null || _a === void 0 ? void 0 : _a.root) === null || _b === void 0 ? void 0 : _b.path) !== null && _c !== void 0 ? _c : "pwntools decoder"], { reason: cause_1 instanceof Error ? cause_1.message : String(cause_1) }, { operation: this.profile.operation, cause: cause_1 });
                        return [3 /*break*/, 3];
                    case 3:
                        _d.trys.push([3, 5, , 6]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _PwntoolsDecoder_resources, "f").close()];
                    case 4:
                        _d.sent();
                        return [3 /*break*/, 6];
                    case 5:
                        cause_2 = _d.sent();
                        observation = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_2, "pwntools artifact read");
                        resourceFailure = new providerCleanupError_js_1.ProviderCleanupError(this.identity.id, observation.resources, { reason: observation.reason }, { operation: this.profile.operation, cause: cause_2 });
                        failure =
                            failure === undefined
                                ? resourceFailure
                                : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(failure, resourceFailure, this.profile.operation);
                        return [3 /*break*/, 6];
                    case 6:
                        if (failure !== undefined)
                            throw failure;
                        return [2 /*return*/];
                }
            });
        }); })
            .catch(function (cause) {
            __classPrivateFieldSet(_this, _PwntoolsDecoder_closePromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _PwntoolsDecoder_closePromise, "f");
    };
    return PwntoolsDecoder;
}());
exports.PwntoolsDecoder = PwntoolsDecoder;
_PwntoolsDecoder_tail = new WeakMap(), _PwntoolsDecoder_admissions = new WeakMap(), _PwntoolsDecoder_resources = new WeakMap(), _PwntoolsDecoder_closing = new WeakMap(), _PwntoolsDecoder_closePromise = new WeakMap(), _PwntoolsDecoder_pendingCleanup = new WeakMap(), _PwntoolsDecoder_instances = new WeakSet(), _PwntoolsDecoder_enqueue = function _PwntoolsDecoder_enqueue(inspect, options) {
    var _this = this;
    var _a;
    if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
        return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(this.profile.operation)));
    if (__classPrivateFieldGet(this, _PwntoolsDecoder_closing, "f"))
        return Promise.resolve((0, result_js_1.err)(__classPrivateFieldGet(this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_closedError).call(this)));
    var key = Symbol();
    var admission = __classPrivateFieldGet(this, _PwntoolsDecoder_admissions, "f").wait(key, __assign(__assign({}, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })), { cancelledValue: function () { return "cancelled"; } }));
    var operation = __classPrivateFieldGet(this, _PwntoolsDecoder_tail, "f").then(function () {
        var _a;
        __classPrivateFieldGet(_this, _PwntoolsDecoder_admissions, "f").settle(key, "admitted");
        if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
            return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(_this.profile.operation));
        return __classPrivateFieldGet(_this, _PwntoolsDecoder_closing, "f") ? (0, result_js_1.err)(__classPrivateFieldGet(_this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_closedError).call(_this)) : inspect();
    });
    __classPrivateFieldSet(this, _PwntoolsDecoder_tail, operation.then(function () { return undefined; }, function () { return undefined; }), "f");
    return admission.then(function (state) {
        return state === "cancelled"
            ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(_this.profile.operation))
            : operation;
    });
}, _PwntoolsDecoder_inspect = function _PwntoolsDecoder_inspect(input, options) {
    return __awaiter(this, void 0, void 0, function () {
        var pending, OPERATION, context, replySchema, root, result, phase, executablePath, selectedPath, failure, inputLimit, snapshot, requestPath, snapshotPath, replyPath, execution, capturedOutput, reply, file, cause_3, error_1, error, _a, cause_4, evidence, primary, cleanup;
        var _this = this;
        var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
        return __generator(this, function (_p) {
            switch (_p.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_retire).call(this)];
                case 1:
                    pending = _p.sent();
                    if (pending !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(pending)];
                    OPERATION = this.profile.operation;
                    context = { operation: OPERATION, providerId: this.identity.id };
                    replySchema = zod_1.z.discriminatedUnion("ok", [
                        zod_1.z.strictObject({
                            ok: zod_1.z.literal(true),
                            profile: zod_1.z.literal(PwntoolsRelease_js_1.PWNTOOLS_PROVIDER_IDENTITY.version),
                            value: this.profile.payloadSchema,
                        }),
                        zod_1.z.strictObject({
                            ok: zod_1.z.literal(false),
                            reason: zod_1.z.enum([
                                "format",
                                "unsupported",
                                "unsupported-target",
                                "unavailable",
                                "resource-limit",
                                "output-limit",
                                "decoder",
                            ]),
                            message: zod_1.z.string(),
                            reported_limits: PwntoolsResourceLimits_js_1.pwntoolsResourceLimitsSchema.nullable().optional(),
                        }),
                    ]);
                    phase = "configuration";
                    executablePath = (_b = this.environment.REA_PWNTOOLS_PYTHON) !== null && _b !== void 0 ? _b : "";
                    selectedPath = executablePath;
                    failure = function (cause) {
                        return (0, PwntoolsFailures_js_1.pwntoolsDecoderFailure)(cause, phase, selectedPath, executablePath, {}, context);
                    };
                    _p.label = 2;
                case 2:
                    _p.trys.push([2, 15, , 17]);
                    if ((_c = options === null || options === void 0 ? void 0 : options.signal) === null || _c === void 0 ? void 0 : _c.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
                    if (process.platform !== "linux" || process.arch !== "x64")
                        throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(this.identity.id, OPERATION, HOST_REQUIREMENT, { userMessage: HOST_REQUIREMENT });
                    if (!(0, node_path_1.isAbsolute)(selectedPath))
                        throw (0, PwntoolsFailures_js_1.pwntoolsUnavailable)("Set REA_PWNTOOLS_PYTHON to an absolute caller-supplied Python executable with pwntools 4.15.0, pyelftools 0.33 and Unicorn 2.1.2; REA never installs Python or packages.", selectedPath, undefined, undefined, context);
                    return [4 /*yield*/, (0, promises_1.access)(selectedPath, node_fs_1.constants.X_OK)];
                case 3:
                    _p.sent();
                    return [4 /*yield*/, (0, promises_1.stat)(selectedPath)];
                case 4:
                    if (!(_p.sent()).isFile())
                        throw (0, PwntoolsFailures_js_1.pwntoolsUnavailable)("Selected Python executable must be a regular executable file, not a directory: " +
                            selectedPath, selectedPath, undefined, undefined, context);
                    inputLimit = (0, PwntoolsInputLimit_js_1.pwntoolsInputBytes)(this.environment);
                    if (!inputLimit.configured)
                        throw (0, PwntoolsFailures_js_1.pwntoolsUnavailable)(inputLimit.error, selectedPath, undefined, undefined, __assign(__assign({}, context), { configurationKey: "REA_PWNTOOLS_MAX_INPUT_BYTES" }));
                    phase = "artifact-read";
                    selectedPath = input.path;
                    return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(input.path, inputLimit.bytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _PwntoolsDecoder_resources, "f"))];
                case 5:
                    snapshot = _p.sent();
                    phase = "decoder";
                    return [4 /*yield*/, this.createRuntime()];
                case 6:
                    root = _p.sent();
                    __classPrivateFieldSet(this, _PwntoolsDecoder_pendingCleanup, {
                        root: root,
                        process: undefined,
                        failure: undefined,
                        diagnostics: undefined,
                        observation: undefined,
                    }, "f");
                    requestPath = (0, node_path_1.join)(root.path, "request.json");
                    snapshotPath = (0, node_path_1.join)(root.path, "object.snapshot");
                    replyPath = (0, node_path_1.join)(root.path, "reply.json");
                    return [4 /*yield*/, (0, promises_1.writeFile)(snapshotPath, snapshot.bytes, __assign({ flag: "wx", mode: 384 }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })))];
                case 7:
                    _p.sent();
                    return [4 /*yield*/, (0, promises_1.writeFile)(requestPath, JSON.stringify({ snapshot_path: snapshotPath, reply_path: replyPath }), { flag: "wx", mode: 384 })];
                case 8:
                    _p.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_runCommand).call(this, {
                            command: (_d = this.environment.REA_PWNTOOLS_PYTHON) !== null && _d !== void 0 ? _d : "",
                            arguments: [
                                "-I",
                                (0, node_url_1.fileURLToPath)(this.profile.bridge),
                                (0, node_path_1.join)(root.path, "resource.failure"),
                                requestPath,
                            ],
                            cwd: root.path,
                            runId: "rea-artifact-decoder-".concat((0, node_crypto_1.randomUUID)()),
                            hostEnvironment: __assign(__assign({}, this.environment), { PWNLIB_NOTERM: "1", OPENBLAS_NUM_THREADS: "1", OMP_NUM_THREADS: "1" }),
                        }, options, failure)];
                case 9:
                    execution = _p.sent();
                    capturedOutput = (0, PwntoolsFailures_js_1.capturedPwntoolsOutput)(execution);
                    reply = void 0;
                    _p.label = 10;
                case 10:
                    _p.trys.push([10, 12, , 13]);
                    return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(replyPath, PwntoolsRelease_js_1.PWNTOOLS_LIMITS.outputBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _PwntoolsDecoder_resources, "f"))];
                case 11:
                    file = _p.sent();
                    reply = replySchema.parse(JSON.parse(file.bytes.toString("utf8")));
                    return [3 /*break*/, 13];
                case 12:
                    cause_3 = _p.sent();
                    if (cause_3 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                        (cause_3.reason === "cancelled" ||
                            (cause_3 instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure &&
                                cause_3.fileCleanupFailure.outcome.kind === "completed" &&
                                ((_e = options === null || options === void 0 ? void 0 : options.signal) === null || _e === void 0 ? void 0 : _e.aborted)))) {
                        error_1 = new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, __assign({ cause: cause_3.reason === "cancelled"
                                ? (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause_3)
                                : (_f = options === null || options === void 0 ? void 0 : options.signal) === null || _f === void 0 ? void 0 : _f.reason, capturedOutput: capturedOutput }, (cause_3 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                            cause_3.cleanup !== undefined
                            ? { cleanup: cause_3.cleanup }
                            : {})));
                        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_3, error_1);
                        throw error_1;
                    }
                    error = new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Owned pwntools decoder reply failed for ".concat(input.path, ": ").concat(cause_3 instanceof zod_1.z.ZodError ? ((_g = cause_3.issues[0]) === null || _g === void 0 ? void 0 : _g.message) + " at " + ((_j = (_h = cause_3.issues[0]) === null || _h === void 0 ? void 0 : _h.path.map(String).join(".")) !== null && _j !== void 0 ? _j : "root") : cause_3 instanceof Error ? cause_3.message : String(cause_3)), __assign({ cause: cause_3, capturedOutput: capturedOutput }, (cause_3 instanceof ArtifactReader_js_1.ArtifactReaderFailure
                        ? { cleanup: cause_3.cleanup }
                        : {})));
                    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_3, error);
                    throw error;
                case 13:
                    if (!reply.ok) {
                        if (reply.reason === "unsupported-target")
                            throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(OPERATION, input.path, reply.message, { capturedOutput: capturedOutput });
                        if (reply.reason === "resource-limit")
                            throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", reply.message, (_k = reply.reported_limits) !== null && _k !== void 0 ? _k : null, { capturedOutput: capturedOutput });
                        if (reply.reason === "format")
                            throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { capturedOutput: capturedOutput }, [
                                {
                                    path: ["path"],
                                    reason: "invalid_format",
                                    message: reply.message,
                                },
                            ]);
                        if (reply.reason === "unavailable")
                            throw (0, PwntoolsFailures_js_1.pwntoolsUnavailable)(reply.message, (_l = this.environment.REA_PWNTOOLS_PYTHON) !== null && _l !== void 0 ? _l : "", undefined, capturedOutput, context);
                        if (reply.reason === "unsupported")
                            throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(this.identity.id, OPERATION, reply.message, { userMessage: reply.message, capturedOutput: capturedOutput });
                        if (reply.reason === "output-limit")
                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, reply.message, {
                                capturedOutput: capturedOutput,
                            });
                        throw new providerAdapterError_js_1.ProviderAdapterError(this.identity.id, OPERATION, {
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
                    _a = result_js_1.ok;
                    return [4 /*yield*/, this.profile.project({
                            input: input,
                            payload: reply.value,
                            snapshot: snapshot,
                            rootPath: root.path,
                            resources: __classPrivateFieldGet(this, _PwntoolsDecoder_resources, "f"),
                            diagnostics: capturedOutput,
                            options: options,
                            runCommand: function (spawn, classifyFailure) {
                                return __classPrivateFieldGet(_this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_runCommand).call(_this, spawn, options, classifyFailure);
                            },
                        })];
                case 14:
                    result = _a.apply(void 0, [_p.sent()]);
                    return [3 /*break*/, 17];
                case 15:
                    cause_4 = _p.sent();
                    // The command owner has exhausted this operation's cleanup attempts.
                    // Keep its resources and do not consume files an unresolved worker may change.
                    if (cause_4 instanceof analysisErrorBase_js_1.AnalysisError && cause_4.cleanupIncomplete) {
                        if (__classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f") !== undefined) {
                            __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f").failure = cause_4;
                            __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f").observation = cause_4.partialObservation;
                        }
                        return [2 /*return*/, (0, result_js_1.err)(cause_4)];
                    }
                    return [4 /*yield*/, (0, PwntoolsResourceLimits_js_1.readPwntoolsFailureEvidence)(cause_4, root === null || root === void 0 ? void 0 : root.path, __classPrivateFieldGet(this, _PwntoolsDecoder_resources, "f"))];
                case 16:
                    evidence = _p.sent();
                    primary = ((_m = options === null || options === void 0 ? void 0 : options.signal) === null || _m === void 0 ? void 0 : _m.aborted) &&
                        (cause_4 === options.signal.reason ||
                            (cause_4 instanceof Error && cause_4.name === "AbortError") ||
                            (cause_4 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                                cause_4.cleanup !== undefined))
                        ? new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, { cause: cause_4 })
                        : (0, PwntoolsFailures_js_1.pwntoolsDecoderFailure)(cause_4, phase, selectedPath, executablePath, evidence, context);
                    result = (0, result_js_1.err)(primary);
                    return [3 /*break*/, 17];
                case 17:
                    if (__classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f") !== undefined) {
                        __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f").failure = result.ok ? undefined : result.error;
                        __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f").observation = result.ok
                            ? result.value
                            : result.error.partialObservation;
                        __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f").diagnostics = result.ok
                            ? result.value.diagnostics
                            : result.error.capturedOutput;
                    }
                    return [4 /*yield*/, __classPrivateFieldGet(this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_completeCleanup).call(this, function () { return __classPrivateFieldGet(_this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_retire).call(_this); })];
                case 18:
                    cleanup = _p.sent();
                    if (cleanup !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(result.ok
                                ? cleanup
                                : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, cleanup, OPERATION))];
                    return [2 /*return*/, result.ok && ((_o = options === null || options === void 0 ? void 0 : options.signal) === null || _o === void 0 ? void 0 : _o.aborted)
                            ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                                partialObservation: result.value,
                                capturedOutput: {
                                    stdout: result.value.diagnostics.stdout,
                                    stderr: result.value.diagnostics.stderr,
                                    truncated: result.value.diagnostics.truncated,
                                },
                            }))
                            : result];
            }
        });
    });
}, _PwntoolsDecoder_runCommand = function _PwntoolsDecoder_runCommand(spawn, options, failure) {
    return __awaiter(this, void 0, void 0, function () {
        var pending, outcome, _a, cause_5, cleanup, primary;
        var _this = this;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    pending = __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f");
                    if (pending === undefined)
                        throw new Error("Decoder command requires an owned runtime.");
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 3, , 4]);
                    _a = result_js_1.ok;
                    return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)(__assign(__assign({}, spawn), { 
                            // Every decoder stage can replace its launcher through exec,
                            // including the optional Python-to-GDB handoff. Preserve explicit
                            // pins; otherwise keep parent/group/run-token proof across exec.
                            expectedCommand: (_b = spawn.expectedCommand) !== null && _b !== void 0 ? _b : null }), {
                            timeoutMs: PwntoolsRelease_js_1.PWNTOOLS_LIMITS.timeoutMs,
                            diagnosticBytes: PwntoolsRelease_js_1.PWNTOOLS_LIMITS.diagnosticBytes,
                        }, __assign(__assign(__assign({}, ((options === null || options === void 0 ? void 0 : options.signal) === undefined
                            ? {}
                            : { signal: options.signal })), (this.launcher === undefined ? {} : { launcher: this.launcher })), { retainCleanup: function (owner) {
                                pending.process = owner;
                            } }))];
                case 2:
                    outcome = _a.apply(void 0, [_c.sent()]);
                    return [3 /*break*/, 4];
                case 3:
                    cause_5 = _c.sent();
                    outcome = (0, result_js_1.err)(cause_5);
                    return [3 /*break*/, 4];
                case 4: return [4 /*yield*/, __classPrivateFieldGet(this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_completeCleanup).call(this, function () { return __classPrivateFieldGet(_this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_retireProcess).call(_this); })];
                case 5:
                    cleanup = _c.sent();
                    if (cleanup !== undefined) {
                        if (outcome.ok)
                            throw cleanup;
                        primary = failure(outcome.error);
                        throw (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, this.profile.operation);
                    }
                    if (!outcome.ok)
                        throw outcome.error;
                    return [2 /*return*/, outcome.value];
            }
        });
    });
}, _PwntoolsDecoder_closedError = function _PwntoolsDecoder_closedError() {
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(this.identity.id, this.profile.operation, "Provider is closing; create a new inspection service.");
}, _PwntoolsDecoder_completeCleanup = function _PwntoolsDecoder_completeCleanup(retire) {
    return __awaiter(this, void 0, void 0, function () {
        var failure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, retire()];
                case 1:
                    failure = _a.sent();
                    return [2 /*return*/, failure !== undefined && __classPrivateFieldGet(this, _PwntoolsDecoder_closing, "f") ? retire() : failure];
            }
        });
    });
}, _PwntoolsDecoder_retireProcess = function _PwntoolsDecoder_retireProcess() {
    return __awaiter(this, void 0, void 0, function () {
        var pending, stopped, ownership;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    pending = __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f");
                    if ((pending === null || pending === void 0 ? void 0 : pending.process) === undefined)
                        return [2 /*return*/, undefined];
                    return [4 /*yield*/, pending.process.stop()];
                case 1:
                    stopped = _c.sent();
                    ownership = pending.process.launch.ownership;
                    if (stopped.status === "incomplete")
                        return [2 /*return*/, new providerCleanupError_js_1.ProviderCleanupError(this.identity.id, ownership === undefined
                                ? __spreadArray([
                                    "owned-decoder"
                                ], (pending.root === undefined ? [] : [pending.root.path]), true) : (0, OwnedCommand_js_1.ownedCommandResources)(ownership, (_a = pending.root) === null || _a === void 0 ? void 0 : _a.path), {
                                reason: stopped.reason,
                                captured_output: __assign({}, ((_b = pending.diagnostics) !== null && _b !== void 0 ? _b : (0, PwntoolsFailures_js_1.capturedPwntoolsOutput)(pending.process.snapshot()))),
                                previous_error: pending.failure === undefined
                                    ? null
                                    : (0, analysisErrorProjection_js_1.projectAnalysisError)(pending.failure),
                            }, __assign({ operation: this.profile.operation }, (pending.observation === undefined
                                ? {}
                                : { partialObservation: pending.observation })))];
                    pending.process = undefined;
                    return [2 /*return*/, undefined];
            }
        });
    });
}, _PwntoolsDecoder_retire = function _PwntoolsDecoder_retire() {
    return __awaiter(this, void 0, void 0, function () {
        var failure, cause_6, observation, processFailure, pending, root, cause_7, rootFailure;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _PwntoolsDecoder_resources, "f").retryCleanup()];
                case 1:
                    _b.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cause_6 = _b.sent();
                    observation = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_6, "pwntools artifact read");
                    failure = new providerCleanupError_js_1.ProviderCleanupError(this.identity.id, observation.resources, { reason: observation.reason }, __assign({ operation: this.profile.operation, cause: cause_6 }, (((_a = __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f")) === null || _a === void 0 ? void 0 : _a.observation) === undefined
                        ? {}
                        : { partialObservation: __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f").observation })));
                    return [3 /*break*/, 3];
                case 3: return [4 /*yield*/, __classPrivateFieldGet(this, _PwntoolsDecoder_instances, "m", _PwntoolsDecoder_retireProcess).call(this)];
                case 4:
                    processFailure = _b.sent();
                    if (processFailure !== undefined) {
                        return [2 /*return*/, failure === undefined
                                ? processFailure
                                : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(failure, processFailure, this.profile.operation)];
                    }
                    pending = __classPrivateFieldGet(this, _PwntoolsDecoder_pendingCleanup, "f");
                    if (!((pending === null || pending === void 0 ? void 0 : pending.root) !== undefined)) return [3 /*break*/, 8];
                    root = pending.root;
                    _b.label = 5;
                case 5:
                    _b.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, root.close()];
                case 6:
                    _b.sent();
                    pending.root = undefined;
                    return [3 /*break*/, 8];
                case 7:
                    cause_7 = _b.sent();
                    rootFailure = new providerCleanupError_js_1.ProviderCleanupError(this.identity.id, [root.path], __assign(__assign({ reason: cause_7 instanceof Error ? cause_7.message : String(cause_7) }, (pending.diagnostics === undefined
                        ? {}
                        : { captured_output: __assign({}, pending.diagnostics) })), { previous_error: pending.failure === undefined
                            ? null
                            : (0, analysisErrorProjection_js_1.projectAnalysisError)(pending.failure) }), __assign({ operation: this.profile.operation, cause: cause_7 }, (pending.observation === undefined
                        ? {}
                        : { partialObservation: pending.observation })));
                    failure =
                        failure === undefined
                            ? rootFailure
                            : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(failure, rootFailure, this.profile.operation);
                    return [3 /*break*/, 8];
                case 8:
                    if (!__classPrivateFieldGet(this, _PwntoolsDecoder_resources, "f").hasPending && (pending === null || pending === void 0 ? void 0 : pending.root) === undefined)
                        __classPrivateFieldSet(this, _PwntoolsDecoder_pendingCleanup, undefined, "f");
                    return [2 /*return*/, failure];
            }
        });
    });
};
