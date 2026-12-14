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
var _GdbSessionManager_instances, _GdbSessionManager_sessions, _GdbSessionManager_activeStarts, _GdbSessionManager_command, _GdbSessionManager_environment, _GdbSessionManager_commandTimeoutMs, _GdbSessionManager_startupTimeoutMs, _GdbSessionManager_platform, _GdbSessionManager_stopProcess, _GdbSessionManager_spawnProcess, _GdbSessionManager_verifyInferiorOutputSink, _GdbSessionManager_readInferiorProcessStartTime, _GdbSessionManager_maxSessions, _GdbSessionManager_maxCommandOutputBytes, _GdbSessionManager_sessionReservations, _GdbSessionManager_closing, _GdbSessionManager_closePromise, _GdbSessionManager_startWithReservation, _GdbSessionManager_startReserved, _GdbSessionManager_startProtocol, _GdbSessionManager_drainStartsAndCloseSessions, _GdbSessionManager_serialize, _GdbSessionManager_receive, _GdbSessionManager_appendLineBytes, _GdbSessionManager_failProtocol, _GdbSessionManager_stopAfterProtocolFailure, _GdbSessionManager_stopDebuggerOnly, _GdbSessionManager_retainCleanupFailure, _GdbSessionManager_detachInferior, _GdbSessionManager_settleExitedCommands, _GdbSessionManager_waitForStdoutSettlement, _GdbSessionManager_request;
Object.defineProperty(exports, "__esModule", { value: true });
exports.waitForGdbCommandTurn = exports.commandMayChangeInferiorOutput = exports.gdbOneShotCommandMayInvalidateDetachProof = exports.miStringField = exports.GdbSessionManager = exports.gdbErrorMessage = exports.gdbThreadGroupCount = exports.gdbThreadGroupPids = exports.GDB_PROVIDER_IDENTITY = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var node_buffer_1 = require("node:buffer");
var promises_1 = require("node:fs/promises");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var evidence_js_1 = require("../domain/evidence.js");
var result_js_1 = require("../domain/result.js");
var ProviderProcess_js_1 = require("../process/ProviderProcess.js");
var ownedDebuggerSession_js_1 = require("../process/ownedDebuggerSession.js");
var ProcessOwnershipObservation_js_1 = require("../process/ProcessOwnershipObservation.js");
var STARTUP_TIMEOUT_MS = 10000;
var COMMAND_TIMEOUT_MS = 120000;
var MAX_COMMAND_OUTPUT_BYTES = 16 * 1024 * 1024;
var MAX_COMMAND_OUTPUT_RECORDS = 16384;
var MAX_MI_LINE_BYTES = 16 * 1024 * 1024;
var MAX_RECENT_MI_LINE_BYTES = 64 * 1024;
var MAX_DIAGNOSTIC_BYTES = 64 * 1024;
var DEFAULT_MAX_SESSIONS = 8;
var MAX_PENDING_GDB_COMMANDS = 16;
var RECENT_RECORD_TRUNCATION_MARKER = "[recent record truncated]";
exports.GDB_PROVIDER_IDENTITY = {
    id: "gnu.gdb",
    name: "GNU GDB",
    version: null,
};
var GdbCommandTimeoutError = /** @class */ (function (_super) {
    __extends(GdbCommandTimeoutError, _super);
    function GdbCommandTimeoutError(partial, evidence, timeoutMs) {
        var _this = _super.call(this, "gdb_console", timeoutMs) || this;
        _this.partial = partial;
        _this.evidence = evidence;
        return _this;
    }
    return GdbCommandTimeoutError;
}(analysisErrorCore_js_1.AnalysisTimeoutError));
var truncateUtf8RecordPrefix = function (line) {
    var budget = MAX_RECENT_MI_LINE_BYTES -
        Buffer.byteLength(RECENT_RECORD_TRUNCATION_MARKER, "utf8");
    var prefix = "";
    var retainedBytes = 0;
    for (var _i = 0, line_1 = line; _i < line_1.length; _i++) {
        var codePoint = line_1[_i];
        var codePointBytes = Buffer.byteLength(codePoint, "utf8");
        if (retainedBytes + codePointBytes > budget)
            break;
        prefix += codePoint;
        retainedBytes += codePointBytes;
    }
    return "".concat(prefix).concat(RECENT_RECORD_TRUNCATION_MARKER);
};
/** Bound parser memory when a capped MI record contains extreme nesting. */
var MAX_GDB_MI_NESTED_VALUE_FRAMES = 256;
/** Parse a complete MI result record and retain the unique top-level groups list span. */
var gdbMiGroupsListSpan = function (mi) {
    var _a;
    var prefix = (_a = /^(?:\d+)?\^done/u.exec(mi)) === null || _a === void 0 ? void 0 : _a[0];
    if (prefix === undefined)
        return undefined;
    var isNameCharacter = function (character) {
        return character !== undefined &&
            !/[=,{}[\]"\s]/u.test(character) &&
            character.charCodeAt(0) >= 0x20;
    };
    var readName = function (start) {
        if (!isNameCharacter(mi[start]))
            return start;
        var cursor = start;
        while (isNameCharacter(mi[cursor]))
            cursor += 1;
        return cursor;
    };
    var readString = function (start) {
        var _a, _b;
        for (var cursor_1 = start + 1; cursor_1 < mi.length; cursor_1 += 1) {
            var character = mi[cursor_1];
            if (character === '"')
                return cursor_1 + 1;
            if (character === "\\") {
                cursor_1 += 1;
                var escaped = mi[cursor_1];
                if (escaped === undefined)
                    return undefined;
                if (escaped === "x") {
                    var startHex = cursor_1 + 1;
                    cursor_1 = startHex;
                    while (/[0-9a-f]/iu.test((_a = mi[cursor_1]) !== null && _a !== void 0 ? _a : ""))
                        cursor_1 += 1;
                    if (cursor_1 === startHex)
                        return undefined;
                    cursor_1 -= 1;
                }
                else if (/[0-7]/u.test(escaped)) {
                    var digits = 1;
                    while (digits < 3 && /[0-7]/u.test((_b = mi[cursor_1 + 1]) !== null && _b !== void 0 ? _b : "")) {
                        cursor_1 += 1;
                        digits += 1;
                    }
                }
                else if (!/^[abfnrtv\\'"?]$/u.test(escaped))
                    return undefined;
            }
            else if (mi.charCodeAt(cursor_1) < 0x20)
                return undefined;
        }
        return undefined;
    };
    var stack = [];
    var groupSpan;
    var groupSeen = false;
    var cursor = prefix.length;
    var valueStart = -1;
    var pendingGroupList = false;
    var completeValue = function () {
        var parent = stack.at(-1);
        if (parent !== undefined)
            parent.phase = "afterItem";
    };
    var beginValue = function () {
        var character = mi[cursor];
        if (pendingGroupList && character !== "[")
            return false;
        if (character === '"') {
            var end = readString(cursor);
            if (end === undefined)
                return false;
            cursor = end;
            completeValue();
            return true;
        }
        if (character === "[" || character === "{") {
            var kind = character === "[" ? "list" : "tuple";
            var groupInventory = pendingGroupList;
            if (groupInventory && kind !== "list")
                return false;
            if (stack.length >= MAX_GDB_MI_NESTED_VALUE_FRAMES)
                return false;
            var parent_1 = stack.at(-1);
            var groupTuple = kind === "tuple" && (parent_1 === null || parent_1 === void 0 ? void 0 : parent_1.groupInventory) === true;
            pendingGroupList = false;
            cursor += 1;
            stack.push({
                kind: kind,
                close: kind === "list" ? "]" : "}",
                groupInventory: groupInventory,
                groupStart: groupInventory ? valueStart : undefined,
                groupTuple: groupTuple,
                phase: "first",
                listItems: undefined,
                groupIdSeen: false,
            });
            return true;
        }
        return false;
    };
    while (true) {
        var frame = stack.at(-1);
        if (frame === undefined) {
            if (cursor === mi.length)
                break;
            if (mi[cursor] !== ",")
                return undefined;
            cursor += 1;
            var nameEnd = readName(cursor);
            if (nameEnd === cursor || mi[nameEnd] !== "=")
                return undefined;
            var name_1 = mi.slice(cursor, nameEnd);
            if (name_1 === "groups") {
                if (groupSeen)
                    return undefined;
                groupSeen = true;
                valueStart = nameEnd + 1;
                pendingGroupList = true;
            }
            cursor = nameEnd + 1;
            if (!beginValue())
                return undefined;
            continue;
        }
        if (frame.phase === "afterItem") {
            if (mi[cursor] === ",") {
                cursor += 1;
                frame.phase = "afterComma";
                continue;
            }
            if (mi[cursor] !== frame.close)
                return undefined;
            if (frame.groupTuple && !frame.groupIdSeen)
                return undefined;
            cursor += 1;
            stack.pop();
            if (frame.groupInventory) {
                if (frame.groupStart === undefined)
                    return undefined;
                groupSpan = { start: frame.groupStart, end: cursor };
            }
            completeValue();
            continue;
        }
        if (frame.phase === "first" && mi[cursor] === frame.close) {
            if (frame.groupTuple && !frame.groupIdSeen)
                return undefined;
            cursor += 1;
            stack.pop();
            if (frame.groupInventory) {
                if (frame.groupStart === undefined)
                    return undefined;
                groupSpan = { start: frame.groupStart, end: cursor };
            }
            completeValue();
            continue;
        }
        if (frame.phase === "first" || frame.phase === "afterComma") {
            if (frame.kind === "tuple") {
                var nameEnd_1 = readName(cursor);
                if (nameEnd_1 === cursor || mi[nameEnd_1] !== "=")
                    return undefined;
                if (frame.groupTuple && mi.slice(cursor, nameEnd_1) === "id") {
                    if (frame.groupIdSeen || mi[nameEnd_1 + 1] !== '"')
                        return undefined;
                    frame.groupIdSeen = true;
                }
                cursor = nameEnd_1 + 1;
                if (!beginValue())
                    return undefined;
                continue;
            }
            var nameEnd = readName(cursor);
            var itemIsResult = nameEnd > cursor && mi[nameEnd] === "=";
            var itemKind = itemIsResult ? "result" : "value";
            if (frame.listItems !== undefined && frame.listItems !== itemKind)
                return undefined;
            frame.listItems = itemKind;
            if (frame.groupInventory && (itemIsResult || mi[cursor] !== "{"))
                return undefined;
            if (itemIsResult)
                cursor = nameEnd + 1;
            if (!beginValue())
                return undefined;
            continue;
        }
        return undefined;
    }
    return groupSpan;
};
/** @internal Pure parser for live PIDs in recursive GDB MI thread groups. */
var gdbThreadGroupPids = function (mi) {
    var groupsSpan = gdbMiGroupsListSpan(mi);
    if (groupsSpan === undefined)
        return undefined;
    var start = groupsSpan.start + 1;
    var squareDepth = 1;
    var objectDepth = 0;
    var quoted = false;
    var escaped = false;
    var pids = [];
    var fieldStart = start;
    var pidStart;
    var hasLivePid = false;
    var currentPid;
    for (var index = start; index < mi.length; index += 1) {
        var character = mi[index];
        if (quoted) {
            if (escaped)
                escaped = false;
            else if (character === "\\")
                escaped = true;
            else if (character === '"') {
                quoted = false;
                if (pidStart !== undefined) {
                    var pid = mi.slice(pidStart, index);
                    if (!/^[1-9]\d*$/u.test(pid))
                        return undefined;
                    hasLivePid = true;
                    currentPid = pid;
                    pidStart = undefined;
                }
            }
            continue;
        }
        if ((mi[index - 1] === "{" || mi[index - 1] === ",") &&
            mi.startsWith("groups=", index))
            return undefined;
        if (character === '"') {
            if (squareDepth === 1 &&
                objectDepth === 1 &&
                mi.slice(fieldStart, index) === "pid=") {
                if (hasLivePid)
                    return undefined;
                pidStart = index + 1;
            }
            quoted = true;
            continue;
        }
        if (character === "[")
            squareDepth += 1;
        else if (character === "]") {
            squareDepth -= 1;
            if (squareDepth === 0) {
                if (objectDepth !== 0 || index + 1 !== groupsSpan.end)
                    return undefined;
                return pids;
            }
        }
        else if (character === "{") {
            if (squareDepth === 1 && objectDepth === 0) {
                hasLivePid = false;
                currentPid = undefined;
                fieldStart = index + 1;
            }
            objectDepth += 1;
        }
        else if (character === "}") {
            if (squareDepth === 1 && objectDepth === 1) {
                var field = mi.slice(fieldStart, index);
                if (field.startsWith("pid=") && !/^pid="[1-9]\d*"$/u.test(field))
                    return undefined;
            }
            objectDepth -= 1;
            if (objectDepth < 0)
                return undefined;
            if (squareDepth === 1 && objectDepth === 0 && hasLivePid) {
                if (currentPid === undefined)
                    return undefined;
                pids.push(currentPid);
            }
        }
        else if (character === "," && squareDepth === 1 && objectDepth === 1) {
            var field = mi.slice(fieldStart, index);
            if (field.startsWith("pid=") && !/^pid="[1-9]\d*"$/u.test(field))
                return undefined;
            fieldStart = index + 1;
        }
    }
    return undefined;
};
exports.gdbThreadGroupPids = gdbThreadGroupPids;
/** @internal Pure count of recursive GDB MI groups with live PIDs. */
var gdbThreadGroupCount = function (mi) {
    var pids = (0, exports.gdbThreadGroupPids)(mi);
    return pids === null || pids === void 0 ? void 0 : pids.length;
};
exports.gdbThreadGroupCount = gdbThreadGroupCount;
var verifyGdbInferiorOutputSink = function (pid, selectedTty, rememberIdentity) { return __awaiter(void 0, void 0, void 0, function () {
    var statPath, before, _a, ttyPath, tty, _i, _b, descriptor, descriptorPath, destination, observed, _c, after, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                if (process.platform !== "linux")
                    throw new Error("GDB cannot confirm live inferior output descriptors outside Linux /proc.");
                statPath = "/proc/".concat(pid, "/stat");
                _a = ProcessOwnershipObservation_js_1.parseLinuxProcessStartTime;
                return [4 /*yield*/, (0, promises_1.readFile)(statPath, "utf8")];
            case 1:
                before = _a.apply(void 0, [_e.sent()]);
                if (before === undefined)
                    throw new Error("GDB could not establish the live inferior identity.");
                return [4 /*yield*/, (0, promises_1.realpath)(selectedTty)];
            case 2:
                ttyPath = _e.sent();
                return [4 /*yield*/, (0, promises_1.stat)(ttyPath)];
            case 3:
                tty = _e.sent();
                if ((tty.mode & node_fs_1.constants.S_IFMT) !== node_fs_1.constants.S_IFCHR)
                    throw new Error("The selected GDB output sink is not a character device.");
                _i = 0, _b = ["1", "2"];
                _e.label = 4;
            case 4:
                if (!(_i < _b.length)) return [3 /*break*/, 10];
                descriptor = _b[_i];
                descriptorPath = "/proc/".concat(pid, "/fd/").concat(descriptor);
                return [4 /*yield*/, (0, promises_1.readlink)(descriptorPath)];
            case 5:
                destination = _e.sent();
                return [4 /*yield*/, (0, promises_1.stat)(descriptorPath)];
            case 6:
                observed = _e.sent();
                _c = observed.dev !== tty.dev ||
                    observed.ino !== tty.ino ||
                    (observed.mode & node_fs_1.constants.S_IFMT) !== node_fs_1.constants.S_IFCHR;
                if (_c) return [3 /*break*/, 8];
                return [4 /*yield*/, (0, promises_1.realpath)(destination)];
            case 7:
                _c = (_e.sent()) !== ttyPath;
                _e.label = 8;
            case 8:
                if (_c)
                    throw new Error("GDB inferior descriptor ".concat(descriptor, " no longer points to the selected TTY."));
                _e.label = 9;
            case 9:
                _i++;
                return [3 /*break*/, 4];
            case 10:
                _d = ProcessOwnershipObservation_js_1.parseLinuxProcessStartTime;
                return [4 /*yield*/, (0, promises_1.readFile)(statPath, "utf8")];
            case 11:
                after = _d.apply(void 0, [_e.sent()]);
                if (after !== before)
                    throw new Error("The GDB inferior identity changed during descriptor readback.");
                rememberIdentity({ pid: pid, startTime: before });
                return [2 /*return*/];
        }
    });
}); };
var GdbCommandProcessExitError = /** @class */ (function (_super) {
    __extends(GdbCommandProcessExitError, _super);
    function GdbCommandProcessExitError(partial) {
        var _this = _super.call(this, "GDB exited before returning the active MI command result (exit code ".concat(String(partial.process_exit_code), ", signal ").concat(String(partial.process_exit_signal), ").")) || this;
        _this.partial = partial;
        return _this;
    }
    return GdbCommandProcessExitError;
}(Error));
var GdbProtocolFailureError = /** @class */ (function (_super) {
    __extends(GdbProtocolFailureError, _super);
    function GdbProtocolFailureError(message, partial) {
        var _this = _super.call(this, message) || this;
        _this.partial = partial;
        return _this;
    }
    return GdbProtocolFailureError;
}(Error));
/** @internal Convert an unknown boundary failure without dropping non-Error values. */
var gdbErrorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
exports.gdbErrorMessage = gdbErrorMessage;
/** Owns persistent GDB/MI sessions independently from the active binary target. */
var GdbSessionManager = /** @class */ (function () {
    function GdbSessionManager(options) {
        if (options === void 0) { options = {}; }
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
        _GdbSessionManager_instances.add(this);
        _GdbSessionManager_sessions.set(this, new Map());
        _GdbSessionManager_activeStarts.set(this, new Map());
        _GdbSessionManager_command.set(this, void 0);
        _GdbSessionManager_environment.set(this, void 0);
        _GdbSessionManager_commandTimeoutMs.set(this, void 0);
        _GdbSessionManager_startupTimeoutMs.set(this, void 0);
        _GdbSessionManager_platform.set(this, void 0);
        _GdbSessionManager_stopProcess.set(this, void 0);
        _GdbSessionManager_spawnProcess.set(this, void 0);
        _GdbSessionManager_verifyInferiorOutputSink.set(this, void 0);
        _GdbSessionManager_readInferiorProcessStartTime.set(this, void 0);
        _GdbSessionManager_maxSessions.set(this, void 0);
        _GdbSessionManager_maxCommandOutputBytes.set(this, void 0);
        _GdbSessionManager_sessionReservations.set(this, 0);
        _GdbSessionManager_closing.set(this, false);
        _GdbSessionManager_closePromise.set(this, void 0);
        __classPrivateFieldSet(this, _GdbSessionManager_environment, __assign({}, ((_a = options.environment) !== null && _a !== void 0 ? _a : process.env)), "f");
        __classPrivateFieldSet(this, _GdbSessionManager_command, (_b = __classPrivateFieldGet(this, _GdbSessionManager_environment, "f").REA_GDB_COMMAND) !== null && _b !== void 0 ? _b : "gdb", "f");
        __classPrivateFieldSet(this, _GdbSessionManager_commandTimeoutMs, (_c = options.commandTimeoutMs) !== null && _c !== void 0 ? _c : COMMAND_TIMEOUT_MS, "f");
        __classPrivateFieldSet(this, _GdbSessionManager_startupTimeoutMs, (_d = options.startupTimeoutMs) !== null && _d !== void 0 ? _d : STARTUP_TIMEOUT_MS, "f");
        __classPrivateFieldSet(this, _GdbSessionManager_platform, (_e = options.platform) !== null && _e !== void 0 ? _e : process.platform, "f");
        __classPrivateFieldSet(this, _GdbSessionManager_stopProcess, (_f = options.stopProcess) !== null && _f !== void 0 ? _f : ownedDebuggerSession_js_1.stopOwnedDebuggerProcess, "f");
        __classPrivateFieldSet(this, _GdbSessionManager_spawnProcess, (_g = options.spawnProcess) !== null && _g !== void 0 ? _g : ProviderProcess_js_1.spawnOwnedProviderProcess, "f");
        __classPrivateFieldSet(this, _GdbSessionManager_verifyInferiorOutputSink, (_h = options.verifyInferiorOutputSink) !== null && _h !== void 0 ? _h : verifyGdbInferiorOutputSink, "f");
        __classPrivateFieldSet(this, _GdbSessionManager_readInferiorProcessStartTime, options.readInferiorProcessStartTime, "f");
        __classPrivateFieldSet(this, _GdbSessionManager_maxSessions, (_j = options.maxSessions) !== null && _j !== void 0 ? _j : DEFAULT_MAX_SESSIONS, "f");
        __classPrivateFieldSet(this, _GdbSessionManager_maxCommandOutputBytes, (_k = options.maxCommandOutputBytes) !== null && _k !== void 0 ? _k : MAX_COMMAND_OUTPUT_BYTES, "f");
    }
    GdbSessionManager.prototype.start = function (signal_1) {
        return __awaiter(this, arguments, void 0, function (signal, options) {
            var controller, relayAbort, tracked;
            var _this = this;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                if (options.inferiorTty !== undefined &&
                    (options.inferiorTty.length === 0 || options.inferiorTty.includes("\0")))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("start_gdb_session", undefined, [
                            {
                                path: ["inferior_tty"],
                                reason: "invalid_value",
                                message: "The inferior TTY path must be non-empty and must not contain NUL.",
                            },
                        ]))];
                if (__classPrivateFieldGet(this, _GdbSessionManager_closing, "f") || (signal === null || signal === void 0 ? void 0 : signal.aborted))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("start_gdb_session"))];
                if (__classPrivateFieldGet(this, _GdbSessionManager_platform, "f") !== "linux")
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "start_gdb_session", __classPrivateFieldGet(this, _GdbSessionManager_platform, "f") === "win32"
                            ? "Persistent Windows GDB sessions are unavailable because owned Job Object cleanup can terminate debugger inferiors."
                            : "Persistent GDB sessions are available only on Linux because REA verifies live inferior output descriptors through /proc."))];
                controller = new AbortController();
                relayAbort = function () { return controller.abort(signal === null || signal === void 0 ? void 0 : signal.reason); };
                signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", relayAbort, { once: true });
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    relayAbort();
                tracked = Promise.resolve()
                    .then(function () { return __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_startWithReservation).call(_this, controller.signal, options); })
                    .finally(function () {
                    signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", relayAbort);
                    __classPrivateFieldGet(_this, _GdbSessionManager_activeStarts, "f").delete(controller);
                });
                __classPrivateFieldGet(this, _GdbSessionManager_activeStarts, "f").set(controller, tracked);
                return [2 /*return*/, tracked];
            });
        });
    };
    GdbSessionManager.prototype.execute = function (sessionId, command, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var session, completed, cause_1, error;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        session = __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").get(sessionId);
                        if (__classPrivateFieldGet(this, _GdbSessionManager_closing, "f") ||
                            session === undefined ||
                            !session.ready ||
                            session.exited ||
                            session.protocolError !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("gdb_console", undefined, [
                                    {
                                        path: ["session_id"],
                                        reason: "invalid_value",
                                        message: "GDB session is unavailable or closed.",
                                    },
                                ]))];
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("gdb_console"))];
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_serialize).call(this, session, function () { return __awaiter(_this, void 0, void 0, function () {
                                var result, evidence, cause_2, result, _a, processExit, result, evidence, stopped;
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            if (session.exited || session.protocolError !== undefined)
                                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("gdb_console"))];
                                            session.noInferiorVerified = false;
                                            session.knownInferiorIdentities.clear();
                                            if ((0, exports.commandMayChangeInferiorOutput)(command))
                                                session.inferiorTtyVerified = false;
                                            _b.label = 1;
                                        case 1:
                                            _b.trys.push([1, 3, , 8]);
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_request).call(this, session, "-interpreter-exec console ".concat(miQuote(command)), signal, "gdb_console", command)];
                                        case 2:
                                            result = _b.sent();
                                            evidence = (0, evidence_js_1.createEvidence)(undefined, { id: "gnu.gdb", name: "GNU GDB", version: null }, {
                                                predicateType: "rea.debugger.console-observation",
                                                operation: "gdb_console",
                                                parameters: { session_id: sessionId, command: command },
                                                result: __assign(__assign({ command: command, mi: result.mi, records: __spreadArray([], result.records, true), console: result.console, target: result.target, log: result.log, output_truncated: result.output_truncated }, (result.output_invalid_utf8
                                                    ? { output_invalid_utf8: true }
                                                    : {})), { completion_status: result.completion_status }),
                                                rawResult: __assign(__assign({ command: command, mi: result.mi, records: __spreadArray([], result.records, true), console: result.console, target: result.target, log: result.log, output_truncated: result.output_truncated }, (result.output_invalid_utf8
                                                    ? { output_invalid_utf8: true }
                                                    : {})), { completion_status: result.completion_status }),
                                                subjectUnavailableReason: "The active GDB inferior identity is not established by the debugger session identifier.",
                                                limitations: __spreadArray(__spreadArray([
                                                    "MI records are returned as decoded text; their semantics depend on GDB version and target."
                                                ], (result.output_invalid_utf8
                                                    ? [
                                                        "MI stream bytes were not valid UTF-8; returned text contains replacement characters.",
                                                    ]
                                                    : []), true), [
                                                    "The unrestricted GDB console can access local shell, filesystem, network, and target controls.",
                                                ], false),
                                            });
                                            return [2 /*return*/, (0, result_js_1.ok)({ result: result, evidence: evidence })];
                                        case 3:
                                            cause_2 = _b.sent();
                                            if (cause_2 instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                                                return [2 /*return*/, (0, result_js_1.err)(cause_2)];
                                            if (cause_2 instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError)
                                                return [2 /*return*/, (0, result_js_1.err)(cause_2)];
                                            if (cause_2 instanceof GdbCommandTimeoutError) {
                                                result = cause_2.partial;
                                                return [2 /*return*/, (0, result_js_1.ok)({ result: result, evidence: cause_2.evidence })];
                                            }
                                            if (!(session.protocolError !== undefined)) return [3 /*break*/, 5];
                                            _a = result_js_1.err;
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopAfterProtocolFailure).call(this, session, cause_2)];
                                        case 4: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
                                        case 5:
                                            if (!(cause_2 instanceof GdbCommandProcessExitError)) return [3 /*break*/, 7];
                                            processExit = cause_2;
                                            result = __assign(__assign({}, processExit.partial), { command: command });
                                            evidence = (0, evidence_js_1.createEvidence)(undefined, { id: "gnu.gdb", name: "GNU GDB", version: null }, {
                                                predicateType: "rea.debugger.console-observation",
                                                operation: "gdb_console",
                                                parameters: { session_id: sessionId, command: command },
                                                result: __assign(__assign({}, result), { records: __spreadArray([], result.records, true) }),
                                                rawResult: __assign(__assign({}, result), { records: __spreadArray([], result.records, true) }),
                                                subjectUnavailableReason: "The active GDB inferior identity is not established by the debugger session identifier.",
                                                limitations: __spreadArray([
                                                    "GDB exited before returning a correlated MI result record; only records retained for the active command are returned raw."
                                                ], (result.output_truncated
                                                    ? [
                                                        "Retained MI records are a truncated prefix; output completeness is unknown.",
                                                    ]
                                                    : []), true),
                                            });
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopDebuggerOnly).call(this, session)];
                                        case 6:
                                            stopped = _b.sent();
                                            if (stopped.status === "incomplete")
                                                return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_retainCleanupFailure).call(this, session, "gdb_console", stopped.reason, { cause: cause_2, partialObservation: evidence }))];
                                            return [2 /*return*/, (0, result_js_1.ok)({ result: result, evidence: evidence })];
                                        case 7: return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisTimeoutError("gdb_console", __classPrivateFieldGet(this, _GdbSessionManager_commandTimeoutMs, "f"), {
                                                cause: cause_2,
                                            }))];
                                        case 8: return [2 /*return*/];
                                    }
                                });
                            }); }, signal, "gdb_console")];
                    case 2:
                        completed = _a.sent();
                        if (!completed.ok && completed.error.cleanupIncomplete)
                            session.cleanupFailures.add(completed.error);
                        return [2 /*return*/, completed];
                    case 3:
                        cause_1 = _a.sent();
                        error = cause_1 instanceof analysisErrorBase_js_1.AnalysisError
                            ? cause_1
                            : new analysisErrorCore_js_1.AnalysisCancelledError("gdb_console", { cause: cause_1 });
                        if (error.cleanupIncomplete)
                            session.cleanupFailures.add(error);
                        return [2 /*return*/, (0, result_js_1.err)(error)];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    GdbSessionManager.prototype.status = function (sessionId) {
        var _a;
        var session = __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").get(sessionId);
        if (session === undefined)
            return undefined;
        var diagnostics = session.supervisor.snapshot();
        return {
            session_id: session.id,
            mi_version: session.miVersion,
            state: session.exited || session.protocolError !== undefined || !session.ready
                ? "closed"
                : "ready",
            recent_mi_records: __spreadArray([], session.lines, true),
            recent_mi_records_truncated: session.recentRecordsTruncated,
            mi_invalid_utf8: session.invalidUtf8Observed,
            stderr: diagnostics.stderr.text,
            stderr_observed_bytes: diagnostics.stderr.observedBytes,
            stderr_truncated: diagnostics.stderr.observedBytes > diagnostics.stderr.bytes,
            stderr_invalid_utf8: diagnostics.stderr.invalidUtf8 === true,
            diagnostics_truncated: diagnostics.diagnosticTruncated === true,
            inferior_tty: (_a = session.inferiorTty) !== null && _a !== void 0 ? _a : null,
            inferior_tty_verified: session.inferiorTtyVerified,
        };
    };
    GdbSessionManager.prototype.close = function (sessionId) {
        return __awaiter(this, void 0, void 0, function () {
            var session, stopped, cause_3;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _GdbSessionManager_closing, "f"))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("close_gdb_session"))];
                        session = __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").get(sessionId);
                        if (session === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("close_gdb_session"))];
                        if (!session.exited) return [3 /*break*/, 2];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopDebuggerOnly).call(this, session)];
                    case 1:
                        stopped = _a.sent();
                        if (stopped.status === "incomplete")
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_retainCleanupFailure).call(this, session, "close_gdb_session", stopped.reason))];
                        __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").delete(sessionId);
                        return [2 /*return*/, (0, result_js_1.ok)({ target_state: "unknown" })];
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_serialize).call(this, session, function () { return __awaiter(_this, void 0, void 0, function () {
                                var stopped_1, targetState, groups, groupCount, disposition, _a, stopped;
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            if (!session.exited) return [3 /*break*/, 2];
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopDebuggerOnly).call(this, session)];
                                        case 1:
                                            stopped_1 = _b.sent();
                                            if (stopped_1.status === "incomplete")
                                                return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_retainCleanupFailure).call(this, session, "close_gdb_session", stopped_1.reason))];
                                            __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").delete(sessionId);
                                            return [2 /*return*/, (0, result_js_1.ok)({ target_state: "unknown" })];
                                        case 2:
                                            targetState = "unknown";
                                            _b.label = 3;
                                        case 3:
                                            _b.trys.push([3, 9, , 10]);
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_request).call(this, session, "-list-thread-groups --recurse 1")];
                                        case 4:
                                            groups = _b.sent();
                                            if (groups.completion_status !== "complete" ||
                                                groups.output_truncated ||
                                                !/^\d+\^done(?:,|$)/u.test(groups.mi))
                                                throw new Error("GDB could not confirm its complete, untruncated inferior list before shutdown.");
                                            groupCount = (0, exports.gdbThreadGroupCount)(groups.mi);
                                            if (groupCount === undefined)
                                                throw new Error("GDB returned an unknown inferior list before shutdown.");
                                            if (groupCount > 0 && !session.inferiorTtyVerified)
                                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("close_gdb_session", undefined, [
                                                        {
                                                            path: ["session_id"],
                                                            reason: "invalid_value",
                                                            message: "Live GDB thread groups remain and no verified durable inferior TTY is configured. Select a safe disposition through the GDB console or restart with inferior_tty before closing.",
                                                        },
                                                    ]))];
                                            if (!(groupCount === 0)) return [3 /*break*/, 6];
                                            session.noInferiorVerified = true;
                                            targetState = "none_observed";
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_request).call(this, session, "-gdb-exit")];
                                        case 5:
                                            _b.sent();
                                            return [3 /*break*/, 8];
                                        case 6:
                                            session.noInferiorVerified = false;
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_detachInferior).call(this, session)];
                                        case 7:
                                            disposition = _b.sent();
                                            targetState =
                                                disposition.status === "no-inferior"
                                                    ? "none_observed"
                                                    : "unknown";
                                            _b.label = 8;
                                        case 8: return [3 /*break*/, 10];
                                        case 9:
                                            _a = _b.sent();
                                            return [3 /*break*/, 10];
                                        case 10: return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopDebuggerOnly).call(this, session)];
                                        case 11:
                                            stopped = _b.sent();
                                            if (stopped.status === "incomplete")
                                                return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_retainCleanupFailure).call(this, session, "close_gdb_session", stopped.reason))];
                                            __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").delete(sessionId);
                                            return [2 /*return*/, (0, result_js_1.ok)({ target_state: targetState })];
                                    }
                                });
                            }); }, undefined, "close_gdb_session")];
                    case 3: return [2 /*return*/, _a.sent()];
                    case 4:
                        cause_3 = _a.sent();
                        if (cause_3 instanceof analysisErrorBase_js_1.AnalysisError)
                            return [2 /*return*/, (0, result_js_1.err)(cause_3)];
                        throw cause_3;
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    GdbSessionManager.prototype.retryCleanupFailures = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, session, stopped;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _i = 0, _a = __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").values();
                        _c.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 4];
                        session = _a[_i];
                        if (session.cleanupFailures.size === 0)
                            return [3 /*break*/, 3];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopDebuggerOnly).call(this, session)];
                    case 2:
                        stopped = _c.sent();
                        if (stopped.status === "incomplete")
                            return [2 /*return*/, (0, result_js_1.err)((_b = __spreadArray([], session.cleanupFailures, true).at(-1)) !== null && _b !== void 0 ? _b : __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_retainCleanupFailure).call(this, session, "close_gdb_session", stopped.reason))];
                        __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").delete(session.id);
                        _c.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/, (0, result_js_1.ok)(null)];
                }
            });
        });
    };
    GdbSessionManager.prototype.closeAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                __classPrivateFieldSet(this, _GdbSessionManager_closing, true, "f");
                __classPrivateFieldSet(this, _GdbSessionManager_closePromise, (_a = __classPrivateFieldGet(this, _GdbSessionManager_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_drainStartsAndCloseSessions).call(this).catch(function (cause) {
                    __classPrivateFieldSet(_this, _GdbSessionManager_closePromise, undefined, "f");
                    throw cause;
                }), "f");
                return [2 /*return*/, __classPrivateFieldGet(this, _GdbSessionManager_closePromise, "f")];
            });
        });
    };
    return GdbSessionManager;
}());
exports.GdbSessionManager = GdbSessionManager;
_GdbSessionManager_sessions = new WeakMap(), _GdbSessionManager_activeStarts = new WeakMap(), _GdbSessionManager_command = new WeakMap(), _GdbSessionManager_environment = new WeakMap(), _GdbSessionManager_commandTimeoutMs = new WeakMap(), _GdbSessionManager_startupTimeoutMs = new WeakMap(), _GdbSessionManager_platform = new WeakMap(), _GdbSessionManager_stopProcess = new WeakMap(), _GdbSessionManager_spawnProcess = new WeakMap(), _GdbSessionManager_verifyInferiorOutputSink = new WeakMap(), _GdbSessionManager_readInferiorProcessStartTime = new WeakMap(), _GdbSessionManager_maxSessions = new WeakMap(), _GdbSessionManager_maxCommandOutputBytes = new WeakMap(), _GdbSessionManager_sessionReservations = new WeakMap(), _GdbSessionManager_closing = new WeakMap(), _GdbSessionManager_closePromise = new WeakMap(), _GdbSessionManager_instances = new WeakSet(), _GdbSessionManager_startWithReservation = function _GdbSessionManager_startWithReservation(signal_1) {
    return __awaiter(this, arguments, void 0, function (signal, options) {
        var occupied, reservationHeld, releaseReservation;
        var _this = this;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("start_gdb_session"))];
                    occupied = __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").size + __classPrivateFieldGet(this, _GdbSessionManager_sessionReservations, "f");
                    if (occupied >= __classPrivateFieldGet(this, _GdbSessionManager_maxSessions, "f"))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError("start_gdb_session", "memory", "GDB session capacity reached.", {
                                max_sessions: __classPrivateFieldGet(this, _GdbSessionManager_maxSessions, "f"),
                                active_or_reserved_sessions: occupied,
                            }))];
                    __classPrivateFieldSet(this, _GdbSessionManager_sessionReservations, __classPrivateFieldGet(this, _GdbSessionManager_sessionReservations, "f") + 1, "f");
                    reservationHeld = true;
                    releaseReservation = function () {
                        if (!reservationHeld)
                            return;
                        reservationHeld = false;
                        __classPrivateFieldSet(_this, _GdbSessionManager_sessionReservations, __classPrivateFieldGet(_this, _GdbSessionManager_sessionReservations, "f") - 1, "f");
                    };
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, , 3, 4]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_startReserved).call(this, releaseReservation, signal, options)];
                case 2: return [2 /*return*/, _a.sent()];
                case 3:
                    releaseReservation();
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _GdbSessionManager_startReserved = function _GdbSessionManager_startReserved(releaseReservation_1, signal_1) {
    return __awaiter(this, arguments, void 0, function (releaseReservation, signal, options) {
        var id, mi3;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    id = (0, node_crypto_1.randomUUID)();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_startProtocol).call(this, id, "mi3", releaseReservation, signal, options.inferiorTty)];
                case 1:
                    mi3 = _a.sent();
                    return [2 /*return*/, mi3.ok || signal.aborted || __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").has(id)
                            ? mi3
                            : __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_startProtocol).call(this, id, "mi2", releaseReservation, signal, options.inferiorTty)];
            }
        });
    });
}, _GdbSessionManager_startProtocol = function _GdbSessionManager_startProtocol(id, miVersion, releaseReservation, signal, inferiorTty) {
    return __awaiter(this, void 0, void 0, function () {
        var launched, spawnOptions, cause_4, supervisor, settleStdout, stdoutSettled, session, startupTimer, startupAbortListener, autoLoad, configured, observed, reportedTty, cause_5, startupExited, processExit, startupEvidenceResult, startupEvidencePayload, startupEvidence, processOutput, capturedOutput, stopped, cleanup, details, startupFailureMessage, errorDetails, error;
        var _this = this;
        var _a, _b, _c, _d, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    _g.trys.push([0, 2, , 3]);
                    spawnOptions = {
                        command: __classPrivateFieldGet(this, _GdbSessionManager_command, "f"),
                        arguments: ["--nx", "--quiet", "--interpreter=".concat(miVersion)],
                        runId: (0, node_crypto_1.randomUUID)(),
                        stdin: "pipe",
                        hostEnvironment: __classPrivateFieldGet(this, _GdbSessionManager_environment, "f"),
                        signal: signal,
                    };
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_spawnProcess, "f").call(this, spawnOptions)];
                case 1:
                    launched = _g.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cause_4 = _g.sent();
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) || cause_4 instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("start_gdb_session", { cause: cause_4 }))];
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "start_gdb_session", cause_4 instanceof Error ? cause_4.message : "Unable to start GDB"))];
                case 3:
                    supervisor = new ProviderProcess_js_1.ProviderProcessSupervisor({ process: launched.process, ownsProcessLifetime: false }, { captureStdout: false, maxDiagnosticBytes: MAX_DIAGNOSTIC_BYTES });
                    stdoutSettled = new Promise(function (resolve) {
                        settleStdout = resolve;
                    });
                    session = {
                        id: id,
                        miVersion: miVersion,
                        launched: launched,
                        supervisor: supervisor,
                        detachInferior: function () { return __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_detachInferior).call(_this, session); },
                        inferiorStateUnknown: function () { return !session.noInferiorVerified; },
                        verifyInferiorsEndedAfterExit: function () { return __awaiter(_this, void 0, void 0, function () {
                            var ended;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, (0, ownedDebuggerSession_js_1.verifyOwnedInferiorsEnded)(session.knownInferiorIdentities.values(), __classPrivateFieldGet(this, _GdbSessionManager_readInferiorProcessStartTime, "f"))];
                                    case 1:
                                        ended = _a.sent();
                                        if (ended)
                                            session.knownInferiorIdentities.clear();
                                        return [2 /*return*/, ended];
                                }
                            });
                        }); },
                        knownInferiorIdentities: new Map(),
                        inferiorTty: inferiorTty,
                        maxCommandOutputBytes: __classPrivateFieldGet(this, _GdbSessionManager_maxCommandOutputBytes, "f"),
                        stdoutSettled: stdoutSettled,
                        settleStdout: settleStdout,
                        inferiorTtyVerified: false,
                        // GDB is launched with --nx and receives no target-execution commands
                        // during startup, so no inferior can exist until execute() is called.
                        noInferiorVerified: true,
                        stopAttempt: undefined,
                        pending: new Map(),
                        cleanupFailures: new Set(),
                        lines: [],
                        bufferChunks: [],
                        bufferTail: undefined,
                        bufferTailBytes: 0,
                        bufferBytes: 0,
                        invalidUtf8Observed: false,
                        promptTail: "",
                        ready: false,
                        exited: false,
                        exitCode: null,
                        exitSignal: null,
                        nextToken: 1,
                        startupResolve: undefined,
                        startupReject: undefined,
                        commandTail: Promise.resolve(),
                        pendingCommandCount: 0,
                        protocolError: undefined,
                        recentRecordsTruncated: false,
                    };
                    (_a = launched.process.stdout) === null || _a === void 0 ? void 0 : _a.on("data", function (chunk) {
                        return __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_receive).call(_this, session, typeof chunk === "string" ? Buffer.from(chunk, "utf8") : chunk);
                    });
                    if (launched.process.stdout === null)
                        settleStdout();
                    else
                        launched.process.stdout.once("end", settleStdout);
                    (_b = launched.process.stdin) === null || _b === void 0 ? void 0 : _b.on("error", function (cause) {
                        return __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_failProtocol).call(_this, session, "GDB stdin stream failed: ".concat(cause.message));
                    });
                    (_c = launched.process.stdin) === null || _c === void 0 ? void 0 : _c.once("close", function () {
                        return __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_failProtocol).call(_this, session, "GDB stdin stream closed unexpectedly.");
                    });
                    launched.process.once("exit", function (code, signalCode) {
                        session.exited = true;
                        session.exitCode = code;
                        session.exitSignal = signalCode;
                        void __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_waitForStdoutSettlement).call(_this, session).then(function () {
                            var _a;
                            return (_a = session.startupReject) === null || _a === void 0 ? void 0 : _a.call(session, new Error("GDB exited during startup (exit code ".concat(String(code), ", signal ").concat(String(signalCode), ").")));
                        });
                        void __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_settleExitedCommands).call(_this, session, code, signalCode);
                    });
                    _g.label = 4;
                case 4:
                    _g.trys.push([4, 11, 13, 14]);
                    return [4 /*yield*/, new Promise(function (resolve, reject) {
                            session.startupResolve = resolve;
                            session.startupReject = reject;
                            startupAbortListener = function () {
                                return reject(new analysisErrorCore_js_1.AnalysisCancelledError("start_gdb_session"));
                            };
                            signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", startupAbortListener, {
                                once: true,
                            });
                            if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                                startupAbortListener();
                            startupTimer = setTimeout(function () {
                                return reject(new analysisErrorCore_js_1.AnalysisTimeoutError("start_gdb_session", __classPrivateFieldGet(_this, _GdbSessionManager_startupTimeoutMs, "f"), {
                                    cause: new Error("GDB did not emit the MI prompt before the startup deadline"),
                                }));
                            }, __classPrivateFieldGet(_this, _GdbSessionManager_startupTimeoutMs, "f"));
                            startupTimer.unref();
                        })];
                case 5:
                    _g.sent();
                    session.ready = true;
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("start_gdb_session");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_request).call(this, session, "-gdb-set auto-load off", signal, "start_gdb_session")];
                case 6:
                    autoLoad = _g.sent();
                    if (!/^\d+\^done(?:,|$)/u.test(autoLoad.mi)) {
                        throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "start_gdb_session", "GDB rejected the required automatic-loading disable command (".concat(autoLoad.mi, "); the session was not started."));
                    }
                    if (!(inferiorTty !== undefined)) return [3 /*break*/, 9];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_request).call(this, session, "-inferior-tty-set ".concat(miQuote(inferiorTty)), signal, "start_gdb_session")];
                case 7:
                    configured = _g.sent();
                    if (configured.completion_status !== "complete" ||
                        configured.output_truncated ||
                        !/^\d+\^done(?:,|$)/u.test(configured.mi))
                        throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "start_gdb_session", "GDB did not confirm the inferior TTY configuration.");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_request).call(this, session, "-inferior-tty-show", signal, "start_gdb_session")];
                case 8:
                    observed = _g.sent();
                    reportedTty = observed.completion_status === "complete" &&
                        !observed.output_truncated
                        ? (0, exports.miStringField)(observed.mi, "inferior_tty_terminal")
                        : undefined;
                    if (!/^\d+\^done(?:,|$)/u.test(observed.mi) ||
                        reportedTty !== inferiorTty)
                        throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "start_gdb_session", "GDB did not report the exact caller-selected inferior TTY after configuration.");
                    session.inferiorTtyVerified = true;
                    _g.label = 9;
                case 9:
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("start_gdb_session");
                    // Give queued exit notifications a turn before publishing startup.
                    return [4 /*yield*/, new Promise(function (resolve) { return setImmediate(resolve); })];
                case 10:
                    // Give queued exit notifications a turn before publishing startup.
                    _g.sent();
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("start_gdb_session");
                    if (session.exited || session.protocolError !== undefined)
                        throw new Error((_d = session.protocolError) !== null && _d !== void 0 ? _d : "GDB exited during startup readiness.");
                    // Before this point no target command can run. Once a usable session is
                    // published, the inferior state is no longer inferred from startup phase.
                    session.noInferiorVerified = false;
                    __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").set(id, session);
                    releaseReservation();
                    return [2 /*return*/, (0, result_js_1.ok)({ session_id: id, mi_version: miVersion })];
                case 11:
                    cause_5 = _g.sent();
                    startupExited = cause_5 instanceof GdbCommandProcessExitError || session.exited;
                    processExit = cause_5 instanceof GdbCommandProcessExitError
                        ? cause_5.partial
                        : startupExited
                            ? {
                                command: "GDB startup",
                                mi: "",
                                records: __spreadArray([], session.lines, true),
                                console: session.lines
                                    .filter(function (line) { return line.startsWith("~"); })
                                    .join("\n"),
                                target: session.lines
                                    .filter(function (line) { return line.startsWith("@"); })
                                    .join("\n"),
                                log: session.lines
                                    .filter(function (line) { return line.startsWith("&"); })
                                    .join("\n"),
                                process_exit_observed: true,
                                process_exit_code: session.exitCode,
                                process_exit_signal: session.exitSignal,
                                output_truncated: session.recentRecordsTruncated,
                                completion_status: "unknown",
                            }
                            : undefined;
                    startupEvidenceResult = processExit !== null && processExit !== void 0 ? processExit : (session.lines.length > 0
                        ? {
                            command: "GDB startup",
                            mi: "",
                            records: __spreadArray([], session.lines, true),
                            console: session.lines
                                .filter(function (line) { return line.startsWith("~"); })
                                .join("\n"),
                            target: session.lines
                                .filter(function (line) { return line.startsWith("@"); })
                                .join("\n"),
                            log: session.lines
                                .filter(function (line) { return line.startsWith("&"); })
                                .join("\n"),
                            output_truncated: session.recentRecordsTruncated,
                            completion_status: "unknown",
                        }
                        : undefined);
                    startupEvidencePayload = startupEvidenceResult === undefined
                        ? undefined
                        : __assign(__assign({}, startupEvidenceResult), (session.invalidUtf8Observed
                            ? { output_invalid_utf8: true }
                            : {}));
                    startupEvidence = startupEvidencePayload === undefined
                        ? undefined
                        : (0, evidence_js_1.createEvidence)(undefined, exports.GDB_PROVIDER_IDENTITY, {
                            predicateType: "rea.debugger.startup-observation",
                            operation: "start_gdb_session",
                            parameters: {
                                mi_version: miVersion,
                                command: startupEvidencePayload.command,
                            },
                            result: __assign(__assign({}, startupEvidencePayload), { records: __spreadArray([], startupEvidencePayload.records, true) }),
                            rawResult: __assign(__assign({}, startupEvidencePayload), { records: __spreadArray([], startupEvidencePayload.records, true) }),
                            subjectUnavailableReason: "No usable debugger session became ready during GDB startup.",
                            limitations: __spreadArray([
                                "GDB startup failed before a usable session could be established; captured startup records are incomplete."
                            ], (session.invalidUtf8Observed
                                ? [
                                    "GDB startup output contained invalid UTF-8 bytes; decoded records contain replacement characters.",
                                ]
                                : []), true),
                        });
                    processOutput = session.supervisor.snapshot();
                    capturedOutput = {
                        stdout: processOutput.stdout.text,
                        stderr: processOutput.stderr.text,
                        truncated: processOutput.diagnosticTruncated === true ||
                            processOutput.stdout.observedBytes > processOutput.stdout.bytes ||
                            processOutput.stderr.observedBytes > processOutput.stderr.bytes,
                        stdout_bytes: processOutput.stdout.observedBytes,
                        stderr_bytes: processOutput.stderr.observedBytes,
                        exit_code: (_e = processOutput.exitCode) !== null && _e !== void 0 ? _e : null,
                        signal: (_f = processOutput.signal) !== null && _f !== void 0 ? _f : null,
                    };
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopDebuggerOnly).call(this, session)];
                case 12:
                    stopped = _g.sent();
                    if (stopped.status === "incomplete") {
                        __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").set(id, session);
                        releaseReservation();
                        cleanup = { reason: stopped.reason, resources: [session.id] };
                        details = __assign({ cause: cause_5, capturedOutput: capturedOutput, cleanup: cleanup }, (startupEvidence === undefined
                            ? {}
                            : { partialObservation: startupEvidence }));
                        if (cause_5 instanceof analysisErrorCore_js_1.AnalysisTimeoutError)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisTimeoutError(cause_5.operation, cause_5.timeoutMs, details))];
                        if (cause_5 instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(cause_5.operation, details))];
                        startupFailureMessage = (0, exports.gdbErrorMessage)(cause_5);
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "start_gdb_session", "GDB startup failed (".concat(startupFailureMessage, ") and its owned process could not be confirmed stopped: ").concat(stopped.reason), details))];
                    }
                    errorDetails = __assign({ cause: cause_5, capturedOutput: capturedOutput }, (startupEvidence === undefined
                        ? {}
                        : { partialObservation: startupEvidence }));
                    error = (signal === null || signal === void 0 ? void 0 : signal.aborted) || cause_5 instanceof analysisErrorCore_js_1.AnalysisCancelledError
                        ? new analysisErrorCore_js_1.AnalysisCancelledError("start_gdb_session", errorDetails)
                        : cause_5 instanceof analysisErrorCore_js_1.AnalysisTimeoutError
                            ? new analysisErrorCore_js_1.AnalysisTimeoutError(cause_5 instanceof GdbCommandTimeoutError
                                ? "start_gdb_session"
                                : cause_5.operation, cause_5.timeoutMs, errorDetails)
                            : cause_5 instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError
                                ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "start_gdb_session", cause_5.message, errorDetails)
                                : session.protocolError !== undefined
                                    ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "start_gdb_session", session.protocolError, errorDetails)
                                    : new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "start_gdb_session", "GDB startup failed (".concat((0, exports.gdbErrorMessage)(cause_5), ")."), errorDetails);
                    return [2 /*return*/, (0, result_js_1.err)(error)];
                case 13:
                    clearTimeout(startupTimer);
                    signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", startupAbortListener);
                    return [7 /*endfinally*/];
                case 14: return [2 /*return*/];
            }
        });
    });
}, _GdbSessionManager_drainStartsAndCloseSessions = function _GdbSessionManager_drainStartsAndCloseSessions() {
    return __awaiter(this, void 0, void 0, function () {
        var active, _i, active_1, controller;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    active = __spreadArray([], __classPrivateFieldGet(this, _GdbSessionManager_activeStarts, "f").entries(), true);
                    for (_i = 0, active_1 = active; _i < active_1.length; _i++) {
                        controller = active_1[_i][0];
                        controller.abort();
                    }
                    return [4 /*yield*/, Promise.allSettled(active.map(function (_a) {
                            var start = _a[1];
                            return start;
                        }))];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, Promise.all(__spreadArray([], __classPrivateFieldGet(this, _GdbSessionManager_sessions, "f").values(), true).map(function (session) { return session.commandTail; }))];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, (0, ownedDebuggerSession_js_1.closeOwnedDebuggerSessions)(__classPrivateFieldGet(this, _GdbSessionManager_sessions, "f"), function (session) { return __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopDebuggerOnly).call(_this, session); }, "GDB")];
                case 3:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}, _GdbSessionManager_serialize = function _GdbSessionManager_serialize(session_1, operation_1, signal_1) {
    return __awaiter(this, arguments, void 0, function (session, operation, signal, operationName) {
        var previous, release, acquired;
        if (operationName === void 0) { operationName = "gdb_console"; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (session.pendingCommandCount >= MAX_PENDING_GDB_COMMANDS)
                        throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(operationName, "transport", "GDB command queue capacity reached.", {
                            max_pending_commands: MAX_PENDING_GDB_COMMANDS,
                            active_or_queued_commands: session.pendingCommandCount,
                        });
                    session.pendingCommandCount += 1;
                    previous = session.commandTail;
                    acquired = false;
                    session.commandTail = new Promise(function (resolve) {
                        release = resolve;
                    });
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, , 4, 5]);
                    return [4 /*yield*/, (0, exports.waitForGdbCommandTurn)(previous, signal)];
                case 2:
                    _a.sent();
                    acquired = true;
                    return [4 /*yield*/, operation()];
                case 3: return [2 /*return*/, _a.sent()];
                case 4:
                    if (acquired) {
                        session.pendingCommandCount -= 1;
                        release === null || release === void 0 ? void 0 : release();
                    }
                    else {
                        // The cancelled placeholder still occupies commandTail until its turn.
                        // Keep its reservation until then so repeated cancellations cannot
                        // bypass the per-session queue bound while an earlier command stalls.
                        void previous.then(function () {
                            session.pendingCommandCount -= 1;
                            release === null || release === void 0 ? void 0 : release();
                        });
                    }
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _GdbSessionManager_receive = function _GdbSessionManager_receive(session, data) {
    var _a;
    if (session.startupResolve !== undefined) {
        var prompt_1 = session.promptTail + data.toString("utf8");
        if (prompt_1.includes("(gdb)")) {
            var resolve = session.startupResolve;
            session.startupResolve = undefined;
            resolve();
        }
        session.promptTail = prompt_1.slice(-4);
    }
    var lines = [];
    var offset = 0;
    while (offset < data.byteLength) {
        var newline = data.indexOf(0x0a, offset);
        var piece = data.subarray(offset, newline < 0 ? data.byteLength : newline);
        session.bufferBytes += piece.byteLength;
        var lineBytes = session.bufferBytes - (newline >= 0 && piece.at(-1) === 0x0d ? 1 : 0);
        if (lineBytes > MAX_MI_LINE_BYTES) {
            __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_failProtocol).call(this, session, "GDB emitted an MI line exceeding the 16 MiB protocol limit.");
            return;
        }
        __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_appendLineBytes).call(this, session, piece);
        if (newline < 0)
            break;
        var record = Buffer.concat(__spreadArray(__spreadArray([], session.bufferChunks, true), (session.bufferTail === undefined
            ? []
            : [session.bufferTail.subarray(0, session.bufferTailBytes)]), true), session.bufferBytes);
        var withoutCarriageReturn = record.at(-1) === 0x0d ? record.subarray(0, -1) : record;
        var invalidUtf8 = !(0, node_buffer_1.isUtf8)(withoutCarriageReturn);
        var line = withoutCarriageReturn.toString("utf8");
        session.bufferChunks.length = 0;
        session.bufferTail = undefined;
        session.bufferTailBytes = 0;
        session.bufferBytes = 0;
        if (invalidUtf8)
            session.invalidUtf8Observed = true;
        if (line.length > 0)
            lines.push({ value: line, invalidUtf8: invalidUtf8 });
        offset = newline + 1;
    }
    for (var _i = 0, lines_1 = lines; _i < lines_1.length; _i++) {
        var line = lines_1[_i].value;
        if (Buffer.byteLength(line, "utf8") > MAX_RECENT_MI_LINE_BYTES) {
            session.lines.push(truncateUtf8RecordPrefix(line));
            session.recentRecordsTruncated = true;
        }
        else
            session.lines.push(line);
    }
    if (session.lines.length > 256) {
        session.lines.splice(0, session.lines.length - 256);
        session.recentRecordsTruncated = true;
    }
    for (var _b = 0, lines_2 = lines; _b < lines_2.length; _b++) {
        var _c = lines_2[_b], line = _c.value, invalidUtf8 = _c.invalidUtf8;
        for (var _d = 0, _e = session.pending.values(); _d < _e.length; _d++) {
            var pending_1 = _e[_d];
            var lineBytes = Buffer.byteLength(line, "utf8") + 1;
            if (pending_1.outputBytes + lineBytes <= session.maxCommandOutputBytes &&
                pending_1.outputBytes + lineBytes <= MAX_COMMAND_OUTPUT_BYTES &&
                pending_1.lines.length < MAX_COMMAND_OUTPUT_RECORDS) {
                pending_1.lines.push(line);
                pending_1.outputBytes += lineBytes;
                pending_1.outputInvalidUtf8 || (pending_1.outputInvalidUtf8 = invalidUtf8);
            }
            else
                pending_1.outputTruncated = true;
        }
        if (line.startsWith("*stopped")) {
            for (var _f = 0, _g = session.pending; _f < _g.length; _f++) {
                var _h = _g[_f], token_1 = _h[0], pending_2 = _h[1];
                if (!pending_2.awaitingInferiorStop)
                    continue;
                clearTimeout(pending_2.timer);
                session.pending.delete(token_1);
                pending_2.cleanup();
                var records_1 = __spreadArray([], pending_2.lines, true);
                pending_2.resolve(__assign(__assign({ command: "", mi: (_a = pending_2.terminalRecord) !== null && _a !== void 0 ? _a : "", records: records_1, console: records_1
                        .filter(function (record) { return record.startsWith("~"); })
                        .join("\n"), target: records_1
                        .filter(function (record) { return record.startsWith("@"); })
                        .join("\n"), log: records_1.filter(function (record) { return record.startsWith("&"); }).join("\n"), output_truncated: pending_2.outputTruncated }, (pending_2.outputInvalidUtf8
                    ? { output_invalid_utf8: true }
                    : {})), { completion_status: "complete" }));
            }
            continue;
        }
        var match = /^(\d+)\^(done|running|connected|error|exit)(?:,|$)/u.exec(line);
        if (match === null)
            continue;
        var token = Number(match[1]);
        var pending = session.pending.get(token);
        if (pending === undefined)
            continue;
        if (match[2] === "running") {
            pending.terminalRecord = line;
            pending.awaitingInferiorStop = true;
            continue;
        }
        clearTimeout(pending.timer);
        session.pending.delete(token);
        pending.cleanup();
        var records = __spreadArray([], pending.lines, true);
        pending.resolve(__assign(__assign({ command: "", mi: line, records: records, console: records.filter(function (record) { return record.startsWith("~"); }).join("\n"), target: records.filter(function (record) { return record.startsWith("@"); }).join("\n"), log: records.filter(function (record) { return record.startsWith("&"); }).join("\n"), output_truncated: pending.outputTruncated }, (pending.outputInvalidUtf8
            ? { output_invalid_utf8: true }
            : {})), { completion_status: "complete" }));
    }
}, _GdbSessionManager_appendLineBytes = function _GdbSessionManager_appendLineBytes(session, piece) {
    var _a;
    var slabBytes = 64 * 1024;
    var offset = 0;
    while (offset < piece.length) {
        (_a = session.bufferTail) !== null && _a !== void 0 ? _a : (session.bufferTail = Buffer.allocUnsafe(slabBytes));
        var remaining = slabBytes - session.bufferTailBytes;
        var copied = Math.min(remaining, piece.length - offset);
        piece.copy(session.bufferTail, session.bufferTailBytes, offset, offset + copied);
        session.bufferTailBytes += copied;
        offset += copied;
        if (session.bufferTailBytes === slabBytes) {
            session.bufferChunks.push(session.bufferTail);
            session.bufferTail = undefined;
            session.bufferTailBytes = 0;
        }
    }
}, _GdbSessionManager_failProtocol = function _GdbSessionManager_failProtocol(session, message) {
    var _a;
    if (session.exited || session.protocolError !== undefined)
        return;
    session.protocolError = message;
    for (var _i = 0, _b = session.pending.values(); _i < _b.length; _i++) {
        var pending = _b[_i];
        clearTimeout(pending.timer);
        pending.cleanup();
        var records = __spreadArray([], pending.lines, true);
        pending.reject(new GdbProtocolFailureError(message, __assign(__assign({ command: pending.command, mi: "", records: records, console: records.filter(function (line) { return line.startsWith("~"); }).join("\n"), target: records.filter(function (line) { return line.startsWith("@"); }).join("\n"), log: records.filter(function (line) { return line.startsWith("&"); }).join("\n"), output_truncated: pending.outputTruncated }, (pending.outputInvalidUtf8
            ? { output_invalid_utf8: true }
            : {})), { completion_status: "unknown" })));
    }
    session.pending.clear();
    (_a = session.startupReject) === null || _a === void 0 ? void 0 : _a.call(session, new Error(message));
}, _GdbSessionManager_stopAfterProtocolFailure = function _GdbSessionManager_stopAfterProtocolFailure(session, cause) {
    return __awaiter(this, void 0, void 0, function () {
        var stopped, partial, partialObservation;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopDebuggerOnly).call(this, session)];
                case 1:
                    stopped = _a.sent();
                    partial = cause instanceof GdbProtocolFailureError ? cause.partial : undefined;
                    partialObservation = partial === undefined
                        ? undefined
                        : (0, evidence_js_1.createEvidence)(undefined, exports.GDB_PROVIDER_IDENTITY, {
                            predicateType: "rea.debugger.console-observation",
                            operation: "gdb_console",
                            parameters: {
                                session_id: session.id,
                                command: partial.command,
                            },
                            result: __assign(__assign({}, partial), { records: __spreadArray([], partial.records, true) }),
                            rawResult: __assign(__assign({}, partial), { records: __spreadArray([], partial.records, true) }),
                            subjectUnavailableReason: "The active GDB inferior identity is not established by the debugger session identifier.",
                            limitations: [
                                "The GDB MI protocol failed; retained records are partial and command completion is unknown.",
                                "The unrestricted GDB console can access local shell, filesystem, network, and target controls.",
                            ],
                        });
                    return [2 /*return*/, new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "gdb_console", stopped.status === "incomplete"
                            ? "".concat(session.protocolError, " The owned process could not be confirmed stopped: ").concat(stopped.reason)
                            : session.protocolError, __assign(__assign({ cause: cause }, (stopped.status === "incomplete"
                            ? {
                                cleanup: {
                                    reason: stopped.reason,
                                    resources: [session.id],
                                },
                            }
                            : {})), (partialObservation === undefined ? {} : { partialObservation: partialObservation })))];
            }
        });
    });
}, _GdbSessionManager_stopDebuggerOnly = function _GdbSessionManager_stopDebuggerOnly(session) {
    if (session.stopAttempt !== undefined)
        return session.stopAttempt;
    var attempt = __classPrivateFieldGet(this, _GdbSessionManager_stopProcess, "f").call(this, session, "GDB")
        .then(function (stopped) {
        if (stopped.status !== "incomplete") {
            for (var _i = 0, _a = session.cleanupFailures; _i < _a.length; _i++) {
                var failure = _a[_i];
                failure.resolveCleanup();
            }
            session.cleanupFailures.clear();
        }
        return stopped;
    })
        .finally(function () {
        if (session.stopAttempt === attempt)
            session.stopAttempt = undefined;
    });
    session.stopAttempt = attempt;
    return attempt;
}, _GdbSessionManager_retainCleanupFailure = function _GdbSessionManager_retainCleanupFailure(session, operation, reason, options) {
    if (options === void 0) { options = {}; }
    var failure = new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", operation, "The owned GDB process could not be confirmed stopped: ".concat(reason), __assign(__assign({}, options), { cleanup: { reason: reason, resources: [session.id] } }));
    session.cleanupFailures.add(failure);
    return failure;
}, _GdbSessionManager_detachInferior = function _GdbSessionManager_detachInferior(session) {
    return __awaiter(this, void 0, void 0, function () {
        var groups, inferiorPids, observedTty, detached;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (session.noInferiorVerified)
                        return [2 /*return*/, { status: "no-inferior" }];
                    if (session.exited)
                        throw new Error("GDB exited before inferior state could be verified.");
                    // A new MI inspection replaces the old snapshot. If this read is
                    // incomplete, malformed, or reports multiple inferiors, no earlier PID
                    // can stand in for the current unknown inventory.
                    session.knownInferiorIdentities.clear();
                    if (session.protocolError !== undefined ||
                        session.pending.size > 0 ||
                        session.pendingCommandCount > 1)
                        throw new Error("GDB MI state is not synchronized; inferior state is unknown.");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_request).call(this, session, "-list-thread-groups --recurse 1")];
                case 1:
                    groups = _a.sent();
                    if (groups.completion_status !== "complete" ||
                        groups.output_truncated ||
                        !/^\d+\^done(?:,|$)/u.test(groups.mi))
                        throw new Error("GDB could not confirm its inferior state.");
                    inferiorPids = (0, exports.gdbThreadGroupPids)(groups.mi);
                    if ((inferiorPids === null || inferiorPids === void 0 ? void 0 : inferiorPids.length) === 0) {
                        session.knownInferiorIdentities.clear();
                        session.noInferiorVerified = true;
                        return [2 /*return*/, { status: "no-inferior" }];
                    }
                    session.noInferiorVerified = false;
                    if ((inferiorPids === null || inferiorPids === void 0 ? void 0 : inferiorPids.length) !== 1)
                        throw new Error(inferiorPids === undefined
                            ? "GDB returned an unknown recursive inferior list."
                            : "GDB reports multiple inferiors; automatic detach cannot be confirmed safely.");
                    if (!session.inferiorTtyVerified)
                        throw new Error("GDB cannot detach the live inferior because no durable output sink was verified at session startup.");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_request).call(this, session, "-inferior-tty-show")];
                case 2:
                    observedTty = _a.sent();
                    if (observedTty.completion_status !== "complete" ||
                        observedTty.output_truncated ||
                        !/^\d+\^done(?:,|$)/u.test(observedTty.mi) ||
                        (0, exports.miStringField)(observedTty.mi, "inferior_tty_terminal") !==
                            session.inferiorTty)
                        throw new Error("GDB no longer reports the caller-selected inferior TTY; detachment cannot be confirmed safely.");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_verifyInferiorOutputSink, "f").call(this, inferiorPids[0], session.inferiorTty, function (identity) {
                            return session.knownInferiorIdentities.set("".concat(identity.pid, ":").concat(identity.startTime), identity);
                        })];
                case 3:
                    _a.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_request).call(this, session, "-target-detach")];
                case 4:
                    detached = _a.sent();
                    if (detached.completion_status !== "complete" ||
                        detached.output_truncated ||
                        !/^\d+\^done(?:,|$)/u.test(detached.mi))
                        throw new Error("GDB did not confirm inferior detachment.");
                    session.knownInferiorIdentities.clear();
                    return [2 /*return*/, { status: "detached", outputSink: "durable" }];
            }
        });
    });
}, _GdbSessionManager_settleExitedCommands = function _GdbSessionManager_settleExitedCommands(session, code, signalCode) {
    return __awaiter(this, void 0, void 0, function () {
        var _i, _a, pending;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_waitForStdoutSettlement).call(this, session)];
                case 1:
                    _b.sent();
                    for (_i = 0, _a = session.pending.values(); _i < _a.length; _i++) {
                        pending = _a[_i];
                        clearTimeout(pending.timer);
                        pending.reject(new GdbCommandProcessExitError(__assign(__assign({ command: pending.command, mi: "", records: __spreadArray([], pending.lines, true), console: pending.lines
                                .filter(function (line) { return line.startsWith("~"); })
                                .join("\n"), target: pending.lines
                                .filter(function (line) { return line.startsWith("@"); })
                                .join("\n"), log: pending.lines.filter(function (line) { return line.startsWith("&"); }).join("\n"), process_exit_observed: true, process_exit_code: code, process_exit_signal: signalCode, output_truncated: pending.outputTruncated }, (pending.outputInvalidUtf8
                            ? { output_invalid_utf8: true }
                            : {})), { completion_status: "unknown" })));
                    }
                    session.pending.clear();
                    return [2 /*return*/];
            }
        });
    });
}, _GdbSessionManager_waitForStdoutSettlement = function _GdbSessionManager_waitForStdoutSettlement(session) {
    return __awaiter(this, void 0, void 0, function () {
        var timer;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, , 2, 3]);
                    return [4 /*yield*/, Promise.race([
                            session.stdoutSettled,
                            new Promise(function (resolve) {
                                var _a;
                                timer = setTimeout(resolve, 1000);
                                (_a = timer.unref) === null || _a === void 0 ? void 0 : _a.call(timer);
                            }),
                        ])];
                case 1:
                    _a.sent();
                    return [3 /*break*/, 3];
                case 2:
                    clearTimeout(timer);
                    return [7 /*endfinally*/];
                case 3: return [2 /*return*/];
            }
        });
    });
}, _GdbSessionManager_request = function _GdbSessionManager_request(session, command, signal, operation, evidenceCommand) {
    var _this = this;
    if (operation === void 0) { operation = "gdb_console"; }
    if (evidenceCommand === void 0) { evidenceCommand = command; }
    var stdin = session.launched.process.stdin;
    if (session.exited)
        return Promise.reject(new Error("GDB MI process has exited (exit code ".concat(String(session.exitCode), ", signal ").concat(String(session.exitSignal), ").")));
    if (stdin === null ||
        stdin === undefined ||
        stdin.destroyed ||
        !stdin.writable) {
        var message = "GDB MI input stream is closed";
        __classPrivateFieldGet(this, _GdbSessionManager_instances, "m", _GdbSessionManager_failProtocol).call(this, session, message);
        return Promise.reject(new Error(message));
    }
    var token = session.nextToken++;
    return new Promise(function (resolve, reject) {
        var _a;
        var abortListener;
        var cleanup = function () {
            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", abortListener);
        };
        var pending;
        var timer = setTimeout(function () {
            session.pending.delete(token);
            session.protocolError =
                "A GDB MI command timed out; untagged stream output can no longer be safely correlated with later commands.";
            pending.cleanup();
            var partial = __assign(__assign({ command: pending.evidenceCommand, mi: "", records: __spreadArray([], pending.lines, true), console: pending.lines
                    .filter(function (line) { return line.startsWith("~"); })
                    .join("\n"), target: pending.lines
                    .filter(function (line) { return line.startsWith("@"); })
                    .join("\n"), log: pending.lines.filter(function (line) { return line.startsWith("&"); }).join("\n"), output_truncated: pending.outputTruncated }, (pending.outputInvalidUtf8
                ? { output_invalid_utf8: true }
                : {})), { completion_status: "unknown" });
            var timeout = new analysisErrorCore_js_1.AnalysisTimeoutError(operation, __classPrivateFieldGet(_this, _GdbSessionManager_commandTimeoutMs, "f"), { cause: new Error("GDB MI command timed out: ".concat(command)) });
            var evidence = (0, evidence_js_1.createEvidence)(undefined, exports.GDB_PROVIDER_IDENTITY, {
                predicateType: operation === "start_gdb_session"
                    ? "rea.debugger.startup-observation"
                    : "rea.debugger.console-observation",
                operation: operation,
                parameters: {
                    session_id: session.id,
                    command: pending.evidenceCommand,
                },
                result: __assign(__assign({}, partial), { records: __spreadArray([], partial.records, true) }),
                rawResult: __assign(__assign({}, partial), { records: __spreadArray([], partial.records, true) }),
                subjectUnavailableReason: "The active GDB inferior identity is not established by the debugger session identifier.",
                limitations: [
                    "The GDB command exceeded its deadline; retained MI and stream records are partial and command completion is unknown.",
                    "Cleanup of the owned GDB process was requested because output correlation could no longer be guaranteed.",
                    "The unrestricted GDB console can access local shell, filesystem, network, and target controls.",
                ],
            });
            void __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopDebuggerOnly).call(_this, session).then(function (stopped) {
                if (stopped.status === "incomplete" &&
                    operation === "start_gdb_session") {
                    pending.reject(new analysisErrorCore_js_1.AnalysisTimeoutError(operation, __classPrivateFieldGet(_this, _GdbSessionManager_commandTimeoutMs, "f"), {
                        cause: timeout,
                        cleanup: { reason: stopped.reason, resources: [session.id] },
                        partialObservation: evidence,
                    }));
                    return;
                }
                pending.reject(stopped.status === "incomplete"
                    ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "gdb_console", "GDB command output could not be correlated and its owned process could not be confirmed stopped: ".concat(stopped.reason), {
                        cause: timeout,
                        cleanup: {
                            reason: stopped.reason,
                            resources: [session.id],
                        },
                        partialObservation: evidence,
                    })
                    : new GdbCommandTimeoutError(partial, evidence, __classPrivateFieldGet(_this, _GdbSessionManager_commandTimeoutMs, "f")));
            }, function (cause) {
                return pending.reject(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("gdb", "gdb_console", "GDB command output could not be correlated and owned process shutdown failed.", {
                    cause: new AggregateError([timeout, cause], "GDB timeout and cleanup both failed."),
                    cleanup: {
                        reason: (0, exports.gdbErrorMessage)(cause),
                        resources: [session.id],
                    },
                    partialObservation: evidence,
                }));
            });
        }, __classPrivateFieldGet(_this, _GdbSessionManager_commandTimeoutMs, "f"));
        pending = {
            token: token,
            command: command,
            evidenceCommand: evidenceCommand,
            lines: [],
            resolve: function (result) {
                cleanup();
                resolve(result);
            },
            reject: function (error) {
                cleanup();
                reject(error);
            },
            cleanup: cleanup,
            timer: timer,
            outputBytes: 0,
            outputTruncated: false,
            outputInvalidUtf8: false,
            terminalRecord: undefined,
            awaitingInferiorStop: false,
        };
        session.pending.set(token, pending);
        abortListener = function () {
            clearTimeout(pending.timer);
            var partial = __assign(__assign({ command: pending.evidenceCommand, mi: "", records: __spreadArray([], pending.lines, true), console: pending.lines
                    .filter(function (line) { return line.startsWith("~"); })
                    .join("\n"), target: pending.lines
                    .filter(function (line) { return line.startsWith("@"); })
                    .join("\n"), log: pending.lines.filter(function (line) { return line.startsWith("&"); }).join("\n"), output_truncated: pending.outputTruncated }, (pending.outputInvalidUtf8
                ? { output_invalid_utf8: true }
                : {})), { completion_status: "unknown" });
            var evidence = (0, evidence_js_1.createEvidence)(undefined, exports.GDB_PROVIDER_IDENTITY, {
                predicateType: "rea.debugger.console-observation",
                operation: "gdb_console",
                parameters: {
                    session_id: session.id,
                    command: pending.evidenceCommand,
                },
                result: __assign(__assign({}, partial), { records: __spreadArray([], partial.records, true) }),
                rawResult: __assign(__assign({}, partial), { records: __spreadArray([], partial.records, true) }),
                subjectUnavailableReason: "The active GDB inferior identity is not established by the debugger session identifier.",
                limitations: [
                    "The GDB command was cancelled; retained MI records are partial and command completion is unknown.",
                    "Shutdown of the owned GDB process was requested because output correlation could no longer be guaranteed.",
                    "The unrestricted GDB console can access local shell, filesystem, network, and target controls.",
                ],
            });
            session.pending.delete(token);
            session.protocolError =
                "A GDB MI command was cancelled; owned-session shutdown was requested because output correlation can no longer be guaranteed.";
            void __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_stopDebuggerOnly).call(_this, session).then(function (stopped) {
                pending.reject(stopped.status === "incomplete"
                    ? new analysisErrorCore_js_1.AnalysisCancelledError("gdb_console", {
                        cause: new Error(stopped.reason),
                        cleanup: {
                            reason: stopped.reason,
                            resources: [session.id],
                        },
                        partialObservation: evidence,
                    })
                    : new analysisErrorCore_js_1.AnalysisCancelledError("gdb_console", {
                        partialObservation: evidence,
                    }));
            }, function (cause) {
                return pending.reject(new analysisErrorCore_js_1.AnalysisCancelledError("gdb_console", {
                    cause: cause,
                    partialObservation: evidence,
                }));
            });
        };
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", abortListener, { once: true });
        if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
            abortListener();
            return;
        }
        try {
            (_a = session.launched.process.stdin) === null || _a === void 0 ? void 0 : _a.write("".concat(token).concat(command, "\n"), "utf8", function (cause) {
                if (cause)
                    __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_failProtocol).call(_this, session, "GDB stdin write failed: ".concat(cause.message));
            });
        }
        catch (cause) {
            __classPrivateFieldGet(_this, _GdbSessionManager_instances, "m", _GdbSessionManager_failProtocol).call(_this, session, "GDB stdin write failed: ".concat(cause instanceof Error ? cause.message : "unknown error"));
        }
    }).then(function (result) { return (__assign(__assign({}, result), { command: command })); });
};
var miQuote = function (value) {
    return "\"".concat(value.replaceAll("\\", "\\\\").replaceAll('"', '\\"').replaceAll("\r", "\\r").replaceAll("\n", "\\n").replaceAll("\t", "\\t"), "\"");
};
/** @internal Decode one unambiguous GDB MI C-string field. */
var miStringField = function (record, field) {
    var _a;
    var escapedField = field.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
    var valuePattern = "((?:\\\\.|[^\"\\\\])*)";
    var fieldPattern = new RegExp("(?:^|,)".concat(escapedField, "=\"").concat(valuePattern, "\""), "gu");
    var matches = __spreadArray([], record.matchAll(fieldPattern), true);
    if (matches.length !== 1)
        return undefined;
    var match = new RegExp("^\\d+\\^done,".concat(escapedField, "=\"").concat(valuePattern, "\"$"), "u").exec(record);
    var raw = match === null || match === void 0 ? void 0 : match[1];
    if (raw === undefined)
        return undefined;
    var bytes = [];
    for (var index = 0; index < raw.length;) {
        var character = raw[index];
        if (character !== "\\") {
            var codePoint = raw.codePointAt(index);
            if (codePoint === undefined ||
                (codePoint >= 0xd800 && codePoint <= 0xdfff))
                return undefined;
            var value = String.fromCodePoint(codePoint);
            bytes.push.apply(bytes, Buffer.from(value, "utf8"));
            index += value.length;
            continue;
        }
        var escaped = raw[++index];
        var simple = {
            a: 7,
            b: 8,
            f: 12,
            n: 10,
            r: 13,
            t: 9,
            v: 11,
            "\\": 92,
            '"': 34,
            "'": 39,
            "?": 63,
        };
        var simpleByte = simple[escaped];
        if (simpleByte !== undefined) {
            bytes.push(simpleByte);
            index += 1;
            continue;
        }
        if (escaped === "x") {
            var hex = (_a = /^[0-9a-f]+/iu.exec(raw.slice(index + 1))) === null || _a === void 0 ? void 0 : _a[0];
            if (hex === undefined)
                return undefined;
            bytes.push(Number.parseInt(hex, 16) & 0xff);
            index += hex.length;
            index += 1;
            continue;
        }
        if (/[0-7]/u.test(escaped)) {
            var octal = "".concat(escaped).concat(/^[0-7]{0,2}/u.exec(raw.slice(index + 1))[0]);
            bytes.push(Number.parseInt(octal, 8) & 0xff);
            index += octal.length;
            continue;
        }
        return undefined;
    }
    var decoded = Buffer.from(bytes).toString("utf8");
    return Buffer.from(decoded, "utf8").equals(Buffer.from(bytes))
        ? decoded
        : undefined;
};
exports.miStringField = miStringField;
/** @internal Classify commands that can invalidate the configured output sink. */
var gdbOneShotCommandMayInvalidateDetachProof = function (command) {
    var _a, _b;
    if ((0, exports.commandMayChangeInferiorOutput)(command))
        return true;
    var firstToken = (_b = (_a = /^\s*([^\s;]+)/u.exec(command)) === null || _a === void 0 ? void 0 : _a[1]) === null || _b === void 0 ? void 0 : _b.toLowerCase();
    if (firstToken !== undefined &&
        (["source", "define", "alias"].some(function (name) {
            return name.startsWith(firstToken);
        }) ||
            firstToken === "py" ||
            "python".startsWith(firstToken)))
        return true;
    // One-shot execution cannot establish which shell/GDB context interprets
    // redirections, nor safely track multiline command definitions.
    return /[<>]{1,2}|&>|[\r\n;]/u.test(command);
};
exports.gdbOneShotCommandMayInvalidateDetachProof = gdbOneShotCommandMayInvalidateDetachProof;
/** @internal Classify commands that can invalidate the configured output sink. */
var commandMayChangeInferiorOutput = function (command) {
    var _a, _b, _c;
    var setting = (_a = /^\s*(?:set|with)\s+(\S+)/iu.exec(command)) === null || _a === void 0 ? void 0 : _a[1];
    var maySetInferiorTty = setting !== undefined && "inferior-tty".startsWith(setting.toLowerCase());
    var firstToken = (_c = (_b = /^\s*([^\s;]+)/u.exec(command)) === null || _b === void 0 ? void 0 : _b[1]) === null || _c === void 0 ? void 0 : _c.toLowerCase();
    var mayBeTtyCommand = firstToken !== undefined && "tty".startsWith(firstToken);
    var mayDefineAlias = firstToken !== undefined && "alias".startsWith(firstToken);
    var mayRunWithOutputRedirection = firstToken !== undefined &&
        ["run", "start", "starti"].some(function (name) { return name.startsWith(firstToken); }) &&
        /[<>]{1,2}|&>/u.test(command.slice(firstToken.length));
    return (maySetInferiorTty ||
        mayBeTtyCommand ||
        mayDefineAlias ||
        /\binferior-tty\b/iu.test(command) ||
        /^\s*(?:wit(?:h)?(?:\s|$)|tty(?:\s|$)|source\b|py\w*|define\b)/iu.test(command) ||
        mayRunWithOutputRedirection);
};
exports.commandMayChangeInferiorOutput = commandMayChangeInferiorOutput;
/** Terminate only the directly owned debugger process, never its process group or inferiors. */
var waitForGdbCommandTurn = function (previous, signal) {
    if (signal === undefined)
        return previous;
    if (signal.aborted)
        return Promise.reject(new analysisErrorCore_js_1.AnalysisCancelledError("gdb_console"));
    return new Promise(function (resolve, reject) {
        var onAbort = function () {
            return reject(new analysisErrorCore_js_1.AnalysisCancelledError("gdb_console"));
        };
        signal.addEventListener("abort", onAbort, { once: true });
        previous.then(function () {
            signal.removeEventListener("abort", onAbort);
            resolve();
        }, function (cause) {
            signal.removeEventListener("abort", onAbort);
            reject(cause);
        });
    });
};
exports.waitForGdbCommandTurn = waitForGdbCommandTurn;
