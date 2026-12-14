"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hopperOperationStage = void 0;
/** Classify Hopper wire operations at their provider boundary. */
var hopperOperationStage = function (operation) {
    if (operation === "health")
        return "connection";
    return operation === "procedure_pseudo_code" ? "decompilation" : "analysis";
};
exports.hopperOperationStage = hopperOperationStage;
