"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerManagedWorkflowTools = void 0;
var compareManagedMembers_js_1 = require("./registerManagedWorkflowTools/compareManagedMembers.js");
var verifyManagedNativeBoundaries_js_1 = require("./registerManagedWorkflowTools/verifyManagedNativeBoundaries.js");
var importManagedReconstruction_js_1 = require("./registerManagedWorkflowTools/importManagedReconstruction.js");
var projectManagedApplicationGraph_js_1 = require("./registerManagedWorkflowTools/projectManagedApplicationGraph.js");
/** Register provider-neutral managed-code workflows. */
var registerManagedWorkflowTools = function (server, options) {
    (0, compareManagedMembers_js_1.registerCompareManagedMembers)(server, options);
    (0, verifyManagedNativeBoundaries_js_1.registerVerifyManagedNativeBoundaries)(server, options);
    (0, importManagedReconstruction_js_1.registerImportManagedReconstruction)(server, options);
    (0, projectManagedApplicationGraph_js_1.registerProjectManagedApplicationGraph)(server, options);
};
exports.registerManagedWorkflowTools = registerManagedWorkflowTools;
