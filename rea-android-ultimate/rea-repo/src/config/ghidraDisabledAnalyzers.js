"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ghidraDisabledAnalyzersSchema = exports.MAX_GHIDRA_DISABLED_ANALYZER_NAME_LENGTH = exports.MAX_GHIDRA_DISABLED_ANALYZER_NAMES = void 0;
var zod_1 = require("zod");
exports.MAX_GHIDRA_DISABLED_ANALYZER_NAMES = 32;
exports.MAX_GHIDRA_DISABLED_ANALYZER_NAME_LENGTH = 120;
// Ghidra's headless parser consumes `-`-prefixed arguments after a script path
// as its own options, and REA joins the names with commas into one pre-script
// argument, so a name can neither start with `-` nor contain a comma. The
// remaining admitted characters keep the argument a single quotable token on
// every supported launcher, including the Windows batch invocation.
var ghidraAnalyzerNamePattern = /^[A-Za-z0-9][A-Za-z0-9 ._-]*$/u;
/**
 * Parse `REA_GHIDRA_DISABLED_ANALYZERS` into the Ghidra auto-analyzer names to
 * disable before default auto-analysis, such as
 * `Objective-C Message Analyzer`. Empty and blank entries are dropped; a list
 * without names selects no override.
 */
exports.ghidraDisabledAnalyzersSchema = zod_1.z
    .string()
    .transform(function (value) {
    return value
        .split(",")
        .map(function (name) { return name.trim(); })
        .filter(function (name) { return name.length > 0; });
})
    .refine(function (names) { return names.length <= exports.MAX_GHIDRA_DISABLED_ANALYZER_NAMES; }, "must list at most ".concat(exports.MAX_GHIDRA_DISABLED_ANALYZER_NAMES, " analyzer names"))
    .refine(function (names) {
    return names.every(function (name) { return name.length <= exports.MAX_GHIDRA_DISABLED_ANALYZER_NAME_LENGTH; });
}, "must keep every analyzer name at most ".concat(exports.MAX_GHIDRA_DISABLED_ANALYZER_NAME_LENGTH, " characters"))
    .refine(function (names) { return names.every(function (name) { return ghidraAnalyzerNamePattern.test(name); }); }, "must be Ghidra analyzer names starting with a letter or digit and containing only letters, digits, spaces, periods, underscores, and hyphens")
    .transform(function (names) { return (names.length === 0 ? undefined : names); });
