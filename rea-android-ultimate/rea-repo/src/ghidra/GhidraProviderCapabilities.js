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
exports.windowsP0Capabilities = exports.androidCapabilities = exports.CAPABILITIES = exports.limitationsFor = exports.windowsP0Limitations = exports.healthLimitations = exports.GHIDRA_OPERATIONS = exports.GHIDRA_PROVIDER_IDENTITY = exports.WINDOWS_P0_NATIVE_PE_ARCHITECTURES = void 0;
var WindowsAuthority_js_1 = require("../process/WindowsAuthority.js");
var GhidraFunctionValues_js_1 = require("./GhidraFunctionValues.js");
var GhidraInventoryValues_js_1 = require("./GhidraInventoryValues.js");
var GhidraSessionValues_js_1 = require("./GhidraSessionValues.js");
/** Target architectures admitted by the Windows P0 native PE boundary. */
exports.WINDOWS_P0_NATIVE_PE_ARCHITECTURES = Object.freeze(["x86", "x86_64", "arm", "arm64"]);
/** Public identity committed by every Ghidra-backed observation. */
exports.GHIDRA_PROVIDER_IDENTITY = Object.freeze({
    id: "ghidra",
    name: "Ghidra",
    version: null,
});
/** Analyst operations implemented by the Ghidra inventory and function adapters. */
exports.GHIDRA_OPERATIONS = Object.freeze(__spreadArray(__spreadArray([], GhidraInventoryValues_js_1.GHIDRA_INVENTORY_OPERATIONS, true), GhidraFunctionValues_js_1.GHIDRA_FUNCTION_OPERATIONS, true));
/** Health limitations shared by every Ghidra-backed capability. */
exports.healthLimitations = Object.freeze([
    "The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.",
    "The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.",
    "Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.",
]);
/** Additional limitations applied to the experimental Windows x64 P0 boundary. */
exports.windowsP0Limitations = Object.freeze([
    "Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.",
    "The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.",
    "Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.",
]);
var stringInventoryLimitation = "Only Ghidra-defined string Data is observed; packed or undefined string bytes may be absent. Completeness applies to that inventory, and an empty search does not establish that text is absent from the artifact. If an address is known, use read_bytes and xrefs to inspect bytes and references.";
var searchLimitation = "Regex mode uses Java Pattern semantics. Matcher or compiler stack exhaustion returns a resource constraint without closing the session; literal mode avoids regex recursion and returns complete matching values.";
/** Limitation text for one admitted operation, including the common base. */
var limitationsFor = function (operation) {
    var common = __spreadArray(__spreadArray([], exports.healthLimitations, true), [
        "Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.",
    ], false);
    switch (operation) {
        case "annotate_native_function":
            return __spreadArray(__spreadArray([], common, true), [
                "Names use Ghidra USER_DEFINED source. Name writes accept a leaf name or a fully qualified name within the existing namespace; readback uses the fully qualified name and can be reused without adding namespace prefixes. Edits retain the current namespace; other namespace-like text remains literal leaf-name text. Regular comments map to PRE and inline comments to EOL at the exact function entry. Changes commit together after readback and refreshed analysis; failure rolls them all back.",
                "Annotation text rejects NUL and unpaired Unicode surrogates before mutation, with the field and UTF-16 index in the error. Supported Unicode and line endings are preserved.",
                "Metadata edits invalidate immutable analysis snapshots and are discarded on close. CLI returns the updated dossier before session cleanup; this is not a saved Ghidra project.",
            ], false);
        case "set_address_name":
        case "set_addresses_names":
            return __spreadArray(__spreadArray([], common, true), [
                "Names use Ghidra USER_DEFINED source. A local function entry renames that function; any other mapped address receives a new or renamed primary label. Existing symbols retain their namespace and accept leaf names or qualified names within that namespace; qualified readback can be reused without adding namespace prefixes. Readback compares the primary symbol name.",
                "set_addresses_names applies each address in its own transaction and reports per-address success; invalid names, unmapped addresses, and readback mismatches roll back only that address.",
                "Metadata edits invalidate immutable analysis snapshots and are discarded on close; this is not a saved Ghidra project.",
            ], false);
        case "inspect_native_load_image":
            return __spreadArray(__spreadArray([], common, true), [
                "Independent verification covers admitted DOS MZ, explicitly selected COM with measured entry context, and caller-supplied raw-binary imports. Measured source mappings use inclusive end addresses and complete region digests; no target execution or project mutation occurs.",
            ], false);
        case "read_bytes":
            return __spreadArray(__spreadArray([], common, true), [
                "Bytes reflect Ghidra's initialized memory, including loader fixups. Reads stop at an unmapped or uninitialized byte and report completeness explicitly.",
            ], false);
        case "search_bytes":
            return __spreadArray(__spreadArray([], common, true), [
                "Searches initialized loader-adjusted memory independently per block, in provider address order. Bounds and page coverage ends are inclusive. Uninitialized blocks are listed separately. Overlapping matches are included; patterns never cross block boundaries. A cursor resumes the same target, profile and query. Cancellation discards the active search and returns no successful partial page.",
            ], false);
        case "address_to_file_offset":
            return __spreadArray(__spreadArray([], common, true), [
                "Offsets come from Ghidra source-byte mappings, not virtual-address arithmetic. Uninitialized memory, missing mappings and ambiguous mappings fail explicitly.",
            ], false);
        case "list_documents":
            return __spreadArray(__spreadArray([], common, true), [
                "A headless Ghidra session contains exactly one imported Program, unlike Hopper's multi-document GUI session.",
            ], false);
        case "list_names":
            return __spreadArray(__spreadArray([], common, true), [
                "The symbol inventory includes memory and external symbols, including dynamic symbols, but excludes variable and no-address namespace records.",
            ], false);
        case "list_procedures":
        case "procedure_address":
            return __spreadArray(__spreadArray([], common, true), [
                "External functions and local thunks are distinct; procedure metadata identifies both and preserves a thunk target when Ghidra resolves one.",
            ], false);
        case "list_strings":
            return __spreadArray(__spreadArray([], common, true), [
                stringInventoryLimitation,
                "Charset is reported, while a non-missing terminator cannot distinguish a present terminator from a fixed or Pascal layout.",
            ], false);
        case "resolve_containing_procedure":
            return __spreadArray(__spreadArray([], common, true), [
                "An exact external entry resolves to its observed function identity even when its body is empty. This does not establish mapped executable bytes or containment of nearby external addresses.",
            ], false);
        case "list_segments":
            return __spreadArray(__spreadArray([], common, true), [
                "Memory-block end addresses are exclusive; permissions come from Ghidra MemoryBlock flags rather than inference from section names.",
            ], false);
        case "search_procedures":
            return __spreadArray(__spreadArray([], common, true), [searchLimitation], false);
        case "search_strings":
            return __spreadArray(__spreadArray([], common, true), [stringInventoryLimitation, searchLimitation], false);
        case "procedure_pseudo_code":
            return __spreadArray(__spreadArray([], common, true), [
                "Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.",
                "External functions and functions without an analyzable body return null; other decompiler failures remain explicit.",
            ], false);
        case "read_function_instructions":
            return __spreadArray(__spreadArray([], common, true), [
                "This fast path reads only the requested function and does not invoke the decompiler or whole-program string/name inventories.",
                "Instruction text is Ghidra-specific and does not claim textual equivalence with Hopper output.",
            ], false);
        case "procedure_assembly":
            return __spreadArray(__spreadArray([], common, true), [
                "Assembly is Ghidra Listing text and does not claim textual equivalence with Hopper output.",
            ], false);
        case "procedure_callers":
        case "procedure_callees":
            return common;
        case "xrefs":
            return __spreadArray(__spreadArray([], common, true), [
                "The direct address list projects exact Ghidra references to one address but does not expose their kinds; procedure_references and analyze_function preserve available kind metadata.",
                "Synthetic Ghidra entry-point references without actionable memory sources are omitted.",
            ], false);
        case "procedure_references":
            return __spreadArray(__spreadArray([], common, true), [
                "References cover the complete Ghidra function-body AddressSet and exact entry, including instruction-interior destinations and embedded-data sources; an enclosing address span does not establish function ownership.",
                "Reference kinds are direct Ghidra ReferenceManager observations; unresolved computed flows without a target are absent and remain unknown.",
                "Synthetic Ghidra entry-point references without actionable memory sources are omitted.",
            ], false);
        case "analyze_function":
            return __spreadArray(__spreadArray([], common, true), [
                "References cover the complete Ghidra function-body AddressSet and exact entry. Dossier incoming edges omit sources owned by that function; procedure_references also retains those internal edges.",
                "The dossier combines Ghidra FunctionManager, Listing, ReferenceManager, BasicBlockModel, and decompiler observations; provider-specific pseudocode and assembly are not cross-provider text invariants.",
                "Resolved reference metadata identifies computed, indirect, external, call, jump, and data edges; unresolved targetless flows remain unknown, and function classifications distinguish thunks and externals.",
                "Synthetic Ghidra entry-point references without actionable memory sources are omitted.",
                "The Java bridge serializes one function request per Program and lets each decompilation run until it completes or the caller cancels.",
            ], false);
        default:
            return common;
    }
};
exports.limitationsFor = limitationsFor;
/** Provider-neutral capabilities advertised by every non-Windows Ghidra session. */
exports.CAPABILITIES = Object.freeze(exports.GHIDRA_OPERATIONS.map(function (operation) {
    return Object.freeze(__assign(__assign({ provider: exports.GHIDRA_PROVIDER_IDENTITY, operation: operation, available: true, reason: null }, (GhidraSessionValues_js_1.GHIDRA_MUTATING_OPERATIONS.has(operation) ||
        operation === "list_documents"
        ? {}
        : { cachePolicy: "snapshot" })), { effects: Object.freeze({
            mutatesArtifact: GhidraSessionValues_js_1.GHIDRA_MUTATING_OPERATIONS.has(operation),
            launchesProcess: true,
            mayShowUi: false,
            mayAccessNetwork: false,
            mayWriteFilesystem: true,
            changesPermissions: false,
            requiresRoot: false,
        }), limitations: Object.freeze((0, exports.limitationsFor)(operation)) }));
}));
/** Capabilities advertised for the experimental Windows x64 P0 boundary. */
/** Capabilities advertised on Android hosts: every operation is unavailable
 *  because Ghidra's native decompiler cannot run on Android/bionic. */
