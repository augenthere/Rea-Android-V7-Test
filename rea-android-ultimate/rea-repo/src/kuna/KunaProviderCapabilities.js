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
Object.defineProperty(exports, "__esModule", { value: true });
exports.kunaCapabilities = exports.KUNA_SINGLE_FUNCTION_LIMITATION = exports.kunaLimitations = exports.isKunaOperation = exports.KUNA_XREF_LIMITATION = exports.KUNA_STRING_LIMITATION = exports.KUNA_RELATIONSHIP_LIMITATION = exports.KUNA_OPERATIONS = exports.KUNA_PROVIDER_IDENTITY = void 0;
var KunaRelease_js_1 = require("./KunaRelease.js");
var RegexMatcher_js_1 = require("../process/RegexMatcher.js");
var KunaLimits_js_1 = require("./KunaLimits.js");
/** Static identity; the observed Kuna release is reported in each analysis profile. */
exports.KUNA_PROVIDER_IDENTITY = Object.freeze({
    id: KunaRelease_js_1.KUNA_PROVIDER_ID,
    name: "Kuna",
    version: null,
});
/** Analyst outcomes Kuna's inventory and project export can answer. */
exports.KUNA_OPERATIONS = Object.freeze([
    "list_documents",
    "list_procedures",
    "search_procedures",
    "list_strings",
    "search_strings",
    "procedure_address",
    "address_name",
    "procedure_pseudo_code",
    "procedure_assembly",
    "analyze_function",
    "procedure_callers",
    "procedure_callees",
    "xrefs",
]);
exports.KUNA_RELATIONSHIP_LIMITATION = "Kuna reports call-kind edges between its discovered function nodes. Jump/data edges are excluded; unresolved indirect calls and targets outside that inventory remain unknown.";
exports.KUNA_STRING_LIMITATION = "Kuna scans its mapped sections or segments for printable runs of at least five characters, including unterminated fragments. Encodings are ASCII, UTF-8 and Latin-range UTF-16LE; other text can remain undiscovered. String scanning skips references; an empty search is not proof of absence.";
exports.KUNA_XREF_LIMITATION = "Kuna's static reference walk unifies forwarding aliases and omits references internal to that alias class. REA keeps only exact-address incoming edges; an empty result does not prove no reference exists.";
/** Whether an operation is one Kuna answers. */
var isKunaOperation = function (operation) {
    return exports.KUNA_OPERATIONS.includes(operation);
};
exports.isKunaOperation = isKunaOperation;
/** How to read every Kuna answer. */
var KUNA_PROVENANCE = "Kuna static analysis: addresses and bytes are its observations, procedure entries and extents its derivations, and pseudocode its reconstruction, never original source.";
/** Entries come from Kuna's own discovery. */
var KUNA_ENTRY_LIMITATION = "Kuna may split one function at an entry its own analysis infers; entry extents are upper bounds.";
/** Provider text is not comparable across providers. */
var KUNA_TEXT_LIMITATION = "Pseudocode and assembly are exact Kuna text, not comparable as equal or different with another provider's text.";
var KUNA_TEXT_CAPACITY_LIMITATION = "Each buffered source facet admits at most ".concat(String(KunaLimits_js_1.KUNA_FUNCTION_TEXT_BYTES), " bytes before allocation; larger text stays accessible in the local project export.");
/** The limitations that apply to one operation's answer, and only those. */
var kunaLimitations = function (operation) {
    switch (operation) {
        case "list_documents":
            return [];
        case "list_strings":
            return [KUNA_PROVENANCE, exports.KUNA_STRING_LIMITATION];
        case "search_strings":
            return [
                KUNA_PROVENANCE,
                exports.KUNA_STRING_LIMITATION,
                RegexMatcher_js_1.REGEX_MATCHING_LIMITATION,
            ];
        case "list_procedures":
        case "procedure_address":
        case "address_name":
            return [KUNA_PROVENANCE, KUNA_ENTRY_LIMITATION];
        case "search_procedures":
            return [
                KUNA_PROVENANCE,
                KUNA_ENTRY_LIMITATION,
                RegexMatcher_js_1.REGEX_MATCHING_LIMITATION,
            ];
        case "procedure_callers":
        case "procedure_callees":
            return [KUNA_PROVENANCE, exports.KUNA_RELATIONSHIP_LIMITATION];
        case "xrefs":
            return [KUNA_PROVENANCE, exports.KUNA_XREF_LIMITATION];
        case "procedure_pseudo_code":
        case "procedure_assembly":
        case "analyze_function":
            return [
                KUNA_PROVENANCE,
                KUNA_TEXT_LIMITATION,
                KUNA_TEXT_CAPACITY_LIMITATION,
            ];
    }
};
exports.kunaLimitations = kunaLimitations;
/** Pseudocode answered before the project export finishes differs from the export's. */
exports.KUNA_SINGLE_FUNCTION_LIMITATION = "This pseudocode came from a single-function `kuna decompile` run while the project export was still building. It lacks the export's whole-program prototypes, and a later request for the same procedure can return the export's text.";
/** Advertise Kuna's static, process-launching operations truthfully. */
var kunaCapabilities = function (availability) {
    return exports.KUNA_OPERATIONS.map(function (operation) { return (__assign(__assign({ provider: exports.KUNA_PROVIDER_IDENTITY, operation: operation }, (availability.available
        ? { available: true, reason: null }
        : {
            available: false,
            reason: availability.reason,
            availabilityCode: availability.code,
        })), { 
        // Text can change when the export finishes. References own bounded session
        // reuse; generic snapshot replay must not bypass that lifecycle.
        cachePolicy: "live", effects: {
            mutatesArtifact: false,
            launchesProcess: true,
            mayShowUi: false,
            mayAccessNetwork: false,
            mayWriteFilesystem: true,
            changesPermissions: false,
            requiresRoot: false,
        }, limitations: (0, exports.kunaLimitations)(operation) })); });
};
exports.kunaCapabilities = kunaCapabilities;
