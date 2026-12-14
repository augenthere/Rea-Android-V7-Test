"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ghidraCompilerSpecIdSchema = exports.ghidraLanguageIdSchema = void 0;
var zod_1 = require("zod");
// Ghidra language IDs are four colon-separated fields; variants may contain
// spaces ("x86:LE:16:Real Mode") but never leading or trailing whitespace.
exports.ghidraLanguageIdSchema = zod_1.z
    .string()
    .regex(/^[A-Za-z0-9_.+-]+:(?:LE|BE):[1-9]\d*:[A-Za-z0-9_.+-](?:[A-Za-z0-9_.+ -]*[A-Za-z0-9_.+-])?$/u, "must be a Ghidra language ID such as x86:LE:32:default");
exports.ghidraCompilerSpecIdSchema = zod_1.z
    .string()
    .regex(/^[A-Za-z0-9_.+-]+$/u, "must be a Ghidra compiler-spec ID such as default or borlandcpp");
