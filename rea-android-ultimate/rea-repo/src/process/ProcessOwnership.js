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
exports.verifyNoTokenOwnedProcesses = exports.cleanupOwnedProcessGroup = exports.readProcessRunId = exports.cleanupWindowsProcessTree = void 0;
var node_child_process_1 = require("node:child_process");
var node_util_1 = require("node:util");
var ProcessOwnershipObservation_js_1 = require("./ProcessOwnershipObservation.js");
var ProcessOwnershipIdentity_js_1 = require("./ProcessOwnershipIdentity.js");
var ProcessOwnershipProcessTree_js_1 = require("./ProcessOwnershipProcessTree.js");
var ProcessRunTokenObservations_js_1 = require("./ProcessRunTokenObservations.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var execFileAsync = (0, node_util_1.promisify)(node_child_process_1.execFile);
/**
 * Terminate one Windows process tree through the platform utility.
 *
 * This is a bounded P0 cleanup mechanism, not Job Object ownership proof. The
 * caller-visible Windows capability report remains unavailable until a native
 * authority verifies Job Object creation, membership, and cleanup semantics.
 */
var cleanupWindowsProcessTree = function (rootPid_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([rootPid_1], args_1, true), void 0, function (rootPid, host) {
        var result, cause_1;
        if (host === void 0) { host = systemWindowsProcessTreeHost; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!Number.isSafeInteger(rootPid) || rootPid <= 0)
                        return [2 /*return*/, { cleaned: false, reason: "Windows process-tree PID is invalid" }];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, host.terminateTree(rootPid)];
                case 2:
                    result = _a.sent();
                    return [2 /*return*/, { cleaned: true, signaled: result === "terminated" }];
                case 3:
                    cause_1 = _a.sent();
                    return [2 /*return*/, {
                            cleaned: false,
                            reason: "Windows process-tree termination failed for PID ".concat(String(rootPid), ": ").concat((0, ProcessOwnershipObservation_js_1.errorMessage)(cause_1)),
                        }];
                case 4: return [2 /*return*/];
            }
        });
    });
};
exports.cleanupWindowsProcessTree = cleanupWindowsProcessTree;
var systemWindowsProcessTreeHost = {
    terminateTree: function (rootPid) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, execFileAsync("taskkill.exe", ["/pid", String(rootPid), "/t", "/f"], { windowsHide: true, timeout: 5000 })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, "terminated"];
                    case 2:
                        cause_2 = _a.sent();
                        if (cause_2 instanceof Error &&
                            "code" in cause_2 &&
                            (cause_2.code === 128 || cause_2.code === "ESRCH"))
                            return [2 /*return*/, "missing"];
                        throw cause_2;
                    case 3: return [2 /*return*/];
                }
            });
        });
    },
};
/** Read the capture run token currently exposed by one live process. */
var readProcessRunId = function (pid_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([pid_1], args_1, true), void 0, function (pid, host, signal) {
        if (host === void 0) { host = ProcessOwnershipObservation_js_1.systemProcessOwnershipHost; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, host.environment(pid, signal)];
                case 1: return [2 /*return*/, (_a.sent()).REA_PROCESS_RUN_ID];
            }
        });
    });
};
exports.readProcessRunId = readProcessRunId;
/** Keep unrelated-process uncertainty attached to every outcome of this cleanup attempt. */
var withUnverifiedObservations = function (result, unverified) {
    var _a, _b;
    return unverified.length === 0 || ((_b = (_a = result.unverified) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) > 0
        ? result
        : __assign(__assign({}, result), { unverified: unverified });
};
/** Token-validate every rooted POSIX process group before signaling any. */
var cleanupOwnedProcessGroup = function (ownership_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([ownership_1], args_1, true), void 0, function (ownership, host) {
        var processTable, plan, signaled, _a, _b, processGroupId, revalidation, code;
        var _c;
        if (host === void 0) { host = ProcessOwnershipObservation_js_1.systemProcessOwnershipHost; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, readLiveProcessTable(host)];
                case 1:
                    processTable = _d.sent();
                    if (!processTable.available)
                        return [2 /*return*/, {
                                cleaned: false,
                                reason: "process table could not be inspected: ".concat(processTable.reason),
                            }];
                    return [4 /*yield*/, createOwnedCleanupPlan(ownership, processTable.processes, host)];
                case 2:
                    plan = _d.sent();
                    if ("cleaned" in plan)
                        return [2 /*return*/, plan];
                    signaled = false;
                    _a = 0, _b = plan.signalOrder;
                    _d.label = 3;
                case 3:
                    if (!(_a < _b.length)) return [3 /*break*/, 6];
                    processGroupId = _b[_a];
                    return [4 /*yield*/, revalidateOwnedProcessGroup(processGroupId, ownership, host, plan.tokenOwnedIdentities)];
                case 4:
                    revalidation = _d.sent();
                    if ("cleaned" in revalidation) {
                        if (!revalidation.cleaned)
                            return [2 /*return*/, withUnverifiedObservations(revalidation, plan.unverified)];
                        return [2 /*return*/, __assign(__assign({}, revalidation), (((_c = revalidation.unverified) === null || _c === void 0 ? void 0 : _c.length) || plan.unverified.length === 0
                                ? {}
                                : { unverified: plan.unverified }))];
                    }
                    if (revalidation.empty)
                        return [3 /*break*/, 5];
                    try {
                        host.signalGroup(processGroupId, "SIGKILL");
                        signaled = true;
                    }
                    catch (cause) {
                        code = cause instanceof Error && "code" in cause ? cause.code : undefined;
                        if (code !== "ESRCH")
                            return [2 /*return*/, withUnverifiedObservations({
                                    cleaned: false,
                                    reason: "owned process group signal failed: ".concat((0, ProcessOwnershipObservation_js_1.errorMessage)(cause)),
                                }, plan.unverified)];
                    }
                    _d.label = 5;
                case 5:
                    _a++;
                    return [3 /*break*/, 3];
                case 6:
                    if (plan.unresolved.length > 0)
                        return [2 /*return*/, cleanupValidationFailure(plan.unresolved, plan.unverified)];
                    return [2 /*return*/, __assign({ cleaned: true, signaled: signaled }, (plan.unverified.length === 0 ? {} : { unverified: plan.unverified }))];
            }
        });
    });
};
exports.cleanupOwnedProcessGroup = cleanupOwnedProcessGroup;
/** Verify that no live process still carries an owned capture run token. */
var verifyNoTokenOwnedProcesses = function (runId_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([runId_1], args_1, true), void 0, function (runId, host, captureBaseline, relation) {
        var processTable, scan;
        if (host === void 0) { host = ProcessOwnershipObservation_js_1.systemProcessOwnershipHost; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, readLiveProcessTable(host)];
                case 1:
                    processTable = _a.sent();
                    if (!processTable.available)
                        return [2 /*return*/, {
                                cleaned: false,
                                reason: "process table could not be inspected: ".concat(processTable.reason),
                            }];
                    return [4 /*yield*/, scanTokenOwnedProcesses(processTable.processes, runId, host, captureBaseline, relation)];
                case 2:
                    scan = _a.sent();
                    if (scan.failures.length > 0)
                        return [2 /*return*/, cleanupValidationFailure(scan.failures, scan.unverified)];
                    if (scan.owned.length > 0)
                        return [2 /*return*/, __assign({ cleaned: false, reason: "token-owned process remained after cleanup" }, (scan.unverified.length === 0 ? {} : { unverified: scan.unverified }))];
                    return [2 /*return*/, __assign({ cleaned: true, signaled: false }, (scan.unverified.length === 0 ? {} : { unverified: scan.unverified }))];
            }
        });
    });
};
exports.verifyNoTokenOwnedProcesses = verifyNoTokenOwnedProcesses;
var readLiveProcessTable = function (host) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, cause_3;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _c.trys.push([0, 2, , 3]);
                _b = {
                    available: true
                };
                _a = ProcessOwnershipProcessTree_js_1.liveProcesses;
                return [4 /*yield*/, host.listProcesses()];
            case 1: return [2 /*return*/, (_b.processes = _a.apply(void 0, [_c.sent()]),
                    _b)];
            case 2:
                cause_3 = _c.sent();
                return [2 /*return*/, { available: false, reason: (0, ProcessOwnershipObservation_js_1.errorMessage)(cause_3) }];
            case 3: return [2 /*return*/];
        }
    });
}); };
// A process-table read can race exit and retain the old state with an altered
// command. Only a fresh table proving that PID is no longer live can settle
// that mismatch; surviving group members still require normal token checks.
var settleLauncherExit = function (ownership, processes, host) { return __awaiter(void 0, void 0, void 0, function () {
    var launcher, reason, refreshed, descendants, descendantPids_1, descendantGroupIds_1, refreshedDescendantPids_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                launcher = processes.find(function (_a) {
                    var pid = _a.pid;
                    return pid === ownership.leaderPid;
                });
                if (launcher === undefined)
                    return [2 /*return*/, processes];
                reason = (0, ProcessOwnershipIdentity_js_1.launcherIdentityFailure)(launcher, ownership);
                if (reason === null)
                    return [2 /*return*/, processes];
                return [4 /*yield*/, readLiveProcessTable(host)];
            case 1:
                refreshed = _a.sent();
                if (refreshed.available &&
                    !refreshed.processes.some(function (_a) {
                        var pid = _a.pid;
                        return pid === launcher.pid;
                    })) {
                    descendants = (0, ProcessOwnershipProcessTree_js_1.descendantsOf)([launcher.pid], processes);
                    descendantPids_1 = new Set(descendants.map(function (_a) {
                        var pid = _a.pid;
                        return pid;
                    }));
                    descendantGroupIds_1 = new Set(descendants.map(function (_a) {
                        var processGroupId = _a.processGroupId;
                        return processGroupId;
                    }));
                    refreshedDescendantPids_1 = new Set((0, ProcessOwnershipProcessTree_js_1.descendantsOf)(descendants.map(function (_a) {
                        var pid = _a.pid;
                        return pid;
                    }), refreshed.processes).map(function (_a) {
                        var pid = _a.pid;
                        return pid;
                    }));
                    if (refreshed.processes.some(function (process) {
                        return process.processGroupId !== ownership.processGroupId &&
                            (refreshedDescendantPids_1.has(process.pid) ||
                                descendantPids_1.has(process.pid) ||
                                descendantGroupIds_1.has(process.processGroupId));
                    }))
                        return [2 /*return*/, { cleaned: false, reason: reason }];
                    return [2 /*return*/, refreshed.processes];
                }
                return [2 /*return*/, { cleaned: false, reason: reason }];
        }
    });
}); };
var createOwnedCleanupPlan = function (ownership, initialProcesses, host) { return __awaiter(void 0, void 0, void 0, function () {
    var processes, sampledProcessGroupIds, tokenOwned, _a, tokenOwnedGroupIds, launcher, rootMembers, descendants, descendantPids, processGroupIds, _i, descendants_1, descendant, _b, _c, process_1, _d, sampledProcessGroupIds_1, processGroupId, signalableGroups, unresolved, unverifiableSampledGroups, _loop_1, _e, processGroupIds_1, processGroupId, state_1, liveMembers, _loop_2, _f, processGroupIds_2, processGroupId;
    var _g;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0: return [4 /*yield*/, settleLauncherExit(ownership, initialProcesses, host)];
            case 1:
                processes = _h.sent();
                if ("cleaned" in processes)
                    return [2 /*return*/, processes];
                sampledProcessGroupIds = new Set(((_g = ownership.sampledProcessGroupIds) !== null && _g !== void 0 ? _g : []).filter(function (processGroupId) {
                    return Number.isSafeInteger(processGroupId) && processGroupId > 0;
                }));
                if (!(ownership.sweepTokenOwnedProcesses === true)) return [3 /*break*/, 3];
                return [4 /*yield*/, scanTokenOwnedProcesses(processes, ownership.runId, host, ownership.captureBaseline, __assign({ leaderPid: ownership.leaderPid, processGroupId: ownership.processGroupId }, (sampledProcessGroupIds.size === 0
                        ? {}
                        : { sampledProcessGroupIds: __spreadArray([], sampledProcessGroupIds, true) })))];
            case 2:
                _a = _h.sent();
                return [3 /*break*/, 4];
            case 3:
                _a = { owned: [], failures: [], unverified: [], identities: new Map() };
                _h.label = 4;
            case 4:
                tokenOwned = _a;
                tokenOwnedGroupIds = new Set(tokenOwned.owned.map(function (_a) {
                    var processGroupId = _a.processGroupId;
                    return processGroupId;
                }));
                launcher = processes.find(function (_a) {
                    var pid = _a.pid;
                    return pid === ownership.leaderPid;
                });
                rootMembers = processes.filter(function (_a) {
                    var processGroupId = _a.processGroupId;
                    return processGroupId === ownership.processGroupId;
                });
                if (launcher === undefined &&
                    rootMembers.length === 0 &&
                    tokenOwned.owned.length === 0 &&
                    !processes.some(function (_a) {
                        var processGroupId = _a.processGroupId;
                        return sampledProcessGroupIds.has(processGroupId);
                    }))
                    return [2 /*return*/, tokenOwned.failures.length > 0
                            ? {
                                signalOrder: [],
                                tokenOwnedIdentities: tokenOwned.identities,
                                unresolved: tokenOwned.failures,
                                unverified: tokenOwned.unverified,
                            }
                            : __assign({ cleaned: true, signaled: false }, (tokenOwned.unverified.length === 0
                                ? {}
                                : { unverified: tokenOwned.unverified }))];
                descendants = [];
                if (launcher !== undefined) {
                    descendants = (0, ProcessOwnershipProcessTree_js_1.descendantsOf)([launcher.pid], processes);
                }
                descendantPids = new Set(descendants.map(function (_a) {
                    var pid = _a.pid;
                    return pid;
                }));
                processGroupIds = new Set([ownership.processGroupId]);
                for (_i = 0, descendants_1 = descendants; _i < descendants_1.length; _i++) {
                    descendant = descendants_1[_i];
                    processGroupIds.add(descendant.processGroupId);
                }
                for (_b = 0, _c = tokenOwned.owned; _b < _c.length; _b++) {
                    process_1 = _c[_b];
                    processGroupIds.add(process_1.processGroupId);
                }
                for (_d = 0, sampledProcessGroupIds_1 = sampledProcessGroupIds; _d < sampledProcessGroupIds_1.length; _d++) {
                    processGroupId = sampledProcessGroupIds_1[_d];
                    processGroupIds.add(processGroupId);
                }
                signalableGroups = new Set();
                unresolved = __spreadArray([], tokenOwned.failures, true);
                unverifiableSampledGroups = new Set();
                _loop_1 = function (processGroupId) {
                    if (processGroupId === ownership.processGroupId)
                        return "continue";
                    var groupLeader = processes.find(function (_a) {
                        var pid = _a.pid, observedGroupId = _a.processGroupId;
                        return pid === processGroupId && observedGroupId === processGroupId;
                    });
                    if ((groupLeader === undefined || !descendantPids.has(groupLeader.pid)) &&
                        !tokenOwnedGroupIds.has(processGroupId) &&
                        !sampledProcessGroupIds.has(processGroupId))
                        return { value: {
                                cleaned: false,
                                reason: "descendant process-group leader identity could not be verified",
                            } };
                    if ((groupLeader === undefined || !descendantPids.has(groupLeader.pid)) &&
                        !tokenOwnedGroupIds.has(processGroupId))
                        unverifiableSampledGroups.add(processGroupId);
                };
                for (_e = 0, processGroupIds_1 = processGroupIds; _e < processGroupIds_1.length; _e++) {
                    processGroupId = processGroupIds_1[_e];
                    state_1 = _loop_1(processGroupId);
                    if (typeof state_1 === "object")
                        return [2 /*return*/, state_1.value];
                }
                liveMembers = processes.filter(function (_a) {
                    var processGroupId = _a.processGroupId;
                    return processGroupIds.has(processGroupId);
                });
                _loop_2 = function (processGroupId) {
                    var members, failures, scanFailures, _j, failures_1, failure;
                    return __generator(this, function (_k) {
                        switch (_k.label) {
                            case 0:
                                members = liveMembers.filter(function (_a) {
                                    var observedGroupId = _a.processGroupId;
                                    return observedGroupId === processGroupId;
                                });
                                if (members.length === 0)
                                    return [2 /*return*/, "continue"];
                                return [4 /*yield*/, processOwnershipFailures(members, ownership.runId, host, tokenOwned.identities)];
                            case 1:
                                failures = _k.sent();
                                if (failures.length === 0 && unverifiableSampledGroups.has(processGroupId))
                                    unresolved.push.apply(unresolved, members.map(function (_a) {
                                        var pid = _a.pid;
                                        return ({
                                            pid: pid,
                                            reason: "process-identity-unavailable",
                                            diagnostic: "sampled process-group leader identity could not be verified",
                                        });
                                    }));
                                scanFailures = tokenOwned.failures.filter(function (_a) {
                                    var pid = _a.pid;
                                    return members.some(function (member) { return member.pid === pid; });
                                });
                                for (_j = 0, failures_1 = failures; _j < failures_1.length; _j++) {
                                    failure = failures_1[_j];
                                    mergeProcessOwnershipFailure(unresolved, failure);
                                }
                                if (failures.length === 0 &&
                                    scanFailures.length === 0 &&
                                    !unverifiableSampledGroups.has(processGroupId))
                                    signalableGroups.add(processGroupId);
                                return [2 /*return*/];
                        }
                    });
                };
                _f = 0, processGroupIds_2 = processGroupIds;
                _h.label = 5;
            case 5:
                if (!(_f < processGroupIds_2.length)) return [3 /*break*/, 8];
                processGroupId = processGroupIds_2[_f];
                return [5 /*yield**/, _loop_2(processGroupId)];
            case 6:
                _h.sent();
                _h.label = 7;
            case 7:
                _f++;
                return [3 /*break*/, 5];
            case 8:
                if (ownership.sweepTokenOwnedProcesses !== true && unresolved.length > 0)
                    return [2 /*return*/, cleanupValidationFailure(unresolved, tokenOwned.unverified)];
                return [2 /*return*/, {
                        signalOrder: __spreadArray([], signalableGroups, true).filter(function (groupId) { return processGroupIds.has(groupId); })
                            .sort(function (left, right) {
                            return left === ownership.processGroupId
                                ? -1
                                : right === ownership.processGroupId
                                    ? 1
                                    : left - right;
                        }),
                        tokenOwnedIdentities: tokenOwned.identities,
                        unresolved: unresolved,
                        unverified: tokenOwned.unverified,
                    }];
        }
    });
}); };
/** Keep one current, most useful ownership diagnosis for each live PID. */
var mergeProcessOwnershipFailure = function (failures, next) {
    var index = failures.findIndex(function (_a) {
        var pid = _a.pid;
        return pid === next.pid;
    });
    if (index < 0) {
        failures.push(next);
        return;
    }
    var previous = failures[index];
    if (previous !== undefined &&
        ownershipFailurePriority(next.reason) >=
            ownershipFailurePriority(previous.reason))
        failures[index] = next;
};
var ownershipFailurePriority = function (reason) {
    return reason === "run-token-mismatch"
        ? 3
        : reason === "process-identity-unavailable"
            ? 2
            : reason === "environment-unreadable"
                ? 1
                : 0;
};
var revalidateOwnedProcessGroup = function (processGroupId, ownership, host, expectedIdentities) { return __awaiter(void 0, void 0, void 0, function () {
    var members, processes, _a, _b, _c, cause_4, failures;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _d.trys.push([0, 3, , 4]);
                _a = settleLauncherExit;
                _b = [ownership];
                _c = ProcessOwnershipProcessTree_js_1.liveProcesses;
                return [4 /*yield*/, host.listProcesses()];
            case 1: return [4 /*yield*/, _a.apply(void 0, _b.concat([_c.apply(void 0, [_d.sent()]),
                    host]))];
            case 2:
                processes = _d.sent();
                if ("cleaned" in processes)
                    return [2 /*return*/, processes];
                members = processes.filter(function (_a) {
                    var observedGroupId = _a.processGroupId;
                    return observedGroupId === processGroupId;
                });
                return [3 /*break*/, 4];
            case 3:
                cause_4 = _d.sent();
                return [2 /*return*/, {
                        cleaned: false,
                        reason: "process ownership could not be revalidated: ".concat((0, ProcessOwnershipObservation_js_1.errorMessage)(cause_4)),
                    }];
            case 4: return [4 /*yield*/, processOwnershipFailures(members, ownership.runId, host, expectedIdentities)];
            case 5:
                failures = _d.sent();
                if (failures.length > 0)
                    return [2 /*return*/, cleanupValidationFailure(failures)];
                if (processGroupId !== ownership.processGroupId &&
                    members.length > 0 &&
                    !members.some(function (_a) {
                        var pid = _a.pid;
                        return pid === processGroupId;
                    }) &&
                    ownership.sweepTokenOwnedProcesses !== true)
                    return [2 /*return*/, {
                            cleaned: false,
                            reason: "descendant process-group leader identity could not be revalidated",
                        }];
                return [2 /*return*/, { empty: members.length === 0 }];
        }
    });
}); };
var cleanupValidationFailure = function (failures, unverified) {
    var _a;
    if (unverified === void 0) { unverified = []; }
    var unverifiedEntry = unverified.length === 0 ? {} : { unverified: unverified };
    var unreadable = failures.filter(function (_a) {
        var reason = _a.reason;
        return reason === "environment-unreadable";
    });
    if (failures.some(function (_a) {
        var reason = _a.reason;
        return reason === "run-token-mismatch";
    }))
        return __assign({ cleaned: false, reason: "process ownership token mismatch for PID(s): ".concat(__spreadArray([], new Set(failures
                .filter(function (_a) {
                var reason = _a.reason;
                return reason === "run-token-mismatch";
            })
                .map(function (_a) {
                var pid = _a.pid;
                return pid;
            })), true).sort(function (left, right) { return left - right; })
                .join(", ")), failures: failures }, unverifiedEntry);
    if (failures.some(function (_a) {
        var reason = _a.reason;
        return reason === "process-identity-unavailable";
    }))
        return __assign({ cleaned: false, reason: "process identity could not be revalidated", failures: failures }, unverifiedEntry);
    if (unreadable.length > 0) {
        var counts = new Map();
        for (var _i = 0, unreadable_1 = unreadable; _i < unreadable_1.length; _i++) {
            var diagnostic = unreadable_1[_i].diagnostic;
            var category = sanitizedTokenReadFailure(diagnostic);
            counts.set(category, ((_a = counts.get(category)) !== null && _a !== void 0 ? _a : 0) + 1);
        }
        var breakdown = __spreadArray([], counts, true).sort(function (_a, _b) {
            var left = _a[0];
            var right = _b[0];
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
        })
            .map(function (_a) {
            var category = _a[0], count = _a[1];
            return "".concat(category, "=").concat(String(count));
        })
            .join(", ");
        var candidates = unreadable
            .map(function (_a) {
            var pid = _a.pid, diagnostic = _a.diagnostic;
            return "".concat(String(pid), "=").concat(sanitizedTokenReadFailure(diagnostic));
        })
            .sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right); });
        return __assign({ cleaned: false, reason: "process ownership token could not be read for ".concat(String(unreadable.length), " live process(es): ").concat(breakdown, "; live candidates ").concat(candidates.join(", ")), failures: failures }, unverifiedEntry);
    }
    return __assign({ cleaned: false, reason: "process ownership could not be revalidated", failures: failures }, unverifiedEntry);
};
var sanitizedTokenReadFailure = function (diagnostic) {
    if (diagnostic === "environment_unavailable")
        return diagnostic;
    if (diagnostic === "platform_binary_environment_withheld")
        return diagnostic;
    if (diagnostic === "restricted_process_environment_withheld")
        return diagnostic;
    var environmentErrno = /^(EACCES|EPERM|ENOENT|ESRCH):/u.exec(diagnostic !== null && diagnostic !== void 0 ? diagnostic : "");
    if ((environmentErrno === null || environmentErrno === void 0 ? void 0 : environmentErrno[1]) !== undefined)
        return "environment_errno_".concat(environmentErrno[1]);
    if (diagnostic === "apple_vector_unavailable")
        return diagnostic;
    if (diagnostic === "ambiguous_environment_boundary")
        return diagnostic;
    if (diagnostic === "malformed_procargs")
        return diagnostic;
    if (diagnostic === "process_identity_changed_during_token_read")
        return diagnostic;
    if (diagnostic === "process_not_in_snapshot")
        return diagnostic;
    var processTableFailure = /^process_table_failed_(\d+)$/u.exec(diagnostic !== null && diagnostic !== void 0 ? diagnostic : "");
    if ((processTableFailure === null || processTableFailure === void 0 ? void 0 : processTableFailure[1]) !== undefined)
        return "process_table_errno_".concat(processTableFailure[1]);
    var sysctlFailure = /^sysctl_failed_(\d+)$/u.exec(diagnostic !== null && diagnostic !== void 0 ? diagnostic : "");
    if ((sysctlFailure === null || sysctlFailure === void 0 ? void 0 : sysctlFailure[1]) !== undefined)
        return "sysctl_errno_".concat(sysctlFailure[1]);
    if (diagnostic === "reader_failure")
        return diagnostic;
    if (diagnostic === "duplicate_run_token")
        return diagnostic;
    if (diagnostic === "invalid_run_token_encoding")
        return diagnostic;
    return "other_unavailable";
};
var processOwnershipFailures = function (members_1, runId_1, host_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([members_1, runId_1, host_1], args_1, true), void 0, function (members, runId, host, expectedIdentities) {
        var failures, expectedMembers, observed, identityFailures, _a, expectedMembers_1, member, expected, current, _b, _c, _d, _e, _f, _g, expectedMembers, observed, identityFailures, _h, expectedMembers_2, member, expected, current, _j, _k, _l;
        if (expectedIdentities === void 0) { expectedIdentities = new Map(); }
        return __generator(this, function (_m) {
            switch (_m.label) {
                case 0:
                    failures = [];
                    if (!(expectedIdentities.size > 0 && host.processIdentities !== undefined)) return [3 /*break*/, 3];
                    expectedMembers = members.filter(function (_a) {
                        var pid = _a.pid;
                        return expectedIdentities.has(pid);
                    });
                    return [4 /*yield*/, host.processIdentities(expectedMembers)];
                case 1:
                    observed = _m.sent();
                    identityFailures = [];
                    for (_a = 0, expectedMembers_1 = expectedMembers; _a < expectedMembers_1.length; _a++) {
                        member = expectedMembers_1[_a];
                        expected = expectedIdentities.get(member.pid);
                        current = observed.get(member.pid);
                        if (expected === null ||
                            (current === null || current === void 0 ? void 0 : current.state) !== "readable" ||
                            current.identity !== expected) {
                            identityFailures.push({
                                pid: member.pid,
                                reason: "process-identity-unavailable",
                                diagnostic: "process identity changed or became unavailable before signal",
                            });
                        }
                    }
                    _c = (_b = failures.push).apply;
                    _d = [failures];
                    return [4 /*yield*/, recheckOwnershipFailures(identityFailures, host)];
                case 2:
                    _c.apply(_b, _d.concat([(_m.sent())]));
                    _m.label = 3;
                case 3:
                    _f = (_e = failures.push).apply;
                    _g = [failures];
                    return [4 /*yield*/, processRunTokenFailures(members, runId, host)];
                case 4:
                    _f.apply(_e, _g.concat([(_m.sent())]));
                    if (!(failures.length === 0 &&
                        expectedIdentities.size > 0 &&
                        host.processIdentities !== undefined)) return [3 /*break*/, 7];
                    expectedMembers = members.filter(function (_a) {
                        var pid = _a.pid;
                        return expectedIdentities.has(pid);
                    });
                    return [4 /*yield*/, host.processIdentities(expectedMembers)];
                case 5:
                    observed = _m.sent();
                    identityFailures = [];
                    for (_h = 0, expectedMembers_2 = expectedMembers; _h < expectedMembers_2.length; _h++) {
                        member = expectedMembers_2[_h];
                        expected = expectedIdentities.get(member.pid);
                        current = observed.get(member.pid);
                        if (expected !== null &&
                            (current === null || current === void 0 ? void 0 : current.state) === "readable" &&
                            current.identity === expected)
                            continue;
                        identityFailures.push({
                            pid: member.pid,
                            reason: "process-identity-unavailable",
                            diagnostic: "process identity changed or became unavailable during token validation",
                        });
                    }
                    _k = (_j = failures.push).apply;
                    _l = [failures];
                    return [4 /*yield*/, recheckOwnershipFailures(identityFailures, host)];
                case 6:
                    _k.apply(_j, _l.concat([(_m.sent())]));
                    _m.label = 7;
                case 7: return [2 /*return*/, failures];
            }
        });
    });
};
var processRunTokenFailures = function (members, runId, host) { return __awaiter(void 0, void 0, void 0, function () {
    var failures, _a, _b, _c, member, observation, e_1_1;
    var _d, e_1, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                failures = [];
                _g.label = 1;
            case 1:
                _g.trys.push([1, 6, 7, 12]);
                _a = true, _b = __asyncValues((0, ProcessRunTokenObservations_js_1.readProcessRunTokens)(host, members));
                _g.label = 2;
            case 2: return [4 /*yield*/, _b.next()];
            case 3:
                if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 5];
                _f = _c.value;
                _a = false;
                member = _f.process, observation = _f.observation;
                if (observation.state === "readable") {
                    if (observation.runId !== runId)
                        failures.push({ pid: member.pid, reason: "run-token-mismatch" });
                    return [3 /*break*/, 4];
                }
                failures.push({
                    pid: member.pid,
                    reason: "environment-unreadable",
                    diagnostic: observation.reason,
                });
                _g.label = 4;
            case 4:
                _a = true;
                return [3 /*break*/, 2];
            case 5: return [3 /*break*/, 12];
            case 6:
                e_1_1 = _g.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 12];
            case 7:
                _g.trys.push([7, , 10, 11]);
                if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 9];
                return [4 /*yield*/, _e.call(_b)];
            case 8:
                _g.sent();
                _g.label = 9;
            case 9: return [3 /*break*/, 11];
            case 10:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 11: return [7 /*endfinally*/];
            case 12: return [2 /*return*/, recheckOwnershipFailures(failures, host)];
        }
    });
}); };
/**
 * Take a fresh liveness snapshot after each ownership-read phase. Only an
 * absent PID resolves an unreadable observation; a readable token mismatch
 * remains a failure. Never reuse this snapshot across identity/token reads.
 */
