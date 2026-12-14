"use strict";
/**
 * Canary stripping module.
 *
 * Removes BLA canaries via dead-code elimination, shadow state machine removal
 * and honey token stripping. Operates on source text and returns cleaned output.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.stripCanaries = stripCanaries;
var CANARY_LINE_PATTERNS = [
    /.*__BLA_CANARY__.*\n?/g,
    /.*BLA_CANARY.*\n?/g,
    /Java_com_enclave_[A-Za-z0-9_]+_.*\n?/g,
    /Java_com_tarpit_[A-Za-z0-9_]+_.*\n?/g,
    /tarpit_[A-Za-z0-9_]+.*\n?/g,
    /shamir.*\n?/g,
    /quorum.*\n?/g,
    /halt_baddata\(\);.*\n?/g,
];
var SHADOW_STATE_PATTERNS = [
    /shadowState\s*=\s*[^;]+;/g,
    /__shadow_[A-Za-z0-9_]+\s*=\s*[^;]+;/g,
];
var HONEY_TOKEN_PATTERNS = [
    /honeyToken\s*=\s*[^;]+;/g,
    /__HONEY_[A-Za-z0-9_]+\s*=\s*[^;]+;/g,
    /PROTECTED_CANARY_CREDENTIAL.*\n?/g,
    /TRANSPORT_ENDPOINT.*\n?/g,
    /TRANSPORT_QUERY_CONFLICT.*\n?/g,
];
function stripCanaries(source) {
    if (typeof source !== "string") {
        throw new Error("source must be a string");
    }
    var cleaned = source;
    var removedCanaries = 0;
    var removedShadowStates = 0;
    var removedHoneyTokens = 0;
    // Remove entire BLA-injected function blocks first
    var blaFuncPattern = /===== (Java_com_enclave_|Java_com_tarpit_|.*tarpit_|.*shamir|.*quorum)[^\n]* =====\n.*?(?=\n===== |\Z)/gis;
    var blaMatches = cleaned.match(blaFuncPattern);
    removedCanaries += blaMatches ? blaMatches.length : 0;
    cleaned = cleaned.replace(blaFuncPattern, "");
    for (var _i = 0, CANARY_LINE_PATTERNS_1 = CANARY_LINE_PATTERNS; _i < CANARY_LINE_PATTERNS_1.length; _i++) {
        var pattern = CANARY_LINE_PATTERNS_1[_i];
        var matches = cleaned.match(pattern);
        removedCanaries += matches ? matches.length : 0;
        cleaned = cleaned.replace(pattern, "");
    }
    for (var _a = 0, SHADOW_STATE_PATTERNS_1 = SHADOW_STATE_PATTERNS; _a < SHADOW_STATE_PATTERNS_1.length; _a++) {
        var pattern = SHADOW_STATE_PATTERNS_1[_a];
        var matches = cleaned.match(pattern);
        removedShadowStates += matches ? matches.length : 0;
        cleaned = cleaned.replace(pattern, "");
    }
    for (var _b = 0, HONEY_TOKEN_PATTERNS_1 = HONEY_TOKEN_PATTERNS; _b < HONEY_TOKEN_PATTERNS_1.length; _b++) {
        var pattern = HONEY_TOKEN_PATTERNS_1[_b];
        var matches = cleaned.match(pattern);
        removedHoneyTokens += matches ? matches.length : 0;
        cleaned = cleaned.replace(pattern, "");
    }
    return {
        cleaned: cleaned,
        removedCanaries: removedCanaries,
        removedShadowStates: removedShadowStates,
        removedHoneyTokens: removedHoneyTokens,
    };
}
exports.default = stripCanaries;
