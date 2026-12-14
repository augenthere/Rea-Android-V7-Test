"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createWebModuleTraceService = void 0;
var WebModuleTraceService_js_1 = require("../application/WebModuleTraceService.js");
var WebModuleArtifacts_js_1 = require("../browser/modules/WebModuleArtifacts.js");
var NativeModuleResolver_js_1 = require("../browser/modules/NativeModuleResolver.js");
/** Assemble optional module tracing without acquiring a browser or reading files. */
var createWebModuleTraceService = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new WebModuleTraceService_js_1.WebModuleTraceService(new WebModuleArtifacts_js_1.LocalWebModuleArtifacts(), new NativeModuleResolver_js_1.NativeModuleResolver(environment));
};
exports.createWebModuleTraceService = createWebModuleTraceService;
