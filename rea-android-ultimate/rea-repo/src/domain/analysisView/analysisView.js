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
exports.projectAnalysisView = exports.sealAnalysisView = exports.analysisViewResultSchema = exports.dartAotSummaryViewResultSchema = exports.pcapCaptureSummaryViewResultSchema = exports.androidPackageSummaryViewResultSchema = exports.webNetworkCaptureSummaryViewResultSchema = exports.managedMemberSummaryViewResultSchema = exports.managedArtifactSummaryViewResultSchema = exports.evmInterfaceSummaryViewResultSchema = exports.interfaceBuilderSummaryViewResultSchema = exports.machoSummaryViewResultSchema = exports.wasmArtifactSummaryViewResultSchema = exports.artifactInventorySummaryViewResultSchema = exports.javascriptModuleReferencesViewResultSchema = exports.javascriptApplicationSummaryViewResultSchema = exports.binaryLayoutSummaryViewResultSchema = exports.inspectAnalysisViewInputSchema = exports.analysisViewSourceSchema = exports.analysisViewRequestSchema = void 0;
var zod_1 = require("zod");
var javascriptModuleReferences_js_1 = require("./javascriptModuleReferences.js");
var javascriptApplicationCoverage_js_1 = require("./javascriptApplicationCoverage.js");
var javascriptFactsView_js_1 = require("./javascriptFactsView.js");
var javascriptSourceSelection_js_1 = require("../javascript/javascriptSourceSelection.js");
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var digests_js_1 = require("../digests.js");
var evidence_js_1 = require("../evidence.js");
var jsonValue_js_1 = require("../jsonValue.js");
var result_js_1 = require("../result.js");
var binaryLayout_js_1 = require("../native/binaryLayout.js");
var hopperValues_js_1 = require("../hopperValues.js");
var artifactGraph_js_1 = require("../artifactGraph.js");
var artifactInspection_js_1 = require("../artifactInspection.js");
var javascriptApplicationAnalysis_js_1 = require("../javascript/javascriptApplicationAnalysis.js");
var inputIssueProjection_js_1 = require("../inputIssueProjection.js");
var binaryLayoutView_js_1 = require("./binaryLayoutView.js");
var javascriptApplicationView_js_1 = require("./javascriptApplicationView.js");
var webNetworkApiSurfaceView_js_1 = require("./webNetworkApiSurfaceView.js");
var nativeFunctionView_js_1 = require("./nativeFunctionView.js");
var evmInterfaceView_js_1 = require("./evmInterfaceView.js");
var artifactInventoryView_js_1 = require("./artifactInventoryView.js");
var managedArtifactView_js_1 = require("./managedArtifactView.js");
var managedMemberView_js_1 = require("./managedMemberView.js");
var wasmArtifactView_js_1 = require("./wasmArtifactView.js");
var machoView_js_1 = require("./machoView.js");
var interfaceBuilderView_js_1 = require("./interfaceBuilderView.js");
var webNetworkCaptureView_js_1 = require("./webNetworkCaptureView.js");
var pcapCaptureView_js_1 = require("./pcapCaptureView.js");
var qlogCaptureView_js_1 = require("./qlogCaptureView.js");
var androidPackageView_js_1 = require("./androidPackageView.js");
var dartAotView_js_1 = require("./dartAotView.js");
var summaryViewSchema = zod_1.z.strictObject({ kind: zod_1.z.literal("summary") });
var facetViewSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("facet"),
    facet: zod_1.z.enum(["mitigations", "linkage"]),
});
var indexSelectorSchema = zod_1.z.strictObject({
    index: zod_1.z.number().int().nonnegative(),
});
var nameSelectorSchema = zod_1.z.strictObject({ name: zod_1.z.string() });
var pathSelectorSchema = zod_1.z.strictObject({
    path: zod_1.z
        .string()
        .describe("Exact observed module path or original source-map reference from a module page; an empty reference is valid."),
});
var nodeIdSelectorSchema = zod_1.z.strictObject({
    node_id: (0, digests_js_1.prefixedDigestSchema)("jag_node"),
});
var moduleItemViewSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("item"),
    collection: zod_1.z.literal("modules"),
    selector: zod_1.z.union([pathSelectorSchema, nodeIdSelectorSchema]),
});
var sectionOrSymbolItemViewSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("item"),
    collection: zod_1.z.enum(["sections", "symbols"]),
    selector: zod_1.z.union([indexSelectorSchema, nameSelectorSchema]),
});
/**
 * The collection-specific selector alternatives are expressed in the owning
 * contract so the advertised JSON Schema preserves them: modules accept
 * path/node_id, sections and symbols accept index/name. Refinement-only
 * constraints do not survive JSON Schema conversion, so the advertised
 * schema previously accepted combinations that runtime input validation
 * rejects.
 */
