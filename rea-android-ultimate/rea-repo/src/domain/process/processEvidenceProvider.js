"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isProcessEvidenceProvider = exports.PROCESS_PROVIDER = void 0;
/** Canonical provider identity for controlled process capture Evidence. */
exports.PROCESS_PROVIDER = {
    id: "rea-process",
    name: "REA process capture",
    version: "3",
};
/** Admit current and previously emitted names for the same v3 process provider. */
var isProcessEvidenceProvider = function (provider) {
    return provider.id === exports.PROCESS_PROVIDER.id &&
        provider.version === exports.PROCESS_PROVIDER.version &&
        (provider.name === exports.PROCESS_PROVIDER.name ||
            provider.name === "REA deterministic process harness");
};
exports.isProcessEvidenceProvider = isProcessEvidenceProvider;
