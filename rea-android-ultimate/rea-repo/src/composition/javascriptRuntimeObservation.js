"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJavaScriptRuntimeObservationProvider = void 0;
var V8InspectorProvider_js_1 = require("../inspector/V8InspectorProvider.js");
/** Construct a fresh provider without opening a target or acquiring an engine. */
var createJavaScriptRuntimeObservationProvider = function () { return new V8InspectorProvider_js_1.V8InspectorProvider(); };
exports.createJavaScriptRuntimeObservationProvider = createJavaScriptRuntimeObservationProvider;
