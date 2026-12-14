"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addElectronBoundaries = void 0;
var ElectronBoundaryGraphIpc_js_1 = require("./ElectronBoundaryGraphIpc.js");
var ElectronBoundaryGraphNative_js_1 = require("./ElectronBoundaryGraphNative.js");
var ElectronBoundaryGraphWindows_js_1 = require("./ElectronBoundaryGraphWindows.js");
var ElectronBoundaryGraphCallPaths_js_1 = require("./ElectronBoundaryGraphCallPaths.js");
/** Add every static Electron process and security-boundary fact to the JAG. */
var addElectronBoundaries = function (context) {
    (0, ElectronBoundaryGraphWindows_js_1.addElectronWindowBoundaries)(context);
    (0, ElectronBoundaryGraphIpc_js_1.addElectronIpcBoundaries)(context);
    (0, ElectronBoundaryGraphNative_js_1.addElectronNativeBoundaries)(context);
    (0, ElectronBoundaryGraphCallPaths_js_1.addElectronCallPaths)(context);
};
exports.addElectronBoundaries = addElectronBoundaries;
