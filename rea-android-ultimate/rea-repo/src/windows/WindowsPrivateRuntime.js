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
var _WindowsPrivateRuntime_instances, _WindowsPrivateRuntime_pending, _WindowsPrivateRuntime_closed, _WindowsPrivateRuntime_closePromise, _WindowsPrivateRuntime_remove, _WindowsPrivateRuntime_closeRuntime;
Object.defineProperty(exports, "__esModule", { value: true });
exports.readWindowsPrivateRuntimeFile = exports.windowsPrivateRuntime = exports.WindowsPrivateRuntime = exports.WindowsSnapshotCancelledError = void 0;
var node_path_1 = require("node:path");
var promises_1 = require("node:timers/promises");
var zod_1 = require("zod");
var PrivateRuntimeRootUnavailableError_js_1 = require("../process/PrivateRuntimeRootUnavailableError.js");
var WindowsNativeLoader_js_1 = require("./WindowsNativeLoader.js");
var runtimeSchema = WindowsNativeLoader_js_1.windowsFileIdentitySchema.extend({
    path: zod_1.z.string(),
    handle: WindowsNativeLoader_js_1.windowsHandleSchema,
    privateDacl: zod_1.z.literal(true),
});
var snapshotSchema = zod_1.z.strictObject({
    sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    source: WindowsNativeLoader_js_1.windowsFileIdentitySchema,
    snapshot: WindowsNativeLoader_js_1.windowsFileIdentitySchema,
});
var fileSchema = WindowsNativeLoader_js_1.windowsFileIdentitySchema.extend({
    handle: WindowsNativeLoader_js_1.windowsHandleSchema,
});
var runtimes = new Map();
// Retry only a proven pre-allocation sharing/lock conflict, never opaque text
// or an operation that may already own an unpublished runtime directory.
var transientRuntimeAdmissionSchema = zod_1.z.object({
    code: zod_1.z.literal("ERR_REA_WINDOWS_NATIVE"),
    win32Code: zod_1.z.union([zod_1.z.literal(32), zod_1.z.literal(33)]),
    runtimeAllocation: zod_1.z.literal("not-started"),
});
var transientRuntimeCleanupSchema = zod_1.z.object({
    code: zod_1.z.literal("ERR_REA_WINDOWS_NATIVE"),
    win32Code: zod_1.z.union([zod_1.z.literal(32), zod_1.z.literal(33)]),
});
var snapshotCancellationSchema = zod_1.z.object({
    code: zod_1.z.literal("ERR_REA_WINDOWS_NATIVE"),
    win32Code: zod_1.z.literal(995),
});
/** A native snapshot acknowledged cancellation, with the caller reason retained. */
var WindowsSnapshotCancelledError = /** @class */ (function (_super) {
    __extends(WindowsSnapshotCancelledError, _super);
    function WindowsSnapshotCancelledError(reason, cause) {
        var _this = _super.call(this, "Windows snapshot cancelled", { cause: cause }) || this;
        _this.reason = reason;
        _this.name = "WindowsSnapshotCancelledError";
        return _this;
    }
    return WindowsSnapshotCancelledError;
}(Error));
exports.WindowsSnapshotCancelledError = WindowsSnapshotCancelledError;
var RUNTIME_CLEANUP_ATTEMPTS = 10;
var RUNTIME_CLEANUP_RETRY_DELAY_MS = 100;
/** Retain private DACL and path handles until native recursive cleanup settles. */
var WindowsPrivateRuntime = /** @class */ (function () {
    function WindowsPrivateRuntime(observation, authority) {
        _WindowsPrivateRuntime_instances.add(this);
        this.observation = observation;
        this.authority = authority;
        // One native snapshot can own cancellation for this runtime at a time. A
        // second request throws ERROR_BUSY before #pending or its abort listener is
        // replaced, so aborting a rejected request cannot cancel the accepted copy.
        _WindowsPrivateRuntime_pending.set(this, void 0);
        _WindowsPrivateRuntime_closed.set(this, false);
        _WindowsPrivateRuntime_closePromise.set(this, void 0);
    }
    /** Create a new directory with its private DACL installed at creation. */
    WindowsPrivateRuntime.create = function (parent, prefix) {
        var authority = (0, WindowsNativeLoader_js_1.requireWindowsNativeAuthority)();
        var observed;
        try {
            observed = authority.call("runtime_create", [parent, prefix]);
        }
        catch (cause) {
            if (cause instanceof Error &&
                transientRuntimeAdmissionSchema.safeParse(cause).success)
                throw new PrivateRuntimeRootUnavailableError_js_1.PrivateRuntimeRootUnavailableError(cause.message, {
                    cause: cause,
                    retryable: true,
                });
            throw cause;
        }
        var observation = runtimeSchema.parse(observed);
        var runtime = new WindowsPrivateRuntime(observation, authority);
        runtimes.set(windowsRuntimeIdentityKey(observation), runtime);
        return runtime;
    };
    /** Open a private child directory through retained, verified parent handles. */
    WindowsPrivateRuntime.prototype.mkdir = function (relativePath) {
        this.authority.call("runtime_mkdir", [
            this.observation.handle,
            relativePath,
        ]);
    };
    /** Write a new private file once and retain its immutable handle. */
    WindowsPrivateRuntime.prototype.writeFile = function (relativePath, content) {
        this.authority.call("runtime_write", [
            this.observation.handle,
            relativePath,
            Buffer.from(content),
        ]);
    };
    /** Copy admitted source bytes and digest the bytes actually written. */
    WindowsPrivateRuntime.prototype.snapshot = function (sourcePath, relativePath, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var pending, cancel, _a, _b, cause_1;
            var _this = this;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        pending = Promise.resolve(this.authority.call("runtime_snapshot", [
                            this.observation.handle,
                            sourcePath,
                            relativePath,
                        ]));
                        __classPrivateFieldSet(this, _WindowsPrivateRuntime_pending, pending, "f");
                        cancel = function () {
                            _this.authority.call("runtime_snapshot_cancel", [_this.observation.handle]);
                        };
                        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", cancel, { once: true });
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            cancel();
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 3, 4, 5]);
                        _b = (_a = snapshotSchema).parse;
                        return [4 /*yield*/, pending];
                    case 2: return [2 /*return*/, _b.apply(_a, [_c.sent()])];
                    case 3:
                        cause_1 = _c.sent();
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true &&
                            snapshotCancellationSchema.safeParse(cause_1).success)
                            throw new WindowsSnapshotCancelledError(signal.reason, cause_1);
                        throw cause_1;
                    case 4:
                        signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", cancel);
                        if (__classPrivateFieldGet(this, _WindowsPrivateRuntime_pending, "f") === pending)
                            __classPrivateFieldSet(this, _WindowsPrivateRuntime_pending, undefined, "f");
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    /** Read a private endpoint from an opened file, without re-opening its path. */
    WindowsPrivateRuntime.prototype.readFile = function (relativePath) {
        var file = fileSchema.parse(this.authority.call("runtime_open", [
            this.observation.handle,
            relativePath,
        ]));
        try {
            var chunks = [];
            for (var offset = 0; offset < file.size;) {
                var value = zod_1.z
                    .instanceof(Buffer)
                    .parse(this.authority.call("read", [
                    file.handle,
                    offset,
                    Math.min(65536, file.size - offset),
                ]));
                if (value.length === 0)
                    throw new Error("Private runtime file ended before its observed size");
                offset += value.length;
                chunks.push(value);
            }
            return Buffer.concat(chunks).toString("utf8");
        }
        finally {
            this.authority.call("close", [file.handle]);
        }
    };
    /** Remove owned objects by handle, unlinking reparse entries without traversal. */
    WindowsPrivateRuntime.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _WindowsPrivateRuntime_closePromise, (_a = __classPrivateFieldGet(this, _WindowsPrivateRuntime_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _WindowsPrivateRuntime_instances, "m", _WindowsPrivateRuntime_remove).call(this).catch(function (cause) {
            __classPrivateFieldSet(_this, _WindowsPrivateRuntime_closePromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _WindowsPrivateRuntime_closePromise, "f");
    };
    return WindowsPrivateRuntime;
}());
exports.WindowsPrivateRuntime = WindowsPrivateRuntime;
_WindowsPrivateRuntime_pending = new WeakMap(), _WindowsPrivateRuntime_closed = new WeakMap(), _WindowsPrivateRuntime_closePromise = new WeakMap(), _WindowsPrivateRuntime_instances = new WeakSet(), _WindowsPrivateRuntime_remove = function _WindowsPrivateRuntime_remove() {
    return __awaiter(this, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _WindowsPrivateRuntime_closed, "f"))
                        return [2 /*return*/];
                    if (__classPrivateFieldGet(this, _WindowsPrivateRuntime_pending, "f") !== undefined)
                        this.authority.call("runtime_snapshot_cancel", [this.observation.handle]);
                    return [4 /*yield*/, ((_a = __classPrivateFieldGet(this, _WindowsPrivateRuntime_pending, "f")) === null || _a === void 0 ? void 0 : _a.catch(function () { return undefined; }))];
                case 1:
                    _b.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _WindowsPrivateRuntime_instances, "m", _WindowsPrivateRuntime_closeRuntime).call(this)];
                case 2:
                    _b.sent();
                    __classPrivateFieldSet(this, _WindowsPrivateRuntime_closed, true, "f");
                    runtimes.delete(windowsRuntimeIdentityKey(this.observation));
                    return [2 /*return*/];
            }
        });
    });
}, _WindowsPrivateRuntime_closeRuntime = function _WindowsPrivateRuntime_closeRuntime() {
    return __awaiter(this, void 0, void 0, function () {
        var attempt, cause_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    attempt = 1;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 2, , 4]);
                    this.authority.call("runtime_close", [this.observation.handle]);
                    return [2 /*return*/];
                case 2:
                    cause_2 = _a.sent();
                    if (attempt >= RUNTIME_CLEANUP_ATTEMPTS ||
                        !transientRuntimeCleanupSchema.safeParse(cause_2).success)
                        throw cause_2;
                    // Native cleanup retains the same owned root and permits only another
                    // close after a failed walk. Retry that owner operation briefly when
                    // Windows reports a sharing/lock conflict; other errors remain final.
                    return [4 /*yield*/, (0, promises_1.setTimeout)(RUNTIME_CLEANUP_RETRY_DELAY_MS)];
                case 3:
                    // Native cleanup retains the same owned root and permits only another
                    // close after a failed walk. Retry that owner operation briefly when
                    // Windows reports a sharing/lock conflict; other errors remain final.
                    _a.sent();
                    return [3 /*break*/, 4];
                case 4:
                    attempt++;
                    return [3 /*break*/, 1];
                case 5: return [2 /*return*/];
            }
        });
    });
};
/** File id returned by the OS. Path spelling is not part of the lease key. */
var windowsRuntimeIdentityKey = function (identity) { return "".concat(identity.volumeSerial, ":").concat(identity.fileId); };
/**
 * Select an already-owned runtime. Only the observed `path` or `finalPath`
 * matches, character for character. A case variant fails closed.
 */
var windowsPrivateRuntime = function (rootPath) {
    var matches = __spreadArray([], runtimes.values(), true).filter(function (runtime) {
        return runtime.observation.finalPath === rootPath ||
            runtime.observation.path === rootPath;
    });
    var runtime = matches[0];
    if (matches.length !== 1 || runtime === undefined)
        throw new Error("No native private runtime owns ".concat(rootPath));
    return runtime;
};
exports.windowsPrivateRuntime = windowsPrivateRuntime;
/** Read a runtime endpoint using the lease that owns its parent directory. */
var readWindowsPrivateRuntimeFile = function (path) {
    var parent = node_path_1.win32.dirname(path);
    return (0, exports.windowsPrivateRuntime)(parent).readFile(node_path_1.win32.basename(path));
};
exports.readWindowsPrivateRuntimeFile = readWindowsPrivateRuntimeFile;
