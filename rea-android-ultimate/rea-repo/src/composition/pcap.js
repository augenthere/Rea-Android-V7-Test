"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPcapAnalysisProvider = void 0;
var PcapProvider_js_1 = require("../pcap/PcapProvider.js");
/** Construct one pcap provider bound to the caller-selected tools. */
var createPcapAnalysisProvider = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new PcapProvider_js_1.PcapProvider({ environment: environment });
};
exports.createPcapAnalysisProvider = createPcapAnalysisProvider;
