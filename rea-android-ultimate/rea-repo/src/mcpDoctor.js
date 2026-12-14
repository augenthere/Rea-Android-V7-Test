"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _OwnedStdioClientTransport_closePromise;
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareInventory = exports.runProductionMcpDoctorCli = exports.runProductionMcpDoctor = void 0;
var client_1 = require("@modelcontextprotocol/client");
var stdio_1 = require("@modelcontextprotocol/client/stdio");
var incur_1 = require("incur");
var node_perf_hooks_1 = require("node:perf_hooks");
var node_path_1 = require("node:path");
var node_string_decoder_1 = require("node:string_decoder");
var catalogIdentity_js_1 = require("./catalogIdentity.js");
var mcpInputSchemaProfile_js_1 = require("./config/mcpInputSchemaProfile.js");
var mcpOutputSchemaProfile_js_1 = require("./config/mcpOutputSchemaProfile.js");
var promptContracts_js_1 = require("./contracts/promptContracts.js");
var toolContracts_js_1 = require("./contracts/toolContracts.js");
var result_js_1 = require("./domain/result.js");
var identity_js_1 = require("./identity.js");
var mcpStartupPolicy_js_1 = require("./mcpStartupPolicy.js");
var OUTPUT_FORMATS = ["toon", "json", "yaml", "md", "jsonl"];
/**
 * Canonical `rea mcp doctor` options. This schema is the single source of
 * truth: the argument parser accepts exactly these options (plus the `-h`
 * alias below) and the help renderer lists them. Keep them in sync by
 * changing this schema, not either consumer.
 */
var MCP_DOCTOR_OPTIONS = incur_1.z.object({
    format: incur_1.z.enum(OUTPUT_FORMATS).optional().describe("Output format"),
    json: incur_1.z.boolean().optional().describe("Emit the report as JSON"),
    fullOutput: incur_1.z.boolean().optional().describe("Show the full output envelope"),
    help: incur_1.z.boolean().optional().describe("Show help"),
});
var MCP_DOCTOR_ALIAS = { help: "h" };
var MCP_DOCTOR_COMMAND = "rea mcp doctor";
var MCP_DOCTOR_DESCRIPTION = "Validate MCP server startup and tool listing";
/** Help flags derived from `MCP_DOCTOR_OPTIONS` plus its alias. */
var HELP_FLAGS = new Set(["--help", "-h"]);
/**
 * Answer an advertised help request without starting a diagnostic session.
 * Global options are hidden because this dispatcher entry accepts only the
 * options above; the hint says so explicitly instead of implying full
 * Incur parity.
 */
