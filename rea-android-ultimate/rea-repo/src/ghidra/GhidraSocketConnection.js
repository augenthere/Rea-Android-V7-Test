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
exports.connectGhidraSocket = void 0;
var node_net_1 = require("node:net");
var result_js_1 = require("../domain/result.js");
var GhidraSessionError_js_1 = require("./GhidraSessionError.js");
var GhidraTransport_js_1 = require("./GhidraTransport.js");
/** Attach decoded bridge listeners and return an idempotent detach callback. */
var attachGhidraSocket = function (socket, handlers) {
    socket.setEncoding("utf8");
    socket.on("data", handlers.data);
    socket.on("error", handlers.error);
    socket.on("close", handlers.close);
    return function () {
        socket.off("data", handlers.data);
        socket.off("error", handlers.error);
        socket.off("close", handlers.close);
    };
};
/** Poll the endpoint and attach the first ready bridge socket. */
var connectGhidraSocket = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var observed, connected, detach;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!(options.deadline.remainingMs() > 0)) return [3 /*break*/, 6];
                if (options.deadline.signal.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(interruptionFailure(options))];
                if (options.isClosed())
                    return [2 /*return*/, (0, result_js_1.err)(options.failure("cancelled", "Ghidra startup was closed"))];
                if (options.processExited())
                    return [2 /*return*/, (0, result_js_1.err)(options.failure("process", "Ghidra exited before bridge startup"))];
                return [4 /*yield*/, (0, GhidraTransport_js_1.observeGhidraEndpoint)(options.endpoint, {
                        signal: options.deadline.signal,
                        resourceScope: options.resourceScope,
                    })];
            case 1:
                observed = _a.sent();
                if (!observed.ok) {
                    if (observed.error.kind !== "cancelled" ||
                        options.deadline.interruption === undefined)
                        return [2 /*return*/, observed];
                    return [2 /*return*/, (0, result_js_1.err)(interruptionFailure(options, observed.error))];
                }
                if (!(observed.value === null)) return [3 /*break*/, 3];
                return [4 /*yield*/, options.deadline.wait(50)];
            case 2:
                if ((_a.sent()) === "aborted")
                    return [2 /*return*/, (0, result_js_1.err)(interruptionFailure(options))];
                return [3 /*break*/, 0];
            case 3: return [4 /*yield*/, connectGhidraSocketOnce(observed.value, options.deadline.signal)];
            case 4:
                connected = _a.sent();
                if (connected.ok) {
                    detach = attachGhidraSocket(connected.value, options.handlers);
                    return [2 /*return*/, (0, result_js_1.ok)({ socket: connected.value, detach: detach })];
                }
                return [4 /*yield*/, options.deadline.wait(50)];
            case 5:
                if ((_a.sent()) === "aborted")
                    return [2 /*return*/, (0, result_js_1.err)(interruptionFailure(options))];
                return [3 /*break*/, 0];
            case 6: return [2 /*return*/, (0, result_js_1.err)(options.failure("timeout", GhidraSessionError_js_1.GHIDRA_STARTUP_DEADLINE_ELAPSED, undefined, {
                    timeoutMs: options.startupTimeoutMs,
                }))];
        }
    });
}); };
exports.connectGhidraSocket = connectGhidraSocket;
/** Open one abort-aware connection to an observed local Ghidra endpoint. */
var connectGhidraSocketOnce = function (target, signal) {
    return new Promise(function (resolve) {
        var socket = "path" in target
            ? (0, node_net_1.createConnection)(target.path)
            : (0, node_net_1.createConnection)({ host: target.host, port: target.port });
        var detach = function () {
            socket.off("connect", onConnect);
            socket.off("error", onError);
            signal.removeEventListener("abort", onAbort);
        };
        var onConnect = function () {
            detach();
            resolve((0, result_js_1.ok)(socket));
        };
        var onError = function (cause) {
            detach();
            socket.destroy();
            resolve((0, result_js_1.err)(new GhidraSessionError_js_1.GhidraSessionError("start", "Ghidra bridge connection failed", {
                endpoint: target,
                error: cause.message,
            })));
        };
        var onAbort = function () {
            detach();
            socket.destroy();
            resolve((0, result_js_1.err)(new GhidraSessionError_js_1.GhidraSessionError("cancelled", "Ghidra bridge connection was cancelled", { endpoint: target }, { cause: signal.reason, cancellation: { reason: signal.reason } })));
        };
        socket.once("connect", onConnect);
        socket.once("error", onError);
        signal.addEventListener("abort", onAbort, { once: true });
        if (signal.aborted)
            onAbort();
    });
};
var interruptionFailure = function (options, cause) {
    var failure = options.deadline.interruption === "cancelled"
        ? options.failure("cancelled", "Ghidra startup was cancelled", cause, {
            cancellation: { reason: options.deadline.signal.reason },
        })
        : options.failure("timeout", GhidraSessionError_js_1.GHIDRA_STARTUP_DEADLINE_ELAPSED, cause, {
            timeoutMs: options.startupTimeoutMs,
        });
    return (cause === null || cause === void 0 ? void 0 : cause.cleanupFailure) === undefined
        ? failure
        : failure.withCleanupFailure(cause.cleanupFailure);
};
