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
exports.projectWebNetworkCaptureView = exports.captureSummarySchema = exports.captureViewItemsSchema = exports.captureViewRequestSchema = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var inputIssueProjection_js_1 = require("../inputIssueProjection.js");
var result_js_1 = require("../result.js");
var webNetworkCapture_js_1 = require("../webNetworkCapture.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var qlogCaptureView_js_1 = require("./qlogCaptureView.js");
/** Offsets page the parent's retained record order, preserving producer ordinals. */
exports.captureViewRequestSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("capture"),
    detail: zod_1.z.enum(["preview", "complete"]).default("preview"),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
});
var previewSchema = webNetworkCapture_js_1.webNetworkCaptureRecordSchema.extend({
    binary_fields: zod_1.z.array(webNetworkCapture_js_1.webNetworkCaptureBinaryDescriptorSchema),
});
exports.captureViewItemsSchema = zod_1.z.array(zod_1.z.union([webNetworkCapture_js_1.webNetworkCaptureRecordSchema, previewSchema]));
/** Count/identity overview; bodies and the archive member inventory stay in the parent. */
exports.captureSummarySchema = zod_1.z.strictObject({
    artifact: webNetworkCapture_js_1.webNetworkCaptureArtifactSchema,
    decoder: webNetworkCapture_js_1.webNetworkCaptureDecoderSchema,
    format: zod_1.z.enum(webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_FORMATS),
    total_records: zod_1.z.number().int().nonnegative(),
    retained_records: zod_1.z.number().int().nonnegative(),
    runtime_attribution: zod_1.z.literal("unknown"),
    qlog: qlogCaptureView_js_1.qlogSummarySchema.optional(),
});
var object = function (value) {
    return value !== null && typeof value === "object" && !Array.isArray(value)
        ? value
        : null;
};
var HEADLINE_FIELDS = [
    "method",
    "url",
    "httpVersion",
    "http_version",
    "status",
    "statusText",
    "reason",
];
// Native mitmproxy flows report the request target in parts and the status
// as status_code. They are previewed only for mitmproxy records and only when
// each value has its field's well-formed shape, which also bounds the
// serialized size of every record (at most ~4 KiB for an escape-heavy path).
// The path must be origin or asterisk form without control characters and
// without any "@": native redaction misses absolute and ambiguous spellings,
// and URL parsing can fail before it recognises their userinfo, so a preview
// fails closed on the marker every userinfo needs. Host and authority never
// carry a userinfo marker either.
// Target fields come only from the request and the status only from the
// response, and integer slots require the producer's own integer type.
// Excluded values stay in complete record pages.
var MITMPROXY_HEADLINE_FIELDS = {
    request: ["scheme", "host", "port", "authority", "path"],
    response: ["status_code"],
};
var MITMPROXY_PATH_MAX_LENGTH = 2 * 1024;
var integerIn = function (value, min, max) {
    return typeof value === "number" &&
        Number.isInteger(value) &&
        value >= min &&
        value <= max;
};
/** True when a code unit is C0, DEL or (optionally) a space. */
var hasControl = function (value, includeSpace) {
    for (var index = 0; index < value.length; index += 1) {
        var code = value.charCodeAt(index);
        if (code < 0x20 || code === 0x7f || (includeSpace && code === 0x20))
            return true;
    }
    return false;
};
// An unpaired surrogate has no UTF-8 form, so no producer reported it as text.
var LONE_SURROGATE = /\p{Cs}/u;
var hostLike = function (value, maxLength) {
    return typeof value === "string" &&
        value.length <= maxLength &&
        !hasControl(value, true) &&
        !/[@/\\]/u.test(value) &&
        !LONE_SURROGATE.test(value);
};
var MITMPROXY_INTEGER_FIELDS = new Set(["port", "status_code"]);
/** Retained native producer bytes whose content, length and digest are all the text's UTF-8. */
var describesText = function (descriptor, text) {
    if (descriptor.representation !== "producer-bytes" ||
        descriptor.state !== "retained")
        return false;
    // An unpaired surrogate has no UTF-8 form; Buffer.from would invent
    // replacement-character bytes that no producer value could have had.
    var utf8 = Buffer.from(text, "utf8");
    return (utf8.toString("utf8") === text &&
        descriptor.bytes === utf8.length &&
        descriptor.content_base64 === utf8.toString("base64") &&
        descriptor.sha256 === (0, node_crypto_1.createHash)("sha256").update(utf8).digest("hex"));
};
/**
 * Integer slots need exactly one integer sidecar whose literal is the value's
 * canonical decimal, and no byte descriptor. String slots need no sidecar and
 * at most one byte descriptor, which must describe the value's own UTF-8.
 * Selecting a field also selects its sidecars, so this keeps every copied
 * literal small and consistent.
 */