var recheckOwnershipFailures = function (failures, host) { return __awaiter(void 0, void 0, void 0, function () {
    var processes, isDarwin, attempt, live_1, cause_5;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!failures.some(function (_a) {
                    var reason = _a.reason;
                    return reason !== "run-token-mismatch";
                }))
                    return [2 /*return*/, failures];
                _b.label = 1;
            case 1:
                _b.trys.push([1, 8, , 9]);
                return [4 /*yield*/, host.listProcesses()];
            case 2:
                processes = _b.sent();
                isDarwin = ((_a = host.platform) !== null && _a !== void 0 ? _a : process.platform) === "darwin";
                attempt = 0;
                _b.label = 3;
            case 3:
                if (!(isDarwin &&
                    attempt < TOKEN_READ_RETRY_ATTEMPTS &&
                    processes.some(function (_a) {
                        var pid = _a.pid, state = _a.state;
                        return failures.some(function (failure) {
                            return failure.pid === pid && failure.reason !== "run-token-mismatch";
                        }) && state.slice(1).includes("E");
                    }))) return [3 /*break*/, 7];
                return [4 /*yield*/, new Promise(function (resolve) {
                        return setTimeout(resolve, TOKEN_READ_RETRY_DELAY_MS);
                    })];
            case 4:
                _b.sent();
                return [4 /*yield*/, host.listProcesses()];
            case 5:
                processes = _b.sent();
                _b.label = 6;
            case 6:
                attempt += 1;
                return [3 /*break*/, 3];
            case 7:
                live_1 = new Set((0, ProcessOwnershipProcessTree_js_1.liveProcesses)(processes).map(function (_a) {
                    var pid = _a.pid;
                    return pid;
                }));
                return [2 /*return*/, failures.filter(function (_a) {
                        var pid = _a.pid, reason = _a.reason;
                        return reason === "run-token-mismatch" || live_1.has(pid);
                    })];
            case 8:
                cause_5 = _b.sent();
                return [2 /*return*/, failures.map(function (failure) {
                        return failure.reason === "run-token-mismatch"
                            ? failure
                            : __assign(__assign({}, failure), { diagnostic: "".concat(failure.diagnostic, "; process liveness recheck failed: ").concat((0, ProcessOwnershipObservation_js_1.errorMessage)(cause_5)) });
                    })];
            case 9: return [2 /*return*/];
        }
    });
}); };
var TOKEN_READ_RETRY_ATTEMPTS = 3;
var TOKEN_READ_RETRY_DELAY_MS = 40;
/** Darwin reports this when the kernel withholds a platform binary's environment. */
var PLATFORM_BINARY_ENVIRONMENT_WITHHELD = "platform_binary_environment_withheld";
/** Darwin reports this when the kernel withholds a restricted process environment. */
var RESTRICTED_PROCESS_ENVIRONMENT_WITHHELD = "restricted_process_environment_withheld";
var currentProcessUid = function () {
    return typeof process.getuid === "function" ? process.getuid() : undefined;
};
/**
 * Whether the operating system provably withheld this candidate's run token:
 * current macOS omits the environment of Apple platform binaries and
 * CS_RESTRICT processes from KERN_PROCARGS2, and fails with EINVAL for
 * processes owned by another account. These classes cannot be token-verified
 * by this caller. An unrelated candidate is recorded as unverified instead
 * of failing an otherwise clean capture; every related or otherwise
 * unreadable candidate stays fail-closed.
 */
