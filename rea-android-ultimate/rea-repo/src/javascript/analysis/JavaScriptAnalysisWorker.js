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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _JavaScriptAnalysisWorker_instances, _JavaScriptAnalysisWorker_runId, _JavaScriptAnalysisWorker_root, _JavaScriptAnalysisWorker_supervisor, _JavaScriptAnalysisWorker_ready, _JavaScriptAnalysisWorker_heapLimitBytes, _JavaScriptAnalysisWorker_frames, _JavaScriptAnalysisWorker_pending, _JavaScriptAnalysisWorker_decoder, _JavaScriptAnalysisWorker_protocolFailure, _JavaScriptAnalysisWorker_phase, _JavaScriptAnalysisWorker_lastFailure, _JavaScriptAnalysisWorker_estimatedRetainedBytes, _JavaScriptAnalysisWorker_applicationProjectionFailure, _JavaScriptAnalysisWorker_parentCapacityExhausted, _JavaScriptAnalysisWorker_sourcesRemaining, _JavaScriptAnalysisWorker_resultBudgetBytes, _JavaScriptAnalysisWorker_processMemoryLimitBytes, _JavaScriptAnalysisWorker_onStdinError, _JavaScriptAnalysisWorker_onStdout, _JavaScriptAnalysisWorker_start, _JavaScriptAnalysisWorker_next, _JavaScriptAnalysisWorker_readCheckpoint, _JavaScriptAnalysisWorker_limits, _JavaScriptAnalysisWorker_memoryLimitReached, _JavaScriptAnalysisWorker_memoryFailure, _JavaScriptAnalysisWorker_remainingResultBudget, _JavaScriptAnalysisWorker_remainingTotalResultBudget, _JavaScriptAnalysisWorker_captured, _JavaScriptAnalysisWorker_failure, _JavaScriptAnalysisWorker_cleanupError, _JavaScriptAnalysisWorker_stop, _JavaScriptAnalysisWorker_resetState;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JavaScriptAnalysisWorker = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_string_decoder_1 = require("node:string_decoder");
var node_url_1 = require("node:url");
var node_v8_1 = require("node:v8");
var zod_1 = require("zod");
var javascriptApplicationProjectionResources_js_1 = require("../../domain/javascript/javascriptApplicationProjectionResources.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var result_js_1 = require("../../domain/result.js");
var runtimeVersion_js_1 = require("../../domain/runtimeVersion.js");
var PrivateRuntimeRoot_js_1 = require("../../process/PrivateRuntimeRoot.js");
var PrivateRuntimeRootUnavailableError_js_1 = require("../../process/PrivateRuntimeRootUnavailableError.js");
var JavaScriptWorkerMemoryLimit_js_1 = require("../../process/JavaScriptWorkerMemoryLimit.js");
var ProviderProcess_js_1 = require("../../process/ProviderProcess.js");
var ProcessOwnership_js_1 = require("../../process/ProcessOwnership.js");
var ProcessOwnershipObservation_js_1 = require("../../process/ProcessOwnershipObservation.js");
var ProviderDeadline_js_1 = require("../../process/ProviderDeadline.js");
var JavaScriptAnalysisTransfer_js_1 = require("./JavaScriptAnalysisTransfer.js");
var JavaScriptAnalysisWorkerSchemas_js_1 = require("./JavaScriptAnalysisWorkerSchemas.js");
var JavaScriptAnalysisWorkerProtocol_js_1 = require("./JavaScriptAnalysisWorkerProtocol.js");
var OPERATION = "analyze_javascript_application";
var PROVIDER = "javascript-static-analysis";
var MIB = 1024 * 1024;
var STATIC_CHECKPOINT_RETENTION_EXPANSION = 6;
var pendingCleanup = new Set();
/** The worker runs on this executable; Bun accepts but ignores V8 heap flags. */
var WORKER_HEAP_FLAGS_ENFORCED = (0, runtimeVersion_js_1.javaScriptRuntime)(process.versions).id === "node";
/** One sequential owned worker, retained between source files and closed after analysis. */
var JavaScriptAnalysisWorker = /** @class */ (function () {
    function JavaScriptAnalysisWorker(limits, launcher, sourceCount) {
        if (limits === void 0) { limits = JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS; }
        if (launcher === void 0) { launcher = ProviderProcess_js_1.spawnOwnedProviderProcess; }
        var _this = this;
        _JavaScriptAnalysisWorker_instances.add(this);
        this.limits = limits;
        this.launcher = launcher;
        _JavaScriptAnalysisWorker_runId.set(this, "rea-javascript-analysis-".concat((0, node_crypto_1.randomUUID)()));
        _JavaScriptAnalysisWorker_root.set(this, void 0);
        _JavaScriptAnalysisWorker_supervisor.set(this, void 0);
        _JavaScriptAnalysisWorker_ready.set(this, false);
        _JavaScriptAnalysisWorker_heapLimitBytes.set(this, 0);
        _JavaScriptAnalysisWorker_frames.set(this, []);
        _JavaScriptAnalysisWorker_pending.set(this, "");
        _JavaScriptAnalysisWorker_decoder.set(this, new node_string_decoder_1.StringDecoder("utf8"));
        _JavaScriptAnalysisWorker_protocolFailure.set(this, void 0);
        _JavaScriptAnalysisWorker_phase.set(this, "startup");
        _JavaScriptAnalysisWorker_lastFailure.set(this, void 0);
        _JavaScriptAnalysisWorker_estimatedRetainedBytes.set(this, 0);
        _JavaScriptAnalysisWorker_applicationProjectionFailure.set(this, void 0);
        _JavaScriptAnalysisWorker_parentCapacityExhausted.set(this, false);
        _JavaScriptAnalysisWorker_sourcesRemaining.set(this, void 0);
        _JavaScriptAnalysisWorker_resultBudgetBytes.set(this, void 0);
        /** Null when the runtime enforces the V8 heap flags instead. */
        _JavaScriptAnalysisWorker_processMemoryLimitBytes.set(this, void 0);
        _JavaScriptAnalysisWorker_onStdinError.set(this, function () { });
        _JavaScriptAnalysisWorker_onStdout.set(this, function (chunk) {
            try {
                __classPrivateFieldSet(_this, _JavaScriptAnalysisWorker_pending, __classPrivateFieldGet(_this, _JavaScriptAnalysisWorker_pending, "f") + (typeof chunk === "string" ? chunk : __classPrivateFieldGet(_this, _JavaScriptAnalysisWorker_decoder, "f").write(chunk)), "f");
                var newline = void 0;
                while ((newline = __classPrivateFieldGet(_this, _JavaScriptAnalysisWorker_pending, "f").indexOf("\n")) >= 0) {
                    var line = __classPrivateFieldGet(_this, _JavaScriptAnalysisWorker_pending, "f").slice(0, newline);
                    __classPrivateFieldSet(_this, _JavaScriptAnalysisWorker_pending, __classPrivateFieldGet(_this, _JavaScriptAnalysisWorker_pending, "f").slice(newline + 1), "f");
                    if (Buffer.byteLength(line) > JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.protocolBytes ||
                        __classPrivateFieldGet(_this, _JavaScriptAnalysisWorker_frames, "f").length >= 16)
                        throw new RangeError("JavaScript worker exceeded its control-frame budget");
                    var raw = JSON.parse(line);
                    __classPrivateFieldGet(_this, _JavaScriptAnalysisWorker_frames, "f").push(JavaScriptAnalysisWorkerProtocol_js_1.javaScriptWorkerMessageSchema.parse(raw));
                }
                if (Buffer.byteLength(__classPrivateFieldGet(_this, _JavaScriptAnalysisWorker_pending, "f")) > JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.protocolBytes)
                    throw new RangeError("JavaScript worker control frame is unterminated or oversized");
            }
            catch (cause) {
                __classPrivateFieldSet(_this, _JavaScriptAnalysisWorker_protocolFailure, message(cause), "f");
            }
        });
        if (!Number.isSafeInteger(limits.heapMb) ||
            limits.heapMb < 128 ||
            limits.heapMb > 16384 ||
            !Number.isSafeInteger(limits.timeoutMs) ||
            limits.timeoutMs <= 0 ||
            limits.timeoutMs > 2147483647)
            throw new RangeError("JavaScript worker requires valid heap and execution limits");
        if (sourceCount !== undefined &&
            (!Number.isSafeInteger(sourceCount) || sourceCount < 0))
            throw new RangeError("JavaScript worker source count must be a nonnegative safe integer");
        __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_sourcesRemaining, sourceCount, "f");
        __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_processMemoryLimitBytes, (0, JavaScriptWorkerMemoryLimit_js_1.javaScriptWorkerMemoryLimitBytes)(limits.heapMb), "f");
        // Reserve host-side control, schema/Evidence work and a maximum record's
        // transient copies. Admission also accounts for retained earlier files.
        __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_resultBudgetBytes, Math.max(0, Math.floor(((0, node_v8_1.getHeapStatistics)().heap_size_limit -
            process.memoryUsage().heapUsed -
            24 * JavaScriptAnalysisTransfer_js_1.JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES) /
            2)), "f");
    }
    /** Analyze inert source; hard worker failure does not terminate this process. */
    JavaScriptAnalysisWorker.prototype.analyze = function (file, nodeBudget, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var javascript, module, projection, id, deadline, result, _i, pendingCleanup_1, owner, root, supervisor, _text, metadata, offeredResultBudget, request, frame_1, stdin_1, _loop_1, this_1, state_1, cause_1, error, cleanup, checkpointCause_1, _a, _b, suffix, cause_2;
            var _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        javascript = null;
                        module = null;
                        projection = null;
                        id = (0, node_crypto_1.randomUUID)();
                        __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_applicationProjectionFailure, undefined, "f");
                        __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_parentCapacityExhausted, false, "f");
                        if (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_sourcesRemaining, "f") !== undefined)
                            __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_sourcesRemaining, Math.max(0, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_sourcesRemaining, "f") - 1), "f");
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 14, 20, 21]);
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
                        if (!file.text.included || file.kind !== "javascript")
                            throw new TypeError("JavaScript analysis worker requires included JavaScript text");
                        // Host ownership preparation is outside the parser execution deadline.
                        return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.prepareProcessOwnershipInspection)(signal)];
                    case 2:
                        // Host ownership preparation is outside the parser execution deadline.
                        _d.sent();
                        _i = 0, pendingCleanup_1 = pendingCleanup;
                        _d.label = 3;
                    case 3:
                        if (!(_i < pendingCleanup_1.length)) return [3 /*break*/, 6];
                        owner = pendingCleanup_1[_i];
                        return [4 /*yield*/, owner.close()];
                    case 4:
                        _d.sent();
                        _d.label = 5;
                    case 5:
                        _i++;
                        return [3 /*break*/, 3];
                    case 6:
                        deadline = new ProviderDeadline_js_1.ProviderStartupDeadline(this.limits.timeoutMs, signal);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_start).call(this, deadline)];
                    case 7:
                        _d.sent();
                        root = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f");
                        supervisor = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_supervisor, "f");
                        if (root === undefined || supervisor === undefined)
                            throw new TypeError("JavaScript worker resources were not acquired");
                        if (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_frames, "f").length !== 0 || __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_pending, "f") !== "")
                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "JavaScript worker has unsolicited or incomplete control frames");
                        supervisor.resetOutput();
                        __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_phase, "source-transfer", "f");
                        return [4 /*yield*/, (0, promises_1.writeFile)((0, node_path_1.join)(root.path, "".concat(id, ".source")), file.text.value, {
                                flag: "wx",
                                mode: 384,
                                signal: deadline.signal,
                            })];
                    case 8:
                        _d.sent();
                        _text = file.text, metadata = __rest(file, ["text"]);
                        offeredResultBudget = 0;
                        request = JavaScriptAnalysisWorkerProtocol_js_1.javaScriptWorkerRequestSchema.parse({
                            id: id,
                            node_budget: nodeBudget,
                            text_sha256: (0, node_crypto_1.createHash)("sha256").update(file.text.value).digest("hex"),
                            file: metadata,
                        });
                        frame_1 = "".concat(JSON.stringify(request), "\n");
                        if (Buffer.byteLength(frame_1) > JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.protocolBytes)
                            throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "transport", "Source identity for ".concat(file.path, " exceeds the worker request byte budget"), { worker_request_bytes: JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.protocolBytes });
                        stdin_1 = supervisor.launch.process.stdin;
                        if (stdin_1 === undefined || stdin_1 === null)
                            throw new TypeError("JavaScript worker has no writable request stream");
                        return [4 /*yield*/, new Promise(function (resolve, reject) {
                                return stdin_1.write(frame_1, function (error) {
                                    return error === null || error === undefined ? resolve() : reject(error);
                                });
                            })];
                    case 9:
                        _d.sent();
                        _loop_1 = function () {
                            var response, admission_1, descriptor, moduleEstimate, graphEstimate, remaining, retainGraph, decoded;
                            return __generator(this, function (_e) {
                                switch (_e.label) {
                                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_next).call(this_1, deadline, file.path)];
                                    case 1:
                                        response = _e.sent();
                                        if (response.kind === "ready" || response.id !== id)
                                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "JavaScript worker response names a different source job");
                                        if (response.kind === "phase") {
                                            __classPrivateFieldSet(this_1, _JavaScriptAnalysisWorker_phase, response.phase, "f");
                                            return [2 /*return*/, "continue"];
                                        }
                                        if (!(response.kind === "static")) return [3 /*break*/, 4];
                                        if (javascript !== null)
                                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "JavaScript worker emitted a duplicate static checkpoint");
                                        return [4 /*yield*/, __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_readCheckpoint).call(this_1, id, file.path, response)];
                                    case 2:
                                        javascript = _e.sent();
                                        if (__classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_parentCapacityExhausted, "f"))
                                            throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "The parent's result capacity was exhausted after retaining static facts for ".concat(file.path, "; remaining sources were not analyzed"), __assign(__assign({}, __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_limits).call(this_1)), { parent_result_budget_bytes: __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_resultBudgetBytes, "f"), parent_result_budget_exhausted: true }));
                                        offeredResultBudget =
                                            __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_applicationProjectionFailure, "f") !== undefined &&
                                                __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_sourcesRemaining, "f") !== undefined &&
                                                __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_sourcesRemaining, "f") > 0
                                                ? 0
                                                : __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_remainingResultBudget).call(this_1);
                                        admission_1 = JavaScriptAnalysisWorkerProtocol_js_1.javaScriptWorkerAdmissionSchema.parse({
                                            id: id,
                                            semantic_result_budget_bytes: offeredResultBudget,
                                        });
                                        return [4 /*yield*/, new Promise(function (resolve, reject) {
                                                return stdin_1.write("".concat(JSON.stringify(admission_1), "\n"), function (error) {
                                                    return error === null || error === undefined ? resolve() : reject(error);
                                                });
                                            })];
                                    case 3:
                                        _e.sent();
                                        return [2 /*return*/, "continue"];
                                    case 4:
                                        if (response.kind === "failure") {
                                            if (response.reason === "resource") {
                                                result = (0, result_js_1.err)({
                                                    javascript: javascript,
                                                    module: module,
                                                    projection: projection,
                                                    error: new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, (_c = response.resource) !== null && _c !== void 0 ? _c : "memory", response.message, __assign(__assign({}, __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_limits).call(this_1)), response.limits)),
                                                });
                                                return [2 /*return*/, "break"];
                                            }
                                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "".concat(file.path, " during ").concat(__classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_phase, "f"), ": ").concat(response.message));
                                        }
                                        if (javascript === null)
                                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "JavaScript worker completed before a static checkpoint");
                                        if (response.descriptor === null) {
                                            result = (0, result_js_1.ok)({ javascript: javascript, module: null, projection: null });
                                            return [2 /*return*/, "break"];
                                        }
                                        descriptor = response.descriptor;
                                        moduleEstimate = (0, JavaScriptAnalysisTransfer_js_1.javaScriptTransferRetentionBytes)(descriptor.module_bytes, descriptor.module_records);
                                        graphEstimate = (0, JavaScriptAnalysisTransfer_js_1.javaScriptTransferRetentionBytes)(descriptor.graph_bytes, descriptor.graph_records);
                                        remaining = Math.min(offeredResultBudget, __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_remainingResultBudget).call(this_1));
                                        if (moduleEstimate > remaining) {
                                            result = (0, result_js_1.err)({
                                                javascript: javascript,
                                                module: null,
                                                projection: null,
                                                error: new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "Completed module facts for ".concat(file.path, " exceed the parent's remaining result budget; static facts were retained"), __assign(__assign({}, __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_limits).call(this_1)), { parent_result_budget_bytes: __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_resultBudgetBytes, "f"), parent_available_result_budget_bytes: remaining, module_transfer_bytes: descriptor.module_bytes, module_retention_estimate_bytes: moduleEstimate }), {
                                                    remediationAction: "Use the retained static facts or analyze fewer source files. This limit belongs to the parent result budget; increasing the worker heap alone does not increase it.",
                                                }),
                                            });
                                            return [2 /*return*/, "break"];
                                        }
                                        retainGraph = moduleEstimate + graphEstimate <= remaining;
                                        __classPrivateFieldSet(this_1, _JavaScriptAnalysisWorker_phase, "result-admission", "f");
                                        return [4 /*yield*/, (0, JavaScriptAnalysisTransfer_js_1.readJavaScriptAnalysisTransfer)((0, node_path_1.join)(root.path, "".concat(id, ".records")), descriptor, file, deadline.signal, retainGraph)];
                                    case 5:
                                        decoded = _e.sent();
                                        module = decoded.module;
                                        projection = decoded.projection;
                                        __classPrivateFieldSet(this_1, _JavaScriptAnalysisWorker_estimatedRetainedBytes, __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_estimatedRetainedBytes, "f") + (moduleEstimate + (retainGraph ? graphEstimate : 0)), "f");
                                        result = retainGraph
                                            ? (0, result_js_1.ok)({ javascript: javascript, module: module, projection: decoded.projection })
                                            : (0, result_js_1.err)({
                                                javascript: javascript,
                                                module: module,
                                                projection: projection,
                                                error: new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "Semantic graph for ".concat(file.path, " exceeds the parent's remaining result budget; static and module facts were retained"), __assign(__assign({}, __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_limits).call(this_1)), { parent_result_budget_bytes: __classPrivateFieldGet(this_1, _JavaScriptAnalysisWorker_resultBudgetBytes, "f"), parent_available_result_budget_bytes: remaining, module_retention_estimate_bytes: moduleEstimate, graph_retention_estimate_bytes: graphEstimate, graph_transfer_bytes: descriptor.graph_bytes, graph_records: descriptor.graph_records }), {
                                                    remediationAction: "Use the retained static and module facts or analyze fewer source files. This limit belongs to the parent result budget; increasing the worker heap alone does not increase it.",
                                                }),
                                            });
                                        return [2 /*return*/, "break"];
                                }
                            });
                        };
                        this_1 = this;
                        _d.label = 10;
                    case 10: return [5 /*yield**/, _loop_1()];
                    case 11:
                        state_1 = _d.sent();
                        if (state_1 === "break")
                            return [3 /*break*/, 13];
                        _d.label = 12;
                    case 12: return [3 /*break*/, 10];
                    case 13:
                        // An allocation failure may surface as a protocol failure or be caught
                        // inside the worker; any reached limit makes this file's result partial.
                        if (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_memoryLimitReached).call(this))
                            throw __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_memoryFailure).call(this, file.path);
                        return [3 /*break*/, 21];
                    case 14:
                        cause_1 = _d.sent();
                        error = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_failure).call(this, cause_1, file.path, deadline, signal);
                        __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_lastFailure, error, "f");
                        return [4 /*yield*/, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_stop).call(this, error)];
                    case 15:
                        cleanup = _d.sent();
                        if (!(cleanup === undefined &&
                            javascript === null &&
                            __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f") !== undefined)) return [3 /*break*/, 19];
                        _d.label = 16;
                    case 16:
                        _d.trys.push([16, 18, , 19]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_readCheckpoint).call(this, id, file.path)];
                    case 17:
                        javascript = _d.sent();
                        return [3 /*break*/, 19];
                    case 18:
                        checkpointCause_1 = _d.sent();
                        void checkpointCause_1;
                        return [3 /*break*/, 19];
                    case 19:
                        result = (0, result_js_1.err)({ error: cleanup !== null && cleanup !== void 0 ? cleanup : error, javascript: javascript, module: module, projection: projection });
                        return [3 /*break*/, 21];
                    case 20:
                        deadline === null || deadline === void 0 ? void 0 : deadline.dispose();
                        return [7 /*endfinally*/];
                    case 21:
                        if (result.ok)
                            __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_lastFailure, undefined, "f");
                        else if (!(result.error.error instanceof providerCleanupError_js_1.ProviderCleanupError))
                            __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_lastFailure, result.error.error, "f");
                        if (!(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f") !== undefined && !pendingCleanup.has(this))) return [3 /*break*/, 28];
                        _d.label = 22;
                    case 22:
                        _d.trys.push([22, 27, , 28]);
                        _a = 0, _b = ["source", "static.json", "records"];
                        _d.label = 23;
                    case 23:
                        if (!(_a < _b.length)) return [3 /*break*/, 26];
                        suffix = _b[_a];
                        return [4 /*yield*/, (0, promises_1.rm)((0, node_path_1.join)(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f").path, "".concat(id, ".").concat(suffix)), { force: true })];
                    case 24:
                        _d.sent();
                        _d.label = 25;
                    case 25:
                        _a++;
                        return [3 /*break*/, 23];
                    case 26: return [3 /*break*/, 28];
                    case 27:
                        cause_2 = _d.sent();
                        pendingCleanup.add(this);
                        return [2 /*return*/, (0, result_js_1.err)({
                                javascript: javascript,
                                module: module,
                                projection: projection,
                                error: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_cleanupError).call(this, message(cause_2)),
                            })];
                    case 28:
                        if (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_applicationProjectionFailure, "f") !== undefined)
                            return [2 /*return*/, result.ok
                                    ? (0, result_js_1.ok)(__assign(__assign({}, result.value), { applicationProjectionFailure: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_applicationProjectionFailure, "f") }))
                                    : (0, result_js_1.err)(__assign(__assign({}, result.error), { applicationProjectionFailure: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_applicationProjectionFailure, "f") }))];
                        return [2 /*return*/, result];
                }
            });
        });
    };
    /** Verify process cleanup, then release the private runtime; failed close is retryable. */
    JavaScriptAnalysisWorker.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var failure, cause_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_stop).call(this)];
                    case 1:
                        failure = _a.sent();
                        if (failure !== undefined)
                            throw failure;
                        if (!(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f") !== undefined)) return [3 /*break*/, 5];
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f").close()];
                    case 3:
                        _a.sent();
                        __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_root, undefined, "f");
                        return [3 /*break*/, 5];
                    case 4:
                        cause_3 = _a.sent();
                        pendingCleanup.add(this);
                        throw __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_cleanupError).call(this, message(cause_3));
                    case 5:
                        pendingCleanup.delete(this);
                        return [2 /*return*/];
                }
            });
        });
    };
    return JavaScriptAnalysisWorker;
}());
exports.JavaScriptAnalysisWorker = JavaScriptAnalysisWorker;
_JavaScriptAnalysisWorker_runId = new WeakMap(), _JavaScriptAnalysisWorker_root = new WeakMap(), _JavaScriptAnalysisWorker_supervisor = new WeakMap(), _JavaScriptAnalysisWorker_ready = new WeakMap(), _JavaScriptAnalysisWorker_heapLimitBytes = new WeakMap(), _JavaScriptAnalysisWorker_frames = new WeakMap(), _JavaScriptAnalysisWorker_pending = new WeakMap(), _JavaScriptAnalysisWorker_decoder = new WeakMap(), _JavaScriptAnalysisWorker_protocolFailure = new WeakMap(), _JavaScriptAnalysisWorker_phase = new WeakMap(), _JavaScriptAnalysisWorker_lastFailure = new WeakMap(), _JavaScriptAnalysisWorker_estimatedRetainedBytes = new WeakMap(), _JavaScriptAnalysisWorker_applicationProjectionFailure = new WeakMap(), _JavaScriptAnalysisWorker_parentCapacityExhausted = new WeakMap(), _JavaScriptAnalysisWorker_sourcesRemaining = new WeakMap(), _JavaScriptAnalysisWorker_resultBudgetBytes = new WeakMap(), _JavaScriptAnalysisWorker_processMemoryLimitBytes = new WeakMap(), _JavaScriptAnalysisWorker_onStdinError = new WeakMap(), _JavaScriptAnalysisWorker_onStdout = new WeakMap(), _JavaScriptAnalysisWorker_instances = new WeakSet(), _JavaScriptAnalysisWorker_start = function _JavaScriptAnalysisWorker_start(deadline) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, _b, environment, spawned, ready;
        var _c, _d, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_supervisor, "f") !== undefined && __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_ready, "f"))
                        return [2 /*return*/];
                    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_phase, "startup", "f");
                    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_heapLimitBytes, 0, "f");
                    _a = [this, _JavaScriptAnalysisWorker_root];
                    if (!((_c = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f")) !== null && _c !== void 0)) return [3 /*break*/, 1];
                    _b = _c;
                    return [3 /*break*/, 3];
                case 1: return [4 /*yield*/, PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({
                        prefix: "rea-javascript-analysis-",
                    })];
                case 2:
                    _b = _g.sent();
                    _g.label = 3;
                case 3:
                    __classPrivateFieldSet.apply(void 0, _a.concat([_b, "f"]));
                    environment = __assign(__assign({}, process.env), { UV_THREADPOOL_SIZE: "1" });
                    delete environment.NODE_OPTIONS;
                    return [4 /*yield*/, this.launcher(__assign(__assign({ command: process.execPath, arguments: [
                                "--max-old-space-size=".concat(String(this.limits.heapMb)),
                                "--max-semi-space-size=8",
                                "--v8-pool-size=1",
                                "--expose-gc",
                                "--stack_size=2048",
                                (0, node_url_1.fileURLToPath)(import.meta.resolve("#javascript-analysis-worker")),
                            ], runId: "".concat(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_runId, "f"), "-").concat((0, node_crypto_1.randomUUID)()), cwd: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f").path, hostEnvironment: environment, stdin: "pipe" }, (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_processMemoryLimitBytes, "f") === null
                            ? {}
                            : { memoryLimitBytes: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_processMemoryLimitBytes, "f") })), { signal: deadline.signal }))];
                case 4:
                    spawned = _g.sent();
                    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_supervisor, new ProviderProcess_js_1.ProviderProcessSupervisor(__assign(__assign({}, spawned), { ownsProcessLifetime: true, cleanup: (_d = spawned.cleanup) !== null && _d !== void 0 ? _d : (function () { return (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(spawned.ownership); }) }), { captureStdout: false, maxDiagnosticBytes: 256 * 1024 }), "f");
                    (_e = spawned.process.stdout) === null || _e === void 0 ? void 0 : _e.on("data", __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_onStdout, "f"));
                    return [4 /*yield*/, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_next).call(this, deadline, "worker startup")];
                case 5:
                    ready = _g.sent();
                    if (ready.kind !== "ready")
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "JavaScript worker emitted facts before its startup handshake");
                    if ((ready.heap_limit_bytes === null) === WORKER_HEAP_FLAGS_ENFORCED)
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "JavaScript worker heap limit does not match the runtime that launched it");
                    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_heapLimitBytes, (_f = ready.heap_limit_bytes) !== null && _f !== void 0 ? _f : 0, "f");
                    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_ready, true, "f");
                    return [2 /*return*/];
            }
        });
    });
}, _JavaScriptAnalysisWorker_next = function _JavaScriptAnalysisWorker_next(deadline, path) {
    return __awaiter(this, void 0, void 0, function () {
        var frame, snapshot, drained;
        var _a, _b, _c, _d, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    if (deadline.interruption === "cancelled")
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
                    if (deadline.interruption === "timeout")
                        throw new analysisErrorCore_js_1.AnalysisTimeoutError(OPERATION, this.limits.timeoutMs);
                    if (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_protocolFailure, "f") !== undefined)
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_protocolFailure, "f"));
                    frame = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_frames, "f").shift();
                    if (frame !== undefined)
                        return [2 /*return*/, frame];
                    snapshot = (_a = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_supervisor, "f")) === null || _a === void 0 ? void 0 : _a.snapshot();
                    if (!(snapshot !== undefined &&
                        (snapshot.exitCode !== undefined || snapshot.signal !== undefined))) return [3 /*break*/, 2];
                    return [4 /*yield*/, ((_b = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_supervisor, "f")) === null || _b === void 0 ? void 0 : _b.waitForOutputClose(10))];
                case 1:
                    // Exit is not complete output: let any final control frame drain first.
                    if (!(_g.sent()))
                        return [3 /*break*/, 4];
                    if (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_frames, "f").length !== 0)
                        return [3 /*break*/, 4];
                    drained = (_d = (_c = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_supervisor, "f")) === null || _c === void 0 ? void 0 : _c.snapshot()) !== null && _d !== void 0 ? _d : snapshot;
                    throw __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_memoryLimitReached).call(this)
                        ? __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_memoryFailure).call(this, path)
                        : /heap out of memory|heap limit|allocation failed/iu.test(drained.stderr.text)
                            ? new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "Owned JavaScript worker exhausted its heap while analyzing ".concat(path, " during ").concat(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_phase, "f")), __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_limits).call(this), { capturedOutput: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_captured).call(this) })
                            : new providerAdapterError_js_1.ProviderAdapterError(PROVIDER, OPERATION, {
                                capturedOutput: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_captured).call(this),
                                diagnostics: {
                                    source_path: path,
                                    phase: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_phase, "f"),
                                    exit_code: (_e = drained.exitCode) !== null && _e !== void 0 ? _e : null,
                                    signal: (_f = drained.signal) !== null && _f !== void 0 ? _f : null,
                                },
                            });
                case 2: return [4 /*yield*/, (0, ProviderDeadline_js_1.waitForAbortableDelay)(10, deadline.signal)];
                case 3:
                    _g.sent();
                    _g.label = 4;
                case 4: return [3 /*break*/, 0];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _JavaScriptAnalysisWorker_readCheckpoint = function _JavaScriptAnalysisWorker_readCheckpoint(id, sourcePath, expected) {
    return __awaiter(this, void 0, void 0, function () {
        var path, bytes, text, value, facts, remaining, retainedBytes, expandedBytes, availableResultBudget;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f") === undefined)
                        throw new TypeError("JavaScript checkpoint has no owned runtime");
                    path = (0, node_path_1.join)(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f").path, "".concat(id, ".static.json"));
                    return [4 /*yield*/, (0, promises_1.stat)(path)];
                case 1:
                    bytes = (_a.sent()).size;
                    if (bytes > JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.checkpointBytes ||
                        (expected !== undefined && expected.bytes !== bytes))
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "JavaScript static checkpoint byte count exceeds or differs from its declared budget");
                    if (bytes * 16 + 4 * MIB >
                        (0, node_v8_1.getHeapStatistics)().heap_size_limit -
                            process.memoryUsage().heapUsed -
                            64 * MIB)
                        throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "The parent's remaining heap cannot safely decode the completed JavaScript static checkpoint", __assign(__assign({}, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_limits).call(this)), { checkpoint_bytes: bytes }));
                    return [4 /*yield*/, (0, promises_1.readFile)(path, "utf8")];
                case 2:
                    text = _a.sent();
                    if (expected !== undefined &&
                        (0, node_crypto_1.createHash)("sha256").update(text).digest("hex") !== expected.sha256)
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "JavaScript static checkpoint digest does not match");
                    value = JSON.parse(text);
                    facts = JavaScriptAnalysisWorkerSchemas_js_1.javaScriptWorkerStaticAnalysisSchema.parse(value);
                    remaining = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_remainingTotalResultBudget).call(this);
                    retainedBytes = bytes * STATIC_CHECKPOINT_RETENTION_EXPANSION;
                    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_parentCapacityExhausted, retainedBytes > remaining, "f");
                    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_estimatedRetainedBytes, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_estimatedRetainedBytes, "f") + retainedBytes, "f");
                    expandedBytes = (0, javascriptApplicationProjectionResources_js_1.estimateJavaScriptStaticApplicationProjection)(facts, bytes, sourcePath);
                    availableResultBudget = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_remainingResultBudget).call(this);
                    if (expandedBytes <= availableResultBudget)
                        __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_estimatedRetainedBytes, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_estimatedRetainedBytes, "f") + expandedBytes, "f");
                    else
                        __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_applicationProjectionFailure, new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "Expanded application relationships for ".concat(sourcePath, " exceed the parent's result budget; complete static facts were retained on the file node"), {
                            parent_result_budget_bytes: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_resultBudgetBytes, "f"),
                            parent_available_result_budget_bytes: availableResultBudget,
                            application_projection_required_bytes: expandedBytes,
                        }, {
                            remediationAction: "Read the complete static facts on the file node or analyze fewer source files. Expanded application relationships exceed the parent result budget; increasing the worker heap alone does not increase it.",
                        }), "f");
                    return [2 /*return*/, facts];
            }
        });
    });
}, _JavaScriptAnalysisWorker_limits = function _JavaScriptAnalysisWorker_limits() {
    return __assign(__assign(__assign({}, (WORKER_HEAP_FLAGS_ENFORCED
        ? __assign({ worker_old_space_mb: this.limits.heapMb }, (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_heapLimitBytes, "f") === 0
            ? {}
            : { worker_heap_limit_bytes: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_heapLimitBytes, "f") })) : // Bun enforces no worker heap limit; report it as unavailable.
        { worker_heap_limit_bytes: null })), (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_processMemoryLimitBytes, "f") === null
        ? {}
        : {
            worker_process_memory_limit_bytes: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_processMemoryLimitBytes, "f"),
        })), { worker_timeout_ms: this.limits.timeoutMs });
}, _JavaScriptAnalysisWorker_memoryLimitReached = function _JavaScriptAnalysisWorker_memoryLimitReached() {
    var _a;
    return ((_a = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_supervisor, "f")) === null || _a === void 0 ? void 0 : _a.launch.process.memoryLimitReached) === true;
}, _JavaScriptAnalysisWorker_memoryFailure = function _JavaScriptAnalysisWorker_memoryFailure(path) {
    return new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "Owned JavaScript worker reached its ".concat(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_processMemoryLimitBytes, "f") === null ? "" : "".concat(String(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_processMemoryLimitBytes, "f")), "-byte "), "process memory limit while analyzing ").concat(path, " during ").concat(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_phase, "f")), __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_limits).call(this), { capturedOutput: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_captured).call(this) });
}, _JavaScriptAnalysisWorker_remainingResultBudget = function _JavaScriptAnalysisWorker_remainingResultBudget() {
    // One sequential worker produces one next checkpoint at a time. Reserve
    // its maximum protocol size at the same retained expansion used on receipt;
    // earlier checkpoints are already charged to estimatedRetainedBytes.
    // Reserving every unexamined source's maximum would reject useful results
    // merely because many small files remain. Actual retained growth and live
    // heap capacity are checked again for every checkpoint and transfer.
    var checkpointReserve = JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.checkpointBytes * STATIC_CHECKPOINT_RETENTION_EXPANSION;
    var staticReserve = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_sourcesRemaining, "f") !== undefined && __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_sourcesRemaining, "f") > 0
        ? checkpointReserve
        : 0;
    return Math.max(0, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_remainingTotalResultBudget).call(this) - staticReserve);
}, _JavaScriptAnalysisWorker_remainingTotalResultBudget = function _JavaScriptAnalysisWorker_remainingTotalResultBudget() {
    return Math.max(0, Math.min(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_resultBudgetBytes, "f") - __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_estimatedRetainedBytes, "f"), (0, node_v8_1.getHeapStatistics)().heap_size_limit -
        process.memoryUsage().heapUsed -
        24 * JavaScriptAnalysisTransfer_js_1.JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES));
}, _JavaScriptAnalysisWorker_captured = function _JavaScriptAnalysisWorker_captured() {
    var _a, _b, _c, _d, _e, _f;
    var snapshot = (_a = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_supervisor, "f")) === null || _a === void 0 ? void 0 : _a.snapshot();
    return {
        stdout: "",
        stderr: (_b = snapshot === null || snapshot === void 0 ? void 0 : snapshot.stderr.text) !== null && _b !== void 0 ? _b : "",
        truncated: (_c = snapshot === null || snapshot === void 0 ? void 0 : snapshot.diagnosticTruncated) !== null && _c !== void 0 ? _c : false,
        stderr_bytes: (_d = snapshot === null || snapshot === void 0 ? void 0 : snapshot.stderr.observedBytes) !== null && _d !== void 0 ? _d : 0,
        exit_code: (_e = snapshot === null || snapshot === void 0 ? void 0 : snapshot.exitCode) !== null && _e !== void 0 ? _e : null,
        signal: (_f = snapshot === null || snapshot === void 0 ? void 0 : snapshot.signal) !== null && _f !== void 0 ? _f : null,
    };
}, _JavaScriptAnalysisWorker_failure = function _JavaScriptAnalysisWorker_failure(cause, path, deadline, signal) {
    // Ownership preparation is abortable before the worker deadline exists.
    if ((deadline === null || deadline === void 0 ? void 0 : deadline.interruption) === "cancelled" ||
        (deadline === undefined &&
            (signal === null || signal === void 0 ? void 0 : signal.aborted) === true &&
            !(cause instanceof providerCleanupError_js_1.ProviderCleanupError)))
        return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
            capturedOutput: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_captured).call(this),
        });
    if ((deadline === null || deadline === void 0 ? void 0 : deadline.interruption) === "timeout")
        return new analysisErrorCore_js_1.AnalysisTimeoutError(OPERATION, this.limits.timeoutMs, {
            capturedOutput: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_captured).call(this),
        });
    // A reached process limit explains the worker's exit, broken pipe or
    // truncated frame better than the symptom it produced.
    if (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_memoryLimitReached).call(this) &&
        !(cause instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError))
        return __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_memoryFailure).call(this, path);
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof zod_1.z.ZodError ||
        cause instanceof TypeError ||
        cause instanceof SyntaxError)
        return new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "".concat(path, " during ").concat(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_phase, "f"), ": ").concat(message(cause)), { cause: cause, capturedOutput: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_captured).call(this) });
    return cause instanceof PrivateRuntimeRootUnavailableError_js_1.PrivateRuntimeRootUnavailableError
        ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(PROVIDER, OPERATION, cause.message, { cause: cause, retryable: cause.retryable })
        : new providerAdapterError_js_1.ProviderAdapterError(PROVIDER, OPERATION, {
            cause: cause,
            capturedOutput: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_captured).call(this),
            diagnostics: {
                source_path: path,
                phase: __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_phase, "f"),
                message: message(cause),
            },
        });
}, _JavaScriptAnalysisWorker_cleanupError = function _JavaScriptAnalysisWorker_cleanupError(reason, original) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    if (original === void 0) { original = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_lastFailure, "f"); }
    return new providerCleanupError_js_1.ProviderCleanupError(PROVIDER, __spreadArray([__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_runId, "f")], (__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f") === undefined ? [] : [__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_root, "f").path]), true), __assign({ reason: reason, worker_pid: (_b = (_a = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_supervisor, "f")) === null || _a === void 0 ? void 0 : _a.launch.process.pid) !== null && _b !== void 0 ? _b : null }, (original === undefined
        ? {}
        : {
            execution_failure: {
                tag: original._tag,
                message: original.message,
                captured_output: {
                    stdout: (_d = (_c = original.capturedOutput) === null || _c === void 0 ? void 0 : _c.stdout) !== null && _d !== void 0 ? _d : "",
                    stderr: (_f = (_e = original.capturedOutput) === null || _e === void 0 ? void 0 : _e.stderr) !== null && _f !== void 0 ? _f : "",
                    truncated: (_h = (_g = original.capturedOutput) === null || _g === void 0 ? void 0 : _g.truncated) !== null && _h !== void 0 ? _h : false,
                },
            },
        })), {
        operation: OPERATION,
        cause: new Error(reason, original === undefined ? undefined : { cause: original }),
    });
}, _JavaScriptAnalysisWorker_stop = function _JavaScriptAnalysisWorker_stop() {
    return __awaiter(this, arguments, void 0, function (original) {
        var supervisor, stopped, stdin;
        var _a;
        if (original === void 0) { original = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_lastFailure, "f"); }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!(__classPrivateFieldGet(this, _JavaScriptAnalysisWorker_supervisor, "f") !== undefined)) return [3 /*break*/, 2];
                    supervisor = __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_supervisor, "f");
                    return [4 /*yield*/, supervisor.stop()];
                case 1:
                    stopped = _b.sent();
                    (_a = supervisor.launch.process.stdout) === null || _a === void 0 ? void 0 : _a.off("data", __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_onStdout, "f"));
                    if (stopped.status === "incomplete") {
                        try {
                            stdin = supervisor.launch.process.stdin;
                            if (stdin !== undefined &&
                                stdin !== null &&
                                !stdin.destroyed &&
                                !stdin.writableEnded) {
                                stdin.off("error", __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_onStdinError, "f"));
                                stdin.once("error", __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_onStdinError, "f"));
                                stdin.end();
                            }
                        }
                        catch (_c) {
                            // Cooperative protocol stdin may already be closed or broken.
                        }
                        __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_resetState).call(this);
                        pendingCleanup.add(this);
                        return [2 /*return*/, __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_cleanupError).call(this, stopped.reason, original)];
                    }
                    supervisor.dispose();
                    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_supervisor, undefined, "f");
                    _b.label = 2;
                case 2:
                    __classPrivateFieldGet(this, _JavaScriptAnalysisWorker_instances, "m", _JavaScriptAnalysisWorker_resetState).call(this);
                    return [2 /*return*/, undefined];
            }
        });
    });
}, _JavaScriptAnalysisWorker_resetState = function _JavaScriptAnalysisWorker_resetState() {
    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_ready, false, "f");
    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_frames, [], "f");
    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_pending, "", "f");
    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_decoder, new node_string_decoder_1.StringDecoder("utf8"), "f");
    __classPrivateFieldSet(this, _JavaScriptAnalysisWorker_protocolFailure, undefined, "f");
};
var message = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