var itemViewSchema = zod_1.z.discriminatedUnion("collection", [
    moduleItemViewSchema,
    sectionOrSymbolItemViewSchema,
]);
var pageViewSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("page"),
    collection: zod_1.z.enum(["sections", "symbols", "modules"]),
    offset: zod_1.z.number().int().nonnegative(),
    limit: zod_1.z.number().int().positive(),
});
/** Bounded native function facets of already authenticated analyze_function Evidence. */
var nativeViewSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("native"),
    facet: zod_1.z.enum([
        "procedure",
        "pseudocode",
        "assembly",
        "basic_blocks",
        "comments",
        "callers",
        "callees",
        "incoming_references",
        "outgoing_references",
        "unresolved_calls",
        "referenced_strings",
        "referenced_names",
        "swift_string_literals",
        "swift_string_literal_omissions",
        "native_api",
        "value_flow_summary",
        "value_flow_operations",
        "value_flow_def_use",
        "value_flow_effects",
        "value_flow_parameters",
        "value_flow_parameter_uses",
    ]),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
});
/** Original inventory records in stable order, optionally matching exact paths. */
var inventoryViewSchema = zod_1.z.discriminatedUnion("collection", [
    zod_1.z.strictObject({
        kind: zod_1.z.literal("inventory"),
        collection: zod_1.z.literal("occurrences"),
        logical_paths: zod_1.z
            .array(zod_1.z.string())
            .optional()
            .describe("Exact recorded logical paths. Omitted selects all available occurrences; an empty array selects none. This does not resolve filesystem paths."),
        offset: zod_1.z.number().int().nonnegative().default(0),
        limit: zod_1.z.number().int().positive().default(64),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("inventory"),
        collection: zod_1.z.enum(["nodes", "edges", "integrity_contradictions"]),
        offset: zod_1.z.number().int().nonnegative().default(0),
        limit: zod_1.z.number().int().positive().default(64),
    }),
]);
/** Caller-selected projection of already completed analysis Evidence. */
exports.analysisViewRequestSchema = zod_1.z.discriminatedUnion("kind", [
    summaryViewSchema,
    facetViewSchema,
    itemViewSchema,
    pageViewSchema,
    javascriptModuleReferences_js_1.javascriptModuleReferencesRequestSchema,
    javascriptFactsView_js_1.javascriptFactsViewRequestSchema,
    nativeViewSchema,
    inventoryViewSchema,
    wasmArtifactView_js_1.wasmViewRequestSchema,
    machoView_js_1.machoViewRequestSchema,
    interfaceBuilderView_js_1.interfaceBuilderViewRequestSchema,
    evmInterfaceView_js_1.evmViewRequestSchema,
    managedArtifactView_js_1.managedViewRequestSchema,
    managedMemberView_js_1.managedMembersViewRequestSchema,
    androidPackageView_js_1.androidViewRequestSchema,
    webNetworkApiSurfaceView_js_1.apiSurfaceViewSchema,
    webNetworkCaptureView_js_1.captureViewRequestSchema,
    qlogCaptureView_js_1.qlogViewRequestSchema,
    pcapCaptureView_js_1.pcapViewRequestSchema,
    dartAotView_js_1.dartAotViewRequestSchema,
]);
// The application owns admission and authenticated Evidence parsing. SDK and
// CLI envelope parsing must borrow this unknown value rather than clone it
// before admission. Advertise the owning Evidence contract in both dialects.
var inlineEvidenceInputSchema = zod_1.z.unknown().nonoptional();
inlineEvidenceInputSchema._zod.processJSONSchema =
    evidence_js_1.evidenceSchema._zod.processJSONSchema;
