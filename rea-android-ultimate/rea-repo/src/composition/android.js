"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAndroidAnalysisProvider = void 0;
var JadxProvider_js_1 = require("../android/JadxProvider.js");
/** Construct one APK provider with its own queue and cleanup-failure state. */
var createAndroidAnalysisProvider = function (environment, launcher) {
    if (environment === void 0) { environment = process.env; }
    return new JadxProvider_js_1.JadxProvider(environment, launcher);
};
exports.createAndroidAnalysisProvider = createAndroidAnalysisProvider;
