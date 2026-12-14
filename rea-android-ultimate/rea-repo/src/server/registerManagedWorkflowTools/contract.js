"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.managedWorkflowContract = managedWorkflowContract;
var managedWorkflowToolContracts_js_1 = require("../../contracts/managed/managedWorkflowToolContracts.js");
function managedWorkflowContract(name) {
    var found = managedWorkflowToolContracts_js_1.MANAGED_WORKFLOW_TOOL_CONTRACTS.find(function (candidate) { return candidate.name === name; });
    if (found === undefined)
        throw new Error("Missing ".concat(name, " contract"));
    return found;
}
