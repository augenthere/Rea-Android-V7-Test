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
var _WindowsJadxWorkspaceRoot_instances, _WindowsJadxWorkspaceRoot_failure, _WindowsJadxWorkspaceRoot_child, _WindowsJadxWorkspaceRoot_exit, _WindowsJadxWorkspaceRoot_diagnostics, _WindowsJadxWorkspaceRoot_closing, _WindowsJadxWorkspaceRoot_closePromise, _WindowsJadxWorkspaceRoot_finish;
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJadxWorkspaceRoot = void 0;
var node_child_process_1 = require("node:child_process");
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var zod_1 = require("zod");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
/** Match the native owner's ordinary spelling only for extended local drive paths. */
var localDrivePath = function (path) {
    return path.replace(/^\\\\\?\\(?=[A-Za-z]:\\)/u, "");
};
var guardianSource = (0, node_url_1.fileURLToPath)(new URL("../../scripts/rea-android-workspace-guardian.mjs", import.meta.url));
var readySchema = zod_1.z.strictObject({
    path: zod_1.z.string(),
    volumeSerial: zod_1.z.string().regex(/^[a-f0-9]{16}$/u),
    fileId: zod_1.z.string().regex(/^[a-f0-9]{32}$/u),
    privateDacl: zod_1.z.literal(true),
});
var boundedWait = function (promise, milliseconds, label) { return __awaiter(void 0, void 0, void 0, function () {
    var timer;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, , 2, 3]);
                return [4 /*yield*/, Promise.race([
                        promise,
                        new Promise(function (_resolve, reject) {
                            timer = setTimeout(function () { return reject(new Error(label)); }, milliseconds);
                        }),
                    ])];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                clearTimeout(timer);
                return [7 /*endfinally*/];
            case 3: return [2 /*return*/];
        }
    });
}); };
/** A detached guardian retains native cleanup ownership without keeping its caller alive. */
var releaseGuardianReferences = function (child) {
    child.stdin.destroy();
    child.stdout.destroy();
    child.stderr.destroy();
    child.unref();
};
var WindowsJadxWorkspaceRoot = /** @class */ (function () {
    function WindowsJadxWorkspaceRoot(path, child, exit, diagnostics) {
        var _this = this;
        _WindowsJadxWorkspaceRoot_instances.add(this);
        this.path = path;
        _WindowsJadxWorkspaceRoot_failure.set(this, new AbortController());
        this.failureSignal = __classPrivateFieldGet(this, _WindowsJadxWorkspaceRoot_failure, "f").signal;
        _WindowsJadxWorkspaceRoot_child.set(this, void 0);
        _WindowsJadxWorkspaceRoot_exit.set(this, void 0);
        _WindowsJadxWorkspaceRoot_diagnostics.set(this, void 0);
        _WindowsJadxWorkspaceRoot_closing.set(this, false);
        _WindowsJadxWorkspaceRoot_closePromise.set(this, void 0);
        __classPrivateFieldSet(this, _WindowsJadxWorkspaceRoot_child, child, "f");
        __classPrivateFieldSet(this, _WindowsJadxWorkspaceRoot_exit, exit, "f");
        __classPrivateFieldSet(this, _WindowsJadxWorkspaceRoot_diagnostics, diagnostics, "f");
        void __classPrivateFieldGet(this, _WindowsJadxWorkspaceRoot_exit, "f").then(function (result) {
            var _a, _b, _c, _d;
            if (!__classPrivateFieldGet(_this, _WindowsJadxWorkspaceRoot_closing, "f"))
                __classPrivateFieldGet(_this, _WindowsJadxWorkspaceRoot_failure, "f").abort(new Error("Android workspace guardian exited before cleanup: ".concat((_d = (_c = (_b = (_a = result.error) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : result.code) !== null && _c !== void 0 ? _c : result.signal) !== null && _d !== void 0 ? _d : "unknown")));
        });
    }
    WindowsJadxWorkspaceRoot.create = function () {
        return __awaiter(this, void 0, void 0, function () {
            var parent, child, diagnostics, exit, ready, line, observation, cause_1, cleanupFailure_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        parent = (0, node_os_1.tmpdir)();
                        child = (0, node_child_process_1.spawn)(process.execPath, [guardianSource, parent], {
                            detached: true,
                            windowsHide: true,
                            stdio: ["pipe", "pipe", "pipe"],
                            env: {
                                SystemRoot: process.env.SystemRoot,
                                WINDIR: process.env.WINDIR,
                                TEMP: parent,
                                TMP: parent,
                            },
                        });
                        diagnostics = "";
                        child.stderr.on("data", function (chunk) {
                            diagnostics = (diagnostics + chunk.toString()).slice(-8192);
                        });
                        exit = new Promise(function (resolve) {
                            child.once("error", function (error) {
                                return resolve({ code: null, signal: null, error: error });
                            });
                            child.once("close", function (code, signal) { return resolve({ code: code, signal: signal }); });
                        });
                        ready = new Promise(function (resolve, reject) {
                            var frame = "";
                            child.stdout.on("data", function (chunk) {
                                frame += chunk.toString();
                                if (frame.length > 4096) {
                                    reject(new Error("Android workspace guardian readiness exceeded 4 KiB"));
                                    return;
                                }
                                var end = frame.indexOf("\n");
                                if (end !== -1)
                                    resolve(frame.slice(0, end));
                            });
                            child.stdout.once("error", reject);
                        });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 9]);
                        return [4 /*yield*/, boundedWait(Promise.race([
                                ready,
                                exit.then(function (result) {
                                    var _a, _b, _c, _d;
                                    throw new Error("Android workspace guardian exited during startup: ".concat((_d = (_c = (_b = (_a = result.error) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : result.code) !== null && _c !== void 0 ? _c : result.signal) !== null && _d !== void 0 ? _d : "unknown", "; ").concat(diagnostics));
                                }),
                            ]), 15000, "Android workspace guardian startup timed out")];
                    case 2:
                        line = _a.sent();
                        observation = readySchema.parse(JSON.parse(line));
                        if (node_path_1.win32.dirname(localDrivePath(observation.path)).toLowerCase() !==
                            localDrivePath(node_path_1.win32.resolve(parent)).toLowerCase() ||
                            !/^rea-android-[a-f0-9]{32}$/u.test(node_path_1.win32.basename(observation.path)))
                            throw new Error("Android workspace guardian returned an unexpected root");
                        child.stdout.resume();
                        return [2 /*return*/, new WindowsJadxWorkspaceRoot(observation.path, child, exit, function () { return diagnostics; })];
                    case 3:
                        cause_1 = _a.sent();
                        if (!child.stdin.destroyed)
                            child.stdin.end();
                        _a.label = 4;
                    case 4:
                        _a.trys.push([4, 6, 7, 8]);
                        return [4 /*yield*/, boundedWait(exit, 30000, "Android workspace guardian did not settle after startup failure")];
                    case 5:
                        _a.sent();
                        return [3 /*break*/, 8];
                    case 6:
                        cleanupFailure_1 = _a.sent();
                        throw new AggregateError([cause_1, cleanupFailure_1], "Android workspace guardian startup and cleanup failed");
                    case 7:
                        releaseGuardianReferences(child);
                        return [7 /*endfinally*/];
                    case 8: throw cause_1;
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    WindowsJadxWorkspaceRoot.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _WindowsJadxWorkspaceRoot_closing, true, "f");
        __classPrivateFieldSet(this, _WindowsJadxWorkspaceRoot_closePromise, (_a = __classPrivateFieldGet(this, _WindowsJadxWorkspaceRoot_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _WindowsJadxWorkspaceRoot_instances, "m", _WindowsJadxWorkspaceRoot_finish).call(this).catch(function (cause) {
            __classPrivateFieldSet(_this, _WindowsJadxWorkspaceRoot_closePromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _WindowsJadxWorkspaceRoot_closePromise, "f");
    };
    return WindowsJadxWorkspaceRoot;
}());
_WindowsJadxWorkspaceRoot_failure = new WeakMap(), _WindowsJadxWorkspaceRoot_child = new WeakMap(), _WindowsJadxWorkspaceRoot_exit = new WeakMap(), _WindowsJadxWorkspaceRoot_diagnostics = new WeakMap(), _WindowsJadxWorkspaceRoot_closing = new WeakMap(), _WindowsJadxWorkspaceRoot_closePromise = new WeakMap(), _WindowsJadxWorkspaceRoot_instances = new WeakSet(), _WindowsJadxWorkspaceRoot_finish = function _WindowsJadxWorkspaceRoot_finish() {
    return __awaiter(this, void 0, void 0, function () {
        var result, cause_2, cause_3;
        var _a, _b, _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    if (!__classPrivateFieldGet(this, _WindowsJadxWorkspaceRoot_child, "f").stdin.destroyed)
                        __classPrivateFieldGet(this, _WindowsJadxWorkspaceRoot_child, "f").stdin.end();
                    _e.label = 1;
                case 1:
                    _e.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, boundedWait(__classPrivateFieldGet(this, _WindowsJadxWorkspaceRoot_exit, "f"), 120000, "Android workspace guardian cleanup timed out for ".concat(this.path))];
                case 2:
                    result = _e.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_2 = _e.sent();
                    releaseGuardianReferences(__classPrivateFieldGet(this, _WindowsJadxWorkspaceRoot_child, "f"));
                    throw cause_2;
                case 4:
                    if (result.error !== undefined || result.code !== 0)
                        throw new Error("Android workspace guardian cleanup failed for ".concat(this.path, ": ").concat((_d = (_c = (_b = (_a = result.error) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : result.code) !== null && _c !== void 0 ? _c : result.signal) !== null && _d !== void 0 ? _d : "unknown", "; ").concat(__classPrivateFieldGet(this, _WindowsJadxWorkspaceRoot_diagnostics, "f").call(this)));
                    _e.label = 5;
                case 5:
                    _e.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, (0, promises_1.lstat)(this.path)];
                case 6:
                    _e.sent();
                    return [3 /*break*/, 8];
                case 7:
                    cause_3 = _e.sent();
                    if (cause_3 instanceof Error && "code" in cause_3 && cause_3.code === "ENOENT")
                        return [2 /*return*/];
                    throw cause_3;
                case 8: throw new Error("Android workspace guardian exited but retained ".concat(this.path));
            }
        });
    });
};
/** POSIX retains its in-process root; Windows keeps a detached native owner. */
var createJadxWorkspaceRoot = function () {
    return process.platform === "win32"
        ? WindowsJadxWorkspaceRoot.create()
        : PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-android-" });
};
exports.createJadxWorkspaceRoot = createJadxWorkspaceRoot;
