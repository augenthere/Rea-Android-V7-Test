"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inspectElectronStaticNode = void 0;
var electronStaticAnalysisBrowser_js_1 = require("./electronStaticAnalysisBrowser.js");
var electronStaticAnalysisIpc_js_1 = require("./electronStaticAnalysisIpc.js");
var electronStaticAnalysisNative_js_1 = require("./electronStaticAnalysisNative.js");
/** Collect Electron-specific syntax during the shared inert AST traversal. */
var inspectElectronStaticNode = function (node, context) {
    (0, electronStaticAnalysisBrowser_js_1.inspectElectronBrowserNode)(node, context);
    (0, electronStaticAnalysisIpc_js_1.inspectElectronIpcNode)(node, context);
    (0, electronStaticAnalysisNative_js_1.inspectElectronNativeNode)(node, context);
};
exports.inspectElectronStaticNode = inspectElectronStaticNode;
