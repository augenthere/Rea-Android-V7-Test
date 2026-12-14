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
exports.functionDossierOutput = exports.graphNode = exports.symbolDiscoveryOutput = exports.procedureInfoOutput = exports.segmentOutput = exports.addressedValue = exports.containingProcedureResolution = exports.addressedEntry = exports.addressList = exports.nullableText = exports.sessionProvider = exports.expandToolAvailability = exports.toolAvailabilityInventory = exports.TOOL_ANNOTATION_NAMES = exports.TOOL_EFFECT_NAMES = exports.toolAvailability = exports.toolUnavailabilityReason = exports.clientFeatureAvailabilitySchema = exports.providerOperationHealth = exports.analysisActivity = exports.expandProviderCapabilities = exports.providerCapabilitySet = exports.providerIdentity = exports.PROVIDER_EFFECT_NAMES = exports.providerCapability = exports.targetKindSchema = exports.targetFormatSchema = exports.requireOutputSchema = exports.lifecycleResultOf = exports.evidenceResultOf = void 0;
var zod_1 = require("zod");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var analysisProfile_js_1 = require("../domain/analysisProfile.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var providerSelection_js_1 = require("./providerSelection.js");
var providerOperationHealth_js_1 = require("../domain/providerOperationHealth.js");
var errorSchemas_js_1 = require("./errorSchemas.js");
var relationshipCoverage_js_1 = require("../domain/relationshipCoverage.js");
var zipPackageFormat_js_1 = require("../domain/zipPackageFormat.js");
/** Specialize the single normalized result inside a complete Evidence record. */
var evidenceResultOf = function (schema) {
    return zod_1.z
        .strictObject(__assign(__assign({}, evidence_js_1.evidenceSchema.shape), { normalized_result: schema }))
        .superRefine(evidence_js_1.validateAnalysisProfileProvider);
};
exports.evidenceResultOf = evidenceResultOf;
/** Wrap a lifecycle result while preserving its exact schema type. */
var lifecycleResultOf = function (schema) {
    return zod_1.z.object({ result: schema });
};
exports.lifecycleResultOf = lifecycleResultOf;
/** Resolve a required named output schema or reject contract drift. */
var requireOutputSchema = function (schemas, name) {
    var schema = schemas[name];
    if (schema === undefined)
        throw new Error("Missing output schema for ".concat(name));
    return schema;
};
exports.requireOutputSchema = requireOutputSchema;
exports.targetFormatSchema = zod_1.z.enum(__spreadArray(__spreadArray([
    "hopper",
    "analysis-database",
    "mach-o",
    "mach-o-universal",
    "elf",
    "pe",
    "dos-mz",
    "dos-com",
    "raw-binary"
], zipPackageFormat_js_1.ZIP_PACKAGE_FORMATS, true), [
    "asar",
    "dmg",
    "pkg",
    "plist",
    "javascript",
    "source-map",
], false));
exports.targetKindSchema = zod_1.z.enum([
    "executable",
    "database",
    "archive",
    "artifact",
]);
var providerCapabilityFacts = {
    operation: zod_1.z.string(),
    effects: zod_1.z.object({
        mutates_artifact: zod_1.z.boolean(),
        launches_process: zod_1.z.boolean(),
        may_show_ui: zod_1.z.boolean(),
        may_access_network: zod_1.z.boolean(),
        may_write_filesystem: zod_1.z.boolean(),
        changes_permissions: zod_1.z.boolean(),
        requires_root: zod_1.z.boolean(),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
};
exports.providerCapability = zod_1.z.discriminatedUnion("available", [
    zod_1.z.object(__assign(__assign({}, providerCapabilityFacts), { available: zod_1.z.literal(true), reason: zod_1.z.null(), availability_code: zod_1.z.null() })),
    zod_1.z.object(__assign(__assign({}, providerCapabilityFacts), { available: zod_1.z.literal(false), reason: zod_1.z.string().nullable(), availability_code: zod_1.z.enum(providerSelection_js_1.PROVIDER_REJECTION_CODES).nullable() })),
]);
/** Listed effects are true; all other members of this closed vocabulary are false. */
exports.PROVIDER_EFFECT_NAMES = Object.keys(providerCapabilityFacts.effects.shape);
exports.providerIdentity = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string(),
    version: zod_1.z.string().nullable(),
});
var providerCapabilityGroupFacts = {
    operations: zod_1.z.array(zod_1.z.string().min(1)).min(1),
    effects: zod_1.z.array(providerCapabilityFacts.effects.keyof()),
    limitations: zod_1.z.array(zod_1.z.string()),
};
var providerCapabilityGroup = zod_1.z.discriminatedUnion("available", [
    zod_1.z.strictObject(__assign(__assign({}, providerCapabilityGroupFacts), { available: zod_1.z.literal(true), reason: zod_1.z.null(), availability_code: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, providerCapabilityGroupFacts), { available: zod_1.z.literal(false), reason: zod_1.z.string().nullable(), availability_code: zod_1.z.enum(providerSelection_js_1.PROVIDER_REJECTION_CODES).nullable() })),
]);
/** Shared limitations precede each group's suffix, preserving exact source order. */
exports.providerCapabilitySet = zod_1.z.strictObject({
    provider: exports.providerIdentity,
    shared_limitations: zod_1.z.array(zod_1.z.string()),
    groups: zod_1.z.array(providerCapabilityGroup),
});
/** Decode one status scope without losing provider identity or limitation order. */
var expandProviderCapabilities = function (sets) {
    return sets.flatMap(function (set) {
        return set.groups.flatMap(function (group) {
            return group.operations.map(function (operation) { return (__assign(__assign({}, exports.providerCapability.parse({
                operation: operation,
                available: group.available,
                reason: group.reason,
                availability_code: group.availability_code,
                effects: Object.fromEntries(exports.PROVIDER_EFFECT_NAMES.map(function (name) { return [
                    name,
                    group.effects.includes(name),
                ]; })),
                limitations: __spreadArray(__spreadArray([], set.shared_limitations, true), group.limitations, true),
            })), { provider: set.provider })); });
        });
    });
};
exports.expandProviderCapabilities = expandProviderCapabilities;
var processCoordinates = {
    launcher_pid: zod_1.z.number().int().min(1),
    process_group_id: zod_1.z.number().int().min(1),
};
var processLineageObservation = zod_1.z.discriminatedUnion("status", [
    zod_1.z.object(__assign(__assign({ status: zod_1.z.literal("unavailable"), observed_at: zod_1.z.iso.datetime() }, processCoordinates), { reason: zod_1.z.string().min(1) })),
    zod_1.z.object(__assign(__assign({ status: zod_1.z.literal("verified"), observed_at: zod_1.z.iso.datetime() }, processCoordinates), { launcher_parent_pid: zod_1.z.number().int().min(0), descendants: zod_1.z.array(zod_1.z.object({
            pid: zod_1.z.number().int().min(1),
            parent_pid: zod_1.z.number().int().min(0),
            process_group_id: zod_1.z.number().int().min(1),
        })) })),
]);
var analysisRun = zod_1.z
    .object({
    run_id: zod_1.z.string().uuid(),
    process_lineage: zod_1.z.discriminatedUnion("status", [
        zod_1.z.object({ status: zod_1.z.literal("not_observed") }),
        zod_1.z.object({
            status: zod_1.z.literal("snapshots"),
            snapshots: zod_1.z.array(zod_1.z.object({
                provider: exports.providerIdentity,
                observation: processLineageObservation,
            })),
        }),
    ]),
})
    .nullable();
exports.analysisActivity = zod_1.z.object({
    status: zod_1.z.enum(["not_observed", "idle", "busy"]),
    providers: zod_1.z.array(zod_1.z.object({
        provider: exports.providerIdentity,
        active: zod_1.z
            .object({
            request_id: zod_1.z.number().int().min(1),
            operation: zod_1.z.string().min(1),
            elapsed_ms: zod_1.z.number().int().min(0),
            caller_state: zod_1.z.enum(["waiting", "cancelled"]),
        })
            .nullable(),
        queued_requests: zod_1.z.number().int().min(0),
    })),
});
var providerOperationRequest = zod_1.z.object({
    request_id: zod_1.z.number().int().min(1),
    operation: zod_1.z.string().min(1),
    stage: zod_1.z.enum(providerOperationHealth_js_1.PROVIDER_FAILURE_STAGES),
});
exports.providerOperationHealth = zod_1.z
    .object({
    state: zod_1.z.enum(providerOperationHealth_js_1.PROVIDER_OPERATION_STATES),
    stage: zod_1.z.enum(providerOperationHealth_js_1.PROVIDER_FAILURE_STAGES).nullable(),
    retry_action: zod_1.z.enum(providerOperationHealth_js_1.PROVIDER_RETRY_ACTIONS).nullable(),
    exit_code: zod_1.z.number().int().nullable(),
    requests: zod_1.z.array(providerOperationRequest),
})
    .nullable();
var providerRejectionCode = zod_1.z.enum(providerSelection_js_1.PROVIDER_REJECTION_CODES);
var providerDiagnostics = zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema);
var providerAvailability = zod_1.z.discriminatedUnion("status", [
    zod_1.z.object({
        status: zod_1.z.literal("unknown"),
        code: zod_1.z.null(),
        reason: zod_1.z.string().min(1),
        diagnostics: providerDiagnostics,
    }),
    zod_1.z.object({
        status: zod_1.z.literal("available"),
        code: zod_1.z.null(),
        reason: zod_1.z.null(),
        diagnostics: providerDiagnostics,
    }),
    zod_1.z.object({
        status: zod_1.z.literal("unavailable"),
        code: providerRejectionCode,
        reason: zod_1.z.string().min(1),
        diagnostics: providerDiagnostics,
    }),
]);
var providerTargetSupport = zod_1.z.discriminatedUnion("status", [
    zod_1.z.object({
        status: zod_1.z.literal("unknown"),
        code: zod_1.z.null(),
        reason: zod_1.z.string().min(1),
        diagnostics: providerDiagnostics,
    }),
    zod_1.z.object({
        status: zod_1.z.literal("supported"),
        code: zod_1.z.null(),
        reason: zod_1.z.null(),
        diagnostics: providerDiagnostics,
    }),
    zod_1.z.object({
        status: zod_1.z.literal("unsupported"),
        code: zod_1.z.enum([
            "target_kind_unsupported",
            "target_format_unsupported",
            "architecture_unsupported",
            "target_role_unsupported",
            "managed_target_unsupported",
        ]),
        reason: zod_1.z.string().min(1),
        diagnostics: providerDiagnostics,
    }),
]);
var clientFeatureNameSchema = zod_1.z.enum([
    "elicitation_form",
    "elicitation_url",
    "roots",
    "sampling",
]);
/** Negotiated MCP client features that affect REA workflow availability. */
exports.clientFeatureAvailabilitySchema = zod_1.z.object({
    elicitation_form: zod_1.z.boolean(),
    elicitation_url: zod_1.z.boolean(),
    roots: zod_1.z.boolean(),
    sampling: zod_1.z.boolean(),
});
var toolAvailabilityMode = zod_1.z.discriminatedUnion("available", [
    zod_1.z.object({
        name: zod_1.z.string(),
        available: zod_1.z.literal(true),
        missing_operations: zod_1.z.array(zod_1.z.string()).length(0),
        remediation: zod_1.z.null(),
    }),
    zod_1.z.object({
        name: zod_1.z.string(),
        available: zod_1.z.literal(false),
        missing_operations: zod_1.z.array(zod_1.z.string()).min(1),
        remediation: zod_1.z.string().nullable(),
    }),
]);
var toolAvailabilityFacts = {
    name: zod_1.z.string(),
    surface: zod_1.z.string(),
    default_mode_available: zod_1.z.boolean().optional(),
    modes: zod_1.z.array(toolAvailabilityMode).optional(),
    client_requirements: zod_1.z.object({
        required: zod_1.z.array(clientFeatureNameSchema),
        optional: zod_1.z.array(clientFeatureNameSchema),
        missing_required: zod_1.z.array(clientFeatureNameSchema),
        missing_optional: zod_1.z.array(clientFeatureNameSchema),
    }),
    effects: zod_1.z.strictObject({
        mutatesTarget: zod_1.z.boolean(),
        mutatesSession: zod_1.z.boolean(),
        writesFilesystem: zod_1.z.boolean(),
        launchesProcess: zod_1.z.boolean(),
        accessesNetwork: zod_1.z.boolean(),
        changesUiState: zod_1.z.boolean(),
        mayDiscardData: zod_1.z.boolean(),
        executesForeignCode: zod_1.z.boolean(),
        mutatesDevice: zod_1.z.boolean(),
        idempotent: zod_1.z.boolean(),
    }),
    annotations: zod_1.z.object({
        read_only: zod_1.z.boolean(),
        destructive: zod_1.z.boolean(),
        idempotent: zod_1.z.boolean(),
        open_world: zod_1.z.boolean(),
    }),
};
exports.toolUnavailabilityReason = zod_1.z.enum([
    "client_capability_missing",
    "target_required",
    "provider_missing",
    "provider_unavailable",
    "target_unsupported",
    "unsupported_host",
]);
exports.toolAvailability = zod_1.z.discriminatedUnion("available", [
    zod_1.z.object(__assign(__assign({}, toolAvailabilityFacts), { available: zod_1.z.literal(true), reason: zod_1.z.literal("available"), remediation: zod_1.z.null() })),
    zod_1.z.object(__assign(__assign({}, toolAvailabilityFacts), { available: zod_1.z.literal(false), reason: exports.toolUnavailabilityReason, remediation: zod_1.z.string().nullable() })),
]);
exports.TOOL_EFFECT_NAMES = Object.keys(toolAvailabilityFacts.effects.shape);
exports.TOOL_ANNOTATION_NAMES = Object.keys(toolAvailabilityFacts.annotations.shape);
var toolAvailabilityGroupFacts = {
    names: zod_1.z.array(zod_1.z.string().min(1)).min(1),
    surface: toolAvailabilityFacts.surface,
    default_mode_available: toolAvailabilityFacts.default_mode_available,
    modes: toolAvailabilityFacts.modes,
    client_requirements: toolAvailabilityFacts.client_requirements.optional(),
    effects: zod_1.z.array(toolAvailabilityFacts.effects.keyof()),
    annotations: zod_1.z.array(toolAvailabilityFacts.annotations.keyof()),
};
var toolAvailabilityGroup = zod_1.z.discriminatedUnion("available", [
    zod_1.z.strictObject(__assign(__assign({}, toolAvailabilityGroupFacts), { available: zod_1.z.literal(true), reason: zod_1.z.literal("available"), remediation: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, toolAvailabilityGroupFacts), { available: zod_1.z.literal(false), reason: exports.toolUnavailabilityReason, remediation: zod_1.z.string().nullable() })),
]);
/** Complete inventory with explicit inherited client requirements and enabled flags. */
exports.toolAvailabilityInventory = zod_1.z.strictObject({
    client_requirements: toolAvailabilityFacts.client_requirements,
    groups: zod_1.z.array(toolAvailabilityGroup),
});
/** Expand the wire representation once at the consuming boundary. */
var expandToolAvailability = function (inventory) {
    return inventory.groups.flatMap(function (group) {
        return group.names.map(function (name) {
            var _a;
            return exports.toolAvailability.parse(__assign(__assign({}, group), { name: name, client_requirements: (_a = group.client_requirements) !== null && _a !== void 0 ? _a : inventory.client_requirements, effects: Object.fromEntries(exports.TOOL_EFFECT_NAMES.map(function (effect) { return [
                    effect,
                    group.effects.includes(effect),
                ]; })), annotations: Object.fromEntries(exports.TOOL_ANNOTATION_NAMES.map(function (annotation) { return [
                    annotation,
                    group.annotations.includes(annotation),
                ]; })) }));
        });
    });
};
exports.expandToolAvailability = expandToolAvailability;
exports.sessionProvider = zod_1.z
    .object({
    cleanup_pending: zod_1.z.boolean(),
    capabilities: zod_1.z.array(exports.providerCapabilitySet),
    analysis_run: analysisRun,
    analysis_activity: exports.analysisActivity,
    provider_operation_health: exports.providerOperationHealth,
    analysis_provider_binding: zod_1.z
        .object({
        provider: exports.providerIdentity,
        selection_source: zod_1.z.enum([
            "request",
            "environment",
            "auto-single-candidate",
        ]),
        analysis_profile: analysisProfile_js_1.analysisProfileSchema,
    })
        .nullable(),
    analysis_provider_candidates: zod_1.z.array(zod_1.z.object({
        provider: exports.providerIdentity,
        availability: providerAvailability,
        target_support: providerTargetSupport,
        selected: zod_1.z.boolean(),
        capabilities: zod_1.z.array(exports.providerCapabilitySet),
    })),
    tool_availability: exports.toolAvailabilityInventory,
    client_features: zod_1.z.object({
        elicitation_form: zod_1.z.boolean(),
        elicitation_url: zod_1.z.boolean(),
        roots: zod_1.z.boolean(),
        sampling: zod_1.z.boolean(),
    }),
    server_identity: zod_1.z.object({
        package: zod_1.z.object({
            name: zod_1.z.string(),
            version: zod_1.z.string(),
            root_path: zod_1.z.string(),
            build_commit: zod_1.z.string().nullable(),
        }),
        server: zod_1.z.object({
            name: zod_1.z.string(),
            version: zod_1.z.string(),
            started_at: zod_1.z.string(),
            command_path: zod_1.z.string().nullable(),
        }),
        sdk: zod_1.z.object({
            server: zod_1.z.string(),
            client_test: zod_1.z.string(),
            core: zod_1.z.string(),
        }),
        negotiated_protocol_version: zod_1.z.string().nullable(),
        client: zod_1.z.object({ name: zod_1.z.string(), version: zod_1.z.string() }).nullable(),
        skill: zod_1.z.object({ name: zod_1.z.string(), expected_version: zod_1.z.string() }),
        catalog: zod_1.z.strictObject({
            counts: zod_1.z.strictObject({
                cli_commands: zod_1.z.number().int().min(0),
                mcp_tools: zod_1.z.number().int().min(0),
                mcp_prompts: zod_1.z.number().int().min(0),
            }),
            digests: zod_1.z.strictObject({
                tools_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
                prompts_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
                combined_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
            }),
        }),
        protocol_features: zod_1.z.object({
            progress: zod_1.z.boolean(),
            cancellation: zod_1.z.boolean(),
            elicitation: zod_1.z.boolean(),
        }),
        alignment: zod_1.z.object({
            state: zod_1.z.enum(["aligned", "mcp_server_restart_required", "unknown"]),
            reasons: zod_1.z.array(zod_1.z.string()),
            remediation: zod_1.z.string().nullable(),
        }),
    }),
})
    .passthrough();