var renderMcpDoctorHelp = function () {
    return incur_1.Help.formatCommand(MCP_DOCTOR_COMMAND, {
        description: MCP_DOCTOR_DESCRIPTION,
        hideGlobalOptions: true,
        options: MCP_DOCTOR_OPTIONS,
        alias: MCP_DOCTOR_ALIAS,
        hint: "This entry accepts only the options above.",
    });
};
/** Diagnose the actual production stdio adapter with one startup-bounded SDK session. */
var runProductionMcpDoctor = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var catalog, deadline, controller, timer, stderr, transport, client, result, cleanupFailure, cause_1, cause_2, cause_3;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                catalog = catalogIdentityForEnvironment(options.environment);
                deadline = node_perf_hooks_1.performance.now() +
                    ((_a = options.deadlineMs) !== null && _a !== void 0 ? _a : mcpStartupPolicy_js_1.MCP_STARTUP_POLICY.doctorDeadlineMs);
                controller = new AbortController();
                timer = setTimeout(function () { return controller.abort(new Error("Production MCP doctor deadline expired")); }, Math.max(1, Math.ceil(deadline - node_perf_hooks_1.performance.now())));
                stderr = captureStderr();
                transport = new OwnedStdioClientTransport({
                    command: options.command,
                    args: __spreadArray([], options.args, true),
                    cwd: options.cwd,
                    env: targetFreeEnvironment(options.environment),
                    stderr: "pipe",
                });
                (_b = transport.stderr) === null || _b === void 0 ? void 0 : _b.on("data", stderr.append);
                client = new client_1.Client({ name: "rea-mcp-doctor", version: "1" });
                _c.label = 1;
            case 1:
                _c.trys.push([1, 4, 5, 13]);
                return [4 /*yield*/, client.connect(transport, requestOptions(deadline, controller.signal))];
            case 2:
                _c.sent();
                return [4 /*yield*/, inspectProductionMcpSession(client, deadline, controller.signal, catalog)];
            case 3:
                result = _c.sent();
                return [3 /*break*/, 13];
            case 4:
                cause_1 = _c.sent();
                result = {
                    healthy: false,
                    adapter: "production-stdio",
                    server: null,
                    inventory: null,
                    identity: null,
                    request_flow: { tool: "binary_session", ok: false },
                    checks: [
                        {
                            name: "transport",
                            ok: false,
                            detail: errorMessage(cause_1),
                        },
                    ],
                };
                return [3 /*break*/, 13];
            case 5:
                clearTimeout(timer);
                _c.label = 6;
            case 6:
                _c.trys.push([6, 8, , 9]);
                return [4 /*yield*/, client.close()];
            case 7:
                _c.sent();
                return [3 /*break*/, 9];
            case 8:
                cause_2 = _c.sent();
                cleanupFailure = { cause: cause_2 };
                return [3 /*break*/, 9];
            case 9:
                _c.trys.push([9, 11, , 12]);
                // An interrupted connect can clear the client's transport reference
                // before its startup child is closed. The transport retains that child.
                return [4 /*yield*/, transport.close()];
            case 10:
                // An interrupted connect can clear the client's transport reference
                // before its startup child is closed. The transport retains that child.
                _c.sent();
                return [3 /*break*/, 12];
            case 11:
                cause_3 = _c.sent();
                cleanupFailure = {
                    cause: cleanupFailure === undefined || cleanupFailure.cause === cause_3
                        ? cause_3
                        : new AggregateError([cleanupFailure.cause, cause_3], "MCP client and transport cleanup failed: ".concat(errorMessage(cleanupFailure.cause), "; ").concat(errorMessage(cause_3))),
                };
                return [3 /*break*/, 12];
            case 12: return [7 /*endfinally*/];
            case 13:
                if (cleanupFailure !== undefined)
                    result = __assign(__assign({}, result), { healthy: false, checks: __spreadArray(__spreadArray([], result.checks, true), [
                            {
                                name: "cleanup",
                                ok: false,
                                detail: "MCP stdio cleanup failed: ".concat(errorMessage(cleanupFailure.cause)),
                            },
                        ], false) });
                return [2 /*return*/, __assign(__assign({}, result), { diagnostics: stderr.value() })];
        }
    });
}); };
exports.runProductionMcpDoctor = runProductionMcpDoctor;
/** Join SDK-triggered and caller-triggered close calls for the same child. */
var OwnedStdioClientTransport = /** @class */ (function (_super) {
    __extends(OwnedStdioClientTransport, _super);
    function OwnedStdioClientTransport() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _OwnedStdioClientTransport_closePromise.set(_this, void 0);
        return _this;
    }
    OwnedStdioClientTransport.prototype.close = function () {
        var _a;
        __classPrivateFieldSet(this, _OwnedStdioClientTransport_closePromise, (_a = __classPrivateFieldGet(this, _OwnedStdioClientTransport_closePromise, "f")) !== null && _a !== void 0 ? _a : _super.prototype.close.call(this), "f");
        return __classPrivateFieldGet(this, _OwnedStdioClientTransport_closePromise, "f");
    };
    return OwnedStdioClientTransport;
}(stdio_1.StdioClientTransport));
_OwnedStdioClientTransport_closePromise = new WeakMap();
var inspectProductionMcpSession = function (client, deadline, signal, catalog) { return __awaiter(void 0, void 0, void 0, function () {
    var request, _a, tools, prompts, sessionTool, requestFlow, inventory, observedIdentity, serverVersion, protocolVersion, checks;
    var _b, _c, _d, _e, _f, _g;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0:
                request = requestOptions(deadline, signal);
                return [4 /*yield*/, Promise.all([
                        client.listTools(undefined, request),
                        client.listPrompts(undefined, request),
                    ])];
            case 1:
                _a = _h.sent(), tools = _a[0], prompts = _a[1];
                sessionTool = tools.tools.find(function (_a) {
                    var name = _a.name;
                    return name === "binary_session";
                });
                return [4 /*yield*/, client
                        .callTool({ name: "binary_session", arguments: {} }, __assign(__assign({}, requestOptions(deadline, signal)), (sessionTool === undefined ? {} : { toolDefinition: sessionTool })))
                        .then(result_js_1.ok, function (cause) {
                        return (0, result_js_1.err)({ kind: "request-flow", detail: errorMessage(cause) });
                    })];
            case 2:
                requestFlow = _h.sent();
                inventory = {
                    tools: (0, exports.compareInventory)(toolContracts_js_1.TOOL_CONTRACTS.map(function (_a) {
                        var name = _a.name;
                        return name;
                    }), tools.tools.map(function (_a) {
                        var name = _a.name;
                        return name;
                    })),
                    prompts: (0, exports.compareInventory)(promptContracts_js_1.PROMPT_CONTRACTS.map(function (_a) {
                        var name = _a.name;
                        return name;
                    }), prompts.prompts.map(function (_a) {
                        var name = _a.name;
                        return name;
                    })),
                };
                observedIdentity = parseIdentityToolResult(requestFlow.ok ? requestFlow.value.structuredContent : undefined);
                serverVersion = client.getServerVersion();
                protocolVersion = client.getNegotiatedProtocolVersion();
                checks = __spreadArray(__spreadArray([
                    {
                        name: "initialize",
                        ok: (serverVersion === null || serverVersion === void 0 ? void 0 : serverVersion.name) === identity_js_1.PRODUCT_IDENTITY.mcpServerKey &&
                            serverVersion.version === identity_js_1.PRODUCT_IDENTITY.packageVersion &&
                            protocolVersion !== undefined,
                        detail: "".concat((_b = serverVersion === null || serverVersion === void 0 ? void 0 : serverVersion.name) !== null && _b !== void 0 ? _b : "unknown", "@").concat((_c = serverVersion === null || serverVersion === void 0 ? void 0 : serverVersion.version) !== null && _c !== void 0 ? _c : "unknown", "; protocol=").concat(protocolVersion !== null && protocolVersion !== void 0 ? protocolVersion : "unknown"),
                    }
                ], Object.entries(inventory).map(function (_a) {
                    var name = _a[0], comparison = _a[1];
                    return inventoryCheck(name, comparison);
                }), true), [
                    {
                        name: "server-identity",
                        ok: observedIdentity.packageVersion === identity_js_1.PRODUCT_IDENTITY.packageVersion &&
                            observedIdentity.catalogDigest === catalog.digests.combined_sha256,
                        detail: "package=".concat((_d = observedIdentity.packageVersion) !== null && _d !== void 0 ? _d : "missing", "; catalog=").concat((_e = observedIdentity.catalogDigest) !== null && _e !== void 0 ? _e : "missing"),
                    },
                    {
                        name: "request-flow",
                        ok: requestFlow.ok && requestFlow.value.isError !== true,
                        detail: requestFlow.ok
                            ? "binary_session target-free request"
                            : requestFlow.error.detail,
                    },
                ], false);
                return [2 /*return*/, {
                        healthy: checks.every(function (_a) {
                            var ok = _a.ok;
                            return ok;
                        }),
                        adapter: "production-stdio",
                        server: {
                            name: (_f = serverVersion === null || serverVersion === void 0 ? void 0 : serverVersion.name) !== null && _f !== void 0 ? _f : null,
                            version: (_g = serverVersion === null || serverVersion === void 0 ? void 0 : serverVersion.version) !== null && _g !== void 0 ? _g : null,
                            protocol_version: protocolVersion !== null && protocolVersion !== void 0 ? protocolVersion : null,
                        },
                        inventory: inventory,
                        identity: {
                            expected_package_version: identity_js_1.PRODUCT_IDENTITY.packageVersion,
                            observed_package_version: observedIdentity.packageVersion,
                            expected_catalog_digest: catalog.digests.combined_sha256,
                            observed_catalog_digest: observedIdentity.catalogDigest,
                        },
                        request_flow: {
                            tool: "binary_session",
                            ok: requestFlow.ok && requestFlow.value.isError !== true,
                        },
                        checks: checks,
                    }];
        }
    });
}); };
/**
 * Dispatcher entry for `rea mcp doctor`, kept separate from Incur MCP setup.
 * @public
 */
