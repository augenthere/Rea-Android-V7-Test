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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _WebNetworkApiSurfaceAccumulator_instances, _WebNetworkApiSurfaceAccumulator_buckets, _WebNetworkApiSurfaceAccumulator_groups, _WebNetworkApiSurfaceAccumulator_excluded, _WebNetworkApiSurfaceAccumulator_limitations, _WebNetworkApiSurfaceAccumulator_unavailableResponse, _WebNetworkApiSurfaceAccumulator_retainedBytes, _WebNetworkApiSurfaceAccumulator_temporaryBytes, _WebNetworkApiSurfaceAccumulator_retain, _WebNetworkApiSurfaceAccumulator_temporary, _WebNetworkApiSurfaceAccumulator_overBudget, _WebNetworkApiSurfaceAccumulator_exclude, _WebNetworkApiSurfaceAccumulator_route, _WebNetworkApiSurfaceAccumulator_queryNames, _WebNetworkApiSurfaceAccumulator_append;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebNetworkApiSurfaceAccumulator = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var recordedTransportUrl_js_1 = require("../recordedTransportUrl.js");
var result_js_1 = require("../result.js");
var analysisViewDataAdmission_js_1 = require("./analysisViewDataAdmission.js");
var webNetworkCapture_js_1 = require("../webNetworkCapture.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var requestSchema = zod_1.z.object({
    request: zod_1.z.object({ url: zod_1.z.unknown(), method: zod_1.z.unknown() }),
});
var responseSchema = zod_1.z.object({
    response: zod_1.z.object({
        status: zod_1.z.unknown().optional(),
        content: zod_1.z.unknown().optional(),
    }),
});
var contentSchema = zod_1.z.object({ mimeType: zod_1.z.unknown().optional() });
var MEDIA_TYPE_ESSENCE = /^[A-Za-z0-9!#$%&'*+.^_`|~-]+\/[A-Za-z0-9!#$%&'*+.^_`|~-]+$/u;
var mediaTypeEssence = function (reported) {
    var separator = reported.indexOf(";");
    var start = 0;
    var end = separator < 0 ? reported.length : separator;
    // HTTP OWS is SP/HTAB. Scan from both ends so malformed internal runs of
    // whitespace cannot cause repeated trailing-regex searches.
    while (start < end && (reported[start] === " " || reported[start] === "\t"))
        start += 1;
    while (end > start &&
        (reported[end - 1] === " " || reported[end - 1] === "\t"))
        end -= 1;
    var essence = reported.slice(start, end);
    // Validate ASCII tokens before case folding can turn Unicode into ASCII.
    return MEDIA_TYPE_ESSENCE.test(essence) ? essence.toLowerCase() : null;
};
// Conservative representation allowances, not an enforced V8 heap limit.
// Fixed charges include the accumulator, bucket/set entries, array growth and
// page/schema projection. Text includes UTF-16 storage and two worst-case JSON
// encodings (transport text and UTF-8 bytes); no serialization is needed to count.
var GROUP_BYTES = 2048;
var SEGMENT_BYTES = 1024;
var ENTRY_BYTES = 128;
var RECORD_SCRATCH_BYTES = 512;
var SEGMENT_SCRATCH_BYTES = 512;
var CAPTURE_CONTAINER_BYTES = 512;
var textBytes = function (length) { return 32 + length * 14; };
var segmentRule = function (value) {
    if (/^[0-9]+$/u.test(value))
        return "numeric";
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu.test(value))
        return "uuid";
    if (/^[0-9a-f]{32,}$/iu.test(value))
        return "hex";
    if (/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/u.test(value)) {
        var date = new Date("".concat(value, "T00:00:00.000Z"));
        if (Number.isFinite(date.getTime()) &&
            date.toISOString().slice(0, 10) === value)
            return "iso-date";
    }
    return null;
};
/** Own group identity, deduplication and admission for the entire projection. */
var WebNetworkApiSurfaceAccumulator = /** @class */ (function () {
    function WebNetworkApiSurfaceAccumulator(maximumBytes, includeQueryParameterNames) {
        if (maximumBytes === void 0) { maximumBytes = webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.outputBytes; }
        if (includeQueryParameterNames === void 0) { includeQueryParameterNames = false; }
        _WebNetworkApiSurfaceAccumulator_instances.add(this);
        this.maximumBytes = maximumBytes;
        this.includeQueryParameterNames = includeQueryParameterNames;
        _WebNetworkApiSurfaceAccumulator_buckets.set(this, new Map());
        _WebNetworkApiSurfaceAccumulator_groups.set(this, []);
        _WebNetworkApiSurfaceAccumulator_excluded.set(this, []);
        _WebNetworkApiSurfaceAccumulator_limitations.set(this, new Set());
        _WebNetworkApiSurfaceAccumulator_unavailableResponse.set(this, false);
        _WebNetworkApiSurfaceAccumulator_retainedBytes.set(this, 0);
        _WebNetworkApiSurfaceAccumulator_temporaryBytes.set(this, 0);
    }
    /** Reserve schema output and validation scratch while the borrowed parent stays live. */
    WebNetworkApiSurfaceAccumulator.prototype.admitCaptureClone = function (value) {
        var _this = this;
        return (0, analysisViewDataAdmission_js_1.admitAnalysisViewData)(value, false, function (bytes) {
            return __classPrivateFieldGet(_this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_retain).call(_this, bytes) ? (0, result_js_1.ok)(undefined) : __classPrivateFieldGet(_this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_overBudget).call(_this);
        });
    };
    /** Admit the complete portable envelope before cloning or authenticating it. */
    WebNetworkApiSurfaceAccumulator.prototype.admitInlineEvidence = function (value) {
        var _this = this;
        return (0, analysisViewDataAdmission_js_1.admitAnalysisViewData)(value, true, function (bytes) {
            return __classPrivateFieldGet(_this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_retain).call(_this, bytes) ? (0, result_js_1.ok)(undefined) : __classPrivateFieldGet(_this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_overBudget).call(_this);
        });
    };
    WebNetworkApiSurfaceAccumulator.prototype.addLimitations = function (limitations) {
        for (var _i = 0, limitations_1 = limitations; _i < limitations_1.length; _i++) {
            var limitation = limitations_1[_i];
            if (__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_limitations, "f").has(limitation))
                continue;
            if (!__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_retain).call(this, ENTRY_BYTES + textBytes(limitation.length)))
                return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_overBudget).call(this);
            __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_limitations, "f").add(limitation);
        }
        return (0, result_js_1.ok)(undefined);
    };
    WebNetworkApiSurfaceAccumulator.prototype.add = function (record) {
        var limitations = this.addLimitations(record.limitations);
        if (!limitations.ok)
            return limitations;
        var request = requestSchema.safeParse(record.reported);
        if (!request.success)
            return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_exclude).call(this, record.ordinal, "request-unavailable");
        var _a = request.data.request, url = _a.url, method = _a.method;
        if (url === null)
            return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_exclude).call(this, record.ordinal, "url-redacted");
        if (typeof url !== "string")
            return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_exclude).call(this, record.ordinal, "url-unparseable");
        // Admission precedes URL parsing, text normalization and path materialization.
        if (!__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_temporary).call(this, RECORD_SCRATCH_BYTES + textBytes(url.length)))
            return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_overBudget).call(this);
        try {
            var parsed = (0, recordedTransportUrl_js_1.parseRecordedTransportUrl)(url, {
                includeQuery: this.includeQueryParameterNames,
            });
            if (parsed.origin === null)
                return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_exclude).call(this, record.ordinal, "url-unparseable");
            if (typeof method !== "string" || method.length === 0)
                return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_exclude).call(this, record.ordinal, "method-unavailable");
            if (parsed.path === null)
                return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_exclude).call(this, record.ordinal, "url-unparseable");
            var response = responseSchema.safeParse(record.reported);
            var status_1 = response.success
                ? response.data.response.status
                : undefined;
            var content = contentSchema.safeParse(response.success ? response.data.response.content : undefined);
            var mime = content.success ? content.data.mimeType : undefined;
            var rawMime = typeof mime === "string" ? mime : "";
            if (!__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_temporary).call(this, textBytes(rawMime.length)))
                return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_overBudget).call(this);
            var route = __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_route).call(this, parsed.path);
            if (!route.ok)
                return route;
            var queryNames = __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_queryNames).call(this, parsed.query);
            if (!queryNames.ok)
                return queryNames;
            return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_append).call(this, record.ordinal, method, parsed.origin, route.value, typeof status_1 === "number" && status_1 !== 0 ? status_1 : null, mediaTypeEssence(rawMime), queryNames.value);
        }
        finally {
            // Per-record strings and descriptors never become cumulative scratch.
            __classPrivateFieldSet(this, _WebNetworkApiSurfaceAccumulator_temporaryBytes, 0, "f");
        }
    };
    WebNetworkApiSurfaceAccumulator.prototype.page = function (offset, limit) {
        __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_groups, "f").sort(function (a, b) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(a.origin, b.origin) ||
                (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(a.path_template, b.path_template) ||
                (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(a.method, b.method);
        });
        var groups = __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_groups, "f")
            .slice(offset, offset + limit)
            .map(function (group) { return (__assign(__assign({ method: group.method, origin: group.origin, path_template: group.path_template, templated_segments: group.segments.map(function (segment) { return ({
                segment_index: segment.segment_index,
                rule: segment.rule,
                basis: "inferred",
                observed_values: __spreadArray([], segment.values, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
            }); }), record_ordinals: __spreadArray([], group.ordinals, true), statuses: __spreadArray([], group.statuses, true).sort(function (a, b) { return a - b; }), content_types: __spreadArray([], group.contentTypes, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints) }, (group.queryNames === undefined
            ? {}
            : {
                query_parameter_names: __spreadArray([], group.queryNames, true).sort(function (_a, _b) {
                    var a = _a[0];
                    var b = _b[0];
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(a, b);
                })
                    .map(function (_a) {
                    var name = _a[0], record_ordinals = _a[1];
                    return ({
                        name: name,
                        record_ordinals: __spreadArray([], record_ordinals, true),
                    });
                }),
            })), { flags: __spreadArray(__spreadArray(__spreadArray([], (group.ordinals.length === 1 ? ["single-sample"] : []), true), (group.statuses.size > 1 ? ["mixed-statuses"] : []), true), (group.contentTypes.size > 1
                ? ["mixed-content-types"]
                : []), true) })); });
        return {
            coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(offset, groups.length, __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_groups, "f").length),
            groups: groups,
            templated_groups: __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_groups, "f").reduce(function (count, group) { return count + (group.segments.length > 0 ? 1 : 0); }, 0),
            excluded_records: __spreadArray([], __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_excluded, "f"), true),
            limitations: __spreadArray([], __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_limitations, "f"), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
            unknowns: __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_unavailableResponse, "f")
                ? [
                    "Some retained records have unavailable status or content type values.",
                ]
                : [],
        };
    };
    return WebNetworkApiSurfaceAccumulator;
}());
exports.WebNetworkApiSurfaceAccumulator = WebNetworkApiSurfaceAccumulator;
_WebNetworkApiSurfaceAccumulator_buckets = new WeakMap(), _WebNetworkApiSurfaceAccumulator_groups = new WeakMap(), _WebNetworkApiSurfaceAccumulator_excluded = new WeakMap(), _WebNetworkApiSurfaceAccumulator_limitations = new WeakMap(), _WebNetworkApiSurfaceAccumulator_unavailableResponse = new WeakMap(), _WebNetworkApiSurfaceAccumulator_retainedBytes = new WeakMap(), _WebNetworkApiSurfaceAccumulator_temporaryBytes = new WeakMap(), _WebNetworkApiSurfaceAccumulator_instances = new WeakSet(), _WebNetworkApiSurfaceAccumulator_retain = function _WebNetworkApiSurfaceAccumulator_retain(bytes) {
    if (__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_retainedBytes, "f") + __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_temporaryBytes, "f") + bytes > this.maximumBytes)
        return false;
    __classPrivateFieldSet(this, _WebNetworkApiSurfaceAccumulator_retainedBytes, __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_retainedBytes, "f") + bytes, "f");
    return true;
}, _WebNetworkApiSurfaceAccumulator_temporary = function _WebNetworkApiSurfaceAccumulator_temporary(bytes) {
    if (__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_retainedBytes, "f") + __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_temporaryBytes, "f") + bytes > this.maximumBytes)
        return false;
    __classPrivateFieldSet(this, _WebNetworkApiSurfaceAccumulator_temporaryBytes, __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_temporaryBytes, "f") + bytes, "f");
    return true;
}, _WebNetworkApiSurfaceAccumulator_overBudget = function _WebNetworkApiSurfaceAccumulator_overBudget() {
    return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_analysis_view", "memory", "API-surface retained state and temporary work exceed the projection representation budget.", { output_bytes: this.maximumBytes }));
}, _WebNetworkApiSurfaceAccumulator_exclude = function _WebNetworkApiSurfaceAccumulator_exclude(ordinal, reason) {
    if (!__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_retain).call(this, ENTRY_BYTES + RECORD_SCRATCH_BYTES))
        return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_overBudget).call(this);
    __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_excluded, "f").push({ ordinal: ordinal, reason: reason });
    return (0, result_js_1.ok)(undefined);
}, _WebNetworkApiSurfaceAccumulator_route = function _WebNetworkApiSurfaceAccumulator_route(path) {
    var segments = [];
    var parts = [];
    var rules = [];
    var templateLength = path.length;
    var rulesLength = 0;
    var copied = 0;
    var index = 0;
    var start = 1;
    for (;;) {
        var slash = path.indexOf("/", start);
        var end = slash < 0 ? path.length : slash;
        var value = path.slice(start, end);
        var rule = segmentRule(value);
        if (rule !== null) {
            if (!__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_temporary).call(this, SEGMENT_SCRATCH_BYTES))
                return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_overBudget).call(this);
            var placeholder = "{".concat(rule, "}");
            var identity = "".concat(index, ":").concat(rule, ";");
            segments.push({ segment_index: index, rule: rule, value: value });
            parts.push(path.slice(copied, start), placeholder);
            rules.push(identity);
            templateLength += placeholder.length - value.length;
            rulesLength += identity.length;
            copied = end;
        }
        if (slash < 0)
            break;
        start = slash + 1;
        index += 1;
    }
    if (segments.length === 0)
        return (0, result_js_1.ok)({ template: path, rules: "", segments: segments });
    if (!__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_temporary).call(this, textBytes(templateLength) + textBytes(rulesLength)))
        return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_overBudget).call(this);
    parts.push(path.slice(copied));
    return (0, result_js_1.ok)({ template: parts.join(""), rules: rules.join(""), segments: segments });
}, _WebNetworkApiSurfaceAccumulator_queryNames = function _WebNetworkApiSurfaceAccumulator_queryNames(query) {
    if (query === undefined)
        return (0, result_js_1.ok)(undefined);
    // Reserve form-parser tuples, decoded strings, the iterator and the name
    // set before URLSearchParams materializes them. Delimiter count is an upper
    // bound: empty query pairs are ignored by the WHATWG parser.
    var pairs = query.length > 1 ? 1 : 0;
    for (var _i = 0, query_1 = query; _i < query_1.length; _i++) {
        var character = query_1[_i];
        if (character === "&")
            pairs += 1;
    }
    if (!__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_temporary).call(this, RECORD_SCRATCH_BYTES +
        textBytes(query.length) +
        pairs * ENTRY_BYTES * 4))
        return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_overBudget).call(this);
    return (0, result_js_1.ok)(new Set((0, recordedTransportUrl_js_1.parseUrlQueryParameterNames)(query)));
}, _WebNetworkApiSurfaceAccumulator_append = function _WebNetworkApiSurfaceAccumulator_append(ordinal, method, origin, route, status, mime, queryNames) {
    var _a, _b, _c, _d, _e, _f, _g;
    var group = (_c = (_b = (_a = __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_buckets, "f")
        .get(method)) === null || _a === void 0 ? void 0 : _a.get(origin)) === null || _b === void 0 ? void 0 : _b.get(route.template)) === null || _c === void 0 ? void 0 : _c.get(route.rules);
    var bytes = ENTRY_BYTES; // One retained record ordinal, including page output.
    if (group === undefined) {
        bytes +=
            GROUP_BYTES +
                textBytes(method.length) +
                textBytes(origin.length) +
                textBytes(route.template.length) +
                textBytes(route.rules.length);
        for (var _i = 0, _h = route.segments; _i < _h.length; _i++) {
            var segment = _h[_i];
            bytes += SEGMENT_BYTES + ENTRY_BYTES + textBytes(segment.value.length);
        }
    }
    else {
        for (var _j = 0, _k = route.segments.entries(); _j < _k.length; _j++) {
            var _l = _k[_j], index = _l[0], segment = _l[1];
            if (!group.segments[index].values.has(segment.value))
                bytes += ENTRY_BYTES + textBytes(segment.value.length);
        }
    }
    if (status !== null && !(group === null || group === void 0 ? void 0 : group.statuses.has(status)))
        bytes += ENTRY_BYTES;
    if (mime !== null && !(group === null || group === void 0 ? void 0 : group.contentTypes.has(mime)))
        bytes += ENTRY_BYTES + textBytes(mime.length);
    if (queryNames !== undefined) {
        if (group === undefined)
            bytes += CAPTURE_CONTAINER_BYTES;
        for (var _m = 0, queryNames_1 = queryNames; _m < queryNames_1.length; _m++) {
            var name_1 = queryNames_1[_m];
            bytes += ENTRY_BYTES; // This name's source ordinal, once per record.
            if (!((_d = group === null || group === void 0 ? void 0 : group.queryNames) === null || _d === void 0 ? void 0 : _d.has(name_1)))
                bytes += ENTRY_BYTES + textBytes(name_1.length);
        }
    }
    // Reserve the whole mutation while route scratch is still live. No sets,
    // map entries, arrays or new observed values are retained before admission.
    if (!__classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_retain).call(this, bytes))
        return __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_instances, "m", _WebNetworkApiSurfaceAccumulator_overBudget).call(this);
    if (group === undefined) {
        group = __assign({ method: method, origin: origin, path_template: route.template, segments: route.segments.map(function (segment) { return ({
                segment_index: segment.segment_index,
                rule: segment.rule,
                values: new Set([segment.value]),
            }); }), ordinals: [], statuses: new Set(), contentTypes: new Set() }, (queryNames === undefined ? {} : { queryNames: new Map() }));
        var byOrigin = (_e = __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_buckets, "f").get(method)) !== null && _e !== void 0 ? _e : new Map();
        __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_buckets, "f").set(method, byOrigin);
        var byTemplate = (_f = byOrigin.get(origin)) !== null && _f !== void 0 ? _f : new Map();
        byOrigin.set(origin, byTemplate);
        var byRule = (_g = byTemplate.get(route.template)) !== null && _g !== void 0 ? _g : new Map();
        byTemplate.set(route.template, byRule);
        byRule.set(route.rules, group);
        __classPrivateFieldGet(this, _WebNetworkApiSurfaceAccumulator_groups, "f").push(group);
    }
    else {
        for (var _o = 0, _p = route.segments.entries(); _o < _p.length; _o++) {
            var _q = _p[_o], index = _q[0], segment = _q[1];
            group.segments[index].values.add(segment.value);
        }
    }
    group.ordinals.push(ordinal);
    if (status === null || mime === null)
        __classPrivateFieldSet(this, _WebNetworkApiSurfaceAccumulator_unavailableResponse, true, "f");
    if (status !== null)
        group.statuses.add(status);
    if (mime !== null)
        group.contentTypes.add(mime);
    if (queryNames !== undefined && group.queryNames !== undefined) {
        for (var _r = 0, queryNames_2 = queryNames; _r < queryNames_2.length; _r++) {
            var name_2 = queryNames_2[_r];
            var ordinals = group.queryNames.get(name_2);
            if (ordinals === undefined)
                group.queryNames.set(name_2, [ordinal]);
            else
                ordinals.push(ordinal);
        }
    }
    return (0, result_js_1.ok)(undefined);
};
