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
exports.WEB_RUNTIME_TOOL_CONTRACTS = void 0;
var toolEffects_js_1 = require("./toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var webExecution_js_1 = require("../domain/webExecution.js");
var webEventListeners_js_1 = require("../domain/webEventListeners.js");
/** Native website runtime primitives distinguish instrumentation from listener inspection. */
exports.WEB_RUNTIME_TOOL_CONTRACTS = [
    __assign(__assign({ name: "observe_web_execution" }, (0, toolEffects_js_1.toolContractMetadata)("observe_web_execution")), { description: "Instrument one selected CDP page for a finite, externally driven precise coverage window. Resets execution counters and prevents optimized execution until stopped. Returns complete nested UTF-16 ranges/counts, independently hashed script text and request initiator associations by session script ID. Does not navigate, click, evaluate selected code or close the externally owned page. Navigation ends document-scoped collection; workers and UI causality remain outside this claim. Emits an actual armed progress notification before external actions.", kind: "browser-provider", inputSchema: webExecution_js_1.observeWebExecutionInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(webExecution_js_1.webExecutionSchema), examples: [
            {
                title: "Attribute externally triggered page execution",
                input: {
                    cdp_endpoint: "http://127.0.0.1:9222",
                    target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS",
                    observation_ms: 10000,
                },
            },
        ] }),
    __assign(__assign({ name: "inspect_web_event_listeners" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_web_event_listeners")), { description: "Inspect listeners registered directly on the first main-document CSS match in one selected CDP page. Returns event flags, native callback locations, source ownership and exact script text/digests inline. Does not dispatch events, evaluate JavaScript or invoke handlers. Delegated ancestor/framework listeners and execution history remain unknown. Releases REA's object group and transport, preserving the external page.", kind: "browser-provider", inputSchema: webEventListeners_js_1.inspectWebEventListenersInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(webEventListeners_js_1.webEventListenersSchema), examples: [
            {
                title: "Find a selected button's callback source",
                input: {
                    cdp_endpoint: "http://127.0.0.1:9222",
                    target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS",
                    selector: "#submit",
                },
            },
        ] }),
];
