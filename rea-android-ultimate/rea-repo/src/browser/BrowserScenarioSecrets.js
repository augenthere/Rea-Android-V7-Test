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
exports.BrowserScenarioSecrets = void 0;
var node_crypto_1 = require("node:crypto");
var browserObservation_js_1 = require("../domain/browserObservation.js");
var REDACTION_PREFIX = "[REDACTED:";
var encodedSecretValues = function (secret) {
    return new Set([
        encodeURIComponent(secret),
        new URLSearchParams([["value", secret]]).toString().slice("value=".length),
    ]);
};
var normalizePercentEscapes = function (value) {
    if (!value.includes("%"))
        return value;
    return value.replace(/%[0-9a-f]{2}/giu, function (escape) { return escape.toLowerCase(); });
};
var secretPatterns = function (secret, spellings) {
    if (secret === "")
        return [];
    var patterns = __spreadArray([
        { text: secret, searchText: secret, percentInsensitive: false }
    ], __spreadArray([], encodedSecretValues(secret), true).map(function (text) { return ({
        text: text,
        searchText: normalizePercentEscapes(text),
        percentInsensitive: true,
    }); }), true);
    if (spellings === "text")
        patterns.push({
            text: JSON.stringify(secret).slice(1, -1),
            searchText: JSON.stringify(secret).slice(1, -1),
            percentInsensitive: false,
        });
    var seen = new Set();
    return patterns.filter(function (_a) {
        var text = _a.text, percentInsensitive = _a.percentInsensitive;
        if (text === "")
            return false;
        var key = "".concat(percentInsensitive ? "percent" : "literal", ":").concat(text);
        if (seen.has(key))
            return false;
        seen.add(key);
        return true;
    });
};
var declaredPatterns = function (values, spellings) {
    var seen = new Set();
    return __spreadArray([], values.values(), true).flatMap(function (secret) { return secretPatterns(secret, spellings); })
        .filter(function (_a) {
        var text = _a.text, percentInsensitive = _a.percentInsensitive;
        var key = "".concat(percentInsensitive ? "percent" : "literal", ":").concat(text);
        if (seen.has(key))
            return false;
        seen.add(key);
        return true;
    });
};
var secretReplacements = function (values, spellings) {
    return __spreadArray([], values, true).flatMap(function (_a) {
        var id = _a[0], secret = _a[1];
        return secretPatterns(secret, spellings).map(function (pattern) { return (__assign({ id: id }, pattern)); });
    })
        .sort(function (left, right) {
        return right.text.length - left.text.length ||
            (left.id < right.id ? -1 : left.id > right.id ? 1 : 0);
    });
};
var normalizePercentEscapesBytes = function (value) {
    if (value.indexOf(37) < 0)
        return value;
    var normalized = Buffer.from(value);
    for (var index = 0; index + 2 < normalized.length; index += 1)
        if (normalized[index] === 37 &&
            isHexByte(normalized[index + 1]) &&
            isHexByte(normalized[index + 2])) {
            normalized[index + 1] = lowercaseHexByte(normalized[index + 1]);
            normalized[index + 2] = lowercaseHexByte(normalized[index + 2]);
            index += 2;
        }
    return normalized;
};
var isHexByte = function (value) {
    return value !== undefined &&
        ((value >= 48 && value <= 57) ||
            (value >= 65 && value <= 70) ||
            (value >= 97 && value <= 102));
};
var lowercaseHexByte = function (value) {
    return value >= 65 && value <= 70 ? value + 32 : value;
};
var patternMatches = function (value, normalizedValue, pattern) {
    return (pattern.percentInsensitive ? normalizedValue : value).includes(pattern.searchText);
};
var containsSecretPattern = function (value, normalizedValue, patterns) {
    if (patterns.length === 0)
        return false;
    return patterns.some(function (pattern) {
        return patternMatches(value, normalizedValue, pattern);
    });
};
var containsSecretBytePattern = function (value, normalizedValue, needles) {
    return needles.some(function (needle) {
        return (needle.percentInsensitive ? normalizedValue : value).includes(needle.needle);
    });
};
/** Pick a marker that does not itself contain a declared secret spelling. */
var redactionMarker = function (id, patterns) {
    var _a;
    var candidates = ["".concat(REDACTION_PREFIX).concat(id, "]"), "[REDACTED]", "…", ""];
    return ((_a = candidates.find(function (candidate) {
        return patterns.every(function (pattern) {
            return !patternMatches(candidate, normalizePercentEscapes(candidate), pattern);
        });
    })) !== null && _a !== void 0 ? _a : "");
};
var replaceSecretLiterals = function (value, replacements, patterns) {
    var normalizedValue = replacements.some(function (_a) {
        var percentInsensitive = _a.percentInsensitive;
        return percentInsensitive;
    })
        ? normalizePercentEscapes(value)
        : value;
    var parts = [];
    var offset = 0;
    while (offset < value.length) {
        var next = void 0;
        for (var _i = 0, replacements_1 = replacements; _i < replacements_1.length; _i++) {
            var replacement = replacements_1[_i];
            var search = replacement.searchText;
            var view = replacement.percentInsensitive ? normalizedValue : value;
            var index = view.indexOf(search, offset);
            if (index >= 0 &&
                (next === undefined ||
                    index < next.index ||
                    (index === next.index && replacement.text.length > next.text.length)))
                next = __assign(__assign({}, replacement), { index: index });
        }
        if (next === undefined)
            break;
        var marker = redactionMarker(next.id, patterns);
        parts.push(value.slice(offset, next.index), marker);
        offset = next.index + next.text.length;
    }
    if (parts.length === 0)
        return value;
    parts.push(value.slice(offset));
    return parts.join("");
};
var secretNeedles = function (replacements, patterns) {
    return replacements.map(function (pattern) { return ({
        id: pattern.id,
        needle: Buffer.from(pattern.searchText),
        percentInsensitive: pattern.percentInsensitive,
        marker: Buffer.from(redactionMarker(pattern.id, patterns)),
    }); });
};
/** Resolved secret values kept only for one in-memory scenario session. */
var BrowserScenarioSecrets = /** @class */ (function () {
    function BrowserScenarioSecrets(values) {
        this.values = values;
        this.urlPatterns = declaredPatterns(values, "url");
        this.textPatterns = declaredPatterns(values, "text");
        this.urlReplacements = secretReplacements(values, "url");
        this.textReplacements = secretReplacements(values, "text");
        this.textNeedles = secretNeedles(this.textReplacements, this.textPatterns);
        this.redactionCostPerCharacter = 8;
        for (var _i = 0, _a = [
            [this.textReplacements, this.textPatterns],
            [this.urlReplacements, this.urlPatterns],
        ]; _i < _a.length; _i++) {
            var _b = _a[_i], replacements = _b[0], patterns = _b[1];
            for (var _c = 0, replacements_2 = replacements; _c < replacements_2.length; _c++) {
                var replacement = replacements_2[_c];
                this.redactionCostPerCharacter = Math.max(this.redactionCostPerCharacter, 8 +
                    (Buffer.byteLength(redactionMarker(replacement.id, patterns)) * 8 +
                        128) /
                        replacement.text.length);
            }
        }
    }
    BrowserScenarioSecrets.resolve = function (scenario, environment) {
        var values = new Map();
        for (var _i = 0, _a = scenario.secrets; _i < _a.length; _i++) {
            var declaration = _a[_i];
            var value = environment[declaration.environment_variable];
            if (!Object.hasOwn(environment, declaration.environment_variable) ||
                typeof value !== "string")
                return undefined;
            values.set(declaration.secret_id, value);
        }
        return new BrowserScenarioSecrets(values);
    };
    BrowserScenarioSecrets.prototype.value = function (source) {
        if (source.source === "literal")
            return source.value;
        var value = this.values.get(source.secret_id);
        if (value === undefined)
            throw new Error("Validated browser secret was not resolved");
        return value;
    };
    BrowserScenarioSecrets.prototype.url = function (destination) {
        var url = new URL(destination.url);
        for (var _i = 0, _a = destination.query; _i < _a.length; _i++) {
            var _b = _a[_i], name_1 = _b.name, value = _b.value;
            url.searchParams.append(name_1, this.value(value));
        }
        return url.href;
    };
    /** Conservative preflight for output expansion and per-match part arrays.
     * Callers measuring untrusted observations must reserve this cost before
     * invoking redaction. A one-byte secret can otherwise expand every byte.
     */
    BrowserScenarioSecrets.prototype.redactionAllocationCost = function (length) {
        return Math.ceil(length * this.redactionCostPerCharacter);
    };
    BrowserScenarioSecrets.prototype.redact = function (value) {
        var patterns = this.textPatterns;
        if (patterns.length === 0)
            return value;
        var output = replaceSecretLiterals(value, this.textReplacements, patterns);
        return containsSecretPattern(output, normalizePercentEscapes(output), patterns)
            ? ""
            : output;
    };
    /** Replace declared UTF-8, URI/form, and JSON-escaped secret spellings. */
    BrowserScenarioSecrets.prototype.redactBytes = function (value) {
        var patterns = this.textPatterns;
        if (patterns.length === 0)
            return value;
        var candidates = this.textNeedles;
        var hasPercentPatterns = candidates.some(function (_a) {
            var percentInsensitive = _a.percentInsensitive;
            return percentInsensitive;
        });
        var normalizedValue = hasPercentPatterns && value.indexOf(37) >= 0
            ? normalizePercentEscapesBytes(value)
            : value;
        var sortedCandidates = candidates
            .map(function (candidate) { return (__assign(__assign({}, candidate), { index: (candidate.percentInsensitive ? normalizedValue : value).indexOf(candidate.needle) })); })
            .sort(function (left, right) {
            return right.needle.length - left.needle.length ||
                (left.id < right.id ? -1 : left.id > right.id ? 1 : 0);
        });
        var parts = [];
        var offset = 0;
        while (true) {
            var next = void 0;
            for (var _i = 0, sortedCandidates_1 = sortedCandidates; _i < sortedCandidates_1.length; _i++) {
                var candidate = sortedCandidates_1[_i];
                if (candidate.index >= 0 && candidate.index < offset)
                    candidate.index = (candidate.percentInsensitive ? normalizedValue : value).indexOf(candidate.needle, offset);
                if (candidate.index >= 0 &&
                    (next === undefined ||
                        candidate.index < next.index ||
                        (candidate.index === next.index &&
                            candidate.needle.length > next.needle.length)))
                    next = candidate;
            }
            if (next === undefined)
                break;
            parts.push(value.subarray(offset, next.index), next.marker);
            offset = next.index + next.needle.length;
        }
        if (parts.length === 0)
            return value;
        parts.push(value.subarray(offset));
        var redacted = Buffer.concat(parts);
        var normalizedRedacted = hasPercentPatterns && redacted.indexOf(37) >= 0
            ? normalizePercentEscapesBytes(redacted)
            : redacted;
        return containsSecretBytePattern(redacted, normalizedRedacted, candidates)
            ? Buffer.alloc(0)
            : redacted;
    };
    /** Remove only declared secret values from one URL and report that action. */
    BrowserScenarioSecrets.prototype.sanitizeUrl = function (value) {
        var patterns = this.urlPatterns;
        if (patterns.length === 0)
            return (0, browserObservation_js_1.sanitizeBrowserUrl)(value);
        var output = replaceSecretLiterals(value, this.urlReplacements, patterns);
        if (containsSecretPattern(output, normalizePercentEscapes(output), patterns))
            return {
                url: "",
                origin: null,
                query_parameter_names: [],
                redacted: true,
            };
        var sanitized = (0, browserObservation_js_1.sanitizeBrowserUrl)(output);
        return __assign(__assign({}, sanitized), { redacted: sanitized.redacted || output !== value });
    };
    BrowserScenarioSecrets.prototype.fingerprint = function (value) {
        var patterns = this.textPatterns;
        if (patterns.length > 0 &&
            containsSecretPattern(value, normalizePercentEscapes(value), patterns))
            return { value_state: "redacted-secret", value_sha256: null };
        return {
            value_state: "hashed",
            value_sha256: (0, node_crypto_1.createHash)("sha256").update(value).digest("hex"),
        };
    };
    return BrowserScenarioSecrets;
}());
exports.BrowserScenarioSecrets = BrowserScenarioSecrets;
