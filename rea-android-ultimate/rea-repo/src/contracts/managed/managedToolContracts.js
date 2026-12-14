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
exports.isManagedToolName = exports.MANAGED_TOOL_CONTRACTS = exports.managedMembersInputSchema = exports.managedArtifactInputSchema = exports.managedTargetInputSchema = void 0;
var zod_1 = require("zod");
var node_path_1 = require("node:path");
var toolOutputSchemaGroups_js_1 = require("../toolOutputSchemaGroups.js");
var toolEffects_js_1 = require("../toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var localPath_js_1 = require("../../domain/localPath.js");
var analysisDetail_js_1 = require("../analysisDetail.js");
/** Exact caller boundary for execution-free PE/CLI triage and identity. */
exports.managedTargetInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema
        .refine(node_path_1.isAbsolute, {
        message: "path must be an absolute local filesystem path (for example /tmp/Example.dll or C:\\Example.dll)",
    })
        .describe("Explicit absolute managed PE/CLI path; omit to reuse the previously selected managed target")
        .optional(),
});
/** Delivery selection belongs to artifact and member inspection, not native queries. */
exports.managedArtifactInputSchema = exports.managedTargetInputSchema.extend({
    detail: analysisDetail_js_1.analysisDetailSchema.unwrap().optional(),
});
/** Member inspection may select declaring types before members are decoded. */
exports.managedMembersInputSchema = exports.managedArtifactInputSchema.extend({
    type_names: zod_1.z
        .array(zod_1.z
        .string()
        .min(1)
        .describe("Exact declaring-type full_name: namespace-qualified for top-level types (System.Threading.Monitor); nested types report their bare name, so it selects every nested type of that name"))
        .min(1)
        .refine(function (names) { return new Set(names).size === names.length; }, {
        message: "type_names must not repeat a name",
    })
        .meta({ uniqueItems: true })
        .describe("Inspect only the fields, methods, call edges, and field accesses declared by these exact type full names, and the user strings their method bodies load; omit to inspect every type. Unmatched names are reported in selection.unmatched_type_names.")
        .optional(),
});
var outputSchema = (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.managedOutputSchemas, "inspect_managed_artifact");
var memberOutputSchema = (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.managedOutputSchemas, "inspect_managed_members");
var nativeBoundaryOutputSchema = (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.managedOutputSchemas, "inspect_managed_native_boundaries");
/** Read-only managed artifact contracts. */
exports.MANAGED_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_managed_artifact" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_managed_artifact")), { description: 'Inspect an explicit PE/CLI path, or the selected managed target, without loading or executing target code. Omitted or complete detail returns complete metadata inventories with original coverage. Select detail: "summary" on the first call for complete identity, PE/CLI, classification with its evidence, module/MVID, assembly, frameworks, returned-collection counts, coverage/issues and limitations. It retains complete Evidence and returns a distinct linked inspect_analysis_view summary. Page original references/resources/attributes with view kind managed and normalized_result.parent_evidence_id. Counts cover producer-returned rows; partial, unavailable or malformed metadata remains explicit and tokens remain build-local.', kind: "managed-provider", inputSchema: exports.managedArtifactInputSchema, outputSchema: outputSchema, examples: [
            {
                title: "Example inspect managed artifact request",
                input: { path: "/tmp/Example.dll" },
            },
            {
                title: "Inspect identity and coverage without unrelated metadata inventories",
                input: { path: "/tmp/Example.dll", detail: "summary" },
            },
        ] }),
    __assign(__assign({ name: "inspect_managed_members" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_managed_members")), { description: 'Inspect PE/CLI metadata members, signatures, raw CIL hashes, decoded-instruction-tuple hashes, separately reported exception regions, call edges, field-access anchors, and the #US string literals that ldstr loads, without loading or executing target code. Select type_names to decode only the members of those exact declaring types and the literals their bodies load, which keeps large assemblies such as a base class library within the representation budget. Metadata tokens are reported as build-local coordinates bound to the artifact SHA-256 and MVID; the tuple hash does not resolve them or fully commit control flow. Omitted or complete detail returns every collection, including the assembly-wide member_refs and exported_types, which type_names does not narrow. Select detail: "summary" for identity, metadata status, selection with unmatched names, coverage/issues, limitations and per-collection counts; it retains complete Evidence and returns a linked inspect_analysis_view summary. Page original rows with view kind managed-members, normalized_result.parent_evidence_id and collection types/exported_types/fields/methods/member_refs/call_edges/field_accesses/user_strings.', kind: "managed-provider", inputSchema: exports.managedMembersInputSchema, outputSchema: memberOutputSchema, examples: [
            {
                title: "Example inspect managed members request",
                input: {},
            },
            {
                title: "Example inspect selected managed types request",
                input: {
                    path: "/tmp/mscorlib.dll",
                    type_names: ["System.Threading.Monitor"],
                },
            },
            {
                title: "Summarize selected managed types and retain their members",
                input: {
                    path: "/tmp/mscorlib.dll",
                    type_names: ["System.Threading.Monitor"],
                    detail: "summary",
                },
            },
        ] }),
    __assign(__assign({ name: "inspect_managed_native_boundaries" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_managed_native_boundaries")), { description: "Inspect PE/CLI ModuleRef, ImplMap/PInvoke declarations, CLI native-header indicators, and non-IL method implementation flags without loading or executing target code. Results are managed declarations and degraded native-boundary observations, not verified native exports or addresses.", kind: "managed-provider", inputSchema: exports.managedTargetInputSchema, outputSchema: nativeBoundaryOutputSchema, examples: [
            {
                title: "Example inspect managed/native boundary request",
                input: {},
            },
        ] }),
];
/** Parse whether an analysis operation belongs to the managed static tools. */
var isManagedToolName = function (name) {
    return exports.MANAGED_TOOL_CONTRACTS.some(function (contract) { return contract.name === name; });
};
exports.isManagedToolName = isManagedToolName;