var representationMatches = function (field, value, sidecars, bytes) {
    var _a;
    if (MITMPROXY_INTEGER_FIELDS.has(field))
        return (bytes.length === 0 &&
            typeof value === "number" &&
            sidecars.length === 1 &&
            ((_a = sidecars[0]) === null || _a === void 0 ? void 0 : _a.producer_type) === "integer" &&
            sidecars[0].literal === String(value));
    if (sidecars.length !== 0 || bytes.length > 1)
        return false;
    var descriptor = bytes[0];
    return (descriptor === undefined ||
        (typeof value === "string" && describesText(descriptor, value)));
};
var headlineShape = function (field, value) {
    switch (field) {
        case "scheme":
            return (typeof value === "string" &&
                /^[A-Za-z][A-Za-z0-9+.-]{0,31}$/u.test(value));
        case "host":
            return hostLike(value, 255);
        case "authority":
            return hostLike(value, 262);
        case "port":
            return integerIn(value, 0, 65535);
        case "status_code":
            return integerIn(value, 100, 999);
        case "path":
            return (typeof value === "string" &&
                value.length <= MITMPROXY_PATH_MAX_LENGTH &&
                !hasControl(value, false) &&
                !value.includes("@") &&
                !LONE_SURROGATE.test(value) &&
                (value === "*" ||
                    (value.startsWith("/") &&
                        !value.startsWith("//") &&
                        !value.startsWith("/\\"))));
        default:
            return false;
    }
};
/** Strict ancestors of a JSON pointer, from the root down. */
var ancestorsOf = function (pointer) {
    var ancestors = [];
    for (var at = pointer.indexOf("/"); at !== -1; at = pointer.indexOf("/", at + 1))
        ancestors.push(pointer.slice(0, at));
    return ancestors;
};
/** Add a pointer's strict ancestors, stopping at one already present (its own ancestors are too). */
var addAncestors = function (pointer, into) {
    for (var at = pointer.lastIndexOf("/"); at !== -1; at = at === 0 ? -1 : pointer.lastIndexOf("/", at - 1)) {
        var ancestor = pointer.slice(0, at);
        if (into.has(ancestor))
            return;
        into.add(ancestor);
    }
};
var groupByPointer = function (facets) {
    var groups = new Map();
    for (var _i = 0, facets_1 = facets; _i < facets_1.length; _i++) {
        var facet = facets_1[_i];
        var group = groups.get(facet.pointer);
        if (group === undefined)
            groups.set(facet.pointer, [facet]);
        else
            group.push(facet);
    }
    return groups;
};
var indexFacets = function (record) {
    var containers = new Set();
    var withheld = new Set();
    var omittedNames = new Set();
    for (var _i = 0, _a = record.numeric_literals; _i < _a.length; _i++) {
        var pointer = _a[_i].pointer;
        addAncestors(pointer, containers);
    }
    for (var _b = 0, _c = record.binary_fields; _b < _c.length; _b++) {
        var _d = _c[_b], pointer = _d.pointer, state = _d.state;
        addAncestors(pointer, containers);
        if (state === "redacted")
            withheld.add(pointer);
    }
    for (var _e = 0, _f = record.redactions; _e < _f.length; _e++) {
        var redaction = _f[_e];
        addAncestors(redaction.pointer, containers);
        ("scope" in redaction ? omittedNames : withheld).add(redaction.pointer);
    }
    var sidecars = groupByPointer(record.numeric_literals);
    var bytes = groupByPointer(record.binary_fields);
    return {
        sidecars: sidecars,
        bytes: bytes,
        scalars: new Set(__spreadArray(__spreadArray([], sidecars.keys(), true), bytes.keys(), true)),
        containers: containers,
        withheld: withheld,
        omittedNames: omittedNames,
    };
};
/**
 * A value the record marks as redacted, or that lies under a redacted value,
 * is never promoted even if it is still present (imported or caller-supplied
 * Evidence). A scalar is also inconsistent when a numeric sidecar or byte
 * descriptor sits on an ancestor (the producer held a scalar there) or any
 * facet sits beneath it (the producer held a container at it).
 */
