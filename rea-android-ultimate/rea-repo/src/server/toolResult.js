"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolResultDelivery = exports.createToolResultDelivery = void 0;
var analysisViewErrors_js_1 = require("../domain/analysisView/analysisViewErrors.js");
var server_1 = require("@modelcontextprotocol/server");
var analysisView_js_1 = require("../domain/analysisView/analysisView.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var toolResultEncoding_js_1 = require("./toolResultEncoding.js");
/** Create one delivery policy from the already selected, parsed response budget. */
var createToolResultDelivery = function (maximumResponseBytes) {
    return new ToolResultDelivery(maximumResponseBytes !== null && maximumResponseBytes !== void 0 ? maximumResponseBytes : server_1.STDIO_DEFAULT_MAX_BUFFER_SIZE);
};
exports.createToolResultDelivery = createToolResultDelivery;
/** Offer a named, schema-validated source page only for retained native analysis. */
var nativeEvidenceContinuation = function (evidence) {
    if (evidence.operation !== "analyze_function")
        return {};
    var input = analysisView_js_1.inspectAnalysisViewInputSchema.safeParse({
        source: { kind: "retained-evidence", evidence_id: evidence.evidence_id },
        view: { kind: "native", facet: "pseudocode", offset: 0 },
    });
    if (!input.success)
        return {};
    return {
        continuation: {
            name: analysisViewErrors_js_1.INSPECT_ANALYSIS_VIEW_OPERATION,
            arguments: jsonValue_js_1.jsonValueSchema.parse(input.data),
        },
    };
};
/** Immutable encoding and recovery policy shared by one MCP server. */
var ToolResultDelivery = /** @class */ (function () {
    function ToolResultDelivery(maximumResponseBytes) {
        this.resultBudgetBytes = maximumResponseBytes - 1024;
        Object.freeze(this);
    }
    /** Serialize a plain application result or its actionable error. */
    ToolResultDelivery.prototype.toCallToolResult = function (result, contract) {
        return result.ok
            ? this.successResult(contract.kind === "session" ? { result: result.value } : result.value, contract)
            : this.toErrorToolResult(result.error, contract.returnsTargetContent);
    };
    /** Deliver Evidence using the producer's explicit recording acknowledgment. */
    ToolResultDelivery.prototype.toEvidenceToolResult = function (evidence, contract, recorded) {
        return recorded !== undefined && !recorded.ok
            ? this.toErrorToolResult(recorded.error, contract.returnsTargetContent)
            : this.successResult(evidence, contract, __assign({ evidence_id: evidence.evidence_id }, (recorded === undefined
                ? {}
                : __assign({ evidence_reference: {
                        kind: "retained-evidence",
                        evidence_id: evidence.evidence_id,
                    } }, nativeEvidenceContinuation(evidence)))));
    };
    /**
     * Project an error without allocating oversized repeated MCP text.
     * `targetContent` is the failing tool's `returnsTargetContent`: a failure
     * can carry target-derived text (a message, captured output, or a partial
     * observation), so it is marked exactly like that tool's successful results.
     */
    ToolResultDelivery.prototype.toErrorToolResult = function (error, targetContent) {
        return this.projectedErrorResult((0, analysisErrorProjection_js_1.projectAnalysisError)(error), targetContent);
    };
    /** Deliver the original failure with the producer-acknowledged partial Evidence reference. */
    ToolResultDelivery.prototype.toRecordedPartialErrorToolResult = function (error, evidenceId, recorded, targetContent) {
        if (!recorded.ok)
            return this.toErrorToolResult(error, targetContent);
        var projected = (0, analysisErrorProjection_js_1.projectAnalysisError)(error);
        return this.projectedErrorResult(__assign(__assign({}, projected), { details: __assign(__assign({}, projected.details), { partial_observation: {
                    kind: "retained-evidence",
                    evidence_id: evidenceId,
                } }) }), targetContent);
    };
    ToolResultDelivery.prototype.projectedErrorResult = function (projected, targetContent) {
        var structuredContent = { error: projected };
        // Errors reach the wire as text only; the structured copy is a private
        // carrier the transport removes after its own budget check.
        var encoded = (0, toolResultEncoding_js_1.encodeToolResult)(structuredContent, this.resultBudgetBytes, "error-text", targetContent);
        // The transport retains an oversized projected error before replacing it
        // with a recoverable delivery constraint, using this same budget.
        return __assign({ content: encoded.ok ? [{ type: "text", text: encoded.text }] : [], structuredContent: structuredContent, isError: true }, (targetContent ? { _meta: toolResultEncoding_js_1.TARGET_CONTENT_RESULT_META } : {}));
    };
    ToolResultDelivery.prototype.successResult = function (value, contract, recovery) {
        if (recovery === void 0) { recovery = {}; }
        var encoded = (0, toolResultEncoding_js_1.encodeToolResult)(value, this.resultBudgetBytes, "structured-and-text", contract.returnsTargetContent);
        if (encoded.ok)
            return __assign({ content: [{ type: "text", text: encoded.text }], structuredContent: value }, (contract.returnsTargetContent
                ? { _meta: toolResultEncoding_js_1.TARGET_CONTENT_RESULT_META }
                : {}));
        var retainedEvidence = recovery.evidence_reference !== undefined;
        var recoveryAdvice = recovery.continuation !== undefined
            ? "Call inspect_analysis_view with the supplied continuation arguments to read retained pseudocode. Follow coverage.next_offset for subsequent pages; reduce the page limit if needed, or export the complete retained Evidence."
            : retainedEvidence
                ? "Export retained evidence to consume the complete analysis, or use complete CLI JSON output."
                : encoded.constraint === "string-length"
                    ? "Use complete CLI JSON output to consume the analysis."
                    : "Use a larger MCP response budget with a matching client receive buffer, or use complete CLI JSON output to consume the analysis.";
        return this.toErrorToolResult(new analysisErrorCore_js_1.AnalysisResourceConstraintError(contract.name, "transport", encoded.constraint === "string-length"
            ? "The operation completed, but its complete MCP response exceeds Node's single-string representation limit. ".concat(recoveryAdvice)
            : "The operation completed, but its complete MCP response exceeds the stdio response budget. The analysis result was not truncated. ".concat(recoveryAdvice), __assign({ boundary: "mcp-response", default_receive_buffer_bytes: server_1.STDIO_DEFAULT_MAX_BUFFER_SIZE, result_budget_bytes: this.resultBudgetBytes, max_string_code_units: toolResultEncoding_js_1.MCP_RESULT_STRING_LIMIT, response_bytes_at_least: encoded.bytesAtLeast, response_code_units_at_least: encoded.codeUnitsAtLeast, constraint: encoded.constraint }, recovery), recovery.continuation === undefined
            ? undefined
            : { remediationAction: recoveryAdvice }), contract.returnsTargetContent);
    };
    return ToolResultDelivery;
}());
exports.ToolResultDelivery = ToolResultDelivery;
