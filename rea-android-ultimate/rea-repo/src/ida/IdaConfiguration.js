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
exports.idaConfigurationError = exports.readIdaConfiguration = exports.idaProtocol = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var result_js_1 = require("../domain/result.js");
var common = {
    mode: zod_1.z.enum(["attached", "headless"]).default("attached"),
    protocol: zod_1.z.literal("native").optional(),
    timeoutMs: zod_1.z.number().int().positive().max(2147483647).default(300000),
    workspaceRoot: zod_1.z
        .string()
        .refine(node_path_1.isAbsolute, "workspaceRoot must be absolute on the REA host")
        .optional(),
};
var registrationSchema = zod_1.z
    .union([
    zod_1.z
        .object(__assign(__assign({}, common), { type: zod_1.z.literal("stdio").optional(), command: zod_1.z.string().min(1), args: zod_1.z.array(zod_1.z.string()).default([]), env: zod_1.z.record(zod_1.z.string(), zod_1.z.string()).default({}) }))
        .strict(),
    zod_1.z
        .object(__assign(__assign({}, common), { type: zod_1.z.literal("http").optional(), url: zod_1.z.url().refine(function (value) {
            var url = new URL(value);
            return (["http:", "https:"].includes(url.protocol) &&
                ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) &&
                url.username === "" &&
                url.password === "");
        }, "IDA MCP must use a local HTTP endpoint without URL credentials"), headers: zod_1.z.record(zod_1.z.string(), zod_1.z.string()).default({}) }))
        .strict(),
])
    .refine(function (config) { return config.protocol !== "native" || config.mode === "attached"; }, "The native IDA MCP protocol requires attached mode");
/** Select a protocol without changing existing attached/headless registrations. */
var idaProtocol = function (config) { var _a; return (_a = config.protocol) !== null && _a !== void 0 ? _a : (config.mode === "attached" ? "legacy" : "modern"); };
exports.idaProtocol = idaProtocol;
/** Read one explicit registration without starting or installing a provider. */
var readIdaConfiguration = function (path) {
    try {
        if ((0, node_fs_1.statSync)(path).size > 65536)
            return (0, result_js_1.err)((0, exports.idaConfigurationError)("REA_IDA_MCP_CONFIG exceeds the 64 KiB registration size."));
        var input = JSON.parse((0, node_fs_1.readFileSync)(path, "utf8"));
        var envelope = zod_1.z
            .object({ mcpServers: zod_1.z.object({ "ida-pro-mcp": zod_1.z.unknown() }) })
            .safeParse(input);
        var parsed = registrationSchema.safeParse(envelope.success ? envelope.data.mcpServers["ida-pro-mcp"] : input);
        return parsed.success
            ? (0, result_js_1.ok)(parsed.data)
            : (0, result_js_1.err)((0, exports.idaConfigurationError)("REA_IDA_MCP_CONFIG must contain an IDA MCP command/args or local url registration; see docs/ida-provider.md.", parsed.error));
    }
    catch (cause) {
        return (0, result_js_1.err)((0, exports.idaConfigurationError)("Cannot read IDA MCP registration ".concat(path, "; provide a readable JSON configuration."), cause));
    }
};
exports.readIdaConfiguration = readIdaConfiguration;
/** A REA_IDA_MCP_CONFIG rejection that names the setting it concerns. */
var idaConfigurationError = function (constraint, cause) {
    return new configurationErrors_js_1.ConfigurationError(constraint, __assign(__assign({}, (cause === undefined ? {} : { cause: cause })), { settings: [{ setting: "REA_IDA_MCP_CONFIG", constraint: constraint }] }));
};
exports.idaConfigurationError = idaConfigurationError;
