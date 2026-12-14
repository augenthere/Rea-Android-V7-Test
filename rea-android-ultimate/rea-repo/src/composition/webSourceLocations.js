"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createWebSourceLocationService = void 0;
var WebSourceLocationService_js_1 = require("../application/WebSourceLocationService.js");
var WebSourceLocationArtifacts_js_1 = require("../browser/assets/WebSourceLocationArtifacts.js");
var SourceMapDecoder_js_1 = require("../javascript/sourceMaps/SourceMapDecoder.js");
/** Compose local source/map analysis without import-time reads or process acquisition. */
var createWebSourceLocationService = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new WebSourceLocationService_js_1.WebSourceLocationService(new WebSourceLocationArtifacts_js_1.LocalWebSourceLocationArtifacts(), new SourceMapDecoder_js_1.SourceMapDecoder({ environment: environment }));
};
exports.createWebSourceLocationService = createWebSourceLocationService;
