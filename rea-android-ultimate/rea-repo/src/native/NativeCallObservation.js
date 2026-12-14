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
exports.projectNativeCalls = exports.observeNativeCalls = exports.NATIVE_CALL_OBSERVATION_LIMITATIONS = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var nativeCallObservation_js_1 = require("../domain/native/nativeCallObservation.js");
var result_js_1 = require("../domain/result.js");
var OPERATION = "observe_native_calls";
/** What every call observation leaves unobserved or approximated. */
exports.NATIVE_CALL_OBSERVATION_LIMITATIONS = [
    "Only entries are observed; return values, floating-point and stack-passed arguments are not captured.",
    "Registers are the raw integer argument registers at entry. For Objective-C methods the first two hold the receiver and the selector.",
    "Receiver classes come from LLDB's Objective-C runtime reader without running target code; they are null for class methods and for receivers LLDB cannot classify.",
    "Calls that never reach a symbol's entry, such as inlined code or objc_direct methods called directly, are not observed.",
    "The target is launched directly under LLDB, not through LaunchServices; LLDB disables ASLR for it, so load addresses can equal file addresses.",
    "The observation window is checked about once a second, and recording pauses the process at every entry, which slows it.",
];
/** Launch the active Mach-O under LLDB, record requested call entries, then stop it. */
var observeNativeCalls = function (target_1, parameters_1, tracer_1, signal_1) {
    var args_1 = [];
    for (var _i = 4; _i < arguments.length; _i++) {
        args_1[_i - 4] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([target_1, parameters_1, tracer_1, signal_1], args_1, true), void 0, function (target, parameters, tracer, signal, readTargetDigest) {
        var parsed, digest, cause_1, traced;
        if (readTargetDigest === void 0) { readTargetDigest = fileSha256; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (target.kind !== "executable" || !(0, binaryTargetTypes_js_1.isMachOFormat)(target.format))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("native-macos", OPERATION, "Native call observation launches a Mach-O executable; the active target is not one"))];
                    parsed = nativeCallObservation_js_1.nativeCallObservationInputSchema.safeParse(parameters);
                    if (!parsed.success)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: parsed.error }))];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, readTargetDigest(target.path, signal)];
                case 2:
                    digest = _a.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_1 = _a.sent();
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true || isAbortError(cause_1))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                    return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("native-macos", OPERATION, {
                            diagnostics: {
                                reason: "Unable to verify the selected target digest",
                                detail: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                            },
                        }))];
                case 4:
                    if (digest !== target.sha256)
                        return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Native call observation target digest changed after session binding"))];
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                    return [4 /*yield*/, tracer.trace({
                            executable: target.path,
                            architecture: target.architecture,
                            expectedSha256: target.sha256,
                            input: parsed.data,
                        }, signal)];
                case 5:
                    traced = _a.sent();
                    if (!traced.ok)
                        return [2 /*return*/, traced];
                    return [2 /*return*/, (0, result_js_1.ok)((0, exports.projectNativeCalls)(target, parsed.data, traced.value))];
            }
        });
    });
};
exports.observeNativeCalls = observeNativeCalls;
var isAbortError = function (cause) {
    return cause instanceof Error && cause.name === "AbortError";
};
/** Join the request, the tracer's run and REA's own checks into the result contract. */
var projectNativeCalls = function (target, input, trace) {
    var _a;
    var run = trace.run;
    var unresolved = run.breakpoints
        .filter(function (_a) {
        var count = _a.location_count;
        return count === 0;
    })
        .map(function (_a) {
        var index = _a.index;
        return index;
    });
    var eventLimit = run.outcome === "event-limit";
    var resourceLimit = run.outcome === "resource-limit";
    var breakpointLocationLimit = run.breakpoint_locations_truncated === true;
    var partial = eventLimit ||
        resourceLimit ||
        breakpointLocationLimit ||
        run.outcome === "duration-elapsed" ||
        run.outcome === "stop-limit" ||
        unresolved.length > 0;
    return nativeCallObservation_js_1.nativeCallObservationResultSchema.parse({
        target: {
            path: target.path,
            sha256: target.sha256,
            architecture: target.architecture,
            arguments: input.arguments,
            environment: input.environment,
            working_directory: (_a = input.working_directory) !== null && _a !== void 0 ? _a : null,
            launch_identity: {
                loaded_image_sha256: run.target_identity.loaded_image_sha256,
                file_device: run.target_identity.file_device,
                file_inode: run.target_identity.file_inode,
                selected_file_sha256: run.target_identity.selected_file_sha256,
                module_path: run.target_identity.module_path,
                module_uuid: run.target_identity.module_uuid,
                stable: run.target_identity.stable,
            },
        },
        debugger: trace.debugger,
        process: {
            pid: run.pid,
            outcome: run.outcome,
            exit_status: run.exit_status,
            exit_description: run.exit_description,
            terminated: run.terminated && trace.terminated,
            elapsed_ms: run.elapsed_ms,
            stdout: trace.stdout,
            stderr: trace.stderr,
            other_stops: run.other_stops,
        },
        breakpoints: input.breakpoints.map(function (request, index) {
            var _a, _b, _c, _d, _e, _f;
            return ({
                index: index,
                request: request.kind === "function"
                    ? __assign(__assign({}, request), { module: (_a = request.module) !== null && _a !== void 0 ? _a : null }) : __assign(__assign({}, request), { class_name: (_b = request.class_name) !== null && _b !== void 0 ? _b : null }),
                location_count: (_d = (_c = run.breakpoints[index]) === null || _c === void 0 ? void 0 : _c.location_count) !== null && _d !== void 0 ? _d : 0,
                locations: (_f = (_e = run.breakpoints[index]) === null || _e === void 0 ? void 0 : _e.locations) !== null && _f !== void 0 ? _f : [],
            });
        }),
        events: run.events,
        coverage: __assign(__assign({ status: partial ? "partial" : "complete", event_limit_reached: eventLimit, resource_limit_reached: resourceLimit }, (breakpointLocationLimit
            ? { breakpoint_locations_truncated: true }
            : {})), { unresolved_breakpoints: unresolved }),
        limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], exports.NATIVE_CALL_OBSERVATION_LIMITATIONS, true), [
            "The selected pathname digest and LLDB module identity are checked around launch. No immutable executable snapshot is used; concurrent in-place mutation or replacement and restoration cannot be ruled out, so the loaded-image digest remains unknown."
        ], false), (eventLimit
            ? [
                "Observation stopped at max_events (".concat(input.max_events, "); later calls were not recorded and the process was killed."),
            ]
            : []), true), (resourceLimit
            ? [
                "Observation stopped before retaining the next complete event because the estimated 8 MiB trace-payload or 65,536-frame aggregate budget was reached; the process was killed.",
            ]
            : []), true), (run.outcome === "duration-elapsed"
            ? [
                "The process was still running after duration_ms (".concat(input.duration_ms, ") and was killed."),
            ]
            : []), true), (run.target_identity.stable
            ? []
            : [
                "LLDB did not provide enough module identity evidence to confirm pathname and module continuity around launch.",
            ]), true), (run.outcome === "stop-limit"
            ? [
                "Observation stopped after repeated signal or exception stops; the process was killed.",
            ]
            : []), true), (unresolved.length === 0
            ? []
            : [
                "Breakpoints ".concat(unresolved.join(", "), " matched no code in any image loaded while observing; their calls could not be observed."),
            ]), true), (run.breakpoints.some(function (_a) {
            var count = _a.location_count, locations = _a.locations;
            return locations.length < count;
        })
            ? [
                "Breakpoints with many matching locations list only the first 64; location_count gives the total.",
            ]
            : []), true), (breakpointLocationLimit
            ? [
                "Resolved breakpoint locations exceeded the aggregate 8 MiB metadata budget; omitted locations are counted in location_count. This metadata limit does not change the process outcome.",
            ]
            : []), true), (trace.stdout.truncated || trace.stderr.truncated
            ? ["Target output beyond 1 MiB per stream is counted but not kept."]
            : []), true), (!trace.stdout.complete || !trace.stderr.complete
            ? [
                "Target output draining did not complete; reported byte counts are observed lower bounds, not stream totals.",
            ]
            : []), true), (run.terminated && trace.terminated
            ? []
            : [
                "REA could not confirm that process ".concat(run.pid, " exited; check for it before relying on host state."),
            ]), true),
    });
};
exports.projectNativeCalls = projectNativeCalls;
var fileSha256 = function (path, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var handle, hash, buffer, bytesRead;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.open)(path, "r")];
            case 1:
                handle = _a.sent();
                _a.label = 2;
            case 2:
                _a.trys.push([2, , 7, 9]);
                hash = (0, node_crypto_1.createHash)("sha256");
                buffer = new Uint8Array(1024 * 1024);
                _a.label = 3;
            case 3:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [4 /*yield*/, handle.read(buffer, 0, buffer.length, null)];
            case 4:
                bytesRead = (_a.sent()).bytesRead;
                if (bytesRead === 0)
                    return [3 /*break*/, 6];
                hash.update(buffer.subarray(0, bytesRead));
                _a.label = 5;
            case 5: return [3 /*break*/, 3];
            case 6: return [2 /*return*/, hash.digest("hex")];
            case 7: return [4 /*yield*/, handle.close()];
            case 8:
                _a.sent();
                return [7 /*endfinally*/];
            case 9: return [2 /*return*/];
        }
    });
}); };
