"use strict";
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
exports.readSettledHealth = void 0;
var promises_1 = require("node:timers/promises");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var IdaProtocolValues_js_1 = require("./IdaProtocolValues.js");
/** Pause between health reads while a freshly opened worker reports itself busy. */
var BUSY_HEALTH_RETRY_MS = 100;
/** Only a tool-name-shaped value is repeated; other producer text is not echoed into errors. */
var BUSY_TOOL_NAME = /^[A-Za-z0-9_.:-]{1,64}$/u;
var monotonicClock = {
    now: function () { return performance.now(); },
    delay: function (ms, signal) { return (0, promises_1.setTimeout)(ms, undefined, { signal: signal }); },
};
var busyToolName = function (tool) {
    return tool !== undefined && BUSY_TOOL_NAME.test(tool) ? tool : "unknown";
};
var isBusyStatus = function (raw) {
    return typeof raw === "object" &&
        raw !== null &&
        !Array.isArray(raw) &&
        raw["status"] === "busy";
};
/**
 * Reads `server_health` until the worker stops reporting a transient busy
 * state. The wait ends when the worker answers, the caller aborts, or the
 * registration's request deadline has elapsed; once it has elapsed no further
 * read is started and the last busy observation is reported. Any other payload
 * is returned for the caller's strict parse, except an invalid busy payload,
 * which keeps its own diagnostic.
 */
var readSettledHealth = function (connection_1, _a) { return __awaiter(void 0, [connection_1, _a], void 0, function (connection, _b) {
    var started, remaining, lastBusy, _loop_1, state_1;
    var database = _b.database, timeoutMs = _b.timeoutMs, signal = _b.signal, _c = _b.clock, clock = _c === void 0 ? monotonicClock : _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                started = clock.now();
                remaining = function () { return timeoutMs - (clock.now() - started); };
                _loop_1 = function () {
                    var budgetMs, requestTimeoutMs, raw, cause_1, busy, observedBusy, expired;
                    return __generator(this, function (_e) {
                        switch (_e.label) {
                            case 0:
                                budgetMs = remaining();
                                if (budgetMs <= 0)
                                    throw lastBusy === undefined
                                        ? new analysisErrorCore_js_1.AnalysisTimeoutError("server_health", timeoutMs)
                                        : busyTimeout(lastBusy, timeoutMs);
                                requestTimeoutMs = Math.min(timeoutMs, Math.ceil(budgetMs));
                                raw = void 0;
                                _e.label = 1;
                            case 1:
                                _e.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, connection.call("server_health", { database: database }, { timeoutMs: requestTimeoutMs })];
                            case 2:
                                raw = _e.sent();
                                return [3 /*break*/, 4];
                            case 3:
                                cause_1 = _e.sent();
                                if (lastBusy !== undefined &&
                                    cause_1 instanceof analysisErrorCore_js_1.AnalysisTimeoutError &&
                                    cause_1.timeoutMs === requestTimeoutMs &&
                                    requestTimeoutMs < timeoutMs) {
                                    throw new analysisErrorCore_js_1.AnalysisTimeoutError(lastBusy.operation, timeoutMs, {
                                        cause: lastBusy.raw,
                                        capturedOutput: cause_1.capturedOutput,
                                        diagnostics: {
                                            health_request_operation: cause_1.operation,
                                            health_request_timeout_ms: cause_1.timeoutMs,
                                        },
                                    });
                                }
                                throw cause_1;
                            case 4:
                                busy = IdaProtocolValues_js_1.busyHealthSchema.safeParse(raw);
                                if (!busy.success) {
                                    if (isBusyStatus(raw))
                                        throw busy.error;
                                    return [2 /*return*/, { value: raw }];
                                }
                                observedBusy = {
                                    raw: raw,
                                    operation: "server_health: headless worker still busy in ".concat(busyToolName(busy.data.busy_tool)),
                                };
                                lastBusy = observedBusy;
                                expired = function () {
                                    return busyTimeout(observedBusy, timeoutMs);
                                };
                                if (remaining() <= 0)
                                    throw expired();
                                return [4 /*yield*/, clock.delay(Math.min(BUSY_HEALTH_RETRY_MS, remaining()), signal)];
                            case 5:
                                _e.sent();
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (remaining() <= 0)
                                    throw expired();
                                return [2 /*return*/];
                        }
                    });
                };
                _d.label = 1;
            case 1: return [5 /*yield**/, _loop_1()];
            case 2:
                state_1 = _d.sent();
                if (typeof state_1 === "object")
                    return [2 /*return*/, state_1.value];
                _d.label = 3;
            case 3: return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.readSettledHealth = readSettledHealth;
var busyTimeout = function (lastBusy, timeoutMs) {
    return new analysisErrorCore_js_1.AnalysisTimeoutError(lastBusy.operation, timeoutMs, {
        cause: lastBusy.raw,
    });
};