exports.nullableText = zod_1.z.string().nullable();
exports.addressList = zod_1.z.array(zod_1.z.string());
exports.addressedEntry = zod_1.z.object({
    address: zod_1.z.string(),
    name: zod_1.z.string(),
});
exports.containingProcedureResolution = zod_1.z.discriminatedUnion("found", [
    zod_1.z.object({
        query_address: zod_1.z.string(),
        found: zod_1.z.literal(true),
        procedure: hopperValues_js_1.procedureIdentitySchema,
    }),
    zod_1.z.object({
        query_address: zod_1.z.string(),
        found: zod_1.z.literal(false),
        procedure: zod_1.z.null(),
        reason: zod_1.z.enum(["outside_segments", "not_in_procedure"]),
    }),
]);
var unavailable = zod_1.z.object({
    available: zod_1.z.literal(false),
    reason: zod_1.z.string(),
});
var availableMemoryPermissions = zod_1.z.object({
    available: zod_1.z.literal(true),
    source: zod_1.z.literal("ghidra-memory-block"),
});
exports.addressedValue = zod_1.z.object({
    address: zod_1.z.string(),
    value: zod_1.z.string(),
    symbol: zod_1.z
        .object({
        primary: zod_1.z.boolean(),
        dynamic: zod_1.z.boolean(),
        external: zod_1.z.boolean(),
        type: zod_1.z.string(),
        source: zod_1.z.enum(["default", "analysis", "ai", "imported", "user_defined"]),
    })
        .optional(),
    procedure: zod_1.z
        .object({
        external: zod_1.z.boolean(),
        thunk: zod_1.z.boolean(),
        thunk_target: zod_1.z.string().nullable(),
    })
        .optional(),
    string: zod_1.z
        .object({
        encoding: zod_1.z.string(),
        termination: zod_1.z.enum(["missing", "present_or_not_required"]),
        byte_length: zod_1.z.number().int().min(0),
    })
        .optional(),
});
var memoryRegionOutput = zod_1.z.object({
    name: zod_1.z.string(),
    start: zod_1.z.string(),
    end: zod_1.z.string(),
    readable: zod_1.z.boolean().nullable(),
    writable: zod_1.z.boolean().nullable(),
    executable: zod_1.z.boolean().nullable(),
    permissions: zod_1.z.union([unavailable, availableMemoryPermissions]),
    provenance: zod_1.z.enum(["hopper-public-python-api", "ghidra-memory-block"]),
    address_space: zod_1.z.string().optional(),
    image_base: zod_1.z.string().optional(),
    initialized: zod_1.z.boolean().optional(),
    overlay: zod_1.z.boolean().optional(),
});
exports.segmentOutput = (0, exports.evidenceResultOf)(zod_1.z.array(memoryRegionOutput.extend({ sections: zod_1.z.array(memoryRegionOutput) })));
exports.procedureInfoOutput = (0, exports.evidenceResultOf)(zod_1.z.object({
    name: zod_1.z.string(),
    entrypoint: zod_1.z.string(),
    basicblock_count: zod_1.z.number().int().min(0),
    length: zod_1.z.number().min(0),
    signature: exports.nullableText,
    locals: zod_1.z.array(hopperValues_js_1.localVariableSchema),
    classification: hopperValues_js_1.procedureClassificationSchema.nullable(),
    body: hopperValues_js_1.functionBodySchema,
}));
var symbolDiscoveryOutput = function (property) {
    var _a;
    return (0, exports.evidenceResultOf)(zod_1.z.object((_a = {
            count: zod_1.z.number().int().min(0)
        },
        _a[property] = zod_1.z.array(exports.addressedEntry),
        _a)));
};
exports.symbolDiscoveryOutput = symbolDiscoveryOutput;
exports.graphNode = zod_1.z.discriminatedUnion("status", [
    zod_1.z.object({
        address: zod_1.z.string(),
        status: zod_1.z.literal("ok"),
        calls: zod_1.z.array(zod_1.z.string()),
        relationship_coverage: relationshipCoverage_js_1.relationshipCoverageSchema,
        limitations: zod_1.z.array(zod_1.z.string()).optional(),
    }),
    zod_1.z.object({
        address: zod_1.z.string(),
        status: zod_1.z.literal("error"),
        error: errorSchemas_js_1.analysisErrorProjectionSchema,
    }),
]);
exports.functionDossierOutput = (0, exports.evidenceResultOf)(hopperValues_js_1.functionDossierSchema);
