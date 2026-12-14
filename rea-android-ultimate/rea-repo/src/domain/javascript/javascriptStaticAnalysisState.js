"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJavaScriptAnalysisAccumulator = void 0;
var javascriptStaticAnalysisFindings_js_1 = require("./javascriptStaticAnalysisFindings.js");
/** Create isolated mutable state for one source analysis. */
var createJavaScriptAnalysisAccumulator = function (sourceLength) { return ({
    references: [],
    endpoints: [],
    pendingNetworkCalls: [],
    storage: [],
    roles: [],
    sourceMaps: [],
    registrations: [],
    browserWindows: [],
    pendingBrowserWindows: [],
    contextBridgeApis: [],
    ipc: [],
    senderValidations: [],
    utilityProcesses: [],
    nativeAddonBindings: [],
    moduleRangeIndex: new javascriptStaticAnalysisFindings_js_1.JavaScriptModuleRangeIndex(sourceLength),
    factoryRequireBindingIds: new Set(),
    mediaElementPreloads: new WeakSet(),
    seen: new Set(),
    visitedNodes: 0,
    unknownFindings: 0,
}); };
exports.createJavaScriptAnalysisAccumulator = createJavaScriptAnalysisAccumulator;
