"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WABT_LIMITS = exports.WABT_PROVIDER_IDENTITY = void 0;
/** Exact upstream release whose producer output is admitted by this adapter. */
exports.WABT_PROVIDER_IDENTITY = {
    id: "wabt-artifact",
    name: "REA WABT artifact adapter",
    version: "wabt@1.0.42",
};
exports.WABT_LIMITS = {
    inputBytes: 8 * 1024 * 1024,
    toolBytes: 64 * 1024 * 1024,
    outputBytes: 32 * 1024 * 1024,
    timeoutMs: 30000,
};
