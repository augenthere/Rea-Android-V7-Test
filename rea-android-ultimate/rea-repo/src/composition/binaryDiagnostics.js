"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRecordedCrashService = exports.createBinaryLayoutService = exports.createPeResourcesService = void 0;
var RecordedCrashService_js_1 = require("../application/binaryDiagnostics/RecordedCrashService.js");
var PwntoolsRecordedCrashProvider_js_1 = require("../native/pwntools/PwntoolsRecordedCrashProvider.js");
var BinaryLayoutService_js_1 = require("../application/binaryDiagnostics/BinaryLayoutService.js");
var PwntoolsLayoutProvider_js_1 = require("../native/pwntools/PwntoolsLayoutProvider.js");
var PeResourcesService_js_1 = require("../application/binaryDiagnostics/PeResourcesService.js");
var PeResourcesProvider_js_1 = require("../native/pe/PeResourcesProvider.js");
/** Portable PE inspection with no engine, installation or target acquisition. */
var createPeResourcesService = function () {
    return new PeResourcesService_js_1.PeResourcesService(new PeResourcesProvider_js_1.PeResourcesProvider());
};
exports.createPeResourcesService = createPeResourcesService;
/** Compose the offline adapter without import-time I/O or dependency acquisition. */
var createBinaryLayoutService = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new BinaryLayoutService_js_1.BinaryLayoutService(new PwntoolsLayoutProvider_js_1.PwntoolsLayoutProvider(environment));
};
exports.createBinaryLayoutService = createBinaryLayoutService;
/** Compose recorded-core inspection without acquiring a debugger or toolchain. */
var createRecordedCrashService = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new RecordedCrashService_js_1.RecordedCrashService(new PwntoolsRecordedCrashProvider_js_1.PwntoolsRecordedCrashProvider(environment));
};
exports.createRecordedCrashService = createRecordedCrashService;
