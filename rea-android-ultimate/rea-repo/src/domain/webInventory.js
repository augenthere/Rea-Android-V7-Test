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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.stableWebScriptKey = exports.reconcileCapturedWebScript = exports.reconcileWebScript = exports.stableWebResources = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
/** Assign deterministic identities to a bounded resource inventory. */
var stableWebResources = function (resources) {
    var keyed = resources.map(function (resource) { return (__assign(__assign({}, resource), { resource_key: "res_".concat(digest(resource)) })); });
    return __spreadArray([], new Map(keyed.map(function (resource) { return [resource.resource_key, resource]; })).values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.resource_key, right.resource_key) ||
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.url, right.url);
    });
};
exports.stableWebResources = stableWebResources;
/** Reconcile one script with resource-tree observations without fuzzy matching. */
var reconcileWebScript = function (script, resources) {
    var _a, _b;
    var candidates = resources.filter(function (resource) { return resource.url === script.url; });
    if (candidates.length === 1)
        return { status: "exact", resource_key: (_b = (_a = candidates[0]) === null || _a === void 0 ? void 0 : _a.resource_key) !== null && _b !== void 0 ? _b : "" };
    if (candidates.length > 1)
        return {
            status: "ambiguous",
            candidate_resource_keys: uniqueResourceKeys(candidates),
        };
    return { status: "unmatched", reason: "no_exact_sanitized_url" };
};
exports.reconcileWebScript = reconcileWebScript;
/** Prefer exact transient raw-URL matching, then report sanitized ambiguity. */
var reconcileCapturedWebScript = function (script, rawResources, resources) {
    var exact = rawResources.filter(function (resource) { return resource.rawUrl === script.rawUrl; });
    if (exact.length === 1) {
        var resource = exact[0];
        if (resource !== undefined) {
            var _rawUrl = resource.rawUrl, publicResource = __rest(resource, ["rawUrl"]);
            var stable = (0, exports.stableWebResources)([publicResource])[0];
            if (stable !== undefined)
                return { status: "exact", resource_key: stable.resource_key };
        }
    }
    var candidates = resources.filter(function (resource) { return resource.url === script.url; });
    if (candidates.length > 0)
        return {
            status: "ambiguous",
            candidate_resource_keys: uniqueResourceKeys(candidates),
        };
    return { status: "unmatched", reason: "no_exact_sanitized_url" };
};
exports.reconcileCapturedWebScript = reconcileCapturedWebScript;
/** Stable script identity excludes target IDs, CDP script IDs, and timestamps. */
var stableWebScriptKey = function (script) {
    return "scr_".concat(digest({
        url: script.url,
        cdp_hash: script.cdp_hash,
        length: script.length,
        is_module: script.is_module,
        language: script.language,
        source_map_url: script.source_map_url,
    }));
};
exports.stableWebScriptKey = stableWebScriptKey;
var uniqueResourceKeys = function (resources) {
    return __spreadArray([], new Set(resources.map(function (_a) {
        var resource_key = _a.resource_key;
        return resource_key;
    })), true).sort();
};
var digest = function (value) {
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("Web inventory value is not canonical JSON");
    return (0, node_crypto_1.createHash)("sha256").update(encoded).digest("hex");
};
