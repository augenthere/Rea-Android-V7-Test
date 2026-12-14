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
exports.summarizeElectronBoundaries = exports.unambiguousElectronIpcPairings = exports.classifyElectronIpcPairings = exports.collectElectronIpcRecords = void 0;
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var JavaScriptArtifactPathResolution_js_1 = require("./JavaScriptArtifactPathResolution.js");
/** Flatten all per-file IPC facts into deterministic application records. */
var collectElectronIpcRecords = function (analysis) {
    return analysis.files
        .flatMap(function (_a) {
        var _b;
        var file = _a.file, javascript = _a.javascript;
        return ((_b = javascript === null || javascript === void 0 ? void 0 : javascript.electron.ipc) !== null && _b !== void 0 ? _b : []).map(function (finding) { return ({
            key: ipcRecordKey(file.path, finding),
            file: file,
            finding: finding,
        }); });
    })
        .sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.key, right.key); });
};
exports.collectElectronIpcRecords = collectElectronIpcRecords;
/** Match only exact literal channels and retain ambiguous matches separately. */
var classifyElectronIpcPairings = function (records) {
    var handlers = records.filter(isMainHandler);
    return records.filter(isPairableRendererTransmission).map(function (transmission) {
        var candidates = transmission.finding.channel === null
            ? []
            : handlers.filter(function (handler) {
                return handler.finding.channel === transmission.finding.channel &&
                    compatibleIpcModes(transmission.finding, handler.finding);
            });
        return {
            transmission: transmission,
            candidates: candidates,
            status: candidates.length === 1
                ? "paired"
                : candidates.length > 1
                    ? "ambiguous"
                    : "unpaired",
        };
    });
};
exports.classifyElectronIpcPairings = classifyElectronIpcPairings;
/** Return only pairings supported by one unique literal main handler. */
var unambiguousElectronIpcPairings = function (records) {
    return (0, exports.classifyElectronIpcPairings)(records).flatMap(function (state) {
        var handler = state.candidates[0];
        return state.status === "paired" && handler !== undefined
            ? [{ transmission: state.transmission, handler: handler }]
            : [];
    });
};
exports.unambiguousElectronIpcPairings = unambiguousElectronIpcPairings;
/** Summarize static Electron findings without treating gaps as absence. */
var summarizeElectronBoundaries = function (analysis, directoryPaths) {
    var files = new Map(analysis.files.map(function (_a) {
        var file = _a.file;
        return [file.path, file];
    }));
    var javascript = analysis.files.flatMap(function (_a) {
        var value = _a.javascript;
        return value === null ? [] : [value];
    });
    var windows = javascript.flatMap(function (_a) {
        var electron = _a.electron;
        return electron.browser_windows;
    });
    var bridges = javascript.flatMap(function (_a) {
        var electron = _a.electron;
        return electron.context_bridge_apis;
    });
    var validations = javascript.flatMap(function (_a) {
        var electron = _a.electron;
        return electron.sender_validations;
    });
    var utilities = analysis.files.flatMap(function (_a) {
        var _b;
        var file = _a.file, value = _a.javascript;
        return ((_b = value === null || value === void 0 ? void 0 : value.electron.utility_processes) !== null && _b !== void 0 ? _b : []).map(function (finding) { return ({
            file: file,
            finding: finding,
        }); });
    });
    var nativeBindings = analysis.files.flatMap(function (_a) {
        var _b;
        var file = _a.file, value = _a.javascript;
        return ((_b = value === null || value === void 0 ? void 0 : value.electron.native_addon_bindings) !== null && _b !== void 0 ? _b : []).map(function (finding) { return ({
            file: file,
            finding: finding,
        }); });
    });
    var ipc = (0, exports.collectElectronIpcRecords)(analysis);
    var pairing = (0, exports.classifyElectronIpcPairings)(ipc);
    var literalChannels = new Set(ipc.flatMap(function (_a) {
        var finding = _a.finding;
        return finding.channel === null ? [] : [finding.channel];
    }));
    return {
        browser_windows: windows.length,
        explicit_web_preferences: windows.reduce(function (count, window) { return count + window.web_preferences.length; }, 0),
        preload_entrypoints: windows.filter(function (_a) {
            var path = _a.preload_path;
            return path !== null;
        }).length,
        context_bridge_apis: bridges.length,
        exposed_api_members: bridges.reduce(function (count, bridge) { return count + bridge.members.length; }, 0),
        ipc: {
            operations: ipc.length,
            literal_channels: literalChannels.size,
            dynamic_channel_operations: ipc.filter(function (_a) {
                var finding = _a.finding;
                return finding.channel === null;
            }).length,
            renderer_transmissions: ipc.filter(isRendererTransmission).length,
            renderer_listeners: ipc.filter(function (_a) {
                var finding = _a.finding;
                return finding.side === "renderer" && finding.mode === "listen";
            }).length,
            main_handlers: ipc.filter(isMainHandler).length,
            paired_renderer_transmissions: pairing.filter(function (_a) {
                var status = _a.status;
                return status === "paired";
            }).length,
            ambiguous_renderer_transmissions: pairing.filter(function (_a) {
                var status = _a.status;
                return status === "ambiguous";
            }).length,
            unpaired_literal_renderer_transmissions: pairing.filter(function (_a) {
                var status = _a.status, transmission = _a.transmission;
                return status === "unpaired" && transmission.finding.channel !== null;
            }).length,
        },
        sender_validation_observations: validations.length,
        utility_processes: utilities.length,
        resolved_utility_entrypoints: utilities.filter(function (_a) {
            var file = _a.file, finding = _a.finding;
            return finding.module_path !== null &&
                resolvesToFile({
                    file: file,
                    specifier: finding.module_path,
                    context: finding.module_resolution_context,
                    files: files,
                    directoryPaths: directoryPaths,
                    runtimePathKind: "node-entrypoint",
                });
        }).length,
        native_addon_bindings: nativeBindings.length,
        resolved_native_addon_bindings: nativeBindings.filter(function (_a) {
            var file = _a.file, finding = _a.finding;
            return resolvesToFile({
                file: file,
                specifier: finding.specifier,
                context: "module-specifier",
                files: files,
                directoryPaths: directoryPaths,
                kind: "native-addon",
                moduleKind: finding.module_kind,
            });
        }).length,
    };
};
exports.summarizeElectronBoundaries = summarizeElectronBoundaries;
var compatibleIpcModes = function (transmission, handler) {
    return transmission.mode === "invoke"
        ? handler.mode === "handle"
        : transmission.operation === "send-to-host"
            ? false
            : transmission.mode === "send" && handler.mode === "listen";
};
var isRendererTransmission = function (_a) {
    var finding = _a.finding;
    return finding.side === "renderer" &&
        (finding.mode === "send" || finding.mode === "invoke");
};
var isPairableRendererTransmission = function (record) {
    return isRendererTransmission(record) && record.finding.operation !== "send-to-host";
};
var isMainHandler = function (_a) {
    var finding = _a.finding;
    return finding.side === "main" &&
        (finding.mode === "listen" || finding.mode === "handle");
};
var resolvesToFile = function (input) {
    var _a;
    var resolved = (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)(__assign(__assign(__assign({ declaredPath: input.specifier, sourcePath: input.file.path, context: input.context, files: input.files }, (input.directoryPaths === undefined
        ? {}
        : { directoryPaths: input.directoryPaths })), (input.runtimePathKind === undefined
        ? {}
        : { runtimePathKind: input.runtimePathKind })), (input.moduleKind === undefined ? {} : { moduleKind: input.moduleKind }))).resolved_path;
    return (resolved !== null &&
        (input.kind === undefined || ((_a = input.files.get(resolved)) === null || _a === void 0 ? void 0 : _a.kind) === input.kind));
};
var ipcRecordKey = function (path, finding) {
    var _a;
    var identity = "".concat(path, "\0").concat(String(finding.location.start.line), ":").concat(String(finding.location.start.column), "\0").concat(finding.side, "\0").concat(finding.operation, "\0").concat((_a = finding.channel) !== null && _a !== void 0 ? _a : finding.channel_expression, "\0").concat(JSON.stringify(finding.handler_location));
    return finding.invocation_location === undefined
        ? identity
        : "".concat(identity, "\0").concat(String(finding.invocation_location.start.line), ":").concat(String(finding.invocation_location.start.column));
};
