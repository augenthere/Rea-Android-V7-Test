"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EVM_INTERFACE_LIMITS = exports.EVM_FILE_SIZE_FAILURE_EXIT = exports.EVMOLE_PROVIDER_IDENTITY = void 0;
/** Unchanged locked npm/WASM profile; provenance is independent of chain deployment authenticity. */
exports.EVMOLE_PROVIDER_IDENTITY = {
    id: "evmole-interface",
    name: "REA EVM interface adapter",
    version: "evmole@0.9.3",
};
/** Worker-reserved status for an observed EFBIG write without a complete reply. */
exports.EVM_FILE_SIZE_FAILURE_EXIT = 76;
/** Complete offline inspection budgets; worker JavaScript heap is bounded separately. */
exports.EVM_INTERFACE_LIMITS = {
    inputBytes: 4 * 1024 * 1024,
    outputBytes: 16 * 1024 * 1024,
    timeoutMs: 30000,
    diagnosticBytes: 1024 * 1024,
    addressSpaceBytes: 3 * 1024 * 1024 * 1024,
};
