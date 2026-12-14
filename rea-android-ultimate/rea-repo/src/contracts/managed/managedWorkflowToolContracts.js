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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MANAGED_WORKFLOW_TOOL_CONTRACTS = exports.managedApplicationGraphReferenceInputSchema = exports.managedReconstructionReferenceInputSchema = exports.compareManagedMembersReferenceInputSchema = void 0;
var zod_1 = require("zod");
var evidence_js_1 = require("../../domain/evidence.js");
var managedNativeVerificationSchemas_js_1 = require("../../domain/managed/managedNativeVerificationSchemas.js");
var managedReconstruction_js_1 = require("../../domain/managed/managedReconstruction.js");
var toolOutputSchemaGroups_js_1 = require("../toolOutputSchemaGroups.js");
var managedWorkflowExamples_js_1 = require("./managedWorkflowExamples.js");
var toolEffects_js_1 = require("../toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
/** Inputs for comparing two managed observations carried inline. */
exports.compareManagedMembersReferenceInputSchema = zod_1.z
    .strictObject({
    left: evidence_js_1.evidenceSchema,
    right: evidence_js_1.evidenceSchema,
})
    .superRefine(function (input, context) {
    if (input.left.evidence_id === input.right.evidence_id)
        context.addIssue({
            code: "custom",
            path: ["right"],
            message: "Managed member Evidence must be distinct",
        });
});
/** Inline Evidence input for importing reconstruction. */
exports.managedReconstructionReferenceInputSchema = managedReconstruction_js_1.managedReconstructionImportInputSchema.extend({
    static_members: evidence_js_1.evidenceSchema,
});
var managedApplicationGraphReferenceFacts = {};
var managedApplicationGraphReferenceShape = zod_1.z.strictObject(__assign(__assign({}, managedApplicationGraphReferenceFacts), { managed_artifact: evidence_js_1.evidenceSchema.optional(), managed_members: evidence_js_1.evidenceSchema.optional(), managed_native_boundaries: evidence_js_1.evidenceSchema.optional() }));
/** Inline Evidence sources for managed application graph projection. */
exports.managedApplicationGraphReferenceInputSchema = zod_1.z
    .union([
    managedApplicationGraphReferenceShape.extend({
        managed_artifact: evidence_js_1.evidenceSchema,
    }),
    managedApplicationGraphReferenceShape.extend({
        managed_members: evidence_js_1.evidenceSchema,
    }),
    managedApplicationGraphReferenceShape.extend({
        managed_native_boundaries: evidence_js_1.evidenceSchema,
    }),
])
    .superRefine(function (input, context) {
    var _a, _b, _c;
    var ids = [
        (_a = input.managed_artifact) === null || _a === void 0 ? void 0 : _a.evidence_id,
        (_b = input.managed_members) === null || _b === void 0 ? void 0 : _b.evidence_id,
        (_c = input.managed_native_boundaries) === null || _c === void 0 ? void 0 : _c.evidence_id,
    ].filter(function (id) { return id !== undefined; });
    if (ids.length === 0)
        context.addIssue({
            code: "custom",
            message: "Provide at least one managed Evidence source",
        });
    if (new Set(ids).size !== ids.length)
        context.addIssue({
            code: "custom",
            message: "Managed application graph Evidence IDs must be unique",
        });
});
var comparisonOutputSchema = (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.managedWorkflowOutputSchemas, "compare_managed_members");
var reconstructionOutputSchema = (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.managedWorkflowOutputSchemas, "import_managed_reconstruction");
var nativeVerificationOutputSchema = (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.managedWorkflowOutputSchemas, "verify_managed_native_boundaries");
var managedApplicationGraphOutputSchema = (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.managedWorkflowOutputSchemas, "project_managed_application_graph");
/** Provider-neutral managed-code workflow contracts. */
exports.MANAGED_WORKFLOW_TOOL_CONTRACTS = [
    __assign(__assign({ name: "compare_managed_members" }, (0, toolEffects_js_1.toolContractMetadata)("compare_managed_members")), { description: "Compare two authenticated inspect_managed_members Evidence records using unique-only tiers: exact declared type, name, and CIL/signature; exact declared type, name, and signature (decoded or not); exact declared type, name, and decoded structural method shape; then exact CIL/signature or decoded structural method shape alone, which never takes a member whose own declared type and name remain unpaired on the other side or whose declaring type is unresolved. Signatures compare type operands by name, not by build-local metadata row. Names alone are never a matching basis; a member whose signature was not decoded, or whose same-named counterpart's was not, stays unknown rather than added or removed. Metadata tokens remain build-local coordinates bound to each artifact SHA-256 and MVID, and the tuple digest does not itself remap them.", kind: "application", inputSchema: exports.compareManagedMembersReferenceInputSchema, outputSchema: comparisonOutputSchema, examples: [
            {
                title: "Compare two managed member observations",
                input: {
                    left: managedWorkflowExamples_js_1.MANAGED_MEMBER_COMPARISON_EXAMPLE.left,
                    right: managedWorkflowExamples_js_1.MANAGED_MEMBER_COMPARISON_EXAMPLE.right,
                },
            },
        ] }),
    __assign(__assign({ name: "verify_managed_native_boundaries" }, (0, toolEffects_js_1.toolContractMetadata)("verify_managed_native_boundaries")), { description: "Verify managed P/Invoke/native-boundary declarations against authenticated native export or function Evidence without executing managed code or translating managed metadata tokens into native addresses. The workflow preserves declaration-only, verified, inferred, contradicted, and unresolved states; a name candidate with missing managed or native module identity remains unresolved with its candidate evidence retained.", kind: "application", inputSchema: managedNativeVerificationSchemas_js_1.managedNativeVerificationInputSchema, outputSchema: nativeVerificationOutputSchema, examples: [
            {
                title: "Verify a managed P/Invoke declaration against native Evidence",
                input: {
                    managed_boundaries: managedWorkflowExamples_js_1.MANAGED_NATIVE_VERIFICATION_EXAMPLE.managed_boundaries,
                    native_observations: managedWorkflowExamples_js_1.MANAGED_NATIVE_VERIFICATION_EXAMPLE.native_observations,
                },
            },
        ] }),
    __assign(__assign({ name: "import_managed_reconstruction" }, (0, toolEffects_js_1.toolContractMetadata)("import_managed_reconstruction")), { description: "Import decompiler-produced managed reconstruction against authenticated inspect_managed_members Evidence. The workflow locks each method to artifact SHA-256, MVID, metadata token, signature hash, and the limited decoded-IL tuple hash, records the decompiler identity and options, and marks C# or pseudocode as analyst inference rather than canonical byte observation.", kind: "application", inputSchema: exports.managedReconstructionReferenceInputSchema, outputSchema: reconstructionOutputSchema, examples: [
            {
                title: "Import a decompiler reconstruction for one managed method",
                input: {
                    static_members: managedWorkflowExamples_js_1.MANAGED_RECONSTRUCTION_IMPORT_EXAMPLE.static_members,
                    decompiler: managedWorkflowExamples_js_1.MANAGED_RECONSTRUCTION_IMPORT_EXAMPLE.decompiler,
                    methods: managedWorkflowExamples_js_1.MANAGED_RECONSTRUCTION_IMPORT_EXAMPLE.methods,
                    notes: managedWorkflowExamples_js_1.MANAGED_RECONSTRUCTION_IMPORT_EXAMPLE.notes,
                },
            },
        ] }),
    __assign(__assign({ name: "project_managed_application_graph" }, (0, toolEffects_js_1.toolContractMetadata)("project_managed_application_graph")), { description: "Project authenticated managed artifact, member, and native-boundary Evidence into the provider-neutral application graph without executing managed code, loading assemblies, or translating managed metadata tokens to native addresses. The graph preserves managed static observations as managed-specific nodes linked to source Evidence.", kind: "application", inputSchema: exports.managedApplicationGraphReferenceInputSchema, outputSchema: managedApplicationGraphOutputSchema, examples: [
            {
                title: "Project static managed observations into an application graph",
                input: {
                    managed_members: managedWorkflowExamples_js_1.MANAGED_APPLICATION_GRAPH_EXAMPLE.managed_members,
                },
            },
        ] }),
];
