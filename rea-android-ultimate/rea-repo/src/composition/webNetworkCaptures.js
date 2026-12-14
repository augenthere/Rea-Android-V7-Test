"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createWebNetworkCaptureService = void 0;
var WebNetworkCaptureService_js_1 = require("../application/WebNetworkCaptureService.js");
var HistoricalCaptureDecoder_js_1 = require("../browser/history/HistoricalCaptureDecoder.js");
var NodeCaptureAdapter_js_1 = require("../browser/history/NodeCaptureAdapter.js");
var MitmproxyCaptureAdapter_js_1 = require("../browser/history/MitmproxyCaptureAdapter.js");
/** Compose offline format adapters without import-time reads, installation or process startup. */
var createWebNetworkCaptureService = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new WebNetworkCaptureService_js_1.WebNetworkCaptureService(new HistoricalCaptureDecoder_js_1.HistoricalCaptureDecoder([
        new NodeCaptureAdapter_js_1.NodeCaptureAdapter("har"),
        new NodeCaptureAdapter_js_1.NodeCaptureAdapter("saz"),
        new NodeCaptureAdapter_js_1.NodeCaptureAdapter("qlog"),
        new MitmproxyCaptureAdapter_js_1.MitmproxyCaptureAdapter(environment),
    ], environment));
};
exports.createWebNetworkCaptureService = createWebNetworkCaptureService;
