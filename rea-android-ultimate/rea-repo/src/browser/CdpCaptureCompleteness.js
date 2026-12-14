"use strict";
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _CdpCaptureCompleteness_initialAttachLimited, _CdpCaptureCompleteness_policyFiltered, _CdpCaptureCompleteness_attachLimited, _CdpCaptureCompleteness_truncated, _CdpCaptureCompleteness_unavailable, _CdpCaptureCompleteness_excluded, _CdpCaptureCompleteness_dropped;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpCaptureCompleteness = void 0;
var browserCompleteness_js_1 = require("../domain/browserCompleteness.js");
var EVENT_SECTIONS = {
    scripts: "scripts",
    network_requests: "network_requests",
    console_events: "console_events",
    websocket_connections: "websocket_connections",
    websocket_frames: "websocket_frames",
    webmcp_tools: "webmcp_tools",
    timeline_events: "timeline",
};
var POLICY_REASONS = new Set([
    "disallowed_origin",
    "unsupported_url",
    "unattributed_origin",
    "not_approved",
    "out_of_target_scope",
]);
/** Mutable adapter ledger projected into immutable, canonical completeness v2. */
var CdpCaptureCompleteness = /** @class */ (function () {
    function CdpCaptureCompleteness(initialAttachLimited) {
        if (initialAttachLimited === void 0) { initialAttachLimited = []; }
        _CdpCaptureCompleteness_initialAttachLimited.set(this, void 0);
        _CdpCaptureCompleteness_policyFiltered.set(this, new Set());
        _CdpCaptureCompleteness_attachLimited.set(this, new Set());
        _CdpCaptureCompleteness_truncated.set(this, new Set());
        _CdpCaptureCompleteness_unavailable.set(this, new Set());
        _CdpCaptureCompleteness_excluded.set(this, new Map());
        _CdpCaptureCompleteness_dropped.set(this, emptyDropped());
        __classPrivateFieldSet(this, _CdpCaptureCompleteness_initialAttachLimited, __spreadArray([], initialAttachLimited, true), "f");
        this.reset();
    }
    CdpCaptureCompleteness.prototype.reset = function () {
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_policyFiltered, "f").clear();
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_attachLimited, "f").clear();
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_truncated, "f").clear();
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_unavailable, "f").clear();
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_excluded, "f").clear();
        Object.assign(__classPrivateFieldGet(this, _CdpCaptureCompleteness_dropped, "f"), emptyDropped());
        for (var _i = 0, _a = __classPrivateFieldGet(this, _CdpCaptureCompleteness_initialAttachLimited, "f"); _i < _a.length; _i++) {
            var section = _a[_i];
            __classPrivateFieldGet(this, _CdpCaptureCompleteness_attachLimited, "f").add(section);
        }
    };
    CdpCaptureCompleteness.prototype.exclude = function (section, reason, count) {
        var _a;
        if (count === void 0) { count = 1; }
        if (POLICY_REASONS.has(reason))
            __classPrivateFieldGet(this, _CdpCaptureCompleteness_policyFiltered, "f").add(section);
        if (reason === "provider_unavailable" ||
            reason === "invalid_protocol_value")
            __classPrivateFieldGet(this, _CdpCaptureCompleteness_unavailable, "f").add(section);
        if (reason === "resource_budget_exhausted")
            __classPrivateFieldGet(this, _CdpCaptureCompleteness_truncated, "f").add(section);
        var key = "".concat(section, "\0").concat(reason);
        var existing = __classPrivateFieldGet(this, _CdpCaptureCompleteness_excluded, "f").get(key);
        var combined = count === null || (existing === null || existing === void 0 ? void 0 : existing.count) === null
            ? null
            : ((_a = existing === null || existing === void 0 ? void 0 : existing.count) !== null && _a !== void 0 ? _a : 0) + count;
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_excluded, "f").set(key, { section: section, reason: reason, count: combined });
    };
    CdpCaptureCompleteness.prototype.attachLimited = function (section) {
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_attachLimited, "f").add(section);
    };
    CdpCaptureCompleteness.prototype.unavailable = function (section) {
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_unavailable, "f").add(section);
        this.exclude(section, "provider_unavailable", null);
    };
    CdpCaptureCompleteness.prototype.truncate = function (section) {
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_truncated, "f").add(section);
    };
    CdpCaptureCompleteness.prototype.drop = function (kind, count) {
        if (count === void 0) { count = 1; }
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_dropped, "f")[kind] += count;
        __classPrivateFieldGet(this, _CdpCaptureCompleteness_truncated, "f").add(EVENT_SECTIONS[kind]);
    };
    Object.defineProperty(CdpCaptureCompleteness.prototype, "droppedTotal", {
        get: function () {
            return Object.values(__classPrivateFieldGet(this, _CdpCaptureCompleteness_dropped, "f")).reduce(function (sum, count) { return sum + count; }, 0);
        },
        enumerable: false,
        configurable: true
    });
    CdpCaptureCompleteness.prototype.snapshot = function () {
        return (0, browserCompleteness_js_1.classifyBrowserCompleteness)({
            policyFilteredSections: __classPrivateFieldGet(this, _CdpCaptureCompleteness_policyFiltered, "f"),
            attachLimitedSections: __classPrivateFieldGet(this, _CdpCaptureCompleteness_attachLimited, "f"),
            truncatedSections: __classPrivateFieldGet(this, _CdpCaptureCompleteness_truncated, "f"),
            unavailableSections: __classPrivateFieldGet(this, _CdpCaptureCompleteness_unavailable, "f"),
            excluded: __spreadArray([], __classPrivateFieldGet(this, _CdpCaptureCompleteness_excluded, "f").values(), true),
            droppedEvents: __classPrivateFieldGet(this, _CdpCaptureCompleteness_dropped, "f"),
        });
    };
    return CdpCaptureCompleteness;
}());
exports.CdpCaptureCompleteness = CdpCaptureCompleteness;
_CdpCaptureCompleteness_initialAttachLimited = new WeakMap(), _CdpCaptureCompleteness_policyFiltered = new WeakMap(), _CdpCaptureCompleteness_attachLimited = new WeakMap(), _CdpCaptureCompleteness_truncated = new WeakMap(), _CdpCaptureCompleteness_unavailable = new WeakMap(), _CdpCaptureCompleteness_excluded = new WeakMap(), _CdpCaptureCompleteness_dropped = new WeakMap();
var emptyDropped = function () { return ({
    scripts: 0,
    network_requests: 0,
    console_events: 0,
    websocket_connections: 0,
    websocket_frames: 0,
    webmcp_tools: 0,
    timeline_events: 0,
}); };
