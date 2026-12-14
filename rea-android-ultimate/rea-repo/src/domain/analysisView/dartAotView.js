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
exports.projectDartAotView = exports.dartAotViewContextSchema = exports.dartAotViewRequestSchema = exports.dartAotSummarySchema = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var zod_1 = require("zod");
var flutterBuildAnalysis_js_1 = require("../flutter/flutterBuildAnalysis.js");
var result_js_1 = require("../result.js");
var analysisViewParent_js_1 = require("./analysisViewParent.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var aotSchema = flutterBuildAnalysis_js_1.flutterResultSchemas.inspect_dart_aot;
/** Snapshot identity and original coverage, without unrelated string inventories. */
exports.dartAotSummarySchema = aotSchema.extend({
    string_pool: aotSchema.shape.string_pool
        .omit({ package_uris: true, dart_uris: true, class_like_tokens: true })
        .extend({
        returned_counts: zod_1.z.strictObject({
            package_uris: zod_1.z.number().int().nonnegative(),
            dart_uris: zod_1.z.number().int().nonnegative(),
            class_like_tokens: zod_1.z.number().int().nonnegative(),
        }),
    }),
});
/** Pages of the producer-returned strings, preserving original order and scope. */
exports.dartAotViewRequestSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("dart-aot"),
    collection: zod_1.z.enum(["package_uris", "dart_uris", "class_like_tokens"]),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
});
exports.dartAotViewContextSchema = zod_1.z.strictObject({
    abi: aotSchema.shape.abi,
    libapp: aotSchema.shape.libapp,
    source_coverage: aotSchema.shape.coverage,
    string_pool: exports.dartAotSummarySchema.shape.string_pool,
});
/** Reuse authenticated AOT Evidence without opening the APK or rescanning its ELF. */
var projectDartAotView = function (parent, view) {
    if (view.kind !== "summary" && view.kind !== "dart-aot")
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view"],
                reason: "invalid_value",
                message: "Dart AOT Evidence supports summary and string-pool pages.",
            },
        ]));
    var parsed = (0, analysisViewParent_js_1.parseAnalysisViewResult)(aotSchema, parent);
    if (!parsed.ok)
        return parsed;
    var report = parsed.value;
    var _a = report.string_pool, package_uris = _a.package_uris, dart_uris = _a.dart_uris, class_like_tokens = _a.class_like_tokens, pool = __rest(_a, ["package_uris", "dart_uris", "class_like_tokens"]);
    var string_pool = __assign(__assign({}, pool), { returned_counts: {
            package_uris: package_uris.length,
            dart_uris: dart_uris.length,
            class_like_tokens: class_like_tokens.length,
        } });
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "inspect_dart_aot",
        parent_digest: parent.evidenceId.slice(3),
        artifact: { path: report.target.path, sha256: report.target.sha256 },
        limitations: __spreadArray([], parent.limitations, true),
        unknowns: __spreadArray([
            "String-pool entries are byte-pattern observations, not recovered typed classes or functions.",
            "Counts ending in _at_least remain lower bounds; exhausting returned strings does not establish a complete snapshot inventory."
        ], (parent.subject == null
            ? [
                "The parent has no recorded subject; its normalized target identity cannot be cross-checked against a subject digest.",
            ]
            : []), true),
    };
    if (view.kind === "summary")
        return (0, result_js_1.ok)(__assign(__assign({ kind: "summary", view: view }, shared), { summary: __assign(__assign({}, report), { string_pool: string_pool }), coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(1, 1) }));
    var collection = report.string_pool[view.collection];
    var items = collection.slice(view.offset, view.offset + view.limit);
    return (0, result_js_1.ok)(__assign(__assign({ kind: "dart-aot", view: view }, shared), { items: items, abi: report.abi, libapp: report.libapp, source_coverage: report.coverage, string_pool: string_pool, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, items.length, collection.length) }));
};
exports.projectDartAotView = projectDartAotView;
