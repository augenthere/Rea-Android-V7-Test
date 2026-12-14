"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRustBinaryService = void 0;
var RustBinaryService_js_1 = require("../application/rust/RustBinaryService.js");
var RustBinaryProvider_js_1 = require("../rust/RustBinaryProvider.js");
/** Compose bundled offline inspection without a Rust toolchain or any child process. */
var createRustBinaryService = function () {
    return new RustBinaryService_js_1.RustBinaryService(new RustBinaryProvider_js_1.RustBinaryProvider());
};
exports.createRustBinaryService = createRustBinaryService;
