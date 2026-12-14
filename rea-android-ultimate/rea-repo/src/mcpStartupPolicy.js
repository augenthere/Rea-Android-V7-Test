"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recommendedMcpToolTimeoutSeconds = exports.recommendedMcpToolTimeoutMs = exports.mcpProviderDeadlineAllowanceMs = exports.MCP_STARTUP_POLICY = void 0;
/**
 * Supported MCP startup deadlines and operation headroom.
 *
 * Client timeouts are caller-facing configuration. The smaller phase budgets
 * preserve operational headroom, while the doctor deadline covers additional
 * inventory requests after initialization.
 */
exports.MCP_STARTUP_POLICY = {
    codexStartupTimeoutSeconds: 30,
    kimiStartupTimeoutMs: 30000,
    toolOperationHeadroomMs: 120000,
    initializeBudgetMs: 15000,
    toolsListBudgetMs: 5000,
    firstCatalogBudgetMs: 20000,
    doctorDeadlineMs: 30000,
    doctorStderrBytes: 64 * 1024,
};
/** Allow for known startup phases and caller-selected upstream request budgets. */
var mcpProviderDeadlineAllowanceMs = function (inputs) {
    var _a, _b;
    var selectedProvider = inputs.analysisProvider;
    var selectedTimeout = selectedProvider === "ghidra"
        ? inputs.ghidraStartupTimeoutMs
        : selectedProvider === "hopper"
            ? inputs.hopperStartupTimeoutMs
            : Math.max(inputs.ghidraStartupTimeoutMs, inputs.hopperStartupTimeoutMs);
    return Math.max(selectedTimeout, (_a = inputs.jebMcpTimeoutMs) !== null && _a !== void 0 ? _a : 0, (_b = inputs.providerRequestTimeoutMs) !== null && _b !== void 0 ? _b : 0);
};
exports.mcpProviderDeadlineAllowanceMs = mcpProviderDeadlineAllowanceMs;
/** Add operation headroom to the parsed provider deadline allowance. */
var recommendedMcpToolTimeoutMs = function (inputs) {
    return (0, exports.mcpProviderDeadlineAllowanceMs)(inputs) +
        exports.MCP_STARTUP_POLICY.toolOperationHeadroomMs;
};
exports.recommendedMcpToolTimeoutMs = recommendedMcpToolTimeoutMs;
/** Round up so Codex's whole-second deadline still covers the millisecond budget. */
var recommendedMcpToolTimeoutSeconds = function (inputs) { return Math.ceil((0, exports.recommendedMcpToolTimeoutMs)(inputs) / 1000); };
exports.recommendedMcpToolTimeoutSeconds = recommendedMcpToolTimeoutSeconds;
