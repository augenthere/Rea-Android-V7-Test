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
exports.objdumpCommand = exports.OBJDUMP_PROVIDER_IDENTITY = void 0;
var callerPath_js_1 = require("../filesystem/callerPath.js");
exports.OBJDUMP_PROVIDER_IDENTITY = {
    id: "gnu.objdump",
    name: "GNU objdump",
    version: null,
};
/** Build GNU objdump argv without invoking a shell or following DWARF links by default. */
var objdumpCommand = function (input) {
    if (input.operation === "architectures")
        return ["-i"];
    var argumentsByOperation = {
        file_headers: ["-f"],
        section_headers: ["-h"],
        symbols: ["-t"],
        relocations: ["-r"],
        dwarf: ["-W", input.follow_debug_links ? "-WK" : "-WN"],
        disassemble: ["-d"],
        disassemble_all: ["-D"],
    };
    return __spreadArray(__spreadArray([], argumentsByOperation[input.operation], true), [
        (0, callerPath_js_1.absoluteCallerPath)(input.path),
    ], false);
};
exports.objdumpCommand = objdumpCommand;
