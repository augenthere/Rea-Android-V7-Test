"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addElectronNativeBoundaries = void 0;
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var javascriptAstValues_js_1 = require("../../domain/javascript/javascriptAstValues.js");
var ElectronBoundaryGraphContext_js_1 = require("./ElectronBoundaryGraphContext.js");
/** Project JavaScript-requested native addon binding and re-export surfaces. */
var addElectronNativeBoundaries = function (context) {
    for (var _i = 0, _a = context.analysis.files; _i < _a.length; _i++) {
        var analyzed = _a[_i];
        var file = analyzed.file, javascript = analyzed.javascript;
        if (javascript === null)
            continue;
        var coverage = (0, JavaScriptArtifactGraphContext_js_1.javascriptAnalysisCoverage)(javascript);
        for (var _b = 0, _c = javascript.electron.native_addon_bindings; _b < _c.length; _b++) {
            var value = _c[_b];
            addNativeBinding({ context: context, file: file, value: value, coverage: coverage });
        }
    }
};
exports.addElectronNativeBoundaries = addElectronNativeBoundaries;
var addNativeBinding = function (input) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    var context = input.context, file = input.file, value = input.value, coverage = input.coverage;
    var source = (0, ElectronBoundaryGraphContext_js_1.electronFindingSourceNode)(context, file, value.module_key, value.module_runtime);
    if (source === undefined)
        return;
    var resolved = (0, JavaScriptArtifactGraphContext_js_1.resolveArtifactPath)(value.specifier, file.path, context.filesByPath, value.module_kind, context.directoryPaths);
    var addon = resolved === null ? undefined : context.fileNodes.get(resolved);
    var binding = context.accumulator.addNode({
        kind: "native-export",
        identity: (0, ElectronBoundaryGraphContext_js_1.electronObservationIdentity)(context, "javascript-requested-native-export", (0, unicodeCodePointOrder_js_1.compositeKey)([
            file.path,
            value.specifier,
            value.binding_kind,
            value.members,
            (_a = value.namespace_access) !== null && _a !== void 0 ? _a : null,
            (_b = value.dynamic_member_access) !== null && _b !== void 0 ? _b : null,
            (0, ElectronBoundaryGraphContext_js_1.electronRangeKey)(value.location),
        ])),
        observations: [
            {
                label: value.members.map(javascriptAstValues_js_1.javascriptDisplayText).join(", ") ||
                    value.specifier,
                properties: {
                    specifier: value.specifier,
                    binding_kind: value.binding_kind,
                    requested_members: value.members,
                    namespace_access: (_c = value.namespace_access) !== null && _c !== void 0 ? _c : null,
                    dynamic_member_access: (_d = value.dynamic_member_access) !== null && _d !== void 0 ? _d : null,
                    resolved_path: resolved,
                    native_export_verification: "not-performed",
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    range: value.location,
                    operation: "observe-native-addon-binding",
                    coverage: coverage,
                    limitations: [
                        "JavaScript syntax identifies requested member names; it does not prove that the native binary exports or implements them.",
                    ],
                }),
            },
        ],
    });
    (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(context, {
        source: source,
        target: binding,
        file: file,
        range: value.location,
        coverage: coverage,
        relation: value.binding_kind === "re-export" ? "exposes" : "imports",
        operation: "map-native-addon-binding",
        properties: {
            specifier: value.specifier,
            binding_kind: value.binding_kind,
            requested_members: value.members,
            namespace_access: (_e = value.namespace_access) !== null && _e !== void 0 ? _e : null,
            dynamic_member_access: (_f = value.dynamic_member_access) !== null && _f !== void 0 ? _f : null,
        },
        limitations: [
            "Requested JavaScript members are not verified native exports.",
        ],
    });
    if (addon === undefined || resolved === null)
        return;
    (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(context, {
        source: addon,
        target: binding,
        file: file,
        range: value.location,
        coverage: coverage,
        relation: "exposes",
        operation: "associate-native-addon-requested-exports",
        properties: {
            resolved_path: resolved,
            requested_members: value.members,
            namespace_access: (_g = value.namespace_access) !== null && _g !== void 0 ? _g : null,
            dynamic_member_access: (_h = value.dynamic_member_access) !== null && _h !== void 0 ? _h : null,
            verified: false,
        },
        confidence: "medium",
        limitations: [
            "The .node artifact path is resolved, but requested JavaScript members have not been verified against native symbols.",
        ],
    });
};