var usableScalar = function (index, pointer) {
    var ancestors = ancestorsOf(pointer);
    return (!index.omittedNames.has(pointer) &&
        !index.containers.has(pointer) &&
        !index.withheld.has(pointer) &&
        !ancestors.some(function (ancestor) { return index.withheld.has(ancestor) || index.scalars.has(ancestor); }));
};
/**
 * The container format alone does not make a flow HTTP; its own type does,
 * when the producer supplied that type as text rather than a number or bytes.
 */
var textualFlowType = function (index) {
    return usableScalar(index, "/type") && !index.scalars.has("/type");
};
/** Shape checks run first, so the representation check only sees bounded values. */
var mitmproxyHeadline = function (index, pointer, field, value) {
    var _a, _b;
    return usableScalar(index, pointer) &&
        headlineShape(field, value) &&
        representationMatches(field, value, (_a = index.sidecars.get(pointer)) !== null && _a !== void 0 ? _a : [], (_b = index.bytes.get(pointer)) !== null && _b !== void 0 ? _b : []);
};
/** Copy one message side's headlines; mitmproxy fields need the record's facet index. */
var selectHeadlines = function (fields, key, facets, selectedPointers) {
    var _a;
    var selected = {};
    var candidates = __spreadArray(__spreadArray([], HEADLINE_FIELDS.map(function (field) { return [field, null]; }), true), (facets === null ? [] : ((_a = MITMPROXY_HEADLINE_FIELDS[key]) !== null && _a !== void 0 ? _a : [])).map(function (field) { return [field, facets]; }), true);
    for (var _i = 0, candidates_1 = candidates; _i < candidates_1.length; _i++) {
        var _b = candidates_1[_i], field = _b[0], index = _b[1];
        var value = fields[field];
        if (!Object.hasOwn(fields, field) ||
            value === undefined ||
            (index !== null &&
                !mitmproxyHeadline(index, "/".concat(key, "/").concat(field), field, value)))
            continue;
        selected[field] = value;
        selectedPointers.add("/".concat(key, "/").concat(field));
    }
    return selected;
};
/** Select already parsed producer facts without interpreting HTTP or payload bytes again. */
var preview = function (record, format) {
    var source = object(record.reported);
    var reported = {};
    var selectedPointers = new Set();
    if (source !== null) {
        var index = format === "mitmproxy" && source.type === "http"
            ? indexFacets(record)
            : null;
        var mitmproxyFacets = index !== null && textualFlowType(index) ? index : null;
        for (var _i = 0, _a = ["session_id", "name", "time", "startedDateTime", "type"]; _i < _a.length; _i++) {
            var key = _a[_i];
            if (Object.hasOwn(source, key) && source[key] !== undefined) {
                reported[key] = source[key];
                selectedPointers.add("/".concat(key));
            }
        }
        for (var _b = 0, _c = ["request", "response"]; _b < _c.length; _b++) {
            var key = _c[_b];
            var value = source[key];
            if (!Object.hasOwn(source, key) || value === undefined)
                continue;
            var fields = object(value);
            if (fields === null) {
                // Preserve a reported null/scalar instead of inventing HTTP fields.
                reported[key] = value;
                continue;
            }
            reported[key] = selectHeadlines(fields, key, mitmproxyFacets, selectedPointers);
        }
    }
    return __assign(__assign({}, record), { reported: source === null ? record.reported : reported, binary_fields: record.binary_fields.map(function (_a) {
            var _content = _a.content_base64, field = __rest(_a, ["content_base64"]);
            return field;
        }), numeric_literals: source === null
            ? record.numeric_literals
            : record.numeric_literals.filter(function (_a) {
                var pointer = _a.pointer;
                return selectedPointers.has(pointer);
            }) });
};
/** Authenticate the retained report and its subject at one owning boundary. */
var parseCaptureParent = function (parent) {
    var parsed = webNetworkCapture_js_1.webNetworkCaptureSchema.safeParse(parent.normalizedResult);
    if (!parsed.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("inspect_analysis_view", parsed.error.issues.map(function (issue) { return (__assign(__assign({}, issue), { path: __spreadArray(["source", "normalized_result"], issue.path, true) })); }), { source: { normalized_result: parent.normalizedResult } }, { cause: parsed.error }));
    var report = parsed.data;
    if (report.artifact.sha256 !== null &&
        (parent.subject == null ||
            parent.subject.local_path !== report.artifact.path ||
            parent.subject.digest.sha256 !== report.artifact.sha256))
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["source", "subject"],
                reason: "invalid_value",
                message: "Capture parent subject must identify the report's exact path and SHA-256.",
            },
        ]));
    return (0, result_js_1.ok)(report);
};
/** Page immutable retained facts; no capture file, provider or network is consulted. */
var projectWebNetworkCaptureView = function (parent, view) {
    if (view.kind !== "summary" &&
        view.kind !== "capture" &&
        view.kind !== "qlog")
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view"],
                reason: "invalid_value",
                message: "Historical captures support summary, capture record pages, qlog fact pages and admitted api-surface views.",
            },
        ]));
    var parsed = parseCaptureParent(parent);
    if (!parsed.ok)
        return parsed;
    var report = parsed.value;
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "inspect_web_network_capture",
        parent_digest: parent.evidenceId.slice(3),
        artifact: { path: report.artifact.path, sha256: report.artifact.sha256 },
        limitations: __spreadArray([], new Set(__spreadArray(__spreadArray(__spreadArray([], parent.limitations, true), report.limitations, true), [
            "Capture record pages cover the records selected into the parent Evidence, in that selected order; total_records counts the original decoded capture.",
        ], false)), true),
        unknowns: __spreadArray([
            "Historical records do not establish live runtime attribution or deployment authenticity."
        ], (report.artifact.sha256 === null
            ? ["The explicitly excluded artifact digest remains unknown."]
            : []), true),
    };
    if (view.kind === "summary")
        return (0, result_js_1.ok)(__assign(__assign({ kind: "summary", view: view }, shared), { summary: __assign({ artifact: report.artifact, decoder: report.decoder, format: report.format, total_records: report.total_records, retained_records: report.records.length, runtime_attribution: report.runtime_attribution }, (report.format === "qlog"
                ? { qlog: (0, qlogCaptureView_js_1.summarizeQlogCapture)(report.qlog) }
                : {})), coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(report.records.length, report.records.length) }));
    if (view.kind === "qlog") {
        if (report.format !== "qlog")
            return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
                {
                    path: ["view", "kind"],
                    reason: "invalid_value",
                    message: "Qlog fact views require retained qlog Evidence.",
                },
            ]));
        var projected = (0, qlogCaptureView_js_1.projectQlogCapturePage)(report.qlog, view);
        return projected.ok
            ? (0, result_js_1.ok)(__assign(__assign(__assign({ kind: "qlog", view: view }, shared), projected.value), { limitations: __spreadArray(__spreadArray([], shared.limitations, true), [
                    "Qlog fact pages retain all-recorded-events-before-selection scope. Exhausting a page does not establish network completeness, body recovery, retransmission or actual loss.",
                ], false) }))
            : projected;
    }
    var records = report.records.slice(view.offset, view.offset + view.limit);
    return (0, result_js_1.ok)(__assign(__assign({ kind: "capture", view: view }, shared), { items: exports.captureViewItemsSchema.parse(view.detail === "complete"
            ? records
            : records.map(function (record) { return preview(record, report.format); })), coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, records.length, report.records.length), limitations: __spreadArray(__spreadArray([], shared.limitations, true), (view.detail === "preview"
            ? [
                "Preview selects recorded headline fields and byte descriptors; headers, XML, bodies, message data and other fields remain in complete record pages. Missing preview fields do not establish their absence from the producer record.",
            ]
            : []), true) }));
};
exports.projectWebNetworkCaptureView = projectWebNetworkCaptureView;
