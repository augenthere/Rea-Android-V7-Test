"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPacketCaptureService = void 0;
var PacketCaptureService_js_1 = require("../application/captures/PacketCaptureService.js");
var TsharkCaptureProvider_js_1 = require("../captures/TsharkCaptureProvider.js");
var createPacketCaptureService = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new PacketCaptureService_js_1.PacketCaptureService(new TsharkCaptureProvider_js_1.TsharkCaptureProvider(environment));
};
exports.createPacketCaptureService = createPacketCaptureService;
