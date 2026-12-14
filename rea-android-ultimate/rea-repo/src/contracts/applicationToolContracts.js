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
exports.APPLICATION_TOOL_CONTRACTS = void 0;
exports.applicationToolContract = applicationToolContract;
var javascriptApplicationVersionComparisonSchemas_js_1 = require("../domain/javascript/javascriptApplicationVersionComparisonSchemas.js");
var javascriptFeatureTraceSchemas_js_1 = require("../domain/javascript/javascriptFeatureTraceSchemas.js");
var javascriptSemanticTraceSchemas_js_1 = require("../domain/javascript/javascriptSemanticTraceSchemas.js");
var javascriptExportShapeComparisonSchemas_js_1 = require("../domain/javascript/javascriptExportShapeComparisonSchemas.js");
var sourceToBundleComparisonSchemas_js_1 = require("../domain/javascript/sourceToBundleComparisonSchemas.js");
var applicationWorkflowInputContracts_js_1 = require("./javascript/applicationWorkflowInputContracts.js");
var reconstructionCoverageInput_js_1 = require("../domain/reconstructionCoverageInput.js");
var reconstructionCoverage_js_1 = require("../domain/reconstructionCoverage.js");
var reconstructionObligationLedgerSchemas_js_1 = require("../domain/reconstructionObligationLedgerSchemas.js");
var androidApplication_js_1 = require("../domain/android/androidApplication.js");
var appleApplication_js_1 = require("../domain/apple/appleApplication.js");
var harmonyApplication_js_1 = require("../domain/harmony/harmonyApplication.js");
var toolEffects_js_1 = require("./toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var javascriptApplicationWorkflowExamples_js_1 = require("./javascript/javascriptApplicationWorkflowExamples.js");
var javascriptExportShapeComparisonExample_js_1 = require("./javascript/javascriptExportShapeComparisonExample.js");
var mobileApplicationGraphExamples_js_1 = require("./mobileApplicationGraphExamples.js");
var traceOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(javascriptFeatureTraceSchemas_js_1.applicationFeatureTraceResultSchema);
var semanticTraceOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(javascriptSemanticTraceSchemas_js_1.javaScriptSemanticTraceResultSchema);
var comparisonOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(javascriptApplicationVersionComparisonSchemas_js_1.applicationVersionComparisonResultSchema);
var sourceToBundleOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(sourceToBundleComparisonSchemas_js_1.sourceToBundleComparisonResultSchema);
var exportShapeComparisonOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(javascriptExportShapeComparisonSchemas_js_1.javaScriptExportShapeComparisonResultSchema);
var reconstructionObligationLedgerOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(reconstructionObligationLedgerSchemas_js_1.reconstructionObligationLedgerSchema);
var HASH = "0".repeat(64);
var retained = function (evidence_id) { return ({
    kind: "retained-evidence",
    evidence_id: evidence_id,
}); };
/** Provider-neutral graph workflow contracts shared by MCP and CLI adapters. */
exports.APPLICATION_TOOL_CONTRACTS = [
    __assign(__assign({ name: "trace_application_feature" }, (0, toolEffects_js_1.toolContractMetadata)("trace_application_feature")), { description: "Trace a typed literal seed through every reachable part of an authenticated JavaScript Application Graph supplied as inline Evidence or exact same-session retained references. Original static, native, passive-runtime, inferred, and unknown authorities remain distinct; native addon handoffs never open a provider or execute the application.", kind: "application", inputSchema: applicationWorkflowInputContracts_js_1.traceApplicationFeatureRequestSchema, outputSchema: traceOutputSchema, examples: [
            {
                title: "Trace one module seed through a retained application graph",
                input: javascriptApplicationWorkflowExamples_js_1.JAVASCRIPT_FEATURE_TRACE_EXAMPLE,
            },
            {
                title: "Use exact Evidence already retained in this session",
                input: __assign(__assign({}, javascriptApplicationWorkflowExamples_js_1.JAVASCRIPT_FEATURE_TRACE_EXAMPLE), { application: retained(javascriptApplicationWorkflowExamples_js_1.JAVASCRIPT_FEATURE_TRACE_EXAMPLE.application.evidence_id) }),
            },
        ] }),
    __assign(__assign({ name: "trace_javascript_semantics" }, (0, toolEffects_js_1.toolContractMetadata)("trace_javascript_semantics")), { description: "Trace static JavaScript data-flow, direct call/return, and closure relations from inline application Evidence or an exact same-session retained reference. Dynamic or unsupported semantics remain explicit unknowns; static reachability never claims runtime execution.", kind: "application", inputSchema: applicationWorkflowInputContracts_js_1.traceJavaScriptSemanticsRequestSchema, outputSchema: semanticTraceOutputSchema, examples: [
            {
                title: "Trace backward provenance from one semantic node",
                input: {
                    application: javascriptApplicationWorkflowExamples_js_1.JAVASCRIPT_FEATURE_TRACE_EXAMPLE.application,
                    query: {
                        seed: { kind: "semantic-node", node_id: "jsrg_node_".concat(HASH) },
                        direction: "backward-provenance",
                    },
                },
            },
        ] }),
    __assign(__assign({ name: "compare_application_versions" }, (0, toolEffects_js_1.toolContractMetadata)("compare_application_versions")), { description: "Compare two authenticated JavaScript Application Graph versions supplied as inline Evidence or exact same-session retained references. Uses unique-only exact digest, module source digest, source-map identity, structural fingerprint, and non-module semantic-key tiers. Reports added, removed, changed, ambiguous, and unknown entities plus the complete matching changed_from graph without fuzzy or module-ordinal pairing.", kind: "application", inputSchema: applicationWorkflowInputContracts_js_1.compareApplicationVersionsRequestSchema, outputSchema: comparisonOutputSchema, examples: [
            {
                title: "Compare authenticated static and reconciled application graphs",
                input: javascriptApplicationWorkflowExamples_js_1.JAVASCRIPT_APPLICATION_VERSION_COMPARISON_EXAMPLE,
            },
            {
                title: "Use exact Evidence already retained in this session",
                input: __assign(__assign({}, javascriptApplicationWorkflowExamples_js_1.JAVASCRIPT_APPLICATION_VERSION_COMPARISON_EXAMPLE), { left: retained(javascriptApplicationWorkflowExamples_js_1.JAVASCRIPT_APPLICATION_VERSION_COMPARISON_EXAMPLE.left.evidence_id), right: retained(javascriptApplicationWorkflowExamples_js_1.JAVASCRIPT_APPLICATION_VERSION_COMPARISON_EXAMPLE.right.evidence_id) }),
            },
        ] }),
    __assign(__assign({ name: "compare_source_to_bundle" }, (0, toolEffects_js_1.toolContractMetadata)("compare_source_to_bundle")), { description: "Compare a cryptographically committed HistoricalSourceGraph with authenticated JavaScript Application Graph Evidence supplied inline or by exact same-session retained reference. Uses explicit exact-digest, source-map path, current-path, suffix, and basename signals with stable weights. Classifies unchanged, modified, removed, split, merged, duplicated, and unknown; incomplete coverage and ambiguous weak signals never become absence or forced matches.", kind: "application", inputSchema: applicationWorkflowInputContracts_js_1.compareSourceToBundleRequestSchema, outputSchema: sourceToBundleOutputSchema, examples: [
            {
                title: "Compare committed historical source with a shipped bundle graph",
                input: javascriptApplicationWorkflowExamples_js_1.SOURCE_TO_BUNDLE_COMPARISON_EXAMPLE,
            },
        ] }),
    __assign(__assign({ name: "compare_javascript_export_shapes" }, (0, toolEffects_js_1.toolContractMetadata)("compare_javascript_export_shapes")), { description: "Compare static return shapes for one exact module/export selector on each authenticated JavaScript Application Graph supplied as inline Evidence or exact same-session retained references. Variants pair only by reciprocal unique literal discriminants. Each retained variant lists observed return-property names even when values stay unknown. Presence (present, absent, or unknown-coverage) is separate from value resolution: a name present on only one paired shape is added or removed when parent-property coverage is complete on both sides, including when the static value is unresolved. Dynamic values, incomplete parent coverage, and unpaired variants remain unknown. Reports JSON Pointer changes without executing JavaScript; runtime behavior requires a separate agent-run probe.", kind: "application", inputSchema: applicationWorkflowInputContracts_js_1.compareJavaScriptExportShapesRequestSchema, outputSchema: exportShapeComparisonOutputSchema, examples: [
            {
                title: "Report observed return-property presence when static values stay unknown",
                input: javascriptExportShapeComparisonExample_js_1.JAVASCRIPT_EXPORT_SHAPE_COMPARISON_EXAMPLE,
            },
            {
                title: "Use exact Evidence already retained in this session",
                input: __assign(__assign({}, javascriptExportShapeComparisonExample_js_1.JAVASCRIPT_EXPORT_SHAPE_COMPARISON_EXAMPLE), { left: retained(javascriptExportShapeComparisonExample_js_1.JAVASCRIPT_EXPORT_SHAPE_COMPARISON_EXAMPLE.left.evidence_id), right: retained(javascriptExportShapeComparisonExample_js_1.JAVASCRIPT_EXPORT_SHAPE_COMPARISON_EXAMPLE.right.evidence_id) }),
            },
        ] }),
    __assign(__assign({ name: "build_reconstruction_obligation_ledger" }, (0, toolEffects_js_1.toolContractMetadata)("build_reconstruction_obligation_ledger")), { description: "Generate the complete deterministic ReconstructionObligationLedger from an authenticated Evidence bundle, reviewed obligations, and an explicit reconstruction manifest. Static candidates remain candidates; duplicate ownership, missing original or reconstruction cases, missing parser/type, weak verifier authority, unenumerated claims, contradictions, dependencies, and residual unknowns fail closed. The inline result carries the full-ledger closure digest and typed per-obligation diagnostics.", kind: "application", inputSchema: reconstructionObligationLedgerSchemas_js_1.reconstructionObligationLedgerInputSchema, outputSchema: reconstructionObligationLedgerOutputSchema, examples: [
            {
                title: "Generate the complete obligation ledger",
                input: {
                    evidence_bundle: {
                        artifacts: [],
                        providers: [],
                        environments: [],
                        scenarios: [],
                        captures: [],
                        unknowns: [],
                        records: [],
                    },
                    reviewed_obligations: [],
                    manifest: {
                        bindings: [],
                        contradictions: [],
                    },
                },
            },
        ] }),
    __assign(__assign({ name: "evaluate_reconstruction_coverage" }, (0, toolEffects_js_1.toolContractMetadata)("evaluate_reconstruction_coverage")), { description: "Evaluate inline evidence-backed reconstruction coverage against one named boundary. Missing ownership or inventory is partial; stale, weak, truncated, skipped, unresolved, or conflicting tied verifier proof is unknown; contradictions, failed proof, missing owners, and authority routing fail closed.", kind: "application", inputSchema: reconstructionCoverageInput_js_1.reconstructionCoverageEvaluationInputSchema, outputSchema: reconstructionCoverage_js_1.reconstructionClosureResultSchema, examples: [
            {
                title: "Evaluate one replacement boundary",
                input: {
                    coverage: {
                        evidence_bundle: {
                            artifacts: [],
                            providers: [],
                            environments: [],
                            scenarios: [],
                            captures: [],
                            unknowns: [],
                            records: [],
                        },
                        artifacts: [],
                        surfaces: [],
                        owners: [],
                        claims: [],
                        verifier_contracts: [],
                        verifier_results: [],
                        residual_unknown_ids: [],
                        contradictions: [],
                        package_proofs: [],
                        boundaries: [
                            {
                                boundary_id: "replacement.cli",
                                title: "CLI replacement",
                                required_surface_ids: ["cli.help"],
                                required_claim_ids: ["claim.cli.help"],
                                required_package_proof_kinds: [
                                    "clean-install",
                                    "authority-independence",
                                ],
                                allowed_dispositions: [],
                                allowed_unknown_ids: [],
                            },
                        ],
                    },
                    boundary_id: "replacement.cli",
                },
            },
        ] }),
    __assign(__assign({ name: "project_android_application_graph" }, (0, toolEffects_js_1.toolContractMetadata)("project_android_application_graph")), { description: "Project authenticated APK inventory_artifact Evidence into an execution-free Android application inventory. Reports exact component paths and hashes, runtime-family hints, and path-based bridge hypotheses without decoding DEX, executing the APK, or claiming observed runtime calls.", kind: "application", inputSchema: androidApplication_js_1.androidApplicationProjectionInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(androidApplication_js_1.androidApplicationProjectionResultSchema), examples: [
            {
                title: "Project APK inventory Evidence into an Android application graph",
                input: mobileApplicationGraphExamples_js_1.ANDROID_APPLICATION_GRAPH_EXAMPLE,
            },
        ] }),
    __assign(__assign({ name: "project_apple_application_graph" }, (0, toolEffects_js_1.toolContractMetadata)("project_apple_application_graph")), { description: "Project authenticated IPA, macOS .app directory, ZIP, or DMG inventory Evidence into an execution-free Apple application inventory. Reports application roots, nested bundles with path-convention roles (app extensions, XPC services, login items, privileged helpers, system extensions, frameworks), launchd plists, exact component paths and hashes, runtime-family hints, and path-based bridge hypotheses without parsing plist/CMS semantics or claiming observed runtime calls.", kind: "application", inputSchema: appleApplication_js_1.appleApplicationProjectionInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(appleApplication_js_1.appleApplicationProjectionResultSchema), examples: [
            {
                title: "Project IPA inventory Evidence into an Apple application graph",
                input: mobileApplicationGraphExamples_js_1.APPLE_APPLICATION_GRAPH_EXAMPLE,
            },
            {
                title: "Project a macOS .app directory inventory into its bundle anatomy",
                input: mobileApplicationGraphExamples_js_1.MACOS_APPLICATION_GRAPH_EXAMPLE,
            },
        ] }),
    __assign(__assign({ name: "project_harmony_application_graph" }, (0, toolEffects_js_1.toolContractMetadata)("project_harmony_application_graph")), { description: "Project authenticated HarmonyOS HAP, HSP, or App Pack inventory Evidence into an execution-free application inventory. Reports packaging-model hints (Stage module.json versus FA config.json), exact component paths and hashes (manifests, Ark bytecode, resources, native libraries, JavaScript, signing), App Pack child packages, runtime-family hints, and path-based N-API bridge hypotheses without decoding Ark bytecode, parsing manifest semantics, or claiming observed runtime calls.", kind: "application", inputSchema: harmonyApplication_js_1.harmonyApplicationProjectionInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(harmonyApplication_js_1.harmonyApplicationProjectionResultSchema), examples: [
            {
                title: "Project HAP inventory Evidence into a HarmonyOS application graph",
                input: mobileApplicationGraphExamples_js_1.HARMONY_APPLICATION_GRAPH_EXAMPLE,
            },
        ] }),
];
function applicationToolContract(name) {
    var contract = exports.APPLICATION_TOOL_CONTRACTS.find(function (_a) {
        var candidate = _a.name;
        return candidate === name;
    });
    if (contract === undefined)
        throw new Error("Missing application tool contract: ".concat(name));
    return contract;
}
