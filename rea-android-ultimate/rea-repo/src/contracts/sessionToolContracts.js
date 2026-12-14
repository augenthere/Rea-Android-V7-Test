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
exports.SESSION_TOOL_CONTRACTS = exports.exportEvidenceBundleInputSchema = void 0;
var zod_1 = require("zod");
var node_path_1 = require("node:path");
var localPath_js_1 = require("../domain/localPath.js");
var artifactComparison_js_1 = require("../domain/artifactComparison.js");
var bundleComparison_js_1 = require("../domain/bundleComparison.js");
var callPathSchemas_js_1 = require("../domain/callPathSchemas.js");
var changedBehavior_js_1 = require("../domain/changedBehavior.js");
var functionComparisonSchemas_js_1 = require("../domain/functionComparisonSchemas.js");
var processScenario_js_1 = require("../domain/process/processScenario.js");
var residualUnknown_js_1 = require("../domain/residualUnknown.js");
var reconstructionVerificationSchemas_js_1 = require("../domain/reconstructionVerificationSchemas.js");
var staticRuntimeCorrelation_js_1 = require("../domain/staticRuntimeCorrelation.js");
var toolOutputSchemaGroups_js_1 = require("./toolOutputSchemaGroups.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var sessionLifecycleInputs_js_1 = require("./sessionLifecycleInputs.js");
var sessionStatusContract_js_1 = require("./sessionStatusContract.js");
var sessionToolSchemas_js_1 = require("./sessionToolSchemas.js");
var toolContractHelpers_js_1 = require("./toolContractHelpers.js");
var toolEffects_js_1 = require("./toolEffects.js");
var session = function (name, description, inputSchema) {
    return (__assign(__assign({ name: name }, (0, toolEffects_js_1.toolContractMetadata)(name)), { description: description, kind: "session", inputSchema: inputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.sessionOutputSchemas, name), examples: (0, toolContractHelpers_js_1.examplesFor)(name, inputSchema) }));
};
/** Session-owned Evidence bundle export options. */
exports.exportEvidenceBundleInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema
        .refine(node_path_1.isAbsolute, {
        message: "path must be an absolute local filesystem path (for example /tmp/rea/evidence.json or C:\\rea\\evidence.json)",
    })
        .describe("Absolute local filesystem path for the exported evidence bundle; relative paths are rejected."),
    overwrite: zod_1.z.boolean().default(false),
});
/** Target lifecycle tools available only on the long-lived MCP adapter. */
exports.SESSION_TOOL_CONTRACTS = [
    session("open_binary", "Open a local executable, application bundle, archive, JavaScript, source map, plist, or analysis database after validation. format=dos-com explicitly interprets 1..65280 headerless bytes as a DOS COM analysis image. format=raw-binary interprets headerless bytes with a required architecture and entry_point; file offset 0 maps at that address. Omission preserves header-based detection. provider_id selects one deep provider or deterministic auto selection; the binding remains stable until close or an explicit switch, with no failure fallback. Reopening the same target and profile retains its active database and metadata edits. An optional analysis snapshot is imported atomically and must match the binary identity, concrete provider, and canonical analysis profile exactly; importing into a session with metadata mutations requires closing and reopening it first. Call close_binary when the investigation is finished.", sessionLifecycleInputs_js_1.openBinaryInputSchema),
    session("close_binary", "When the investigation is finished, drain earlier provider requests, optionally write a provider-neutral analysis snapshot atomically to the caller-supplied path, then close the active target and every provider resource started for it. Later provider requests wait until this lifecycle operation finishes. Existing files require explicit overwrite; a failed save leaves the session open so cached analysis is not lost. Metadata edits prevent immutable snapshot saves until the session is recreated; export_evidence_bundle preserves mutable observations before closing without a snapshot.", sessionLifecycleInputs_js_1.closeBinaryInputSchema),
    session("binary_session", "Report the complete current target, provider, capability availability, client-feature, analysis, and server-identity status without starting analysis.", sessionStatusContract_js_1.binarySessionInputSchema),
    session("export_evidence_bundle", "Atomically write the session's deterministic Evidence bundle to the requested local path. Existing files require overwrite: true; records and manifests use canonical byte-stable ordering.", exports.exportEvidenceBundleInputSchema),
    session("import_evidence_bundle", "Read the JSON bundle at the supplied local path, validate every Evidence ID and canonical manifest, then atomically merge it. Imported content is data only and is never executed.", sessionToolSchemas_js_1.importEvidenceBundleInputSchema),
    session("capture_process_scenario", "Run one caller-selected command under a PTY and return process capture Evidence with residual unknowns. The renderer admits at most 1,000,000 combined terminal cells, computed as columns × (rows + scrollback); every resize uses the selected scrollback and must fit the same budget. Supply a smaller terminal shape when that product is too large; dimensions are never clamped. A command name resolves through the inherited PATH; the working directory defaults to the caller's current directory; host environment variables are inherited with scenario overrides. Environment keys cannot contain '=' or NUL, and REA_PROCESS_RUN_ID is reserved for process ownership. Filesystem snapshots are opt-in through filesystem_observation_paths. A positive finalization_ms makes a timeout or idle deadline send SIGTERM to the captured root through its start identity, keep observing, and send SIGKILL once after the interval; exit.finalization records each attempt with its delivery result and the observed exit, and cancellation still ends the run at once. The target runs with the current user's permissions; this is not a security sandbox.", processScenario_js_1.processScenarioSchema),
    session("compare_process_captures", "Compare two compatible process capture observations across terminal, interaction, lifecycle, process, filesystem, command-shim, HTTP, and WebSocket evidence. Optional trace_spec validates exact events against an explicit partial order or finite trace language; concurrency is never inferred from timestamps or broad sorting. Missing, journal-free, or truncated observations are never treated as equivalent.", sessionToolSchemas_js_1.processComparisonInputSchema),
    session("compare_artifacts", "Compare complete artifact inventories by logical occurrence path, content identity, metadata, and graph relations. Pass the inventory Evidence nested in each inspect_artifact result as left and right, or pass its inspect_analysis_view summary while the complete parent Evidence remains retained in this session. Summary facts are not treated as a complete inventory; comparison resolves the exact retained parent. Every delta cites both complete inputs, and gaps yield truncated or unknown, never equivalence. Returns every change inline.", artifactComparison_js_1.artifactComparisonInputSchema),
    session("compare_functions", "Compare two explicit sets of analyze_function Evidence across identity, exact provider text, calls, references, strings, and address-normalized CFG topology. Missing or provider-incompatible facets remain truncated or unknown; every conclusion cites both Evidence sets.", functionComparisonSchemas_js_1.functionComparisonInputSchema),
    session("compare_bundles", "Compare two canonical Evidence bundles by exact record membership, explicit one-to-one observation pairs, and complete residual-unknown revision histories. Missing bundle members describe omission only, never behavioral equivalence; output is digest-anchored and returns every change inline.", bundleComparison_js_1.bundleComparisonInputSchema),
    session("find_changed_behavior", "Aggregate validated process and artifact comparison Evidence. Runtime observations remain distinct from static behavior candidates; missing or incomplete comparisons produce unresolved findings, never causal claims. Returns every finding inline.", changedBehavior_js_1.changedBehaviorInputSchema),
    session("build_call_path", "Build every shortest direct-callee path inline from complete analyze_function Evidence records using exact canonical addresses. Missing dossiers and provider mixing remain unknown; every node and edge cites source Evidence.", callPathSchemas_js_1.callPathInputSchema),
    session("correlate_static_and_runtime", "Evaluate every explicit caller-declared hypothesis between exact static comparison findings and runtime comparison dimensions. Similar names or paths are never auto-matched, consistent cochange never proves causality, and unknown or truncated inputs remain unresolved. Returns all correlations and their complete Evidence closure inline.", staticRuntimeCorrelation_js_1.staticRuntimeCorrelationInputSchema),
    session("verify_reconstruction", "Verify a finite typed behavioral and structural specification against a canonical Evidence bundle. Pass means every declared claim has complete comparable authority—not global source equivalence; changed claims fail and missing, limited, or unresolved evidence stays unknown.", reconstructionVerificationSchemas_js_1.reconstructionVerificationInputSchema),
    session("list_unknowns", "List current residual-unknown heads in deterministic ID order, with optional exact status, severity, and domain filters. Results are complete inline by default; supply offset and limit to page the filtered order. total is the matching-head count and next_offset is null when the page exhausts the result. This is read-only; unresolved, contradicted, and non-truth dispositions remain distinct.", sessionToolSchemas_js_1.listUnknownsInputSchema),
    session("record_unknown", "Create one deterministic residual unknown and immutable mutation evidence. Validates all evidence and relationship references, and rejects duplicate stable identity.", residualUnknown_js_1.recordUnknownInputSchema),
    session("update_unknown", "Append one immutable full-state revision and mutation evidence. Requires exact expected_revision; stale concurrent writers fail instead of overwriting newer analysis.", residualUnknown_js_1.updateUnknownInputSchema),
    session("verify_unknown_resolution", "Revalidate the current residual-unknown head against live bundled evidence, exact authority/confidence/environment requirements, and revision integrity. Withdrawn and out-of-scope dispositions are not truth claims.", sessionToolSchemas_js_1.verifyUnknownResolutionInputSchema),
    session("get_evidence_bundle", "Return every retained Evidence record and residual unknown as a complete canonical bundle by default. detail=summary discovers retained records without copying or transferring their payloads; optionally filter by exact Evidence ID, operation, target SHA-256, analysis-profile digest or canonical native procedure address. Metadata distinguishes complete record retention from native value-flow truncation or unavailable/unknown coverage. Use a discovered evidence_id with inspect_analysis_view without restarting a provider. Filters apply only to summary delivery.", sessionToolSchemas_js_1.getEvidenceBundleInputSchema),
    session("get_navigation_context", "Return the selected document, current address, and containing/current procedure in one provider-neutral result. The result reflects sequential provider observations, not an atomic cursor snapshot; a cursor outside any procedure returns procedure: null.", sessionToolSchemas_js_1.navigationContextInputSchema),
    session("inspect_address_context", "Inspect one explicit reproducible address for its analyzed name, containing procedure, regular and inline comments, and matching bookmarks. Each unsupported facet returns a typed unavailable outcome; use xrefs, assembly, or pseudocode for those deeper views.", sessionToolSchemas_js_1.addressContextInputSchema),
];
