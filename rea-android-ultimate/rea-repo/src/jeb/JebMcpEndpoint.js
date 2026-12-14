"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseJebMcpEndpoint = exports.DEFAULT_JEB_MCP_ENDPOINT = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var urlComponents_js_1 = require("../domain/urlComponents.js");
/** Default JEB MCP endpoint documented by the engine's headless client. */
exports.DEFAULT_JEB_MCP_ENDPOINT = "http://127.0.0.1:8425/mcp";
/**
 * Normalize the caller-selected JEB MCP endpoint.
 *
 * Only the scheme, host, and port select the engine; credentials, paths with
 * segments beyond the MCP route, queries, and fragments are rejected rather
 * than silently dropped.
 */
var parseJebMcpEndpoint = function (value) {
    var raw = value === undefined || value.length === 0 ? null : value;
    var url;
    try {
        url = new URL(raw !== null && raw !== void 0 ? raw : exports.DEFAULT_JEB_MCP_ENDPOINT);
    }
    catch (_a) {
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("jeb_mcp_endpoint", {
            cause: "Expected an absolute http(s) URL",
        }));
    }
    if (url.protocol !== "http:" && url.protocol !== "https:")
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("jeb_mcp_endpoint", {
            cause: "Only http and https JEB MCP endpoints are supported",
        }));
    if (url.hostname !== "127.0.0.1" && url.hostname !== "[::1]")
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("jeb_mcp_endpoint", {
            cause: "JEB MCP endpoint must use a literal loopback host (127.0.0.1 or ::1)",
        }));
    if (url.username !== "" || url.password !== "")
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("jeb_mcp_endpoint", {
            cause: "Embedding credentials in the JEB MCP endpoint is not supported; configure authentication with the engine",
        }));
    if (url.pathname !== "/mcp" && url.pathname !== "/mcp/")
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("jeb_mcp_endpoint", {
            cause: "JEB MCP endpoint must use the /mcp route",
        }));
    if ((0, urlComponents_js_1.urlDeclaresQueryOrFragment)(url))
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("jeb_mcp_endpoint", {
            cause: "JEB MCP endpoint query strings and fragments are not supported",
        }));
    return (0, result_js_1.ok)(url);
};
exports.parseJebMcpEndpoint = parseJebMcpEndpoint;
