"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSignalRecordingService = void 0;
var SignalRecordingService_js_1 = require("../application/signals/SignalRecordingService.js");
var SigrokRecordingProvider_js_1 = require("../signals/SigrokRecordingProvider.js");
var createSignalRecordingService = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new SignalRecordingService_js_1.SignalRecordingService(new SigrokRecordingProvider_js_1.SigrokRecordingProvider(environment));
};
exports.createSignalRecordingService = createSignalRecordingService;
