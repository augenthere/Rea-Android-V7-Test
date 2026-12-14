"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wasmArtifactModule = exports.createWasmArtifactService = void 0;
var WasmArtifactService_js_1 = require("../application/wasm/WasmArtifactService.js");
var WabtArtifactProvider_js_1 = require("../wasm/WabtArtifactProvider.js");
var wasmToolContracts_js_1 = require("../contracts/wasm/wasmToolContracts.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
/** Compose the caller-supplied offline toolchain without acquisition or import-time I/O. */
var createWasmArtifactService = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new WasmArtifactService_js_1.WasmArtifactService(new WabtArtifactProvider_js_1.WabtArtifactProvider(environment));
};
exports.createWasmArtifactService = createWasmArtifactService;
/**
 * Internal static descriptor for one named domain operation and its lifetime.
 * CLI/MCP share this binding; the service keeps failed resource ownership so
 * close can be retried. Construction performs no acquisition or target I/O.
 */
exports.wasmArtifactModule = {
    contract: wasmToolContracts_js_1.INSPECT_WASM_ARTIFACT_CONTRACT,
    cliCommand: cliCommandNames_js_1.CLI_COMMANDS.inspectWasmArtifact,
    create: function (environment, injected) {
        var service = injected !== null && injected !== void 0 ? injected : (0, exports.createWasmArtifactService)(environment);
        return {
            inspect: service.inspect.bind(service),
            close: service.close.bind(service),
        };
    },
};
