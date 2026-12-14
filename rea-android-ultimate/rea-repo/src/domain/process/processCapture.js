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
exports.processCaptureSchema = exports.partialProcessCaptureObservationSchema = exports.processFilesystemSnapshotSchema = exports.PROCESS_CAPTURE_EVENT_COLLECTIONS = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("../jsonValue.js");
var processScenario_js_1 = require("./processScenario.js");
var processCaptureValidation_js_1 = require("./processCaptureValidation.js");
var processCaptureCoverage_js_1 = require("./processCaptureCoverage.js");
/** Capture collection whose members participate in global observation order. */
exports.PROCESS_CAPTURE_EVENT_COLLECTIONS = [
    "frames",
    "rendered_frames",
    "interaction_events",
    "lifecycle",
    "process_samples",
    "filesystem_checkpoints",
];
var fileStateShape = {
    path: zod_1.z.string(),
    mode: zod_1.z.number().int().nonnegative(),
    size: zod_1.z.number().int().nonnegative(),
};
var fileStateSchema = zod_1.z.discriminatedUnion("type", [
    zod_1.z.object(__assign(__assign({}, fileStateShape), { type: zod_1.z.literal("file"), sha256: zod_1.z
            .string()
            .regex(/^[a-f0-9]{64}$/u)
            .nullable(), symlink_target: zod_1.z.null() })),
    zod_1.z.object(__assign(__assign({}, fileStateShape), { type: zod_1.z.literal("symlink"), sha256: zod_1.z.null(), symlink_target: zod_1.z.string() })),
    zod_1.z.object(__assign(__assign({}, fileStateShape), { type: zod_1.z.enum(["directory", "other"]), sha256: zod_1.z.null(), symlink_target: zod_1.z.null() })),
]);
/** Canonical checkpoint facts retained even when capture completion fails. */
exports.processFilesystemSnapshotSchema = zod_1.z.strictObject({
    files: zod_1.z.array(fileStateSchema),
    truncated: zod_1.z.boolean(),
    completeRoots: zod_1.z.array(zod_1.z.string()),
    coverage: processCaptureCoverage_js_1.filesystemCoverageSchema,
});
var fileEffectSchema = zod_1.z.discriminatedUnion("status", [
    zod_1.z.object({
        path: zod_1.z.string(),
        status: zod_1.z.literal("created"),
        before: zod_1.z.null(),
        after: fileStateSchema,
    }),
    zod_1.z.object({
        path: zod_1.z.string(),
        status: zod_1.z.literal("deleted"),
        before: fileStateSchema,
        after: zod_1.z.null(),
    }),
    zod_1.z.object({
        path: zod_1.z.string(),
        status: zod_1.z.enum(["modified", "unchanged"]),
        before: fileStateSchema,
        after: fileStateSchema,
    }),
    zod_1.z.object({
        path: zod_1.z.string(),
        status: zod_1.z.literal("unknown"),
        before: fileStateSchema.nullable(),
        after: fileStateSchema.nullable(),
        reason: zod_1.z.string().min(1),
    }),
]);
/** Exact serialized shape of a process capture. */
var processSettlementSchema = zod_1.z.discriminatedUnion("state", [
    zod_1.z.object({
        state: zod_1.z.literal("quiesced"),
        elapsed_ms: zod_1.z.number().int().nonnegative(),
        cleanup_outcome: zod_1.z.enum(["not_required", "failed"]),
    }),
    zod_1.z.object({
        state: zod_1.z.enum(["alive_at_deadline", "unverifiable"]),
        elapsed_ms: zod_1.z.number().int().nonnegative(),
        cleanup_outcome: zod_1.z.enum(["cleaned", "failed"]),
    }),
]);
var unverifiedCleanupProcessesSchema = zod_1.z.array(zod_1.z.strictObject({ pid: zod_1.z.number().int().positive(), reason: zod_1.z.string() }));
var processCaptureFinalizationSchema = zod_1.z
    .strictObject({
    requested_ms: zod_1.z.number().int().safe().positive(),
    elapsed_ms: zod_1.z.number().int().nonnegative().nullable(),
    exit_code: zod_1.z.number().int().nonnegative().nullable(),
    signals: zod_1.z
        .array(zod_1.z.strictObject({
        signal: zod_1.z.enum(["SIGTERM", "SIGKILL"]),
        sent_at_ms: zod_1.z.number().int().nonnegative(),
        delivery: zod_1.z.enum([
            "signaled",
            "gone",
            "identity-changed",
            "unverified",
        ]),
        reason: zod_1.z.string().min(1).optional(),
    }))
        .min(1),
})
    .superRefine(function (finalization, context) {
    if (finalization.exit_code !== null && finalization.elapsed_ms === null)
        context.addIssue({
            code: "custom",
            path: ["exit_code"],
            message: "finalization exit_code requires an observed exit",
        });
    for (var _i = 0, _a = finalization.signals.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], attempt = _b[1];
        if (attempt.reason !== undefined && attempt.delivery !== "unverified")
            context.addIssue({
                code: "custom",
                path: ["signals", index, "reason"],
                message: "finalization reason is only allowed for an unverified delivery",
            });
    }
});
var processCaptureShapeSchema = zod_1.z.strictObject({
    manifest: zod_1.z.strictObject({
        rea_version: zod_1.z.string().min(1),
        provider_version: zod_1.z.string().min(1),
        platform: zod_1.z.string().min(1),
        architecture: zod_1.z.string().min(1),
        pty_backend: zod_1.z.literal("node-pty"),
        started_at: zod_1.z.iso.datetime(),
        completed_at: zod_1.z.iso.datetime(),
        scenario: zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema),
        comparison_contract: zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema),
        full_scenario_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        comparison_contract_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        selected_executable_sha256: zod_1.z
            .string()
            .regex(/^[a-f0-9]{64}$/u)
            .nullable(),
        executable_sha256: zod_1.z
            .string()
            .regex(/^[a-f0-9]{64}$/u)
            .nullable(),
        executable_identity: zod_1.z.strictObject({
            state: zod_1.z.enum(["path_metadata_unchanged", "unknown"]),
            reason: zod_1.z.string().nullable(),
        }),
        normalization_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    }),
    normalization: processScenario_js_1.normalizationSchema,
    frames: zod_1.z.array(zod_1.z.object({
        sequence: zod_1.z.number().int().nonnegative(),
        at_ms: zod_1.z.number().int().nonnegative(),
        data: zod_1.z.string(),
        raw_data: zod_1.z.string().optional(),
    })),
    rendered_frames: zod_1.z.array(zod_1.z.object({
        sequence: zod_1.z.number().int().nonnegative(),
        at_ms: zod_1.z.number().int().nonnegative(),
        columns: zod_1.z.number().int().positive(),
        rows: zod_1.z.number().int().positive(),
        cursor_x: zod_1.z.number().int().nonnegative(),
        cursor_y: zod_1.z.number().int().nonnegative(),
        active_buffer: zod_1.z.enum(["normal", "alternate"]),
        lines: zod_1.z.array(zod_1.z.string()),
        serialized_state: zod_1.z.string(),
    })),
    interaction_events: zod_1.z.array(zod_1.z.object({
        sequence: zod_1.z.number().int().nonnegative(),
        scheduled_at_ms: zod_1.z.number().int().nonnegative(),
        dispatched_at_ms: zod_1.z.number().int().nonnegative(),
        type: zod_1.z.enum(["input", "resize", "signal"]),
        data: zod_1.z.string(),
        outcome: zod_1.z.enum(["dispatched", "target_exited", "failed"]),
    })),
    exit: zod_1.z.object({
        code: zod_1.z.number().int().nullable(),
        signal: zod_1.z.number().int().nullable(),
        reason: zod_1.z.enum(["exited", "timeout", "idle_timeout"]),
        finalization: processCaptureFinalizationSchema.optional(),
    }),
    settlement: zod_1.z.discriminatedUnion("state", [
        zod_1.z.object({
            state: zod_1.z.literal("quiesced"),
            elapsed_ms: zod_1.z.number().int().nonnegative(),
            cleanup_outcome: zod_1.z.literal("not_required"),
        }),
        zod_1.z.object({
            state: zod_1.z.enum(["alive_at_deadline", "unverifiable"]),
            elapsed_ms: zod_1.z.number().int().nonnegative(),
            cleanup_outcome: zod_1.z.enum(["cleaned", "failed"]),
        }),
    ]),
    process_samples: zod_1.z.array(zod_1.z.object({
        at_ms: zod_1.z.number().int().nonnegative(),
        pid: zod_1.z.number().int().positive(),
        parent_pid: zod_1.z.number().int().nonnegative(),
        command: zod_1.z.string(),
        process_group_id: zod_1.z.number().int().positive().nullable(),
        session_id: zod_1.z.number().int().nonnegative().nullable(),
    })),
    filesystem_checkpoints: zod_1.z.array(zod_1.z.object({
        name: zod_1.z.enum(["before", "after_settlement"]),
        at_ms: zod_1.z.number().int().nonnegative(),
        files: zod_1.z.array(fileStateSchema),
        effects: zod_1.z.array(fileEffectSchema),
        truncated: zod_1.z.boolean(),
    })),
    event_journal: zod_1.z.array(zod_1.z.object({
        capture_order: zod_1.z.number().int().nonnegative(),
        collection: zod_1.z.enum(exports.PROCESS_CAPTURE_EVENT_COLLECTIONS),
        index: zod_1.z.number().int().nonnegative(),
    })),
    files_before: zod_1.z.array(fileStateSchema),
    files_after: zod_1.z.array(fileStateSchema),
    filesystem_effects: zod_1.z.array(fileEffectSchema),
    truncated: zod_1.z.boolean(),
    truncation_details: processCaptureCoverage_js_1.processCaptureTruncationDetailsSchema,
    limitations: zod_1.z.array(zod_1.z.string()),
    residual_unknowns: zod_1.z.array(zod_1.z.object({
        scope: zod_1.z.enum([
            "terminal",
            "interaction",
            "exit",
            "process",
            "filesystem",
            "cleanup",
            "network",
            "environment",
        ]),
        reason: zod_1.z.string(),
    })),
    cleanup: zod_1.z.object({
        owned_process_group: zod_1.z.literal("verified"),
        temporary_root: zod_1.z.literal("removed"),
        unverified_processes: unverifiedCleanupProcessesSchema.optional(),
    }),
});
var processCleanupResourceSchema = zod_1.z.strictObject({
    state: zod_1.z.enum(["cleaned", "failed", "unverified", "not_required"]),
    reason: zod_1.z.string().nullable(),
    unverified_processes: unverifiedCleanupProcessesSchema.optional(),
});
var partialObservationFieldSchema = function (value) {
    return zod_1.z.discriminatedUnion("state", [
        zod_1.z.strictObject({ state: zod_1.z.literal("available"), value: value }),
        zod_1.z.strictObject({ state: zod_1.z.literal("unavailable"), reason: zod_1.z.string() }),
    ]);
};
var incompleteProcessCaptureObservationsSchema = zod_1.z.strictObject({
    target_pid: partialObservationFieldSchema(zod_1.z.number().int().positive()),
    frames: partialObservationFieldSchema(processCaptureShapeSchema.shape.frames),
    rendered_frames: partialObservationFieldSchema(processCaptureShapeSchema.shape.rendered_frames),
    interaction_events: partialObservationFieldSchema(processCaptureShapeSchema.shape.interaction_events),
    exit: partialObservationFieldSchema(zod_1.z.strictObject({
        code: zod_1.z.number().int().nullable(),
        signal: zod_1.z.number().int().nullable(),
        reason: zod_1.z.enum(["exited", "timeout", "idle_timeout", "cancelled"]),
        finalization: processCaptureFinalizationSchema.optional(),
    })),
    finalization: partialObservationFieldSchema(processCaptureFinalizationSchema).optional(),
    settlement: partialObservationFieldSchema(zod_1.z.strictObject({
        state: zod_1.z.enum(["quiesced", "alive_at_deadline", "unverifiable"]),
        elapsed_ms: zod_1.z.number().int().nonnegative(),
    })),
    process_samples: partialObservationFieldSchema(processCaptureShapeSchema.shape.process_samples),
    filesystem_snapshots: zod_1.z.strictObject({
        before: partialObservationFieldSchema(exports.processFilesystemSnapshotSchema),
        after: partialObservationFieldSchema(exports.processFilesystemSnapshotSchema),
    }),
    event_journal: partialObservationFieldSchema(processCaptureShapeSchema.shape.event_journal),
    manifest: partialObservationFieldSchema(processCaptureShapeSchema.shape.manifest),
});
var partialCleanupReportSchema = zod_1.z.strictObject({
    owned_process_group: processCleanupResourceSchema,
    terminal_renderer: processCleanupResourceSchema,
    temporary_root: processCleanupResourceSchema,
});
var partialObservationMetadataSchema = zod_1.z.strictObject({
    cleanup: partialCleanupReportSchema,
    execution_failure: zod_1.z.string().nullable(),
});
var completedCaptureObservationSchema = zod_1.z.strictObject({
    capture: processCaptureShapeSchema
        .omit({ cleanup: true })
        .extend({ settlement: processSettlementSchema }),
});
var incompleteCaptureObservationSchema = zod_1.z.strictObject({
    observations: incompleteProcessCaptureObservationsSchema,
});
/** Validated, non-comparable process observations attached to execution or cleanup errors. */
exports.partialProcessCaptureObservationSchema = zod_1.z
    .union([
    completedCaptureObservationSchema.extend(partialObservationMetadataSchema.shape),
    incompleteCaptureObservationSchema.extend(partialObservationMetadataSchema.shape),
])
    .superRefine(function (partial, context) {
    var _a;
    var cleanupIncomplete = Object.values(partial.cleanup).some(function (_a) {
        var state = _a.state;
        return state === "failed" || state === "unverified";
    });
    if (!cleanupIncomplete && partial.execution_failure === null)
        context.addIssue({
            code: "custom",
            path: ["execution_failure"],
            message: "partial observations require incomplete cleanup or an execution failure",
        });
    var observedExit = "capture" in partial
        ? partial.capture.exit
        : partial.observations.exit.state === "available"
            ? partial.observations.exit.value
            : undefined;
    var observedFinalization = "observations" in partial &&
        ((_a = partial.observations.finalization) === null || _a === void 0 ? void 0 : _a.state) === "available"
        ? partial.observations.finalization.value
        : undefined;
    var committedManifest = "capture" in partial
        ? partial.capture.manifest
        : partial.observations.manifest.state === "available"
            ? partial.observations.manifest.value
            : undefined;
    var manifestFinalizationIssue = (0, processCaptureValidation_js_1.finalizationManifestIssue)(committedManifest === null || committedManifest === void 0 ? void 0 : committedManifest.scenario, committedManifest === null || committedManifest === void 0 ? void 0 : committedManifest.comparison_contract);
    var exitFinalizationIssue = manifestFinalizationIssue !== null && manifestFinalizationIssue !== void 0 ? manifestFinalizationIssue : (observedExit === undefined
        ? undefined
        : (0, processCaptureValidation_js_1.finalizationConsistencyIssue)(observedExit, committedManifest === null || committedManifest === void 0 ? void 0 : committedManifest.scenario, committedManifest === null || committedManifest === void 0 ? void 0 : committedManifest.comparison_contract));
    var incompleteFinalizationIssue = manifestFinalizationIssue !== null && manifestFinalizationIssue !== void 0 ? manifestFinalizationIssue : (observedFinalization === undefined
        ? undefined
        : (0, processCaptureValidation_js_1.finalizationConsistencyIssue)(observedExit === undefined
            ? undefined
            : { reason: observedExit.reason, signal: observedExit.signal }, committedManifest === null || committedManifest === void 0 ? void 0 : committedManifest.scenario, committedManifest === null || committedManifest === void 0 ? void 0 : committedManifest.comparison_contract, { finalization: observedFinalization, allowNullElapsedMs: true }));
    if (exitFinalizationIssue !== undefined)
        context.addIssue({
            code: "custom",
            path: ["exit"],
            message: exitFinalizationIssue,
        });
    if (incompleteFinalizationIssue !== undefined)
        context.addIssue({
            code: "custom",
            path: ["finalization"],
            message: incompleteFinalizationIssue,
        });
    var agreementIssue = (0, processCaptureValidation_js_1.finalizationAgreementIssue)(observedExit === null || observedExit === void 0 ? void 0 : observedExit.finalization, observedFinalization);
    if (agreementIssue !== undefined)
        context.addIssue({
            code: "custom",
            path: ["finalization"],
            message: agreementIssue,
        });
    if ("observations" in partial &&
        partial.observations.exit.state === "unavailable" &&
        observedFinalization !== undefined &&
        (observedFinalization === null || observedFinalization === void 0 ? void 0 : observedFinalization.elapsed_ms) !== null)
        context.addIssue({
            code: "custom",
            path: ["finalization"],
            message: "finalization elapsed_ms must be null when the exit observation is unavailable",
        });
    if ("observations" in partial) {
        var observations = partial.observations;
        if (![
            observations.frames,
            observations.interaction_events,
            observations.process_samples,
            observations.filesystem_snapshots.before,
            observations.event_journal,
        ].some(function (_a) {
            var state = _a.state;
            return state === "available";
        }))
            context.addIssue({
                code: "custom",
                path: ["observations"],
                message: "incomplete observations contain no collected evidence",
            });
        return;
    }
    var capture = partial.capture;
    var settlement = capture.settlement.state === "quiesced"
        ? __assign(__assign({}, capture.settlement), { cleanup_outcome: "not_required" }) : __assign(__assign({}, capture.settlement), { cleanup_outcome: "cleaned" });
    var validationCapture = __assign(__assign({}, capture), { settlement: settlement, cleanup: {
            owned_process_group: "verified",
            temporary_root: "removed",
        } });
    for (var _i = 0, _b = (0, processCaptureValidation_js_1.collectProcessCaptureIssues)(validationCapture); _i < _b.length; _i++) {
        var issue = _b[_i];
        context.addIssue({
            code: "custom",
            path: __spreadArray(["capture"], issue.path.split("."), true),
            message: issue.message,
        });
    }
});
/** Exact serialized shape plus all process-capture semantic invariants. */
exports.processCaptureSchema = processCaptureShapeSchema
    .superRefine(function (capture, context) {
    if (capture.settlement.cleanup_outcome === "failed")
        context.addIssue({
            code: "custom",
            path: ["settlement", "cleanup_outcome"],
            message: "verified captures cannot contain failed cleanup",
        });
    for (var _i = 0, _a = (0, processCaptureValidation_js_1.collectProcessCaptureIssues)(capture); _i < _a.length; _i++) {
        var issue = _a[_i];
        context.addIssue({
            code: "custom",
            path: issue.path.split("."),
            message: issue.message,
        });
    }
})
    .describe("The capture must preserve its canonical scenario, comparison, and normalization SHA-256 commitments; ordered capture timestamps and contiguous sequence numbers; before and final filesystem snapshots with truncation propagated; and exit-code consistency with deadline termination. The event journal is required; empty journals are valid. A non-empty journal must reference every captured observation exactly once with unique in-range references. These cross-field invariants are checked by REA after capture.");
