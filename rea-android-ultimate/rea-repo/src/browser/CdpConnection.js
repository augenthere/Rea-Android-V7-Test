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
var _CdpConnection_instances, _CdpConnection_pending, _CdpConnection_listeners, _CdpConnection_disconnectListeners, _CdpConnection_protocolFailureListeners, _CdpConnection_nextId, _CdpConnection_closed, _CdpConnection_closePromise, _CdpConnection_protocolFailed, _CdpConnection_transportFailure, _CdpConnection_closeTransport, _CdpConnection_receive, _CdpConnection_receiveResponse, _CdpConnection_complete, _CdpConnection_failPending, _CdpConnection_disconnect, _CdpConnection_transportError;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpConnection = void 0;
var ws_1 = require("ws");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var CdpCommandRejection_js_1 = require("./CdpCommandRejection.js");
var safeJson_js_1 = require("../domain/safeJson.js");
var webRuntime_js_1 = require("../domain/webRuntime.js");
// ws currently stores maxPayload as a signed 32-bit integer. Larger values can
// wrap to a negative number, which disables its limit check.
var MAX_WEBSOCKET_PAYLOAD_BYTES = 2147483647;
/** Correlated JSON-RPC transport for one CDP target operation. */
var CdpConnection = /** @class */ (function () {
    function CdpConnection(socket, operation, maxPayloadBytes) {
        var _this = this;
        _CdpConnection_instances.add(this);
        this.socket = socket;
        this.operation = operation;
        this.maxPayloadBytes = maxPayloadBytes;
        _CdpConnection_pending.set(this, new Map());
        _CdpConnection_listeners.set(this, new Set());
        _CdpConnection_disconnectListeners.set(this, new Set());
        _CdpConnection_protocolFailureListeners.set(this, new Set());
        _CdpConnection_nextId.set(this, 1);
        _CdpConnection_closed.set(this, false);
        _CdpConnection_closePromise.set(this, void 0);
        _CdpConnection_protocolFailed.set(this, false);
        _CdpConnection_transportFailure.set(this, "disconnected");
        socket.on("message", function (data) { return __classPrivateFieldGet(_this, _CdpConnection_instances, "m", _CdpConnection_receive).call(_this, data); });
        socket.on("close", function () { return __classPrivateFieldGet(_this, _CdpConnection_instances, "m", _CdpConnection_disconnect).call(_this); });
        socket.on("error", function (cause) {
            return __classPrivateFieldGet(_this, _CdpConnection_instances, "m", _CdpConnection_disconnect).call(_this, isRecord(cause) && cause.code === "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
                ? "payload_limit"
                : "disconnected");
        });
    }
    /** Connect to one already-validated loopback CDP WebSocket. */
    CdpConnection.connect = function (url, operation, signal, limits, onConnected) {
        return __awaiter(this, void 0, void 0, function () {
            var maxPayloadBytes, socket, connection, cause_1, cause_2, cleanupCause_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
                        maxPayloadBytes = limits === undefined
                            ? webRuntime_js_1.WEB_RUNTIME_LIMITS.protocolBytes
                            : limits.maxPayloadBytes;
                        if (!Number.isSafeInteger(maxPayloadBytes) ||
                            maxPayloadBytes <= 0 ||
                            maxPayloadBytes > MAX_WEBSOCKET_PAYLOAD_BYTES)
                            throw new RangeError("CDP maxPayloadBytes must be a positive safe integer no greater than ".concat(String(MAX_WEBSOCKET_PAYLOAD_BYTES), "."));
                        socket = new ws_1.default(url, {
                            // waitForOpen owns the deadline and typed handshake failures; the
                            // connection owner registers this socket before waiting for open.
                            handshakeTimeout: 0,
                            maxPayload: maxPayloadBytes,
                            perMessageDeflate: false,
                        });
                        connection = new CdpConnection(socket, operation, maxPayloadBytes);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 2, , 4]);
                        onConnected === null || onConnected === void 0 ? void 0 : onConnected(connection);
                        return [3 /*break*/, 4];
                    case 2:
                        cause_1 = _a.sent();
                        return [4 /*yield*/, connection.close()];
                    case 3:
                        _a.sent();
                        throw cause_1;
                    case 4:
                        _a.trys.push([4, 6, , 11]);
                        return [4 /*yield*/, waitForOpen(socket, operation, signal)];
                    case 5:
                        _a.sent();
                        return [3 /*break*/, 11];
                    case 6:
                        cause_2 = _a.sent();
                        if (!(onConnected === undefined)) return [3 /*break*/, 10];
                        _a.label = 7;
                    case 7:
                        _a.trys.push([7, 9, , 10]);
                        return [4 /*yield*/, connection.close()];
                    case 8:
                        _a.sent();
                        return [3 /*break*/, 10];
                    case 9:
                        cleanupCause_1 = _a.sent();
                        throw new AggregateError([cause_2, cleanupCause_1], "CDP WebSocket handshake failed and its transport cleanup is incomplete.", { cause: cause_2 });
                    case 10: throw cause_2;
                    case 11: return [2 /*return*/, connection];
                }
            });
        });
    };
    /** Subscribe to validated CDP event envelopes. */
    CdpConnection.prototype.onEvent = function (listener) {
        var _this = this;
        __classPrivateFieldGet(this, _CdpConnection_listeners, "f").add(listener);
        return function () { return __classPrivateFieldGet(_this, _CdpConnection_listeners, "f").delete(listener); };
    };
    /** Subscribe to an unexpected transport loss while an operation is active. */
    CdpConnection.prototype.onDisconnect = function (listener) {
        var _this = this;
        if (__classPrivateFieldGet(this, _CdpConnection_closed, "f")) {
            listener(__classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_transportError).call(this, __classPrivateFieldGet(this, _CdpConnection_transportFailure, "f")));
            return function () { return undefined; };
        }
        __classPrivateFieldGet(this, _CdpConnection_disconnectListeners, "f").add(listener);
        return function () { return __classPrivateFieldGet(_this, _CdpConnection_disconnectListeners, "f").delete(listener); };
    };
    /** Notify fatal wire parsing failure even when no command is outstanding. */
    CdpConnection.prototype.onProtocolFailure = function (listener) {
        var _this = this;
        if (__classPrivateFieldGet(this, _CdpConnection_protocolFailed, "f")) {
            listener(__classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_transportError).call(this, "protocol_error"));
            return function () { return undefined; };
        }
        __classPrivateFieldGet(this, _CdpConnection_protocolFailureListeners, "f").add(listener);
        return function () { return __classPrivateFieldGet(_this, _CdpConnection_protocolFailureListeners, "f").delete(listener); };
    };
    /** Bound each response separately from the caller-selected observation window. */
    CdpConnection.prototype.send = function (method_1) {
        return __awaiter(this, arguments, void 0, function (method, params, sessionId, signal) {
            var id, message;
            var _this = this;
            if (params === void 0) { params = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _CdpConnection_protocolFailed, "f"))
                            throw new browserObservationError_js_1.BrowserObservationError(this.operation, "protocol_error");
                        if (__classPrivateFieldGet(this, _CdpConnection_closed, "f") || this.socket.readyState !== ws_1.default.OPEN)
                            throw __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_transportError).call(this, __classPrivateFieldGet(this, _CdpConnection_transportFailure, "f"));
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(this.operation);
                        id = __classPrivateFieldGet(this, _CdpConnection_nextId, "f");
                        __classPrivateFieldSet(this, _CdpConnection_nextId, __classPrivateFieldGet(this, _CdpConnection_nextId, "f") + 1, "f");
                        message = JSON.stringify(__assign({ id: id, method: method, params: params }, (sessionId === undefined ? {} : { sessionId: sessionId })));
                        return [4 /*yield*/, new Promise(function (resolve, reject) {
                                var onAbort = function () {
                                    var pending = __classPrivateFieldGet(_this, _CdpConnection_pending, "f").get(id);
                                    if (pending === undefined)
                                        return;
                                    __classPrivateFieldGet(_this, _CdpConnection_instances, "m", _CdpConnection_complete).call(_this, id, pending);
                                    reject(new analysisErrorCore_js_1.AnalysisCancelledError(_this.operation));
                                };
                                var timer = setTimeout(function () {
                                    var pending = __classPrivateFieldGet(_this, _CdpConnection_pending, "f").get(id);
                                    if (pending === undefined)
                                        return;
                                    __classPrivateFieldGet(_this, _CdpConnection_instances, "m", _CdpConnection_complete).call(_this, id, pending);
                                    reject(new browserObservationError_js_1.BrowserObservationError(_this.operation, "timeout", {
                                        detail: "CDP command ".concat(method, " exceeded its ").concat(String(webRuntime_js_1.WEB_RUNTIME_LIMITS.commandTimeoutMs), " ms response deadline."),
                                    }));
                                }, webRuntime_js_1.WEB_RUNTIME_LIMITS.commandTimeoutMs);
                                signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
                                __classPrivateFieldGet(_this, _CdpConnection_pending, "f").set(id, __assign(__assign({ method: method }, (sessionId === undefined ? {} : { sessionId: sessionId })), { resolve: resolve, reject: reject, dispose: function () {
                                        clearTimeout(timer);
                                        signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
                                    } }));
                                _this.socket.send(message, function (error) {
                                    if (error === undefined || error === null)
                                        return;
                                    var pending = __classPrivateFieldGet(_this, _CdpConnection_pending, "f").get(id);
                                    if (pending === undefined)
                                        return;
                                    __classPrivateFieldGet(_this, _CdpConnection_instances, "m", _CdpConnection_complete).call(_this, id, pending);
                                    reject(new browserObservationError_js_1.BrowserObservationError(_this.operation, "disconnected", {
                                        cause: error,
                                    }));
                                });
                            })];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    /** Close only REA's socket; never close the browser or selected page. */
    CdpConnection.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _CdpConnection_closePromise, (_a = __classPrivateFieldGet(this, _CdpConnection_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_closeTransport).call(this).catch(function (cause) {
            __classPrivateFieldSet(_this, _CdpConnection_closePromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _CdpConnection_closePromise, "f");
    };
    return CdpConnection;
}());
exports.CdpConnection = CdpConnection;
_CdpConnection_pending = new WeakMap(), _CdpConnection_listeners = new WeakMap(), _CdpConnection_disconnectListeners = new WeakMap(), _CdpConnection_protocolFailureListeners = new WeakMap(), _CdpConnection_nextId = new WeakMap(), _CdpConnection_closed = new WeakMap(), _CdpConnection_closePromise = new WeakMap(), _CdpConnection_protocolFailed = new WeakMap(), _CdpConnection_transportFailure = new WeakMap(), _CdpConnection_instances = new WeakSet(), _CdpConnection_closeTransport = function _CdpConnection_closeTransport() {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    __classPrivateFieldSet(this, _CdpConnection_closed, true, "f");
                    __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_failPending).call(this, "disconnected");
                    if (socketIsClosed(this.socket))
                        return [2 /*return*/];
                    return [4 /*yield*/, new Promise(function (resolve, reject) {
                            var settled = false;
                            var fallbackStarted = false;
                            var fallbackTimer;
                            var finish = function (cause) {
                                if (settled)
                                    return;
                                settled = true;
                                clearTimeout(timer);
                                if (fallbackTimer !== undefined)
                                    clearTimeout(fallbackTimer);
                                _this.socket.off("close", onClose);
                                if (cause === undefined)
                                    resolve();
                                else
                                    reject(cause);
                            };
                            var onClose = function () { return finish(); };
                            var forceClose = function (gracefulFailure) {
                                if (settled || fallbackStarted)
                                    return;
                                fallbackStarted = true;
                                clearTimeout(timer);
                                if (socketIsClosed(_this.socket)) {
                                    finish();
                                    return;
                                }
                                try {
                                    _this.socket.terminate();
                                }
                                catch (cause) {
                                    gracefulFailure =
                                        gracefulFailure === undefined
                                            ? cause
                                            : new AggregateError([gracefulFailure, cause], "Graceful and forced CDP WebSocket close both failed.", { cause: gracefulFailure });
                                }
                                if (socketIsClosed(_this.socket))
                                    finish();
                                else {
                                    fallbackTimer = setTimeout(function () {
                                        if (socketIsClosed(_this.socket)) {
                                            finish();
                                            return;
                                        }
                                        finish(gracefulFailure !== null && gracefulFailure !== void 0 ? gracefulFailure : new browserObservationError_js_1.BrowserObservationError(_this.operation, "cleanup_failed", {
                                            detail: "REA could not confirm release of its CDP WebSocket.",
                                        }));
                                    }, 1000);
                                }
                            };
                            var timer = setTimeout(function () { return forceClose(); }, 1000);
                            _this.socket.once("close", onClose);
                            try {
                                _this.socket.close();
                            }
                            catch (closeCause) {
                                forceClose(closeCause);
                            }
                        })];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}, _CdpConnection_receive = function _CdpConnection_receive(data) {
    if (__classPrivateFieldGet(this, _CdpConnection_closed, "f") || __classPrivateFieldGet(this, _CdpConnection_protocolFailed, "f"))
        return;
    var parsed = (0, safeJson_js_1.safeParseJson)(rawText(data));
    if (!parsed.ok) {
        __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_failPending).call(this, "protocol_error");
        return;
    }
    var message = parsed.value;
    if (!isRecord(message)) {
        __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_failPending).call(this, "protocol_error");
        return;
    }
    if ("id" in message) {
        if (typeof message.id !== "number" ||
            !Number.isSafeInteger(message.id) ||
            message.id < 1) {
            __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_failPending).call(this, "protocol_error");
            return;
        }
        __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_receiveResponse).call(this, message, message.id);
        return;
    }
    if (typeof message.method !== "string" ||
        message.method.length === 0 ||
        ("params" in message && !isRecord(message.params)) ||
        ("sessionId" in message && typeof message.sessionId !== "string")) {
        __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_failPending).call(this, "protocol_error");
        return;
    }
    var event = __assign({ method: message.method, params: "params" in message ? message.params : {} }, (typeof message.sessionId === "string"
        ? { sessionId: message.sessionId }
        : {}));
    for (var _i = 0, _a = __classPrivateFieldGet(this, _CdpConnection_listeners, "f"); _i < _a.length; _i++) {
        var listener = _a[_i];
        listener(event);
    }
}, _CdpConnection_receiveResponse = function _CdpConnection_receiveResponse(message, id) {
    var pending = __classPrivateFieldGet(this, _CdpConnection_pending, "f").get(id);
    if (pending === undefined)
        return;
    var hasResult = "result" in message;
    var hasError = "error" in message;
    // Chromium cannot route a rejection through a flat session after that
    // session disappears. Its browser-level reply omits sessionId, but the
    // connection-global command id still binds this exact terminal error.
    var detachedSessionError = pending.sessionId !== undefined &&
        !("sessionId" in message) &&
        hasError &&
        isRecord(message.error) &&
        message.error.code === -32001 &&
        message.error.message === "Session with given id not found.";
    if ((pending.sessionId === undefined
        ? "sessionId" in message
        : message.sessionId !== pending.sessionId && !detachedSessionError) ||
        hasResult === hasError) {
        __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_failPending).call(this, "protocol_error");
        return;
    }
    if (hasResult) {
        if (!isRecord(message.result)) {
            __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_failPending).call(this, "protocol_error");
            return;
        }
        __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_complete).call(this, id, pending);
        pending.resolve(message.result);
        return;
    }
    var reported = message.error;
    if (!isRecord(reported) ||
        typeof reported.code !== "number" ||
        !Number.isSafeInteger(reported.code) ||
        typeof reported.message !== "string") {
        __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_failPending).call(this, "protocol_error");
        return;
    }
    __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_complete).call(this, id, pending);
    pending.reject(new CdpCommandRejection_js_1.CdpCommandRejection(this.operation, pending.method, reported.code, reported.message));
}, _CdpConnection_complete = function _CdpConnection_complete(id, pending) {
    pending.dispose();
    __classPrivateFieldGet(this, _CdpConnection_pending, "f").delete(id);
}, _CdpConnection_failPending = function _CdpConnection_failPending(reason) {
    var wasProtocolFailed = __classPrivateFieldGet(this, _CdpConnection_protocolFailed, "f");
    if (reason !== "protocol_error")
        __classPrivateFieldSet(this, _CdpConnection_closed, true, "f");
    else
        __classPrivateFieldSet(this, _CdpConnection_protocolFailed, true, "f");
    for (var _i = 0, _a = __classPrivateFieldGet(this, _CdpConnection_pending, "f"); _i < _a.length; _i++) {
        var _b = _a[_i], id = _b[0], pending = _b[1];
        __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_complete).call(this, id, pending);
        pending.reject(__classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_transportError).call(this, reason));
    }
    if (reason === "protocol_error" && !wasProtocolFailed) {
        var error = __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_transportError).call(this, reason);
        for (var _c = 0, _d = __classPrivateFieldGet(this, _CdpConnection_protocolFailureListeners, "f"); _c < _d.length; _c++) {
            var listener = _d[_c];
            listener(error);
        }
        __classPrivateFieldGet(this, _CdpConnection_protocolFailureListeners, "f").clear();
    }
}, _CdpConnection_disconnect = function _CdpConnection_disconnect(reason) {
    if (reason === void 0) { reason = "disconnected"; }
    var wasClosed = __classPrivateFieldGet(this, _CdpConnection_closed, "f");
    if (!wasClosed)
        __classPrivateFieldSet(this, _CdpConnection_transportFailure, reason, "f");
    __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_failPending).call(this, reason);
    if (wasClosed)
        return;
    var error = __classPrivateFieldGet(this, _CdpConnection_instances, "m", _CdpConnection_transportError).call(this, reason);
    for (var _i = 0, _a = __classPrivateFieldGet(this, _CdpConnection_disconnectListeners, "f"); _i < _a.length; _i++) {
        var listener = _a[_i];
        listener(error);
    }
    __classPrivateFieldGet(this, _CdpConnection_disconnectListeners, "f").clear();
}, _CdpConnection_transportError = function _CdpConnection_transportError(reason) {
    return new browserObservationError_js_1.BrowserObservationError(this.operation, reason, reason === "payload_limit"
        ? {
            detail: "CDP message exceeded the selected ".concat(String(this.maxPayloadBytes), " byte protocol budget."),
        }
        : undefined);
};
var socketIsClosed = function (socket) {
    return socket.readyState === ws_1.default.CLOSED;
};
var rawText = function (data) {
    return Array.isArray(data)
        ? Buffer.concat(data).toString("utf8")
        : Buffer.isBuffer(data)
            ? data.toString("utf8")
            : Buffer.from(data).toString("utf8");
};
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var waitForOpen = function (socket, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, new Promise(function (resolve, reject) {
                    var onOpen = function () {
                        cleanup();
                        resolve();
                    };
                    var onFailure = function (cause) {
                        cleanup();
                        reject((signal === null || signal === void 0 ? void 0 : signal.aborted) === true
                            ? new analysisErrorCore_js_1.AnalysisCancelledError(operation)
                            : new browserObservationError_js_1.BrowserObservationError(operation, "endpoint_unreachable", {
                                cause: cause,
                            }));
                    };
                    var onClose = function (code, reason) {
                        onFailure(new Error("CDP WebSocket closed before opening (".concat(code, ": ").concat(reason.toString("utf8"), ")")));
                    };
                    var onAbort = function () {
                        terminateSocket(socket);
                        onFailure(new analysisErrorCore_js_1.AnalysisCancelledError(operation));
                    };
                    var cleanup = function () {
                        clearTimeout(timer);
                        socket.off("open", onOpen);
                        socket.off("error", onFailure);
                        socket.off("close", onClose);
                        signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
                    };
                    var timer = setTimeout(function () {
                        terminateSocket(socket);
                        cleanup();
                        reject(new browserObservationError_js_1.BrowserObservationError(operation, "timeout", {
                            detail: "CDP WebSocket handshake exceeded its ".concat(String(webRuntime_js_1.WEB_RUNTIME_LIMITS.commandTimeoutMs), " ms deadline."),
                        }));
                    }, webRuntime_js_1.WEB_RUNTIME_LIMITS.commandTimeoutMs);
                    socket.once("open", onOpen);
                    socket.once("error", onFailure);
                    socket.once("close", onClose);
                    signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        onAbort();
                })];
            case 1: return [2 /*return*/, _a.sent()];
        }
    });
}); };
var terminateSocket = function (socket) {
    try {
        socket.terminate();
    }
    catch (_a) {
        // The owning connection remains registered and will retry bounded close.
    }
};
