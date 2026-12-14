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
var _JadxMcpTransport_instances, _JadxMcpTransport_spawned, _JadxMcpTransport_supervisor, _JadxMcpTransport_frameBuffer, _JadxMcpTransport_frameLength, _JadxMcpTransport_bytes, _JadxMcpTransport_started, _JadxMcpTransport_closed, _JadxMcpTransport_closePromise, _JadxMcpTransport_starting, _JadxMcpTransport_failure, _JadxMcpTransport_acquire, _JadxMcpTransport_stop, _JadxMcpTransport_error, _JadxMcpTransport_exit, _JadxMcpTransport_countStderr, _JadxMcpTransport_read, _JadxMcpTransport_appendFrame, _JadxMcpTransport_fail;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JadxMcpTransport = void 0;
var client_1 = require("@modelcontextprotocol/client");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:stream/promises");
var ProviderProcess_js_1 = require("../process/ProviderProcess.js");
var ProcessOwnership_js_1 = require("../process/ProcessOwnership.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var MAX_FRAME_BYTES = 8 * 1024 * 1024;
var MAX_OPERATION_BYTES = 32 * 1024 * 1024;
/** SDK-framed stdio with REA-owned process cleanup rather than an unowned child. */
var JadxMcpTransport = /** @class */ (function () {
    function JadxMcpTransport(options, launcher) {
        if (launcher === void 0) { launcher = ProviderProcess_js_1.spawnOwnedProviderProcess; }
        var _this = this;
        _JadxMcpTransport_instances.add(this);
        this.options = options;
        this.launcher = launcher;
        this.runId = (0, node_crypto_1.randomUUID)();
        _JadxMcpTransport_spawned.set(this, void 0);
        _JadxMcpTransport_supervisor.set(this, void 0);
        _JadxMcpTransport_frameBuffer.set(this, Buffer.alloc(0));
        _JadxMcpTransport_frameLength.set(this, 0);
        _JadxMcpTransport_bytes.set(this, 0);
        _JadxMcpTransport_started.set(this, false);
        _JadxMcpTransport_closed.set(this, false);
        _JadxMcpTransport_closePromise.set(this, void 0);
        _JadxMcpTransport_starting.set(this, void 0);
        _JadxMcpTransport_failure.set(this, null);
        _JadxMcpTransport_error.set(this, function (error) {
            var _a;
            (_a = _this.onerror) === null || _a === void 0 ? void 0 : _a.call(_this, error);
        });
        _JadxMcpTransport_exit.set(this, function () {
            var _a;
            (_a = _this.onclose) === null || _a === void 0 ? void 0 : _a.call(_this);
        });
        _JadxMcpTransport_countStderr.set(this, function (chunk) {
            __classPrivateFieldSet(_this, _JadxMcpTransport_bytes, __classPrivateFieldGet(_this, _JadxMcpTransport_bytes, "f") + Buffer.byteLength(chunk), "f");
            if (__classPrivateFieldGet(_this, _JadxMcpTransport_bytes, "f") > MAX_OPERATION_BYTES)
                __classPrivateFieldGet(_this, _JadxMcpTransport_instances, "m", _JadxMcpTransport_fail).call(_this, new Error("JADX operation output exceeds ".concat(MAX_OPERATION_BYTES, " bytes; no complete result is available")));
        });
        _JadxMcpTransport_read.set(this, function (chunk) {
            var _a;
            if (__classPrivateFieldGet(_this, _JadxMcpTransport_closed, "f"))
                return;
            var bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
            __classPrivateFieldSet(_this, _JadxMcpTransport_bytes, __classPrivateFieldGet(_this, _JadxMcpTransport_bytes, "f") + bytes.length, "f");
            if (__classPrivateFieldGet(_this, _JadxMcpTransport_bytes, "f") > MAX_OPERATION_BYTES) {
                __classPrivateFieldGet(_this, _JadxMcpTransport_instances, "m", _JadxMcpTransport_fail).call(_this, new Error("JADX operation output exceeds ".concat(MAX_OPERATION_BYTES, " bytes; no complete result is available")));
                return;
            }
            try {
                var offset = 0;
                while (offset < bytes.length) {
                    var newline = bytes.indexOf(10, offset);
                    var end = newline === -1 ? bytes.length : newline;
                    var fragment = bytes.subarray(offset, end);
                    var frameBytes = __classPrivateFieldGet(_this, _JadxMcpTransport_frameLength, "f") + fragment.length;
                    if (frameBytes > MAX_FRAME_BYTES)
                        throw new Error("JADX MCP frame exceeds ".concat(MAX_FRAME_BYTES, " bytes"));
                    __classPrivateFieldGet(_this, _JadxMcpTransport_instances, "m", _JadxMcpTransport_appendFrame).call(_this, fragment, frameBytes);
                    if (newline === -1)
                        return;
                    var line = new TextDecoder("utf-8", {
                        fatal: true,
                        // Preserve a leading BOM so the JSON-RPC parser can reject it.
                        ignoreBOM: true,
                    }).decode(__classPrivateFieldGet(_this, _JadxMcpTransport_frameBuffer, "f").subarray(0, __classPrivateFieldGet(_this, _JadxMcpTransport_frameLength, "f")));
                    __classPrivateFieldSet(_this, _JadxMcpTransport_frameBuffer, Buffer.alloc(0), "f");
                    __classPrivateFieldSet(_this, _JadxMcpTransport_frameLength, 0, "f");
                    (_a = _this.onmessage) === null || _a === void 0 ? void 0 : _a.call(_this, (0, client_1.deserializeMessage)(line));
                    offset = newline + 1;
                }
            }
            catch (cause) {
                __classPrivateFieldGet(_this, _JadxMcpTransport_instances, "m", _JadxMcpTransport_fail).call(_this, cause instanceof Error ? cause : new Error(String(cause)));
            }
        });
    }
    /** Acquires exactly one protocol process after the SDK installs callbacks. */
    JadxMcpTransport.prototype.start = function () {
        if (__classPrivateFieldGet(this, _JadxMcpTransport_started, "f") || __classPrivateFieldGet(this, _JadxMcpTransport_closed, "f"))
            throw new Error("JADX transport cannot be restarted");
        __classPrivateFieldSet(this, _JadxMcpTransport_started, true, "f");
        __classPrivateFieldSet(this, _JadxMcpTransport_starting, __classPrivateFieldGet(this, _JadxMcpTransport_instances, "m", _JadxMcpTransport_acquire).call(this), "f");
        return __classPrivateFieldGet(this, _JadxMcpTransport_starting, "f");
    };
    /** Writes SDK-serialized messages and observes stream backpressure. */
    JadxMcpTransport.prototype.send = function (message) {
        return __awaiter(this, void 0, void 0, function () {
            var input;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        input = (_a = __classPrivateFieldGet(this, _JadxMcpTransport_spawned, "f")) === null || _a === void 0 ? void 0 : _a.process.stdin;
                        if (__classPrivateFieldGet(this, _JadxMcpTransport_closed, "f") || input === undefined || input === null)
                            throw new Error("JADX protocol process is not writable");
                        return [4 /*yield*/, new Promise(function (resolve, reject) {
                                input.write((0, client_1.serializeMessage)(message), function (cause) {
                                    return cause === null || cause === undefined ? resolve() : reject(cause);
                                });
                            })];
                    case 1:
                        _b.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Verifies owned process exit before declaring the transport closed. */
    JadxMcpTransport.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _JadxMcpTransport_closePromise, (_a = __classPrivateFieldGet(this, _JadxMcpTransport_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _JadxMcpTransport_instances, "m", _JadxMcpTransport_stop).call(this).catch(function (cause) {
            __classPrivateFieldSet(_this, _JadxMcpTransport_closePromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _JadxMcpTransport_closePromise, "f");
    };
    /** Captured provider stderr without persisting inherited environment values. */
    JadxMcpTransport.prototype.diagnostics = function () {
        var _a, _b;
        return (_b = (_a = __classPrivateFieldGet(this, _JadxMcpTransport_supervisor, "f")) === null || _a === void 0 ? void 0 : _a.snapshot().stderr.text) !== null && _b !== void 0 ? _b : "";
    };
    /** Whether the retained startup/operation diagnostics lost bytes. */
    JadxMcpTransport.prototype.diagnosticsTruncated = function () {
        var _a, _b;
        return (_b = (_a = __classPrivateFieldGet(this, _JadxMcpTransport_supervisor, "f")) === null || _a === void 0 ? void 0 : _a.snapshot().diagnosticTruncated) !== null && _b !== void 0 ? _b : false;
    };
    /** Preserve the failed protocol/resource constraint after the SDK closes requests. */
    JadxMcpTransport.prototype.failureReason = function () {
        return __classPrivateFieldGet(this, _JadxMcpTransport_failure, "f");
    };
    /** Scope both the byte budget and diagnostic retention to the next serialized request. */
    JadxMcpTransport.prototype.beginOperation = function () {
        var _a;
        __classPrivateFieldSet(this, _JadxMcpTransport_bytes, 0, "f");
        (_a = __classPrivateFieldGet(this, _JadxMcpTransport_supervisor, "f")) === null || _a === void 0 ? void 0 : _a.resetOutput();
    };
    return JadxMcpTransport;
}());
exports.JadxMcpTransport = JadxMcpTransport;
_JadxMcpTransport_spawned = new WeakMap(), _JadxMcpTransport_supervisor = new WeakMap(), _JadxMcpTransport_frameBuffer = new WeakMap(), _JadxMcpTransport_frameLength = new WeakMap(), _JadxMcpTransport_bytes = new WeakMap(), _JadxMcpTransport_started = new WeakMap(), _JadxMcpTransport_closed = new WeakMap(), _JadxMcpTransport_closePromise = new WeakMap(), _JadxMcpTransport_starting = new WeakMap(), _JadxMcpTransport_failure = new WeakMap(), _JadxMcpTransport_error = new WeakMap(), _JadxMcpTransport_exit = new WeakMap(), _JadxMcpTransport_countStderr = new WeakMap(), _JadxMcpTransport_read = new WeakMap(), _JadxMcpTransport_instances = new WeakSet(), _JadxMcpTransport_acquire = function _JadxMcpTransport_acquire() {
    return __awaiter(this, void 0, void 0, function () {
        var spawned;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, this.launcher(__assign(__assign({}, this.options), { runId: this.runId, stdin: "pipe" }))];
                case 1:
                    spawned = _c.sent();
                    __classPrivateFieldSet(this, _JadxMcpTransport_spawned, spawned, "f");
                    __classPrivateFieldSet(this, _JadxMcpTransport_supervisor, new ProviderProcess_js_1.ProviderProcessSupervisor(__assign(__assign({}, spawned), { ownsProcessLifetime: true, cleanup: (_a = spawned.cleanup) !== null && _a !== void 0 ? _a : (function () { return (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(spawned.ownership); }) }), { captureStdout: false }), "f");
                    if (spawned.process.stdin === undefined ||
                        spawned.process.stdin === null ||
                        spawned.process.stdout === null)
                        throw new Error("JADX launcher did not supply protocol stdin/stdout");
                    spawned.process.stdout.on("data", __classPrivateFieldGet(this, _JadxMcpTransport_read, "f"));
                    (_b = spawned.process.stderr) === null || _b === void 0 ? void 0 : _b.on("data", __classPrivateFieldGet(this, _JadxMcpTransport_countStderr, "f"));
                    spawned.process.on("error", __classPrivateFieldGet(this, _JadxMcpTransport_error, "f"));
                    spawned.process.once("exit", __classPrivateFieldGet(this, _JadxMcpTransport_exit, "f"));
                    spawned.process.stdin.on("error", __classPrivateFieldGet(this, _JadxMcpTransport_error, "f"));
                    if (__classPrivateFieldGet(this, _JadxMcpTransport_closed, "f"))
                        throw new Error("JADX transport closed during startup");
                    return [2 /*return*/];
            }
        });
    });
}, _JadxMcpTransport_stop = function _JadxMcpTransport_stop() {
    return __awaiter(this, void 0, void 0, function () {
        var process, input, inputClosed, stopped;
        var _a, _b, _c, _d, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    __classPrivateFieldSet(this, _JadxMcpTransport_closed, true, "f");
                    __classPrivateFieldSet(this, _JadxMcpTransport_frameBuffer, Buffer.alloc(0), "f");
                    __classPrivateFieldSet(this, _JadxMcpTransport_frameLength, 0, "f");
                    // A cancellation may race acquisition. Join it before inspecting ownership.
                    return [4 /*yield*/, ((_a = __classPrivateFieldGet(this, _JadxMcpTransport_starting, "f")) === null || _a === void 0 ? void 0 : _a.catch(function () { return undefined; }))];
                case 1:
                    // A cancellation may race acquisition. Join it before inspecting ownership.
                    _g.sent();
                    process = (_b = __classPrivateFieldGet(this, _JadxMcpTransport_spawned, "f")) === null || _b === void 0 ? void 0 : _b.process;
                    (_c = process === null || process === void 0 ? void 0 : process.stdout) === null || _c === void 0 ? void 0 : _c.off("data", __classPrivateFieldGet(this, _JadxMcpTransport_read, "f"));
                    (_d = process === null || process === void 0 ? void 0 : process.stderr) === null || _d === void 0 ? void 0 : _d.off("data", __classPrivateFieldGet(this, _JadxMcpTransport_countStderr, "f"));
                    process === null || process === void 0 ? void 0 : process.off("error", __classPrivateFieldGet(this, _JadxMcpTransport_error, "f"));
                    process === null || process === void 0 ? void 0 : process.off("exit", __classPrivateFieldGet(this, _JadxMcpTransport_exit, "f"));
                    input = process === null || process === void 0 ? void 0 : process.stdin;
                    inputClosed = input === undefined || input === null
                        ? undefined
                        : (0, promises_1.finished)(input, { readable: false, cleanup: true }).catch(function () { return undefined; });
                    return [4 /*yield*/, ((_e = __classPrivateFieldGet(this, _JadxMcpTransport_supervisor, "f")) === null || _e === void 0 ? void 0 : _e.stop())];
                case 2:
                    stopped = _g.sent();
                    input === null || input === void 0 ? void 0 : input.destroy();
                    return [4 /*yield*/, inputClosed];
                case 3:
                    _g.sent();
                    input === null || input === void 0 ? void 0 : input.off("error", __classPrivateFieldGet(this, _JadxMcpTransport_error, "f"));
                    (_f = this.onclose) === null || _f === void 0 ? void 0 : _f.call(this);
                    if ((stopped === null || stopped === void 0 ? void 0 : stopped.status) === "incomplete")
                        throw new providerCleanupError_js_1.ProviderCleanupError("jadx", [this.runId], {
                            reason: stopped.reason,
                            stderr: this.diagnostics(),
                        });
                    return [2 /*return*/];
            }
        });
    });
}, _JadxMcpTransport_appendFrame = function _JadxMcpTransport_appendFrame(fragment, frameBytes) {
    if (frameBytes > __classPrivateFieldGet(this, _JadxMcpTransport_frameBuffer, "f").length) {
        var capacity = Math.min(MAX_FRAME_BYTES, Math.max(frameBytes, __classPrivateFieldGet(this, _JadxMcpTransport_frameBuffer, "f").length * 2, 1));
        var grown = Buffer.allocUnsafe(capacity);
        __classPrivateFieldGet(this, _JadxMcpTransport_frameBuffer, "f").copy(grown, 0, 0, __classPrivateFieldGet(this, _JadxMcpTransport_frameLength, "f"));
        __classPrivateFieldSet(this, _JadxMcpTransport_frameBuffer, grown, "f");
    }
    fragment.copy(__classPrivateFieldGet(this, _JadxMcpTransport_frameBuffer, "f"), __classPrivateFieldGet(this, _JadxMcpTransport_frameLength, "f"));
    __classPrivateFieldSet(this, _JadxMcpTransport_frameLength, frameBytes, "f");
}, _JadxMcpTransport_fail = function _JadxMcpTransport_fail(error) {
    var _this = this;
    var _a, _b;
    __classPrivateFieldSet(this, _JadxMcpTransport_failure, (_a = __classPrivateFieldGet(this, _JadxMcpTransport_failure, "f")) !== null && _a !== void 0 ? _a : error.message, "f");
    (_b = this.onerror) === null || _b === void 0 ? void 0 : _b.call(this, error);
    // Closing immediately rejects the SDK's outstanding request. The owner
    // awaits close again and retains a cleanup failure in the returned Result.
    void this.close().catch(function (cause) { var _a; return (_a = _this.onerror) === null || _a === void 0 ? void 0 : _a.call(_this, cause instanceof Error ? cause : new Error(String(cause))); });
};
