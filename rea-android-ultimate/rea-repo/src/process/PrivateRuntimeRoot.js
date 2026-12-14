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
var _PrivateRuntimeRoot_closePromise;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrivateRuntimeRoot = exports.privateRuntimeRootCapability = void 0;
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var WindowsPrivateRuntime_js_1 = require("../windows/WindowsPrivateRuntime.js");
var PrivateRuntimeRootUnavailableError_js_1 = require("./PrivateRuntimeRootUnavailableError.js");
var WindowsAuthority_js_1 = require("./WindowsAuthority.js");
/** Report whether this process can establish a private runtime root. */
var privateRuntimeRootCapability = function (platform) {
    if (platform === void 0) { platform = process.platform; }
    return platform === "win32"
        ? (0, WindowsAuthority_js_1.windowsNativeCapabilities)(platform).private_runtime_dacl
        : { available: true, reason: null, proof: "posix-mkdtemp-owner-only" };
};
exports.privateRuntimeRootCapability = privateRuntimeRootCapability;
/**
 * Owns a private temporary runtime root and removes it idempotently.
 *
 * Protocol adapters decide what belongs inside the directory; this primitive
 * establishes a private filesystem boundary on POSIX and deterministic cleanup.
 * Windows privacy requires the separately verified native DACL boundary.
 */
var PrivateRuntimeRoot = /** @class */ (function () {
    function PrivateRuntimeRoot(path, windowsRuntime) {
        this.path = path;
        this.windowsRuntime = windowsRuntime;
        _PrivateRuntimeRoot_closePromise.set(this, void 0);
    }
    /** Allocate a new private runtime root without performing protocol work. */
    PrivateRuntimeRoot.create = function () {
        return __awaiter(this, arguments, void 0, function (options) {
            var platform, capability, runtime, path;
            var _a, _b, _c, _d, _e;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        platform = (_a = options.platform) !== null && _a !== void 0 ? _a : process.platform;
                        capability = (0, exports.privateRuntimeRootCapability)(platform);
                        if (!capability.available)
                            throw new PrivateRuntimeRootUnavailableError_js_1.PrivateRuntimeRootUnavailableError(capability.reason, {
                                retryable: capability.retryable === true,
                            });
                        if (platform === "win32") {
                            runtime = WindowsPrivateRuntime_js_1.WindowsPrivateRuntime.create((_b = options.parent) !== null && _b !== void 0 ? _b : (0, node_os_1.tmpdir)(), (_c = options.prefix) !== null && _c !== void 0 ? _c : "rea-provider-");
                            return [2 /*return*/, new PrivateRuntimeRoot(runtime.observation.path, runtime)];
                        }
                        return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)((_d = options.parent) !== null && _d !== void 0 ? _d : (0, node_os_1.tmpdir)(), (_e = options.prefix) !== null && _e !== void 0 ? _e : "rea-provider-"))];
                    case 1:
                        path = _f.sent();
                        // POSIX mkdtemp establishes owner-only access atomically. Return its owner
                        // without a fallible permission rewrite and rollback after allocation.
                        return [2 /*return*/, new PrivateRuntimeRoot(path)];
                }
            });
        });
    };
    /**
     * Remove the runtime root; concurrent callers share one attempt. A failed
     * attempt is not cached, so a later close retries the removal.
     */
    PrivateRuntimeRoot.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _PrivateRuntimeRoot_closePromise, (_a = __classPrivateFieldGet(this, _PrivateRuntimeRoot_closePromise, "f")) !== null && _a !== void 0 ? _a : (this.windowsRuntime === undefined
            ? (0, promises_1.rm)(this.path, { recursive: true, force: true })
            : Promise.resolve().then(function () { var _a; return (_a = _this.windowsRuntime) === null || _a === void 0 ? void 0 : _a.close(); })).catch(function (cause) {
            __classPrivateFieldSet(_this, _PrivateRuntimeRoot_closePromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _PrivateRuntimeRoot_closePromise, "f");
    };
    return PrivateRuntimeRoot;
}());
exports.PrivateRuntimeRoot = PrivateRuntimeRoot;
_PrivateRuntimeRoot_closePromise = new WeakMap();
