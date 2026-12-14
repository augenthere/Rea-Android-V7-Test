"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerApplicationTools = void 0;
var traceFeature_js_1 = require("./registerApplicationTools/traceFeature.js");
var traceSemantics_js_1 = require("./registerApplicationTools/traceSemantics.js");
var compareVersions_js_1 = require("./registerApplicationTools/compareVersions.js");
var compareSourceToBundle_js_1 = require("./registerApplicationTools/compareSourceToBundle.js");
var compareExportShapes_js_1 = require("./registerApplicationTools/compareExportShapes.js");
var coverage_js_1 = require("./registerApplicationTools/coverage.js");
var obligationLedger_js_1 = require("./registerApplicationTools/obligationLedger.js");
var projectMobileApplicationGraph_js_1 = require("./registerApplicationTools/projectMobileApplicationGraph.js");
/** Register provider-neutral JavaScript application graph workflows. */
var registerApplicationTools = function (server, options) {
    (0, traceFeature_js_1.registerTraceFeatureTool)(server, options);
    (0, traceSemantics_js_1.registerTraceJavaScriptSemanticsTool)(server, options);
    (0, compareVersions_js_1.registerCompareApplicationVersionsTool)(server, options);
    (0, compareSourceToBundle_js_1.registerCompareSourceToBundleTool)(server, options);
    (0, compareExportShapes_js_1.registerCompareJavaScriptExportShapesTool)(server, options);
    (0, obligationLedger_js_1.registerReconstructionObligationLedgerTool)(server, options);
    (0, coverage_js_1.registerCoverageTools)(server, options);
    (0, projectMobileApplicationGraph_js_1.registerProjectMobileApplicationGraphTools)(server, options);
};
exports.registerApplicationTools = registerApplicationTools;
