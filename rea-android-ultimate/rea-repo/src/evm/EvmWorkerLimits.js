"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectEvmWorkerLimits = void 0;
var result_js_1 = require("../domain/result.js");
var EvmoleRelease_js_1 = require("./EvmoleRelease.js");
/** Read only the three selected Linux limits, retaining tighter soft/hard boundaries. */
var selectEvmWorkerLimits = function (raw) {
    var _a;
    if (typeof raw !== "string" || Buffer.byteLength(raw) > 64 * 1024)
        return (0, result_js_1.err)("Linux resource limits must be text within the 64 KiB parsing budget.");
    var selected = [];
    var _loop_1 = function (name_1, units, maximum) {
        var entries = raw
            .split("\n")
            .filter(function (line) { return line.startsWith(name_1 + " "); });
        if (entries.length !== 1)
            return { value: (0, result_js_1.err)("Linux resource limits must report exactly one ".concat(name_1, " row.")) };
        var match = new RegExp("^".concat(name_1, "\\s+(unlimited|[0-9]+)\\s+(unlimited|[0-9]+)\\s+").concat(units, "\\s*$")).exec((_a = entries[0]) !== null && _a !== void 0 ? _a : "");
        if (match === null)
            return { value: (0, result_js_1.err)("Malformed inherited Linux resource limit: ".concat(name_1, ".")) };
        var effective = BigInt(maximum);
        var soft = match[1];
        var hard = match[2];
        if (soft === undefined || hard === undefined)
            return { value: (0, result_js_1.err)("Missing ".concat(name_1, " values.")) };
        if (hard !== "unlimited" &&
            (soft === "unlimited" || BigInt(soft) > BigInt(hard)))
            return { value: (0, result_js_1.err)("Inherited ".concat(name_1, " soft limit exceeds its hard limit.")) };
        for (var _d = 0, _e = [soft, hard]; _d < _e.length; _d++) {
            var value = _e[_d];
            if (value !== "unlimited" && BigInt(value) < effective)
                effective = BigInt(value);
        }
        selected.push(Number(effective));
    };
    for (var _i = 0, _b = [
        ["Max address space", "bytes", EvmoleRelease_js_1.EVM_INTERFACE_LIMITS.addressSpaceBytes],
        ["Max cpu time", "seconds", 30],
        ["Max file size", "bytes", EvmoleRelease_js_1.EVM_INTERFACE_LIMITS.outputBytes],
    ]; _i < _b.length; _i++) {
        var _c = _b[_i], name_1 = _c[0], units = _c[1], maximum = _c[2];
        var state_1 = _loop_1(name_1, units, maximum);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    var addressSpaceBytes = selected[0], cpuSeconds = selected[1], fileSizeBytes = selected[2];
    if (addressSpaceBytes === undefined ||
        cpuSeconds === undefined ||
        fileSizeBytes === undefined)
        return (0, result_js_1.err)("Required Linux resource limits were not selected.");
    return (0, result_js_1.ok)({ addressSpaceBytes: addressSpaceBytes, cpuSeconds: cpuSeconds, fileSizeBytes: fileSizeBytes });
};
exports.selectEvmWorkerLimits = selectEvmWorkerLimits;
