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
exports.projectManagedArtifactView = exports.managedViewIdentityUnknowns = exports.managedViewContextSchema = exports.managedSummarySchema = exports.managedViewItemSchema = exports.managedViewRequestSchema = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var zod_1 = require("zod");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var managedArtifact_js_1 = require("../managed/managedArtifact.js");
var result_js_1 = require("../result.js");
var analysisViewParent_js_1 = require("./analysisViewParent.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
/** Original metadata rows; offsets count entries in the returned parent collection. */
exports.managedViewRequestSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("managed"),
    collection: zod_1.z.enum(["references", "resources", "attributes"]),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
});
exports.managedViewItemSchema = zod_1.z.union([
    managedArtifact_js_1.managedArtifactInspectionSchema.shape.references,
    managedArtifact_js_1.managedArtifactInspectionSchema.shape.resources,
    managedArtifact_js_1.managedArtifactInspectionSchema.shape.attributes,
]);
/** Keep complete classification and coverage; unrequested inventories remain retained. */
exports.managedSummarySchema = managedArtifact_js_1.managedArtifactInspectionSchema
    .omit({ references: true, resources: true, attributes: true })
    .extend({
    reported_counts: zod_1.z.strictObject({
        references: zod_1.z.number().int().nonnegative(),
        resources: zod_1.z.number().int().nonnegative(),
        attributes: zod_1.z.number().int().nonnegative(),
    }),
    identity_scope: managedArtifact_js_1.managedMemberInspectionSchema.shape.identity_scope,
});
exports.managedViewContextSchema = zod_1.z.strictObject({
    identity_scope: managedArtifact_js_1.managedMemberInspectionSchema.shape.identity_scope,
    source_metadata_status: managedArtifact_js_1.managedArtifactInspectionSchema.shape.metadata.shape.status,
    source_coverage: managedArtifact_js_1.managedArtifactInspectionSchema.shape.coverage,
});
/** Token scope and identity limits shared by every managed metadata view. */
var managedViewIdentityUnknowns = function (parent, mvid) { return __spreadArray(__spreadArray([
    "Metadata tokens are build-local coordinates bound to the recorded artifact SHA-256 and module MVID; this view does not load or execute the assembly."
], (parent.subject == null
    ? [
        "The parent has no recorded subject; its normalized artifact identity cannot be cross-checked against a subject digest.",
    ]
    : []), true), (mvid === null
    ? [
        "The module MVID is unknown; tokens cannot establish a cross-observation module match.",
    ]
    : []), true); };
exports.managedViewIdentityUnknowns = managedViewIdentityUnknowns;
/** Project authenticated metadata without reading a path or invoking a provider. */
var projectManagedArtifactView = function (parent, view) {
    var _a, _b;
    if (view.kind !== "summary" && view.kind !== "managed")
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view"],
                reason: "invalid_value",
                message: "Managed artifact inspection supports summary and managed views.",
            },
        ]));
    var parsed = (0, analysisViewParent_js_1.parseAnalysisViewResult)(managedArtifact_js_1.managedArtifactInspectionSchema, parent);
    if (!parsed.ok)
        return parsed;
    var report = parsed.value;
    var identity_scope = {
        token_identity: "build-local",
        requires_artifact_sha256: report.artifact.sha256,
        requires_mvid: (_b = (_a = report.module) === null || _a === void 0 ? void 0 : _a.mvid) !== null && _b !== void 0 ? _b : null,
    };
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "inspect_managed_artifact",
        parent_digest: parent.evidenceId.slice(3),
        artifact: { path: report.artifact.path, sha256: report.artifact.sha256 },
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], parent.limitations, true), report.limitations, true)),
        unknowns: __spreadArray([
            "Collection counts and pages cover producer-returned rows; metadata completeness remains the original metadata status and coverage, not an absence claim about unreturned rows."
        ], (0, exports.managedViewIdentityUnknowns)(parent, identity_scope.requires_mvid), true),
    };
    if (view.kind === "summary") {
        var references = report.references, resources = report.resources, attributes = report.attributes, summary = __rest(report, ["references", "resources", "attributes"]);
        var reported_counts = {
            references: references.length,
            resources: resources.length,
            attributes: attributes.length,
        };
        var total = references.length + resources.length + attributes.length;
        return (0, result_js_1.ok)(__assign(__assign({ kind: "summary", view: view }, shared), { summary: __assign(__assign({}, summary), { reported_counts: reported_counts, identity_scope: identity_scope }), coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(total, total) }));
    }
    var collection = report[view.collection];
    var item = collection.slice(view.offset, view.offset + view.limit);
    return (0, result_js_1.ok)(__assign(__assign({ kind: "managed", view: view, item: item }, shared), { identity_scope: identity_scope, source_metadata_status: report.metadata.status, source_coverage: report.coverage, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, item.length, collection.length) }));
};
exports.projectManagedArtifactView = projectManagedArtifactView;
