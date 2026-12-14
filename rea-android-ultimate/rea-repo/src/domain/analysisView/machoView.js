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
exports.projectMachoView = exports.machoSummarySchema = exports.machoViewContextSchema = exports.machoViewItemSchema = exports.machoViewRequestSchema = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var zod_1 = require("zod");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var binaryTargetTypes_js_1 = require("../binaryTargetTypes.js");
var nativeInspection_js_1 = require("../native/nativeInspection.js");
var result_js_1 = require("../result.js");
var analysisViewParent_js_1 = require("./analysisViewParent.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var MACHO_COLLECTIONS = [
    "entrypoints",
    "architectures",
    "build_metadata",
    "load_commands",
    "dependencies",
    "imports",
    "exports",
    "segments",
];
/** Original inspect_macho rows; offsets count rows in the retained collection. */
exports.machoViewRequestSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("macho"),
    facet: zod_1.z.enum(__spreadArray(__spreadArray([], MACHO_COLLECTIONS, true), ["provenance"], false)),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
});
var shape = nativeInspection_js_1.inspectMachoSchema.shape;
/**
 * Union members are tried in order and plain objects drop unknown keys, so a
 * segment or architecture row would otherwise match the entrypoint row and
 * lose every field but file_offset. Exact key sets keep each page's rows whole.
 */
var exactRows = function (rows) { return zod_1.z.array(zod_1.z.strictObject(rows.element.shape)); };
exports.machoViewItemSchema = zod_1.z.union([
    exactRows(shape.entrypoints.shape.items),
    exactRows(shape.architectures.shape.items),
    exactRows(shape.build_metadata.shape.items),
    exactRows(shape.load_commands.shape.items),
    exactRows(shape.dependencies.shape.items),
    // Imports and exports share one row shape.
    exactRows(shape.imports.shape.items),
    exactRows(shape.segments.shape.items),
    exactRows(shape.provenance),
]);
/** The producer's own coverage of the paged collection, not of this page. */
exports.machoViewContextSchema = zod_1.z.strictObject({
    source_total: zod_1.z.number().int().nonnegative().nullable(),
    source_exhaustive: zod_1.z.boolean(),
});
var collectionCountSchema = zod_1.z.strictObject({
    returned: zod_1.z.number().int().nonnegative(),
    total: zod_1.z.number().int().nonnegative().nullable(),
    exhaustive: zod_1.z.boolean(),
});
/** Slice identity and per-collection counts without the collections themselves. */
exports.machoSummarySchema = zod_1.z.strictObject({
    format: shape.format,
    selected_architecture: shape.selected_architecture,
    endian: shape.endian,
    word_size: shape.word_size,
    file_type: shape.file_type,
    flags: shape.flags,
    uuid: shape.uuid,
    collections: zod_1.z.strictObject(Object.fromEntries(MACHO_COLLECTIONS.map(function (name) { return [name, collectionCountSchema]; }))),
    provenance_count: zod_1.z.number().int().nonnegative(),
    limitation_count: zod_1.z.number().int().nonnegative(),
});
/** Admit a well-formed report whose recorded subject, if any, is a Mach-O. */
var parseMachoReport = function (parent) {
    var parsed = (0, analysisViewParent_js_1.parseAnalysisViewResult)(nativeInspection_js_1.inspectMachoSchema, parent);
    if (!parsed.ok)
        return parsed;
    if (parent.subject != null && !(0, binaryTargetTypes_js_1.isMachOFormat)(parent.subject.format))
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["source", "subject"],
                reason: "invalid_value",
                message: "Mach-O parent Evidence subject must identify a thin or universal Mach-O.",
            },
        ]));
    return (0, result_js_1.ok)(parsed.value);
};
/** Counts replace rows; every collection caveat stays in the limitations. */
var summarizeMacho = function (report, parentLimitations) {
    var limitations = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray([], parentLimitations, true), report.limitations, true), MACHO_COLLECTIONS.flatMap(function (name) { return report[name].limitations; }), true));
    var collections = Object.fromEntries(MACHO_COLLECTIONS.map(function (name) { return [
        name,
        {
            returned: report[name].items.length,
            total: report[name].total,
            exhaustive: report[name].exhaustive,
        },
    ]; }));
    return {
        limitations: limitations,
        returned: MACHO_COLLECTIONS.reduce(function (sum, name) { return sum + report[name].items.length; }, 0),
        summary: {
            format: report.format,
            selected_architecture: report.selected_architecture,
            endian: report.endian,
            word_size: report.word_size,
            file_type: report.file_type,
            flags: report.flags,
            uuid: report.uuid,
            collections: collections,
            provenance_count: report.provenance.length,
            limitation_count: limitations.length,
        },
    };
};
/** Project retained inspect_macho Evidence without rerunning native tools. */
var projectMachoView = function (parent, view) {
    if (view.kind !== "summary" && view.kind !== "macho")
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view"],
                reason: "invalid_value",
                message: "Mach-O inspection supports summary and macho views.",
            },
        ]));
    var parsed = parseMachoReport(parent);
    if (!parsed.ok)
        return parsed;
    var report = parsed.value;
    var incomplete = MACHO_COLLECTIONS.filter(function (name) { return !report[name].exhaustive; });
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "inspect_macho",
        parent_digest: parent.evidenceId.slice(3),
        artifact: parent.subject == null
            ? { path: "", sha256: null }
            : {
                path: parent.subject.local_path,
                sha256: parent.subject.digest.sha256,
            },
        unknowns: __spreadArray(__spreadArray([], (incomplete.length === 0
            ? []
            : [
                "Native tools did not report exhaustive ".concat(incomplete.join(", "), "; page exhaustion does not establish absence of unreturned rows."),
            ]), true), (parent.subject == null
            ? [
                "The parent has no recorded subject, so the inspected artifact path and SHA-256 are unknown.",
            ]
            : []), true),
    };
    if (view.kind === "summary") {
        var _a = summarizeMacho(report, parent.limitations), summary = _a.summary, limitations = _a.limitations, returned = _a.returned;
        return (0, result_js_1.ok)(__assign(__assign({ kind: "summary", view: view }, shared), { limitations: limitations, summary: summary, coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(returned, returned) }));
    }
    var source = view.facet === "provenance"
        ? {
            items: report.provenance,
            total: report.provenance.length,
            exhaustive: true,
            limitations: [],
        }
        : report[view.facet];
    var item = source.items.slice(view.offset, view.offset + view.limit);
    return (0, result_js_1.ok)(__assign(__assign({ kind: "macho", view: view, item: item }, shared), { limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray([], parent.limitations, true), report.limitations, true), source.limitations, true)), source_total: source.total, source_exhaustive: source.exhaustive, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, item.length, source.items.length) }));
};
exports.projectMachoView = projectMachoView;
