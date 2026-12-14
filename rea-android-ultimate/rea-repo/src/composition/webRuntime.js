"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createWebRuntimeService = void 0;
var WebRuntimeService_js_1 = require("../application/WebRuntimeService.js");
var CdpWebRuntimeProvider_js_1 = require("../browser/execution/CdpWebRuntimeProvider.js");
/** Construct the live attribution workflow without opening a browser connection. */
var createWebRuntimeService = function () {
    return new WebRuntimeService_js_1.WebRuntimeService(new CdpWebRuntimeProvider_js_1.CdpWebRuntimeProvider());
};
exports.createWebRuntimeService = createWebRuntimeService;
