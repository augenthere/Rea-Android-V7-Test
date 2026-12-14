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
exports.ARTIFACT_ANALYSIS_OPERATIONS = exports.ARTIFACT_TOOL_CONTRACTS = exports.artifactExtractionExecutionSchema = exports.artifactExtractionInputSchema = exports.artifactInspectionInputSchema = exports.artifactInventoryInputSchema = void 0;
var zod_1 = require("zod");
var toolOutputSchemaGroups_js_1 = require("./toolOutputSchemaGroups.js");
var artifactIntegrityPolicy_js_1 = require("../domain/artifactIntegrityPolicy.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var toolEffects_js_1 = require("./toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var appleAssetCatalog_js_1 = require("../domain/apple/appleAssetCatalog.js");
var dylibResolution_js_1 = require("../domain/apple/dylibResolution.js");
var keyedArchive_js_1 = require("../domain/apple/keyedArchive.js");
var localPath_js_1 = require("../domain/localPath.js");
var analysisDetail_js_1 = require("./analysisDetail.js");
/** Exact caller boundary for deterministic artifact inventory. */
exports.artifactInventoryInputSchema = zod_1.z.strictObject({
    integrity_policy: artifactIntegrityPolicy_js_1.artifactIntegrityPolicySchema,
});
/** Delivery selection belongs to the adapter, not the inventory producer. */
exports.artifactInspectionInputSchema = exports.artifactInventoryInputSchema.extend({
    detail: analysisDetail_js_1.analysisDetailSchema
        .unwrap()
        .optional()
        .describe("Omitted or complete returns the complete inspection Evidence. summary retains that complete Evidence in this session and returns its inspect_analysis_view summary; use normalized_result.parent_evidence_id for inventory views."),
});
/** Extraction needs no selector: it materializes every regular child file. */
exports.artifactExtractionInputSchema = zod_1.z.strictObject({
    integrity_policy: artifactIntegrityPolicy_js_1.artifactIntegrityPolicySchema,
});
/** Provider input containing the destination chosen by the local adapter. */
exports.artifactExtractionExecutionSchema = exports.artifactExtractionInputSchema.extend({
    output_root: localPath_js_1.localPathStringSchema,
});
var exampleInputSchema = zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema);
var examples = {
    inspect_artifact: {},
    extract_artifact: {},
    decode_interface_builder: {},
    inspect_asset_catalog: { offset: 0, limit: 1000 },
    inspect_keyed_archive: { path: "Contents/Resources/Model.plist" },
    trace_dylib_resolution: {
        roots: ["Contents/MacOS/App"],
        architecture: "arm64",
    },
};
var artifact = function (name, description, inputSchema) {
    var _a;
    var outputSchema = (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.artifactOutputSchemas, name);
    return __assign(__assign({ name: name }, (0, toolEffects_js_1.toolContractMetadata)(name)), { description: description, kind: "artifact-provider", inputSchema: inputSchema, outputSchema: outputSchema, examples: [
            {
                title: "Example ".concat(name.replaceAll("_", " "), " request"),
                input: exampleInputSchema.parse((_a = examples[name]) !== null && _a !== void 0 ? _a : {}),
            },
        ] });
};
/** Artifact-graph inventory and safe extraction contracts. */
exports.ARTIFACT_TOOL_CONTRACTS = [
    artifact("inspect_artifact", "Inspect an active archive or application package in one call. By default returns the complete content-addressed artifact graph once, as the typed nested inventory Evidence, with root and integrity observations, integrity contradictions, hypotheses, unexplored branches, limitations, and next probes inline. Optional detail summary retains the complete inspection and returns its derived summary view; read exact paths or inventory pages with inspect_analysis_view using parent_evidence_id. This changes delivery, not inventory coverage. Read-only DMG mounting is used automatically on supported macOS hosts. Integrity mismatches fail by default; record-and-continue keeps mismatches explicitly untrusted. It does not extract files; use extract_artifact to materialize its regular contents.", exports.artifactInspectionInputSchema),
    artifact("extract_artifact", "Extract all regular files from the active archive or application package into a fresh temporary directory chosen by REA. The result includes its location. Rejects traversal and symlink escapes, never overwrites, and verifies cleanup. Integrity mismatches fail by default; record-and-continue extracts the observed bytes and returns each mismatch as an explicitly untrusted integrity contradiction.", exports.artifactExtractionInputSchema),
    artifact("decode_interface_builder", "Decode compiled storyboard and nib archives inside the active Apple app bundle, including keyed property lists and NIBArchive object tables, into a bounded object, hierarchy, and connection graph. This is static archive parsing; unrecognized archive classes and unresolved code handlers remain explicit unknowns. A full app graph is often several megabytes; detail summary retains it and returns documents with node, edge and coverage counts, then page rows, optionally one document's, with inspect_analysis_view kind interface-builder.", zod_1.z.strictObject({
        max_documents: zod_1.z.number().int().min(1).max(64).default(64),
        max_objects: zod_1.z.number().int().min(1).max(20000).default(20000),
        max_connections: zod_1.z.number().int().min(1).max(40000).default(40000),
        detail: analysisDetail_js_1.analysisDetailSchema
            .unwrap()
            .optional()
            .describe("Omitted or complete returns the complete decoded graph Evidence. summary retains that complete Evidence in this session and returns its inspect_analysis_view summary; use normalized_result.parent_evidence_id for interface-builder pages."),
    })),
    artifact("inspect_keyed_archive", "Inspect one Foundation NSKeyedArchiver plist in the active app bundle as original object-table nodes, class descriptors, named roots, and UID edges. Preserves shared and cyclic references without instantiating classes. The path is relative to the bundle; root selection and object pagination preserve original identities.", keyedArchive_js_1.keyedArchiveInputSchema),
    artifact("inspect_asset_catalog", "Inspect compiled Assets.car metadata in an active Apple app bundle. Returns stable paginated catalog and rendition records with raw assetutil metadata and catalog digests; rendition bytes are not extracted.", appleAssetCatalog_js_1.appleAssetCatalogInputSchema),
    artifact("trace_dylib_resolution", "Trace how dyld would resolve each Mach-O dylib load for the active Mach-O, or for every executable in the active .app bundle (the main app, XPC services, extensions, login items, helpers). Expands @executable_path, @loader_path, and @rpath through each process's LC_RPATH stack in dependents-first load order, and reports every candidate path with its outcome, the resolved image and digest, weak, re-export, and upward flags, and derived findings such as unresolved required loads or absent earlier @rpath candidates. Pure header parsing: nothing is executed, and absolute or system paths outside the analyzed root stay undetermined. Select roots or one architecture to narrow large bundles.", dylibResolution_js_1.dylibResolutionInputSchema),
];
/** Provider operations; inventory remains an internal primitive of inspection. */
exports.ARTIFACT_ANALYSIS_OPERATIONS = __spreadArray([
    "inventory_artifact"
], exports.ARTIFACT_TOOL_CONTRACTS.map(function (_a) {
    var name = _a.name;
    return name;
}), true);