var runProductionMcpDoctorCli = function (arguments_, input) { return __awaiter(void 0, void 0, void 0, function () {
    var started, parsed, result, outputValue;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                started = node_perf_hooks_1.performance.now();
                parsed = parseOutputArguments(arguments_);
                if (!parsed.ok) {
                    if (parsed.help)
                        return [2 /*return*/, { output: "".concat(renderMcpDoctorHelp(), "\n"), exitCode: 0 }];
                    return [2 /*return*/, {
                            output: "".concat(incur_1.Formatter.format({ code: "VALIDATION_ERROR", message: parsed.message }, parsed.format), "\n"),
                            exitCode: 1,
                        }];
                }
                return [4 /*yield*/, (0, exports.runProductionMcpDoctor)({
                        command: process.execPath,
                        args: [(0, node_path_1.resolve)(input.dispatcherPath), "mcp"],
                        cwd: input.packageRoot,
                        environment: process.env,
                    })];
            case 1:
                result = _a.sent();
                outputValue = parsed.fullOutput
                    ? __assign(__assign({ ok: result.healthy }, (result.healthy ? { data: result } : { error: result })), { meta: {
                            command: MCP_DOCTOR_COMMAND,
                            duration: "".concat(Math.round(node_perf_hooks_1.performance.now() - started), "ms"),
                        } }) : result;
                return [2 /*return*/, {
                        output: "".concat(incur_1.Formatter.format(outputValue, parsed.format), "\n"),
                        exitCode: result.healthy ? 0 : 1,
                    }];
        }
    });
}); };
exports.runProductionMcpDoctorCli = runProductionMcpDoctorCli;
/** Compare exact names while retaining actionable mismatch locations. */
var compareInventory = function (expectedNames, observedNames) {
    var expected = new Set(expectedNames);
    var observed = new Set(observedNames);
    return {
        expected: expectedNames.length,
        observed: observedNames.length,
        missing: __spreadArray([], expected, true).filter(function (name) { return !observed.has(name); }).sort(),
        unexpected: __spreadArray([], observed, true).filter(function (name) { return !expected.has(name); }).sort(),
        duplicates: __spreadArray([], observed, true).filter(function (name) {
            return observedNames.filter(function (candidate) { return candidate === name; }).length > 1;
        })
            .sort(),
    };
};
exports.compareInventory = compareInventory;
var inventoryCheck = function (name, comparison) { return ({
    name: "inventory:".concat(name),
    ok: comparison.expected === comparison.observed &&
        comparison.missing.length === 0 &&
        comparison.unexpected.length === 0 &&
        comparison.duplicates.length === 0,
    detail: "expected=".concat(String(comparison.expected), " observed=").concat(String(comparison.observed), " missing=").concat(comparison.missing.join(",") || "none", " unexpected=").concat(comparison.unexpected.join(",") || "none", " duplicates=").concat(comparison.duplicates.join(",") || "none"),
}); };
var parseIdentityToolResult = function (input) {
    if (!isRecord(input) || !isRecord(input.result))
        return { packageVersion: null, catalogDigest: null };
    var identity = input.result.server_identity;
    if (!isRecord(identity))
        return { packageVersion: null, catalogDigest: null };
    var packageIdentity = identity.package;
    var catalog = identity.catalog;
    var digests = isRecord(catalog) ? catalog.digests : undefined;
    return {
        packageVersion: isRecord(packageIdentity) && typeof packageIdentity.version === "string"
            ? packageIdentity.version
            : null,
        catalogDigest: isRecord(digests) && typeof digests.combined_sha256 === "string"
            ? digests.combined_sha256
            : null,
    };
};
var parseOutputArguments = function (arguments_) {
    // Help wins over output selection and validation errors, but only when it
    // appears in option position. A token consumed as `--format`'s value is
    // not a flag, so `--format --help` reports an invalid format instead of
    // masking the typo with usage.
    if (hasHelpInOptionPosition(arguments_))
        return { ok: false, help: true };
    var format = "toon";
    var fullOutput = false;
    for (var index = 0; index < arguments_.length; index += 1) {
        var argument = arguments_[index];
        if (argument === "--json") {
            format = "json";
            continue;
        }
        var inline = (argument === null || argument === void 0 ? void 0 : argument.startsWith("--format="))
            ? argument.slice("--format=".length)
            : undefined;
        if (argument === "--format" || inline !== undefined) {
            var candidate = inline !== null && inline !== void 0 ? inline : arguments_[index + 1];
            if (inline === undefined)
                index += 1;
            if (!isOutputFormat(candidate))
                return {
                    ok: false,
                    help: false,
                    format: format,
                    message: "Invalid output format: ".concat(candidate !== null && candidate !== void 0 ? candidate : "missing"),
                };
            format = candidate;
            continue;
        }
        if (argument === "--full-output") {
            fullOutput = true;
            continue;
        }
        if (HELP_FLAGS.has(argument !== null && argument !== void 0 ? argument : ""))
            return { ok: false, help: true };
        return {
            ok: false,
            help: false,
            format: format,
            message: "Unknown mcp doctor option: ".concat(argument !== null && argument !== void 0 ? argument : "missing"),
        };
    }
    return { ok: true, format: format, fullOutput: fullOutput };
};
/**
 * Report whether `--help`/`-h` appears in option position. Tokens consumed
 * as `--format`'s value are skipped so `--format --help` stays an invalid
 * format error instead of silently becoming a help request.
 */
