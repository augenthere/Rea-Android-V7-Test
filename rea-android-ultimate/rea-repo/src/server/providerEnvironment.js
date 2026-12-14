"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.captureProviderEnvironment = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
/** Capture the selected provider environment at server construction time. */
var captureProviderEnvironment = function (providerEnvironment, serverEnvironment) {
    return (0, snapshotEnvironment_js_1.snapshotEnvironment)(providerEnvironment !== null && providerEnvironment !== void 0 ? providerEnvironment : serverEnvironment);
};
exports.captureProviderEnvironment = captureProviderEnvironment;
