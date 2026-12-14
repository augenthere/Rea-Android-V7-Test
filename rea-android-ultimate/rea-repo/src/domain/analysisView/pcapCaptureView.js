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
exports.projectPcapCaptureView = exports.pcapSummarySchema = exports.pcapViewPageSchema = exports.pcapViewRequestSchema = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var zod_1 = require("zod");
var pcapAnalysis_js_1 = require("../pcap/pcapAnalysis.js");
var inputIssueProjection_js_1 = require("../inputIssueProjection.js");
var result_js_1 = require("../result.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var analysisViewText_js_1 = require("./analysisViewText.js");
var captureSchema = pcapAnalysis_js_1.pcapResultSchemas.inspect_pcap_capture;
var fields = captureSchema.shape;
var pageShape = {
    kind: zod_1.z.literal("pcap"),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
};
exports.pcapViewRequestSchema = zod_1.z.discriminatedUnion("facet", [
    zod_1.z.strictObject(__assign(__assign({}, pageShape), { facet: zod_1.z.enum([
            "endpoints",
            "dns-queries",
            "tls-sni",
            "protocols",
            "http-uris",
            "unattributed-addresses",
        ]) })),
    zod_1.z.strictObject(__assign(__assign({}, pageShape), { facet: zod_1.z.literal("dns-addresses"), query: zod_1.z.string().min(1) })),
    zod_1.z.strictObject(__assign(__assign({}, pageShape), { facet: zod_1.z.literal("diagnostics"), stream: zod_1.z.enum(["tshark", "capinfos"]) })),
]);
exports.pcapViewPageSchema = zod_1.z.discriminatedUnion("facet", [
    zod_1.z.strictObject({ facet: zod_1.z.literal("endpoints"), items: fields.endpoints }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("dns-queries"),
        items: zod_1.z.array(fields.dns_queries.element.omit({ response_addresses: true }).extend({
            retained_response_address_count: zod_1.z.number().int().nonnegative(),
        })),
    }),
    zod_1.z.strictObject({ facet: zod_1.z.literal("tls-sni"), items: fields.tls_sni_values }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("protocols"),
        items: fields.protocol_distribution,
    }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("http-uris"),
        items: fields.http_request_uris,
    }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("unattributed-addresses"),
        items: fields.unattributed_dns_addresses,
    }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("dns-addresses"),
        items: fields.unattributed_dns_addresses,
    }),
    zod_1.z.strictObject({
        facet: zod_1.z.literal("diagnostics"),
        text: zod_1.z.string(),
        status: zod_1.z.enum(["retained", "unknown"]),
    }),
]);
exports.pcapSummarySchema = captureSchema
    .omit({
    endpoints: true,
    dns_queries: true,
    tls_sni_values: true,
    protocol_distribution: true,
    http_request_uris: true,
    unattributed_dns_addresses: true,
    diagnostics: true,
})
    .extend({
    retained_counts: zod_1.z.strictObject({
        endpoints: zod_1.z.number().int().nonnegative(),
        dns_queries: zod_1.z.number().int().nonnegative(),
        tls_sni_values: zod_1.z.number().int().nonnegative(),
        protocol_distribution: zod_1.z.number().int().nonnegative(),
        http_request_uris: zod_1.z.number().int().nonnegative(),
        unattributed_dns_addresses: zod_1.z.number().int().nonnegative(),
    }),
    diagnostics_code_units: zod_1.z
        .strictObject({
        tshark: zod_1.z.number().int().nonnegative(),
        capinfos: zod_1.z.number().int().nonnegative(),
    })
        .nullable(),
});
var parseParent = function (parent) {
    var _a;
    var parsed = captureSchema.safeParse(parent.normalizedResult);
    if (!parsed.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("inspect_analysis_view", parsed.error.issues, parent.normalizedResult, { cause: parsed.error }));
    if (((_a = parent.subject) === null || _a === void 0 ? void 0 : _a.local_path) !== parsed.data.target.path ||
        parent.subject.digest.sha256 !== parsed.data.target.sha256)
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["source", "subject"],
                reason: "invalid_value",
                message: "Packet parent subject must identify the report's exact path and SHA-256.",
            },
        ]));
    return (0, result_js_1.ok)(parsed.data);
};
var summarize = function (_a) {
    var endpoints = _a.endpoints, dns_queries = _a.dns_queries, tls_sni_values = _a.tls_sni_values, protocol_distribution = _a.protocol_distribution, http_request_uris = _a.http_request_uris, unattributed_dns_addresses = _a.unattributed_dns_addresses, diagnostics = _a.diagnostics, metadata = __rest(_a, ["endpoints", "dns_queries", "tls_sni_values", "protocol_distribution", "http_request_uris", "unattributed_dns_addresses", "diagnostics"]);
    return (__assign(__assign({}, metadata), { retained_counts: {
            endpoints: endpoints.length,
            dns_queries: dns_queries.length,
            tls_sni_values: tls_sni_values.length,
            protocol_distribution: protocol_distribution.length,
            http_request_uris: http_request_uris.length,
            unattributed_dns_addresses: unattributed_dns_addresses.length,
        }, diagnostics_code_units: diagnostics === undefined
            ? null
            : {
                tshark: diagnostics.tshark_stderr.length,
                capinfos: diagnostics.capinfos_stderr.length,
            } }));
};
var selectRows = function (capture, view) {
    var slice = function (items) {
        return items.slice(view.offset, view.offset + view.limit);
    };
    switch (view.facet) {
        case "endpoints":
            return (0, result_js_1.ok)({
                page: { facet: view.facet, items: slice(capture.endpoints) },
                total: capture.endpoints.length,
            });
        case "dns-queries":
            return (0, result_js_1.ok)({
                page: {
                    facet: view.facet,
                    items: slice(capture.dns_queries).map(function (_a) {
                        var response_addresses = _a.response_addresses, query = __rest(_a, ["response_addresses"]);
                        return (__assign(__assign({}, query), { retained_response_address_count: response_addresses.length }));
                    }),
                },
                total: capture.dns_queries.length,
            });
        case "tls-sni":
            return (0, result_js_1.ok)({
                page: { facet: view.facet, items: slice(capture.tls_sni_values) },
                total: capture.tls_sni_values.length,
            });
        case "protocols":
            return (0, result_js_1.ok)({
                page: {
                    facet: view.facet,
                    items: slice(capture.protocol_distribution),
                },
                total: capture.protocol_distribution.length,
            });
        case "http-uris":
            return (0, result_js_1.ok)({
                page: { facet: view.facet, items: slice(capture.http_request_uris) },
                total: capture.http_request_uris.length,
            });
        case "unattributed-addresses":
            return (0, result_js_1.ok)({
                page: {
                    facet: view.facet,
                    items: slice(capture.unattributed_dns_addresses),
                },
                total: capture.unattributed_dns_addresses.length,
            });
        case "dns-addresses": {
            var matches = capture.dns_queries.filter(function (query) { return query.query === view.query; });
            if (matches.length !== 1)
                return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
                    {
                        path: ["view", "query"],
                        reason: "invalid_value",
                        message: "Select one unambiguous exact retained DNS question.",
                    },
                ]));
            return (0, result_js_1.ok)({
                page: {
                    facet: view.facet,
                    items: slice(matches[0].response_addresses),
                },
                total: matches[0].response_addresses.length,
            });
        }
    }
};
/** Historical packet facts are paged without reopening the source or rerunning Wireshark. */
var projectPcapCaptureView = function (parent, view) {
    var _a, _b;
    if (view.kind !== "summary" && view.kind !== "pcap")
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view"],
                reason: "invalid_value",
                message: "Packet summary parents support summary and pcap fact pages.",
            },
        ]));
    var parsed = parseParent(parent);
    if (!parsed.ok)
        return parsed;
    var capture = parsed.value;
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "inspect_pcap_capture",
        parent_digest: parent.evidenceId.slice(3),
        artifact: { path: capture.target.path, sha256: capture.target.sha256 },
        limitations: __spreadArray(__spreadArray([], parent.limitations, true), [
            "Page totals count retained rows or UTF-16 diagnostic code units. Exhaustion does not prove whole-network completeness; source coverage and examined counts remain separate.",
        ], false),
        unknowns: [
            "Saved packet observations do not establish process identity, causality, encrypted payload contents or traffic missing from the recording.",
        ],
    };
    if (view.kind === "summary")
        return (0, result_js_1.ok)(__assign(__assign({ kind: "summary", view: view }, shared), { summary: summarize(capture), coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(1, 1) }));
    if (view.facet === "diagnostics") {
        var value = view.stream === "tshark"
            ? (_a = capture.diagnostics) === null || _a === void 0 ? void 0 : _a.tshark_stderr
            : (_b = capture.diagnostics) === null || _b === void 0 ? void 0 : _b.capinfos_stderr;
        var text = (0, analysisViewText_js_1.analysisTextPage)(value !== null && value !== void 0 ? value : "", view.offset, view.limit, "Diagnostics");
        if (!text.ok)
            return text;
        return (0, result_js_1.ok)(__assign(__assign({ kind: "pcap", view: view }, shared), { source_coverage: capture.coverage, page: {
                facet: "diagnostics",
                text: text.value.item.text,
                status: value === undefined ? "unknown" : "retained",
            }, coverage: text.value.coverage, unknowns: value === undefined
                ? __spreadArray(__spreadArray([], shared.unknowns, true), [
                    "The parent did not retain diagnostics; an empty text page does not establish their absence.",
                ], false) : shared.unknowns }));
    }
    var selected = selectRows(capture, view);
    return selected.ok
        ? (0, result_js_1.ok)(__assign(__assign({ kind: "pcap", view: view }, shared), { source_coverage: capture.coverage, page: selected.value.page, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, selected.value.page.items.length, selected.value.total) }))
        : selected;
};
exports.projectPcapCaptureView = projectPcapCaptureView;
