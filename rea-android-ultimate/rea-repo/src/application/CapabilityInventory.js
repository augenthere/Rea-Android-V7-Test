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
exports.compactToolAvailability = exports.buildCapabilityInventory = void 0;
var zod_1 = require("zod");
var SqliteDatabaseCapability_js_1 = require("./sqlite/SqliteDatabaseCapability.js");
var toolOutputSchemaPrimitives_js_1 = require("../contracts/toolOutputSchemaPrimitives.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var fridaToolContracts_js_1 = require("../contracts/fridaToolContracts.js");
var CapabilityClientRequirements_js_1 = require("./CapabilityClientRequirements.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var statusSchema = zod_1.z.object({
    open: zod_1.z.boolean(),
    kind: zod_1.z.enum(["executable", "database", "archive", "artifact"]).optional(),
    format: zod_1.z.string().optional(),
    capabilities: zod_1.z
        .array(toolOutputSchemaPrimitives_js_1.providerCapabilitySet)
        .transform(toolOutputSchemaPrimitives_js_1.expandProviderCapabilities),
});
var ENHANCED_REQUIREMENTS = {
    trace_native_values: ["analyze_function", "resolve_native_call_targets"],
    trace_native_ui_action: [
        "decode_interface_builder",
        "list_names",
        "procedure_callees",
    ],
    inspect_native_dispatch_metadata: ["list_names"],
    get_objc_classes: ["list_names"],
    get_objc_protocols: ["list_names"],
    batch_decompile: ["procedure_pseudo_code"],
    get_call_graph: ["procedure_callees", "procedure_callers"],
    analyze_swift_types: ["list_procedures"],
    find_xrefs_to_name: ["list_names", "xrefs"],
    binary_overview: [
        ["current_document", "list_documents"],
        "list_procedures",
        "list_strings",
    ],
    analyze_function: ["analyze_function"],
    inspect_native_api: ["analyze_function"],
    trace_feature: [
        "search_strings",
        "search_procedures",
        "xrefs",
        "resolve_containing_procedure",
    ],
};
/** Contract kinds whose operations run on the active session target. */
var ACTIVE_TARGET_KINDS = new Set([
    "official-proxy",
    "enhanced",
    "native-provider",
    "artifact-provider",
]);
var FRIDA_OPERATION_NAMES = new Set(fridaToolContracts_js_1.FRIDA_TOOL_CONTRACTS.map(function (_a) {
    var name = _a.name;
    return name;
}));
/** Native contracts defined only for an active Mach-O executable. */
var MACHO_TARGET_OPERATIONS = new Set([
    "inspect_signature",
    "inspect_macho",
    "list_architectures",
    "observe_native_calls",
    "observe_native_ui",
    "capture_native_ui_scenario",
]);
var NAVIGATION_CONTEXT_MODES = [
    {
        name: "current_selection",
        requirements: [
            "current_document",
            "current_address",
            "resolve_containing_procedure",
        ],
    },
    {
        name: "explicit_document",
        requirements: ["current_address", "resolve_containing_procedure"],
    },
];
/** Build stable per-operation availability for discovery and tool visibility. */
var buildCapabilityInventory = function (sessionStatus, policy, clientFeatures) {
    if (clientFeatures === void 0) { clientFeatures = CapabilityClientRequirements_js_1.NO_CLIENT_FEATURES; }
    var status = statusSchema.parse(sessionStatus);
    var descriptors = new Map(status.capabilities.map(function (descriptor) { return [descriptor.operation, descriptor]; }));
    return toolContracts_js_1.TOOL_CONTRACTS.map(function (contract) {
        var _a, _b, _c, _d;
        var availability = availabilityFor({
            name: contract.name,
            kind: contract.kind,
            targetOpen: status.open,
            targetKind: status.kind,
            targetFormat: status.format,
            descriptors: descriptors,
            policy: policy,
        });
        var clientRequirements = (0, CapabilityClientRequirements_js_1.clientRequirementsFor)(contract.name, clientFeatures);
        var clientBlocked = clientRequirements.missing_required.length > 0;
        var facts = __assign(__assign(__assign({ name: contract.name, surface: contract.kind }, (availability.defaultModeAvailable === undefined
            ? {}
            : { default_mode_available: availability.defaultModeAvailable })), (availability.modes === undefined
            ? {}
            : { modes: __spreadArray([], availability.modes, true) })), { client_requirements: clientRequirements, effects: __assign({}, contract.effects), annotations: {
                read_only: (_a = contract.annotations.readOnlyHint) !== null && _a !== void 0 ? _a : false,
                destructive: (_b = contract.annotations.destructiveHint) !== null && _b !== void 0 ? _b : false,
                idempotent: (_c = contract.annotations.idempotentHint) !== null && _c !== void 0 ? _c : false,
                open_world: (_d = contract.annotations.openWorldHint) !== null && _d !== void 0 ? _d : true,
            } });
        if (clientBlocked)
            return __assign(__assign({}, facts), { available: false, reason: "client_capability_missing", remediation: "Use an MCP client that supports: ".concat(clientRequirements.missing_required.join(", "), ".") });
        return availability.reason === "available"
            ? __assign(__assign({}, facts), { available: true, reason: availability.reason, remediation: null }) : __assign(__assign({}, facts), { available: false, reason: availability.reason, remediation: availability.remediation });
    }).sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.name, right.name); });
};
exports.buildCapabilityInventory = buildCapabilityInventory;
var EMPTY_CLIENT_REQUIREMENTS = {
    required: [],
    optional: [],
    missing_required: [],
    missing_optional: [],
};
/** Compact repeated metadata while retaining every operation's current availability inline. */
var compactToolAvailability = function (availability) {
    var _a, _b;
    var clientRequirements = (_b = (_a = availability[0]) === null || _a === void 0 ? void 0 : _a.client_requirements) !== null && _b !== void 0 ? _b : EMPTY_CLIENT_REQUIREMENTS;
    var groups = new Map();
    var _loop_1 = function (entry) {
        var effects = toolOutputSchemaPrimitives_js_1.TOOL_EFFECT_NAMES.filter(function (name) { return entry.effects[name]; });
        var annotations = toolOutputSchemaPrimitives_js_1.TOOL_ANNOTATION_NAMES.filter(function (name) { return entry.annotations[name]; });
        var groupFacts = __assign(__assign(__assign({ surface: entry.surface, effects: effects, annotations: annotations, available: entry.available, reason: entry.reason, remediation: entry.remediation }, (entry.default_mode_available === undefined
            ? {}
            : { default_mode_available: entry.default_mode_available })), (entry.modes === undefined ? {} : { modes: __spreadArray([], entry.modes, true) })), (JSON.stringify(entry.client_requirements) ===
            JSON.stringify(clientRequirements)
            ? {}
            : { client_requirements: entry.client_requirements }));
        var key = JSON.stringify(groupFacts);
        var existing = groups.get(key);
        if (existing)
            existing.names.push(entry.name);
        else
            groups.set(key, __assign(__assign({}, groupFacts), { names: [entry.name] }));
    };
    for (var _i = 0, availability_1 = availability; _i < availability_1.length; _i++) {
        var entry = availability_1[_i];
        _loop_1(entry);
    }
    return toolOutputSchemaPrimitives_js_1.toolAvailabilityInventory.parse({
        client_requirements: clientRequirements,
        groups: __spreadArray([], groups.values(), true),
    });
};
exports.compactToolAvailability = compactToolAvailability;
var availabilityFor = function (context) {
    // These built-in workflows accept a caller-selected endpoint; they do not load the optional passive provider.
    if (context.name === "observe_web_execution" ||
        context.name === "inspect_web_event_listeners")
        return { reason: "available", remediation: null };
    if (context.name === "get_navigation_context")
        return navigationContextAvailability(context.descriptors);
    var javascriptApplication = javascriptApplicationAvailability(context);
    if (javascriptApplication !== null)
        return javascriptApplication;
    var failure = optionalProviderFailureFor(context);
    if (failure !== undefined)
        return {
            reason: "provider_unavailable",
            remediation: "Adapter ".concat(failure.providerId, " could not load: ").concat(failure.reason, ". Repair the adapter installation and restart REA; other capabilities remain available."),
        };
    var workflowAvailability = workflowAvailabilityFor(context);
    if (workflowAvailability !== null)
        return workflowAvailability;
    var hostDecision = hostAvailability(context);
    if (hostDecision !== null)
        return hostDecision;
    var targetDecision = targetAvailability(context);
    if (targetDecision !== null)
        return targetDecision;
    return providerAvailability(context);
};
var optionalProviderFailureFor = function (_a) {
    var name = _a.name, kind = _a.kind, policy = _a.policy;
    var failures = policy.optionalProviderLoadFailures;
    if (name === "capture_browser_scenario")
        return failures === null || failures === void 0 ? void 0 : failures.browserScenarioCapture;
    if (kind === "browser-provider")
        return failures === null || failures === void 0 ? void 0 : failures.browserObservation;
    if (name === "capture_electron_scenario")
        return failures === null || failures === void 0 ? void 0 : failures.electronActiveObservation;
    if (kind === "electron-provider")
        return failures === null || failures === void 0 ? void 0 : failures.electronObservation;
    if (kind === "runtime-provider")
        return failures === null || failures === void 0 ? void 0 : failures.javascriptRuntimeObservation;
    if (FRIDA_OPERATION_NAMES.has(name))
        return failures === null || failures === void 0 ? void 0 : failures.fridaInstrumentation;
    return undefined;
};
var javascriptApplicationAvailability = function (_a) {
    var name = _a.name;
    if (name === "analyze_javascript_application")
        return { reason: "available", remediation: null };
    return name === "reconcile_javascript_runtime"
        ? { reason: "available", remediation: null }
        : null;
};
var workflowAvailabilityFor = function (_a) {
    var _b, _c, _d, _e, _f;
    var name = _a.name, kind = _a.kind, policy = _a.policy;
    if (name === "inspect_go_binary" ||
        name === "inspect_rust_binary" ||
        name === "inspect_electron_fuses")
        return { reason: "available", remediation: null };
    if (name === "inspect_sqlite_database") {
        var capability = (0, SqliteDatabaseCapability_js_1.sqliteDatabaseCapability)(process.versions.node);
        return capability.available
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_unavailable",
                remediation: capability.reason,
            };
    }
    if (name === "trace_web_module_imports")
        return {
            reason: "available",
            remediation: null,
            defaultModeAvailable: policy.webModuleResolutionEnabled === true,
            modes: [
                {
                    name: "sources-without-literal-imports",
                    available: true,
                    missing_operations: [],
                    remediation: null,
                },
                policy.webModuleResolutionEnabled === true
                    ? {
                        name: "native-literal-resolution",
                        available: true,
                        missing_operations: [],
                        remediation: null,
                    }
                    : {
                        name: "native-literal-resolution",
                        available: false,
                        missing_operations: ["native-module-resolver"],
                        remediation: "Provide an absolute REA_BROWSER_EXECUTABLE supporting import.meta.resolve; no binary target is required.",
                    },
            ],
        };
    if (name === "recover_javascript_sources")
        return policy.javascriptRecoveryEnabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "On Linux x64, provide an absolute REA_WAKARU_COMMAND for Wakaru ^1.13.0 (verified with 1.14.0) and util-linux prlimit; see docs/javascript-recovery.md#install-wakaru. No binary target is required.",
            };
    if (name === "inspect_binary_layout")
        return policy.binaryLayoutEnabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "On Linux x64, set absolute REA_PWNTOOLS_PYTHON to caller-supplied Python with pwntools 4.15.0. No active binary target is required.",
            };
    if (name === "inspect_packet_capture" || name === "inspect_packet_fields")
        return policy.packetCaptureEnabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "On Linux, supply TShark 4.x via absolute REA_TSHARK_COMMAND and util-linux prlimit (REA_TSHARK_PRLIMIT_COMMAND, default /usr/bin/prlimit). No active binary target or hardware is required; the tool is checked at execution.",
            };
    if (name === "decode_signal_recording" || name === "inspect_signal_decoders")
        return policy.signalRecordingEnabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "On Linux, supply sigrok-cli 0.7.2 via absolute REA_SIGROK_COMMAND and util-linux prlimit (REA_SIGROK_PRLIMIT_COMMAND, default /usr/bin/prlimit). No active binary target or hardware is required; the tool is checked at execution.",
            };
    if (name === "inspect_wasm_artifact")
        return policy.wasmArtifactEnabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "Supply WABT 1.0.42 via absolute REA_WABT_BIN_DIRECTORY. No active binary target is required; tools are checked at execution.",
            };
    if (name === "inspect_pe_resources")
        return { reason: "available", remediation: null };
    if (name === "inspect_evm_interface")
        return policy.evmInterfaceEnabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "The bundled offline EVM interface profile is currently real-verified on Linux x64. No active binary target or chain endpoint is required.",
            };
    if (name === "inspect_recorded_crash")
        return policy.recordedCrashEnabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "On Linux x64, set absolute REA_PWNTOOLS_PYTHON to caller-supplied Python with pwntools 4.15.0. No active binary target is required.",
            };
    if (kind === "firmware-provider") {
        var enabled = name === "inspect_firmware_regions"
            ? policy.firmwareInspectionEnabled
            : policy.firmwareExtractionEnabled;
        return enabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "On Linux, provide an absolute REA_BINWALK_COMMAND (Binwalk 3.1.x, verified with 3.1.0) or REA_UNBLOB_COMMAND (Unblob 26.6.x, verified with 26.6.4) path and util-linux prlimit. Extraction also requires the selected format’s external extractor.",
            };
    }
    if (kind === "android-provider")
        return ((_b = policy.androidAnalysisAvailability) === null || _b === void 0 ? void 0 : _b.status) === "available"
            ? { reason: "available", remediation: null }
            : {
                reason: ((_c = policy.androidAnalysisAvailability) === null || _c === void 0 ? void 0 : _c.code) === "unsupported_host"
                    ? "unsupported_host"
                    : ((_d = policy.androidAnalysisAvailability) === null || _d === void 0 ? void 0 : _d.code) ===
                        "runtime_unavailable"
                        ? "provider_unavailable"
                        : "provider_missing",
                remediation: (_f = (_e = policy.androidAnalysisAvailability) === null || _e === void 0 ? void 0 : _e.reason) !== null && _f !== void 0 ? _f : "Set REA_JADX_MCP_JAR to a caller-supplied jadx-headless-mcp 0.7.1 JAR and provide a full JDK on Linux, macOS, or Windows x64 with its matching bundled native controls.",
            };
    if (kind === "adb-provider")
        return ownerProbeAvailability(policy.adbAnalysisAvailability, "Set REA_ADB_PATH to a caller-supplied adb executable or make adb available on PATH. This checks the client version only; device and serial availability depend on the request.");
    if (kind === "apktool-provider")
        return ownerProbeAvailability(policy.apktoolAnalysisAvailability, "Set REA_APKTOOL_COMMAND to a caller-supplied Apktool executable or make Apktool 2.7.0 or newer available on PATH.");
    if (kind === "jeb-provider") {
        var availability = policy.jebAnalysisAvailability;
        if ((availability === null || availability === void 0 ? void 0 : availability.status) === "available")
            return availability.supportedOperations.some(function (operation) { return operation === name; })
                ? { reason: "available", remediation: null }
                : {
                    reason: "provider_unavailable",
                    remediation: "The running JEB endpoint does not advertise support for ".concat(name, ". Use a JEB client build that provides this operation."),
                };
        return ownerProbeAvailability(availability, "Start a JEB client serving MCP (GUI client, or headless via its programmatic launcher) and point REA_JEB_MCP_URL at it (default http://127.0.0.1:8425/mcp). REA does not install or launch JEB.");
    }
    var browser = browserProviderAvailability(name, kind, policy);
    if (browser !== null)
        return browser;
    if (name === "capture_process_scenario" && !policy.processCaptureEnabled)
        return {
            reason: "unsupported_host",
            remediation: "Run process capture on a supported Linux or macOS host.",
        };
    if (kind === "application")
        return { reason: "available", remediation: null };
    if (kind === "pcap-provider" || kind === "flutter-provider")
        return { reason: "available", remediation: null };
    var electron = electronProviderAvailability(name, kind, policy);
    if (electron !== null)
        return electron;
    if (kind === "runtime-provider")
        return policy.v8InspectorObservationEnabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "Start REA with its JavaScript runtime provider available.",
            };
    if (kind === "session")
        return { reason: "available", remediation: null };
    return null;
};
var ownerProbeAvailability = function (observation, missingRemediation) {
    if (observation === undefined)
        return { reason: "provider_missing", remediation: missingRemediation };
    if (observation.status === "available")
        return { reason: "available", remediation: null };
    return {
        reason: observation.code === "unsupported_host"
            ? "unsupported_host"
            : observation.code === "not_configured"
                ? "provider_missing"
                : "provider_unavailable",
        remediation: observation.reason,
    };
};
var electronProviderAvailability = function (name, kind, policy) {
    if (kind !== "electron-provider")
        return null;
    if (name === "capture_electron_scenario")
        return policy.electronAutomationEnabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "Start REA with the Electron scenario provider available.",
            };
    return policy.electronObservationEnabled === true
        ? { reason: "available", remediation: null }
        : {
            reason: "provider_missing",
            remediation: "Start REA with its Electron observation provider available.",
        };
};
var browserProviderAvailability = function (name, kind, policy) {
    if (name === "capture_browser_scenario")
        return policy.browserScenarioEnabled === true
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_missing",
                remediation: "Start REA with its browser scenario provider available.",
            };
    if (kind !== "browser-provider")
        return null;
    return policy.browserObservationEnabled === true
        ? { reason: "available", remediation: null }
        : {
            reason: "provider_missing",
            remediation: "Start REA with its browser observation provider available.",
        };
};
/**
 * Opening another target cannot make an operation run on an unsupported host.
 * Composed operations are decided by their requirements, which another
 * provider may satisfy.
 */
