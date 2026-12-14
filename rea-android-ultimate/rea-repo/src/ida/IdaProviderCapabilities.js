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
exports.idaCapabilities = exports.IDA_NATIVE_STRING_LIMITATION = exports.IDA_LIMITATIONS = exports.idaProfileAdmits = exports.IDA_OPERATIONS = exports.IDA_PROVIDER_IDENTITY = void 0;
/** This version identifies REA's adapter, not IDA or the upstream MCP server. */
exports.IDA_PROVIDER_IDENTITY = Object.freeze({
    id: "ida",
    name: "IDA MCP adapter",
    version: "1",
});
/** Read-only analyst outcomes supported by the upstream compatibility profiles. */
exports.IDA_OPERATIONS = Object.freeze([
    "list_procedures",
    "search_procedures",
    "list_strings",
    "search_strings",
    "procedure_address",
    "procedure_pseudo_code",
    "procedure_assembly",
    "procedure_callers",
    "procedure_callees",
    "read_function_instructions",
    "xrefs",
    "analyze_function",
    "resolve_containing_procedure",
    "list_documents",
]);
/** Operations only the modern headless profile implements. */
var HEADLESS_ONLY_OPERATIONS = new Set([
    "resolve_containing_procedure",
]);
/** Whether the configured profile admits an operation. */
var idaProfileAdmits = function (operation, mode) { return mode === "headless" || !HEADLESS_ONLY_OPERATIONS.has(operation); };
exports.idaProfileAdmits = idaProfileAdmits;
/** Shared limitations of observations from an externally mutable analysis database. */
exports.IDA_LIMITATIONS = Object.freeze([
    "Provider version identifies the REA IDA adapter. IDA engine and upstream distribution versions are unknown unless separately observed; MCP serverInfo is reported independently.",
    "Results describe the current IDA analysis database. Input identity does not prove an unmodified database; patches, annotations, analysis completeness, and database revision remain unknown.",
    "Live results are never replayed from analysis snapshots. Target checks before and after a request do not provide an atomic lock against external GUI changes.",
    "Caller cancellation drains the in-flight MCP request before cleanup; it does not prove that IDA engine work was interrupted.",
    "Headless workers are released through the upstream database lifecycle. Abrupt termination of REA, its proxy, or the supervisor cannot prove worker cleanup; inspect upstream inventory after an interrupted process.",
    "Complete function body ranges, typed references, unresolved indirect calls, referenced data, and basic blocks are unavailable in this adapter. Empty unsupported dossier facets are unknown, not observed absence.",
]);
exports.IDA_NATIVE_STRING_LIMITATION = "Native string observations use upstream C-string rendering; other string representations remain unknown.";
/**
 * Attached mode requires the legacy 1.4 profile, whose `disassemble_function`
 * jumps to the function and whose `decompile_function` opens or reuses a
 * pseudocode view whenever an IDA window is active.
 */
var ATTACHED_GUI_NAVIGATION_OPERATIONS = new Set([
    "procedure_pseudo_code",
    "procedure_assembly",
    "read_function_instructions",
    "analyze_function",
]);
/** Advertise live observations and configured lifecycle effects truthfully. */
var idaCapabilities = function (mode, stdio, native) {
    if (native === void 0) { native = false; }
    return exports.IDA_OPERATIONS.filter(function (operation) { return (0, exports.idaProfileAdmits)(operation, mode); }).map(function (operation) { return (__assign(__assign({ provider: exports.IDA_PROVIDER_IDENTITY, operation: operation }, ((mode === "headless" || native) && operation === "procedure_callers"
        ? {
            available: false,
            reason: native
                ? "The native upstream profile reports code references without proving direct call edges."
                : "The modern upstream profile reports code references without proving direct call edges.",
        }
        : { available: true, reason: null })), { cachePolicy: "live", effects: {
            mutatesArtifact: false,
            launchesProcess: stdio || mode === "headless",
            mayShowUi: mode === "attached" &&
                (native
                    ? operation === "procedure_pseudo_code" ||
                        operation === "analyze_function"
                    : ATTACHED_GUI_NAVIGATION_OPERATIONS.has(operation)),
            mayAccessNetwork: true,
            mayWriteFilesystem: stdio || mode === "headless",
            changesPermissions: false,
            requiresRoot: false,
        }, limitations: native &&
            (operation === "list_strings" || operation === "search_strings")
            ? __spreadArray(__spreadArray([], exports.IDA_LIMITATIONS, true), [exports.IDA_NATIVE_STRING_LIMITATION], false) : exports.IDA_LIMITATIONS })); });
};
exports.idaCapabilities = idaCapabilities;
