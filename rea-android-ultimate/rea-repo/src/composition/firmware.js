"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFirmwareAnalysisProvider = void 0;
var FirmwareProvider_js_1 = require("../firmware/FirmwareProvider.js");
/** Construct one firmware provider without launching or acquiring an engine. */
var createFirmwareAnalysisProvider = function (environment, launcher) {
    if (environment === void 0) { environment = process.env; }
    return new FirmwareProvider_js_1.FirmwareProvider(environment, launcher);
};
exports.createFirmwareAnalysisProvider = createFirmwareAnalysisProvider;
