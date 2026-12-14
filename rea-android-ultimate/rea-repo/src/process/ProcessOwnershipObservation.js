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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMessage = exports.prepareProcessOwnershipInspection = exports.signalProcessWithStartIdentity = exports.observeProcessStartIdentityExit = exports.observeProcessStartIdentity = exports.systemProcessOwnershipHost = exports.createSystemProcessOwnershipHost = exports.parseLinuxProcessStartTime = exports.parseProcessEnvironment = exports.observeOwnedProcessLineage = exports.observeOwnedProcessGroups = void 0;
var promises_1 = require("node:fs/promises");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var ProcessOwnershipIdentity_js_1 = require("./ProcessOwnershipIdentity.js");
var ProcessOwnershipProcessTree_js_1 = require("./ProcessOwnershipProcessTree.js");
var ExecFileOutput_js_1 = require("./ExecFileOutput.js");
var DarwinProcessRunTokenReader_js_1 = require("./DarwinProcessRunTokenReader.js");
var ProcessRunTokenObservations_js_1 = require("./ProcessRunTokenObservations.js");
/** Observe multiple groups from one process snapshot and one token batch. */
var observeOwnedProcessGroups = function (runId_1, processGroupIds_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([runId_1, processGroupIds_1], args_1, true), void 0, function (runId, processGroupIds, host, signal) {
        var groupIds, processes, _a, cause_1, failure_1, membersByGroup, _b, processes_1, process_1, observations, liveMembers, pendingGroups, _c, _d, _e, member, observation, gone, e_1_1;
        var _f, e_1, _g, _h;
        var _j;
        if (host === void 0) { host = exports.systemProcessOwnershipHost; }
        return __generator(this, function (_k) {
            switch (_k.label) {
                case 0:
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    groupIds = __spreadArray([], new Set(processGroupIds), true);
                    if (groupIds.length === 0)
                        return [2 /*return*/, new Map()];
                    _k.label = 1;
                case 1:
                    _k.trys.push([1, 3, , 4]);
                    _a = ProcessOwnershipProcessTree_js_1.liveProcesses;
                    return [4 /*yield*/, host.listProcesses(signal)];
                case 2:
                    processes = _a.apply(void 0, [_k.sent()]);
                    return [3 /*break*/, 4];
                case 3:
                    cause_1 = _k.sent();
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    failure_1 = {
                        state: "unverifiable",
                        reason: "process group could not be inspected: ".concat((0, exports.errorMessage)(cause_1)),
                    };
                    return [2 /*return*/, new Map(groupIds.map(function (groupId) { return [groupId, failure_1]; }))];
                case 4:
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    membersByGroup = new Map(groupIds.map(function (groupId) { return [groupId, []]; }));
                    for (_b = 0, processes_1 = processes; _b < processes_1.length; _b++) {
                        process_1 = processes_1[_b];
                        (_j = membersByGroup.get(process_1.processGroupId)) === null || _j === void 0 ? void 0 : _j.push(process_1);
                    }
                    observations = new Map(groupIds.map(function (groupId) {
                        var _a, _b;
                        return [
                            groupId,
                            ((_b = (_a = membersByGroup.get(groupId)) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) > 0
                                ? { state: "alive" }
                                : { state: "empty" },
                        ];
                    }));
                    liveMembers = groupIds.flatMap(function (groupId) { var _a; return (_a = membersByGroup.get(groupId)) !== null && _a !== void 0 ? _a : []; });
                    pendingGroups = new Set(groupIds.filter(function (groupId) { var _a, _b; return ((_b = (_a = membersByGroup.get(groupId)) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) > 0; }));
                    _k.label = 5;
                case 5:
                    _k.trys.push([5, 13, 14, 19]);
                    _c = true, _d = __asyncValues((0, ProcessRunTokenObservations_js_1.readProcessRunTokens)(host, liveMembers, signal));
                    _k.label = 6;
                case 6: return [4 /*yield*/, _d.next()];
                case 7:
                    if (!(_e = _k.sent(), _f = _e.done, !_f)) return [3 /*break*/, 12];
                    _h = _e.value;
                    _c = false;
                    member = _h.process, observation = _h.observation;
                    if (!pendingGroups.has(member.processGroupId))
                        return [3 /*break*/, 11];
                    if (!(observation.state === "readable")) return [3 /*break*/, 8];
                    if (observation.runId !== runId) {
                        observations.set(member.processGroupId, {
                            state: "unverifiable",
                            reason: "process ownership did not match",
                        });
                        pendingGroups.delete(member.processGroupId);
                    }
                    return [3 /*break*/, 10];
                case 8: return [4 /*yield*/, processIsGone(host, member.pid)];
                case 9:
                    gone = _k.sent();
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    if (!gone) {
                        observations.set(member.processGroupId, {
                            state: "unverifiable",
                            reason: "process ownership could not be revalidated for PID ".concat(member.pid, ": ").concat(observation.reason),
                        });
                        pendingGroups.delete(member.processGroupId);
                    }
                    _k.label = 10;
                case 10:
                    if (pendingGroups.size === 0)
                        return [3 /*break*/, 12];
                    _k.label = 11;
                case 11:
                    _c = true;
                    return [3 /*break*/, 6];
                case 12: return [3 /*break*/, 19];
                case 13:
                    e_1_1 = _k.sent();
                    e_1 = { error: e_1_1 };
                    return [3 /*break*/, 19];
                case 14:
                    _k.trys.push([14, , 17, 18]);
                    if (!(!_c && !_f && (_g = _d.return))) return [3 /*break*/, 16];
                    return [4 /*yield*/, _g.call(_d)];
                case 15:
                    _k.sent();
                    _k.label = 16;
                case 16: return [3 /*break*/, 18];
                case 17:
                    if (e_1) throw e_1.error;
                    return [7 /*endfinally*/];
                case 18: return [7 /*endfinally*/];
                case 19:
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [2 /*return*/, observations];
            }
        });
    });
};
exports.observeOwnedProcessGroups = observeOwnedProcessGroups;
/**
 * Record the live launcher and descendant lineage after run-token validation.
 *
 * The observation is intentionally point-in-time. A verified empty descendant
 * list means no descendants were live during this observation, not that the
 * run never created a short-lived child.
 */
var observeOwnedProcessLineage = function (ownership_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([ownership_1], args_1, true), void 0, function (ownership, host) {
        var processes, _a, cause_2, launcher, identityFailure, descendants, verifiedDescendants, _b, _c, _d, member, observation, e_2_1;
        var _e, e_2, _f, _g;
        if (host === void 0) { host = exports.systemProcessOwnershipHost; }
        return __generator(this, function (_h) {
            switch (_h.label) {
                case 0:
                    _h.trys.push([0, 2, , 3]);
                    _a = ProcessOwnershipProcessTree_js_1.liveProcesses;
                    return [4 /*yield*/, host.listProcesses()];
                case 1:
                    processes = _a.apply(void 0, [_h.sent()]);
                    return [3 /*break*/, 3];
                case 2:
                    cause_2 = _h.sent();
                    return [2 /*return*/, unavailableLineage(ownership, "process table could not be inspected: ".concat((0, exports.errorMessage)(cause_2)))];
                case 3:
                    launcher = processes.find(function (_a) {
                        var pid = _a.pid;
                        return pid === ownership.leaderPid;
                    });
                    if (launcher === undefined)
                        return [2 /*return*/, unavailableLineage(ownership, "owned launcher is not live")];
                    identityFailure = (0, ProcessOwnershipIdentity_js_1.launcherIdentityFailure)(launcher, ownership);
                    if (identityFailure !== null)
                        return [2 /*return*/, unavailableLineage(ownership, identityFailure)];
                    descendants = (0, ProcessOwnershipProcessTree_js_1.descendantsOf)([launcher.pid], processes);
                    verifiedDescendants = [];
                    _h.label = 4;
                case 4:
                    _h.trys.push([4, 11, 12, 17]);
                    _b = true, _c = __asyncValues((0, ProcessRunTokenObservations_js_1.readProcessRunTokens)(host, __spreadArray([launcher], descendants, true)));
                    _h.label = 5;
                case 5: return [4 /*yield*/, _c.next()];
                case 6:
                    if (!(_d = _h.sent(), _e = _d.done, !_e)) return [3 /*break*/, 10];
                    _g = _d.value;
                    _b = false;
                    member = _g.process, observation = _g.observation;
                    if (!(observation.state === "readable")) return [3 /*break*/, 7];
                    if (observation.runId !== ownership.runId)
                        return [2 /*return*/, unavailableLineage(ownership, "process lineage contains an unowned or PID-reused process")];
                    if (member.pid !== launcher.pid)
                        verifiedDescendants.push(member);
                    return [3 /*break*/, 9];
                case 7: return [4 /*yield*/, processIsGone(host, member.pid)];
                case 8:
                    if (_h.sent()) {
                        if (member.pid === launcher.pid)
                            return [2 /*return*/, unavailableLineage(ownership, "owned launcher exited during lineage validation")];
                        return [3 /*break*/, 9];
                    }
                    return [2 /*return*/, unavailableLineage(ownership, "process ownership could not be revalidated for PID ".concat(member.pid, ": ").concat(observation.reason))];
                case 9:
                    _b = true;
                    return [3 /*break*/, 5];
                case 10: return [3 /*break*/, 17];
                case 11:
                    e_2_1 = _h.sent();
                    e_2 = { error: e_2_1 };
                    return [3 /*break*/, 17];
                case 12:
                    _h.trys.push([12, , 15, 16]);
                    if (!(!_b && !_e && (_f = _c.return))) return [3 /*break*/, 14];
                    return [4 /*yield*/, _f.call(_c)];
                case 13:
                    _h.sent();
                    _h.label = 14;
                case 14: return [3 /*break*/, 16];
                case 15:
                    if (e_2) throw e_2.error;
                    return [7 /*endfinally*/];
                case 16: return [7 /*endfinally*/];
                case 17: return [2 /*return*/, {
                        status: "verified",
                        observedAt: new Date().toISOString(),
                        lineage: {
                            runId: ownership.runId,
                            launcherPid: launcher.pid,
                            launcherParentPid: launcher.parentPid,
                            processGroupId: launcher.processGroupId,
                            descendants: verifiedDescendants
                                .sort(function (left, right) { return left.pid - right.pid; })
                                .map(function (_a) {
                                var pid = _a.pid, parentPid = _a.parentPid, processGroupId = _a.processGroupId;
                                return ({
                                    pid: pid,
                                    parentPid: parentPid,
                                    processGroupId: processGroupId,
                                });
                            }),
                        },
                    }];
            }
        });
    });
};
exports.observeOwnedProcessLineage = observeOwnedProcessLineage;
var unavailableLineage = function (ownership, reason) { return ({
    status: "unavailable",
    observedAt: new Date().toISOString(),
    runId: ownership.runId,
    launcherPid: ownership.leaderPid,
    processGroupId: ownership.processGroupId,
    reason: reason,
}); };
/** Parse the NUL-delimited Linux process environment without nameless keys. */
var parseProcessEnvironment = function (value) {
    return Object.fromEntries(value
        .split("\0")
        .filter(function (entry) { return entry.indexOf("=") > 0; })
        .map(function (entry) {
        var separator = entry.indexOf("=");
        return [entry.slice(0, separator), entry.slice(separator + 1)];
    }));
};
exports.parseProcessEnvironment = parseProcessEnvironment;
/** Read Linux stat field 22, tolerating spaces and closing parentheses in comm. */
var parseLinuxProcessStartTime = function (value) {
    var commandEnd = value.lastIndexOf(")");
    if (commandEnd < 0)
        return undefined;
    var fields = value
        .slice(commandEnd + 1)
        .trim()
        .split(/\s+/u);
    var startTime = fields[19];
    return startTime !== undefined && /^\d+$/u.test(startTime)
        ? startTime
        : undefined;
};
exports.parseLinuxProcessStartTime = parseLinuxProcessStartTime;
var isExpectedAbort = function (cause, signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true &&
        (cause === signal.reason ||
            (cause instanceof Error && cause.name === "AbortError"));
};
/** Create the operating-system process inspector for an explicit host context. */
var createSystemProcessOwnershipHost = function (platform, hostEnvironment, options) {
    var _a, _b, _c;
    if (platform === void 0) { platform = process.platform; }
    if (hostEnvironment === void 0) { hostEnvironment = process.env; }
    if (options === void 0) { options = {}; }
    var darwinModuleCachePath = (_a = options.darwinModuleCachePath) !== null && _a !== void 0 ? _a : hostEnvironment.REA_DARWIN_MODULE_CACHE_PATH;
    var swiftcPath = hostEnvironment.REA_DARWIN_SWIFTC_PATH;
    var darwinCompiler = (_b = options.darwinCompiler) !== null && _b !== void 0 ? _b : (swiftcPath === undefined || swiftcPath === ""
        ? undefined
        : {
            kind: "swiftc",
            executable: swiftcPath,
            sdkRoot: (_c = hostEnvironment.SDKROOT) !== null && _c !== void 0 ? _c : "",
        });
    var darwinTokens = platform === "darwin"
        ? (0, DarwinProcessRunTokenReader_js_1.createDarwinProcessRunTokenReader)(__assign(__assign(__assign({}, (darwinCompiler === undefined ? {} : { compiler: darwinCompiler })), (darwinModuleCachePath === undefined
            ? {}
            : { moduleCachePath: darwinModuleCachePath })), (options.compileTimeoutMs === undefined
            ? { environment: hostEnvironment }
            : { compileTimeoutMs: options.compileTimeoutMs })))
        : undefined;
    var listProcesses = function (signal) { return __awaiter(void 0, void 0, void 0, function () {
        var stdout;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (platform === "win32")
                        return [2 /*return*/, []];
                    return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)("ps", ["-axo", "pid=,ppid=,pgid=,uid=,stat=,command="], __assign({ env: hostEnvironment }, (signal === undefined ? {} : { signal: signal })))];
                case 1:
                    stdout = (_a.sent()).stdout;
                    return [2 /*return*/, stdout
                            .split("\n")
                            .map(function (line) {
                            return /\s*(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(.*)/u.exec(line);
                        })
                            .filter(function (match) { return match !== null; })
                            .map(function (match) {
                            var _a, _b;
                            return ({
                                pid: Number(match[1]),
                                parentPid: Number(match[2]),
                                processGroupId: Number(match[3]),
                                uid: Number(match[4]),
                                state: (_a = match[5]) !== null && _a !== void 0 ? _a : "",
                                command: (_b = match[6]) !== null && _b !== void 0 ? _b : "",
                            });
                        })];
            }
        });
    }); };
    var processIdentities = function (processes, signal) { return __awaiter(void 0, void 0, void 0, function () {
        var _a, cause_3, reason_1;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (processes.length === 0)
                        return [2 /*return*/, new Map()];
                    if (!(platform === "linux")) return [3 /*break*/, 2];
                    _a = Map.bind;
                    return [4 /*yield*/, Promise.all(processes.map(function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
                            var stat, identity, cause_4;
                            var pid = _b.pid;
                            return __generator(this, function (_c) {
                                switch (_c.label) {
                                    case 0:
                                        _c.trys.push([0, 2, , 3]);
                                        return [4 /*yield*/, (0, promises_1.readFile)("/proc/".concat(String(pid), "/stat"), __assign({ encoding: "utf8" }, (signal === undefined ? {} : { signal: signal })))];
                                    case 1:
                                        stat = _c.sent();
                                        identity = (0, exports.parseLinuxProcessStartTime)(stat);
                                        return [2 /*return*/, [
                                                pid,
                                                identity === undefined
                                                    ? {
                                                        state: "unavailable",
                                                        reason: "malformed_proc_stat",
                                                    }
                                                    : {
                                                        state: "readable",
                                                        identity: "linux-starttime:".concat(identity),
                                                    },
                                            ]];
                                    case 2:
                                        cause_4 = _c.sent();
                                        if (isExpectedAbort(cause_4, signal))
                                            throw cause_4;
                                        return [2 /*return*/, [
                                                pid,
                                                { state: "unavailable", reason: (0, exports.errorMessage)(cause_4) },
                                            ]];
                                    case 3: return [2 /*return*/];
                                }
                            });
                        }); }))];
                case 1: return [2 /*return*/, new (_a.apply(Map, [void 0, _b.sent()]))()];
                case 2:
                    if (darwinTokens === undefined)
                        return [2 /*return*/, new Map()];
                    _b.label = 3;
                case 3:
                    _b.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, darwinTokens.identities(processes, signal)];
                case 4: return [2 /*return*/, _b.sent()];
                case 5:
                    cause_3 = _b.sent();
                    if (isExpectedAbort(cause_3, signal))
                        throw cause_3;
                    reason_1 = (0, exports.errorMessage)(cause_3);
                    return [2 /*return*/, new Map(processes.map(function (_a) {
                            var pid = _a.pid;
                            return [
                                pid,
                                { state: "unavailable", reason: reason_1 },
                            ];
                        }))];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    var captureBaseline = function (signal) { return __awaiter(void 0, void 0, void 0, function () {
        var processes, _a, identities, unreadable, stillLive, _b, retried, unresolved, liveAfterRetry_1, _c, stillUnresolved;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (platform !== "linux" && darwinTokens === undefined)
                        return [2 /*return*/, []];
                    _a = ProcessOwnershipProcessTree_js_1.liveProcesses;
                    return [4 /*yield*/, listProcesses(signal)];
                case 1:
                    processes = _a.apply(void 0, [_d.sent()]);
                    return [4 /*yield*/, processIdentities(processes, signal)];
                case 2:
                    identities = _d.sent();
                    unreadable = processes.filter(function (_a) {
                        var _b;
                        var pid = _a.pid;
                        return ((_b = identities.get(pid)) === null || _b === void 0 ? void 0 : _b.state) !== "readable";
                    });
                    if (!(unreadable.length > 0)) return [3 /*break*/, 6];
                    _b = ProcessOwnershipProcessTree_js_1.liveProcesses;
                    return [4 /*yield*/, listProcesses(signal)];
                case 3:
                    stillLive = _b.apply(void 0, [_d.sent()]).filter(function (_a) {
                        var pid = _a.pid;
                        return unreadable.some(function (entry) { return entry.pid === pid; });
                    });
                    return [4 /*yield*/, processIdentities(stillLive, signal)];
                case 4:
                    retried = _d.sent();
                    identities = new Map(__spreadArray(__spreadArray([], identities, true), retried, true));
                    unresolved = stillLive.filter(function (_a) {
                        var _b;
                        var pid = _a.pid;
                        return ((_b = identities.get(pid)) === null || _b === void 0 ? void 0 : _b.state) !== "readable";
                    });
                    _c = ProcessOwnershipProcessTree_js_1.liveProcesses;
                    return [4 /*yield*/, listProcesses(signal)];
                case 5:
                    liveAfterRetry_1 = _c.apply(void 0, [_d.sent()]);
                    stillUnresolved = unresolved.filter(function (_a) {
                        var pid = _a.pid;
                        return liveAfterRetry_1.some(function (entry) { return entry.pid === pid; });
                    });
                    if (stillUnresolved.length > 0)
                        throw new Error("process identity snapshot is unavailable for ".concat(String(stillUnresolved.length), " live processes"));
                    _d.label = 6;
                case 6: return [2 /*return*/, processes.map(function (_a) {
                        var pid = _a.pid;
                        var observation = identities.get(pid);
                        return {
                            pid: pid,
                            identity: (observation === null || observation === void 0 ? void 0 : observation.state) === "readable" ? observation.identity : null,
                        };
                    })];
            }
        });
    }); };
    return __assign(__assign({ platform: platform, prepare: function (signal) { return __awaiter(void 0, void 0, void 0, function () {
            var processes, cause_5, reason;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (darwinTokens === null || darwinTokens === void 0 ? void 0 : darwinTokens.prepare(signal))];
                    case 1:
                        _a.sent();
                        if (!(platform === "linux")) return [3 /*break*/, 5];
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, listProcesses(signal)];
                    case 3:
                        processes = _a.sent();
                        if (!processes.some(function (_a) {
                            var pid = _a.pid;
                            return pid === process.pid;
                        }))
                            throw new Error("ps did not report REA's current process");
                        return [3 /*break*/, 5];
                    case 4:
                        cause_5 = _a.sent();
                        if (isExpectedAbort(cause_5, signal))
                            throw cause_5;
                        reason = "Linux process ownership inspection requires a procps-compatible ps on REA's PATH before launching a child: ".concat((0, exports.errorMessage)(cause_5));
                        throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("process-ownership", "prepare_owned_process", reason, { cause: cause_5, userMessage: reason });
                    case 5: return [2 /*return*/];
                }
            });
        }); }, listProcesses: listProcesses, environment: function (pid, signal) {
            return __awaiter(this, void 0, void 0, function () {
                var _a, process_2, observation, stdout, observedEnvironment, _i, _b, match, name_1;
                var _c, _d, _e;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                            if (!(platform === "linux")) return [3 /*break*/, 2];
                            _a = exports.parseProcessEnvironment;
                            return [4 /*yield*/, (0, promises_1.readFile)("/proc/".concat(pid, "/environ"), { encoding: "utf8", signal: signal })];
                        case 1: return [2 /*return*/, _a.apply(void 0, [_f.sent()])];
                        case 2:
                            if (!(platform === "darwin")) return [3 /*break*/, 5];
                            return [4 /*yield*/, listProcesses(signal)];
                        case 3:
                            process_2 = (_f.sent()).find(function (entry) { return entry.pid === pid; });
                            if (process_2 === undefined)
                                throw new Error("process ".concat(String(pid), " is not live"));
                            return [4 /*yield*/, (darwinTokens === null || darwinTokens === void 0 ? void 0 : darwinTokens.read([process_2], signal))];
                        case 4:
                            observation = (_c = (_f.sent())) === null || _c === void 0 ? void 0 : _c.get(pid);
                            if (observation === undefined || observation.state === "unavailable")
                                throw new Error((_d = observation === null || observation === void 0 ? void 0 : observation.reason) !== null && _d !== void 0 ? _d : "process run token could not be read");
                            return [2 /*return*/, observation.runId === undefined
                                    ? {}
                                    : { REA_PROCESS_RUN_ID: observation.runId }];
                        case 5: return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)("ps", ["eww", "-p", String(pid)], __assign({ env: hostEnvironment }, (signal === undefined ? {} : { signal: signal })))];
                        case 6:
                            stdout = (_f.sent()).stdout;
                            observedEnvironment = {};
                            for (_i = 0, _b = stdout.matchAll(/(?:^|\s)([A-Za-z_][A-Za-z0-9_]*)=([^\s]*)/gu); _i < _b.length; _i++) {
                                match = _b[_i];
                                name_1 = match[1];
                                if (name_1 !== undefined)
                                    observedEnvironment[name_1] = (_e = match[2]) !== null && _e !== void 0 ? _e : "";
                            }
                            return [2 /*return*/, observedEnvironment];
                    }
                });
            });
        }, runTokens: function (processes, signal) {
            return __awaiter(this, void 0, void 0, function () {
                var cause_6;
                var _a;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                            if (platform !== "darwin" || processes.length === 0)
                                return [2 /*return*/, new Map()];
                            _b.label = 1;
                        case 1:
                            _b.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, (darwinTokens === null || darwinTokens === void 0 ? void 0 : darwinTokens.read(processes, signal))];
                        case 2: return [2 /*return*/, (_a = (_b.sent())) !== null && _a !== void 0 ? _a : new Map()];
                        case 3:
                            cause_6 = _b.sent();
                            if (isExpectedAbort(cause_6, signal))
                                throw cause_6;
                            void cause_6;
                            return [2 /*return*/, new Map(processes.map(function (_a) {
                                    var pid = _a.pid;
                                    return [
                                        pid,
                                        { state: "unavailable", reason: "reader_failure" },
                                    ];
                                }))];
                        case 4: return [2 /*return*/];
                    }
                });
            });
        } }, (platform !== "linux" && darwinTokens === undefined
        ? {}
        : __assign({ processIdentities: processIdentities, captureBaseline: captureBaseline }, (darwinTokens === undefined ? {} : { close: darwinTokens.close })))), { signalGroup: function (processGroupId, signal) {
            process.kill(-processGroupId, signal);
        } });
};
exports.createSystemProcessOwnershipHost = createSystemProcessOwnershipHost;
exports.systemProcessOwnershipHost = (0, exports.createSystemProcessOwnershipHost)();
/**
 * Observe a live PID's start identity, optionally binding it to an owned run.
 * Token validation is bracketed by identity reads so PID reuse cannot supply
 * the first identity of a different process for an owned launch.
 */
