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
exports.createJebAnalysisProvider = void 0;
var environment_js_1 = require("../config/environment.js");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var JebProvider_js_1 = require("../jeb/JebProvider.js");
/**
 * Construct one JEB provider bound to the caller-selected MCP endpoint. An
 * unusable endpoint makes only JEB unavailable; every other CLI command and
 * MCP tool is composed alongside it.
 */
var createJebAnalysisProvider = function (environment, connectionFactory) {
    if (environment === void 0) { environment = process.env; }
    var requestTimeout = (0, environment_js_1.parseJebMcpTimeoutMs)(environment.REA_JEB_MCP_TIMEOUT_MS);
    if (!requestTimeout.ok)
        return unconfiguredJebProvider(requestTimeout.error);
    try {
        return new JebProvider_js_1.JebProvider(__assign(__assign({ environment: environment }, (requestTimeout.value === undefined
            ? {}
            : { requestTimeoutMs: requestTimeout.value })), (connectionFactory === undefined ? {} : { connectionFactory: connectionFactory })));
    }
    catch (cause) {
        if (!(cause instanceof analysisErrorCore_js_1.AnalysisInputError))
            throw cause;
        var constraint = typeof cause.cause === "string" ? cause.cause : cause.message;
        return unconfiguredJebProvider(new configurationErrors_js_1.ConfigurationError("Invalid REA environment configuration", {
            cause: cause,
            settings: [{ setting: "REA_JEB_MCP_URL", constraint: constraint }],
        }));
    }
};
exports.createJebAnalysisProvider = createJebAnalysisProvider;
var unconfiguredJebProvider = function (error) {
    var _a, _b;
    var setting = (_b = (_a = error.settings[0]) === null || _a === void 0 ? void 0 : _a.setting) !== null && _b !== void 0 ? _b : "REA_JEB_MCP_URL";
    return {
        inspectAvailability: function () {
            var _a, _b;
            return Promise.resolve({
                status: "unavailable",
                code: "not_configured",
                reason: "".concat(setting, " is invalid: ").concat((_b = (_a = error.settings[0]) === null || _a === void 0 ? void 0 : _a.constraint) !== null && _b !== void 0 ? _b : error.message),
                diagnostics: { setting: setting },
            });
        },
        close: function () { return Promise.resolve(); },
        execute: function () { return Promise.resolve((0, result_js_1.err)(error)); },
    };
};
