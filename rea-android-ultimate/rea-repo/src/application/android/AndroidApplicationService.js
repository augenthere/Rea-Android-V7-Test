"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectAndroidApplicationEvidence = void 0;
var androidApplication_js_1 = require("../../domain/android/androidApplication.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var InventoryProjectionEvidence_js_1 = require("../InventoryProjectionEvidence.js");
var OPERATION = "project_android_application_graph";
/** Project authenticated APK inventory Evidence into Android application Evidence. */
var projectAndroidApplicationEvidence = function (rawInput) {
    return (0, InventoryProjectionEvidence_js_1.projectInventoryEvidence)({
        rawInput: rawInput,
        schema: androidApplication_js_1.androidApplicationProjectionInputSchema,
        project: androidApplication_js_1.projectAndroidApplication,
        operation: OPERATION,
        predicateType: "rea.android-application-graph",
        provider: InvestigationProviders_js_1.ANDROID_APPLICATION_PROVIDER,
        subjectFormat: function () { return "apk"; },
        protocolError: "Android application projection produced an invalid result",
    });
};
exports.projectAndroidApplicationEvidence = projectAndroidApplicationEvidence;