var environmentWithheldFromInspection = function (entry, diagnostic) {
    var uid = currentProcessUid();
    if (uid !== undefined && entry.uid !== undefined && entry.uid !== uid)
        return true;
    return (diagnostic === PLATFORM_BINARY_ENVIRONMENT_WITHHELD ||
        diagnostic === RESTRICTED_PROCESS_ENVIRONMENT_WITHHELD);
};
var scanTokenOwnedProcesses = function (processes, runId, host, captureBaseline, relation) { return __awaiter(void 0, void 0, void 0, function () {
    var candidates, candidateIdentities, current_1, baseline_1, failures, stableCandidates, identityFailures, _i, candidates_1, process_2, _a, _b, _c, owned, ownedIdentities, recordOwned, unreadable, _d, _e, _f, process_3, observation, e_2_1, remaining, relatedPids, relatedGroupIds, _g, _h, descendant, _j, _k, processGroupId, _l, owned_1, process_4, unverified, strict, withheld, _m, remaining_1, candidate, isRelated, finalLive, _o, _p, cause_6, _q, strict_1, candidate, _r, withheld_1, candidate, afterRead, stillOwned, identityFailures, ownedPids, _s, candidates_2, process_5, before, current, _t, _u, _v;
    var _w, e_2, _x, _y;
    var _z, _0;
    return __generator(this, function (_1) {
        switch (_1.label) {
            case 0:
                candidates = processes;
                candidateIdentities = new Map();
                if (!(host.processIdentities !== undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, host.processIdentities(processes)];
            case 1:
                current_1 = _1.sent();
                candidateIdentities = current_1;
                if (captureBaseline !== undefined) {
                    baseline_1 = new Map(captureBaseline.map(function (_a) {
                        var pid = _a.pid, identity = _a.identity;
                        return [pid, identity];
                    }));
                    candidates = processes.filter(function (process) {
                        var before = baseline_1.get(process.pid);
                        var now = current_1.get(process.pid);
                        return !(before !== undefined &&
                            before !== null &&
                            (now === null || now === void 0 ? void 0 : now.state) === "readable" &&
                            now.identity === before);
                    });
                }
                _1.label = 2;
            case 2:
                failures = [];
                if (!(captureBaseline !== undefined && host.processIdentities !== undefined)) return [3 /*break*/, 4];
                stableCandidates = [];
                identityFailures = [];
                for (_i = 0, candidates_1 = candidates; _i < candidates_1.length; _i++) {
                    process_2 = candidates_1[_i];
                    if (((_z = candidateIdentities.get(process_2.pid)) === null || _z === void 0 ? void 0 : _z.state) === "readable") {
                        stableCandidates.push(process_2);
                        continue;
                    }
                    identityFailures.push({
                        pid: process_2.pid,
                        reason: "process-identity-unavailable",
                        diagnostic: "process identity was unavailable during token scan",
                    });
                }
                _b = (_a = failures.push).apply;
                _c = [failures];
                return [4 /*yield*/, recheckOwnershipFailures(identityFailures, host)];
            case 3:
                _b.apply(_a, _c.concat([(_1.sent())]));
                candidates = stableCandidates;
                _1.label = 4;
            case 4:
                owned = [];
                ownedIdentities = new Map();
                recordOwned = function (process) {
                    owned.push(process);
                    var identity = candidateIdentities.get(process.pid);
                    ownedIdentities.set(process.pid, (identity === null || identity === void 0 ? void 0 : identity.state) === "readable" ? identity.identity : null);
                };
                unreadable = [];
                _1.label = 5;
            case 5:
                _1.trys.push([5, 10, 11, 16]);
                _d = true, _e = __asyncValues((0, ProcessRunTokenObservations_js_1.readProcessRunTokens)(host, candidates));
                _1.label = 6;
            case 6: return [4 /*yield*/, _e.next()];
            case 7:
                if (!(_f = _1.sent(), _w = _f.done, !_w)) return [3 /*break*/, 9];
                _y = _f.value;
                _d = false;
                process_3 = _y.process, observation = _y.observation;
                if (observation.state === "readable") {
                    if (observation.runId === runId)
                        recordOwned(process_3);
                }
                else
                    unreadable.push({ process: process_3, diagnostic: observation.reason });
                _1.label = 8;
            case 8:
                _d = true;
                return [3 /*break*/, 6];
            case 9: return [3 /*break*/, 16];
            case 10:
                e_2_1 = _1.sent();
                e_2 = { error: e_2_1 };
                return [3 /*break*/, 16];
            case 11:
                _1.trys.push([11, , 14, 15]);
                if (!(!_d && !_w && (_x = _e.return))) return [3 /*break*/, 13];
                return [4 /*yield*/, _x.call(_e)];
            case 12:
                _1.sent();
                _1.label = 13;
            case 13: return [3 /*break*/, 15];
            case 14:
                if (e_2) throw e_2.error;
                return [7 /*endfinally*/];
            case 15: return [7 /*endfinally*/];
            case 16: return [4 /*yield*/, settleUnreadableTokenCandidates(unreadable, runId, host, recordOwned)];
            case 17:
                remaining = _1.sent();
                relatedPids = new Set();
                relatedGroupIds = new Set();
                if (relation !== undefined) {
                    relatedPids.add(relation.leaderPid);
                    for (_g = 0, _h = (0, ProcessOwnershipProcessTree_js_1.descendantsOf)([relation.leaderPid], processes); _g < _h.length; _g++) {
                        descendant = _h[_g];
                        relatedPids.add(descendant.pid);
                    }
                    relatedGroupIds.add(relation.processGroupId);
                    for (_j = 0, _k = (_0 = relation.sampledProcessGroupIds) !== null && _0 !== void 0 ? _0 : []; _j < _k.length; _j++) {
                        processGroupId = _k[_j];
                        if (Number.isSafeInteger(processGroupId) && processGroupId > 0)
                            relatedGroupIds.add(processGroupId);
                    }
                    for (_l = 0, owned_1 = owned; _l < owned_1.length; _l++) {
                        process_4 = owned_1[_l];
                        relatedGroupIds.add(process_4.processGroupId);
                    }
                }
                unverified = [];
                strict = [];
                withheld = [];
                for (_m = 0, remaining_1 = remaining; _m < remaining_1.length; _m++) {
                    candidate = remaining_1[_m];
                    isRelated = relation === undefined ||
                        relatedPids.has(candidate.process.pid) ||
                        relatedGroupIds.has(candidate.process.processGroupId);
                    if (!isRelated &&
                        environmentWithheldFromInspection(candidate.process, candidate.diagnostic)) {
                        withheld.push(candidate);
                        continue;
                    }
                    strict.push(candidate);
                }
                _1.label = 18;
            case 18:
                _1.trys.push([18, 20, , 21]);
                _o = Set.bind;
                _p = ProcessOwnershipProcessTree_js_1.liveProcesses;
                return [4 /*yield*/, host.listProcesses()];
            case 19:
                finalLive = new (_o.apply(Set, [void 0, _p.apply(void 0, [_1.sent()]).map(function (_a) {
                        var pid = _a.pid;
                        return pid;
                    })]))();
                return [3 /*break*/, 21];
            case 20:
                cause_6 = _1.sent();
                void cause_6;
                finalLive = undefined;
                return [3 /*break*/, 21];
            case 21:
                for (_q = 0, strict_1 = strict; _q < strict_1.length; _q++) {
                    candidate = strict_1[_q];
                    if (finalLive !== undefined && !finalLive.has(candidate.process.pid))
                        continue;
                    failures.push({
                        pid: candidate.process.pid,
                        reason: "environment-unreadable",
                        diagnostic: candidate.diagnostic,
                    });
                }
                for (_r = 0, withheld_1 = withheld; _r < withheld_1.length; _r++) {
                    candidate = withheld_1[_r];
                    if (finalLive !== undefined && !finalLive.has(candidate.process.pid))
                        continue;
                    unverified.push({
                        pid: candidate.process.pid,
                        diagnostic: candidate.diagnostic,
                    });
                }
                if (!(candidates.length > 0 && host.processIdentities !== undefined)) return [3 /*break*/, 24];
                return [4 /*yield*/, host.processIdentities(candidates)];
            case 22:
                afterRead = _1.sent();
                stillOwned = [];
                identityFailures = [];
                ownedPids = new Set(owned.map(function (_a) {
                    var pid = _a.pid;
                    return pid;
                }));
                for (_s = 0, candidates_2 = candidates; _s < candidates_2.length; _s++) {
                    process_5 = candidates_2[_s];
                    before = candidateIdentities.get(process_5.pid);
                    current = afterRead.get(process_5.pid);
                    if ((before === null || before === void 0 ? void 0 : before.state) === "readable" &&
                        (current === null || current === void 0 ? void 0 : current.state) === "readable" &&
                        current.identity === before.identity) {
                        if (ownedPids.has(process_5.pid))
                            stillOwned.push(process_5);
                        continue;
                    }
                    identityFailures.push({
                        pid: process_5.pid,
                        reason: "process-identity-unavailable",
                        diagnostic: "process identity changed or became unavailable during token validation",
                    });
                }
                _u = (_t = failures.push).apply;
                _v = [failures];
                return [4 /*yield*/, recheckOwnershipFailures(identityFailures, host)];
            case 23:
                _u.apply(_t, _v.concat([(_1.sent())]));
                return [2 /*return*/, {
                        owned: stillOwned,
                        failures: failures,
                        unverified: unverified,
                        identities: ownedIdentities,
                    }];
            case 24: return [2 /*return*/, { owned: owned, failures: failures, unverified: unverified, identities: ownedIdentities }];
        }
    });
}); };
/**
 * Re-read run tokens for unresolved sweep candidates so transient exec and
 * exit states settle before classification. Each attempt revalidates
 * liveness, refreshes the diagnostic, and is bounded by a fixed attempt
 * budget; a still-unreadable candidate keeps its latest diagnostic.
 */
var settleUnreadableTokenCandidates = function (pending, runId, host, recordOwned) { return __awaiter(void 0, void 0, void 0, function () {
    var remaining, _loop_3, attempt;
    var _a, e_3, _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                remaining = pending;
                _loop_3 = function (attempt) {
                    var live, _e, _f, cause_7, stillUnreadable, candidates, _g, _h, _j, process_6, observation, e_3_1;
                    return __generator(this, function (_k) {
                        switch (_k.label) {
                            case 0: return [4 /*yield*/, new Promise(function (resolve) {
                                    return setTimeout(resolve, TOKEN_READ_RETRY_DELAY_MS);
                                })];
                            case 1:
                                _k.sent();
                                _k.label = 2;
                            case 2:
                                _k.trys.push([2, 4, , 5]);
                                _e = Set.bind;
                                _f = ProcessOwnershipProcessTree_js_1.liveProcesses;
                                return [4 /*yield*/, host.listProcesses()];
                            case 3:
                                live = new (_e.apply(Set, [void 0, _f.apply(void 0, [_k.sent()]).map(function (_a) {
                                        var pid = _a.pid;
                                        return pid;
                                    })]))();
                                return [3 /*break*/, 5];
                            case 4:
                                cause_7 = _k.sent();
                                void cause_7;
                                live = undefined;
                                return [3 /*break*/, 5];
                            case 5:
                                stillUnreadable = [];
                                candidates = remaining
                                    .map(function (_a) {
                                    var process = _a.process;
                                    return process;
                                })
                                    .filter(function (_a) {
                                    var pid = _a.pid;
                                    return live === undefined || live.has(pid);
                                });
                                _k.label = 6;
                            case 6:
                                _k.trys.push([6, 11, 12, 17]);
                                _g = true, _h = (e_3 = void 0, __asyncValues((0, ProcessRunTokenObservations_js_1.readProcessRunTokens)(host, candidates)));
                                _k.label = 7;
                            case 7: return [4 /*yield*/, _h.next()];
                            case 8:
                                if (!(_j = _k.sent(), _a = _j.done, !_a)) return [3 /*break*/, 10];
                                _c = _j.value;
                                _g = false;
                                process_6 = _c.process, observation = _c.observation;
                                if (observation.state === "readable") {
                                    if (observation.runId === runId)
                                        recordOwned(process_6);
                                    return [3 /*break*/, 9];
                                }
                                stillUnreadable.push({
                                    process: process_6,
                                    diagnostic: observation.reason,
                                });
                                _k.label = 9;
                            case 9:
                                _g = true;
                                return [3 /*break*/, 7];
                            case 10: return [3 /*break*/, 17];
                            case 11:
                                e_3_1 = _k.sent();
                                e_3 = { error: e_3_1 };
                                return [3 /*break*/, 17];
                            case 12:
                                _k.trys.push([12, , 15, 16]);
                                if (!(!_g && !_a && (_b = _h.return))) return [3 /*break*/, 14];
                                return [4 /*yield*/, _b.call(_h)];
                            case 13:
                                _k.sent();
                                _k.label = 14;
                            case 14: return [3 /*break*/, 16];
                            case 15:
                                if (e_3) throw e_3.error;
                                return [7 /*endfinally*/];
                            case 16: return [7 /*endfinally*/];
                            case 17:
                                remaining = stillUnreadable;
                                return [2 /*return*/];
                        }
                    });
                };
                attempt = 0;
                _d.label = 1;
            case 1:
                if (!(attempt < TOKEN_READ_RETRY_ATTEMPTS && remaining.length > 0)) return [3 /*break*/, 4];
                return [5 /*yield**/, _loop_3(attempt)];
            case 2:
                _d.sent();
                _d.label = 3;
            case 3:
                attempt += 1;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, remaining];
        }
    });
}); };
