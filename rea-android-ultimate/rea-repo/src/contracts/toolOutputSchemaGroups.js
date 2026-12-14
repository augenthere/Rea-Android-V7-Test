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
exports.electronFuseOutputSchemas = exports.sessionOutputSchemas = exports.managedWorkflowOutputSchemas = exports.managedOutputSchemas = exports.artifactOutputSchemas = exports.nativeOutputSchemas = exports.enhancedOutputSchemas = exports.officialOutputSchemas = void 0;
var zod_1 = require("zod");
var bytePattern_js_1 = require("../domain/native/bytePattern.js");
var analysisView_js_1 = require("../domain/analysisView/analysisView.js");
var evidenceRecordSummary_js_1 = require("../domain/evidenceRecordSummary.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var rawBinary_js_1 = require("../domain/rawBinary.js");
var nativeFunctionAnnotations_js_1 = require("../domain/native/nativeFunctionAnnotations.js");
var nativeLoadImage_js_1 = require("../domain/native/nativeLoadImage.js");
var nativeUiObservation_js_1 = require("../domain/native/nativeUiObservation.js");
var nativeValueTrace_js_1 = require("../domain/native/nativeValueTrace.js");
var nativeDataType_js_1 = require("../domain/native/nativeDataType.js");
var nativeCallObservation_js_1 = require("../domain/native/nativeCallObservation.js");
var nativeInstruction_js_1 = require("../domain/native/nativeInstruction.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var residualUnknown_js_1 = require("../domain/residualUnknown.js");
var evidenceBundle_js_1 = require("../domain/evidenceBundle.js");
var processComparison_js_1 = require("../domain/process/processComparison.js");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var nativeApiBoundary_js_1 = require("../domain/native/nativeApiBoundary.js");
var nativeInspection_js_1 = require("../domain/native/nativeInspection.js");
var artifactGraph_js_1 = require("../domain/artifactGraph.js");
var artifactInspection_js_1 = require("../domain/artifactInspection.js");
var interfaceBuilderGraph_js_1 = require("../domain/apple/interfaceBuilderGraph.js");
var dylibResolution_js_1 = require("../domain/apple/dylibResolution.js");
var keyedArchive_js_1 = require("../domain/apple/keyedArchive.js");
var appleAssetCatalog_js_1 = require("../domain/apple/appleAssetCatalog.js");
var managedArtifact_js_1 = require("../domain/managed/managedArtifact.js");
var managedMemberComparison_js_1 = require("../domain/managed/managedMemberComparison.js");
var managedNativeVerificationSchemas_js_1 = require("../domain/managed/managedNativeVerificationSchemas.js");
var managedReconstruction_js_1 = require("../domain/managed/managedReconstruction.js");
var managedApplicationGraph_js_1 = require("../domain/managed/managedApplicationGraph.js");
var artifactComparison_js_1 = require("../domain/artifactComparison.js");
var functionComparisonSchemas_js_1 = require("../domain/functionComparisonSchemas.js");
var bundleComparison_js_1 = require("../domain/bundleComparison.js");
var changedBehavior_js_1 = require("../domain/changedBehavior.js");
var callPathSchemas_js_1 = require("../domain/callPathSchemas.js");
var staticRuntimeCorrelation_js_1 = require("../domain/staticRuntimeCorrelation.js");
var reconstructionVerificationSchemas_js_1 = require("../domain/reconstructionVerificationSchemas.js");
var errorSchemas_js_1 = require("./errorSchemas.js");
var relationshipCoverage_js_1 = require("../domain/relationshipCoverage.js");
var objcSwiftMetadata_js_1 = require("../domain/native/objcSwiftMetadata.js");
var nativeInvestigationGraph_js_1 = require("../domain/native/nativeInvestigationGraph.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var processCapture_js_1 = require("../domain/process/processCapture.js");
var electronFuses_js_1 = require("../domain/electron/electronFuses.js");
var contextFacetSchema = zod_1.z.discriminatedUnion("state", [
    zod_1.z.object({ state: zod_1.z.literal("available"), value: jsonValue_js_1.jsonValueSchema }),
    zod_1.z.object({
        state: zod_1.z.literal("unavailable"),
        reason: zod_1.z.string(),
        remediation: zod_1.z.string(),
    }),
]);
var bookmarkFacetSchema = zod_1.z.discriminatedUnion("state", [
    zod_1.z.object({
        state: zod_1.z.literal("available"),
        value: zod_1.z.array(hopperValues_js_1.analysisBookmarkSchema),
    }),
    zod_1.z.object({
        state: zod_1.z.literal("unavailable"),
        reason: zod_1.z.string(),
        remediation: zod_1.z.string(),
    }),
]);
/** Exact structured-content schemas shared by direct analysis providers. */
exports.officialOutputSchemas = {
    search_bytes: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(bytePattern_js_1.byteSearchResultSchema),
    annotate_native_function: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeFunctionAnnotations_js_1.nativeFunctionAnnotationsSchema),
    inspect_native_load_image: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeLoadImage_js_1.nativeLoadImageSchema),
    inspect_native_data_type: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeDataType_js_1.nativeDataTypeSchema),
    inspect_native_instruction: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeInstruction_js_1.nativeInstructionSchema),
    resolve_native_call_targets: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeInstruction_js_1.nativeCallTargetsSchema),
    address_name: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(toolOutputSchemaPrimitives_js_1.nullableText),
    comment: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(toolOutputSchemaPrimitives_js_1.nullableText),
    current_address: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.string()),
    current_procedure: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.string()),
    current_document: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.string()),
    goto_address: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.string()),
    inline_comment: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(toolOutputSchemaPrimitives_js_1.nullableText),
    list_bookmarks: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.array(hopperValues_js_1.analysisBookmarkSchema)),
    list_documents: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.array(zod_1.z.string())),
    list_names: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.array(toolOutputSchemaPrimitives_js_1.addressedValue)),
    list_procedures: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.array(toolOutputSchemaPrimitives_js_1.addressedValue)),
    list_segments: toolOutputSchemaPrimitives_js_1.segmentOutput,
    list_strings: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.array(hopperValues_js_1.analysisStringSchema)),
    next_address: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.string()),
    prev_address: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.string()),
    procedure_address: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.string()),
    procedure_assembly: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.string()),
    procedure_callees: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(toolOutputSchemaPrimitives_js_1.addressList),
    procedure_callers: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(toolOutputSchemaPrimitives_js_1.addressList),
    procedure_info: toolOutputSchemaPrimitives_js_1.procedureInfoOutput,
    read_function_instructions: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(hopperValues_js_1.functionInstructionWindowSchema),
    read_bytes: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.object({
        address: zod_1.z.string(),
        requested_bytes: zod_1.z.number().int().min(1),
        returned_bytes: zod_1.z.number().int().min(0),
        bytes_hex: zod_1.z.string().regex(/^(?:[a-f0-9]{2})*$/u),
        complete: zod_1.z.boolean(),
    })),
    address_to_file_offset: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.object({
        address: zod_1.z.string(),
        file_offset: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
        provider_file_offset: zod_1.z
            .number()
            .int()
            .min(0)
            .max(Number.MAX_SAFE_INTEGER)
            .exactOptional()
            .describe("Original coordinate returned by the provider's mapping API."),
        image_base_file_offset: zod_1.z
            .number()
            .int()
            .min(0)
            .max(Number.MAX_SAFE_INTEGER)
            .exactOptional()
            .describe("File offset of the loaded image within its source container; zero for a thin executable."),
        source_path: zod_1.z
            .string()
            .exactOptional()
            .describe("Observed original executable path used to verify the file mapping."),
    })),
    procedure_references: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.object({
        procedure: hopperValues_js_1.procedureIdentitySchema,
        direction: zod_1.z.enum(["incoming", "outgoing"]),
        reference_kinds_available: zod_1.z.boolean(),
        unresolved_calls: zod_1.z.array(hopperValues_js_1.unresolvedCallSchema),
        references: zod_1.z.array(hopperValues_js_1.referenceEdgeSchema),
    })),
    procedure_pseudo_code: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(toolOutputSchemaPrimitives_js_1.nullableText),
    resolve_containing_procedure: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(toolOutputSchemaPrimitives_js_1.containingProcedureResolution),
    search_procedures: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.array(zod_1.z.object({ address: zod_1.z.string(), value: zod_1.z.string() }))),
    search_strings: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.array(hopperValues_js_1.analysisStringSchema)),
    set_address_name: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.boolean()),
    set_addresses_names: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.record(zod_1.z.string(), zod_1.z.boolean())),
    set_bookmark: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.boolean()),
    set_comment: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.boolean()),
    set_inline_comment: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.boolean()),
    unset_bookmark: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.boolean()),
    xrefs: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(toolOutputSchemaPrimitives_js_1.addressList),
};
var literalTraceOutput = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.object({
    query: zod_1.z.string(),
    search_mode: zod_1.z.literal("literal"),
    matches: zod_1.z.array(zod_1.z.object({
        type: zod_1.z.enum(["string", "procedure"]),
        address: zod_1.z.string(),
        value: zod_1.z.string(),
    })),
    references: zod_1.z.array(zod_1.z.object({
        target_address: zod_1.z.string(),
        source_address: zod_1.z.string(),
        containing_procedure: toolOutputSchemaPrimitives_js_1.containingProcedureResolution,
    })),
    truncated: zod_1.z.boolean(),
    residual_unknowns: zod_1.z.array(zod_1.z.string()),
}));
var callPathTraceOutput = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.object({
    start: zod_1.z.string(),
    goal: zod_1.z.string().nullable(),
    direction: zod_1.z.enum(["forward", "backward"]),
    goal_status: zod_1.z.enum(["not_requested", "reached", "not_reached", "unknown"]),
    nodes: zod_1.z.array(zod_1.z.object({
        address: zod_1.z.string(),
        depth: zod_1.z.number().int().min(0),
    })),
    edges: zod_1.z.array(zod_1.z.object({
        source_address: zod_1.z.string(),
        target_address: zod_1.z.string(),
        discovery_depth: zod_1.z.number().int().min(1),
    })),
    traversal_path: zod_1.z.array(zod_1.z.string()),
    failures: zod_1.z.array(zod_1.z.object({
        address: zod_1.z.string(),
        error: errorSchemas_js_1.analysisErrorProjectionSchema,
    })),
    relationship_coverage: zod_1.z.record(zod_1.z.string(), relationshipCoverage_js_1.relationshipCoverageSchema),
    traversal: zod_1.z.object({
        nodes_visited: zod_1.z.number().int().min(1),
    }),
    truncated: zod_1.z.boolean(),
    residual_unknowns: zod_1.z.array(zod_1.z.string()),
    limitations: zod_1.z.array(zod_1.z.string()),
}));
/** Identity facts attached to one requested batch selector. */
var batchProcedureIdentity = zod_1.z.discriminatedUnion("status", [
    zod_1.z.object({
        status: zod_1.z.literal("resolved"),
        address: zod_1.z.string().min(1).describe("Observed canonical procedure entry."),
        name: zod_1.z
            .string()
            .nullable()
            .describe("Provider's entry label, or null when unavailable."),
        name_error: errorSchemas_js_1.analysisErrorProjectionSchema.optional(),
    }),
    zod_1.z.object({
        status: zod_1.z.literal("unknown"),
        error: errorSchemas_js_1.analysisErrorProjectionSchema,
    }),
]);
/** Exact structured-content schemas for composed analysis workflows. */
exports.enhancedOutputSchemas = {
    inspect_native_dispatch_metadata: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(objcSwiftMetadata_js_1.nativeDispatchMetadataResultSchema),
    trace_native_values: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeValueTrace_js_1.nativeValueTraceSchema),
    trace_native_ui_action: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeInvestigationGraph_js_1.nativeInvestigationTraceSchema),
    get_objc_classes: (0, toolOutputSchemaPrimitives_js_1.symbolDiscoveryOutput)("classes"),
    get_objc_protocols: (0, toolOutputSchemaPrimitives_js_1.symbolDiscoveryOutput)("protocols"),
    batch_decompile: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.object({
        items: zod_1.z.array(zod_1.z.discriminatedUnion("status", [
            zod_1.z.object({
                address: zod_1.z
                    .string()
                    .describe("Original caller-selected symbol or address."),
                procedure: batchProcedureIdentity,
                status: zod_1.z.literal("ok"),
                pseudocode: zod_1.z.string().min(1),
            }),
            zod_1.z.object({
                address: zod_1.z
                    .string()
                    .describe("Original caller-selected symbol or address."),
                procedure: batchProcedureIdentity,
                status: zod_1.z.literal("error"),
                error: errorSchemas_js_1.analysisErrorProjectionSchema,
            }),
        ])),
        total: zod_1.z.number().int().min(0),
        succeeded: zod_1.z.number().int().min(0),
        failed: zod_1.z.number().int().min(0),
    })),
    get_call_graph: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.strictObject({
        graph: zod_1.z.record(zod_1.z.string(), zod_1.z.array(toolOutputSchemaPrimitives_js_1.graphNode)),
        limitations: zod_1.z.array(zod_1.z.string()),
    })),
    analyze_swift_types: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.object({
        total: zod_1.z.number().int().min(0),
        categories: zod_1.z.record(zod_1.z.string(), zod_1.z.object({
            count: zod_1.z.number().int().min(0),
            items: zod_1.z.array(toolOutputSchemaPrimitives_js_1.addressedEntry.extend({
                mangled_names: zod_1.z.array(zod_1.z.string()),
            })),
        })),
        unclassified: zod_1.z.array(toolOutputSchemaPrimitives_js_1.addressedEntry.extend({
            mangled_names: zod_1.z.array(zod_1.z.string()),
            reason: zod_1.z.enum(["category_not_decoded", "conflicting_categories"]),
        })),
        limitations: zod_1.z.array(zod_1.z.string()),
        symbol_inventory_error: errorSchemas_js_1.analysisErrorProjectionSchema.exactOptional(),
    })),
    find_xrefs_to_name: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.discriminatedUnion("status", [
        zod_1.z.object({
            status: zod_1.z.literal("resolved"),
            name: zod_1.z.string(),
            address: zod_1.z.string(),
            xrefs: toolOutputSchemaPrimitives_js_1.addressList,
        }),
        zod_1.z.object({
            status: zod_1.z.literal("unresolved"),
            name: zod_1.z.string(),
            reason: zod_1.z.literal("name_not_found"),
        }),
    ])),
    binary_overview: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.object({
        document: zod_1.z.string(),
        image_base: zod_1.z.string().min(1).optional(),
        segments: zod_1.z
            .array(zod_1.z.object({
            name: zod_1.z.string(),
            start: zod_1.z.string(),
            end: zod_1.z.string(),
            length: zod_1.z.number().min(0).nullable(),
            image_base: zod_1.z.string().exactOptional(),
            address_space: zod_1.z.string().exactOptional(),
        }))
            .optional(),
        segment_count: zod_1.z.number().int().min(0).optional(),
        procedure_count: zod_1.z.number().int().min(0),
        string_count: zod_1.z.number().int().min(0),
    })),
    analyze_function: toolOutputSchemaPrimitives_js_1.functionDossierOutput,
    inspect_native_api: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeApiBoundary_js_1.nativeApiInspectionResultSchema),
    trace_feature: literalTraceOutput,
    trace_call_path: callPathTraceOutput,
};
/** Exact Evidence schemas for provider-neutral native inspection. */
exports.nativeOutputSchemas = {
    observe_native_ui: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeUiObservation_js_1.nativeUiResultSchema),
    capture_native_ui_scenario: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeUiObservation_js_1.nativeUiResultSchema),
    observe_native_calls: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeCallObservation_js_1.nativeCallObservationResultSchema),
    inspect_macho: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.union([nativeInspection_js_1.inspectMachoSchema, analysisView_js_1.machoSummaryViewResultSchema])),
    inspect_signature: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeInspection_js_1.inspectSignatureSchema),
    inspect_plist: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeInspection_js_1.inspectPlistSchema),
    list_architectures: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeInspection_js_1.listArchitecturesSchema),
    demangle_swift: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(nativeInspection_js_1.demangleSwiftSchema),
};
/** Exact Evidence schemas for provider-neutral artifact graph operations. */
exports.artifactOutputSchemas = {
    inspect_artifact: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.union([
        artifactInspection_js_1.artifactInspectionResultSchema,
        analysisView_js_1.artifactInventorySummaryViewResultSchema,
    ])),
    extract_artifact: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(artifactGraph_js_1.artifactExtractionResultSchema),
    decode_interface_builder: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.union([
        interfaceBuilderGraph_js_1.interfaceBuilderAnalysisSchema,
        analysisView_js_1.interfaceBuilderSummaryViewResultSchema,
    ])),
    inspect_keyed_archive: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(keyedArchive_js_1.keyedArchiveResultSchema),
    inspect_asset_catalog: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(appleAssetCatalog_js_1.appleAssetCatalogResultSchema),
    trace_dylib_resolution: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(dylibResolution_js_1.dylibResolutionResultSchema),
};
/** Exact Evidence schema for execution-free managed static analysis. */
exports.managedOutputSchemas = {
    inspect_managed_artifact: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.union([
        managedArtifact_js_1.managedArtifactInspectionSchema,
        analysisView_js_1.managedArtifactSummaryViewResultSchema,
    ])),
    inspect_managed_members: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.union([
        managedArtifact_js_1.managedMemberInspectionSchema,
        analysisView_js_1.managedMemberSummaryViewResultSchema,
    ])),
    inspect_managed_native_boundaries: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(managedArtifact_js_1.managedNativeBoundaryInspectionSchema),
};
/** Exact Evidence schema for provider-neutral managed workflows. */
exports.managedWorkflowOutputSchemas = {
    compare_managed_members: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(managedMemberComparison_js_1.managedMemberComparisonResultSchema),
    verify_managed_native_boundaries: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(managedNativeVerificationSchemas_js_1.managedNativeVerificationResultSchema),
    import_managed_reconstruction: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(managedReconstruction_js_1.managedReconstructionImportResultSchema),
    project_managed_application_graph: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(managedApplicationGraph_js_1.managedApplicationGraphResultSchema),
};
var lifecycleTargetFields = {
    path: zod_1.z.string(),
    kind: toolOutputSchemaPrimitives_js_1.targetKindSchema,
    sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
};
var detectedLifecycleTargetSchema = zod_1.z.object(__assign(__assign({}, lifecycleTargetFields), { format: toolOutputSchemaPrimitives_js_1.targetFormatSchema.exclude(["raw-binary"]), architecture: zod_1.z
        .enum(binaryTargetTypes_js_1.BINARY_ARCHITECTURES)
        .exclude(__spreadArray([], binaryTargetTypes_js_1.RAW_ONLY_ARCHITECTURES, true))
        .nullable() }));
