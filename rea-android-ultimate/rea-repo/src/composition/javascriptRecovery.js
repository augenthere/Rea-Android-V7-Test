"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJavaScriptRecoveryProvider = void 0;
var WakaruProvider_js_1 = require("../javascript/recovery/WakaruProvider.js");
/** Construct optional recovery without acquiring tools, processes or workspaces. */
var createJavaScriptRecoveryProvider = function (environment, launcher) {
    if (environment === void 0) { environment = process.env; }
    return new WakaruProvider_js_1.WakaruProvider(environment, launcher);
};
exports.createJavaScriptRecoveryProvider = createJavaScriptRecoveryProvider;
