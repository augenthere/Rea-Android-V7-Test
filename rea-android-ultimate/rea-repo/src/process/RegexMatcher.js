"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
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
exports.matchRegexValues = exports.REGEX_MATCHING_LIMITATION = void 0;
var node_worker_threads_1 = require("node:worker_threads");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var MATCHING_DEADLINE_MS = 5000;
var WORKER_HEAP_MIB = 128;
/** Shared capability text for the supervised ECMAScript matching boundary. */
exports.REGEX_MATCHING_LIMITATION = "Regex mode uses ECMAScript Unicode semantics in a cancellable worker with a ".concat(String(MATCHING_DEADLINE_MS / 1000), "-second matching deadline; matching failure leaves the service available.");
var replySchema = zod_1.z.discriminatedUnion("status", [
    zod_1.z.strictObject({
        status: zod_1.z.literal("matched"),
        indices: zod_1.z.array(zod_1.z.number().int().nonnegative()),
    }),
    zod_1.z.strictObject({ status: zod_1.z.literal("invalid_pattern"), reason: zod_1.z.string() }),
]);
// Code is constant; caller patterns and target strings cross only workerData.
var WORKER_SOURCE = String.raw(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n(async () => {\nconst { parentPort, workerData } = await import(\"node:worker_threads\");\nlet expression;\ntry {\n  expression = new RegExp(workerData.pattern, workerData.caseSensitive ? \"u\" : \"iu\");\n} catch (cause) {\n  parentPort.postMessage({ status: \"invalid_pattern\", reason: cause instanceof Error ? cause.message : String(cause) });\n}\nif (expression !== undefined) {\n  const indices = [];\n  for (const [index, value] of workerData.values.entries())\n    if (expression.test(value)) indices.push(index);\n  parentPort.postMessage({ status: \"matched\", indices });\n}\n})();\n"], ["\n(async () => {\nconst { parentPort, workerData } = await import(\"node:worker_threads\");\nlet expression;\ntry {\n  expression = new RegExp(workerData.pattern, workerData.caseSensitive ? \"u\" : \"iu\");\n} catch (cause) {\n  parentPort.postMessage({ status: \"invalid_pattern\", reason: cause instanceof Error ? cause.message : String(cause) });\n}\nif (expression !== undefined) {\n  const indices = [];\n  for (const [index, value] of workerData.values.entries())\n    if (expression.test(value)) indices.push(index);\n  parentPort.postMessage({ status: \"matched\", indices });\n}\n})();\n"])));
/** Match an inventory off the service thread, and prove worker exit before returning. */
var matchRegexValues = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var worker;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if ((_a = input.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(input.operation))];
                try {
                    worker = new node_worker_threads_1.Worker(WORKER_SOURCE, {
                        eval: true,
                        workerData: {
                            pattern: input.pattern,
                            caseSensitive: input.caseSensitive,
                            values: input.values,
                        },
                        resourceLimits: { maxOldGenerationSizeMb: WORKER_HEAP_MIB },
                    });
                }
                catch (cause) {
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(input.operation, "Cannot start regex worker", {
                            cause: cause,
                        }))];
                }
                _b.label = 1;
            case 1:
                _b.trys.push([1, , 3, 5]);
                return [4 /*yield*/, new Promise(function (resolve) {
                        var _a, _b;
                        var settled = false;
                        var finish = function (result) {
                            var _a;
                            if (settled)
                                return;
                            settled = true;
                            clearTimeout(timer);
                            (_a = input.signal) === null || _a === void 0 ? void 0 : _a.removeEventListener("abort", onAbort);
                            resolve(result);
                        };
                        var onAbort = function () {
                            return finish((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(input.operation)));
                        };
                        var timer = setTimeout(function () {
                            return finish((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(input.operation, "cpu", "Regex matching exceeded its supervised deadline; the service remains available.", { matching_deadline_ms: MATCHING_DEADLINE_MS }, {
                                remediationAction: "Simplify the ECMAScript Unicode regex or use literal mode, then retry in the same session.",
                            })));
                        }, MATCHING_DEADLINE_MS);
                        (_a = input.signal) === null || _a === void 0 ? void 0 : _a.addEventListener("abort", onAbort, { once: true });
                        if ((_b = input.signal) === null || _b === void 0 ? void 0 : _b.aborted)
                            onAbort();
                        worker.once("message", function (message) {
                            var _a, _b;
                            var reply = replySchema.safeParse(message);
                            if (!reply.success)
                                return finish((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(input.operation, "Regex worker reply is malformed")));
                            if (reply.data.status === "invalid_pattern")
                                return finish((0, result_js_1.err)((_b = (_a = input.invalidPattern) === null || _a === void 0 ? void 0 : _a.call(input, reply.data.reason)) !== null && _b !== void 0 ? _b : new analysisErrorCore_js_1.AnalysisInputError(input.operation, {
                                    userMessage: "Invalid regex pattern: ".concat(reply.data.reason),
                                })));
                            if (reply.data.indices.some(function (index, position, indices) {
                                var _a;
                                return index >= input.values.length ||
                                    (position > 0 && index <= ((_a = indices[position - 1]) !== null && _a !== void 0 ? _a : -1));
                            }))
                                return finish((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(input.operation, "Regex worker returned invalid inventory indices")));
                            finish((0, result_js_1.ok)(reply.data.indices));
                        });
                        worker.once("error", function (cause) {
                            return finish((0, result_js_1.err)(cause.code === "ERR_WORKER_OUT_OF_MEMORY"
                                ? new analysisErrorCore_js_1.AnalysisResourceConstraintError(input.operation, "memory", "Regex worker exhausted its heap budget", { worker_heap_mib: WORKER_HEAP_MIB }, { cause: cause })
                                : new analysisErrorCore_js_1.AnalysisOutputError(input.operation, "Regex worker failed: ".concat(cause.message), { cause: cause })));
                        });
                        worker.once("exit", function (code) {
                            return finish((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(input.operation, "Regex worker exited without a result (".concat(String(code), ")"))));
                        });
                    })];
            case 2: return [2 /*return*/, _b.sent()];
            case 3: return [4 /*yield*/, worker.terminate()];
            case 4:
                _b.sent();
                return [7 /*endfinally*/];
            case 5: return [2 /*return*/];
        }
    });
}); };
exports.matchRegexValues = matchRegexValues;
var templateObject_1;
