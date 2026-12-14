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
var _FridaInstrumentationManager_instances, _FridaInstrumentationManager_sessions, _FridaInstrumentationManager_pendingStartups, _FridaInstrumentationManager_sessionQueues, _FridaInstrumentationManager_sessionClosures, _FridaInstrumentationManager_remoteDevices, _FridaInstrumentationManager_remoteQueues, _FridaInstrumentationManager_deviceManagerLoader, _FridaInstrumentationManager_deviceManager, _FridaInstrumentationManager_deviceManagerLoading, _FridaInstrumentationManager_availabilityFailure, _FridaInstrumentationManager_operations, _FridaInstrumentationManager_closing, _FridaInstrumentationManager_closeAllPromise, _FridaInstrumentationManager_listDevices, _FridaInstrumentationManager_listProcesses, _FridaInstrumentationManager_startSession, _FridaInstrumentationManager_loadScript, _FridaInstrumentationManager_resumeSession, _FridaInstrumentationManager_unloadScript, _FridaInstrumentationManager_releaseScript, _FridaInstrumentationManager_closeSession, _FridaInstrumentationManager_closeAll, _FridaInstrumentationManager_cleanupStartup, _FridaInstrumentationManager_releaseManagedRemote, _FridaInstrumentationManager_withOperation, _FridaInstrumentationManager_withSessionLock, _FridaInstrumentationManager_recordMessage, _FridaInstrumentationManager_getDeviceManager, _FridaInstrumentationManager_selectDevice, _FridaInstrumentationManager_retainRemote, _FridaInstrumentationManager_releaseRemote, _FridaInstrumentationManager_withRemoteLock, _MessageFifo_items, _MessageFifo_head;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FridaInstrumentationManager = exports.FRIDA_PROVIDER_IDENTITY = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var FridaInstrumentationPort_js_1 = require("../application/frida/FridaInstrumentationPort.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var fridaInputErrors_js_1 = require("../application/frida/fridaInputErrors.js");
var MAX_SESSION_CAPTURE_BYTES = 16 * 1024 * 1024;
var MAX_MESSAGE_METADATA_BYTES = 128 * 1024;
var MAX_MESSAGE_TYPE_BYTES = 4 * 1024;
var MAX_MESSAGE_TEXT_BYTES = 32 * 1024;
// Bound the in-memory object graph as well as its serialized JSON byte size.
var MAX_CAPTURE_JSON_NODES = 250000;
var MAX_BINARY_MESSAGE_BYTES = Math.floor(((MAX_SESSION_CAPTURE_BYTES - 1024 * 1024) * 3) / 4);
var DEVICE_LOOKUP_TIMEOUT_MS = 1000;
exports.FRIDA_PROVIDER_IDENTITY = {
    id: "frida",
    name: "Frida",
    version: null,
};
/** Owns Frida sessions and their scripts without owning target process lifetime. */
var FridaInstrumentationManager = /** @class */ (function () {
    function FridaInstrumentationManager(options) {
        if (options === void 0) { options = {}; }
        var _this = this;
        var _a;
        _FridaInstrumentationManager_instances.add(this);
        _FridaInstrumentationManager_sessions.set(this, new Map());
        _FridaInstrumentationManager_pendingStartups.set(this, new Set());
        _FridaInstrumentationManager_sessionQueues.set(this, new Map());
        _FridaInstrumentationManager_sessionClosures.set(this, new Map());
        _FridaInstrumentationManager_remoteDevices.set(this, new Map());
        _FridaInstrumentationManager_remoteQueues.set(this, new Map());
        _FridaInstrumentationManager_deviceManagerLoader.set(this, void 0);
        _FridaInstrumentationManager_deviceManager.set(this, void 0);
        _FridaInstrumentationManager_deviceManagerLoading.set(this, void 0);
        _FridaInstrumentationManager_availabilityFailure.set(this, void 0);
        _FridaInstrumentationManager_operations.set(this, new Set());
        _FridaInstrumentationManager_closing.set(this, false);
        _FridaInstrumentationManager_closeAllPromise.set(this, void 0);
        __classPrivateFieldSet(this, _FridaInstrumentationManager_deviceManager, options.deviceManager, "f");
        __classPrivateFieldSet(this, _FridaInstrumentationManager_deviceManagerLoader, (_a = options.deviceManagerLoader) !== null && _a !== void 0 ? _a : (function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("frida"); })];
                case 1: return [2 /*return*/, (_a.sent()).getDeviceManager()];
            }
        }); }); }), "f");
    }
    FridaInstrumentationManager.prototype.availabilityFailure = function () {
        return __classPrivateFieldGet(this, _FridaInstrumentationManager_availabilityFailure, "f");
    };
    FridaInstrumentationManager.prototype.listDevices = function (remote) {
        var _this = this;
        return __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withOperation).call(this, "list_frida_devices", function () {
            return __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_listDevices).call(_this, remote);
        });
    };
    FridaInstrumentationManager.prototype.listProcesses = function (selector) {
        var _this = this;
        return __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withOperation).call(this, "list_frida_processes", function () {
            return __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_listProcesses).call(_this, selector);
        });
    };
    FridaInstrumentationManager.prototype.startSession = function (input) {
        var _this = this;
        return __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withOperation).call(this, "start_frida_session", function () {
            return __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_startSession).call(_this, input);
        });
    };
    FridaInstrumentationManager.prototype.loadScript = function (sessionId, source, signal) {
        var _this = this;
        return __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withOperation).call(this, "load_frida_script", function () {
            return __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withSessionLock).call(_this, sessionId, function () {
                return __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_loadScript).call(_this, sessionId, source, signal);
            });
        }, signal);
    };
    FridaInstrumentationManager.prototype.resumeSession = function (sessionId, signal) {
        var _this = this;
        return __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withOperation).call(this, "resume_frida_session", function () {
            return __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withSessionLock).call(_this, sessionId, function () {
                return (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    ? Promise.resolve((0, result_js_1.err)(cancelledOperation("resume_frida_session", signal)))
                    : __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_resumeSession).call(_this, sessionId);
            });
        }, signal);
    };
    FridaInstrumentationManager.prototype.unloadScript = function (sessionId, scriptId, signal) {
        var _this = this;
        return __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withOperation).call(this, "unload_frida_script", function () {
            return __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withSessionLock).call(_this, sessionId, function () {
                return (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    ? Promise.resolve((0, result_js_1.err)(cancelledOperation("unload_frida_script", signal)))
                    : __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_unloadScript).call(_this, sessionId, scriptId);
            });
        }, signal);
    };
    FridaInstrumentationManager.prototype.status = function (sessionId) {
        var managed = __classPrivateFieldGet(this, _FridaInstrumentationManager_sessions, "f").get(sessionId);
        if (managed === undefined)
            return undefined;
        return __assign(__assign({}, sessionObservation(managed)), { targetResumeObserved: managed.targetResumeObserved, scripts: __spreadArray([], managed.scripts.values(), true).map(function (_a) {
                var id = _a.id, name = _a.name;
                return ({
                    scriptId: id,
                    name: name,
                });
            }), messages: managed.messages
                .toArray()
                .map(function (_a) {
                var observation = _a.observation;
                return observation;
            }), messagesTruncated: managed.messagesTruncated });
    };
    FridaInstrumentationManager.prototype.closeSession = function (sessionId) {
        var _this = this;
        var pending = __classPrivateFieldGet(this, _FridaInstrumentationManager_sessionClosures, "f").get(sessionId);
        if (pending !== undefined)
            return pending;
        var closing = __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withSessionLock).call(this, sessionId, function () {
            return __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_closeSession).call(_this, sessionId);
        });
        __classPrivateFieldGet(this, _FridaInstrumentationManager_sessionClosures, "f").set(sessionId, closing);
        var clear = function () {
            if (__classPrivateFieldGet(_this, _FridaInstrumentationManager_sessionClosures, "f").get(sessionId) === closing)
                __classPrivateFieldGet(_this, _FridaInstrumentationManager_sessionClosures, "f").delete(sessionId);
        };
        void closing.then(clear, clear);
        return closing;
    };
    FridaInstrumentationManager.prototype.closeAll = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _FridaInstrumentationManager_closing, true, "f");
        __classPrivateFieldSet(this, _FridaInstrumentationManager_closeAllPromise, (_a = __classPrivateFieldGet(this, _FridaInstrumentationManager_closeAllPromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_closeAll).call(this).catch(function (cause) {
            __classPrivateFieldSet(_this, _FridaInstrumentationManager_closeAllPromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _FridaInstrumentationManager_closeAllPromise, "f");
    };
    return FridaInstrumentationManager;
}());
exports.FridaInstrumentationManager = FridaInstrumentationManager;
_FridaInstrumentationManager_sessions = new WeakMap(), _FridaInstrumentationManager_pendingStartups = new WeakMap(), _FridaInstrumentationManager_sessionQueues = new WeakMap(), _FridaInstrumentationManager_sessionClosures = new WeakMap(), _FridaInstrumentationManager_remoteDevices = new WeakMap(), _FridaInstrumentationManager_remoteQueues = new WeakMap(), _FridaInstrumentationManager_deviceManagerLoader = new WeakMap(), _FridaInstrumentationManager_deviceManager = new WeakMap(), _FridaInstrumentationManager_deviceManagerLoading = new WeakMap(), _FridaInstrumentationManager_availabilityFailure = new WeakMap(), _FridaInstrumentationManager_operations = new WeakMap(), _FridaInstrumentationManager_closing = new WeakMap(), _FridaInstrumentationManager_closeAllPromise = new WeakMap(), _FridaInstrumentationManager_instances = new WeakSet(), _FridaInstrumentationManager_listDevices = function _FridaInstrumentationManager_listDevices(remote) {
    return __awaiter(this, void 0, void 0, function () {
        var manager, remoteHeld, devices, cleanupError, cause_1, cause_2, cleanupError, cleanupCause_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    remoteHeld = false;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 10, , 15]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_getDeviceManager).call(this)];
                case 2:
                    manager = _a.sent();
                    if (!(remote !== undefined)) return [3 /*break*/, 4];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_retainRemote).call(this, manager, remote)];
                case 3:
                    _a.sent();
                    remoteHeld = true;
                    _a.label = 4;
                case 4: return [4 /*yield*/, manager.enumerateDevices()];
                case 5:
                    devices = _a.sent();
                    cleanupError = null;
                    if (!(manager !== undefined && remoteHeld && remote !== undefined)) return [3 /*break*/, 9];
                    _a.label = 6;
                case 6:
                    _a.trys.push([6, 8, , 9]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseRemote).call(this, manager, remote.address)];
                case 7:
                    _a.sent();
                    remoteHeld = false;
                    return [3 /*break*/, 9];
                case 8:
                    cause_1 = _a.sent();
                    cleanupError = sanitizeError(cause_1, remote);
                    return [3 /*break*/, 9];
                case 9: return [2 /*return*/, (0, result_js_1.ok)({
                        devices: devices.map(function (device) { return ({
                            deviceId: device.id,
                            name: device.name,
                            type: device.type,
                        }); }),
                        cleanupError: cleanupError,
                    })];
                case 10:
                    cause_2 = _a.sent();
                    cleanupError = void 0;
                    if (!(manager !== undefined && remoteHeld && remote !== undefined)) return [3 /*break*/, 14];
                    _a.label = 11;
                case 11:
                    _a.trys.push([11, 13, , 14]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseRemote).call(this, manager, remote.address)];
                case 12:
                    _a.sent();
                    return [3 /*break*/, 14];
                case 13:
                    cleanupCause_1 = _a.sent();
                    cleanupError = sanitizeError(cleanupCause_1, remote);
                    return [3 /*break*/, 14];
                case 14: return [2 /*return*/, (0, result_js_1.err)(providerError("list_frida_devices", cause_2, remote, cleanupError))];
                case 15: return [2 /*return*/];
            }
        });
    });
}, _FridaInstrumentationManager_listProcesses = function _FridaInstrumentationManager_listProcesses(selector) {
    return __awaiter(this, void 0, void 0, function () {
        var manager, remoteHeld, device, processes, cleanupError, cause_3, cause_4, cleanupError, cleanupCause_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    remoteHeld = false;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 9, , 14]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_getDeviceManager).call(this)];
                case 2:
                    manager = _a.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_selectDevice).call(this, manager, selector)];
                case 3:
                    device = _a.sent();
                    remoteHeld = selector.remote !== undefined;
                    return [4 /*yield*/, device.enumerateProcesses()];
                case 4:
                    processes = _a.sent();
                    cleanupError = null;
                    if (!(remoteHeld && selector.remote !== undefined)) return [3 /*break*/, 8];
                    _a.label = 5;
                case 5:
                    _a.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseRemote).call(this, manager, selector.remote.address)];
                case 6:
                    _a.sent();
                    remoteHeld = false;
                    return [3 /*break*/, 8];
                case 7:
                    cause_3 = _a.sent();
                    cleanupError = sanitizeError(cause_3, selector.remote);
                    return [3 /*break*/, 8];
                case 8: return [2 /*return*/, (0, result_js_1.ok)({
                        deviceId: device.id,
                        processes: processes.map(function (process) { return ({
                            pid: process.pid,
                            name: process.name,
                            identifier: null,
                        }); }),
                        cleanupError: cleanupError,
                    })];
                case 9:
                    cause_4 = _a.sent();
                    cleanupError = void 0;
                    if (!(manager !== undefined &&
                        remoteHeld &&
                        selector.remote !== undefined)) return [3 /*break*/, 13];
                    _a.label = 10;
                case 10:
                    _a.trys.push([10, 12, , 13]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseRemote).call(this, manager, selector.remote.address)];
                case 11:
                    _a.sent();
                    return [3 /*break*/, 13];
                case 12:
                    cleanupCause_2 = _a.sent();
                    cleanupError = sanitizeError(cleanupCause_2, selector.remote);
                    return [3 /*break*/, 13];
                case 13: return [2 /*return*/, (0, result_js_1.err)(providerError("list_frida_processes", cause_4, selector.remote, cleanupError))];
                case 14: return [2 /*return*/];
            }
        });
    });
}, _FridaInstrumentationManager_startSession = function _FridaInstrumentationManager_startSession(input) {
    return __awaiter(this, void 0, void 0, function () {
        var manager, device, remoteHeld, spawnedPid, session, pid, target, process_1, _a, id, managed_1, cause_5, cleanupFailures, pending;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    remoteHeld = false;
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 12, , 15]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_getDeviceManager).call(this)];
                case 2:
                    manager = _b.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_selectDevice).call(this, manager, input)];
                case 3:
                    device = _b.sent();
                    remoteHeld = input.remote !== undefined;
                    pid = void 0;
                    target = void 0;
                    if (!(input.mode === "attach")) return [3 /*break*/, 8];
                    pid = input.pid;
                    target = "pid ".concat(pid);
                    _b.label = 4;
                case 4:
                    _b.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, device.getProcessByPid(pid)];
                case 5:
                    process_1 = _b.sent();
                    target = "".concat(process_1.name, " (pid ").concat(pid, ")");
                    return [3 /*break*/, 7];
                case 6:
                    _a = _b.sent();
                    return [3 /*break*/, 7];
                case 7: return [3 /*break*/, 10];
                case 8: return [4 /*yield*/, device.spawn(input.program, input.argv === undefined
                        ? undefined
                        : { argv: __spreadArray([input.program], input.argv, true) })];
                case 9:
                    pid = _b.sent();
                    spawnedPid = pid;
                    target = input.program;
                    _b.label = 10;
                case 10: return [4 /*yield*/, device.attach(pid)];
                case 11:
                    session = _b.sent();
                    id = (0, node_crypto_1.randomUUID)();
                    managed_1 = {
                        id: id,
                        device: device,
                        deviceManager: manager,
                        remote: input.remote,
                        remoteReferenceHeld: remoteHeld,
                        remoteRemovalPending: false,
                        session: session,
                        target: target,
                        pid: pid,
                        mode: input.mode,
                        scripts: new Map(),
                        messages: new MessageFifo(),
                        messagesByScript: new Map(),
                        state: input.mode === "spawn" ? "paused" : "running",
                        targetResumeObserved: false,
                        resumeAfterDetachPending: false,
                        capturedBytes: 0,
                        messagesTruncated: false,
                        truncatedScripts: new Set(),
                    };
                    session.detached.connect(function () {
                        managed_1.state = "detached";
                    });
                    // A target can exit while metadata lookup/attach is pending, before
                    // Frida installs this listener. Subscribe first, then reconcile the
                    // current provider state so an already-emitted detach is not lost.
                    if (session.isDetached())
                        managed_1.state = "detached";
                    __classPrivateFieldGet(this, _FridaInstrumentationManager_sessions, "f").set(id, managed_1);
                    return [2 /*return*/, (0, result_js_1.ok)(sessionObservation(managed_1))];
                case 12:
                    cause_5 = _b.sent();
                    cleanupFailures = [];
                    if (!(manager !== undefined &&
                        device !== undefined &&
                        (spawnedPid !== undefined || session !== undefined || remoteHeld))) return [3 /*break*/, 14];
                    pending = {
                        id: (0, node_crypto_1.randomUUID)(),
                        device: device,
                        deviceManager: manager,
                        remote: input.remote,
                        remoteReferenceHeld: remoteHeld,
                        remoteRemovalPending: false,
                        spawnedPid: spawnedPid,
                        session: session,
                    };
                    // Keep the original provider handles until every acquired resource is
                    // released, including failures before a session can be registered.
                    __classPrivateFieldGet(this, _FridaInstrumentationManager_pendingStartups, "f").add(pending);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_cleanupStartup).call(this, pending)];
                case 13:
                    cleanupFailures = _b.sent();
                    _b.label = 14;
                case 14: return [2 /*return*/, (0, result_js_1.err)(providerError("start_frida_session", cause_5, input.remote, cleanupFailures.join("; ") || undefined))];
                case 15: return [2 /*return*/];
            }
        });
    });
}, _FridaInstrumentationManager_loadScript = function _FridaInstrumentationManager_loadScript(sessionId, source, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var managed, scriptSource, _a, cause_6, sourcePath, sourceSha256, scriptId, scriptName, nativeScript, onMessage, entry, observation, cleanupReason, cause_7, entry, cleanupReason, _b;
        var _this = this;
        var _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(cancelledOperation("load_frida_script", signal))];
                    managed = __classPrivateFieldGet(this, _FridaInstrumentationManager_sessions, "f").get(sessionId);
                    if (managed === undefined || managed.state === "detached")
                        return [2 /*return*/, (0, result_js_1.err)((0, fridaInputErrors_js_1.unknownFridaSession)("load_frida_script", sessionId))];
                    _e.label = 1;
                case 1:
                    _e.trys.push([1, 5, , 6]);
                    if (!(source.sourceKind === "inline")) return [3 /*break*/, 2];
                    _a = source.source;
                    return [3 /*break*/, 4];
                case 2: return [4 /*yield*/, (0, promises_1.readFile)(source.path, "utf8")];
                case 3:
                    _a = _e.sent();
                    _e.label = 4;
                case 4:
                    scriptSource = _a;
                    return [3 /*break*/, 6];
                case 5:
                    cause_6 = _e.sent();
                    sourcePath = source.sourceKind === "file" ? source.path : undefined;
                    return [2 /*return*/, (0, result_js_1.err)(cause_6 instanceof Error &&
                            "code" in cause_6 &&
                            (cause_6.code === "EACCES" || cause_6.code === "EPERM")
                            ? new analysisErrorCore_js_1.AnalysisAccessDeniedError("load_frida_script", sourcePath !== null && sourcePath !== void 0 ? sourcePath : "<inline>", cause_6.code, { cause: cause_6 })
                            : new analysisErrorCore_js_1.AnalysisInputError("load_frida_script", { cause: cause_6 }, [
                                {
                                    path: ["path"],
                                    reason: "invalid_value",
                                    message: "Cannot read Frida script file ".concat(sourcePath !== null && sourcePath !== void 0 ? sourcePath : "<inline>", "."),
                                },
                            ]))];
                case 6:
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(cancelledOperation("load_frida_script", signal))];
                    sourceSha256 = (0, node_crypto_1.createHash)("sha256")
                        .update(scriptSource)
                        .digest("hex");
                    scriptId = (0, node_crypto_1.randomUUID)();
                    scriptName = "rea-".concat(scriptId);
                    managed.messagesByScript.set(scriptId, new MessageFifo());
                    onMessage = function (message, data) {
                        __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_recordMessage).call(_this, managed, scriptId, message, data);
                    };
                    _e.label = 7;
                case 7:
                    _e.trys.push([7, 13, , 17]);
                    return [4 /*yield*/, managed.session.createScript(scriptSource, {
                            name: scriptName,
                        })];
                case 8:
                    nativeScript = _e.sent();
                    entry = {
                        id: scriptId,
                        name: scriptName,
                        script: nativeScript,
                        onMessage: onMessage,
                        state: "active",
                    };
                    managed.scripts.set(scriptId, entry);
                    nativeScript.message.connect(onMessage);
                    if (!!(signal === null || signal === void 0 ? void 0 : signal.aborted)) return [3 /*break*/, 10];
                    return [4 /*yield*/, nativeScript.load()];
                case 9:
                    _e.sent();
                    _e.label = 10;
                case 10:
                    observation = {
                        scriptId: scriptId,
                        sourceKind: source.sourceKind,
                        sourcePath: source.sourceKind === "file" ? source.path : null,
                        sourceSha256: sourceSha256,
                        messages: (_d = (_c = managed.messagesByScript.get(scriptId)) === null || _c === void 0 ? void 0 : _c.toArray()) !== null && _d !== void 0 ? _d : [],
                        messagesTruncated: managed.truncatedScripts.has(scriptId),
                    };
                    if (!(signal === null || signal === void 0 ? void 0 : signal.aborted)) return [3 /*break*/, 12];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseScript).call(this, managed, entry)];
                case 11:
                    cleanupReason = _e.sent();
                    return [2 /*return*/, (0, result_js_1.err)(new FridaInstrumentationPort_js_1.FridaScriptLoadCancelledError(observation, __assign({ cause: signal.reason }, (cleanupReason === undefined
                            ? {}
                            : {
                                cleanup: {
                                    reason: cleanupReason,
                                    resources: [sessionId, scriptId],
                                },
                            }))))];
                case 12: return [2 /*return*/, (0, result_js_1.ok)(observation)];
                case 13:
                    cause_7 = _e.sent();
                    entry = managed.scripts.get(scriptId);
                    if (!(entry === undefined)) return [3 /*break*/, 14];
                    _b = undefined;
                    return [3 /*break*/, 16];
                case 14: return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseScript).call(this, managed, entry)];
                case 15:
                    _b = _e.sent();
                    _e.label = 16;
                case 16:
                    cleanupReason = _b;
                    managed.messagesByScript.delete(scriptId);
                    return [2 /*return*/, (0, result_js_1.err)(providerError("load_frida_script", cause_7, managed.remote, cleanupReason))];
                case 17: return [2 /*return*/];
            }
        });
    });
}, _FridaInstrumentationManager_resumeSession = function _FridaInstrumentationManager_resumeSession(sessionId) {
    return __awaiter(this, void 0, void 0, function () {
        var managed, pendingScripts, reason, cause_8;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    managed = __classPrivateFieldGet(this, _FridaInstrumentationManager_sessions, "f").get(sessionId);
                    if (managed === undefined || managed.state === "detached")
                        return [2 /*return*/, (0, result_js_1.err)((0, fridaInputErrors_js_1.unknownFridaSession)("resume_frida_session", sessionId))];
                    if (managed.mode !== "spawn" || managed.state !== "paused")
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("frida", "resume_frida_session", "Only a paused process spawned by this session can be resumed."))];
                    pendingScripts = __spreadArray([], managed.scripts.values(), true).filter(function (entry) { return entry.state === "cleanup-pending" && !entry.script.isDestroyed; });
                    if (pendingScripts.length > 0) {
                        reason = "Frida script cleanup is incomplete; unload the retained scripts or close the session before resuming.";
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("frida", "resume_frida_session", reason, {
                                cleanup: {
                                    reason: reason,
                                    resources: pendingScripts.map(function (entry) { return entry.id; }),
                                },
                            }))];
                    }
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, managed.device.resume(managed.pid)];
                case 2:
                    _a.sent();
                    managed.state = "running";
                    managed.targetResumeObserved = true;
                    managed.resumeAfterDetachPending = false;
                    return [2 /*return*/, (0, result_js_1.ok)(null)];
                case 3:
                    cause_8 = _a.sent();
                    return [2 /*return*/, (0, result_js_1.err)(providerError("resume_frida_session", cause_8, managed.remote))];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _FridaInstrumentationManager_unloadScript = function _FridaInstrumentationManager_unloadScript(sessionId, scriptId) {
    return __awaiter(this, void 0, void 0, function () {
        var managed, entry, cleanupReason;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    managed = __classPrivateFieldGet(this, _FridaInstrumentationManager_sessions, "f").get(sessionId);
                    entry = managed === null || managed === void 0 ? void 0 : managed.scripts.get(scriptId);
                    if (managed === undefined)
                        return [2 /*return*/, (0, result_js_1.err)((0, fridaInputErrors_js_1.unknownFridaSession)("unload_frida_script", sessionId))];
                    if (entry === undefined)
                        return [2 /*return*/, (0, result_js_1.err)((0, fridaInputErrors_js_1.unknownFridaScript)("unload_frida_script", scriptId))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseScript).call(this, managed, entry)];
                case 1:
                    cleanupReason = _a.sent();
                    return [2 /*return*/, cleanupReason === undefined
                            ? (0, result_js_1.ok)(null)
                            : (0, result_js_1.err)(providerError("unload_frida_script", new Error(cleanupReason), managed.remote, cleanupReason))];
            }
        });
    });
}, _FridaInstrumentationManager_releaseScript = function _FridaInstrumentationManager_releaseScript(managed_2, entry_1) {
    return __awaiter(this, arguments, void 0, function (managed, entry, parentSessionReleased) {
        var cause_9;
        if (parentSessionReleased === void 0) { parentSessionReleased = false; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (parentSessionReleased || entry.script.isDestroyed)
                        entry.state = "released";
                    if (!(entry.state !== "released")) return [3 /*break*/, 4];
                    entry.state = "cleanup-pending";
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, entry.script.unload()];
                case 2:
                    _a.sent();
                    entry.state = "released";
                    return [3 /*break*/, 4];
                case 3:
                    cause_9 = _a.sent();
                    if (entry.script.isDestroyed)
                        entry.state = "released";
                    else
                        return [2 /*return*/, sanitizeError(cause_9, managed.remote)];
                    return [3 /*break*/, 4];
                case 4:
                    try {
                        entry.script.message.disconnect(entry.onMessage);
                    }
                    catch (cause) {
                        return [2 /*return*/, sanitizeError(cause, managed.remote)];
                    }
                    managed.scripts.delete(entry.id);
                    managed.messagesByScript.delete(entry.id);
                    managed.truncatedScripts.delete(entry.id);
                    return [2 /*return*/, undefined];
            }
        });
    });
}, _FridaInstrumentationManager_closeSession = function _FridaInstrumentationManager_closeSession(sessionId) {
    return __awaiter(this, void 0, void 0, function () {
        var managed, scriptFailures, cleanupFailures, parentSessionReleased, shouldResumePausedSpawn, targetResumeObserved, _i, _a, entry, failure, cause_10, _b, _c, entry, failure, cause_11, failures, failure;
        var _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    managed = __classPrivateFieldGet(this, _FridaInstrumentationManager_sessions, "f").get(sessionId);
                    if (managed === undefined)
                        return [2 /*return*/, (0, result_js_1.err)((0, fridaInputErrors_js_1.unknownFridaSession)("close_frida_session", sessionId))];
                    scriptFailures = new Map();
                    cleanupFailures = [];
                    parentSessionReleased = managed.state === "detached" || managed.session.isDetached();
                    shouldResumePausedSpawn = managed.mode === "spawn" &&
                        ((!parentSessionReleased && managed.state === "paused") ||
                            managed.resumeAfterDetachPending);
                    targetResumeObserved = managed.targetResumeObserved;
                    _i = 0, _a = __spreadArray([], managed.scripts.values(), true);
                    _e.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 4];
                    entry = _a[_i];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseScript).call(this, managed, entry, parentSessionReleased)];
                case 2:
                    failure = _e.sent();
                    if (failure !== undefined)
                        scriptFailures.set(entry.id, failure);
                    _e.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4:
                    _e.trys.push([4, 7, , 8]);
                    if (!!managed.session.isDetached()) return [3 /*break*/, 6];
                    return [4 /*yield*/, managed.session.detach()];
                case 5:
                    _e.sent();
                    _e.label = 6;
                case 6:
                    managed.state = "detached";
                    parentSessionReleased = true;
                    return [3 /*break*/, 8];
                case 7:
                    cause_10 = _e.sent();
                    cleanupFailures.push("Unable to detach Frida session: ".concat(sanitizeError(cause_10, managed.remote)));
                    parentSessionReleased =
                        managed.state === "detached" || managed.session.isDetached();
                    return [3 /*break*/, 8];
                case 8:
                    if (!parentSessionReleased) return [3 /*break*/, 12];
                    _b = 0, _c = __spreadArray([], managed.scripts.values(), true);
                    _e.label = 9;
                case 9:
                    if (!(_b < _c.length)) return [3 /*break*/, 12];
                    entry = _c[_b];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseScript).call(this, managed, entry, true)];
                case 10:
                    failure = _e.sent();
                    if (failure === undefined)
                        scriptFailures.delete(entry.id);
                    else
                        scriptFailures.set(entry.id, failure);
                    _e.label = 11;
                case 11:
                    _b++;
                    return [3 /*break*/, 9];
                case 12:
                    if (!(shouldResumePausedSpawn && managed.scripts.size === 0)) return [3 /*break*/, 16];
                    _e.label = 13;
                case 13:
                    _e.trys.push([13, 15, , 16]);
                    return [4 /*yield*/, managed.device.resume(managed.pid)];
                case 14:
                    _e.sent();
                    managed.state = "running";
                    managed.targetResumeObserved = true;
                    managed.resumeAfterDetachPending = false;
                    targetResumeObserved = true;
                    return [3 /*break*/, 16];
                case 15:
                    cause_11 = _e.sent();
                    managed.resumeAfterDetachPending = true;
                    cleanupFailures.push("Unable to resume spawned target: ".concat(sanitizeError(cause_11, managed.remote)));
                    return [3 /*break*/, 16];
                case 16:
                    failures = __spreadArray(__spreadArray([], scriptFailures.values(), true), cleanupFailures, true);
                    if (!(managed.remote !== undefined &&
                        (managed.remoteReferenceHeld || managed.remoteRemovalPending) &&
                        parentSessionReleased &&
                        managed.scripts.size === 0 &&
                        !managed.resumeAfterDetachPending)) return [3 /*break*/, 18];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseManagedRemote).call(this, managed)];
                case 17:
                    failure = _e.sent();
                    if (failure !== undefined)
                        failures.push(failure);
                    _e.label = 18;
                case 18:
                    if (failures.length > 0)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("frida", "close_frida_session", (_d = failures[0]) !== null && _d !== void 0 ? _d : "Frida session cleanup failed", {
                                cleanup: {
                                    reason: failures.join("; "),
                                    resources: [sessionId],
                                },
                            }))];
                    __classPrivateFieldGet(this, _FridaInstrumentationManager_sessions, "f").delete(sessionId);
                    return [2 /*return*/, (0, result_js_1.ok)({ targetResumeObserved: targetResumeObserved })];
            }
        });
    });
}, _FridaInstrumentationManager_closeAll = function _FridaInstrumentationManager_closeAll() {
    return __awaiter(this, void 0, void 0, function () {
        var startupFailures, results, failures, manager, _i, _a, _b, address, reference, _c;
        var _this = this;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, Promise.allSettled(__classPrivateFieldGet(this, _FridaInstrumentationManager_operations, "f"))];
                case 1:
                    _d.sent();
                    return [4 /*yield*/, Promise.all(__spreadArray([], __classPrivateFieldGet(this, _FridaInstrumentationManager_pendingStartups, "f"), true).map(function (pending) {
                            return __classPrivateFieldGet(_this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_cleanupStartup).call(_this, pending);
                        }))];
                case 2:
                    startupFailures = (_d.sent()).flat();
                    return [4 /*yield*/, Promise.all(__spreadArray([], __classPrivateFieldGet(this, _FridaInstrumentationManager_sessions, "f").keys(), true).map(function (sessionId) {
                            return _this.closeSession(sessionId);
                        }))];
                case 3:
                    results = _d.sent();
                    failures = __spreadArray(__spreadArray([], startupFailures, true), results.flatMap(function (result) { return (result.ok ? [] : [result.error.message]); }), true);
                    manager = __classPrivateFieldGet(this, _FridaInstrumentationManager_deviceManager, "f");
                    if (!(manager !== undefined)) return [3 /*break*/, 9];
                    _i = 0, _a = __classPrivateFieldGet(this, _FridaInstrumentationManager_remoteDevices, "f");
                    _d.label = 4;
                case 4:
                    if (!(_i < _a.length)) return [3 /*break*/, 9];
                    _b = _a[_i], address = _b[0], reference = _b[1];
                    if (reference.references !== 0)
                        return [3 /*break*/, 8];
                    _d.label = 5;
                case 5:
                    _d.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseRemote).call(this, manager, address)];
                case 6:
                    _d.sent();
                    return [3 /*break*/, 8];
                case 7:
                    _c = _d.sent();
                    failures.push("Unable to close remote Frida connection during shutdown");
                    return [3 /*break*/, 8];
                case 8:
                    _i++;
                    return [3 /*break*/, 4];
                case 9:
                    if (failures.length > 0)
                        throw new AggregateError(failures, "Frida session cleanup was incomplete");
                    return [2 /*return*/];
            }
        });
    });
}, _FridaInstrumentationManager_cleanupStartup = function _FridaInstrumentationManager_cleanupStartup(pending) {
    var _this = this;
    return __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withSessionLock).call(this, pending.id, function () { return __awaiter(_this, void 0, void 0, function () {
        var cause_12, cause_13, remoteFailure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!__classPrivateFieldGet(this, _FridaInstrumentationManager_pendingStartups, "f").has(pending))
                        return [2 /*return*/, []];
                    if (!(pending.session !== undefined)) return [3 /*break*/, 5];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 5]);
                    if (!!pending.session.isDetached()) return [3 /*break*/, 3];
                    return [4 /*yield*/, pending.session.detach()];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3:
                    pending.session = undefined;
                    return [3 /*break*/, 5];
                case 4:
                    cause_12 = _a.sent();
                    return [2 /*return*/, [
                            "Unable to detach Frida session: ".concat(sanitizeError(cause_12, pending.remote)),
                        ]];
                case 5:
                    if (!(pending.spawnedPid !== undefined)) return [3 /*break*/, 9];
                    _a.label = 6;
                case 6:
                    _a.trys.push([6, 8, , 9]);
                    return [4 /*yield*/, pending.device.resume(pending.spawnedPid)];
                case 7:
                    _a.sent();
                    pending.spawnedPid = undefined;
                    return [3 /*break*/, 9];
                case 8:
                    cause_13 = _a.sent();
                    return [2 /*return*/, [
                            "Unable to resume spawned target: ".concat(sanitizeError(cause_13, pending.remote)),
                        ]];
                case 9: return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseManagedRemote).call(this, pending)];
                case 10:
                    remoteFailure = _a.sent();
                    if (remoteFailure !== undefined)
                        return [2 /*return*/, [remoteFailure]];
                    __classPrivateFieldGet(this, _FridaInstrumentationManager_pendingStartups, "f").delete(pending);
                    return [2 /*return*/, []];
            }
        });
    }); });
}, _FridaInstrumentationManager_releaseManagedRemote = function _FridaInstrumentationManager_releaseManagedRemote(managed) {
    return __awaiter(this, void 0, void 0, function () {
        var releaseReference, cause_14;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (managed.remote === undefined ||
                        (!managed.remoteReferenceHeld && !managed.remoteRemovalPending))
                        return [2 /*return*/, undefined];
                    releaseReference = managed.remoteReferenceHeld;
                    managed.remoteReferenceHeld = false;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_releaseRemote).call(this, managed.deviceManager, managed.remote.address, releaseReference)];
                case 2:
                    _a.sent();
                    managed.remoteRemovalPending = false;
                    return [2 /*return*/, undefined];
                case 3:
                    cause_14 = _a.sent();
                    managed.remoteRemovalPending = true;
                    return [2 /*return*/, "Unable to close remote Frida connection: ".concat(sanitizeError(cause_14, managed.remote))];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _FridaInstrumentationManager_withOperation = function _FridaInstrumentationManager_withOperation(name, operation, signal) {
    var _this = this;
    if (__classPrivateFieldGet(this, _FridaInstrumentationManager_closing, "f"))
        return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("frida", name, "Frida instrumentation is shutting down.")));
    var start = function () { };
    var pending = new Promise(function (resolve, reject) {
        start = function () {
            try {
                resolve((signal === null || signal === void 0 ? void 0 : signal.aborted)
                    ? (0, result_js_1.err)(cancelledOperation(name, signal))
                    : operation());
            }
            catch (cause) {
                reject(cause);
            }
        };
    });
    __classPrivateFieldGet(this, _FridaInstrumentationManager_operations, "f").add(pending);
    var release = function () {
        __classPrivateFieldGet(_this, _FridaInstrumentationManager_operations, "f").delete(pending);
    };
    void pending.then(release, release);
    start();
    return pending;
}, _FridaInstrumentationManager_withSessionLock = function _FridaInstrumentationManager_withSessionLock(sessionId, operation) {
    return __awaiter(this, void 0, void 0, function () {
        var previous, release, current, tail;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    previous = (_a = __classPrivateFieldGet(this, _FridaInstrumentationManager_sessionQueues, "f").get(sessionId)) !== null && _a !== void 0 ? _a : Promise.resolve();
                    current = new Promise(function (resolve) {
                        release = resolve;
                    });
                    tail = previous.then(function () { return current; });
                    __classPrivateFieldGet(this, _FridaInstrumentationManager_sessionQueues, "f").set(sessionId, tail);
                    return [4 /*yield*/, previous];
                case 1:
                    _b.sent();
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, , 4, 5]);
                    return [4 /*yield*/, operation()];
                case 3: return [2 /*return*/, _b.sent()];
                case 4:
                    release === null || release === void 0 ? void 0 : release();
                    if (__classPrivateFieldGet(this, _FridaInstrumentationManager_sessionQueues, "f").get(sessionId) === tail)
                        __classPrivateFieldGet(this, _FridaInstrumentationManager_sessionQueues, "f").delete(sessionId);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _FridaInstrumentationManager_recordMessage = function _FridaInstrumentationManager_recordMessage(managed, scriptId, message, data) {
    var _a, _b, _c, _d;
    var payload = message.payload;
    var secrets = [(_a = managed.remote) === null || _a === void 0 ? void 0 : _a.token, (_b = managed.remote) === null || _b === void 0 ? void 0 : _b.certificate].filter(function (value) { return value !== undefined && value.length > 0; });
    var payloadResult;
    if (payload !== undefined) {
        try {
            payloadResult = boundedJsonValue(payload, MAX_SESSION_CAPTURE_BYTES - MAX_MESSAGE_METADATA_BYTES, secrets);
        }
        catch (_e) {
            payloadResult = {
                value: { payload_unavailable: true },
                truncated: true,
                bytes: Buffer.byteLength('{"payload_unavailable":true}'),
            };
        }
        if (payloadResult.truncated)
            markMessageTruncated(managed, scriptId);
    }
    var binaryResult = {};
    if (data !== null) {
        var payloadBytes = (_c = payloadResult === null || payloadResult === void 0 ? void 0 : payloadResult.bytes) !== null && _c !== void 0 ? _c : 0;
        var remainingMessageBytes = Math.max(0, MAX_SESSION_CAPTURE_BYTES -
            MAX_MESSAGE_METADATA_BYTES -
            payloadBytes -
            4096);
        var messageBinaryLimit = Math.min(MAX_BINARY_MESSAGE_BYTES, Math.floor((remainingMessageBytes * 3) / 4));
        if (secrets.some(function (secret) { return data.includes(secret, 0, "utf8"); })) {
            binaryResult = { data_redacted: true };
        }
        else if (data.byteLength > messageBinaryLimit) {
            binaryResult = {
                data_truncated: true,
                data_bytes: data.byteLength,
            };
            markMessageTruncated(managed, scriptId);
        }
        else {
            binaryResult = { data_base64: data.toString("base64") };
        }
    }
    var type = boundedRedactedString(message.type, MAX_MESSAGE_TYPE_BYTES, secrets);
    var description = message.description === undefined
        ? undefined
        : boundedRedactedString(message.description, MAX_MESSAGE_TEXT_BYTES, secrets);
    var stack = message.stack === undefined
        ? undefined
        : boundedRedactedString(message.stack, MAX_MESSAGE_TEXT_BYTES, secrets);
    var fileName = message.fileName === undefined
        ? undefined
        : boundedRedactedString(message.fileName, MAX_MESSAGE_TEXT_BYTES, secrets);
    if (type.truncated ||
        (description === null || description === void 0 ? void 0 : description.truncated) === true ||
        (stack === null || stack === void 0 ? void 0 : stack.truncated) === true ||
        (fileName === null || fileName === void 0 ? void 0 : fileName.truncated) === true)
        markMessageTruncated(managed, scriptId);
    var observation = __assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({ script_id: scriptId, type: type.value }, (type.truncated ? { type_truncated: true } : {})), (payloadResult === undefined
        ? {}
        : __assign({ payload: payloadResult.value }, (payloadResult.truncated ? { payload_truncated: true } : {})))), (description === undefined
        ? {}
        : __assign({ description: description.value }, (description.truncated ? { description_truncated: true } : {})))), (stack === undefined
        ? {}
        : __assign({ stack: stack.value }, (stack.truncated ? { stack_truncated: true } : {})))), (fileName === undefined
        ? {}
        : __assign({ file_name: fileName.value }, (fileName.truncated ? { file_name_truncated: true } : {})))), (typeof message.lineNumber === "number" &&
        Number.isSafeInteger(message.lineNumber) &&
        message.lineNumber >= 0
        ? { line_number: message.lineNumber }
        : {})), (typeof message.columnNumber === "number" &&
        Number.isSafeInteger(message.columnNumber) &&
        message.columnNumber >= 0
        ? { column_number: message.columnNumber }
        : {})), binaryResult);
    var charge = Buffer.byteLength(JSON.stringify(observation));
    if (charge > MAX_SESSION_CAPTURE_BYTES) {
        markMessageTruncated(managed, scriptId);
        return;
    }
    while (managed.messages.size > 0 &&
        managed.capturedBytes + charge > MAX_SESSION_CAPTURE_BYTES) {
        var removed = managed.messages.shift();
        if (removed !== undefined) {
            managed.capturedBytes -= removed.charge;
            // Both queues are in arrival order, so the globally oldest message is
            // also the oldest one retained for its script.
            var scriptMessages = managed.messagesByScript.get(removed.scriptId);
            if ((scriptMessages === null || scriptMessages === void 0 ? void 0 : scriptMessages.peek()) === removed.observation)
                scriptMessages.shift();
            markMessageTruncated(managed, removed.scriptId);
        }
    }
    managed.messages.push({ observation: observation, scriptId: scriptId, charge: charge });
    (_d = managed.messagesByScript.get(scriptId)) === null || _d === void 0 ? void 0 : _d.push(observation);
    managed.capturedBytes += charge;
}, _FridaInstrumentationManager_getDeviceManager = function _FridaInstrumentationManager_getDeviceManager() {
    return __awaiter(this, void 0, void 0, function () {
        var loading, _a, cause_15;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _FridaInstrumentationManager_deviceManager, "f") !== undefined)
                        return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_deviceManager, "f")];
                    if (__classPrivateFieldGet(this, _FridaInstrumentationManager_deviceManagerLoading, "f") !== undefined)
                        return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_deviceManagerLoading, "f")];
                    loading = Promise.resolve().then(__classPrivateFieldGet(this, _FridaInstrumentationManager_deviceManagerLoader, "f"));
                    __classPrivateFieldSet(this, _FridaInstrumentationManager_deviceManagerLoading, loading, "f");
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 3, 4, 5]);
                    _a = [this, _FridaInstrumentationManager_deviceManager];
                    return [4 /*yield*/, loading];
                case 2:
                    __classPrivateFieldSet.apply(void 0, _a.concat([_c.sent(), "f"]));
                    if (((_b = __classPrivateFieldGet(this, _FridaInstrumentationManager_availabilityFailure, "f")) === null || _b === void 0 ? void 0 : _b.providerId) === "frida")
                        __classPrivateFieldSet(this, _FridaInstrumentationManager_availabilityFailure, undefined, "f");
                    return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_deviceManager, "f")];
                case 3:
                    cause_15 = _c.sent();
                    __classPrivateFieldSet(this, _FridaInstrumentationManager_availabilityFailure, {
                        providerId: "frida",
                        reason: boundedRedactedString(errorMessage(cause_15), 4096, []).value,
                    }, "f");
                    throw cause_15;
                case 4:
                    if (__classPrivateFieldGet(this, _FridaInstrumentationManager_deviceManagerLoading, "f") === loading)
                        __classPrivateFieldSet(this, _FridaInstrumentationManager_deviceManagerLoading, undefined, "f");
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _FridaInstrumentationManager_selectDevice = function _FridaInstrumentationManager_selectDevice(manager, selector) {
    return __awaiter(this, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            if (selector.remote !== undefined)
                return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_retainRemote).call(this, manager, selector.remote)];
            return [2 /*return*/, manager.getDeviceById((_a = selector.deviceId) !== null && _a !== void 0 ? _a : "local", DEVICE_LOOKUP_TIMEOUT_MS)];
        });
    });
}, _FridaInstrumentationManager_retainRemote = function _FridaInstrumentationManager_retainRemote(manager, remote) {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        return __generator(this, function (_a) {
            return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withRemoteLock).call(this, remote.address, function () { return __awaiter(_this, void 0, void 0, function () {
                    var optionsDigest, reference, device, cause_16;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                optionsDigest = (0, node_crypto_1.createHash)("sha256")
                                    .update(JSON.stringify(remoteOptions(remote)))
                                    .digest("hex");
                                reference = __classPrivateFieldGet(this, _FridaInstrumentationManager_remoteDevices, "f").get(remote.address);
                                if (reference !== undefined) {
                                    if (reference.optionsDigest !== optionsDigest)
                                        throw new analysisErrorCore_js_1.AnalysisInputError("frida_remote_connection", undefined, [
                                            {
                                                path: ["remote"],
                                                reason: "invalid_value",
                                                message: "This endpoint is already retained with different connection options. Reuse the existing options or close its sessions before changing them.",
                                            },
                                        ]);
                                    reference.references += 1;
                                }
                                else {
                                    device = manager.addRemoteDevice(remote.address, remoteOptions(remote));
                                    reference = { references: 1, optionsDigest: optionsDigest, device: device };
                                    __classPrivateFieldGet(this, _FridaInstrumentationManager_remoteDevices, "f").set(remote.address, reference);
                                }
                                _a.label = 1;
                            case 1:
                                _a.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, reference.device];
                            case 2: return [2 /*return*/, _a.sent()];
                            case 3:
                                cause_16 = _a.sent();
                                reference.references -= 1;
                                if (reference.references === 0)
                                    __classPrivateFieldGet(this, _FridaInstrumentationManager_remoteDevices, "f").delete(remote.address);
                                throw cause_16;
                            case 4: return [2 /*return*/];
                        }
                    });
                }); })];
        });
    });
}, _FridaInstrumentationManager_releaseRemote = function _FridaInstrumentationManager_releaseRemote(manager_1, address_1) {
    return __awaiter(this, arguments, void 0, function (manager, address, releaseReference) {
        var _this = this;
        if (releaseReference === void 0) { releaseReference = true; }
        return __generator(this, function (_a) {
            return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationManager_instances, "m", _FridaInstrumentationManager_withRemoteLock).call(this, address, function () { return __awaiter(_this, void 0, void 0, function () {
                    var reference, _a;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                reference = __classPrivateFieldGet(this, _FridaInstrumentationManager_remoteDevices, "f").get(address);
                                if (reference === undefined)
                                    return [2 /*return*/];
                                if (releaseReference)
                                    reference.references = Math.max(0, reference.references - 1);
                                if (reference.references > 0)
                                    return [2 /*return*/];
                                _b.label = 1;
                            case 1:
                                _b.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, reference.device];
                            case 2:
                                _b.sent();
                                return [3 /*break*/, 4];
                            case 3:
                                _a = _b.sent();
                                __classPrivateFieldGet(this, _FridaInstrumentationManager_remoteDevices, "f").delete(address);
                                return [2 /*return*/];
                            case 4: return [4 /*yield*/, manager.removeRemoteDevice(address)];
                            case 5:
                                _b.sent();
                                if (__classPrivateFieldGet(this, _FridaInstrumentationManager_remoteDevices, "f").get(address) === reference)
                                    __classPrivateFieldGet(this, _FridaInstrumentationManager_remoteDevices, "f").delete(address);
                                return [2 /*return*/];
                        }
                    });
                }); })];
        });
    });
}, _FridaInstrumentationManager_withRemoteLock = function _FridaInstrumentationManager_withRemoteLock(address, operation) {
    return __awaiter(this, void 0, void 0, function () {
        var previous, release, current, tail;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    previous = (_a = __classPrivateFieldGet(this, _FridaInstrumentationManager_remoteQueues, "f").get(address)) !== null && _a !== void 0 ? _a : Promise.resolve();
                    current = new Promise(function (resolve) {
                        release = resolve;
                    });
                    tail = previous.then(function () { return current; });
                    __classPrivateFieldGet(this, _FridaInstrumentationManager_remoteQueues, "f").set(address, tail);
                    return [4 /*yield*/, previous];
                case 1:
                    _b.sent();
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, , 4, 5]);
                    return [4 /*yield*/, operation()];
                case 3: return [2 /*return*/, _b.sent()];
                case 4:
                    release === null || release === void 0 ? void 0 : release();
                    if (__classPrivateFieldGet(this, _FridaInstrumentationManager_remoteQueues, "f").get(address) === tail)
                        __classPrivateFieldGet(this, _FridaInstrumentationManager_remoteQueues, "f").delete(address);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
};
var boundedRedactedString = function (input, maximumBytes, secrets) {
    var chunks = [];
    var outputBytes = 0;
    var cursor = 0;
    var segmentStart = 0;
    var truncated = false;
    while (cursor < input.length) {
        var nextSecretStart = input.length;
        var nextSecret = void 0;
        for (var _i = 0, secrets_1 = secrets; _i < secrets_1.length; _i++) {
            var secret = secrets_1[_i];
            var match = input.indexOf(secret, cursor);
            if (match !== -1 && match < nextSecretStart) {
                nextSecretStart = match;
                nextSecret = secret;
            }
        }
        if (nextSecretStart === cursor && nextSecret !== undefined) {
            var replacement = "[redacted]";
            var replacementBytes = jsonStringBytes(replacement) - 2;
            if (outputBytes + replacementBytes > maximumBytes) {
                truncated = true;
                break;
            }
            chunks.push(input.slice(segmentStart, cursor), replacement);
            outputBytes += replacementBytes;
            cursor += nextSecret.length;
            segmentStart = cursor;
            continue;
        }
        while (cursor < nextSecretStart) {
            var codePoint = input.codePointAt(cursor);
            if (codePoint === undefined)
                break;
            var character = String.fromCodePoint(codePoint);
            var characterBytes = jsonStringBytes(character) - 2;
            if (cursor + character.length > nextSecretStart ||
                outputBytes + characterBytes > maximumBytes) {
                truncated = true;
                break;
            }
            outputBytes += characterBytes;
            cursor += character.length;
        }
        if (truncated)
            break;
    }
    chunks.push(input.slice(segmentStart, cursor));
    if (cursor < input.length)
        truncated = true;
    return { value: chunks.join(""), truncated: truncated };
};
var boundedJsonValue = function (input, maximumBytes, secrets) {
    var seen = new WeakSet();
    var remainingNodes = MAX_CAPTURE_JSON_NODES;
    var visit = function (value, budget, depth) {
        var _a;
        remainingNodes -= 1;
        if (remainingNodes < 0)
            return { value: null, truncated: true };
        if (depth > 64 || budget < 8)
            return { value: null, truncated: true };
        if (value === null)
            return { value: null, truncated: false };
        if (typeof value === "boolean" || typeof value === "number")
            return {
                value: typeof value === "number" && !Number.isFinite(value) ? null : value,
                truncated: typeof value === "number" && !Number.isFinite(value),
            };
        if (typeof value === "string") {
            var bounded = boundedRedactedString(value, Math.max(0, budget - 2), secrets);
            return { value: bounded.value, truncated: bounded.truncated };
        }
        if (typeof value !== "object")
            return { value: null, truncated: true };
        if (seen.has(value))
            return { value: null, truncated: true };
        seen.add(value);
        try {
            if (Array.isArray(value)) {
                var output_1 = [];
                var usedBytes_1 = 2;
                var truncated_1 = false;
                for (var index = 0; index < value.length; index += 1) {
                    var separatorBytes = output_1.length === 0 ? 0 : 1;
                    var remaining = budget - usedBytes_1 - separatorBytes - 1;
                    if (remaining < 8) {
                        truncated_1 = true;
                        break;
                    }
                    var item = visit((_a = value[index]) !== null && _a !== void 0 ? _a : null, remaining, depth + 1);
                    var itemBytes = Buffer.byteLength(JSON.stringify(item.value));
                    if (itemBytes > remaining) {
                        truncated_1 = true;
                        break;
                    }
                    output_1.push(item.value);
                    usedBytes_1 += separatorBytes + itemBytes;
                    truncated_1 || (truncated_1 = item.truncated);
                    if (item.truncated)
                        break;
                }
                if (output_1.length < value.length)
                    truncated_1 = true;
                return { value: output_1, truncated: truncated_1 };
            }
            var output = {};
            var usedBytes = 2;
            var entries = 0;
            var truncated = false;
            for (var rawKey in value) {
                if (!Object.hasOwn(value, rawKey))
                    continue;
                var separatorBytes = entries === 0 ? 0 : 1;
                var keyLimit = Math.max(0, budget - usedBytes - separatorBytes - 10);
                var boundedKey = boundedRedactedString(rawKey, keyLimit, secrets);
                if (boundedKey.truncated) {
                    truncated = true;
                    break;
                }
                var key = boundedKey.value;
                var keyBytes = jsonStringBytes(key) + 1;
                var remaining = budget - usedBytes - separatorBytes - keyBytes - 1;
                if (remaining < 8) {
                    truncated = true;
                    break;
                }
                var entry = visit(Reflect.get(value, rawKey), remaining, depth + 1);
                var entryBytes = Buffer.byteLength(JSON.stringify(entry.value));
                if (entryBytes > remaining) {
                    truncated = true;
                    break;
                }
                Object.defineProperty(output, key, {
                    value: entry.value,
                    configurable: true,
                    enumerable: true,
                    writable: true,
                });
                entries += 1;
                usedBytes += separatorBytes + keyBytes + entryBytes;
                truncated || (truncated = entry.truncated);
                if (entry.truncated)
                    break;
            }
            return { value: output, truncated: truncated };
        }
        finally {
            seen.delete(value);
        }
    };
    var result = visit(input, maximumBytes, 0);
    var bytes = Buffer.byteLength(JSON.stringify(result.value));
    return bytes > maximumBytes
        ? { value: null, truncated: true, bytes: Buffer.byteLength("null") }
        : __assign(__assign({}, result), { bytes: bytes });
};
var jsonStringBytes = function (value) {
    var bytes = Buffer.byteLength(value) + 2;
    for (var index = 0; index < value.length; index += 1) {
        var code = value.charCodeAt(index);
        if (code === 34 ||
            code === 92 ||
            code === 8 ||
            code === 9 ||
            code === 10 ||
            code === 12 ||
            code === 13)
            bytes += 1;
        else if (code < 32)
            bytes += 5;
        else if (code >= 0xd800 &&
            code <= 0xdbff &&
            (value.charCodeAt(index + 1) < 0xdc00 ||
                value.charCodeAt(index + 1) > 0xdfff))
            bytes += 3;
        else if (code >= 0xdc00 &&
            code <= 0xdfff &&
            (index === 0 ||
                value.charCodeAt(index - 1) < 0xd800 ||
                value.charCodeAt(index - 1) > 0xdbff))
            bytes += 3;
    }
    return bytes;
};
var remoteOptions = function (remote) { return (__assign(__assign(__assign(__assign({}, (remote.token === undefined ? {} : { token: remote.token })), (remote.certificate === undefined
    ? {}
    : { certificate: remote.certificate })), (remote.origin === undefined ? {} : { origin: remote.origin })), (remote.keepaliveInterval === undefined
    ? {}
    : { keepaliveInterval: remote.keepaliveInterval }))); };