var rawLifecycleTargetSchema = zod_1.z.object(__assign(__assign({}, lifecycleTargetFields), { format: zod_1.z.literal("raw-binary"), kind: zod_1.z.literal("executable"), architecture: rawBinary_js_1.binaryArchitectureSchema, entry_point: rawBinary_js_1.rawBinaryEntryPointSchema.describe("Canonical caller-selected address where raw file offset 0 is mapped and execution is seeded.") }));
/** Exact structured-content schemas for target lifecycle operations. */
exports.sessionOutputSchemas = {
    open_binary: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(zod_1.z.discriminatedUnion("format", [
        detectedLifecycleTargetSchema,
        rawLifecycleTargetSchema,
    ])),
    close_binary: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(zod_1.z.union([
        zod_1.z.null(),
        zod_1.z.object({
            path: zod_1.z.string(),
            bytes: zod_1.z.number().int().min(0),
            primitive_entries: zod_1.z
                .number()
                .int()
                .min(0)
                .describe("Retained eligible primitive query bindings."),
            workflow_entries: zod_1.z
                .number()
                .int()
                .min(0)
                .describe("Retained eligible composed workflow bindings."),
            evidence_records: zod_1.z
                .number()
                .int()
                .min(0)
                .describe("All retained Evidence records, including observations without replay bindings."),
        }),
    ])),
    binary_session: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(zod_1.z.union([
        toolOutputSchemaPrimitives_js_1.sessionProvider.extend({ open: zod_1.z.literal(false) }),
        toolOutputSchemaPrimitives_js_1.sessionProvider.extend(__assign({ open: zod_1.z.literal(true) }, detectedLifecycleTargetSchema.shape)),
        toolOutputSchemaPrimitives_js_1.sessionProvider.extend(__assign({ open: zod_1.z.literal(true) }, rawLifecycleTargetSchema.shape)),
    ])),
    export_evidence_bundle: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(zod_1.z.object({
        path: zod_1.z.string(),
        bytes: zod_1.z.number().int().min(0),
        records: zod_1.z.number().int().min(0),
        unknowns: zod_1.z.number().int().min(0),
    })),
    get_evidence_bundle: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(zod_1.z.union([evidenceBundle_js_1.evidenceBundleSchema, evidenceRecordSummary_js_1.evidenceBundleSummarySchema])),
    get_navigation_context: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(zod_1.z.object({
        document: zod_1.z.string(),
        address: zod_1.z.string(),
        procedure: zod_1.z.union([zod_1.z.string(), zod_1.z.null()]),
    })),
    inspect_address_context: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(zod_1.z.object({
        address: zod_1.z.string(),
        document: zod_1.z.string().nullable(),
        name: contextFacetSchema,
        procedure: contextFacetSchema,
        comment: contextFacetSchema,
        inline_comment: contextFacetSchema,
        bookmarks: bookmarkFacetSchema,
    })),
    import_evidence_bundle: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(zod_1.z.object({
        imported: zod_1.z.number().int().min(0),
        unknowns_added: zod_1.z.number().int().min(0),
        total: zod_1.z.number().int().min(0),
    })),
    capture_process_scenario: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(processCapture_js_1.processCaptureSchema),
    compare_process_captures: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(processComparison_js_1.processCaptureComparisonSchema),
    compare_artifacts: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(artifactComparison_js_1.artifactComparisonResultSchema),
    compare_functions: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(functionComparisonSchemas_js_1.functionComparisonResultSchema),
    compare_bundles: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(bundleComparison_js_1.bundleComparisonResultSchema),
    find_changed_behavior: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(changedBehavior_js_1.changedBehaviorResultSchema),
    build_call_path: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(callPathSchemas_js_1.callPathResultSchema),
    correlate_static_and_runtime: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(staticRuntimeCorrelation_js_1.staticRuntimeCorrelationResultSchema),
    verify_reconstruction: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(reconstructionVerificationSchemas_js_1.reconstructionVerificationResultSchema),
    list_unknowns: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(zod_1.z.object({
        items: zod_1.z.array(residualUnknown_js_1.residualUnknownSchema),
        total: zod_1.z.number().int().min(0),
        offset: zod_1.z.number().int().min(0),
        next_offset: zod_1.z.number().int().min(0).nullable(),
    })),
    record_unknown: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(residualUnknown_js_1.residualUnknownSchema),
    update_unknown: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(residualUnknown_js_1.residualUnknownSchema),
    verify_unknown_resolution: (0, toolOutputSchemaPrimitives_js_1.lifecycleResultOf)(zod_1.z.object({
        valid: zod_1.z.boolean(),
        truthVerified: zod_1.z.boolean(),
        unknown: residualUnknown_js_1.residualUnknownSchema,
    })),
};
/** Exact Evidence schema for read-only Electron fuse inspection. */
exports.electronFuseOutputSchemas = {
    inspect_electron_fuses: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(electronFuses_js_1.electronFuseReportSchema),
};
