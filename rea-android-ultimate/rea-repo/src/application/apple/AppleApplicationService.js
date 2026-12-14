"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectAppleApplicationEvidence = void 0;
var appleApplication_js_1 = require("../../domain/apple/appleApplication.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var InventoryProjectionEvidence_js_1 = require("../InventoryProjectionEvidence.js");
var OPERATION = "project_apple_application_graph";
/** Project authenticated IPA or macOS app inventory Evidence into Apple application evidence. */
var projectAppleApplicationEvidence = function (rawInput) {
    return (0, InventoryProjectionEvidence_js_1.projectInventoryEvidence)({
        rawInput: rawInput,
        schema: appleApplication_js_1.appleApplicationProjectionInputSchema,
        project: appleApplication_js_1.projectAppleApplication,
        operation: OPERATION,
        predicateType: "rea.apple-application-graph",
        provider: InvestigationProviders_js_1.APPLE_APPLICATION_PROVIDER,
        subjectFormat: function (first) { var _a, _b; return (_b = (_a = first.subject) === null || _a === void 0 ? void 0 : _a.format) !== null && _b !== void 0 ? _b : "unknown"; },
        protocolError: "Apple application projection produced an invalid result",
    });
};
exports.projectAppleApplicationEvidence = projectAppleApplicationEvidence;
