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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readClientRegistrationInspections = exports.readClientRegistrationStatuses = void 0;
var GeminiClientSettings_js_1 = require("./GeminiClientSettings.js");
var ClientConfigurationFiles_js_1 = require("./ClientConfigurationFiles.js");
var ClientConfigurationDocument_js_1 = require("./ClientConfigurationDocument.js");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var semver_1 = require("semver");
var identity_js_1 = require("../identity.js");
var CurrentEntrypointPath_js_1 = require("../process/CurrentEntrypointPath.js");
var mcpStartupPolicy_js_1 = require("../mcpStartupPolicy.js");
var ClientRegistrationIdentity_js_1 = require("./ClientRegistrationIdentity.js");
var SupportedClients_js_1 = require("./SupportedClients.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var DshCordisPatch_js_1 = require("./DshCordisPatch.js");
var ClientRegistrationEnvironment_js_1 = require("./ClientRegistrationEnvironment.js");
var registrationSchema = zod_1.z
    .object({
    command: zod_1.z.string().min(1),
    args: zod_1.z.array(zod_1.z.string()).default([]),
    startup_timeout_sec: zod_1.z.number().positive().optional(),
    tool_timeout_sec: zod_1.z.number().positive().optional(),
    startupTimeoutMs: zod_1.z.number().positive().optional(),
    toolTimeoutMs: zod_1.z.number().positive().optional(),
    type: zod_1.z.string().optional(),
    transport: zod_1.z.string().optional(),
    serverName: zod_1.z.string().optional(),
    tools: zod_1.z.array(zod_1.z.string()).optional(),
    disabled: zod_1.z.boolean().optional(),
    enabled: zod_1.z.boolean().optional(),
})
    .passthrough();
/** Project diagnostics from the same inspection used to select maintenance. */
var readClientRegistrationStatuses = function (home_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([home_1], args_1, true), void 0, function (home, currentCommandPath, options) {
        if (currentCommandPath === void 0) { currentCommandPath = CurrentEntrypointPath_js_1.CURRENT_ENTRYPOINT_PATH; }
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, exports.readClientRegistrationInspections)(home, currentCommandPath, options)];
                case 1: return [2 /*return*/, (_a.sent()).map(function (_a) {
                        var status = _a.status;
                        return status;
                    })];
            }
        });
    });
};
exports.readClientRegistrationStatuses = readClientRegistrationStatuses;
/** Parse effective registrations and their client-specific activation once. */
var readClientRegistrationInspections = function (home_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([home_1], args_1, true), void 0, function (home, currentCommandPath, options) {
        var inspections, record, _a, _b, client, manualRemediation, selectedConfigPath, configuration, _c, parsed, configPath, policy, policyBlock, raw, editabilityError, effectiveClient, registration, registrationEnvironment, command, packageReference, activation, packageVersion, packageVersionDrift, alignment, cause_1;
        var _d, _e;
        if (currentCommandPath === void 0) { currentCommandPath = CurrentEntrypointPath_js_1.CURRENT_ENTRYPOINT_PATH; }
        if (options === void 0) { options = {}; }
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    inspections = [];
                    record = function (status, activation) {
                        if (activation === void 0) { activation = "unknown"; }
                        inspections.push({ status: status, activation: activation });
                    };
                    _a = 0, _b = (0, SupportedClients_js_1.supportedClients)(home, options.platform, options.environment);
                    _f.label = 1;
                case 1:
                    if (!(_a < _b.length)) return [3 /*break*/, 8];
                    client = _b[_a];
                    if (client.configPathError !== undefined) {
                        record({
                            client: client.name,
                            config_path: client.configPath,
                            command: [],
                            state: "invalid",
                            remediation: client.configPathError,
                        });
                        return [3 /*break*/, 7];
                    }
                    return [4 /*yield*/, clientEvidencePresent(client)];
                case 2:
                    if (!(_f.sent()))
                        return [3 /*break*/, 7];
                    manualRemediation = (0, SupportedClients_js_1.manualRegistrationRemediation)(client.name);
                    if (client.format === "unsupported") {
                        if (manualRemediation !== undefined)
                            record({
                                client: client.name,
                                config_path: (_d = client.markerPath) !== null && _d !== void 0 ? _d : client.configPath,
                                command: [],
                                state: "manual",
                                remediation: manualRemediation,
                            });
                        return [3 /*break*/, 7];
                    }
                    selectedConfigPath = client.configPath;
                    _f.label = 3;
                case 3:
                    _f.trys.push([3, 6, , 7]);
                    return [4 /*yield*/, (0, ClientConfigurationFiles_js_1.readEffectiveClientRegistrationConfiguration)(client, options.resources)];
                case 4:
                    configuration = _f.sent();
                    if (!configuration.ok) {
                        record({
                            client: client.name,
                            config_path: configuration.error.path,
                            command: [],
                            state: "invalid",
                            remediation: configuration.error.detail,
                        });
                        return [3 /*break*/, 7];
                    }
                    _c = configuration.value, parsed = _c.document, configPath = _c.configPath;
                    selectedConfigPath = configPath;
                    if (parsed === undefined) {
                        record(unavailableStatus(client, "missing", configPath));
                        return [3 /*break*/, 7];
                    }
                    return [4 /*yield*/, (0, GeminiClientSettings_js_1.readClientPolicyBlock)(client, parsed, undefined, options.resources)];
                case 5:
                    policy = _f.sent();
                    if (!policy.ok) {
                        record({
                            client: client.name,
                            config_path: configPath,
                            command: [],
                            state: "invalid",
                            remediation: policy.error.detail,
                        });
                        return [3 /*break*/, 7];
                    }
                    policyBlock = policy.value;
                    raw = (0, ClientConfigurationDocument_js_1.effectiveClientServer)(parsed, identity_js_1.PRODUCT_IDENTITY.mcpServerKey);
                    if (raw === undefined) {
                        editabilityError = parsed.dialect === "dsh"
                            ? (0, DshCordisPatch_js_1.dshDocument)(parsed.document).editabilityError
                            : undefined;
                        if (editabilityError !== undefined) {
                            record({
                                client: client.name,
                                config_path: configPath,
                                command: [],
                                state: "invalid",
                                remediation: editabilityError.message,
                            });
                            return [3 /*break*/, 7];
                        }
                        record(unavailableStatus(client, "missing", configPath));
                        return [3 /*break*/, 7];
                    }
                    effectiveClient = parsed.dialect === "zcode_fallback"
                        ? __assign(__assign({}, client), { configPath: configPath, configPaths: [configPath], format: "zcode_fallback" }) : client;
                    registration = parseRegistration(raw, effectiveClient);
                    registrationEnvironment = client.name === "kimi" || client.name === "codex"
                        ? (0, ClientRegistrationEnvironment_js_1.clientRegistrationEnvironmentDetails)(parsed, {}, "effective", options.resolveProviderRequestBudget)
                        : undefined;
                    if (registrationEnvironment !== undefined &&
                        !registrationEnvironment.ok) {
                        record({
                            client: client.name,
                            config_path: configPath,
                            command: [],
                            state: "invalid",
                            remediation: registrationEnvironment.error.message,
                        });
                        return [3 /*break*/, 7];
                    }
                    command = __spreadArray([
                        registration.command
                    ], registration.args, true);
                    packageReference = (0, ClientRegistrationIdentity_js_1.clientRegistrationPackageReference)(command);
                    activation = registrationActivation(registration, client, parsed);
                    packageVersion = exactRegisteredPackageVersion(packageReference);
                    packageVersionDrift = packageVersion !== undefined &&
                        packageVersion !== identity_js_1.PRODUCT_IDENTITY.packageVersion;
                    alignment = registrationAligned({
                        registration: registration,
                        client: effectiveClient,
                        currentCommandPath: currentCommandPath,
                        platform: (_e = options.platform) !== null && _e !== void 0 ? _e : process.platform,
                        kimiInputSchemaProfileSelected: (registrationEnvironment === null || registrationEnvironment === void 0 ? void 0 : registrationEnvironment.ok) === true &&
                            registrationEnvironment.value.values.REA_MCP_INPUT_SCHEMA_PROFILE !==
                                undefined,
                    });
                    record(configuredStatus(effectiveClient, command, alignment === "unknown"
                        ? "unknown"
                        : activation === "enabled" &&
                            !packageVersionDrift &&
                            alignment === "aligned" &&
                            (parsed.dialect !== "dsh" ||
                                (0, DshCordisPatch_js_1.dshDocument)(parsed.document).ready) &&
                            policyBlock === undefined
                            ? "aligned"
                            : "stale", policyBlock !== null && policyBlock !== void 0 ? policyBlock : (packageVersionDrift
                        ? packageVersionRemediation(packageReference !== null && packageReference !== void 0 ? packageReference : "", client)
                        : alignment === "unknown"
                            ? unknownEntryPointRemediation()
                            : undefined), packageReference, (registrationEnvironment === null || registrationEnvironment === void 0 ? void 0 : registrationEnvironment.ok) === true
                        ? timeoutAdvisory(client, registration, registrationEnvironment.value.timeoutInputs)
                        : undefined), activation);
                    return [3 /*break*/, 7];
                case 6:
                    cause_1 = _f.sent();
                    record(unavailableStatus(client, isMissing(cause_1) ? "missing" : "invalid", selectedConfigPath));
                    return [3 /*break*/, 7];
                case 7:
                    _a++;
                    return [3 /*break*/, 1];
                case 8: return [2 /*return*/, inspections.sort(function (left, right) {
                        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.status.client, right.status.client);
                    })];
            }
        });
    });
};
exports.readClientRegistrationInspections = readClientRegistrationInspections;
var registrationActivation = function (registration, client, parsed) {
    return (client.format !== "grok" && registration.disabled === true) ||
        (registration.enabled === false &&
            !(0, ClientConfigurationDocument_js_1.clientServerForcedEnabled)(parsed, identity_js_1.PRODUCT_IDENTITY.mcpServerKey)) ||
        ((parsed.dialect === "zcode" || parsed.dialect === "zcode_fallback") &&
            registration.enable === false) ||
        (0, ClientConfigurationDocument_js_1.clientServerListedDisabled)(parsed, identity_js_1.PRODUCT_IDENTITY.mcpServerKey)
        ? "disabled"
        : "enabled";
};
var registrationAligned = function (_a) {
    var _b, _c, _d, _e, _f, _g;
    var registration = _a.registration, client = _a.client, currentCommandPath = _a.currentCommandPath, platform = _a.platform, kimiInputSchemaProfileSelected = _a.kimiInputSchemaProfileSelected;
    var command = __spreadArray([registration.command], registration.args, true);
    var identity = (0, ClientRegistrationIdentity_js_1.classifyClientRegistrationCommand)(command, currentCommandPath);
    if (identity === "unknown")
        return "unknown";
    if (identity === "foreign")
        return "stale";
    if (client.name === "grok_build" &&
        registration.startup_timeout_sec !==
            mcpStartupPolicy_js_1.MCP_STARTUP_POLICY.codexStartupTimeoutSeconds)
        return "stale";
    if (client.name === "codex" &&
        (registration.startup_timeout_sec === undefined ||
            registration.tool_timeout_sec === undefined))
        return "stale";
    if (client.name === "kimi" &&
        (registration.startupTimeoutMs === undefined ||
            registration.toolTimeoutMs === undefined))
        return "stale";
    if (client.name === "kimi" && !kimiInputSchemaProfileSelected)
        return "stale";
    if ((client.format === "kimi" ||
        client.format === "omp" ||
        client.format === "pi") &&
        registration.type !== undefined &&
        registration.type !== "stdio")
        return "stale";
    if (client.format === "vscode" && registration.type !== "stdio")
        return "stale";
    // A Harness registration only connects as the rea stdio server; another
    // server name or transport leaves the session without REA tools.
    if (client.format === "dsh" &&
        (registration.serverName !== "rea" || registration.transport !== "stdio"))
        return "stale";
    if (client.format === "copilot_cli" &&
        (registration.type !== "stdio" ||
            JSON.stringify(registration.tools) !== JSON.stringify(["*"])))
        return "stale";
    if (client.format === "commandcode" && registration.transport !== "stdio")
        return "stale";
    if (["npx", "bunx"].some(function (runner) {
        var expected = (0, ClientRegistrationIdentity_js_1.packageRunnerRegistrationCommand)(runner, platform);
        return (command.length === expected.length &&
            command.every(function (argument, index) { return argument === expected[index]; }));
    }))
        return "aligned";
    if (currentCommandPath !== undefined &&
        currentCommandPath.length > 0 &&
        command.length === 3 &&
        command[2] === "mcp" &&
        (0, node_path_1.isAbsolute)((_b = command[0]) !== null && _b !== void 0 ? _b : "") &&
        (0, node_path_1.isAbsolute)((_c = command[1]) !== null && _c !== void 0 ? _c : "") &&
        (0, node_path_1.resolve)((_d = command[0]) !== null && _d !== void 0 ? _d : "") === (0, node_path_1.resolve)(process.execPath) &&
        (0, node_path_1.resolve)((_e = command[1]) !== null && _e !== void 0 ? _e : "") === currentCommandPath)
        return "aligned";
    if (currentCommandPath !== undefined &&
        currentCommandPath.length > 0 &&
        command.length === 2 &&
        command[1] === "mcp" &&
        (0, node_path_1.isAbsolute)((_f = command[0]) !== null && _f !== void 0 ? _f : "") &&
        (0, node_path_1.resolve)((_g = command[0]) !== null && _g !== void 0 ? _g : "") === currentCommandPath)
        return "aligned";
    return "stale";
};
var parseRegistration = function (value, client) {
    if (client.format === "dsh")
        return registrationSchema
            .pick({ command: true, args: true, serverName: true, transport: true })
            .strip()
            .parse(value);
    if (client.format === "opencode") {
        var entry = zod_1.z
            .object({
            type: zod_1.z.literal("local"),
            command: zod_1.z.array(zod_1.z.string()).min(1),
            environment: zod_1.z.record(zod_1.z.string(), zod_1.z.string()).optional(),
        })
            .passthrough()
            .parse(value);
        var _a = entry.command, _b = _a[0], command = _b === void 0 ? "" : _b, args = _a.slice(1);
        return registrationSchema.parse(__assign(__assign({}, entry), { command: command, args: args }));
    }
    var registration = registrationSchema.parse(value);
    if (client.format === "kimi" &&
        registration.transport !== undefined &&
        registration.transport !== "stdio")
        throw new TypeError("Expected an stdio registration");
    if ((client.format === "vscode" || client.format === "copilot_cli") &&
        registration.type !== "stdio")
        throw new TypeError("Expected an stdio registration");
    if (client.format === "commandcode" && registration.transport !== "stdio")
        throw new TypeError("Expected an stdio registration");
    if ((client.format === "kimi" ||
        client.format === "omp" ||
        client.format === "pi") &&
        registration.type !== undefined &&
        registration.type !== "stdio")
        throw new TypeError("Expected an stdio registration");
    return registration;
};
/** A client that rewrites its file from memory must be quit before setup. */
var remediation = function (client) {
    var _a;
    if (client.quitBeforeSetup !== true)
        return "Run rea setup to refresh this registration, then restart the client.";
    var name = (_a = client.displayName) !== null && _a !== void 0 ? _a : client.name;
    return "Quit ".concat(name, " fully, run rea setup to refresh this registration, then start ").concat(name, " again. A running ").concat(name, " can rewrite its configuration from memory and drop the registration.");
};
var unknownEntryPointRemediation = function () {
    return "The existing registration was retained because its executable identity cannot be verified. Run the installed REA CLI or a supported package runner, then rerun rea doctor; no registration was changed.";
};
var configuredStatus = function (client, command, state, policyRemediation, packageReference, advisory) {
    return state === "aligned"
        ? __assign(__assign(__assign({ client: client.name, config_path: client.configPath, command: command }, (packageReference === undefined
            ? {}
            : { package_reference: packageReference })), { state: state, remediation: null }), (advisory === undefined ? {} : { advisory: advisory })) : __assign(__assign({ client: client.name, config_path: client.configPath, command: command }, (packageReference === undefined
        ? {}
        : { package_reference: packageReference })), { state: state, remediation: policyRemediation !== null && policyRemediation !== void 0 ? policyRemediation : remediation(client) });
};
var timeoutAdvisory = function (client, registration, timeoutInputs) {
    var toolTimeout = client.name === "kimi"
        ? registration.toolTimeoutMs
        : client.name === "codex"
            ? registration.tool_timeout_sec
            : undefined;
    if (toolTimeout === undefined)
        return undefined;
    var providerAllowance = (0, mcpStartupPolicy_js_1.mcpProviderDeadlineAllowanceMs)(timeoutInputs);
    var isKimi = client.name === "kimi";
    var toolTimeoutMs = isKimi ? toolTimeout : toolTimeout * 1000;
    if (toolTimeoutMs >= providerAllowance)
        return undefined;
    var setting = isKimi ? "toolTimeoutMs" : "tool_timeout_sec";
    var currentValue = isKimi
        ? "".concat(String(toolTimeout), " ms")
        : "".concat(String(toolTimeout), " seconds");
    var recommendedValue = isKimi
        ? "".concat(String((0, mcpStartupPolicy_js_1.recommendedMcpToolTimeoutMs)(timeoutInputs)), " ms")
        : "".concat(String((0, mcpStartupPolicy_js_1.recommendedMcpToolTimeoutSeconds)(timeoutInputs)), " seconds");
    var headroom = isKimi
        ? "".concat(String(mcpStartupPolicy_js_1.MCP_STARTUP_POLICY.toolOperationHeadroomMs), " ms")
        : "".concat(String(mcpStartupPolicy_js_1.MCP_STARTUP_POLICY.toolOperationHeadroomMs / 1000), " seconds");
    return "The configured ".concat(setting, " (").concat(currentValue, ") is shorter than REA's known provider allowance (").concat(String(providerAllowance), " ms), so provider startup or an upstream request may exceed this client deadline. REA recommends ").concat(setting, " = ").concat(recommendedValue, " to cover that allowance plus ").concat(headroom, " of operation headroom; this additional headroom is a recommendation, not a guarantee for every analysis.");
};
var exactRegisteredPackageVersion = function (packageReference) {
    if (packageReference === undefined)
        return undefined;
    var prefix = "".concat(identity_js_1.PRODUCT_IDENTITY.packageName, "@");
    if (!packageReference.startsWith(prefix))
        return undefined;
    var version = packageReference.slice(prefix.length);
    return (0, semver_1.valid)(version) === version ? version : undefined;
};
var packageVersionRemediation = function (packageReference, client) {
    return "This registration requests ".concat(packageReference, ", while the current REA CLI package is ").concat(identity_js_1.PRODUCT_IDENTITY.packageVersion, ". REA does not resolve package-runner requests during doctor; update the registration with rea setup --client ").concat(client.name, ", then restart the client.");
};
var unavailableStatus = function (client, state, configPath) {
    if (configPath === void 0) { configPath = client.configPath; }
    return ({
        client: client.name,
        config_path: configPath,
        command: [],
        state: state,
        remediation: remediation(client),
    });
};
var clientEvidencePresent = function (client) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, _a, path;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _i = 0, _a = (0, SupportedClients_js_1.clientEvidencePaths)(client);
                _b.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                path = _a[_i];
                return [4 /*yield*/, exists(path)];
            case 2:
                if (_b.sent())
                    return [2 /*return*/, true];
                _b.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, false];
        }
    });
}); };
var exists = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (path === undefined)
                    return [2 /*return*/, false];
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, promises_1.access)(path)];
            case 2:
                _a.sent();
                return [2 /*return*/, true];
            case 3:
                cause_2 = _a.sent();
                // best-effort cleanup: optional registration probing; absence means unregistered.
                void cause_2;
                return [2 /*return*/, false];
            case 4: return [2 /*return*/];
        }
    });
}); };
var isMissing = function (cause) {
    return cause instanceof Error && "code" in cause && cause.code === "ENOENT";
};
