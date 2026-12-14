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
exports.startProcessSampler = exports.readLinuxChildren = exports.isInitializedPtyRoot = void 0;
var promises_1 = require("node:fs/promises");
var ExecFileOutput_js_1 = require("../ExecFileOutput.js");
var ProcessOwnership_js_1 = require("../ProcessOwnership.js");
var ProcessCaptureClock_js_1 = require("./ProcessCaptureClock.js");
var PROC_READ_CONCURRENCY = 64;
/** Prove that forkpty completed session setup and installed the run token. */
var isInitializedPtyRoot = function (options) {
    var sessionIdentityMatches = (options.before.session_id === options.rootPid &&
        options.after.session_id === options.rootPid) ||
        (options.before.session_id === null && options.after.session_id === null);
    return (options.before.pid === options.rootPid &&
        options.before.process_group_id === options.rootPid &&
        sessionIdentityMatches &&
        options.after.pid === options.rootPid &&
        options.after.parent_pid === options.before.parent_pid &&
        options.after.process_group_id === options.rootPid &&
        options.after.startTime === options.before.startTime &&
        options.observedRunId === options.expectedRunId);
};
exports.isInitializedPtyRoot = isInitializedPtyRoot;
var isExpectedProcReadFailure = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        (cause.code === "ENOENT" ||
            cause.code === "ESRCH" ||
            cause.code === "EACCES" ||
            cause.code === "EPERM");
};
var handleProcReadFailure = function (cause) {
    if (isExpectedProcReadFailure(cause))
        return undefined;
    throw cause;
};
var parseProcStat = function (identifier, stat) {
    var commandEnd = stat.lastIndexOf(")");
    if (commandEnd < 0)
        return undefined;
    var fields = stat
        .slice(commandEnd + 2)
        .trim()
        .split(/\s+/);
    var pid = Number(identifier);
    var parentPid = Number(fields[1]);
    var processGroupId = Number(fields[2]);
    var sessionId = Number(fields[3]);
    var startTime = fields[19];
    if (!Number.isSafeInteger(pid) ||
        pid <= 0 ||
        !Number.isSafeInteger(parentPid) ||
        parentPid < 0 ||
        !Number.isSafeInteger(processGroupId) ||
        processGroupId <= 0 ||
        !Number.isSafeInteger(sessionId) ||
        sessionId <= 0 ||
        startTime === undefined ||
        !/^\d+$/.test(startTime))
        return undefined;
    return {
        pid: pid,
        parent_pid: parentPid,
        process_group_id: processGroupId,
        session_id: sessionId,
        command: "",
        startTime: startTime,
    };
};
var readProcessStat = function (pid, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var stat, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.readFile)("/proc/".concat(String(pid), "/stat"), {
                        encoding: "utf8",
                        signal: signal,
                    })];
            case 1:
                stat = _a.sent();
                return [2 /*return*/, parseProcStat(String(pid), stat)];
            case 2:
                cause_1 = _a.sent();
                return [2 /*return*/, handleProcReadFailure(cause_1)];
            case 3: return [2 /*return*/];
        }
    });
}); };
var readProcessCommand = function (pid, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.readFile)("/proc/".concat(String(pid), "/cmdline"), { signal: signal })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_2 = _a.sent();
                return [2 /*return*/, handleProcReadFailure(cause_2)];
            case 3: return [2 /*return*/];
        }
    });
}); };
var systemLinuxChildrenHost = {
    taskIds: function (pid, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var entries, cause_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        signal.throwIfAborted();
                        return [4 /*yield*/, (0, promises_1.readdir)("/proc/".concat(String(pid), "/task"))];
                    case 1:
                        entries = _a.sent();
                        signal.throwIfAborted();
                        return [2 /*return*/, entries
                                .filter(function (entry) { return /^\d+$/.test(entry); })
                                .map(Number)
                                .filter(function (taskId) { return Number.isSafeInteger(taskId) && taskId > 0; })
                                .sort(function (left, right) { return left - right; })];
                    case 2:
                        cause_3 = _a.sent();
                        return [2 /*return*/, handleProcReadFailure(cause_3)];
                    case 3: return [2 /*return*/];
                }
            });
        });
    },
    children: function (pid, taskId, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_4;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, (0, promises_1.readFile)("/proc/".concat(String(pid), "/task/").concat(String(taskId), "/children"), { encoding: "utf8", signal: signal })];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2:
                        cause_4 = _a.sent();
                        return [2 /*return*/, handleProcReadFailure(cause_4)];
                    case 3: return [2 /*return*/];
                }
            });
        });
    },
};
/** Read the deduplicated children created by every thread in a Linux process. */
var readLinuxChildren = function (pid_1, signal_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([pid_1, signal_1], args_1, true), void 0, function (pid, signal, host) {
        var taskIds, children, successfulReads, offset, texts, _a, texts_1, text, _b, _c, value, child;
        if (host === void 0) { host = systemLinuxChildrenHost; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, host.taskIds(pid, signal)];
                case 1:
                    taskIds = _d.sent();
                    if (taskIds === undefined)
                        return [2 /*return*/, undefined];
                    children = new Set();
                    successfulReads = 0;
                    offset = 0;
                    _d.label = 2;
                case 2:
                    if (!(offset < taskIds.length)) return [3 /*break*/, 5];
                    return [4 /*yield*/, Promise.all(taskIds
                            .slice(offset, offset + PROC_READ_CONCURRENCY)
                            .map(function (taskId) { return host.children(pid, taskId, signal); }))];
                case 3:
                    texts = _d.sent();
                    for (_a = 0, texts_1 = texts; _a < texts_1.length; _a++) {
                        text = texts_1[_a];
                        if (text === undefined)
                            continue;
                        successfulReads += 1;
                        for (_b = 0, _c = text.trim().split(/\s+/); _b < _c.length; _b++) {
                            value = _c[_b];
                            if (!/^\d+$/.test(value))
                                continue;
                            child = Number(value);
                            if (Number.isSafeInteger(child) && child > 0)
                                children.add(child);
                        }
                    }
                    _d.label = 4;
                case 4:
                    offset += PROC_READ_CONCURRENCY;
                    return [3 /*break*/, 2];
                case 5: return [2 /*return*/, successfulReads === 0
                        ? undefined
                        : __spreadArray([], children, true).sort(function (left, right) { return left - right; })];
            }
        });
    });
};
exports.readLinuxChildren = readLinuxChildren;
var inspectProcess = function (pid, expectedParent, signal, identities) { return __awaiter(void 0, void 0, void 0, function () {
    var before, existing, _a, commandBuffer, children, after, command;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, readProcessStat(pid, signal)];
            case 1:
                before = _b.sent();
                if (before === undefined || before.startTime === undefined)
                    return [2 /*return*/, undefined];
                existing = identities.get(pid);
                if (existing !== undefined && existing !== before.startTime)
                    return [2 /*return*/, undefined];
                if (expectedParent !== undefined && before.parent_pid !== expectedParent)
                    return [2 /*return*/, undefined];
                return [4 /*yield*/, Promise.all([
                        readProcessCommand(pid, signal),
                        (0, exports.readLinuxChildren)(pid, signal),
                    ])];
            case 2:
                _a = _b.sent(), commandBuffer = _a[0], children = _a[1];
                return [4 /*yield*/, readProcessStat(pid, signal)];
            case 3:
                after = _b.sent();
                if (after === undefined || after.startTime === undefined)
                    return [2 /*return*/, undefined];
                if (before.startTime !== after.startTime ||
                    before.parent_pid !== after.parent_pid)
                    return [2 /*return*/, undefined];
                if (expectedParent !== undefined && after.parent_pid !== expectedParent)
                    return [2 /*return*/, undefined];
                command = commandBuffer === undefined
                    ? ""
                    : commandBuffer.toString().replaceAll("\0", " ").trim();
                return [2 /*return*/, {
                        pid: before.pid,
                        parent_pid: before.parent_pid,
                        process_group_id: before.process_group_id,
                        session_id: before.session_id,
                        startTime: before.startTime,
                        command: command,
                        children: children !== null && children !== void 0 ? children : [],
                    }];
        }
    });
}); };
var sampleLinux = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var rootPid, limit, signal, identities, rootStat, rootChildren, rows, visited, level, batchSize, batch, batchResults, nextLevel, _i, batchResults_1, node, _a, _b, child;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                rootPid = context.rootPid, limit = context.limit, signal = context.signal, identities = context.identities;
                if (limit <= 0)
                    return [2 /*return*/, []];
                return [4 /*yield*/, readProcessStat(rootPid, signal)];
            case 1:
                rootStat = _c.sent();
                if (rootStat === undefined)
                    return [2 /*return*/, []];
                return [4 /*yield*/, (0, exports.readLinuxChildren)(rootPid, signal)];
            case 2:
                rootChildren = _c.sent();
                if (rootChildren === undefined)
                    return [2 /*return*/, samplePs(context)];
                rows = [];
                visited = new Set([rootPid]);
                level = [{ pid: rootPid, expectedParent: undefined }];
                _c.label = 3;
            case 3:
                if (!(level.length > 0 && rows.length < limit)) return [3 /*break*/, 5];
                batchSize = Math.min(level.length, PROC_READ_CONCURRENCY);
                batch = level.slice(0, batchSize);
                level = level.slice(batchSize);
                return [4 /*yield*/, Promise.all(batch.map(function (item) {
                        return inspectProcess(item.pid, item.expectedParent, signal, identities);
                    }))];
            case 4:
                batchResults = _c.sent();
                nextLevel = [];
                for (_i = 0, batchResults_1 = batchResults; _i < batchResults_1.length; _i++) {
                    node = batchResults_1[_i];
                    if (node === undefined)
                        continue;
                    if (rows.length >= limit)
                        break;
                    rows.push(node);
                    if (rows.length >= limit)
                        break;
                    for (_a = 0, _b = node.children; _a < _b.length; _a++) {
                        child = _b[_a];
                        if (visited.has(child))
                            continue;
                        visited.add(child);
                        nextLevel.push({ pid: child, expectedParent: node.pid });
                    }
                    if (rows.length >= limit)
                        break;
                }
                level.push.apply(level, nextLevel);
                return [3 /*break*/, 3];
            case 5: return [2 /*return*/, rows];
        }
    });
}); };
var readPsRows = function (signal) { return __awaiter(void 0, void 0, void 0, function () {
    var stdout;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)("ps", ["-axo", "pid=,ppid=,pgid=,sess=,command="], { signal: signal })];
            case 1:
                stdout = (_a.sent()).stdout;
                return [2 /*return*/, stdout
                        .split("\n")
                        .map(function (line) { return /\s*(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(.*)/u.exec(line); })
                        .filter(function (match) { return match !== null; })
                        .map(function (match) {
                        var _a;
                        return ({
                            pid: Number(match[1]),
                            parent_pid: Number(match[2]),
                            process_group_id: Number(match[3]),
                            session_id: Number(match[4]) || null,
                            command: (_a = match[5]) !== null && _a !== void 0 ? _a : "",
                            startTime: undefined,
                        });
                    })
                        .filter(function (row) {
                        return Number.isSafeInteger(row.pid) &&
                            row.pid > 0 &&
                            Number.isSafeInteger(row.parent_pid) &&
                            row.parent_pid >= 0;
                    })
                        .sort(function (left, right) { return left.pid - right.pid; })];
        }
    });
}); };
var readRootIdentity = function (rootPid, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!(process.platform === "linux")) return [3 /*break*/, 1];
                _a = readProcessStat(rootPid, signal);
                return [3 /*break*/, 3];
            case 1: return [4 /*yield*/, readPsRows(signal)];
            case 2:
                _a = (_b.sent()).find(function (_a) {
                    var pid = _a.pid;
                    return pid === rootPid;
                });
                _b.label = 3;
            case 3: return [2 /*return*/, _a];
        }
    });
}); };
var inspectInitializedPtyRoot = function (rootPid, runId, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var before, observedRunId, cause_5, after;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, readRootIdentity(rootPid, signal)];
            case 1:
                before = _a.sent();
                if (before === undefined ||
                    before.process_group_id !== rootPid ||
                    (before.session_id !== rootPid && before.session_id !== null))
                    return [2 /*return*/, undefined];
                _a.label = 2;
            case 2:
                _a.trys.push([2, 4, , 5]);
                return [4 /*yield*/, (0, ProcessOwnership_js_1.readProcessRunId)(rootPid, undefined, signal)];
            case 3:
                observedRunId = _a.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_5 = _a.sent();
                // Unreadable run identity means the root cannot be attributed.
                void cause_5;
                return [2 /*return*/, undefined];
            case 5: return [4 /*yield*/, readRootIdentity(rootPid, signal)];
            case 6:
                after = _a.sent();
                if (after === undefined ||
                    !(0, exports.isInitializedPtyRoot)({
                        rootPid: rootPid,
                        expectedRunId: runId,
                        before: before,
                        observedRunId: observedRunId,
                        after: after,
                    }))
                    return [2 /*return*/, undefined];
                return [2 /*return*/, { startTime: after.startTime }];
        }
    });
}); };
var samplePs = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var rootPid, limit, signal, rows, rowByPid, childrenByParent, _i, rows_1, row, siblings, result, visited, queue, index, pid, row, _a, _b, child;
    var _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                rootPid = context.rootPid, limit = context.limit, signal = context.signal;
                if (limit <= 0)
                    return [2 /*return*/, []];
                return [4 /*yield*/, readPsRows(signal)];
            case 1:
                rows = _e.sent();
                rowByPid = new Map(rows.map(function (row) { return [row.pid, row]; }));
                childrenByParent = new Map();
                for (_i = 0, rows_1 = rows; _i < rows_1.length; _i++) {
                    row = rows_1[_i];
                    siblings = (_c = childrenByParent.get(row.parent_pid)) !== null && _c !== void 0 ? _c : [];
                    siblings.push(row);
                    childrenByParent.set(row.parent_pid, siblings);
                }
                result = [];
                visited = new Set();
                queue = [rootPid];
                index = 0;
                while (index < queue.length && result.length < limit) {
                    pid = queue[index];
                    if (pid === undefined)
                        break;
                    index += 1;
                    if (visited.has(pid))
                        continue;
                    visited.add(pid);
                    row = rowByPid.get(pid);
                    if (row !== undefined)
                        result.push(row);
                    if (result.length >= limit)
                        break;
                    for (_a = 0, _b = (_d = childrenByParent.get(pid)) !== null && _d !== void 0 ? _d : []; _a < _b.length; _a++) {
                        child = _b[_a];
                        if (!visited.has(child.pid))
                            queue.push(child.pid);
                    }
                }
                return [2 /*return*/, result];
        }
    });
}); };
var sampleProcesses = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var rows, _a, elapsedMs, identities, samples, _i, rows_2, row, existing;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (process.platform === "win32" || context.limit <= 0)
                    return [2 /*return*/, []];
                if (!(process.platform === "linux")) return [3 /*break*/, 2];
                return [4 /*yield*/, sampleLinux(context)];
            case 1:
                _a = _b.sent();
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, samplePs(context)];
            case 3:
                _a = _b.sent();
                _b.label = 4;
            case 4:
                rows = _a;
                elapsedMs = context.elapsedMs, identities = context.identities;
                samples = [];
                for (_i = 0, rows_2 = rows; _i < rows_2.length; _i++) {
                    row = rows_2[_i];
                    if (row.startTime !== undefined) {
                        existing = identities.get(row.pid);
                        if (existing !== undefined && existing !== row.startTime)
                            continue;
                        identities.set(row.pid, row.startTime);
                    }
                    samples.push({
                        at_ms: elapsedMs,
                        pid: row.pid,
                        parent_pid: row.parent_pid,
                        command: row.command,
                        process_group_id: row.process_group_id,
                        session_id: row.session_id,
                    });
                }
                return [2 /*return*/, samples];
        }
    });
}); };
/** Start bounded process-tree sampling and expose an awaited stop. */
var startProcessSampler = function (options) {
    var rootPid = options.rootPid, runId = options.runId, started = options.started, limit = options.limit, samples = options.samples;
    var identities = new Map();
    var lastObservations = new Map();
    var pending;
    var stopped = false;
    var abortCurrent;
    var partial = false;
    var limitReached = false;
    var samplingFailures = 0;
    var firstSamplingFailure = null;
    var rootInitialized = false;
    var sample = function () {
        if (stopped || pending !== undefined)
            return;
        var controller = new AbortController();
        abortCurrent = function () { return controller.abort(); };
        pending = (function () { return __awaiter(void 0, void 0, void 0, function () {
            var identity;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!!rootInitialized) return [3 /*break*/, 2];
                        return [4 /*yield*/, inspectInitializedPtyRoot(rootPid, runId, controller.signal)];
                    case 1:
                        identity = _a.sent();
                        if (identity === undefined)
                            return [2 /*return*/, []];
                        if (identity.startTime !== undefined)
                            identities.set(rootPid, identity.startTime);
                        rootInitialized = true;
                        _a.label = 2;
                    case 2: return [2 /*return*/, sampleProcesses({
                            rootPid: rootPid,
                            elapsedMs: (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - started,
                            limit: limit + 1,
                            identities: identities,
                            signal: controller.signal,
                        })];
                }
            });
        }); })()
            .then(function (values) {
            var _a;
            for (var _i = 0, values_1 = values; _i < values_1.length; _i++) {
                var value = values_1[_i];
                var observation = JSON.stringify({
                    parent_pid: value.parent_pid,
                    command: value.command,
                    process_group_id: value.process_group_id,
                    session_id: value.session_id,
                });
                if (lastObservations.get(value.pid) === observation)
                    continue;
                if (samples.length >= limit) {
                    partial = true;
                    limitReached = true;
                    continue;
                }
                lastObservations.set(value.pid, observation);
                var index = samples.length;
                samples.push(value);
                (_a = options.recordEvent) === null || _a === void 0 ? void 0 : _a.call(options, "process_samples", index);
            }
        })
            .catch(function (cause) {
            if (!(cause instanceof Error && cause.name === "AbortError")) {
                partial = true;
                samplingFailures += 1;
                firstSamplingFailure !== null && firstSamplingFailure !== void 0 ? firstSamplingFailure : (firstSamplingFailure = cause instanceof Error
                    ? "".concat(cause.name, ": ").concat(cause.message)
                    : typeof cause === "string"
                        ? cause
                        : "Unexpected sampling rejection (".concat(typeof cause, ")"));
            }
        })
            .then(function () {
            abortCurrent = undefined;
            pending = undefined;
        });
    };
    var timer = setInterval(sample, 50);
    sample();
    return function () { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    stopped = true;
                    clearInterval(timer);
                    abortCurrent === null || abortCurrent === void 0 ? void 0 : abortCurrent();
                    return [4 /*yield*/, pending];
                case 1:
                    _a.sent();
                    return [2 /*return*/, {
                            partial: partial,
                            coverage: {
                                sample_limit: limit,
                                sampling_partial: partial,
                                retained_samples: samples.length,
                                sample_limit_reached: limitReached,
                                sampling_failures: samplingFailures,
                                first_sampling_failure: firstSamplingFailure,
                                coverage: "sampled",
                            },
                        }];
            }
        });
    }); };
};
exports.startProcessSampler = startProcessSampler;
