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
exports.projectWasmArtifactView = exports.wasmSummarySchema = exports.wasmViewItemSchema = exports.wasmViewRequestSchema = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var zod_1 = require("zod");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var result_js_1 = require("../result.js");
var analysisViewParent_js_1 = require("./analysisViewParent.js");
var wasmArtifact_js_1 = require("../wasm/wasmArtifact.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var analysisViewText_js_1 = require("./analysisViewText.js");
/** Source forms and text from completed WASM Evidence; this never executes a VM. */
exports.wasmViewRequestSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("wasm"),
    facet: zod_1.z.enum([
        "sections",
        "imports",
        "exports",
        "candidates",
        "glue",
        "wat",
        "headers",
        "details",
        "tool_profile",
    ]),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
});
exports.wasmViewItemSchema = zod_1.z.union([
    wasmArtifact_js_1.wasmArtifactSchema.shape.sections,
    wasmArtifact_js_1.wasmArtifactSchema.shape.imports,
    wasmArtifact_js_1.wasmArtifactSchema.shape.candidates,
    wasmArtifact_js_1.wasmArtifactSchema.shape.glue,
    wasmArtifact_js_1.wasmArtifactSchema.shape.tool_profile,
    zod_1.z.strictObject({ text: zod_1.z.string(), unit: zod_1.z.literal("utf16-code-units") }),
]);
/** Counts are observations of the completed producer, independent of runtime semantics. */
exports.wasmSummarySchema = zod_1.z.strictObject({
    bytes: wasmArtifact_js_1.wasmArtifactSchema.shape.artifact.shape.bytes,
    validation: wasmArtifact_js_1.wasmArtifactSchema.shape.validation,
    available_counts: zod_1.z.strictObject({
        sections: zod_1.z.number().int().nonnegative(),
        imports: zod_1.z.number().int().nonnegative(),
        exports: zod_1.z.number().int().nonnegative(),
        candidates: zod_1.z.number().int().nonnegative(),
        glue: zod_1.z.number().int().nonnegative(),
    }),
    wat: wasmArtifact_js_1.wasmArtifactSchema.shape.wat
        .omit({ text: true })
        .extend({ code_units: zod_1.z.number().int().nonnegative() }),
    tool_profile: wasmArtifact_js_1.wasmArtifactSchema.shape.tool_profile,
    runtime_execution: wasmArtifact_js_1.wasmArtifactSchema.shape.runtime_execution,
    network_fetch: wasmArtifact_js_1.wasmArtifactSchema.shape.network_fetch,
    limitation_count: zod_1.z.number().int().nonnegative(),
});
/** Read the exact retained WABT forms with source identity and explicit uncertainty. */
var projectWasmArtifactView = function (parent, view) {
    if (view.kind !== "summary" && view.kind !== "wasm")
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view"],
                reason: "invalid_value",
                message: "WASM Evidence supports summary and wasm views.",
            },
        ]));
    var parsed = (0, analysisViewParent_js_1.parseAnalysisViewResult)(wasmArtifact_js_1.wasmArtifactSchema, parent);
    if (!parsed.ok)
        return parsed;
    var report = parsed.value;
    if (!(0, wasmArtifact_js_1.wasmArtifactMatchesSubject)(report.artifact, parent.subject == null
        ? null
        : {
            path: parent.subject.local_path,
            sha256: parent.subject.digest.sha256,
            format: parent.subject.format,
        }))
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["source", "subject"],
                reason: "invalid_value",
                message: "WASM parent Evidence subject must identify the report's exact path and SHA-256.",
            },
        ]));
    var limitations = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], parent.limitations, true), report.limitations, true));
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "inspect_wasm_artifact",
        parent_digest: parent.evidenceId.slice(3),
        artifact: { path: report.artifact.path, sha256: report.artifact.sha256 },
        limitations: limitations,
        unknowns: __spreadArray([
            "Decoded WAT is not original source. Runtime behavior and network acquisition were not performed."
        ], (report.glue.some(function (glue) { return glue.parse_status !== "complete"; })
            ? [
                "Selected glue parsing is incomplete; unmatched references do not establish absence.",
            ]
            : []), true),
    };
    if (view.kind === "summary")
        return (0, result_js_1.ok)(__assign(__assign({ kind: "summary", view: view }, shared), { summary: {
                bytes: report.artifact.bytes,
                validation: report.validation,
                available_counts: {
                    sections: report.sections.length,
                    imports: report.imports.length,
                    exports: report.exports.length,
                    candidates: report.candidates.length,
                    glue: report.glue.length,
                },
                wat: {
                    sha256: report.wat.sha256,
                    representation: report.wat.representation,
                    code_units: report.wat.text.length,
                },
                tool_profile: report.tool_profile,
                runtime_execution: report.runtime_execution,
                network_fetch: report.network_fetch,
                limitation_count: limitations.length,
            }, coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(report.sections.length + report.imports.length + report.exports.length, report.sections.length + report.imports.length + report.exports.length) }));
    if (view.facet === "tool_profile") {
        if (view.offset !== 0)
            return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
                {
                    path: ["view", "offset"],
                    reason: "invalid_value",
                    message: "Singleton tool_profile requires offset 0.",
                },
            ]));
        return (0, result_js_1.ok)(__assign({ kind: "wasm", view: view, item: report.tool_profile, coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(1, 1) }, shared));
    }
    if (view.facet === "wat" ||
        view.facet === "headers" ||
        view.facet === "details") {
        var text = view.facet === "wat" ? report.wat.text : report[view.facet];
        var page = (0, analysisViewText_js_1.analysisTextPage)(text, view.offset, view.limit, view.facet);
        return page.ok
            ? (0, result_js_1.ok)(__assign(__assign({ kind: "wasm", view: view }, page.value), shared))
            : page;
    }
    var rows = report[view.facet];
    var item = rows.slice(view.offset, view.offset + view.limit);
    return (0, result_js_1.ok)(__assign({ kind: "wasm", view: view, item: item, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, item.length, rows.length) }, shared));
};
exports.projectWasmArtifactView = projectWasmArtifactView;
