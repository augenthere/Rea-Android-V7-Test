"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBrowserObservationProvider = void 0;
var CdpBrowserProvider_js_1 = require("../browser/CdpBrowserProvider.js");
/** Construct a fresh provider without opening a target or acquiring an engine. */
var createBrowserObservationProvider = function () {
    return new CdpBrowserProvider_js_1.CdpBrowserProvider();
};
exports.createBrowserObservationProvider = createBrowserObservationProvider;