var sessionObservation = function (managed) { return ({
    sessionId: managed.id,
    deviceId: managed.device.id,
    target: managed.target,
    pid: managed.pid,
    mode: managed.mode,
    state: managed.state,
}); };
var sanitizeError = function (cause, remote) {
    return boundedRedactedString(errorMessage(cause), 4096, [remote === null || remote === void 0 ? void 0 : remote.token, remote === null || remote === void 0 ? void 0 : remote.certificate].filter(function (secret) { return secret !== undefined && secret.length > 0; })).value;
};
var providerError = function (operation, cause, remote, cleanupReason) {
    if (cause instanceof analysisErrorCore_js_1.AnalysisInputError)
        return new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, cause.issues);
    if (cause instanceof analysisErrorCore_js_1.AnalysisCancelledError)
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign({ cause: cause.cause }, (cleanupReason === undefined
            ? {}
            : {
                cleanup: {
                    reason: cleanupReason,
                    resources: ["Frida provider operation"],
                },
            })));
    var reason = sanitizeError(cause, remote);
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("frida", operation, reason, __assign({ cause: remote === undefined ? cause : new Error(reason) }, (cleanupReason === undefined
        ? {}
        : {
            cleanup: {
                reason: cleanupReason,
                resources: ["Frida provider operation"],
            },
        })));
};
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
var cancelledOperation = function (operation, signal) {
    return new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
};
var markMessageTruncated = function (managed, scriptId) {
    managed.messagesTruncated = true;
    if (managed.messagesByScript.has(scriptId))
        managed.truncatedScripts.add(scriptId);
};
/**
 * Arrival-ordered queue whose eviction advances a head offset. A full capture
 * budget evicts on every message, and `Array#shift` would copy every retained
 * message each time.
 */