/** Unauthenticated inline input or an exact same-session retained reference. */
exports.analysisViewSourceSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({
        kind: zod_1.z.literal("retained-evidence"),
        evidence_id: (0, digests_js_1.prefixedDigestSchema)("ev"),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("inline"),
        evidence: inlineEvidenceInputSchema,
    }),
]);
/** Public inspect_analysis_view input. */
exports.inspectAnalysisViewInputSchema = zod_1.z.strictObject({
    source: exports.analysisViewSourceSchema,
    view: exports.analysisViewRequestSchema,
});
var coverageSchema = zod_1.z.strictObject({
    status: zod_1.z.enum(["complete-within-view", "page", "empty"]),
    examined: zod_1.z.number().int().nonnegative(),
    total: zod_1.z.number().int().nonnegative(),
    next_offset: zod_1.z.number().int().nonnegative().nullable(),
    exhausted: zod_1.z.boolean(),
});
var artifactSchema = zod_1.z.strictObject({
    path: zod_1.z
        .string()
        .describe("Exact recorded artifact path, including an empty string."),
    sha256: digests_js_1.digestSchema.nullable(),
});
var layoutSummarySchema = zod_1.z.strictObject({
    bytes: zod_1.z.number().int().nonnegative(),
    format: zod_1.z.literal("elf"),
    architecture: zod_1.z.strictObject({
        machine: zod_1.z.literal("EM_X86_64"),
        bits: zod_1.z.literal(64),
        byte_order: zod_1.z.literal("little"),
    }),
    image_type: zod_1.z.enum(["ET_EXEC", "ET_DYN", "ET_REL"]),
    entry: zod_1.z.strictObject({
        reported_value: zod_1.z.string().min(1),
        meaning: zod_1.z.enum(["linked-virtual-address", "not-applicable", "absent"]),
        execution_status: zod_1.z.literal("unknown"),
    }),
    counts: zod_1.z.strictObject({
        sections: zod_1.z.number().int().nonnegative(),
        segments: zod_1.z.number().int().nonnegative(),
        symbols: zod_1.z.number().int().nonnegative(),
        relocations: zod_1.z.number().int().nonnegative(),
    }),
    limitation_count: zod_1.z.number().int().nonnegative(),
});
var javascriptSummarySchema = zod_1.z.strictObject({
    input_path: zod_1.z.string().min(1),
    format: zod_1.z.enum(["asar", "directory"]),
    root_artifact_sha256: digests_js_1.digestSchema,
    source_selection: javascriptSourceSelection_js_1.javaScriptSourceSelectionSchema.exactOptional(),
    statistics: jsonValue_js_1.jsonObjectSchema,
    electron: jsonValue_js_1.jsonObjectSchema,
    coverage: jsonValue_js_1.jsonObjectSchema,
    limitation_count: zod_1.z.number().int().nonnegative(),
});
var inventorySummarySchema = zod_1.z.strictObject({
    manifest: artifactGraph_js_1.artifactGraphManifestSchema,
    available_counts: zod_1.z.strictObject({
        nodes: zod_1.z.number().int().nonnegative(),
        occurrences: zod_1.z.number().int().nonnegative(),
        edges: zod_1.z.number().int().nonnegative(),
        integrity_contradictions: zod_1.z.number().int().nonnegative(),
    }),
    observed_entry_kind_counts: zod_1.z.strictObject({
        file: zod_1.z.number().int().nonnegative(),
        directory: zod_1.z.number().int().nonnegative(),
        symlink: zod_1.z.number().int().nonnegative(),
        slice: zod_1.z.number().int().nonnegative(),
    }),
    source_complete: zod_1.z.boolean(),
    inventory_evidence_ids: zod_1.z.array((0, digests_js_1.prefixedDigestSchema)("ev")).min(1),
    inspection: zod_1.z
        .strictObject({
        coverage: artifactInspection_js_1.artifactInspectionResultSchema.shape.coverage,
        unexplored_branches: artifactInspection_js_1.artifactInspectionResultSchema.shape.unexplored_branches,
    })
        .nullable(),
    limitation_count: zod_1.z.number().int().nonnegative(),
});
var viewResultBase = {
    parent_evidence_id: (0, digests_js_1.prefixedDigestSchema)("ev"),
    parent_operation: zod_1.z.enum([
        "inspect_binary_layout",
        "analyze_javascript_application",
        "analyze_function",
        "inspect_artifact",
        "inventory_artifact",
        "inspect_wasm_artifact",
        "inspect_macho",
        "decode_interface_builder",
        "inspect_evm_interface",
        "inspect_managed_artifact",
        "inspect_managed_members",
        "inspect_web_network_capture",
        "inspect_android_package",
        "inspect_pcap_capture",
        "inspect_dart_aot",
    ]),
    parent_digest: digests_js_1.digestSchema,
    view_digest: digests_js_1.digestSchema,
    artifact: artifactSchema,
    coverage: coverageSchema,
    limitations: zod_1.z.array(zod_1.z.string()),
    unknowns: zod_1.z.array(zod_1.z.string()),
};
var summaryViewResultBase = __assign({ kind: zod_1.z.literal("summary"), view: summaryViewSchema }, viewResultBase);
/** Summary `inspect_binary_layout` detail returns; no other view kind. */
exports.binaryLayoutSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { summary: layoutSummarySchema, parent_operation: zod_1.z.literal("inspect_binary_layout") }));
/** Summary `analyze_javascript_application` detail returns; no other view kind. */
exports.javascriptApplicationSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { summary: javascriptSummarySchema, parent_operation: zod_1.z.literal("analyze_javascript_application") }));
/** Typed reference page; full item observations remain available separately. */
exports.javascriptModuleReferencesViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, viewResultBase), { kind: zod_1.z.literal("javascript"), view: javascriptModuleReferences_js_1.javascriptModuleReferencesRequestSchema, parent_operation: zod_1.z.literal("analyze_javascript_application"), rows: zod_1.z.array(javascriptModuleReferences_js_1.javascriptModuleReferenceSchema), source_coverage: javascriptApplicationCoverage_js_1.javascriptApplicationSourceCoverageSchema }));
/** Paged retained observations with exact selected properties and provenance. */
var javascriptFactsViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, viewResultBase), { kind: zod_1.z.literal("javascript-facts"), view: javascriptFactsView_js_1.javascriptFactsViewRequestSchema, parent_operation: zod_1.z.literal("analyze_javascript_application"), rows: zod_1.z.array(javascriptFactsView_js_1.javascriptFactRowSchema), source_coverage: javascriptApplicationCoverage_js_1.javascriptApplicationSourceCoverageSchema }));
/** Exact summary carrier for artifact inspection's optional delivery contract. */
exports.artifactInventorySummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.enum(["inspect_artifact", "inventory_artifact"]), summary: inventorySummarySchema }));
/** Exact summary carrier for WASM inspection's optional delivery contract. */
exports.wasmArtifactSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.literal("inspect_wasm_artifact"), summary: wasmArtifactView_js_1.wasmSummarySchema }));
/** Exact slice identity and collection counts for Mach-O's selected delivery. */
exports.machoSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.literal("inspect_macho"), summary: machoView_js_1.machoSummarySchema }));
/** Decoded documents and graph counts for Interface Builder's selected delivery. */
exports.interfaceBuilderSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.literal("decode_interface_builder"), summary: interfaceBuilderView_js_1.interfaceBuilderSummarySchema }));
/** Exact inferred-interface summary for EVM's caller-selected delivery. */
exports.evmInterfaceSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.literal("inspect_evm_interface"), summary: evmInterfaceView_js_1.evmSummarySchema }));
/** Exact metadata overview for the managed artifact's selected delivery. */
exports.managedArtifactSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.literal("inspect_managed_artifact"), summary: managedArtifactView_js_1.managedSummarySchema }));
/** Exact member selection, coverage and counts for the selected delivery. */
exports.managedMemberSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.literal("inspect_managed_members"), summary: managedMemberView_js_1.managedMemberSummarySchema }));
/** Exact historical capture summary, with no body or member-inventory payload. */
exports.webNetworkCaptureSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.literal("inspect_web_network_capture"), summary: webNetworkCaptureView_js_1.captureSummarySchema }));
/** Exact package declarations with retained decoded manifest text. */
exports.androidPackageSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.literal("inspect_android_package"), summary: androidPackageView_js_1.androidPackageSummarySchema }));
exports.pcapCaptureSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.literal("inspect_pcap_capture"), summary: pcapCaptureView_js_1.pcapSummarySchema }));
/** Exact snapshot and pool-coverage carrier for selected AOT delivery. */
exports.dartAotSummaryViewResultSchema = zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { parent_operation: zod_1.z.literal("inspect_dart_aot"), summary: dartAotView_js_1.dartAotSummarySchema }));
/** Projected facts for one selected view of retained analysis Evidence. */
exports.analysisViewResultSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject(__assign(__assign(__assign({}, viewResultBase), webNetworkApiSurfaceView_js_1.apiSurfaceFields), { kind: zod_1.z.literal("api-surface"), parent_operation: zod_1.z.literal("inspect_web_network_capture"), view: webNetworkApiSurfaceView_js_1.apiSurfaceViewSchema, artifact: zod_1.z.strictObject({
            path: zod_1.z.string(),
            sha256: digests_js_1.digestSchema.nullable(),
        }) })),
    zod_1.z.strictObject(__assign(__assign({}, summaryViewResultBase), { summary: zod_1.z.union([
            layoutSummarySchema,
            javascriptSummarySchema,
            inventorySummarySchema,
            wasmArtifactView_js_1.wasmSummarySchema,
            machoView_js_1.machoSummarySchema,
            interfaceBuilderView_js_1.interfaceBuilderSummarySchema,
            evmInterfaceView_js_1.evmSummarySchema,
            managedArtifactView_js_1.managedSummarySchema,
            managedMemberView_js_1.managedMemberSummarySchema,
            webNetworkCaptureView_js_1.captureSummarySchema,
            androidPackageView_js_1.androidPackageSummarySchema,
            pcapCaptureView_js_1.pcapSummarySchema,
            dartAotView_js_1.dartAotSummarySchema,
        ]) })),
    zod_1.z.strictObject(__assign(__assign({ kind: zod_1.z.literal("capture"), view: webNetworkCaptureView_js_1.captureViewRequestSchema, items: webNetworkCaptureView_js_1.captureViewItemsSchema }, viewResultBase), { parent_operation: zod_1.z.literal("inspect_web_network_capture") })),
    zod_1.z.strictObject(__assign(__assign({ kind: zod_1.z.literal("qlog"), view: qlogCaptureView_js_1.qlogViewRequestSchema, page: qlogCaptureView_js_1.qlogViewPageSchema, context: qlogCaptureView_js_1.qlogViewContextSchema }, viewResultBase), { parent_operation: zod_1.z.literal("inspect_web_network_capture") })),
    zod_1.z.strictObject(__assign(__assign({ kind: zod_1.z.literal("pcap"), view: pcapCaptureView_js_1.pcapViewRequestSchema, page: pcapCaptureView_js_1.pcapViewPageSchema, source_coverage: zod_1.z.enum(["complete", "partial"]) }, viewResultBase), { parent_operation: zod_1.z.literal("inspect_pcap_capture") })),
    zod_1.z.strictObject(__assign({ kind: zod_1.z.literal("facet"), view: facetViewSchema, facet: jsonValue_js_1.jsonValueSchema }, viewResultBase)),
    zod_1.z.strictObject(__assign({ kind: zod_1.z.literal("item"), view: itemViewSchema, item: jsonValue_js_1.jsonValueSchema }, viewResultBase)),
    zod_1.z.strictObject(__assign({ kind: zod_1.z.literal("page"), view: pageViewSchema, items: zod_1.z.array(jsonValue_js_1.jsonValueSchema) }, viewResultBase)),
    exports.javascriptModuleReferencesViewResultSchema,
    javascriptFactsViewResultSchema,
    zod_1.z.strictObject(__assign({ kind: zod_1.z.literal("native"), view: nativeViewSchema, procedure_address: zod_1.z.string().nullable(), item: jsonValue_js_1.jsonValueSchema }, viewResultBase)),
    zod_1.z.strictObject(__assign({ kind: zod_1.z.literal("wasm"), view: wasmArtifactView_js_1.wasmViewRequestSchema, item: wasmArtifactView_js_1.wasmViewItemSchema }, viewResultBase)),
    zod_1.z.strictObject(__assign(__assign(__assign({ kind: zod_1.z.literal("macho"), view: machoView_js_1.machoViewRequestSchema, item: machoView_js_1.machoViewItemSchema }, viewResultBase), machoView_js_1.machoViewContextSchema.shape), { parent_operation: zod_1.z.literal("inspect_macho") })),
    zod_1.z.strictObject(__assign(__assign(__assign({ kind: zod_1.z.literal("interface-builder"), view: interfaceBuilderView_js_1.interfaceBuilderViewRequestSchema, items: interfaceBuilderView_js_1.interfaceBuilderViewItemsSchema }, viewResultBase), interfaceBuilderView_js_1.interfaceBuilderViewContextSchema.shape), { parent_operation: zod_1.z.literal("decode_interface_builder") })),
    zod_1.z.strictObject(__assign(__assign({ kind: zod_1.z.literal("evm"), view: evmInterfaceView_js_1.evmViewRequestSchema, item: evmInterfaceView_js_1.evmViewItemSchema }, viewResultBase), { parent_operation: zod_1.z.literal("inspect_evm_interface") })),
    zod_1.z.strictObject(__assign(__assign(__assign({ kind: zod_1.z.literal("managed"), view: managedArtifactView_js_1.managedViewRequestSchema, item: managedArtifactView_js_1.managedViewItemSchema }, viewResultBase), managedArtifactView_js_1.managedViewContextSchema.shape), { parent_operation: zod_1.z.literal("inspect_managed_artifact") })),
    zod_1.z.strictObject(__assign(__assign(__assign({ kind: zod_1.z.literal("managed-members"), view: managedMemberView_js_1.managedMembersViewRequestSchema, page: managedMemberView_js_1.managedMembersViewPageSchema }, viewResultBase), managedMemberView_js_1.managedMembersViewContextSchema.shape), { parent_operation: zod_1.z.literal("inspect_managed_members") })),
    zod_1.z.strictObject(__assign(__assign({ kind: zod_1.z.literal("android"), view: androidPackageView_js_1.androidViewRequestSchema, item: androidPackageView_js_1.androidManifestViewItemSchema }, viewResultBase), { parent_operation: zod_1.z.literal("inspect_android_package") })),
    zod_1.z.strictObject(__assign(__assign(__assign({ kind: zod_1.z.literal("dart-aot"), view: dartAotView_js_1.dartAotViewRequestSchema, items: zod_1.z.array(zod_1.z.string()) }, viewResultBase), dartAotView_js_1.dartAotViewContextSchema.shape), { parent_operation: zod_1.z.literal("inspect_dart_aot") })),
    zod_1.z.strictObject(__assign({ kind: zod_1.z.literal("inventory"), view: inventoryViewSchema, manifest: artifactGraph_js_1.artifactGraphManifestSchema, inventory_evidence_ids: zod_1.z.array((0, digests_js_1.prefixedDigestSchema)("ev")).min(1), source_complete: zod_1.z.boolean(), items: zod_1.z.array(zod_1.z.union([
            artifactGraph_js_1.artifactNodeSchema,
            artifactGraph_js_1.artifactOccurrenceSchema,
            artifactGraph_js_1.artifactEdgeSchema,
            artifactGraph_js_1.integrityContradictionSchema,
        ])) }, viewResultBase)),
]);
/** Attach the content digest that must change when projected bytes change. */
var sealAnalysisView = function (projection) {
    return exports.analysisViewResultSchema.parse(__assign(__assign({}, projection), { view_digest: (0, canonicalDigest_js_1.digestCanonicalValue)(projection, "Analysis view") }));
};
exports.sealAnalysisView = sealAnalysisView;
var parentDigest = function (evidenceId) { return evidenceId.slice(3); };
var parseJavaScriptParent = function (input) {
    try {
        // Only the existing realm-private graph proofs permit reuse. Imported or
        // merely frozen graphs still receive full canonical validation.
        var steps = (0, javascriptApplicationAnalysis_js_1.parseOwnedJavaScriptApplicationAnalysisSteps)(input);
        var step = steps.next();
        while (!step.done)
            step = steps.next();
        return (0, result_js_1.ok)(step.value);
    }
    catch (cause) {
        if (!(cause instanceof zod_1.z.ZodError))
            throw cause;
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(analysisViewErrors_js_1.INSPECT_ANALYSIS_VIEW_OPERATION, cause.issues.map(function (issue) { return (__assign(__assign({}, issue), { path: __spreadArray(["source", "normalized_result"], issue.path, true) })); }), { source: { normalized_result: input } }, { cause: cause }));
    }
};
var unsupportedParent = function (parent) {
    return new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(analysisViewErrors_js_1.INSPECT_ANALYSIS_VIEW_OPERATION, parentArtifactPath(parent), "Parent Evidence operation ".concat(JSON.stringify(parent.operation), " does not support analysis views. Use completed binary layout, JavaScript application, native function, artifact inventory/inspection, WASM, Mach-O, Interface Builder, EVM, managed artifact or member, Android package, Dart AOT, or web network capture Evidence."));
};
var parentArtifactPath = function (parent) {
    if (typeof parent.normalizedResult === "object" &&
        parent.normalizedResult !== null &&
        "artifact" in parent.normalizedResult &&
        typeof parent.normalizedResult.artifact === "object" &&
        parent.normalizedResult.artifact !== null &&
        "path" in parent.normalizedResult.artifact &&
        typeof parent.normalizedResult.artifact.path === "string")
        return parent.normalizedResult.artifact.path;
    if (typeof parent.normalizedResult === "object" &&
        parent.normalizedResult !== null &&
        "input_path" in parent.normalizedResult &&
        typeof parent.normalizedResult.input_path === "string")
        return parent.normalizedResult.input_path;
    return parent.evidenceId;
};
/** Named source owners for views that need no extra decoder or accumulator. */
var retainedViewProjectors = new Map([
    ["inspect_wasm_artifact", wasmArtifactView_js_1.projectWasmArtifactView],
    ["inspect_macho", machoView_js_1.projectMachoView],
    ["decode_interface_builder", interfaceBuilderView_js_1.projectInterfaceBuilderView],
    ["inspect_evm_interface", evmInterfaceView_js_1.projectEvmInterfaceView],
    ["inspect_managed_artifact", managedArtifactView_js_1.projectManagedArtifactView],
    ["inspect_managed_members", managedMemberView_js_1.projectManagedMemberView],
    ["inspect_android_package", androidPackageView_js_1.projectAndroidPackageView],
    ["inspect_dart_aot", dartAotView_js_1.projectDartAotView],
    ["inspect_artifact", artifactInventoryView_js_1.projectArtifactInventoryView],
    ["inventory_artifact", artifactInventoryView_js_1.projectArtifactInventoryView],
]);
/** Project one selected view from authenticated parent analysis Evidence. */
var projectAnalysisView = function (parent, view, apiSurfaceAccumulator) {
    var digest = parentDigest(parent.evidenceId);
    if (!digests_js_1.digestSchema.safeParse(digest).success)
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["source"],
                reason: "invalid_format",
                message: "Parent Evidence ID is not a digest-backed identifier.",
            },
        ]));
    if (view.kind === "api-surface") {
        var projected = (0, webNetworkApiSurfaceView_js_1.projectWebNetworkApiSurfaceView)(parent, view, apiSurfaceAccumulator);
        return projected.ok ? (0, result_js_1.ok)((0, exports.sealAnalysisView)(projected.value)) : projected;
    }
    if (parent.operation === "inspect_web_network_capture") {
        var projected = (0, webNetworkCaptureView_js_1.projectWebNetworkCaptureView)(parent, view);
        return projected.ok ? (0, result_js_1.ok)((0, exports.sealAnalysisView)(projected.value)) : projected;
    }
    if (parent.operation === "inspect_pcap_capture") {
        var projected = (0, pcapCaptureView_js_1.projectPcapCaptureView)(parent, view);
        return projected.ok ? (0, result_js_1.ok)((0, exports.sealAnalysisView)(projected.value)) : projected;
    }
    if (parent.operation === "inspect_binary_layout") {
        var layout = binaryLayout_js_1.binaryLayoutSchema.safeParse(parent.normalizedResult);
        if (!layout.success)
            return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
                {
                    path: ["source"],
                    reason: "invalid_value",
                    message: "Parent Evidence result does not match inspect_binary_layout.",
                },
            ]));
        var projected = (0, binaryLayoutView_js_1.projectBinaryLayoutView)(parent, layout.data, view);
        return projected.ok ? (0, result_js_1.ok)((0, exports.sealAnalysisView)(projected.value)) : projected;
    }
    if (parent.operation === "analyze_javascript_application") {
        var analysis = parseJavaScriptParent(parent.normalizedResult);
        if (!analysis.ok)
            return analysis;
        var projected = (0, javascriptApplicationView_js_1.projectJavaScriptApplicationView)(parent, analysis.value, view);
        return projected.ok ? (0, result_js_1.ok)((0, exports.sealAnalysisView)(projected.value)) : projected;
    }
    if (parent.operation === "analyze_function") {
        var native = hopperValues_js_1.functionDossierSchema.safeParse(parent.normalizedResult);
        if (!native.success)
            return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(analysisViewErrors_js_1.INSPECT_ANALYSIS_VIEW_OPERATION, native.error.issues.map(function (issue) { return (__assign(__assign({}, issue), { path: __spreadArray(["source", "normalized_result"], issue.path, true) })); }), { source: { normalized_result: parent.normalizedResult } }, { cause: native.error }));
        var projected = (0, nativeFunctionView_js_1.projectNativeFunctionView)(parent, native.data, view);
        return projected.ok ? (0, result_js_1.ok)((0, exports.sealAnalysisView)(projected.value)) : projected;
    }
    var project = retainedViewProjectors.get(parent.operation);
    if (project !== undefined) {
        var projected = project(parent, view);
        return projected.ok ? (0, result_js_1.ok)((0, exports.sealAnalysisView)(projected.value)) : projected;
    }
    return (0, result_js_1.err)(unsupportedParent(parent));
};
exports.projectAnalysisView = projectAnalysisView;
