"use strict";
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
exports.projectElectronActiveCapture = void 0;
var electronActiveObservation_js_1 = require("../domain/javascript/electronActiveObservation.js");
var observableEventFamilies = [
    "app-lifecycle",
    "window-lifecycle",
    "web-contents-lifecycle",
    "navigation",
    "shell-attempt",
    "process-lifecycle",
    "permission",
    "popup-attempt",
    "download",
    "protocol",
    "preload",
    "preload-configuration",
    "renderer-ipc",
    "native-addon",
    "updater",
    "error",
    "ipc",
];
var ipcEventKinds = new Set([
    "main-handler-invocation",
    "main-event-invocation",
    "utility-process-fork",
    "utility-process-message",
    "ipc-main-to-renderer",
    "ipc-utility-to-main",
    "ipc-renderer-send",
    "ipc-renderer-invoke",
    "ipc-renderer-post-message",
]);
var eventFamily = function (kind, processType) {
    if (kind === "preload" &&
        (processType === "main" || processType === "browser"))
        return "preload-configuration";
    if (kind.startsWith("ipc-renderer"))
        return processType === "renderer" ? "renderer-ipc" : "ipc";
    return ipcEventKinds.has(kind) ? "ipc" : kind;
};
var normalizeObservations = function (hookSnapshot) {
    var observedEventFamilies = __spreadArray([], new Set(__spreadArray(__spreadArray([], hookSnapshot.events.map(function (_a) {
        var kind = _a.kind, process_type = _a.process_type;
        return eventFamily(kind, process_type);
    }), true), hookSnapshot.dropped_event_families.map(function (_a) {
        var family = _a.family;
        return family;
    }), true)), true).sort();
    var observedRoles = __spreadArray([], new Set(__spreadArray(__spreadArray([], hookSnapshot.events.flatMap(function (_a) {
        var process_type = _a.process_type, kind = _a.kind;
        return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], (process_type === null ? [] : [process_type]), true), (kind === "window-lifecycle" ? ["window"] : []), true), (kind === "web-contents-lifecycle" || kind === "navigation"
            ? ["web_contents"]
            : []), true), (kind === "preload" && process_type === "preload"
            ? ["preload"]
            : []), true), (kind.startsWith("ipc-renderer") && process_type === "renderer"
            ? ["renderer"]
            : []), true);
    }), true), hookSnapshot.dropped_event_roles.map(function (_a) {
        var role = _a.role;
        return role;
    }), true)), true).sort();
    return { observedEventFamilies: observedEventFamilies, observedRoles: observedRoles };
};
var createCoverage = function (hookSnapshot, observations) {
    var observedEventFamilies = observations.observedEventFamilies, observedRoles = observations.observedRoles;
    var unavailableEventFamilies = new Set(observableEventFamilies.filter(function (family) { return !observedEventFamilies.includes(family); }));
    if (!observedRoles.includes("preload"))
        unavailableEventFamilies.add("preload");
    if (!observedRoles.includes("renderer"))
        unavailableEventFamilies.add("renderer-ipc");
    return {
        status: hookSnapshot.hook_error ? "hook_conflict" : "partial_attach",
        observed_event_families: observedEventFamilies,
        unavailable_event_families: __spreadArray([], unavailableEventFamilies, true).sort(),
        observed_roles: observedRoles,
        pre_capture_activity: "unavailable",
    };
};
var hasUnattributedDroppedPreloadFamily = function (hookSnapshot) {
    return hookSnapshot.dropped_event_families.some(function (_a) {
        var family = _a.family, count = _a.count;
        return family === "preload" && count > 0;
    });
};
var hasObservedPreloadConfiguration = function (observations) {
    return observations.observedEventFamilies.includes("preload-configuration");
};
/** Project one provider hook snapshot into the canonical public result. */
var projectElectronActiveCapture = function (paths, actions, state) {
    var hookSnapshot = state.hookSnapshot;
    var observations = normalizeObservations(hookSnapshot);
    var ipcEvents = hookSnapshot.events.filter(function (_a) {
        var kind = _a.kind;
        return ipcEventKinds.has(kind);
    });
    return electronActiveObservation_js_1.electronActiveObservationResultSchema.parse({
        application: {
            executable_path: paths.executable,
            application_path: paths.application,
            electron_version: state.electronVersion,
            process_ownership: "provider-owned",
            cleanup: "terminated-owned-process",
        },
        actions: actions,
        windows: state.windows,
        processes: {
            items: state.metrics,
        },
        ipc: {
            events: ipcEvents,
            observed: hookSnapshot.observed_ipc,
            dropped: hookSnapshot.dropped_ipc,
        },
        timeline: {
            events: hookSnapshot.events,
            observed: hookSnapshot.observed,
            dropped: hookSnapshot.dropped,
        },
        retention: {
            budget_bytes: hookSnapshot.retention_budget_bytes,
            estimated_retained_bytes: hookSnapshot.estimated_retained_bytes,
            event_serialized_byte_upper_bound: hookSnapshot.event_serialized_byte_upper_bound,
            retained: hookSnapshot.retained,
            dropped: hookSnapshot.dropped,
            dropped_event_families: hookSnapshot.dropped_event_families,
            dropped_event_roles: hookSnapshot.dropped_event_roles,
            observed_ipc: hookSnapshot.observed_ipc,
            dropped_ipc: hookSnapshot.dropped_ipc,
            observed_runtime: hookSnapshot.observed_runtime,
            dropped_runtime: hookSnapshot.dropped_runtime,
        },
        coverage: createCoverage(hookSnapshot, observations),
        limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
            "IPC payloads are represented by value shapes; payload values are never retained."
        ], (observations.observedEventFamilies.includes("ipc-observation-gap")
            ? [
                "IPC observation gaps have unobserved callback arguments and execution. Available ipc-observation-gap timeline records identify the custom-apply or listener-chain boundary and registered channel; dropped gap records are counted by retention. Listener-chain gaps describe registration uncertainty, not proof of IPC delivery.",
            ]
            : []), true), [
            "IPC direction and sender/receiver identifiers are observed only where Electron exposes them at the hooked boundary.",
            "The runtime timeline records lifecycle, navigation, shell, permission, popup, download, protocol, preload, native-addon, process, and IPC events; activity before hook installation is unavailable.",
            "The preload and renderer process contexts are not instrumented by the main-process -r hook; preload configuration and contextBridge API-shape events are main-boundary observations, not proof of renderer-side execution."
        ], false), (!hasObservedPreloadConfiguration(observations)
            ? [
                "Preload configuration was not exposed by the observed Electron window metadata. Preload paths and execution remain unavailable.",
            ]
            : []), true), (hasUnattributedDroppedPreloadFamily(hookSnapshot)
            ? [
                "Dropped preload-family events were not attributed to preload configuration; independently aggregated event families and roles cannot establish that relationship.",
            ]
            : []), true), [
            "Process metrics are an Electron API snapshot and do not prove hostile-local-user isolation."
        ], false), (hookSnapshot.dropped > 0
            ? [
                "The active hook retained ".concat(hookSnapshot.retained, " of ").concat(hookSnapshot.observed, " observed events within a ").concat(hookSnapshot.retention_budget_bytes, "-byte retained-data budget; ").concat(hookSnapshot.dropped, " events were dropped (").concat(hookSnapshot.dropped_ipc, " IPC, ").concat(hookSnapshot.dropped_runtime, " runtime)."),
            ]
            : []), true), [
            "External shell opens, external navigation, permission grants, downloads, popup windows, updater relaunches, and OS integration are blocked and recorded by the active hook; other application filesystem and network behavior is not sandboxed by this provider."
        ], false), (hookSnapshot.hook_error
            ? ["The active IPC hook could not be installed."]
            : []), true),
    });
};
exports.projectElectronActiveCapture = projectElectronActiveCapture;
