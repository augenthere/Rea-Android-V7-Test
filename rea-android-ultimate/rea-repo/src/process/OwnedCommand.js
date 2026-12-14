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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _OwnedCommandFailure_cancellation;
Object.defineProperty(exports, "__esModule", { value: true });
exports.runOwnedCommand = exports.ownedCommandResources = exports.OwnedCommandFailure = void 0;
var DarwinProcessRunTokenReader_js_1 = require("./DarwinProcessRunTokenReader.js");
var promises_1 = require("node:stream/promises");
var ProviderProcess_js_1 = require("./ProviderProcess.js");
var ProcessOwnership_js_1 = require("./ProcessOwnership.js");
var AbortablePromise_js_1 = require("./AbortablePromise.js");
var ProviderDeadline_js_1 = require("./ProviderDeadline.js");
/** A short-lived command failed its lifecycle or complete-output contract. */
var OwnedCommandFailure = /** @class */ (function (_super) {
    __extends(OwnedCommandFailure, _super);
    function OwnedCommandFailure(reason, message, snapshot, cleanupFailure, options, resources, cleanupOwner) {
        if (snapshot === void 0) { snapshot = null; }
        if (cleanupFailure === void 0) { cleanupFailure = null; }
        if (resources === void 0) { resources = []; }
        var _a;
        var _this = _super.call(this, message, options) || this;
        _this.reason = reason;
        _this.snapshot = snapshot;
        _this.cleanupFailure = cleanupFailure;
        _this.resources = resources;
        _this.cleanupOwner = cleanupOwner;
        _OwnedCommandFailure_cancellation.set(_this, void 0);
        __classPrivateFieldSet(_this, _OwnedCommandFailure_cancellation, (options === null || options === void 0 ? void 0 : options.cancellation) === undefined
            ? undefined
            : { reason: options.cancellation.reason }, "f");
        _this.processError = options === null || options === void 0 ? void 0 : options.processError;
        _this.cleanupResult = options === null || options === void 0 ? void 0 : options.cleanupResult;
        _this.collectionFailure = (_a = options === null || options === void 0 ? void 0 : options.collectionFailure) !== null && _a !== void 0 ? _a : false;
        _this.preparationFailure = options === null || options === void 0 ? void 0 : options.preparationFailure;
        return _this;
    }
    Object.defineProperty(OwnedCommandFailure.prototype, "cancellation", {
        /** Opaque caller reason observed by the owner, distinct from physical causes. */
        get: function () {
            return __classPrivateFieldGet(this, _OwnedCommandFailure_cancellation, "f");
        },
        enumerable: false,
        configurable: true
    });
    return OwnedCommandFailure;
}(Error));
exports.OwnedCommandFailure = OwnedCommandFailure;
_OwnedCommandFailure_cancellation = new WeakMap();
/** Report recorded launch identities; these labels do not authorize signaling. */
var ownedCommandResources = function (ownership, directory) { return __spreadArray(__spreadArray([
    ownership.runId
], (directory === undefined ? [] : [directory]), true), [
    "pid:".concat(ownership.leaderPid),
    "process-group:".concat(ownership.processGroupId),
], false); };
exports.ownedCommandResources = ownedCommandResources;
/** Execute a single owned process with independent cleanup and bounded diagnostic retention. */
var runOwnedCommand = function (spawn_1, limits_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([spawn_1, limits_1], args_1, true), void 0, function (spawn, limits, options) {
        var callerSignal, deadline;
        var _a, _b;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    callerSignal = (_a = options.signal) !== null && _a !== void 0 ? _a : spawn.signal;
                    if (callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted)
                        throw new OwnedCommandFailure("cancelled", "Command cancelled before launch.", null, null, { cancellation: { reason: callerSignal.reason } });
                    deadline = new ProviderDeadline_js_1.ProviderStartupDeadline(limits.timeoutMs, callerSignal);
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, , 3, 4]);
                    return [4 /*yield*/, collectOwnedCommand(spawn, limits, (_b = options.launcher) !== null && _b !== void 0 ? _b : ProviderProcess_js_1.spawnOwnedProviderProcess, deadline, callerSignal, options.retainCleanup)];
                case 2: return [2 /*return*/, _c.sent()];
                case 3:
                    deadline.dispose();
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    });
};
exports.runOwnedCommand = runOwnedCommand;
var collectOwnedCommand = function (spawn, limits, launcher, deadline, callerSignal, retainCleanup) { return __awaiter(void 0, void 0, void 0, function () {
    var signal, launched, cause_1, preparationFailure, interruption, exceeded, processFailure, processError, supervisor, abandoned, consumed, failure, interruption_1, sinkFailure, snapshot_1, interruption, acceptedNonzeroExit, cause_2, stopped, snapshot, cancellation;
    var _a, _b, _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                signal = deadline.signal;
                _f.label = 1;
            case 1:
                _f.trys.push([1, 3, , 4]);
                return [4 /*yield*/, launcher(__assign(__assign({}, spawn), { signal: signal }))];
            case 2:
                launched = _f.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _f.sent();
                preparationFailure = cause_1 instanceof DarwinProcessRunTokenReader_js_1.DarwinProcessOwnershipInspectionError &&
                    !(signal.aborted && cause_1 === signal.reason)
                    ? cause_1
                    : undefined;
                // Preparation owns its physical outcome and any retained helper resources.
                if (preparationFailure !== undefined &&
                    preparationFailure.cancellation === undefined)
                    throw preparationFailure;
                interruption = deadline.interruption;
                if (interruption !== undefined)
                    throw new OwnedCommandFailure(interruption, interruption === "cancelled"
                        ? "Command cancelled during ownership preparation."
                        : "Command deadline elapsed during ownership preparation.", null, null, __assign(__assign({ cause: cause_1 }, (interruption === "cancelled"
                        ? {
                            cancellation: { reason: signal.reason },
                        }
                        : {})), (preparationFailure === undefined ? {} : { preparationFailure: preparationFailure })));
                throw cause_1;
            case 4:
                exceeded = false;
                supervisor = new ProviderProcess_js_1.ProviderProcessSupervisor(__assign(__assign({}, launched), { ownsProcessLifetime: true, cleanup: (_a = launched.cleanup) !== null && _a !== void 0 ? _a : (function () { return (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(launched.ownership); }) }), {
                    captureStdout: limits.stdout === undefined,
                    maxDiagnosticBytes: limits.diagnosticBytes,
                    onDiagnostic: function (event) {
                        if (event.type === "output" && event.truncated === true)
                            exceeded = true;
                        if (event.type === "error") {
                            processFailure !== null && processFailure !== void 0 ? processFailure : (processFailure = event.message);
                            processError !== null && processError !== void 0 ? processError : (processError = event.cause);
                        }
                    },
                });
                abandoned = new AbortController();
                consumed = consumeStdout(launched.process.stdout, limits.stdout, AbortSignal.any([signal, abandoned.signal]));
                void consumed.then(function (failed) {
                    processFailure !== null && processFailure !== void 0 ? processFailure : (processFailure = failed);
                });
                _f.label = 5;
            case 5:
                _f.trys.push([5, 11, , 12]);
                _f.label = 6;
            case 6: return [4 /*yield*/, supervisor.waitForOutputClose(10)];
            case 7:
                if (!!(_f.sent())) return [3 /*break*/, 9];
                interruption_1 = deadline.interruption;
                if (interruption_1 !== undefined)
                    throw new OwnedCommandFailure(interruption_1, interruption_1 === "cancelled"
                        ? "Command cancelled."
                        : "Command deadline elapsed.", null, null, interruption_1 === "cancelled"
                        ? { cancellation: { reason: signal.reason } }
                        : undefined);
                if (exceeded)
                    throw new OwnedCommandFailure("output-limit", "Command diagnostic output exceeded its complete-output budget.");
                if (processFailure !== undefined)
                    throw new OwnedCommandFailure("process", processFailure, null, null, {
                        processError: processError,
                        collectionFailure: true,
                    });
                return [4 /*yield*/, (0, ProviderDeadline_js_1.waitForAbortableDelay)(25, signal)];
            case 8:
                _f.sent();
                return [3 /*break*/, 6];
            case 9: return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)(consumed, signal)];
            case 10:
                sinkFailure = _f.sent();
                if (sinkFailure !== AbortablePromise_js_1.ABORTED)
                    processFailure !== null && processFailure !== void 0 ? processFailure : (processFailure = sinkFailure);
                snapshot_1 = supervisor.snapshot();
                interruption = deadline.interruption;
                if (interruption !== undefined)
                    throw new OwnedCommandFailure(interruption, interruption === "cancelled"
                        ? "Command cancelled."
                        : "Command deadline elapsed.", snapshot_1, null, interruption === "cancelled"
                        ? { cancellation: { reason: signal.reason } }
                        : undefined);
                if (exceeded)
                    throw new OwnedCommandFailure("output-limit", "Command diagnostic output exceeded its complete-output budget.", snapshot_1);
                acceptedNonzeroExit = limits.acceptNonZeroExit === true &&
                    snapshot_1.exitCode !== null &&
                    snapshot_1.exitCode !== undefined &&
                    snapshot_1.exitCode !== 0 &&
                    snapshot_1.signal === null;
                if (processFailure !== undefined ||
                    ((snapshot_1.exitCode !== 0 || snapshot_1.signal !== null) &&
                        !acceptedNonzeroExit))
                    throw new OwnedCommandFailure("process", processFailure !== null && processFailure !== void 0 ? processFailure : "Command failed; inspect its exit status and diagnostics.", snapshot_1, null, { processError: processError, collectionFailure: processFailure !== undefined });
                (_b = limits.observeCompleted) === null || _b === void 0 ? void 0 : _b.call(limits, snapshot_1);
                return [3 /*break*/, 12];
            case 11:
                cause_2 = _f.sent();
                failure =
                    cause_2 instanceof OwnedCommandFailure
                        ? cause_2
                        : new OwnedCommandFailure("process", "Command collection failed.", null, null, { cause: cause_2 });
                return [3 /*break*/, 12];
            case 12:
                // A finished sink ignores this; an unfinished one is destroyed.
                abandoned.abort();
                return [4 /*yield*/, supervisor.stop()];
            case 13:
                stopped = _f.sent();
                snapshot = supervisor.snapshot();
                cancellation = (_c = failure === null || failure === void 0 ? void 0 : failure.cancellation) !== null && _c !== void 0 ? _c : ((callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted) ? { reason: callerSignal.reason } : undefined);
                if (stopped.status === "incomplete" && retainCleanup !== undefined)
                    retainCleanup(supervisor, stopped);
                else if (stopped.status === "incomplete")
                    throw new OwnedCommandFailure((_d = failure === null || failure === void 0 ? void 0 : failure.reason) !== null && _d !== void 0 ? _d : "process", (_e = failure === null || failure === void 0 ? void 0 : failure.message) !== null && _e !== void 0 ? _e : "Command cleanup failed.", snapshot, stopped.reason, __assign(__assign(__assign({ cancellation: cancellation }, (failure === undefined
                        ? {}
                        : { cause: failure, processError: failure.processError })), (stopped.cleanupResult === undefined
                        ? {}
                        : { cleanupResult: stopped.cleanupResult })), ((failure === null || failure === void 0 ? void 0 : failure.collectionFailure) === true
                        ? { collectionFailure: true }
                        : {})), (0, exports.ownedCommandResources)(launched.ownership, spawn.cwd), supervisor);
                if (failure !== undefined)
                    throw new OwnedCommandFailure(failure.reason, failure.message, snapshot, failure.cleanupFailure, __assign(__assign({ cause: failure, cancellation: cancellation, processError: failure.processError }, (failure.cleanupResult === undefined
                        ? {}
                        : { cleanupResult: failure.cleanupResult })), (failure.collectionFailure ? { collectionFailure: true } : {})), failure.resources);
                if (callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted)
                    throw new OwnedCommandFailure("cancelled", "Command cancelled.", snapshot, null, {
                        cancellation: { reason: callerSignal.reason },
                    });
                return [2 /*return*/, snapshot];
        }
    });
}); };
/**
 * Pipe stdout into its sink until `signal` aborts, which destroys both; settles
 * with a failure message, never rejects.
 */
var consumeStdout = function (stdout, sink, signal) {
    if (sink === undefined)
        return Promise.resolve(undefined);
    if (stdout === null) {
        sink.destroy();
        return Promise.resolve("stdout stream is unavailable");
    }
    return (0, promises_1.pipeline)(stdout, sink, { signal: signal }).then(function () { return undefined; }, function (cause) {
        return "stdout stream failed: ".concat(cause instanceof Error ? cause.message : String(cause));
    });
};
