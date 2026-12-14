"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QLOG_CAPTURE_PROVIDER_IDENTITY = exports.SAZ_CAPTURE_PROVIDER_IDENTITY = exports.MITMPROXY_CAPTURE_PROVIDER_IDENTITY = exports.NODE_CAPTURE_PROCESS_MEMORY_LIMIT_BYTES = exports.NODE_CAPTURE_HEAP_ENFORCED = exports.NODE_CAPTURE_HEAP_LIMITS = exports.HAR_CAPTURE_PROVIDER_IDENTITY = void 0;
var runtimeVersion_js_1 = require("../../domain/runtimeVersion.js");
var JavaScriptWorkerMemoryLimit_js_1 = require("../../process/JavaScriptWorkerMemoryLimit.js");
/** Exact upstream package profile for unchanged offline HAR validation and numeric parsing. */
exports.HAR_CAPTURE_PROVIDER_IDENTITY = {
    id: "har-schema/lossless-json",
    name: "REA HAR capture adapter",
    version: "har-schema@2.0.0;jsonc-parser@3.3.1;lossless-json@4.3.1",
};
/** Fixed V8 heap settings used by the owned Node capture decoder process. */
exports.NODE_CAPTURE_HEAP_LIMITS = {
    oldGenerationMiB: 192,
    semiSpaceMiB: 8,
};
/** The Node capture decoder runs on this executable; Bun accepts but ignores V8 heap flags. */
exports.NODE_CAPTURE_HEAP_ENFORCED = (0, runtimeVersion_js_1.javaScriptRuntime)(process.versions).id === "node";
/** Windows Job Object commit limit replacing the ignored heap flags under Bun; otherwise null. */
exports.NODE_CAPTURE_PROCESS_MEMORY_LIMIT_BYTES = (0, JavaScriptWorkerMemoryLimit_js_1.javaScriptWorkerMemoryLimitBytes)(exports.NODE_CAPTURE_HEAP_LIMITS.oldGenerationMiB);
/** Native executable profile verified with unchanged mitmproxy raw-state decoding. */
exports.MITMPROXY_CAPTURE_PROVIDER_IDENTITY = {
    id: "mitmproxy-native-tnetstring",
    name: "REA offline native mitmproxy adapter",
    version: "12.2.3",
};
/** Native SAZ member decoding with the existing ZIP and XML package profiles. */
exports.SAZ_CAPTURE_PROVIDER_IDENTITY = {
    id: "fiddler-saz",
    name: "REA Fiddler SAZ capture adapter",
    version: "1;zip.js@2.15.0;xmldom@0.9.12",
};
/** Fixed offline interpretation profile, not an authenticated producer claim. */
exports.QLOG_CAPTURE_PROVIDER_IDENTITY = {
    id: "aioquic-qlog-json",
    name: "REA aioquic qlog capture adapter",
    version: "aioquic-profile@1.5.0;qlog@0.3;jsonc-parser@3.3.1;lossless-json@4.3.1",
};