var MessageFifo = /** @class */ (function () {
    function MessageFifo() {
        _MessageFifo_items.set(this, []);
        _MessageFifo_head.set(this, 0);
    }
    Object.defineProperty(MessageFifo.prototype, "size", {
        get: function () {
            return __classPrivateFieldGet(this, _MessageFifo_items, "f").length - __classPrivateFieldGet(this, _MessageFifo_head, "f");
        },
        enumerable: false,
        configurable: true
    });
    MessageFifo.prototype.push = function (item) {
        __classPrivateFieldGet(this, _MessageFifo_items, "f").push(item);
    };
    MessageFifo.prototype.peek = function () {
        return __classPrivateFieldGet(this, _MessageFifo_items, "f")[__classPrivateFieldGet(this, _MessageFifo_head, "f")];
    };
    MessageFifo.prototype.shift = function () {
        if (__classPrivateFieldGet(this, _MessageFifo_head, "f") >= __classPrivateFieldGet(this, _MessageFifo_items, "f").length)
            return undefined;
        var item = __classPrivateFieldGet(this, _MessageFifo_items, "f")[__classPrivateFieldGet(this, _MessageFifo_head, "f")];
        __classPrivateFieldGet(this, _MessageFifo_items, "f")[__classPrivateFieldGet(this, _MessageFifo_head, "f")] = undefined;
        __classPrivateFieldSet(this, _MessageFifo_head, __classPrivateFieldGet(this, _MessageFifo_head, "f") + 1, "f");
        // Compacting once half the slots are evicted keeps eviction amortized O(1).
        if (__classPrivateFieldGet(this, _MessageFifo_head, "f") * 2 >= __classPrivateFieldGet(this, _MessageFifo_items, "f").length) {
            __classPrivateFieldSet(this, _MessageFifo_items, __classPrivateFieldGet(this, _MessageFifo_items, "f").slice(__classPrivateFieldGet(this, _MessageFifo_head, "f")), "f");
            __classPrivateFieldSet(this, _MessageFifo_head, 0, "f");
        }
        return item;
    };
    MessageFifo.prototype.toArray = function () {
        return __classPrivateFieldGet(this, _MessageFifo_items, "f").slice(__classPrivateFieldGet(this, _MessageFifo_head, "f"));
    };
    return MessageFifo;
}());
_MessageFifo_items = new WeakMap(), _MessageFifo_head = new WeakMap();