var observeProcessStartIdentity = function (pid_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([pid_1], args_1, true), void 0, function (pid, host, expectedRunId) {
        var process, identity, owned, _a, _b, _c, observation, e_3_1, confirmed;
        var _d, e_3, _e, _f;
        var _g;
        if (host === void 0) { host = exports.systemProcessOwnershipHost; }
        return __generator(this, function (_h) {
            switch (_h.label) {
                case 0: return [4 /*yield*/, host.listProcesses()];
                case 1:
                    process = (_h.sent()).find(function (entry) { return entry.pid === pid; });
                    if (process === undefined || (0, ProcessOwnershipProcessTree_js_1.liveProcesses)([process]).length === 0)
                        return [2 /*return*/, undefined];
                    if (host.processIdentities === undefined)
                        return [2 /*return*/, { state: "unavailable", reason: "process identity is unsupported" }];
                    return [4 /*yield*/, host.processIdentities([process])];
                case 2:
                    identity = (_g = (_h.sent()).get(pid)) !== null && _g !== void 0 ? _g : {
                        state: "unavailable",
                        reason: "process identity was not returned",
                    };
                    if (expectedRunId === undefined || identity.state !== "readable")
                        return [2 /*return*/, identity];
                    owned = false;
                    _h.label = 3;
                case 3:
                    _h.trys.push([3, 8, 9, 14]);
                    _a = true, _b = __asyncValues((0, ProcessRunTokenObservations_js_1.readProcessRunTokens)(host, [process]));
                    _h.label = 4;
                case 4: return [4 /*yield*/, _b.next()];
                case 5:
                    if (!(_c = _h.sent(), _d = _c.done, !_d)) return [3 /*break*/, 7];
                    _f = _c.value;
                    _a = false;
                    observation = _f.observation;
                    if (observation.state === "unavailable")
                        return [2 /*return*/, {
                                state: "unavailable",
                                reason: "process ownership token could not be read for PID ".concat(String(pid), ": ").concat(observation.reason),
                            }];
                    if (observation.runId !== expectedRunId)
                        return [2 /*return*/, {
                                state: "unavailable",
                                reason: "process ownership token did not match the captured run for PID ".concat(String(pid)),
                            }];
                    owned = true;
                    _h.label = 6;
                case 6:
                    _a = true;
                    return [3 /*break*/, 4];
                case 7: return [3 /*break*/, 14];
                case 8:
                    e_3_1 = _h.sent();
                    e_3 = { error: e_3_1 };
                    return [3 /*break*/, 14];
                case 9:
                    _h.trys.push([9, , 12, 13]);
                    if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 11];
                    return [4 /*yield*/, _e.call(_b)];
                case 10:
                    _h.sent();
                    _h.label = 11;
                case 11: return [3 /*break*/, 13];
                case 12:
                    if (e_3) throw e_3.error;
                    return [7 /*endfinally*/];
                case 13: return [7 /*endfinally*/];
                case 14:
                    if (!owned)
                        return [2 /*return*/, {
                                state: "unavailable",
                                reason: "process ownership token was not returned for PID ".concat(String(pid)),
                            }];
                    return [4 /*yield*/, (0, exports.observeProcessStartIdentity)(pid, host)];
                case 15:
                    confirmed = _h.sent();
                    if (confirmed === undefined || confirmed.state !== "readable")
                        return [2 /*return*/, confirmed];
                    return [2 /*return*/, confirmed.identity === identity.identity
                            ? identity
                            : {
                                state: "unavailable",
                                reason: "process identity changed while validating the captured run token for PID ".concat(String(pid)),
                            }];
            }
        });
    });
};
exports.observeProcessStartIdentity = observeProcessStartIdentity;
/** Confirm whether the process that held an authenticated bridge has exited. */
var observeProcessStartIdentityExit = function (pid_1, expectedIdentity_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([pid_1, expectedIdentity_1], args_1, true), void 0, function (pid, expectedIdentity, host) {
        var observed, _a;
        if (host === void 0) { host = exports.systemProcessOwnershipHost; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, (0, exports.observeProcessStartIdentity)(pid, host)];
                case 1:
                    observed = _b.sent();
                    if (observed === undefined)
                        return [2 /*return*/, "exited"];
                    if (observed.state !== "readable")
                        return [2 /*return*/, "unverified"];
                    return [2 /*return*/, observed.identity === expectedIdentity ? "present" : "exited"];
                case 2:
                    _a = _b.sent();
                    return [2 /*return*/, "unverified"];
                case 3: return [2 /*return*/];
            }
        });
    });
};
exports.observeProcessStartIdentityExit = observeProcessStartIdentityExit;
/** Revalidate a launch-time start identity immediately before signaling a PID. */
var signalProcessWithStartIdentity = function (pid_1, expectedIdentity_1, signal_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([pid_1, expectedIdentity_1, signal_1], args_1, true), void 0, function (pid, expectedIdentity, signal, options) {
        var host, observed, _a;
        var _b, _c;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    host = (_b = options.host) !== null && _b !== void 0 ? _b : exports.systemProcessOwnershipHost;
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, exports.observeProcessStartIdentity)(pid, host)];
                case 2:
                    observed = _d.sent();
                    if (observed === undefined)
                        return [2 /*return*/, "gone"];
                    if (observed.state !== "readable")
                        return [2 /*return*/, "unverified"];
                    if (observed.identity !== expectedIdentity)
                        return [2 /*return*/, "identity-changed"];
                    ((_c = options.sendSignal) !== null && _c !== void 0 ? _c : process.kill)(pid, signal);
                    return [2 /*return*/, "signaled"];
                case 3:
                    _a = _d.sent();
                    return [2 /*return*/, "unverified"];
                case 4: return [2 /*return*/];
            }
        });
    });
};
exports.signalProcessWithStartIdentity = signalProcessWithStartIdentity;
/** Prepare native token inspection before REA launches a captured child. */
var prepareProcessOwnershipInspection = function (signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, ((_a = exports.systemProcessOwnershipHost.prepare) === null || _a === void 0 ? void 0 : _a.call(exports.systemProcessOwnershipHost, signal))];
            case 1:
                _b.sent();
                return [2 /*return*/];
        }
    });
}); };
exports.prepareProcessOwnershipInspection = prepareProcessOwnershipInspection;
var processIsGone = function (host, pid) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, cause_7;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = ProcessOwnershipProcessTree_js_1.liveProcesses;
                return [4 /*yield*/, host.listProcesses()];
            case 1: return [2 /*return*/, !_a.apply(void 0, [_b.sent()]).some(function (process) { return process.pid === pid; })];
            case 2:
                cause_7 = _b.sent();
                // best-effort cleanup: optional liveness probing; failure means not gone.
                void cause_7;
                return [2 /*return*/, false];
            case 3: return [2 /*return*/];
        }
    });
}); };
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
exports.errorMessage = errorMessage;
