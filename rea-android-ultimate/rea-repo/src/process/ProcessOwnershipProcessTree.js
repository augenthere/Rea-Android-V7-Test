"use strict";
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
exports.selectCapturedProcessGroupIds = exports.descendantsOf = exports.liveProcesses = void 0;
/** Exclude process-table entries that the operating system has already reaped. */
var liveProcesses = function (members) {
    return members.filter(function (_a) {
        var state = _a.state;
        return !state.startsWith("Z");
    });
};
exports.liveProcesses = liveProcesses;
/** Return every live-table descendant of the selected roots in breadth-first order. */
var descendantsOf = function (rootPids, processes) {
    var _a, _b;
    var childrenByParent = new Map();
    for (var _i = 0, processes_1 = processes; _i < processes_1.length; _i++) {
        var process_1 = processes_1[_i];
        var siblings = (_a = childrenByParent.get(process_1.parentPid)) !== null && _a !== void 0 ? _a : [];
        siblings.push(process_1);
        childrenByParent.set(process_1.parentPid, siblings);
    }
    var descendants = [];
    var pending = rootPids.flatMap(function (pid) { var _a; return (_a = childrenByParent.get(pid)) !== null && _a !== void 0 ? _a : []; });
    var visited = new Set(rootPids);
    for (var _c = 0, pending_1 = pending; _c < pending_1.length; _c++) {
        var process_2 = pending_1[_c];
        if (visited.has(process_2.pid))
            continue;
        visited.add(process_2.pid);
        descendants.push(process_2);
        pending.push.apply(pending, ((_b = childrenByParent.get(process_2.pid)) !== null && _b !== void 0 ? _b : []));
    }
    return descendants;
};
exports.descendantsOf = descendantsOf;
/** Select the PTY root group and groups led by an observed captured process. */
var selectCapturedProcessGroupIds = function (rootPid, samples) {
    var processGroupIds = new Set([rootPid]);
    for (var _i = 0, samples_1 = samples; _i < samples_1.length; _i++) {
        var sample = samples_1[_i];
        // A sampled member may transiently inherit an unrelated group. POSIX group
        // leaders have pid === pgid, so only that observation establishes that the
        // group leader itself belonged to the captured tree. Token checks below
        // remain the final authority immediately before observation or signaling.
        if (sample.pid === sample.process_group_id)
            processGroupIds.add(sample.pid);
    }
    return __spreadArray([], processGroupIds, true);
};
exports.selectCapturedProcessGroupIds = selectCapturedProcessGroupIds;
