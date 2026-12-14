"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectHarmonyApplicationEvidence = void 0;
var harmonyApplication_js_1 = require("../../domain/harmony/harmonyApplication.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var InventoryProjectionEvidence_js_1 = require("../InventoryProjectionEvidence.js");
var OPERATION = "project_harmony_application_graph";
/** Project authenticated HarmonyOS package inventory Evidence into application evidence. */
var projectHarmonyApplicationEvidence = function (rawInput) {
    return (0, InventoryProjectionEvidence_js_1.projectInventoryEvidence)({
        rawInput: rawInput,
        schema: harmonyApplication_js_1.harmonyApplicationProjectionInputSchema,
        project: harmonyApplication_js_1.projectHarmonyApplication,
        operation: OPERATION,
        predicateType: "rea.harmony-application-graph",
        provider: InvestigationProviders_js_1.HARMONY_APPLICATION_PROVIDER,
        subjectFormat: function (first) { var _a, _b; return (_b = (_a = first.subject) === null || _a === void 0 ? void 0 : _a.format) !== null && _b !== void 0 ? _b : "unknown"; },
        protocolError: "HarmonyOS application projection produced an invalid result",
    });
};
exports.projectHarmonyApplicationEvidence = projectHarmonyApplicationEvidence;
