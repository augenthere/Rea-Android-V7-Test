"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createElectronObservationProvider = void 0;
var CdpElectronProvider_js_1 = require("../browser/CdpElectronProvider.js");
/** Construct a fresh provider without opening a target or acquiring an engine. */
var createElectronObservationProvider = function () {
    return new CdpElectronProvider_js_1.CdpElectronProvider();
};
exports.createElectronObservationProvider = createElectronObservationProvider;