var androidCapabilities = function () {
    return Object.freeze(exports.CAPABILITIES.map(function (capability) {
        return Object.freeze(__assign(__assign({}, capability), { available: false, reason: "Ghidra's native decompiler is not available on Android; use jadx or apktool for APK analysis.", availabilityCode: "unsupported_host" }));
    }));
};
exports.androidCapabilities = androidCapabilities;
var windowsP0Capabilities = function (readiness) {
    if (readiness === void 0) { readiness = (0, WindowsAuthority_js_1.inspectWindowsNativeReadiness)("win32"); }
    return Object.freeze(exports.CAPABILITIES.map(function (capability) {
        var limitations = Object.freeze(__spreadArray(__spreadArray([], capability.limitations, true), exports.windowsP0Limitations, true));
        if (capability.effects.mutatesArtifact)
            return Object.freeze(__assign(__assign({}, capability), { available: false, reason: "Windows Ghidra P0 does not admit database mutation.", availabilityCode: "unsupported_host", limitations: limitations }));
        return readiness.available
            ? Object.freeze(__assign(__assign({}, capability), { limitations: limitations }))
            : Object.freeze(__assign(__assign({}, capability), { available: false, reason: readiness.reason, availabilityCode: readiness.code, limitations: limitations }));
    }));
};
exports.windowsP0Capabilities = windowsP0Capabilities;
