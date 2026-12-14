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
exports.observeNativeUi = void 0;
var node_url_1 = require("node:url");
var zod_1 = require("zod");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var nativeUiObservation_js_1 = require("../domain/native/nativeUiObservation.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var NativeUiHelperRuntime_js_1 = require("./NativeUiHelperRuntime.js");
var NativeUiOutputBudget_js_1 = require("./NativeUiOutputBudget.js");
var helper = (0, node_url_1.fileURLToPath)(new URL("../../bridge/native/ReaNativeUI.swift", import.meta.url));
var responseSchema = zod_1.z.discriminatedUnion("ok", [
    zod_1.z.strictObject({ ok: zod_1.z.literal(true), result: nativeUiObservation_js_1.nativeUiSnapshotSchema }),
    zod_1.z.strictObject({
        ok: zod_1.z.literal(false),
        code: zod_1.z.string(),
        message: zod_1.z.string(),
    }),
]);
/** Capture a selected existing app window and run explicitly selected scenarios. */
var observeNativeUi = function (target, operation, parameters, options) { return __awaiter(void 0, void 0, void 0, function () {
    var runtime;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                runtime = (_a = options.runtime) !== null && _a !== void 0 ? _a : (0, NativeUiHelperRuntime_js_1.createNativeUiHelperRuntime)(options.environment);
                _c.label = 1;
            case 1:
                _c.trys.push([1, , 3, 6]);
                return [4 /*yield*/, observeWithHelper(target, operation, parameters, __assign(__assign({}, options), { invoke: (_b = options.invoke) !== null && _b !== void 0 ? _b : runtime.invoke }))];
            case 2: return [2 /*return*/, _c.sent()];
            case 3:
                if (!(options.runtime === undefined)) return [3 /*break*/, 5];
                return [4 /*yield*/, runtime.close()];
            case 4:
                _c.sent();
                _c.label = 5;
            case 5: return [7 /*endfinally*/];
            case 6: return [2 /*return*/];
        }
    });
}); };
exports.observeNativeUi = observeNativeUi;
var observeWithHelper = function (target, operation, parameters, options) { return __awaiter(void 0, void 0, void 0, function () {
    var parsed, input, steps, signal, invoke, launchTime, outputBytes, take, initial, results, before, _loop_1, _i, _a, _b, index, step, state_1;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                parsed = (operation === "observe_native_ui"
                    ? nativeUiObservation_js_1.nativeUiObservationInputSchema
                    : nativeUiObservation_js_1.nativeUiScenarioInputSchema).safeParse(parameters);
                if (!parsed.success)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: parsed.error }))];
                if (target.kind !== "executable" || !(0, binaryTargetTypes_js_1.isMachOFormat)(target.format))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("native-macos", operation, "Native UI observation requires an active Mach-O executable or app target"))];
                input = parsed.data;
                if (!input.screenshot && !input.accessibility)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, {
                            cause: new Error("Enable screenshot or accessibility capture"),
                        }))];
                steps = operation === "capture_native_ui_scenario"
                    ? nativeUiObservation_js_1.nativeUiScenarioInputSchema.parse(parameters).steps
                    : [];
                signal = options.signal === undefined
                    ? AbortSignal.timeout(180000)
                    : AbortSignal.any([options.signal, AbortSignal.timeout(180000)]);
                invoke = options.invoke;
                outputBytes = 0;
                take = function (action) { return __awaiter(void 0, void 0, void 0, function () {
                    var response, _a, _b, cause_1;
                    return __generator(this, function (_c) {
                        switch (_c.label) {
                            case 0:
                                if (signal.aborted)
                                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                                _c.label = 1;
                            case 1:
                                _c.trys.push([1, 3, , 4]);
                                _b = (_a = responseSchema).parse;
                                return [4 /*yield*/, invoke(__assign(__assign(__assign({ pid: input.pid, window_id: input.window_id, executable: target.path, sha256: target.sha256 }, (launchTime === undefined ? {} : { launch_time: launchTime })), { screenshot: input.screenshot, accessibility: input.accessibility, max_nodes: input.max_nodes }), (action === undefined ? {} : { action: action })), signal)];
                            case 2:
                                response = _b.apply(_a, [_c.sent()]);
                                if (!response.ok)
                                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("native-macos", operation, "".concat(response.code, ": ").concat(response.message)))];
                                if (response.result.window.pid !== input.pid ||
                                    response.result.window.window_id !== input.window_id ||
                                    response.result.window.executable !== target.path ||
                                    (launchTime !== undefined &&
                                        response.result.window.launch_time !== launchTime))
                                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("native-macos", operation, "Native helper returned a different target process or window"))];
                                launchTime = response.result.window.launch_time;
                                outputBytes +=
                                    NativeUiOutputBudget_js_1.NATIVE_UI_OUTPUT_WEIGHT *
                                        Buffer.byteLength(JSON.stringify(response.result));
                                if (outputBytes > NativeUiOutputBudget_js_1.NATIVE_UI_OUTPUT_BUDGET_BYTES)
                                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("native-macos", operation, "Scenario captures exceeded the 64 MiB output budget"))];
                                return [2 /*return*/, (0, result_js_1.ok)(response.result)];
                            case 3:
                                cause_1 = _c.sent();
                                return [2 /*return*/, (0, result_js_1.err)(signal.aborted
                                        ? new analysisErrorCore_js_1.AnalysisCancelledError(operation)
                                        : new providerAdapterError_js_1.ProviderAdapterError("native-macos", operation, {
                                            cause: cause_1,
                                            diagnostics: {
                                                helper_path: helper,
                                                reason: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                                                remediation: "Native helper failed, timed out, or returned malformed capture data; install compatible Xcode command-line tools and inspect local OS permissions",
                                            },
                                        }))];
                            case 4: return [2 /*return*/];
                        }
                    });
                }); };
                return [4 /*yield*/, take()];
            case 1:
                initial = _c.sent();
                if (!initial.ok)
                    return [2 /*return*/, initial];
                results = [];
                before = initial.value;
                _loop_1 = function (index, step) {
                    var cause_2, after;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                if (signal.aborted) {
                                    results.push({
                                        index: index,
                                        kind: step.kind,
                                        before: before,
                                        after: null,
                                        outcome: "cancelled",
                                        reason: "Scenario cancelled before action",
                                    });
                                    return [2 /*return*/, "break"];
                                }
                                if (!(step.kind === "wait")) return [3 /*break*/, 4];
                                _d.label = 1;
                            case 1:
                                _d.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, new Promise(function (resolve, reject) {
                                        var abort = function () {
                                            clearTimeout(timer);
                                            reject(new Error("cancelled"));
                                        };
                                        var timer = setTimeout(function () {
                                            signal.removeEventListener("abort", abort);
                                            resolve();
                                        }, step.milliseconds);
                                        signal.addEventListener("abort", abort, { once: true });
                                        if (signal.aborted)
                                            abort();
                                    })];
                            case 2:
                                _d.sent();
                                return [3 /*break*/, 4];
                            case 3:
                                cause_2 = _d.sent();
                                // Cancellation is recorded as a cancelled outcome.
                                void cause_2;
                                results.push({
                                    index: index,
                                    kind: step.kind,
                                    before: before,
                                    after: null,
                                    outcome: "cancelled",
                                    reason: "Scenario cancelled during wait",
                                });
                                return [2 /*return*/, "break"];
                            case 4: return [4 /*yield*/, take(step.kind === "wait" ? undefined : step)];
                            case 5:
                                after = _d.sent();
                                if (!after.ok) {
                                    results.push({
                                        index: index,
                                        kind: step.kind,
                                        before: before,
                                        after: null,
                                        outcome: after.error._tag === "AnalysisCancelledError"
                                            ? "cancelled"
                                            : "failed",
                                        reason: after.error.message,
                                    });
                                    return [2 /*return*/, "break"];
                                }
                                results.push({
                                    index: index,
                                    kind: step.kind,
                                    before: before,
                                    after: after.value,
                                    outcome: "completed",
                                    reason: null,
                                });
                                before = after.value;
                                return [2 /*return*/];
                        }
                    });
                };
                _i = 0, _a = steps.entries();
                _c.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], step = _b[1];
                return [5 /*yield**/, _loop_1(index, step)];
            case 3:
                state_1 = _c.sent();
                if (state_1 === "break")
                    return [3 /*break*/, 5];
                _c.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5: return [2 /*return*/, (0, result_js_1.ok)(nativeUiObservation_js_1.nativeUiResultSchema.parse({
                    target_sha256: target.sha256,
                    initial: initial.value,
                    steps: results,
                    restore: "leave-as-is",
                    limitations: [
                        "Only the explicitly selected already-running process/window is admitted. REA starts no target process and does not change permissions, foreground applications, or restore application data.",
                        "Click uses AXPress; scroll uses AXIncrement/AXDecrement; key-entry sets the selected element's AXValue. Unsupported elements fail without global event fallback.",
                        "Each completed action is followed immediately by capture; delayed UI changes require explicit wait steps. A failed after-capture can follow a completed action, so failure does not prove absence of application effects.",
                        "Scenarios can change app data, cause app network activity and persist changes. The caller explicitly chooses leave-as-is; automatic restoration is unsupported.",
                        "Window matching uses exact PID and window ID for screenshots and unique accessibility geometry. Accessibility paths can change as the UI changes; stale or ambiguous paths fail. Screenshots are scaled to at most 2048 pixels; scenario output is budgeted at 64 MiB and execution is cancelled after 180 seconds.",
                    ],
                }))];
        }
    });
}); };
