"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evmInterfaceModule = exports.createEvmInterfaceService = void 0;
var EvmInterfaceService_js_1 = require("../application/evm/EvmInterfaceService.js");
var EvmoleInterfaceProvider_js_1 = require("../evm/EvmoleInterfaceProvider.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var evmToolContracts_js_1 = require("../contracts/evm/evmToolContracts.js");
/** Compose offline interface analysis without import-time I/O or dependency acquisition. */
var createEvmInterfaceService = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new EvmInterfaceService_js_1.EvmInterfaceService(new EvmoleInterfaceProvider_js_1.EvmoleInterfaceProvider(environment));
};
exports.createEvmInterfaceService = createEvmInterfaceService;
/**
 * Static binding of the existing operation, command and fresh service factory.
 * The host owns injected service identity and its retryable cleanup lifetime.
 * Construction performs no acquisition, target I/O or import-time execution.
 */
exports.evmInterfaceModule = {
    contract: evmToolContracts_js_1.INSPECT_EVM_INTERFACE_CONTRACT,
    cliCommand: cliCommandNames_js_1.CLI_COMMANDS.inspectEvmInterface,
    create: exports.createEvmInterfaceService,
};
