"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createGoBinaryService = void 0;
var GoBinaryService_js_1 = require("../application/go/GoBinaryService.js");
var GoBinaryProvider_js_1 = require("../go/GoBinaryProvider.js");
/** Compose bundled offline inspection without acquiring a toolchain or starting any process. */
var createGoBinaryService = function () {
    return new GoBinaryService_js_1.GoBinaryService(new GoBinaryProvider_js_1.GoBinaryProvider());
};
exports.createGoBinaryService = createGoBinaryService;
