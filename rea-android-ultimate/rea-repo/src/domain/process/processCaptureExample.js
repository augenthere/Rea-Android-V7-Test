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
exports.FINALIZED_PROCESS_CAPTURE_EXAMPLE = exports.EMPTY_PROCESS_CAPTURE_EXAMPLE = void 0;
var processScenario_js_1 = require("./processScenario.js");
var normalization = {
    paths: true,
    pids: true,
    ports: true,
    time_bucket_ms: 10,
    patterns: [],
};
var scenario = { executable_sha256: "0".repeat(64) };
var comparisonContract = {};
/** Minimal valid process capture retained as a public contract example. */
exports.EMPTY_PROCESS_CAPTURE_EXAMPLE = {
    manifest: {
        rea_version: "1.1.0",
        provider_version: "3",
        platform: "fixture",
        architecture: "fixture",
        pty_backend: "node-pty",
        started_at: "2026-01-01T00:00:00.000Z",
        completed_at: "2026-01-01T00:00:00.001Z",
        scenario: scenario,
        comparison_contract: comparisonContract,
        full_scenario_sha256: (0, processScenario_js_1.digestProcessCommitment)(scenario),
        comparison_contract_sha256: (0, processScenario_js_1.digestProcessCommitment)(comparisonContract),
        selected_executable_sha256: "0".repeat(64),
        executable_sha256: "0".repeat(64),
        executable_identity: {
            state: "path_metadata_unchanged",
            reason: null,
        },
        normalization_sha256: (0, processScenario_js_1.digestProcessCommitment)(normalization),
    },
    normalization: normalization,
    frames: [],
    rendered_frames: [],
    interaction_events: [],
    exit: { code: 0, signal: null, reason: "exited" },
    settlement: {
        state: "quiesced",
        elapsed_ms: 50,
        cleanup_outcome: "not_required",
    },
    process_samples: [],
    filesystem_checkpoints: [
        { name: "before", at_ms: 0, files: [], effects: [], truncated: false },
        {
            name: "after_settlement",
            at_ms: 50,
            files: [],
            effects: [],
            truncated: false,
        },
    ],
    event_journal: [],
    files_before: [],
    files_after: [],
    filesystem_effects: [],
    truncated: false,
    truncation_details: {
        raw_terminal: {
            budget_bytes: 1000000,
            observed_bytes: 0,
            retained_bytes: 0,
            observed_frames: 0,
            retained_frames: 0,
        },
        rendered_terminal: {
            budget_bytes: 1000000,
            observed_bytes: 0,
            retained_bytes: 0,
            observed_frames: 0,
            retained_frames: 0,
        },
        filesystem_before: {
            files_limit: 10000,
            depth_limit: 16,
            enumeration_truncated: false,
            enumeration_reasons: [],
            enumeration_omissions: [],
            hash_budget_bytes: 10000000,
            hashed_bytes: 0,
            hash_omissions: [],
        },
        filesystem_after: {
            files_limit: 10000,
            depth_limit: 16,
            enumeration_truncated: false,
            enumeration_reasons: [],
            enumeration_omissions: [],
            hash_budget_bytes: 10000000,
            hashed_bytes: 0,
            hash_omissions: [],
        },
        process: {
            sample_limit: 1000,
            sampling_partial: false,
            retained_samples: 0,
            sample_limit_reached: false,
            sampling_failures: 0,
            first_sampling_failure: null,
            coverage: "sampled",
        },
    },
    limitations: [],
    residual_unknowns: [],
    cleanup: {
        owned_process_group: "verified",
        temporary_root: "removed",
    },
};
var finalizedScenario = __assign(__assign({}, scenario), { finalization_ms: 1500 });
var finalizedComparisonContract = { finalization_ms: 1500 };
/** Valid capture of a timeout that finalized: SIGTERM delivered, exit observed. */
exports.FINALIZED_PROCESS_CAPTURE_EXAMPLE = __assign(__assign({}, exports.EMPTY_PROCESS_CAPTURE_EXAMPLE), { manifest: __assign(__assign({}, exports.EMPTY_PROCESS_CAPTURE_EXAMPLE.manifest), { scenario: finalizedScenario, comparison_contract: finalizedComparisonContract, full_scenario_sha256: (0, processScenario_js_1.digestProcessCommitment)(finalizedScenario), comparison_contract_sha256: (0, processScenario_js_1.digestProcessCommitment)(finalizedComparisonContract) }), exit: {
        code: null,
        signal: 0,
        reason: "timeout",
        finalization: {
            requested_ms: 1500,
            elapsed_ms: 12,
            exit_code: 0,
            signals: [{ signal: "SIGTERM", sent_at_ms: 0, delivery: "signaled" }],
        },
    } });
