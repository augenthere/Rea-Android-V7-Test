"use strict";
/**
 * BLA signature detection module.
 *
 * Detects Budget Limiting / Anti-analysis (BLA) signatures in a target payload.
 * Focuses on canary patterns, honey SourceMap signatures, sidecar entanglement
 * files and BLA-specific string markers. Returns a confidence score.
 */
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
exports.detectBla = detectBla;
var CANARY_MARKERS = [
    "__BLA_CANARY__",
    "BLA_CANARY",
    "canary:bla",
    "BLA::CANARY",
];
var HONEY_SOURCEMAP_MARKERS = [
    "//# sourceMappingURL=",
    "/*# sourceMappingURL=",
    "sourceMappingURL",
];
var BLA_STRING_PATTERNS = [
    /BLA[_-]?BUDGET/i,
    /BLA[_-]?SEAL/i,
    /BLA[_-]?CANARY/i,
    /anti[_-]?analysis/i,
    /budget[_-]?raise/i,
];
var SIDECAR_SUSPECT_EXTENSIONS = [".map", ".sidecar", ".bla", ".seal"];
var BLA_SHIELD_MARKERS = [
    "assets/bla-shield/",
    "bla-canary-tokens",
    "bla-attestation-manifest",
    "bla-shield",
    "PROTECTED_CANARY_CREDENTIAL",
    "TRANSPORT_ENDPOINT",
    "TRANSPORT_QUERY_CONFLICT",
    "tee_bridge_stub",
    "proguard-mapping.txt",
];
function toText(content) {
    if (typeof content === "string")
        return content;
    return new TextDecoder("utf-8", { fatal: false }).decode(content);
}
function findMarkers(text, markers) {
    var found = [];
    for (var _i = 0, markers_1 = markers; _i < markers_1.length; _i++) {
        var marker = markers_1[_i];
        if (text.includes(marker))
            found.push(marker);
    }
    return found;
}
function findBlaStrings(text) {
    var matches = new Set();
    for (var _i = 0, BLA_STRING_PATTERNS_1 = BLA_STRING_PATTERNS; _i < BLA_STRING_PATTERNS_1.length; _i++) {
        var pattern = BLA_STRING_PATTERNS_1[_i];
        var global_1 = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g");
        var m = void 0;
        while ((m = global_1.exec(text)) !== null) {
            matches.add(m[0]);
            if (global_1.lastIndex === m.index)
                global_1.lastIndex++;
        }
    }
    return __spreadArray([], matches, true);
}
function detectSidecarEntanglements(sidecarFiles) {
    if (sidecarFiles === void 0) { sidecarFiles = []; }
    return sidecarFiles.filter(function (file) {
        return SIDECAR_SUSPECT_EXTENSIONS.some(function (ext) { return file.toLowerCase().endsWith(ext); });
    });
}
function detectBla(input) {
    if (!input || input.content == null) {
        throw new Error("BlaDetectionInput.content is required");
    }
    var text = toText(input.content);
    var canaries = findMarkers(text, CANARY_MARKERS);
    var honeySourceMaps = findMarkers(text, HONEY_SOURCEMAP_MARKERS);
    var blaStrings = findBlaStrings(text);
    var sidecarEntanglements = detectSidecarEntanglements(input.sidecarFiles);
    var blaShieldMarkers = findMarkers(text, BLA_SHIELD_MARKERS);
    var reasons = [];
    var score = 0;
    if (canaries.length) {
        score += 0.35;
        reasons.push("canary markers: ".concat(canaries.join(", ")));
    }
    if (honeySourceMaps.length) {
        score += 0.2;
        reasons.push("honey SourceMap signatures: ".concat(honeySourceMaps.join(", ")));
    }
    if (blaStrings.length) {
        score += 0.25;
        reasons.push("BLA string patterns: ".concat(blaStrings.join(", ")));
    }
    if (sidecarEntanglements.length) {
        score += 0.2;
        reasons.push("sidecar entanglement files: ".concat(sidecarEntanglements.join(", ")));
    }
    if (blaShieldMarkers.length) {
        score += 0.5;
        reasons.push("BLA shield markers: ".concat(blaShieldMarkers.join(", ")));
    }
    var confidence = Math.min(1, score);
    return {
        detected: confidence >= 0.4,
        confidence: confidence,
        canaries: canaries,
        honeySourceMaps: honeySourceMaps,
        sidecarEntanglements: sidecarEntanglements,
        blaStrings: blaStrings,
        blaShieldMarkers: blaShieldMarkers,
        reasons: reasons,
    };
}
exports.default = detectBla;
