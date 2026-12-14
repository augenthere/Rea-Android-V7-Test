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
exports.JAVASCRIPT_RUNTIME_OBSERVATION_TOOL_CONTRACTS = void 0;
var toolEffects_js_1 = require("../toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var javascriptRuntimeObservation_js_1 = require("../../domain/javascript/javascriptRuntimeObservation.js");
var endpoint = "http://127.0.0.1:9229";
/** Passive Node/Electron V8 Inspector discovery and observation contracts. */
exports.JAVASCRIPT_RUNTIME_OBSERVATION_TOOL_CONTRACTS = [
    __assign(__assign({ name: "list_javascript_runtime_targets" }, (0, toolEffects_js_1.toolContractMetadata)("list_javascript_runtime_targets")), { description: "List every eligible Node/Electron V8 Inspector target from an explicit literal-loopback endpoint. Node discovery file locations that cannot be verified are preserved as unresolved reported URLs; they do not prove filesystem identity. Listing does not attach to targets.", kind: "runtime-provider", inputSchema: javascriptRuntimeObservation_js_1.listJavaScriptRuntimeTargetsInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(javascriptRuntimeObservation_js_1.javascriptRuntimeTargetListSchema), examples: [
            {
                title: "List Node Inspector targets",
                input: {
                    inspector_endpoint: endpoint,
                },
            },
        ] }),
    __assign(__assign({ name: "observe_javascript_runtime" }, (0, toolEffects_js_1.toolContractMetadata)("observe_javascript_runtime")), { description: "Attach passively to one Node/Electron V8 Inspector target by supplying its loopback Inspector endpoint and target ID. The provider rechecks target presence and attachability; a Node discovery file location may remain unresolved. Loaded script locations are validated independently from Debugger.scriptParsed. Captures script and Runtime execution-context metadata. REA never evaluates, pauses, resumes, reads source, or instruments the target; require/import edges, EventEmitter activity, and Electron IPC remain explicit unknowns. Reconcile the result with static Application Graph Evidence using reconcile_javascript_runtime. The selected endpoint exposes every target it serves to this tool.", kind: "runtime-provider", inputSchema: javascriptRuntimeObservation_js_1.observeJavaScriptRuntimeInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(javascriptRuntimeObservation_js_1.javascriptRuntimeObservationSchema), examples: [
            {
                title: "Observe one Node runtime",
                input: {
                    inspector_endpoint: endpoint,
                    target_id: "TARGET_ID_FROM_LIST_JAVASCRIPT_RUNTIME_TARGETS",
                },
            },
        ] }),
];
