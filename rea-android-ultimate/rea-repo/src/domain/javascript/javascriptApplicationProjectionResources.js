"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.estimateJavaScriptStaticApplicationProjection = void 0;
/** Forecast static-fact expansion into observations, nodes and relationships. */
var estimateJavaScriptStaticApplicationProjection = function (facts, checkpointBytes, sourcePath) {
    var _a;
    // A finding can produce a node, a separate observation and several edges.
    // Allow for identifiers, locations, authority, coverage and schema copies,
    // independently of the producer's compact checkpoint representation.
    var findings = facts.references.length +
        facts.endpoints.length +
        facts.storage.length +
        facts.role_paths.length +
        facts.source_map_urls.length +
        facts.electron.browser_windows.length +
        facts.electron.context_bridge_apis.length +
        facts.electron.ipc.length +
        facts.electron.sender_validations.length +
        facts.electron.utility_processes.length +
        facts.electron.native_addon_bindings.length;
    var records = findings * 8;
    var repeatedBytes = 0;
    for (var _i = 0, _b = facts.bundler_registrations; _i < _b.length; _i++) {
        var registration = _b[_i];
        records +=
            3 +
                registration.modules.length * 3 +
                registration.entry_module_keys.length * 3 +
                registration.async_chunk_keys.length * 3;
        // Every module observation and containment edge repeats its chunk keys.
        repeatedBytes +=
            Buffer.byteLength(JSON.stringify(registration.chunk_keys)) *
                registration.modules.length *
                2;
    }
    for (var _c = 0, _d = facts.electron.native_addon_bindings; _c < _d.length; _c++) {
        var binding = _d[_c];
        records += binding.members.length * 3;
    }
    for (var _e = 0, _f = (_a = facts.electron.call_paths) !== null && _a !== void 0 ? _a : []; _e < _f.length; _e++) {
        var path = _f[_e];
        // One contextual node and edge per step, with repeated guards and identity.
        records += path.steps.length * 4 + 8;
        repeatedBytes +=
            Buffer.byteLength(JSON.stringify(path.conditions)) *
                path.steps.length *
                2;
    }
    var metadataBytes = 2048 + Buffer.byteLength(sourcePath) * 4;
    return (checkpointBytes * 4 + repeatedBytes + records * metadataBytes) * 8;
};
exports.estimateJavaScriptStaticApplicationProjection = estimateJavaScriptStaticApplicationProjection;