var hasHelpInOptionPosition = function (arguments_) {
    for (var index = 0; index < arguments_.length; index += 1) {
        var argument = arguments_[index];
        if (argument === "--format") {
            index += 1;
            continue;
        }
        if (HELP_FLAGS.has(argument !== null && argument !== void 0 ? argument : ""))
            return true;
    }
    return false;
};
var isOutputFormat = function (value) {
    return OUTPUT_FORMATS.some(function (candidate) { return candidate === value; });
};
var requestOptions = function (deadline, signal) { return ({
    signal: signal,
    timeout: Math.max(1, Math.ceil(deadline - node_perf_hooks_1.performance.now())),
}); };
var targetFreeEnvironment = function (environment) {
    var result = Object.fromEntries(Object.entries(environment).filter(function (entry) { return entry[1] !== undefined; }));
    for (var _i = 0, _a = [
        "HOPPER_TARGET_PATH",
        "HOPPER_TARGET_KIND",
        "HOPPER_LOADER_ARGS_JSON",
    ]; _i < _a.length; _i++) {
        var name_1 = _a[_i];
        delete result[name_1];
    }
    return result;
};
var catalogIdentityForEnvironment = function (environment) {
    var _a;
    var inputProfile = (0, mcpInputSchemaProfile_js_1.parseMcpInputSchemaProfile)(environment.REA_MCP_INPUT_SCHEMA_PROFILE);
    var outputProfile = (0, mcpOutputSchemaProfile_js_1.parseMcpOutputSchemaProfile)(environment.REA_MCP_OUTPUT_SCHEMA_PROFILE);
    return (0, catalogIdentity_js_1.createCatalogIdentity)((0, mcpInputSchemaProfile_js_1.compactPresentationForMcpInputSchemaProfile)(inputProfile.ok ? inputProfile.value : undefined), outputProfile.ok ? ((_a = outputProfile.value) !== null && _a !== void 0 ? _a : "full") : "full");
};
var captureStderr = function () {
    var retained = Buffer.allocUnsafe(mcpStartupPolicy_js_1.MCP_STARTUP_POLICY.doctorStderrBytes);
    var retainedBytes = 0;
    var bytes = 0;
    var truncated = false;
    return {
        append: function (chunk) {
            var buffer = Buffer.isBuffer(chunk)
                ? chunk
                : Buffer.from(String(chunk), "utf8");
            bytes += buffer.byteLength;
            var remaining = retained.byteLength - retainedBytes;
            var copied = Math.min(remaining, buffer.byteLength);
            if (copied > 0) {
                buffer.copy(retained, retainedBytes, 0, copied);
                retainedBytes += copied;
            }
            if (copied < buffer.byteLength)
                truncated = true;
        },
        value: function () { return ({
            stderr: truncated
                ? new node_string_decoder_1.StringDecoder("utf8").write(retained.subarray(0, retainedBytes))
                : retained.toString("utf8", 0, retainedBytes),
            stderr_bytes: bytes,
            stderr_truncated: truncated,
        }); },
    };
};
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
