"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _WindowsOwnedProcess_instances, _WindowsOwnedProcess_handle, _WindowsOwnedProcess_authority, _WindowsOwnedProcess_settled, _WindowsOwnedProcess_settle, _WindowsOwnedProcess_closed, _WindowsOwnedProcess_failure, _WindowsOwnedProcess_timer, _WindowsOwnedProcess_blockedWake, _WindowsOwnedProcess_blockedOutput, _WindowsOwnedProcess_unreferenced, _WindowsOwnedProcess_cleanup, _WindowsOwnedProcess_memoryLimitBytes, _WindowsOwnedProcess_memoryLimitReached, _WindowsOwnedProcess_peakJobMemoryBytes, _WindowsOwnedProcess_outputIncomplete, _WindowsOwnedProcess_writeInput, _WindowsOwnedProcess_stop, _WindowsOwnedProcess_schedule, _WindowsOwnedProcess_scheduleBlockedWake, _WindowsOwnedProcess_clearBlockedWake, _WindowsOwnedProcess_unblockOutput, _WindowsOwnedProcess_discardBlockedOutput, _WindowsOwnedProcess_poll, _WindowsOwnedProcess_writeOutput, _WindowsOwnedProcess_release;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WindowsOwnedProcess = exports.quoteWindowsProcessArgument = void 0;
var node_events_1 = require("node:events");
var node_stream_1 = require("node:stream");
var zod_1 = require("zod");
var WindowsNativeLoader_js_1 = require("./WindowsNativeLoader.js");
var launchSchema = zod_1.z.strictObject({
    pid: zod_1.z.number().int().positive().max(4294967295),
    handle: WindowsNativeLoader_js_1.windowsHandleSchema,
    jobAssigned: zod_1.z.literal(true),
    killOnOwnerClose: zod_1.z.literal(true),
});
var pollSchema = zod_1.z.strictObject({
    stdout: zod_1.z.instanceof(Buffer),
    stderr: zod_1.z.instanceof(Buffer),
    stdoutEnded: zod_1.z.boolean(),
    stderrEnded: zod_1.z.boolean(),
    exitCode: zod_1.z.number().int().nonnegative().max(4294967295).nullable(),
    activeProcesses: zod_1.z.number().int().nonnegative(),
});
// A commit-limited job reports its applied limit at launch and its
// notification state on every poll; an unlimited job reports neither.
var limitedPollSchema = pollSchema.extend({
    memoryLimitReached: zod_1.z.boolean(),
    peakJobMemoryBytes: zod_1.z
        .number()
        .int()
        .nonnegative()
        .max(Number.MAX_SAFE_INTEGER),
});
/** Encode one ordinary Windows argv token using the CRT backslash rules. */
var quoteWindowsProcessArgument = function (value) {
    if (value.includes("\0"))
        throw new TypeError("Windows process argument contains NUL");
    return "\"".concat(value.replace(/(\\*)"/gu, '$1$1\\"').replace(/(\\+)$/u, "$1$1"), "\"");
};
exports.quoteWindowsProcessArgument = quoteWindowsProcessArgument;
/** Process events and streams backed by a retained native Job Object. */
var WindowsOwnedProcess = /** @class */ (function (_super) {
    __extends(WindowsOwnedProcess, _super);
    function WindowsOwnedProcess(command, arguments_, cwd, environment, verbatim, options) {
        if (options === void 0) { options = {}; }
        var _a;
        var _this = _super.call(this) || this;
        _WindowsOwnedProcess_instances.add(_this);
        _this.stdout = new node_stream_1.PassThrough();
        _this.stderr = new node_stream_1.PassThrough();
        _this.signalCode = null;
        _this.exitCode = null;
        _WindowsOwnedProcess_handle.set(_this, void 0);
        _WindowsOwnedProcess_authority.set(_this, void 0);
        _WindowsOwnedProcess_settled.set(_this, void 0);
        _WindowsOwnedProcess_settle.set(_this, void 0);
        _WindowsOwnedProcess_closed.set(_this, false);
        _WindowsOwnedProcess_failure.set(_this, void 0);
        _WindowsOwnedProcess_timer.set(_this, void 0);
        _WindowsOwnedProcess_blockedWake.set(_this, void 0);
        _WindowsOwnedProcess_blockedOutput.set(_this, new Set());
        _WindowsOwnedProcess_unreferenced.set(_this, false);
        _WindowsOwnedProcess_cleanup.set(_this, void 0);
        _WindowsOwnedProcess_memoryLimitBytes.set(_this, void 0);
        _WindowsOwnedProcess_memoryLimitReached.set(_this, false);
        _WindowsOwnedProcess_peakJobMemoryBytes.set(_this, void 0);
        _WindowsOwnedProcess_outputIncomplete.set(_this, false);
        var protocolStdin = options.protocolStdin === true;
        __classPrivateFieldSet(_this, _WindowsOwnedProcess_memoryLimitBytes, options.memoryLimitBytes, "f");
        __classPrivateFieldSet(_this, _WindowsOwnedProcess_authority, (_a = options.authority) !== null && _a !== void 0 ? _a : (0, WindowsNativeLoader_js_1.requireWindowsNativeAuthority)(), "f");
        if (protocolStdin && __classPrivateFieldGet(_this, _WindowsOwnedProcess_authority, "f").inspection.protocolStdin !== true)
            throw new Error("The bundled Windows native artifact does not support owned protocol stdin; use a matching current Windows x64 REA package.");
        // A requested limit is never dropped: an artifact without the control
        // refuses the launch instead of starting an unlimited process.
        if (__classPrivateFieldGet(_this, _WindowsOwnedProcess_memoryLimitBytes, "f") !== undefined &&
            __classPrivateFieldGet(_this, _WindowsOwnedProcess_authority, "f").inspection.jobMemoryLimit !== true)
            throw new Error("The bundled Windows native artifact does not support Job Object memory limits; use a matching current Windows x64 REA package.");
        var entries = Object.entries(environment)
            .filter(function (entry) { return entry[1] !== undefined; })
            .map(function (_a) {
            var key = _a[0], value = _a[1];
            return "".concat(key, "=").concat(value);
        });
        var line = __spreadArray([
            // cmd.exe parses its own command line rather than the CRT argv rules;
            // its executable token must match the native drive-path representation.
            (0, exports.quoteWindowsProcessArgument)(command.replaceAll("/", "\\"))
        ], arguments_.map(function (value) {
            return verbatim ? value : (0, exports.quoteWindowsProcessArgument)(value);
        }), true).join(" ");
        // Earlier artifacts accept only 4 or 5 arguments; keep that shape unless
        // a commit limit is requested.
        var controls = protocolStdin ? [true] : [];
        if (__classPrivateFieldGet(_this, _WindowsOwnedProcess_memoryLimitBytes, "f") !== undefined)
            controls = [protocolStdin, __classPrivateFieldGet(_this, _WindowsOwnedProcess_memoryLimitBytes, "f")];
        var spawned = __classPrivateFieldGet(_this, _WindowsOwnedProcess_authority, "f").call("process_spawn", __spreadArray([
            command,
            line,
            cwd !== null && cwd !== void 0 ? cwd : "",
            entries
        ], controls, true));
        var launched = __classPrivateFieldGet(_this, _WindowsOwnedProcess_memoryLimitBytes, "f") === undefined
            ? launchSchema.parse(spawned)
            : launchSchema
                .extend({ jobMemoryLimitBytes: zod_1.z.literal(__classPrivateFieldGet(_this, _WindowsOwnedProcess_memoryLimitBytes, "f")) })
                .parse(spawned);
        _this.pid = launched.pid;
        __classPrivateFieldSet(_this, _WindowsOwnedProcess_handle, launched.handle, "f");
        _this.stdin = protocolStdin
            ? new node_stream_1.Writable({
                write: function (chunk, _encoding, callback) {
                    void __classPrivateFieldGet(_this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_writeInput).call(_this, chunk).then(function () { return callback(); }, function (cause) {
                        return callback(cause instanceof Error ? cause : new Error(String(cause)));
                    });
                },
                final: function (callback) {
                    try {
                        __classPrivateFieldGet(_this, _WindowsOwnedProcess_authority, "f").call("process_stdin_close", [__classPrivateFieldGet(_this, _WindowsOwnedProcess_handle, "f")]);
                        callback();
                    }
                    catch (cause) {
                        callback(cause instanceof Error ? cause : new Error(String(cause)));
                    }
                },
                destroy: function (cause, callback) {
                    try {
                        if (!__classPrivateFieldGet(_this, _WindowsOwnedProcess_closed, "f"))
                            __classPrivateFieldGet(_this, _WindowsOwnedProcess_authority, "f").call("process_stdin_close", [__classPrivateFieldGet(_this, _WindowsOwnedProcess_handle, "f")]);
                        callback(cause);
                    }
                    catch (failure) {
                        callback(failure instanceof Error ? failure : new Error(String(failure)));
                    }
                },
            })
            : null;
        __classPrivateFieldSet(_this, _WindowsOwnedProcess_settled, new Promise(function (resolve) {
            __classPrivateFieldSet(_this, _WindowsOwnedProcess_settle, resolve, "f");
        }), "f");
        __classPrivateFieldGet(_this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_schedule).call(_this);
        return _this;
    }
    Object.defineProperty(WindowsOwnedProcess.prototype, "memoryLimitReached", {
        /** Whether the job reported reaching its commit limit; sticky once observed. */
        get: function () {
            return __classPrivateFieldGet(this, _WindowsOwnedProcess_memoryLimitReached, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(WindowsOwnedProcess.prototype, "peakJobMemoryBytes", {
        /** Latest observed peak job commit; undefined for an unlimited job. */
        get: function () {
            return __classPrivateFieldGet(this, _WindowsOwnedProcess_peakJobMemoryBytes, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(WindowsOwnedProcess.prototype, "outputIncomplete", {
        /** True when cleanup destroyed a backpressured stream before all output was observed. */
        get: function () {
            return __classPrivateFieldGet(this, _WindowsOwnedProcess_outputIncomplete, "f");
        },
        enumerable: false,
        configurable: true
    });
    /** Terminate the retained job, never a PID supplied by another caller. */
    WindowsOwnedProcess.prototype.kill = function (signal) {
        if (signal === 0)
            return (!__classPrivateFieldGet(this, _WindowsOwnedProcess_closed, "f") &&
                zod_1.z
                    .number()
                    .parse(__classPrivateFieldGet(this, _WindowsOwnedProcess_authority, "f").call("process_alive", [__classPrivateFieldGet(this, _WindowsOwnedProcess_handle, "f")])) > 0);
        return __classPrivateFieldGet(this, _WindowsOwnedProcess_closed, "f")
            ? false
            : zod_1.z
                .boolean()
                .parse(__classPrivateFieldGet(this, _WindowsOwnedProcess_authority, "f").call("process_terminate", [__classPrivateFieldGet(this, _WindowsOwnedProcess_handle, "f")]));
    };
    /** Terminate and verify that the entire job has settled before releasing it. */
    WindowsOwnedProcess.prototype.cleanup = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _WindowsOwnedProcess_cleanup, (_a = __classPrivateFieldGet(this, _WindowsOwnedProcess_cleanup, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_stop).call(this).then(function (result) {
            if (!result.cleaned)
                __classPrivateFieldSet(_this, _WindowsOwnedProcess_cleanup, undefined, "f");
            return result;
        }), "f");
        return __classPrivateFieldGet(this, _WindowsOwnedProcess_cleanup, "f");
    };
    /** Release event-loop references so unsettled jobs do not prevent host exit. */
    WindowsOwnedProcess.prototype.unref = function () {
        var _a, _b;
        __classPrivateFieldSet(this, _WindowsOwnedProcess_unreferenced, true, "f");
        (_a = __classPrivateFieldGet(this, _WindowsOwnedProcess_timer, "f")) === null || _a === void 0 ? void 0 : _a.unref();
        (_b = __classPrivateFieldGet(this, _WindowsOwnedProcess_blockedWake, "f")) === null || _b === void 0 ? void 0 : _b.unref();
    };
    /** Restore event-loop references when retrying process lifecycle observation. */
    WindowsOwnedProcess.prototype.ref = function () {
        var _a, _b;
        __classPrivateFieldSet(this, _WindowsOwnedProcess_unreferenced, false, "f");
        (_a = __classPrivateFieldGet(this, _WindowsOwnedProcess_timer, "f")) === null || _a === void 0 ? void 0 : _a.ref();
        (_b = __classPrivateFieldGet(this, _WindowsOwnedProcess_blockedWake, "f")) === null || _b === void 0 ? void 0 : _b.ref();
    };
    return WindowsOwnedProcess;
}(node_events_1.EventEmitter));
exports.WindowsOwnedProcess = WindowsOwnedProcess;
_WindowsOwnedProcess_handle = new WeakMap(), _WindowsOwnedProcess_authority = new WeakMap(), _WindowsOwnedProcess_settled = new WeakMap(), _WindowsOwnedProcess_settle = new WeakMap(), _WindowsOwnedProcess_closed = new WeakMap(), _WindowsOwnedProcess_failure = new WeakMap(), _WindowsOwnedProcess_timer = new WeakMap(), _WindowsOwnedProcess_blockedWake = new WeakMap(), _WindowsOwnedProcess_blockedOutput = new WeakMap(), _WindowsOwnedProcess_unreferenced = new WeakMap(), _WindowsOwnedProcess_cleanup = new WeakMap(), _WindowsOwnedProcess_memoryLimitBytes = new WeakMap(), _WindowsOwnedProcess_memoryLimitReached = new WeakMap(), _WindowsOwnedProcess_peakJobMemoryBytes = new WeakMap(), _WindowsOwnedProcess_outputIncomplete = new WeakMap(), _WindowsOwnedProcess_instances = new WeakSet(), _WindowsOwnedProcess_writeInput = function _WindowsOwnedProcess_writeInput(chunk) {
    return __awaiter(this, void 0, void 0, function () {
        var bytes, written, _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    bytes = zod_1.z.instanceof(Buffer).parse(chunk);
                    _b = (_a = zod_1.z
                        .number()
                        .int()
                        .nonnegative()
                        .max(Number.MAX_SAFE_INTEGER))
                        .parse;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _WindowsOwnedProcess_authority, "f").call("process_stdin_write", [
                            __classPrivateFieldGet(this, _WindowsOwnedProcess_handle, "f"),
                            bytes,
                        ])];
                case 1:
                    written = _b.apply(_a, [_c.sent()]);
                    if (written !== bytes.length)
                        throw new Error("Owned Windows input write did not preserve all requested bytes");
                    return [2 /*return*/];
            }
        });
    });
}, _WindowsOwnedProcess_stop = function _WindowsOwnedProcess_stop() {
    return __awaiter(this, void 0, void 0, function () {
        var timer, signaled, settled, cause_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_closed, "f"))
                        return [2 /*return*/, { cleaned: true, signaled: false }];
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, 4, 5]);
                    signaled = this.kill();
                    __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_discardBlockedOutput).call(this);
                    __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_schedule).call(this);
                    return [4 /*yield*/, Promise.race([
                            __classPrivateFieldGet(this, _WindowsOwnedProcess_settled, "f").then(function () { return true; }),
                            new Promise(function (resolve) {
                                timer = setTimeout(function () { return resolve(false); }, 5000);
                            }),
                        ])];
                case 2:
                    settled = _b.sent();
                    return [2 /*return*/, settled
                            ? { cleaned: true, signaled: signaled }
                            : {
                                cleaned: false,
                                reason: (_a = __classPrivateFieldGet(this, _WindowsOwnedProcess_failure, "f")) !== null && _a !== void 0 ? _a : "Windows Job Object did not settle within the cleanup deadline",
                            }];
                case 3:
                    cause_1 = _b.sent();
                    return [2 /*return*/, {
                            cleaned: false,
                            reason: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                        }];
                case 4:
                    if (timer !== undefined)
                        clearTimeout(timer);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _WindowsOwnedProcess_schedule = function _WindowsOwnedProcess_schedule(delay) {
    var _this = this;
    if (delay === void 0) { delay = 25; }
    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_closed, "f") ||
        __classPrivateFieldGet(this, _WindowsOwnedProcess_timer, "f") !== undefined ||
        __classPrivateFieldGet(this, _WindowsOwnedProcess_blockedOutput, "f").size > 0)
        return;
    __classPrivateFieldSet(this, _WindowsOwnedProcess_timer, setTimeout(function () { return __classPrivateFieldGet(_this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_poll).call(_this); }, delay), "f");
    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_unreferenced, "f"))
        __classPrivateFieldGet(this, _WindowsOwnedProcess_timer, "f").unref();
}, _WindowsOwnedProcess_scheduleBlockedWake = function _WindowsOwnedProcess_scheduleBlockedWake() {
    var _this = this;
    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_closed, "f") ||
        __classPrivateFieldGet(this, _WindowsOwnedProcess_blockedOutput, "f").size === 0 ||
        __classPrivateFieldGet(this, _WindowsOwnedProcess_blockedWake, "f") !== undefined)
        return;
    __classPrivateFieldSet(this, _WindowsOwnedProcess_blockedWake, setTimeout(function () {
        __classPrivateFieldSet(_this, _WindowsOwnedProcess_blockedWake, undefined, "f");
        __classPrivateFieldGet(_this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_scheduleBlockedWake).call(_this);
    }, 1000), "f");
    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_unreferenced, "f"))
        __classPrivateFieldGet(this, _WindowsOwnedProcess_blockedWake, "f").unref();
}, _WindowsOwnedProcess_clearBlockedWake = function _WindowsOwnedProcess_clearBlockedWake() {
    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_blockedWake, "f") !== undefined)
        clearTimeout(__classPrivateFieldGet(this, _WindowsOwnedProcess_blockedWake, "f"));
    __classPrivateFieldSet(this, _WindowsOwnedProcess_blockedWake, undefined, "f");
}, _WindowsOwnedProcess_unblockOutput = function _WindowsOwnedProcess_unblockOutput(stream) {
    if (stream.destroyed)
        __classPrivateFieldSet(this, _WindowsOwnedProcess_outputIncomplete, true, "f");
    __classPrivateFieldGet(this, _WindowsOwnedProcess_blockedOutput, "f").delete(stream);
    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_blockedOutput, "f").size === 0)
        __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_clearBlockedWake).call(this);
    __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_schedule).call(this, 0);
}, _WindowsOwnedProcess_discardBlockedOutput = function _WindowsOwnedProcess_discardBlockedOutput() {
    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_blockedOutput, "f").size > 0)
        __classPrivateFieldSet(this, _WindowsOwnedProcess_outputIncomplete, true, "f");
    for (var _i = 0, _a = __classPrivateFieldGet(this, _WindowsOwnedProcess_blockedOutput, "f"); _i < _a.length; _i++) {
        var stream = _a[_i];
        stream.destroy();
    }
    __classPrivateFieldGet(this, _WindowsOwnedProcess_blockedOutput, "f").clear();
    __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_clearBlockedWake).call(this);
}, _WindowsOwnedProcess_poll = function _WindowsOwnedProcess_poll() {
    __classPrivateFieldSet(this, _WindowsOwnedProcess_timer, undefined, "f");
    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_closed, "f"))
        return;
    try {
        var observed = __classPrivateFieldGet(this, _WindowsOwnedProcess_authority, "f").call("process_poll", [
            __classPrivateFieldGet(this, _WindowsOwnedProcess_handle, "f"),
        ]);
        var state = void 0;
        if (__classPrivateFieldGet(this, _WindowsOwnedProcess_memoryLimitBytes, "f") === undefined)
            state = pollSchema.parse(observed);
        else {
            var limited = limitedPollSchema.parse(observed);
            // Recorded before exit is emitted, so exit listeners observe it.
            __classPrivateFieldSet(this, _WindowsOwnedProcess_memoryLimitReached, __classPrivateFieldGet(this, _WindowsOwnedProcess_memoryLimitReached, "f") || limited.memoryLimitReached, "f");
            __classPrivateFieldSet(this, _WindowsOwnedProcess_peakJobMemoryBytes, limited.peakJobMemoryBytes, "f");
            state = limited;
        }
        __classPrivateFieldSet(this, _WindowsOwnedProcess_failure, undefined, "f");
        // Stop native reads while either consumer is backpressured. A slower
        // cadence still accumulates unbounded unread output in the parent heap.
        var idle = state.stdout.length === 0 && state.stderr.length === 0;
        __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_writeOutput).call(this, this.stdout, state.stdout);
        __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_writeOutput).call(this, this.stderr, state.stderr);
        if (state.exitCode !== null && this.exitCode === null) {
            this.exitCode = state.exitCode;
            this.emit("exit", state.exitCode, null);
        }
        if (state.exitCode !== null &&
            state.stdoutEnded &&
            state.stderrEnded &&
            state.activeProcesses === 0) {
            __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_release).call(this);
        }
        else
            __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_schedule).call(this, idle ? 25 : 0);
    }
    catch (cause) {
        var failure = cause instanceof Error ? cause : new Error(String(cause));
        __classPrivateFieldSet(this, _WindowsOwnedProcess_failure, failure.message, "f");
        // Native lifecycle failures belong to the error/cleanup channels, never
        // the captured stderr observation produced by the child itself.
        if (this.listenerCount("error") > 0)
            this.emit("error", failure);
        // Retain the original job so explicit cleanup can retry its observation.
    }
}, _WindowsOwnedProcess_writeOutput = function _WindowsOwnedProcess_writeOutput(stream, bytes) {
    var _this = this;
    if (bytes.length === 0 || stream.writableEnded)
        return;
    if (stream.destroyed) {
        __classPrivateFieldSet(this, _WindowsOwnedProcess_outputIncomplete, true, "f");
        return;
    }
    if (stream.write(bytes))
        return;
    __classPrivateFieldGet(this, _WindowsOwnedProcess_blockedOutput, "f").add(stream);
    var unblock = function () {
        stream.off("drain", unblock);
        stream.off("close", unblock);
        __classPrivateFieldGet(_this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_unblockOutput).call(_this, stream);
    };
    stream.once("drain", unblock);
    stream.once("close", unblock);
    __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_scheduleBlockedWake).call(this);
}, _WindowsOwnedProcess_release = function _WindowsOwnedProcess_release() {
    var _a, _b;
    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_closed, "f"))
        return;
    if (__classPrivateFieldGet(this, _WindowsOwnedProcess_timer, "f") !== undefined)
        clearTimeout(__classPrivateFieldGet(this, _WindowsOwnedProcess_timer, "f"));
    __classPrivateFieldGet(this, _WindowsOwnedProcess_instances, "m", _WindowsOwnedProcess_clearBlockedWake).call(this);
    (_a = this.stdin) === null || _a === void 0 ? void 0 : _a.destroy();
    if (!this.stdout.destroyed)
        this.stdout.end();
    if (!this.stderr.destroyed)
        this.stderr.end();
    // End local streams before releasing the native handle. If release fails,
    // the retained job can be retried without leaving output streams open.
    __classPrivateFieldGet(this, _WindowsOwnedProcess_authority, "f").call("process_close", [__classPrivateFieldGet(this, _WindowsOwnedProcess_handle, "f")]);
    __classPrivateFieldSet(this, _WindowsOwnedProcess_closed, true, "f");
    (_b = __classPrivateFieldGet(this, _WindowsOwnedProcess_settle, "f")) === null || _b === void 0 ? void 0 : _b.call(this);
    this.emit("close", this.exitCode, null);
};
