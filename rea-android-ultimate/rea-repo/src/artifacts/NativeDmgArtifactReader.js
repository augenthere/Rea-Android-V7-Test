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
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
var __asyncGenerator = (this && this.__asyncGenerator) || function (thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
    function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
    function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
    function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
    function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
    function fulfill(value) { resume("next", value); }
    function reject(value) { resume("throw", value); }
    function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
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
var _NativeDmgArtifactReader_instances, _NativeDmgArtifactReader_provenance, _NativeDmgArtifactReader_initialization, _NativeDmgArtifactReader_directory, _NativeDmgArtifactReader_devices, _NativeDmgArtifactReader_inventoryConfirmedDevices, _NativeDmgArtifactReader_mountRoot, _NativeDmgArtifactReader_baselineDevices, _NativeDmgArtifactReader_attachOutput, _NativeDmgArtifactReader_attachOutputReturned, _NativeDmgArtifactReader_attachMayHaveMounted, _NativeDmgArtifactReader_ownershipUncertainty, _NativeDmgArtifactReader_closed, _NativeDmgArtifactReader_closePromise, _NativeDmgArtifactReader_activeDirectoryOperations, _NativeDmgArtifactReader_verificationProbeHandle, _NativeDmgArtifactReader_closeOwnedResources, _NativeDmgArtifactReader_closeVerificationProbeHandle, _NativeDmgArtifactReader_detachOwnedDevices, _NativeDmgArtifactReader_closeMountedDirectory, _NativeDmgArtifactReader_detach, _NativeDmgArtifactReader_reconcileAttachState, _NativeDmgArtifactReader_isAttached, _NativeDmgArtifactReader_ensureAttached, _NativeDmgArtifactReader_trackDirectoryOperation, _NativeDmgArtifactReader_attach, _NativeDmgArtifactReader_verify, _NativeDmgArtifactReader_readInfo, _NativeDmgArtifactReader_resolveAttachOwnership, _NativeDmgArtifactReader_cancelledVerification, _NativeDmgArtifactReader_throwIfVerificationCancelled, _NativeDmgArtifactReader_isUnreadableTarget;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NativeDmgArtifactReader = void 0;
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var DirectoryArtifactReader_js_1 = require("./DirectoryArtifactReader.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var NativeDmgOwnership_js_1 = require("./NativeDmgOwnership.js");
var HDIUTIL_COMMAND_TIMEOUT_MS = 120000;
var VERIFY_SETTLE_DELAYS_MS = [250, 500];
// APFS ejects and busy reporting can lag a detach attempt.
var DETACH_SETTLE_DELAYS_MS = [250, 500, 1000];
var delay = function (milliseconds) {
    return new Promise(function (resolve) { return setTimeout(resolve, milliseconds); });
};
var NativeDmgCommandFailure = /** @class */ (function (_super) {
    __extends(NativeDmgCommandFailure, _super);
    function NativeDmgCommandFailure(failure, message, stdout, options) {
        var _a, _b, _c;
        var _this = _super.call(this, failure.reason, message, (options === null || options === void 0 ? void 0 : options.cause) === undefined ? undefined : { cause: options.cause }) || this;
        _this.stdout = stdout;
        _this.processNotStarted = (_a = options === null || options === void 0 ? void 0 : options.processNotStarted) !== null && _a !== void 0 ? _a : false;
        _this.verifyDiagnostic = failure.verifyDiagnostic;
        _this.unrecognizedImage = (_b = failure.unrecognizedImage) !== null && _b !== void 0 ? _b : false;
        _this.exitCode = (_c = options === null || options === void 0 ? void 0 : options.exitCode) !== null && _c !== void 0 ? _c : null;
        return _this;
    }
    return NativeDmgCommandFailure;
}(ArtifactReader_js_1.ArtifactReaderFailure));
var createSystemHost = function (environment) { return ({
    delay: delay,
    run: function (arguments_, signal, options) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, stdout, stderr, cause_1, output, exitCode;
            var _b, _c, _d, _e, _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        _g.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)("/usr/bin/hdiutil", __spreadArray([], arguments_, true), __assign(__assign({ env: environment, stopSignal: "SIGTERM" }, (options === undefined ? {} : { timeout: options.timeoutMs })), (signal === undefined ? {} : { signal: signal })))];
                    case 1:
                        _a = _g.sent(), stdout = _a.stdout, stderr = _a.stderr;
                        return [2 /*return*/, { stdout: stdout, stderr: stderr, exitCode: 0 }];
                    case 2:
                        cause_1 = _g.sent();
                        output = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause_1);
                        if (cause_1 instanceof Error && cause_1.name === "AbortError")
                            throw new NativeDmgCommandFailure({ reason: "cancelled" }, "DMG operation cancelled", (_b = output === null || output === void 0 ? void 0 : output.stdout) !== null && _b !== void 0 ? _b : "", { cause: cause_1 });
                        exitCode = typeof (output === null || output === void 0 ? void 0 : output.code) === "number" ? output.code : processExitCode(cause_1);
                        if (exitCode !== undefined)
                            return [2 /*return*/, {
                                    stdout: (_c = output === null || output === void 0 ? void 0 : output.stdout) !== null && _c !== void 0 ? _c : processOutput(cause_1, "stdout"),
                                    stderr: (_d = output === null || output === void 0 ? void 0 : output.stderr) !== null && _d !== void 0 ? _d : processOutput(cause_1, "stderr"),
                                    exitCode: exitCode,
                                    cause: cause_1,
                                }];
                        throw new NativeDmgCommandFailure(classifyCommandFailure(cause_1, arguments_[0]), "hdiutil ".concat((_e = arguments_[0]) !== null && _e !== void 0 ? _e : "operation", " failed: ").concat(describeCommandFailure(cause_1, arguments_)), (_f = output === null || output === void 0 ? void 0 : output.stdout) !== null && _f !== void 0 ? _f : "", { cause: cause_1, processNotStarted: processNotStarted(cause_1) });
                    case 3: return [2 /*return*/];
                }
            });
        });
    },
}); };
/** Read-only macOS DMG adapter that owns attachment and reverse-order detach. */
var NativeDmgArtifactReader = /** @class */ (function () {
    function NativeDmgArtifactReader(path, environment, host) {
        _NativeDmgArtifactReader_instances.add(this);
        this.path = path;
        this.format = "file";
        _NativeDmgArtifactReader_provenance.set(this, []);
        _NativeDmgArtifactReader_initialization.set(this, void 0);
        _NativeDmgArtifactReader_directory.set(this, void 0);
        _NativeDmgArtifactReader_devices.set(this, []);
        _NativeDmgArtifactReader_inventoryConfirmedDevices.set(this, new Set());
        _NativeDmgArtifactReader_mountRoot.set(this, void 0);
        _NativeDmgArtifactReader_baselineDevices.set(this, new Set());
        _NativeDmgArtifactReader_attachOutput.set(this, void 0);
        _NativeDmgArtifactReader_attachOutputReturned.set(this, false);
        _NativeDmgArtifactReader_attachMayHaveMounted.set(this, false);
        _NativeDmgArtifactReader_ownershipUncertainty.set(this, void 0);
        _NativeDmgArtifactReader_closed.set(this, false);
        _NativeDmgArtifactReader_closePromise.set(this, void 0);
        _NativeDmgArtifactReader_activeDirectoryOperations.set(this, new Set());
        _NativeDmgArtifactReader_verificationProbeHandle.set(this, void 0);
        if (process.platform !== "darwin" && host === undefined)
            throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Native DMG traversal is available only on macOS");
        this.host = host !== null && host !== void 0 ? host : createSystemHost(environment);
    }
    NativeDmgArtifactReader.prototype.entries = function (signal, options) {
        return __asyncGenerator(this, arguments, function entries_1() {
            var directory, prefix, entries, next;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, __await(__classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_ensureAttached).call(this, signal))];
                    case 1:
                        _b.sent();
                        directory = __classPrivateFieldGet(this, _NativeDmgArtifactReader_directory, "f");
                        if (directory === undefined)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "DMG is not attached");
                        prefix = (0, node_path_1.basename)(this.path);
                        entries = directory
                            .entries(signal, {
                            onOmission: function (omission) {
                                var _a;
                                return (_a = options === null || options === void 0 ? void 0 : options.onOmission) === null || _a === void 0 ? void 0 : _a.call(options, __assign(__assign({}, omission), { path: "".concat(prefix, "/").concat(omission.path) }));
                            },
                        })[Symbol.asyncIterator]();
                        _b.label = 2;
                    case 2:
                        _b.trys.push([2, , 15, 17]);
                        _b.label = 3;
                    case 3:
                        if (!__classPrivateFieldGet(this, _NativeDmgArtifactReader_closed, "f")) return [3 /*break*/, 5];
                        return [4 /*yield*/, __await(void 0)];
                    case 4: return [2 /*return*/, _b.sent()];
                    case 5: return [4 /*yield*/, __await(__classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_trackDirectoryOperation).call(this, function () { return entries.next(); }))];
                    case 6:
                        next = _b.sent();
                        if (!__classPrivateFieldGet(this, _NativeDmgArtifactReader_closed, "f")) return [3 /*break*/, 8];
                        return [4 /*yield*/, __await(void 0)];
                    case 7: return [2 /*return*/, _b.sent()];
                    case 8:
                        if (!next.done) return [3 /*break*/, 10];
                        return [4 /*yield*/, __await(void 0)];
                    case 9: return [2 /*return*/, _b.sent()];
                    case 10: return [4 /*yield*/, __await(__assign(__assign({}, next.value), { path: "".concat(prefix, "/").concat(next.value.path) }))];
                    case 11: return [4 /*yield*/, _b.sent()];
                    case 12:
                        _b.sent();
                        _b.label = 13;
                    case 13: return [3 /*break*/, 3];
                    case 14: return [3 /*break*/, 17];
                    case 15: return [4 /*yield*/, __await(((_a = entries.return) === null || _a === void 0 ? void 0 : _a.call(entries)))];
                    case 16:
                        _b.sent();
                        return [7 /*endfinally*/];
                    case 17: return [2 /*return*/];
                }
            });
        });
    };
    NativeDmgArtifactReader.prototype.open = function (entry, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var directory;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_ensureAttached).call(this, signal)];
                    case 1:
                        _a.sent();
                        directory = __classPrivateFieldGet(this, _NativeDmgArtifactReader_directory, "f");
                        if (directory === undefined)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "DMG is not attached");
                        return [2 /*return*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_trackDirectoryOperation).call(this, function () { return directory.open(entry, signal); })];
                }
            });
        });
    };
    NativeDmgArtifactReader.prototype.provenance = function () {
        return structuredClone(__classPrivateFieldGet(this, _NativeDmgArtifactReader_provenance, "f"));
    };
    NativeDmgArtifactReader.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _NativeDmgArtifactReader_closed, true, "f");
        __classPrivateFieldSet(this, _NativeDmgArtifactReader_closePromise, (_a = __classPrivateFieldGet(this, _NativeDmgArtifactReader_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_closeOwnedResources).call(this).catch(function (cause) {
            __classPrivateFieldSet(_this, _NativeDmgArtifactReader_closePromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _NativeDmgArtifactReader_closePromise, "f");
    };
    return NativeDmgArtifactReader;
}());
exports.NativeDmgArtifactReader = NativeDmgArtifactReader;
_NativeDmgArtifactReader_provenance = new WeakMap(), _NativeDmgArtifactReader_initialization = new WeakMap(), _NativeDmgArtifactReader_directory = new WeakMap(), _NativeDmgArtifactReader_devices = new WeakMap(), _NativeDmgArtifactReader_inventoryConfirmedDevices = new WeakMap(), _NativeDmgArtifactReader_mountRoot = new WeakMap(), _NativeDmgArtifactReader_baselineDevices = new WeakMap(), _NativeDmgArtifactReader_attachOutput = new WeakMap(), _NativeDmgArtifactReader_attachOutputReturned = new WeakMap(), _NativeDmgArtifactReader_attachMayHaveMounted = new WeakMap(), _NativeDmgArtifactReader_ownershipUncertainty = new WeakMap(), _NativeDmgArtifactReader_closed = new WeakMap(), _NativeDmgArtifactReader_closePromise = new WeakMap(), _NativeDmgArtifactReader_activeDirectoryOperations = new WeakMap(), _NativeDmgArtifactReader_verificationProbeHandle = new WeakMap(), _NativeDmgArtifactReader_instances = new WeakSet(), _NativeDmgArtifactReader_closeOwnedResources = function _NativeDmgArtifactReader_closeOwnedResources() {
    return __awaiter(this, void 0, void 0, function () {
        var detachFailure;
        var _this = this;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, ((_a = __classPrivateFieldGet(this, _NativeDmgArtifactReader_initialization, "f")) === null || _a === void 0 ? void 0 : _a.catch(function () { return undefined; }))];
                case 1:
                    _d.sent();
                    return [4 /*yield*/, Promise.allSettled(__classPrivateFieldGet(this, _NativeDmgArtifactReader_activeDirectoryOperations, "f"))];
                case 2:
                    _d.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_closeVerificationProbeHandle).call(this)];
                case 3:
                    _d.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_closeMountedDirectory).call(this)];
                case 4:
                    _d.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_detachOwnedDevices).call(this)];
                case 5:
                    detachFailure = _d.sent();
                    if (!(__classPrivateFieldGet(this, _NativeDmgArtifactReader_devices, "f").length === 0 &&
                        __classPrivateFieldGet(this, _NativeDmgArtifactReader_mountRoot, "f") !== undefined &&
                        !__classPrivateFieldGet(this, _NativeDmgArtifactReader_attachMayHaveMounted, "f"))) return [3 /*break*/, 7];
                    return [4 /*yield*/, (0, promises_1.rm)(__classPrivateFieldGet(this, _NativeDmgArtifactReader_mountRoot, "f"), { recursive: true, force: true }).then(function () {
                            __classPrivateFieldSet(_this, _NativeDmgArtifactReader_mountRoot, undefined, "f");
                            __classPrivateFieldSet(_this, _NativeDmgArtifactReader_directory, undefined, "f");
                        }, function (cause) {
                            detachFailure !== null && detachFailure !== void 0 ? detachFailure : (detachFailure = cause);
                        })];
                case 6:
                    _d.sent();
                    _d.label = 7;
                case 7:
                    if (__classPrivateFieldGet(this, _NativeDmgArtifactReader_attachMayHaveMounted, "f")) {
                        detachFailure !== null && detachFailure !== void 0 ? detachFailure : (detachFailure = new Error((_b = __classPrivateFieldGet(this, _NativeDmgArtifactReader_ownershipUncertainty, "f")) !== null && _b !== void 0 ? _b : "hdiutil attachment ownership remains unknown"));
                    }
                    if (detachFailure !== undefined)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "DMG detach or mount-root cleanup failed for ".concat(JSON.stringify(this.path), ": ").concat(failureMessage(detachFailure)), {
                            cause: detachFailure,
                            cleanup: {
                                reason: failureMessage(detachFailure),
                                resources: __spreadArray(__spreadArray(__spreadArray([], __classPrivateFieldGet(this, _NativeDmgArtifactReader_devices, "f").map(function (device) { return "DMG device ".concat(device); }), true), (__classPrivateFieldGet(this, _NativeDmgArtifactReader_attachMayHaveMounted, "f")
                                    ? [
                                        "DMG attachment ownership unknown at mount root ".concat((_c = __classPrivateFieldGet(this, _NativeDmgArtifactReader_mountRoot, "f")) !== null && _c !== void 0 ? _c : this.path),
                                    ]
                                    : []), true), (__classPrivateFieldGet(this, _NativeDmgArtifactReader_mountRoot, "f") === undefined
                                    ? []
                                    : ["DMG mount root ".concat(__classPrivateFieldGet(this, _NativeDmgArtifactReader_mountRoot, "f"))]), true),
                            },
                        });
                    return [2 /*return*/];
            }
        });
    });
}, _NativeDmgArtifactReader_closeVerificationProbeHandle = function _NativeDmgArtifactReader_closeVerificationProbeHandle() {
    return __awaiter(this, void 0, void 0, function () {
        var owner, cause_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    owner = __classPrivateFieldGet(this, _NativeDmgArtifactReader_verificationProbeHandle, "f");
                    if (owner === undefined)
                        return [2 /*return*/];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, owner.close()];
                case 2:
                    _a.sent();
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_verificationProbeHandle, undefined, "f");
                    return [3 /*break*/, 4];
                case 3:
                    cause_2 = _a.sent();
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(cause_2, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_2, "DMG verification target descriptor ".concat(this.path)));
                case 4: return [2 /*return*/];
            }
        });
    });
}, _NativeDmgArtifactReader_detachOwnedDevices = function _NativeDmgArtifactReader_detachOwnedDevices() {
    return __awaiter(this, void 0, void 0, function () {
        var detachFailure, remainingDevices, _i, _a, device, failure, _b, DETACH_SETTLE_DELAYS_MS_1, delayMs, stillAttached, _c, remainingDevices_1, device, failure;
        var _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_reconcileAttachState).call(this)];
                case 1:
                    detachFailure = _e.sent();
                    remainingDevices = [];
                    _i = 0, _a = __spreadArray([], __classPrivateFieldGet(this, _NativeDmgArtifactReader_devices, "f"), true).reverse();
                    _e.label = 2;
                case 2:
                    if (!(_i < _a.length)) return [3 /*break*/, 5];
                    device = _a[_i];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_detach).call(this, device)];
                case 3:
                    failure = _e.sent();
                    if (failure !== undefined) {
                        remainingDevices.push(device);
                        detachFailure !== null && detachFailure !== void 0 ? detachFailure : (detachFailure = failure);
                    }
                    _e.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5:
                    _b = 0, DETACH_SETTLE_DELAYS_MS_1 = DETACH_SETTLE_DELAYS_MS;
                    _e.label = 6;
                case 6:
                    if (!(_b < DETACH_SETTLE_DELAYS_MS_1.length)) return [3 /*break*/, 14];
                    delayMs = DETACH_SETTLE_DELAYS_MS_1[_b];
                    if (remainingDevices.length === 0)
                        return [3 /*break*/, 14];
                    return [4 /*yield*/, ((_d = this.host.delay) !== null && _d !== void 0 ? _d : delay)(delayMs)];
                case 7:
                    _e.sent();
                    stillAttached = [];
                    _c = 0, remainingDevices_1 = remainingDevices;
                    _e.label = 8;
                case 8:
                    if (!(_c < remainingDevices_1.length)) return [3 /*break*/, 12];
                    device = remainingDevices_1[_c];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_isAttached).call(this, device)];
                case 9:
                    if (!(_e.sent()))
                        return [3 /*break*/, 11];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_detach).call(this, device)];
                case 10:
                    failure = _e.sent();
                    if (failure !== undefined) {
                        stillAttached.push(device);
                        detachFailure = failure;
                    }
                    _e.label = 11;
                case 11:
                    _c++;
                    return [3 /*break*/, 8];
                case 12:
                    remainingDevices = stillAttached;
                    _e.label = 13;
                case 13:
                    _b++;
                    return [3 /*break*/, 6];
                case 14:
                    if (remainingDevices.length === 0)
                        detachFailure = undefined;
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_devices, remainingDevices.reverse(), "f");
                    return [2 /*return*/, detachFailure];
            }
        });
    });
}, _NativeDmgArtifactReader_closeMountedDirectory = function _NativeDmgArtifactReader_closeMountedDirectory() {
    return __awaiter(this, void 0, void 0, function () {
        var cause_3, mountRoot;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!(__classPrivateFieldGet(this, _NativeDmgArtifactReader_directory, "f") !== undefined)) return [3 /*break*/, 4];
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_directory, "f").close()];
                case 2:
                    _b.sent();
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_directory, undefined, "f");
                    return [3 /*break*/, 4];
                case 3:
                    cause_3 = _b.sent();
                    mountRoot = (_a = __classPrivateFieldGet(this, _NativeDmgArtifactReader_mountRoot, "f")) !== null && _a !== void 0 ? _a : this.path;
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(cause_3, {
                        reason: "DMG mounted directory remains owned: ".concat(failureMessage(cause_3)),
                        resources: __spreadArray([
                            "DMG mounted directory at ".concat(mountRoot),
                            "DMG mount root ".concat(mountRoot)
                        ], __classPrivateFieldGet(this, _NativeDmgArtifactReader_devices, "f").map(function (device) { return "DMG device ".concat(device); }), true),
                    });
                case 4: return [2 /*return*/];
            }
        });
    });
}, _NativeDmgArtifactReader_detach = function _NativeDmgArtifactReader_detach(device) {
    return __awaiter(this, void 0, void 0, function () {
        var cause_4;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 4]);
                    return [4 /*yield*/, runChecked(this.host, ["detach", device], undefined, {
                            timeoutMs: HDIUTIL_COMMAND_TIMEOUT_MS,
                        })];
                case 1:
                    _a.sent();
                    __classPrivateFieldGet(this, _NativeDmgArtifactReader_provenance, "f").push(command(["detach", device], ["mount"]));
                    return [2 /*return*/, undefined];
                case 2:
                    cause_4 = _a.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_isAttached).call(this, device)];
                case 3: return [2 /*return*/, (_a.sent()) ? cause_4 : undefined];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _NativeDmgArtifactReader_reconcileAttachState = function _NativeDmgArtifactReader_reconcileAttachState() {
    return __awaiter(this, void 0, void 0, function () {
        var cause_5;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!__classPrivateFieldGet(this, _NativeDmgArtifactReader_attachMayHaveMounted, "f"))
                        return [2 /*return*/, undefined];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_resolveAttachOwnership).call(this)];
                case 2:
                    _a.sent();
                    return [2 /*return*/, undefined];
                case 3:
                    cause_5 = _a.sent();
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_ownershipUncertainty, failureMessage(cause_5), "f");
                    return [2 /*return*/, cause_5];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _NativeDmgArtifactReader_isAttached = function _NativeDmgArtifactReader_isAttached(device) {
    return __awaiter(this, void 0, void 0, function () {
        var parsed, isListed, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_readInfo).call(this)];
                case 1:
                    parsed = _b.sent();
                    isListed = parsed.images.some(function (image) {
                        return image["system-entities"].some(function (entity) { return entity["dev-entry"] === device; });
                    });
                    if (isListed) {
                        __classPrivateFieldGet(this, _NativeDmgArtifactReader_inventoryConfirmedDevices, "f").add(device);
                        return [2 /*return*/, true];
                    }
                    return [2 /*return*/, !__classPrivateFieldGet(this, _NativeDmgArtifactReader_inventoryConfirmedDevices, "f").has(device)];
                case 2:
                    _a = _b.sent();
                    return [2 /*return*/, true];
                case 3: return [2 /*return*/];
            }
        });
    });
}, _NativeDmgArtifactReader_ensureAttached = function _NativeDmgArtifactReader_ensureAttached(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _NativeDmgArtifactReader_closed, "f"))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "DMG reader is closed");
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_initialization, (_a = __classPrivateFieldGet(this, _NativeDmgArtifactReader_initialization, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_attach).call(this, signal), "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_initialization, "f")];
                case 1:
                    _b.sent();
                    if (__classPrivateFieldGet(this, _NativeDmgArtifactReader_closed, "f"))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "DMG reader is closed");
                    return [2 /*return*/];
            }
        });
    });
}, _NativeDmgArtifactReader_trackDirectoryOperation = function _NativeDmgArtifactReader_trackDirectoryOperation(operation) {
    return __awaiter(this, void 0, void 0, function () {
        var running;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _NativeDmgArtifactReader_closed, "f"))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "DMG reader is closed");
                    running = Promise.resolve().then(operation);
                    __classPrivateFieldGet(this, _NativeDmgArtifactReader_activeDirectoryOperations, "f").add(running);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, , 3, 4]);
                    return [4 /*yield*/, running];
                case 2: return [2 /*return*/, _a.sent()];
                case 3:
                    __classPrivateFieldGet(this, _NativeDmgArtifactReader_activeDirectoryOperations, "f").delete(running);
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _NativeDmgArtifactReader_attach = function _NativeDmgArtifactReader_attach(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var baseline, mountRoot, _a, attached, parsed, ownership, cause_6;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_verify).call(this, signal)];
                case 1:
                    _c.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_readInfo).call(this)];
                case 2:
                    baseline = _c.sent();
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_baselineDevices, new Set(baseline.images.flatMap(function (image) {
                        return image["system-entities"].map(function (_a) {
                            var device = _a["dev-entry"];
                            return device;
                        });
                    })), "f");
                    _a = promises_1.realpath;
                    return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-dmg-"))];
                case 3: return [4 /*yield*/, _a.apply(void 0, [_c.sent()])];
                case 4:
                    mountRoot = _c.sent();
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_mountRoot, mountRoot, "f");
                    _c.label = 5;
                case 5:
                    _c.trys.push([5, 8, , 9]);
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_attachMayHaveMounted, true, "f");
                    return [4 /*yield*/, runChecked(this.host, [
                            "attach",
                            "-readonly",
                            "-nobrowse",
                            "-plist",
                            "-mountroot",
                            mountRoot,
                            this.path,
                        ], signal, { timeoutMs: HDIUTIL_COMMAND_TIMEOUT_MS })];
                case 6:
                    attached = _c.sent();
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_attachOutputReturned, true, "f");
                    parsed = void 0;
                    try {
                        parsed = (0, NativeDmgOwnership_js_1.parseNativeDmgAttachOutput)(attached.stdout);
                    }
                    catch (cause) {
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "hdiutil returned a malformed attachment plist", { cause: cause });
                    }
                    if (parsed["system-entities"].length === 0)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "hdiutil returned no attached devices");
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_attachOutput, parsed, "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_resolveAttachOwnership).call(this)];
                case 7:
                    ownership = _c.sent();
                    if (ownership !== "owned")
                        throw new ArtifactReader_js_1.ArtifactReaderFailure(ownership === "unknown" ? "unavailable" : "path", ownership === "unknown"
                            ? "DMG attachment ownership is uncertain: ".concat((_b = __classPrivateFieldGet(this, _NativeDmgArtifactReader_ownershipUncertainty, "f")) !== null && _b !== void 0 ? _b : "no unique mount under the owned root")
                            : "hdiutil did not mount a new image beneath the owned root");
                    __classPrivateFieldGet(this, _NativeDmgArtifactReader_provenance, "f").push(command([
                        "attach",
                        "-readonly",
                        "-nobrowse",
                        "-plist",
                        "-mountroot",
                        mountRoot,
                        this.path,
                    ], ["read", "mount"]));
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_directory, new DirectoryArtifactReader_js_1.DirectoryArtifactReader(mountRoot), "f");
                    return [3 /*break*/, 9];
                case 8:
                    cause_6 = _c.sent();
                    if (cause_6 instanceof NativeDmgCommandFailure && cause_6.stdout !== "") {
                        try {
                            __classPrivateFieldSet(this, _NativeDmgArtifactReader_attachOutput, (0, NativeDmgOwnership_js_1.parseNativeDmgAttachOutput)(cause_6.stdout), "f");
                            __classPrivateFieldSet(this, _NativeDmgArtifactReader_attachOutputReturned, true, "f");
                        }
                        catch (_d) {
                            // The original command failure remains primary; fresh info still recovers mounts.
                        }
                    }
                    if (cause_6 instanceof NativeDmgCommandFailure && cause_6.processNotStarted) {
                        __classPrivateFieldSet(this, _NativeDmgArtifactReader_attachMayHaveMounted, false, "f");
                        __classPrivateFieldSet(this, _NativeDmgArtifactReader_ownershipUncertainty, undefined, "f");
                    }
                    throw cause_6;
                case 9: return [2 /*return*/];
            }
        });
    });
}, _NativeDmgArtifactReader_verify = function _NativeDmgArtifactReader_verify(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var arguments_, deadline, attempt, cause_7, unreadable, delayMs;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    arguments_ = ["verify", this.path];
                    deadline = performance.now() + HDIUTIL_COMMAND_TIMEOUT_MS;
                    attempt = 0;
                    _b.label = 1;
                case 1:
                    __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_throwIfVerificationCancelled).call(this, signal);
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 8]);
                    return [4 /*yield*/, runChecked(this.host, arguments_, signal, {
                            timeoutMs: Math.max(1, Math.ceil(deadline - performance.now())),
                        })];
                case 3:
                    _b.sent();
                    __classPrivateFieldGet(this, _NativeDmgArtifactReader_provenance, "f").push(command(arguments_, ["read"]));
                    return [2 /*return*/];
                case 4:
                    cause_7 = _b.sent();
                    if (!(cause_7 instanceof NativeDmgCommandFailure))
                        throw cause_7;
                    __classPrivateFieldGet(this, _NativeDmgArtifactReader_provenance, "f").push(command(arguments_, ["read"], cause_7.exitCode));
                    if (!cause_7.unrecognizedImage) return [3 /*break*/, 6];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_isUnreadableTarget).call(this, signal, cause_7)];
                case 5:
                    unreadable = _b.sent();
                    __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_throwIfVerificationCancelled).call(this, signal);
                    if (unreadable)
                        throw new NativeDmgCommandFailure({ reason: "io" }, cause_7.message, cause_7.stdout, __assign({ cause: cause_7.cause }, (cause_7.exitCode === null
                            ? {}
                            : { exitCode: cause_7.exitCode })));
                    _b.label = 6;
                case 6:
                    delayMs = VERIFY_SETTLE_DELAYS_MS[attempt];
                    // Retry only the producer's explicit transient diagnostic, or a localized
                    // refusal of a readable target that may be the same, before any mount.
                    if ((cause_7.verifyDiagnostic !== "Resource temporarily unavailable" &&
                        !cause_7.unrecognizedImage) ||
                        delayMs === undefined ||
                        deadline - performance.now() <= delayMs)
                        throw cause_7;
                    return [4 /*yield*/, ((_a = this.host.delay) !== null && _a !== void 0 ? _a : delay)(delayMs)];
                case 7:
                    _b.sent();
                    if (performance.now() >= deadline)
                        throw cause_7;
                    return [3 /*break*/, 8];
                case 8:
                    attempt += 1;
                    return [3 /*break*/, 1];
                case 9: return [2 /*return*/];
            }
        });
    });
}, _NativeDmgArtifactReader_readInfo = function _NativeDmgArtifactReader_readInfo() {
    return __awaiter(this, void 0, void 0, function () {
        var info;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, runChecked(this.host, ["info", "-plist"], undefined, {
                        timeoutMs: HDIUTIL_COMMAND_TIMEOUT_MS,
                    })];
                case 1:
                    info = _a.sent();
                    return [2 /*return*/, (0, NativeDmgOwnership_js_1.parseNativeDmgInfo)(info.stdout)];
            }
        });
    });
}, _NativeDmgArtifactReader_resolveAttachOwnership = function _NativeDmgArtifactReader_resolveAttachOwnership() {
    return __awaiter(this, void 0, void 0, function () {
        var mountRoot, ownership, _a, _i, _b, device;
        var _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    mountRoot = __classPrivateFieldGet(this, _NativeDmgArtifactReader_mountRoot, "f");
                    if (mountRoot === undefined)
                        throw new Error("DMG mount root is unavailable for ownership discovery");
                    _a = NativeDmgOwnership_js_1.resolveNativeDmgOwnership;
                    _c = {};
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_readInfo).call(this)];
                case 1:
                    ownership = _a.apply(void 0, [__assign.apply(void 0, [__assign.apply(void 0, [(_c.info = _d.sent(), _c), (__classPrivateFieldGet(this, _NativeDmgArtifactReader_attachOutput, "f") === undefined
                                    ? {}
                                    : { attachOutput: __classPrivateFieldGet(this, _NativeDmgArtifactReader_attachOutput, "f") })]), { attachOutputReturned: __classPrivateFieldGet(this, _NativeDmgArtifactReader_attachOutputReturned, "f"), mountRoot: mountRoot, baselineDevices: __classPrivateFieldGet(this, _NativeDmgArtifactReader_baselineDevices, "f") }])]);
                    if (ownership.status === "owned") {
                        __classPrivateFieldSet(this, _NativeDmgArtifactReader_devices, __spreadArray([], ownership.devices, true), "f");
                        if (ownership.source === "info")
                            for (_i = 0, _b = ownership.devices; _i < _b.length; _i++) {
                                device = _b[_i];
                                __classPrivateFieldGet(this, _NativeDmgArtifactReader_inventoryConfirmedDevices, "f").add(device);
                            }
                        __classPrivateFieldSet(this, _NativeDmgArtifactReader_attachMayHaveMounted, false, "f");
                        __classPrivateFieldSet(this, _NativeDmgArtifactReader_ownershipUncertainty, undefined, "f");
                        return [2 /*return*/, "owned"];
                    }
                    if (ownership.status === "unknown") {
                        __classPrivateFieldSet(this, _NativeDmgArtifactReader_ownershipUncertainty, ownership.reason, "f");
                        return [2 /*return*/, "unknown"];
                    }
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_attachMayHaveMounted, false, "f");
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_ownershipUncertainty, undefined, "f");
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_devices, [], "f");
                    return [2 /*return*/, "none"];
            }
        });
    });
}, _NativeDmgArtifactReader_cancelledVerification = function _NativeDmgArtifactReader_cancelledVerification(cause) {
    return new NativeDmgCommandFailure({ reason: "cancelled" }, "DMG operation cancelled", "", { cause: cause });
}, _NativeDmgArtifactReader_throwIfVerificationCancelled = function _NativeDmgArtifactReader_throwIfVerificationCancelled(signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_cancelledVerification).call(this, signal.reason);
}, _NativeDmgArtifactReader_isUnreadableTarget = function _NativeDmgArtifactReader_isUnreadableTarget(signal, primaryFailure) {
    return __awaiter(this, void 0, void 0, function () {
        var handle, cause_8, cancellation_1, failure, cancellation, owner, cause_9;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(this.path, __assign({ symlinks: "follow" }, (signal === undefined ? {} : { signal: signal })))];
                case 1:
                    handle = _a.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cause_8 = _a.sent();
                    if (cause_8 instanceof RegularFile_js_1.RegularFileAdmissionFailure) {
                        __classPrivateFieldSet(this, _NativeDmgArtifactReader_verificationProbeHandle, cause_8.owner, "f");
                        cancellation_1 = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause_8.cause);
                        failure = cancellation_1 === undefined
                            ? primaryFailure
                            : __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_cancelledVerification).call(this, cancellation_1.reason);
                        throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_8.cleanupCause, "DMG verification target descriptor ".concat(this.path)));
                    }
                    cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause_8);
                    if (cancellation !== undefined)
                        throw __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_cancelledVerification).call(this, cancellation.reason);
                    if (cause_8 instanceof RegularFile_js_1.NonRegularFileReadError)
                        return [2 /*return*/, false];
                    return [2 /*return*/, classifyCommandFailure(cause_8, undefined).reason === "io"];
                case 3:
                    owner = new OwnedFileHandle_js_1.OwnedFileHandle(handle);
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_verificationProbeHandle, owner, "f");
                    _a.label = 4;
                case 4:
                    _a.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, owner.close()];
                case 5:
                    _a.sent();
                    __classPrivateFieldSet(this, _NativeDmgArtifactReader_verificationProbeHandle, undefined, "f");
                    return [3 /*break*/, 7];
                case 6:
                    cause_9 = _a.sent();
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup((signal === null || signal === void 0 ? void 0 : signal.aborted) === true
                        ? __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_cancelledVerification).call(this, signal.reason)
                        : primaryFailure, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_9, "DMG verification target descriptor ".concat(this.path)));
                case 7:
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        throw __classPrivateFieldGet(this, _NativeDmgArtifactReader_instances, "m", _NativeDmgArtifactReader_cancelledVerification).call(this, signal.reason);
                    return [2 /*return*/, false];
            }
        });
    });
};
var failureMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
var processNotStarted = function (cause) {
    if (!(cause instanceof Error))
        return false;
    var syscall = Reflect.get(cause, "syscall");
    var code = Reflect.get(cause, "code");
    var errno = Reflect.get(cause, "errno");
    return (typeof syscall === "string" &&
        syscall.startsWith("spawn ") &&
        (typeof code === "string" ||
            typeof code === "number" ||
            typeof errno === "number"));
};
var runChecked = function (host, arguments_, signal, options) { return __awaiter(void 0, void 0, void 0, function () {
    var result, cause_10, output, failure, classification, details, unknownVerifyFailure;
    var _a, _b, _c, _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                _g.trys.push([0, 2, , 3]);
                return [4 /*yield*/, host.run(arguments_, signal, options)];
            case 1:
                result = _g.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_10 = _g.sent();
                if (cause_10 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                    throw cause_10;
                if (cause_10 instanceof Error && cause_10.name === "AbortError")
                    throw new NativeDmgCommandFailure({ reason: "cancelled" }, "DMG operation cancelled", (_b = (_a = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause_10)) === null || _a === void 0 ? void 0 : _a.stdout) !== null && _b !== void 0 ? _b : "", { cause: cause_10 });
                output = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause_10);
                throw new NativeDmgCommandFailure(classifyCommandFailure(cause_10, arguments_[0]), "hdiutil ".concat((_c = arguments_[0]) !== null && _c !== void 0 ? _c : "operation", " failed: ").concat(describeCommandFailure(cause_10, arguments_)), (_d = output === null || output === void 0 ? void 0 : output.stdout) !== null && _d !== void 0 ? _d : "", { cause: cause_10, processNotStarted: processNotStarted(cause_10) });
            case 3:
                if (result.exitCode !== 0) {
                    failure = __assign(__assign(__assign({ command: "/usr/bin/hdiutil", exitCode: result.exitCode }, (result.cause === undefined
                        ? {}
                        : { code: processExitCode(result.cause) })), { stdout: result.stdout }), (result.stderr === undefined ? {} : { stderr: result.stderr }));
                    classification = classifyCommandFailure(failure, arguments_[0]);
                    details = describeCommandFailure(failure, arguments_);
                    unknownVerifyFailure = arguments_[0] === "verify" && classification.reason === "unavailable";
                    throw new NativeDmgCommandFailure(classification, unknownVerifyFailure
                        ? "hdiutil verify failed; captured diagnostics do not establish the failure cause: ".concat(details)
                        : "hdiutil ".concat((_e = arguments_[0]) !== null && _e !== void 0 ? _e : "operation", " failed: ").concat(details), result.stdout, { cause: (_f = result.cause) !== null && _f !== void 0 ? _f : failure, exitCode: result.exitCode });
                }
                return [2 /*return*/, { stdout: result.stdout, exitCode: 0 }];
        }
    });
}); };
var describeCommandFailure = function (cause, arguments_) {
    var fields = {
        command: "/usr/bin/hdiutil",
        arguments: __spreadArray([], arguments_, true),
    };
    if (typeof cause === "object" && cause !== null) {
        for (var _i = 0, _a = [
            "code",
            "exitCode",
            "errno",
            "syscall",
            "signal",
            "stdout",
            "stderr",
        ]; _i < _a.length; _i++) {
            var key = _a[_i];
            var value = Reflect.get(cause, key);
            if (typeof value === "string" || typeof value === "number")
                fields[key] = value;
        }
        var code = Reflect.get(cause, "code");
        if (typeof code === "number")
            fields.exitCode = code;
    }
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        fields.message = cause.message;
    else if (cause instanceof Error)
        fields.message = cause.message;
    return JSON.stringify(fields);
};
var processExitCode = function (cause) {
    if (typeof cause !== "object" || cause === null)
        return undefined;
    var exitCode = Reflect.get(cause, "exitCode");
    if (typeof exitCode === "number")
        return exitCode;
    var code = Reflect.get(cause, "code");
    return typeof code === "number" ? code : undefined;
};
var processOutput = function (cause, field) {
    if (typeof cause !== "object" || cause === null)
        return "";
    var value = Reflect.get(cause, field);
    return typeof value === "string" ? value : "";
};
var classifyCommandFailure = function (cause, operation) {
    if (typeof cause !== "object" || cause === null)
        return { reason: "unavailable" };
    var code = Reflect.get(cause, "code");
    var exitCode = Reflect.get(cause, "exitCode");
    if (typeof code === "number" || typeof exitCode === "number") {
        if (operation !== "verify")
            return { reason: "unavailable" };
        return classifyVerifyFailure(processOutput(cause, "stdout"), processOutput(cause, "stderr"));
    }
    if (code === "ENOENT") {
        var syscall = Reflect.get(cause, "syscall");
        return {
            reason: typeof syscall === "string" && syscall.startsWith("spawn")
                ? "unavailable"
                : "io",
        };
    }
    if (code === "EACCES" ||
        code === "EPERM" ||
        code === "EIO" ||
        code === "ENOTDIR" ||
        code === "EISDIR" ||
        code === "ENODEV" ||
        code === "EROFS" ||
        code === "EMFILE" ||
        code === "ENFILE")
        return { reason: "io" };
    return { reason: "unavailable" };
};
var classifyVerifyFailure = function (stdout, stderr) {
    var _a;
    var diagnostic = verifyFailureDiagnostic(stdout, stderr);
    var reason = verifyFailureReason(diagnostic);
    var untranslated = reason === undefined
        ? untranslatedVerifyFailure(stdout, stderr)
        : undefined;
    return __assign(__assign(__assign({}, untranslated), { reason: (_a = reason !== null && reason !== void 0 ? reason : untranslated === null || untranslated === void 0 ? void 0 : untranslated.reason) !== null && _a !== void 0 ? _a : "unavailable" }), (diagnostic === undefined ? {} : { verifyDiagnostic: diagnostic }));
};
var verifyFailureReason = function (diagnostic) {
    switch (diagnostic) {
        // hdiutil follows AppleLanguages, so en-GB and en-AU spell it "recognised".
        case "image not recognized":
        case "image not recognised":
            return "format";
        case "invalid checksum":
        case "image data corrupted":
            return "integrity";
        case "No such file or directory":
        case "Permission denied":
        case "Input/output error":
            return "io";
        case "Resource temporarily unavailable":
            return "unavailable";
        default:
            return undefined;
    }
};
var verifyFailureDiagnostic = function (stdout, stderr) {
    var _a;
    var prefix = "hdiutil: verify failed - ";
    return (_a = outputLines(stdout, stderr)
        .find(function (line) { return line.startsWith(prefix); })) === null || _a === void 0 ? void 0 : _a.slice(prefix.length);
};
// hdiutil localizes the trailing failure reason but not its own status lines.
var INVALID_CHECKSUM_LINE = /^hdiutil: verify: checksum of ".*" is INVALID$/u;
var UNRECOGNIZED_IMAGE_LINE = /^hdiutil: verify: unable to recognize ".*" as a disk image\./u;
var untranslatedVerifyFailure = function (stdout, stderr) {
    var lines = outputLines(stdout, stderr);
    if (lines.some(function (line) { return INVALID_CHECKSUM_LINE.test(line); }))
        return { reason: "integrity" };
    // Malformed, unreadable and transiently busy targets all produce this line;
    // only the localized reason distinguishes them, so the cause stays unknown.
    if (lines.some(function (line) { return UNRECOGNIZED_IMAGE_LINE.test(line); }))
        return { reason: "unavailable", unrecognizedImage: true };
    return undefined;
};
var outputLines = function (stdout, stderr) {
    return "".concat(stdout, "\n").concat(stderr).split(/\r?\n/u).map(function (line) { return line.trim(); });
};
var command = function (arguments_, effects, exitCode) {
    if (exitCode === void 0) { exitCode = 0; }
    return ({
        tool: "/usr/bin/hdiutil",
        arguments: __spreadArray([], arguments_, true),
        tool_version: null,
        executable_sha256: null,
        exit_code: exitCode,
        effects: effects,
    });
};
