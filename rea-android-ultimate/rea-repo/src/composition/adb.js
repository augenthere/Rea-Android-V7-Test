"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAdbDeviceAnalysisProvider = void 0;
var AdbProvider_js_1 = require("../adb/AdbProvider.js");
/** Construct one ADB provider bound to the caller-selected binary. */
var createAdbDeviceAnalysisProvider = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new AdbProvider_js_1.AdbProvider({ environment: environment });
};
exports.createAdbDeviceAnalysisProvider = createAdbDeviceAnalysisProvider;
