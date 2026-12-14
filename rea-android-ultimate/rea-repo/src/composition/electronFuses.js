"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createElectronFuseService = void 0;
var ElectronFuseService_js_1 = require("../application/electron/ElectronFuseService.js");
var ElectronFuseProvider_js_1 = require("../electron/ElectronFuseProvider.js");
/** Compose read-only fuse inspection without a runtime, network, or fuse edit. */
var createElectronFuseService = function () {
    return new ElectronFuseService_js_1.ElectronFuseService(new ElectronFuseProvider_js_1.ElectronFuseProvider());
};
exports.createElectronFuseService = createElectronFuseService;
