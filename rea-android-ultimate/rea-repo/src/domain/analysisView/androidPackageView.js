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
exports.projectAndroidPackageView = exports.androidManifestViewItemSchema = exports.androidViewRequestSchema = exports.androidPackageSummarySchema = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var zod_1 = require("zod");
var androidAnalysis_js_1 = require("../android/androidAnalysis.js");
var result_js_1 = require("../result.js");
var analysisViewParent_js_1 = require("./analysisViewParent.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var analysisViewText_js_1 = require("./analysisViewText.js");
var packageSchema = androidAnalysis_js_1.androidResultSchemas.inspect_android_package;
/** All package declarations remain inline; decoded manifest text stays retained. */
exports.androidPackageSummarySchema = packageSchema.extend({
    manifest: packageSchema.shape.manifest.omit({ text: true }).extend({
        text_code_units: zod_1.z.number().int().nonnegative(),
        text_included: zod_1.z.literal(false),
    }),
});
/** Exact decoded text; offsets and limits count UTF-16 code units. */
exports.androidViewRequestSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("android"),
    facet: zod_1.z.literal("manifest"),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive(),
});
exports.androidManifestViewItemSchema = zod_1.z.strictObject({
    text: zod_1.z.string(),
    unit: zod_1.z.literal("utf16-code-units"),
    source_status: packageSchema.shape.manifest.shape.status,
    reported_total_bytes: packageSchema.shape.manifest.shape.reported_total_bytes,
});
/** Project an authenticated package record without reopening the APK or engine. */
var projectAndroidPackageView = function (parent, view) {
    if (view.kind !== "summary" && view.kind !== "android")
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view"],
                reason: "invalid_value",
                message: "Android package Evidence supports summary and manifest views.",
            },
        ]));
    var parsed = (0, analysisViewParent_js_1.parseAnalysisViewResult)(packageSchema, parent);
    if (!parsed.ok)
        return parsed;
    // Engine artifact_sha256 identifies the JAR, never the APK. A missing
    // authenticated APK subject cannot be repaired using the engine identity.
    if (parent.subject == null)
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["source", "subject"],
                reason: "invalid_value",
                message: "Android package views require the recorded APK subject identity.",
            },
        ]));
    var report = parsed.value;
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "inspect_android_package",
        parent_digest: parent.evidenceId.slice(3),
        artifact: {
            path: parent.subject.local_path,
            sha256: parent.subject.digest.sha256,
        },
        limitations: __spreadArray([], parent.limitations, true),
        unknowns: __spreadArray([
            "APK signatures were not verified; package declarations do not establish authenticity or runtime behavior."
        ], (report.manifest.status === "partial"
            ? [
                "The decoded manifest is partial; exhausting retained text does not establish complete manifest coverage.",
            ]
            : []), true),
    };
    if (view.kind === "summary") {
        var _a = report.manifest, text = _a.text, manifest = __rest(_a, ["text"]);
        return (0, result_js_1.ok)(__assign(__assign({ kind: "summary", view: view }, shared), { summary: __assign(__assign({}, report), { manifest: __assign(__assign({}, manifest), { text_code_units: text.length, text_included: false }) }), coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(1, 1) }));
    }
    var page = (0, analysisViewText_js_1.analysisTextPage)(report.manifest.text, view.offset, view.limit, "Manifest");
    if (!page.ok)
        return page;
    return (0, result_js_1.ok)(__assign(__assign({ kind: "android", view: view }, shared), { item: __assign(__assign({}, page.value.item), { source_status: report.manifest.status, reported_total_bytes: report.manifest.reported_total_bytes }), coverage: page.value.coverage }));
};
exports.projectAndroidPackageView = projectAndroidPackageView;
