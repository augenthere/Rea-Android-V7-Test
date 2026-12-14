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
exports.projectManagedMemberView = exports.managedMembersViewContextSchema = exports.managedMemberSummarySchema = exports.managedMembersViewPageSchema = exports.managedMembersViewRequestSchema = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var zod_1 = require("zod");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var managedArtifact_js_1 = require("../managed/managedArtifact.js");
var result_js_1 = require("../result.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var managedArtifactView_js_1 = require("./managedArtifactView.js");
var analysisViewParent_js_1 = require("./analysisViewParent.js");
var member = managedArtifact_js_1.managedMemberInspectionSchema.shape;
/** Original member rows; offsets count entries in the returned parent collection. */
exports.managedMembersViewRequestSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("managed-members"),
    collection: zod_1.z.enum([
        "types",
        "exported_types",
        "fields",
        "methods",
        "member_refs",
        "call_edges",
        "field_accesses",
        "user_strings",
    ]),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
});
var rowsOf = function (collection, rows) { return zod_1.z.strictObject({ collection: zod_1.z.literal(collection), rows: rows }); };
/**
 * Rows of one collection, keyed by that collection: several row schemas accept
 * each other's rows after stripping keys, so no union may pick one by order.
 */
exports.managedMembersViewPageSchema = zod_1.z.discriminatedUnion("collection", [
    rowsOf("types", member.types),
    rowsOf("exported_types", member.exported_types.unwrap().unwrap()),
    rowsOf("fields", member.fields),
    rowsOf("methods", member.methods),
    rowsOf("member_refs", member.member_refs),
    rowsOf("call_edges", member.call_edges),
    rowsOf("field_accesses", member.field_accesses),
    rowsOf("user_strings", member.user_strings.unwrap().unwrap().shape.literals),
]);
var nullableCount = zod_1.z.number().int().nonnegative().nullable();
/** Keep identity, selection and coverage; member collections remain retained. */
exports.managedMemberSummarySchema = zod_1.z.strictObject({
    signature_resolution: member.signature_resolution,
    nesting_read: member.nesting_read,
    artifact: member.artifact,
    module: member.module,
    metadata: member.metadata,
    identity_scope: member.identity_scope,
    selection: member.selection.unwrap(),
    coverage: member.coverage,
    user_strings: zod_1.z
        .strictObject({
        state: member.user_strings.unwrap().unwrap().shape.state,
        issues: member.user_strings.unwrap().unwrap().shape.issues,
    })
        .nullable(),
    limitations: member.limitations,
    reported_counts: zod_1.z.strictObject({
        types: zod_1.z.number().int().nonnegative(),
        exported_types: nullableCount,
        fields: zod_1.z.number().int().nonnegative(),
        methods: zod_1.z.number().int().nonnegative(),
        member_refs: zod_1.z.number().int().nonnegative(),
        call_edges: zod_1.z.number().int().nonnegative(),
        field_accesses: zod_1.z.number().int().nonnegative(),
        user_strings: nullableCount,
    }),
});
exports.managedMembersViewContextSchema = zod_1.z.strictObject({
    signature_resolution: member.signature_resolution,
    nesting_read: member.nesting_read,
    identity_scope: member.identity_scope,
    selection: member.selection.unwrap(),
    source_metadata_status: member.metadata.shape.status,
    source_coverage: member.coverage,
});
var slice = function (collection, rows, _a) {
    var offset = _a.offset, limit = _a.limit;
    return rows == null
        ? null
        : {
            page: { collection: collection, rows: rows.slice(offset, offset + limit) },
            total: rows.length,
        };
};
/** One page of a collection, or null when the parent never examined it. */
var collectionPage = function (report, view) {
    var _a;
    var collection = view.collection;
    switch (collection) {
        case "types":
            return slice(collection, report.types, view);
        case "exported_types":
            return slice(collection, report.exported_types, view);
        case "fields":
            return slice(collection, report.fields, view);
        case "methods":
            return slice(collection, report.methods, view);
        case "member_refs":
            return slice(collection, report.member_refs, view);
        case "call_edges":
            return slice(collection, report.call_edges, view);
        case "field_accesses":
            return slice(collection, report.field_accesses, view);
        case "user_strings":
            return slice(collection, (_a = report.user_strings) === null || _a === void 0 ? void 0 : _a.literals, view);
    }
};
// A sealed parent result cannot change, so its validated report stays exact for
// every later page. The weak reference lets memory pressure reclaim the copy;
// unsealed input is validated on each call.
var validatedReports = new WeakMap();
/** Validate the parent once per sealed result instead of once per page. */
var parseMemberReport = function (parent) {
    var _a;
    var normalizedResult = parent.normalizedResult;
    var sealed = parent.sealedResult === true &&
        typeof normalizedResult === "object" &&
        normalizedResult !== null;
    var cached = sealed
        ? (_a = validatedReports.get(normalizedResult)) === null || _a === void 0 ? void 0 : _a.deref()
        : undefined;
    if (cached !== undefined)
        return (0, result_js_1.ok)(cached);
    var parsed = (0, analysisViewParent_js_1.parseAnalysisViewResult)(managedArtifact_js_1.managedMemberInspectionSchema, parent);
    if (parsed.ok && sealed)
        validatedReports.set(normalizedResult, new WeakRef(parsed.value));
    return parsed;
};
/** Everything but the member collections, which are replaced by their counts. */
var summarizeMembers = function (report) {
    var _a, _b;
    var types = report.types, exported_types = report.exported_types, fields = report.fields, methods = report.methods, member_refs = report.member_refs, call_edges = report.call_edges, field_accesses = report.field_accesses, user_strings = report.user_strings, identity = __rest(report, ["types", "exported_types", "fields", "methods", "member_refs", "call_edges", "field_accesses", "user_strings"]);
    return __assign(__assign({}, identity), { user_strings: user_strings === null
            ? null
            : { state: user_strings.state, issues: user_strings.issues }, reported_counts: {
            types: types.length,
            exported_types: (_a = exported_types === null || exported_types === void 0 ? void 0 : exported_types.length) !== null && _a !== void 0 ? _a : null,
            fields: fields.length,
            methods: methods.length,
            member_refs: member_refs.length,
            call_edges: call_edges.length,
            field_accesses: field_accesses.length,
            user_strings: (_b = user_strings === null || user_strings === void 0 ? void 0 : user_strings.literals.length) !== null && _b !== void 0 ? _b : null,
        } });
};
/** Project authenticated member Evidence without reading a path or invoking a provider. */
var projectManagedMemberView = function (parent, view) {
    if (view.kind !== "summary" && view.kind !== "managed-members")
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view"],
                reason: "invalid_value",
                message: "Managed member inspection supports summary and managed-members views.",
            },
        ]));
    var parsed = parseMemberReport(parent);
    if (!parsed.ok)
        return parsed;
    var report = parsed.value;
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "inspect_managed_members",
        parent_digest: parent.evidenceId.slice(3),
        artifact: { path: report.artifact.path, sha256: report.artifact.sha256 },
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], parent.limitations, true), report.limitations, true)),
        unknowns: __spreadArray(__spreadArray([
            "Collection counts and pages cover producer-returned rows; member completeness remains the original coverage, not an absence claim about unreturned rows."
        ], (report.selection === null
            ? []
            : [
                "Exported types and member references cover the whole assembly; the other collections cover only the selected declaring types.",
            ]), true), (0, managedArtifactView_js_1.managedViewIdentityUnknowns)(parent, report.identity_scope.requires_mvid), true),
    };
    if (view.kind === "summary") {
        var summary = summarizeMembers(report);
        var total_1 = Object.values(summary.reported_counts).reduce(function (sum, count) { return sum + (count !== null && count !== void 0 ? count : 0); }, 0);
        return (0, result_js_1.ok)(__assign(__assign({ kind: "summary", view: view }, shared), { summary: summary, coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(total_1, total_1) }));
    }
    var selected = collectionPage(report, view);
    if (selected === null)
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view", "collection"],
                reason: "invalid_value",
                message: "The parent Evidence did not examine ".concat(view.collection, "; repeat inspect_managed_members with the current runtime to record it."),
            },
        ]));
    var page = selected.page, total = selected.total;
    return (0, result_js_1.ok)(__assign(__assign({ kind: "managed-members", view: view, page: page }, shared), { signature_resolution: report.signature_resolution, nesting_read: report.nesting_read, identity_scope: report.identity_scope, selection: report.selection, source_metadata_status: report.metadata.status, source_coverage: view.collection === "user_strings" && report.user_strings !== null
            ? {
                state: report.user_strings.state,
                issues: report.user_strings.issues,
            }
            : report.coverage, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, page.rows.length, total) }));
};
exports.projectManagedMemberView = projectManagedMemberView;
