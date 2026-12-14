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
exports.normalizeScenarioValue = exports.digestNormalizedScenarioValue = exports.commitBrowserScenarioNormalization = void 0;
var canonicalDigest_js_1 = require("./canonicalDigest.js");
var browserScenarioDiffValues_js_1 = require("./browserScenarioDiffValues.js");
/** Canonically order and commit a parsed browser scenario normalization policy. */
var commitBrowserScenarioNormalization = function (input) {
    var rules = __spreadArray([], input.rules, true).map(function (rule) { return (__assign(__assign({}, rule), { artifacts: __spreadArray([], rule.artifacts, true).sort() })); })
        .sort(function (left, right) {
        return left.rule_id < right.rule_id ? -1 : left.rule_id > right.rule_id ? 1 : 0;
    });
    var commitment = {
        built_in_rules: __spreadArray([], browserScenarioDiffValues_js_1.BROWSER_SCENARIO_BUILT_IN_NORMALIZATION_RULES, true),
        rules: rules,
    };
    return __assign(__assign({}, commitment), { sha256: (0, canonicalDigest_js_1.digestCanonicalValue)(commitment, "Browser scenario") });
};
exports.commitBrowserScenarioNormalization = commitBrowserScenarioNormalization;
/** Digest one artifact after applying committed exact-literal rules, then any artifact ordering. */
var digestNormalizedScenarioValue = function (value, artifact, rules, order) {
    if (order === void 0) { order = function (normalized) { return normalized; }; }
    return (0, canonicalDigest_js_1.digestCanonicalValue)(order((0, exports.normalizeScenarioValue)(value, artifact, rules)), "Browser scenario");
};
exports.digestNormalizedScenarioValue = digestNormalizedScenarioValue;
var normalizeScenarioValue = function (value, artifact, rules) {
    if (artifact === "screenshot")
        return value;
    if (typeof value === "string")
        return rules
            .filter(function (_a) {
            var artifacts = _a.artifacts;
            return artifacts.includes(artifact);
        })
            .reduce(function (normalized, rule) {
            return normalized.split(rule.match).join(rule.replacement);
        }, value);
    if (Array.isArray(value))
        return value.map(function (item) { return (0, exports.normalizeScenarioValue)(item, artifact, rules); });
    if (typeof value !== "object" || value === null)
        return value;
    return Object.fromEntries(Object.entries(value).map(function (_a) {
        var key = _a[0], item = _a[1];
        return [
            key,
            (0, exports.normalizeScenarioValue)(item, artifact, rules),
        ];
    }));
};
exports.normalizeScenarioValue = normalizeScenarioValue;