var hostAvailability = function (_a) {
    var descriptors = _a.descriptors, kind = _a.kind, name = _a.name;
    if (kind === "enhanced")
        return null;
    var descriptor = descriptors.get(name);
    return (descriptor === null || descriptor === void 0 ? void 0 : descriptor.available) === false &&
        descriptor.availability_code === "unsupported_host"
        ? { reason: "unsupported_host", remediation: descriptor.reason }
        : null;
};
var targetAvailability = function (_a) {
    var name = _a.name, kind = _a.kind, targetKind = _a.targetKind, targetFormat = _a.targetFormat, targetOpen = _a.targetOpen;
    if (FRIDA_OPERATION_NAMES.has(name))
        return null;
    if (!targetOpen && ACTIVE_TARGET_KINDS.has(kind))
        return {
            reason: "target_required",
            remediation: "Call open_binary with a supported local target.",
        };
    if (targetKind !== undefined &&
        targetKind !== "executable" &&
        targetKind !== "database" &&
        (kind === "official-proxy" || kind === "enhanced"))
        return {
            reason: "target_unsupported",
            remediation: "Inventory or extract a native executable, then call open_binary on that executable.",
        };
    if (targetOpen &&
        MACHO_TARGET_OPERATIONS.has(name) &&
        (targetKind !== "executable" || !(0, binaryTargetTypes_js_1.isMachOFormat)(targetFormat)))
        return {
            reason: "target_unsupported",
            remediation: "Call open_binary with a Mach-O executable or an app bundle whose main executable is Mach-O.",
        };
    return null;
};
var providerAvailability = function (_a) {
    var _b;
    var descriptors = _a.descriptors, kind = _a.kind, name = _a.name;
    if (kind === "enhanced")
        return composedAvailability(name, descriptors);
    var descriptor = descriptors.get(name);
    if (descriptor === undefined &&
        (kind === "artifact-provider" ||
            kind === "managed-provider" ||
            kind === "native-provider"))
        return { reason: "available", remediation: null };
    if (descriptor === undefined)
        return {
            reason: "provider_missing",
            remediation: "Install or configure a provider that declares this operation.",
        };
    return descriptor.available
        ? { reason: "available", remediation: null }
        : {
            reason: "provider_unavailable",
            remediation: (_b = descriptor.reason) !== null && _b !== void 0 ? _b : "Choose another target or configured provider.",
        };
};
var composedAvailability = function (name, descriptors) {
    var requirements = ENHANCED_REQUIREMENTS[name];
    if (requirements === undefined)
        return {
            reason: "provider_missing",
            remediation: "No provider composition is declared for this operation.",
        };
    return composedAvailabilityFor(requirements, descriptors);
};
var composedAvailabilityFor = function (requirements, descriptors) {
    var _a, _b;
    for (var _i = 0, requirements_1 = requirements; _i < requirements_1.length; _i++) {
        var requirement = requirements_1[_i];
        if (typeof requirement === "string") {
            if (!descriptors.has(requirement))
                return {
                    reason: "provider_missing",
                    remediation: "Configure a provider for required operation ".concat(requirement, "."),
                };
        }
        else {
            var declared = requirement.some(function (operation) {
                return descriptors.has(operation);
            });
            if (!declared)
                return {
                    reason: "provider_missing",
                    remediation: "Configure a provider for one of: ".concat(requirement.join(", "), "."),
                };
        }
    }
    for (var _c = 0, requirements_2 = requirements; _c < requirements_2.length; _c++) {
        var requirement = requirements_2[_c];
        if (typeof requirement === "string") {
            var descriptor = descriptors.get(requirement);
            if ((descriptor === null || descriptor === void 0 ? void 0 : descriptor.available) === false)
                return {
                    reason: descriptor.availability_code === "unsupported_host"
                        ? "unsupported_host"
                        : "provider_unavailable",
                    remediation: (_a = descriptor.reason) !== null && _a !== void 0 ? _a : "Choose another target or configured provider.",
                };
        }
        else {
            var anyAvailable = requirement.some(function (operation) { var _a; return ((_a = descriptors.get(operation)) === null || _a === void 0 ? void 0 : _a.available) === true; });
            if (!anyAvailable) {
                var unavailable = requirement
                    .map(function (operation) { return descriptors.get(operation); })
                    .find(function (descriptor) { return (descriptor === null || descriptor === void 0 ? void 0 : descriptor.available) === false; });
                if (unavailable !== undefined)
                    return {
                        reason: unavailable.availability_code === "unsupported_host"
                            ? "unsupported_host"
                            : "provider_unavailable",
                        remediation: (_b = unavailable.reason) !== null && _b !== void 0 ? _b : "Choose another target or configured provider.",
                    };
            }
        }
    }
    return { reason: "available", remediation: null };
};
var navigationContextAvailability = function (descriptors) {
    var _a, _b, _c;
    var modeResults = NAVIGATION_CONTEXT_MODES.map(function (mode) {
        var availability = composedAvailabilityFor(mode.requirements, descriptors);
        if (availability.reason === "available")
            return {
                name: mode.name,
                available: true,
                reason: availability.reason,
                missing_operations: [],
                remediation: null,
            };
        return {
            name: mode.name,
            available: false,
            reason: availability.reason,
            missing_operations: mode.requirements.filter(function (operation) {
                var descriptor = descriptors.get(operation);
                return descriptor === undefined || descriptor.available === false;
            }),
            remediation: availability.remediation,
        };
    });
    var modes = modeResults.map(function (mode) {
        return mode.available
            ? {
                name: mode.name,
                available: true,
                missing_operations: [],
                remediation: null,
            }
            : {
                name: mode.name,
                available: false,
                missing_operations: __spreadArray([], mode.missing_operations, true),
                remediation: mode.remediation,
            };
    });
    var availableMode = modeResults.find(function (mode) { return mode.available; });
    var failures = modeResults.flatMap(function (mode) {
        return mode.available ? [] : [mode];
    });
    var failure = failures.sort(function (left, right) {
        return navigationFailurePriority(left.reason) -
            navigationFailurePriority(right.reason);
    })[0];
    var specificFailureRemediation = (failure === null || failure === void 0 ? void 0 : failure.reason) === "provider_missing" ? undefined : failure === null || failure === void 0 ? void 0 : failure.remediation;
    var facts = {
        defaultModeAvailable: (_b = (_a = modes[0]) === null || _a === void 0 ? void 0 : _a.available) !== null && _b !== void 0 ? _b : false,
        modes: modes,
    };
    if (availableMode !== undefined)
        return __assign(__assign({}, facts), { reason: "available", remediation: null });
    var missingOperations = __spreadArray([], new Set(modes.flatMap(function (mode) { return mode.missing_operations; })), true);
    return __assign(__assign({}, facts), { reason: (_c = failure === null || failure === void 0 ? void 0 : failure.reason) !== null && _c !== void 0 ? _c : "provider_missing", remediation: specificFailureRemediation !== null && specificFailureRemediation !== void 0 ? specificFailureRemediation : "Configure a provider for one of: ".concat(missingOperations.join(", "), ".") });
};
var navigationFailurePriority = function (reason) {
    switch (reason) {
        case "unsupported_host":
            return 0;
        case "provider_unavailable":
            return 1;
        case "provider_missing":
            return 2;
        default:
            return 3;
    }
};
