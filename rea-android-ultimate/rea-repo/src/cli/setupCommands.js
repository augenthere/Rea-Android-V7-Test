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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSetupCommands = void 0;
var commandCancellation_js_1 = require("./commandCancellation.js");
var incur_1 = require("incur");
var DoctorProviderIds_js_1 = require("../application/DoctorProviderIds.js");
var SetupTypes_js_1 = require("../application/SetupTypes.js");
var UninstallFailure_js_1 = require("../application/UninstallFailure.js");
var homeDirectory_js_1 = require("../config/homeDirectory.js");
var UpdateFailure_js_1 = require("../application/UpdateFailure.js");
var interactiveSetup_js_1 = require("./interactiveSetup.js");
var identity_js_1 = require("../identity.js");
var cliLogging_js_1 = require("../cliLogging.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var SupportedClients_js_1 = require("../application/SupportedClients.js");
var supportedClientIds = SupportedClients_js_1.SUPPORTED_CLIENT_DEFINITIONS.map(function (_a) {
    var name = _a.name;
    return name;
});
var supportedClientSchema = incur_1.z
    .string()
    .refine(function (candidate) { return supportedClientIds.some(function (name) { return name === candidate; }); }, "Unsupported agent integration");
var skillClientSchema = incur_1.z.union([incur_1.z.literal("shared"), supportedClientSchema]);
/** Register setup, doctor, uninstall, and update CLI commands. */
var registerSetupCommands = function (cli, logger, environment) {
    registerSetupCommand(cli, logger, environment);
    registerDoctorCommand(cli, logger, environment);
    registerMaintenanceCommands(cli, logger, environment);
};
exports.registerSetupCommands = registerSetupCommands;
var registerSetupCommand = function (cli, logger, environment) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.setup, {
        description: "Configure agent integrations and optional analysis providers",
        outputPolicy: "agent-only",
        options: incur_1.z.object({
            yes: incur_1.z
                .boolean()
                .default(false)
                .describe("Approve user-owned setup actions without prompting"),
            installHopper: incur_1.z
                .boolean()
                .default(false)
                .describe("Also approve Hopper installation with --yes"),
            client: incur_1.z
                .array(supportedClientSchema)
                .default([])
                .describe("Agent integration to configure; repeat for multiple agents"),
            skillClient: incur_1.z
                .array(skillClientSchema)
                .default([])
                .describe("Existing client skill destination to update; repeatable"),
            allDetected: incur_1.z
                .boolean()
                .default(false)
                .describe("Configure every detected supported agent"),
            skill: incur_1.z
                .boolean()
                .optional()
                .describe("Override the bundled skill included with agent integrations"),
            dryRun: incur_1.z
                .boolean()
                .default(false)
                .describe("Print the resolved plan without applying it"),
            accessible: incur_1.z
                .boolean()
                .default(false)
                .describe("Use sequential accessible setup prompts"),
        }),
        alias: { yes: "y" },
        run: function (_a) {
            var options = _a.options, formatExplicit = _a.formatExplicit;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.setup, function () { return runSetupCommand({ options: options, formatExplicit: formatExplicit }, environment); }, SetupTypes_js_1.isSetupFailure);
        },
    });
};
var registerDoctorCommand = function (cli, logger, environment) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.doctor, {
        description: "Check whether REA is ready",
        options: incur_1.z.object({
            target: incur_1.z.string().optional().describe("Optional app path to check"),
            client: incur_1.z
                .array(supportedClientSchema)
                .default([])
                .describe("Agent registration whose readiness is required; repeatable"),
            provider: incur_1.z
                .array(incur_1.z.enum(DoctorProviderIds_js_1.DOCTOR_PROVIDER_IDS))
                .default([])
                .describe("Deep-analysis provider whose readiness is required"),
            skill: incur_1.z
                .boolean()
                .optional()
                .describe("Require the installed REA skill identity to be aligned"),
        }),
        run: function (_a) {
            var options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "doctor", function () {
                return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) { return __awaiter(void 0, void 0, void 0, function () {
                    var _a, runDoctorOwned, createSystemDoctorHost;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0: return [4 /*yield*/, Promise.all([
                                    Promise.resolve().then(function () { return require("../application/Doctor.js"); }),
                                    Promise.resolve().then(function () { return require("../doctorRuntime.js"); }),
                                ])];
                            case 1:
                                _a = _b.sent(), runDoctorOwned = _a[0].runDoctorOwned, createSystemDoctorHost = _a[1].createSystemDoctorHost;
                                return [2 /*return*/, runDoctorOwned(options.target, createSystemDoctorHost(environment, signal), doctorScope(options))];
                        }
                    });
                }); });
            });
        },
    });
};
var registerMaintenanceCommands = function (cli, logger, environment) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.uninstall, {
        description: "Remove REA-owned agent configuration and skill files",
        options: incur_1.z.object({
            purgeData: incur_1.z
                .boolean()
                .default(false)
                .describe("Also remove REA caches and state"),
        }),
        run: function (_a) {
            var options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "uninstall", function () { return __awaiter(void 0, void 0, void 0, function () {
                var _a, runUninstall, systemUninstallHost;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/Uninstall.js"); })];
                        case 1:
                            _a = _b.sent(), runUninstall = _a.runUninstall, systemUninstallHost = _a.systemUninstallHost;
                            return [2 /*return*/, runUninstall(options.purgeData, systemUninstallHost((0, homeDirectory_js_1.homeDirectoryFromEnvironment)(environment, process.platform), undefined, environment))];
                    }
                });
            }); }, UninstallFailure_js_1.isUninstallFailure);
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.update, {
        description: "Update this REA installation and verify the installed release",
        run: function (_a) {
            var formatExplicit = _a.formatExplicit;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.update, function () { return __awaiter(void 0, void 0, void 0, function () {
                var _a, runUpdate, systemUpdateHost;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0: return [4 /*yield*/, Promise.all([
                                Promise.resolve().then(function () { return require("../application/Update.js"); }),
                                Promise.resolve().then(function () { return require("../application/UpdateRuntime.js"); }),
                            ])];
                        case 1:
                            _a = _b.sent(), runUpdate = _a[0].runUpdate, systemUpdateHost = _a[1].systemUpdateHost;
                            return [2 /*return*/, runUpdate(identity_js_1.PRODUCT_IDENTITY.packageVersion, systemUpdateHost(undefined, undefined, environment), formatExplicit ? "structured" : "human")];
                    }
                });
            }); }, UpdateFailure_js_1.isUpdateFailure);
        },
    });
};
var runSetupCommand = function (input, environment) { return __awaiter(void 0, void 0, void 0, function () {
    var options, interactive, hasExplicitScope, _a, runSetup, systemSetupHost, createSystemDoctorHost, result;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                options = input.options;
                interactive = setupIsInteractive(options, input.formatExplicit);
                hasExplicitScope = setupHasExplicitScope(options);
                return [4 /*yield*/, Promise.all([
                        Promise.resolve().then(function () { return require("../application/Setup.js"); }),
                        Promise.resolve().then(function () { return require("../application/SetupHost.js"); }),
                        Promise.resolve().then(function () { return require("../doctorRuntime.js"); }),
                    ])];
            case 1:
                _a = _b.sent(), runSetup = _a[0].runSetup, systemSetupHost = _a[1].systemSetupHost, createSystemDoctorHost = _a[2].createSystemDoctorHost;
                return [4 /*yield*/, runSetup(setupRunOptions(input, interactive, hasExplicitScope), systemSetupHost(createSystemDoctorHost(environment), environment), interactive
                        ? function (actions, context) {
                            return (0, interactiveSetup_js_1.confirmInteractiveSetup)(actions, options.accessible, context);
                        }
                        : undefined)];
            case 2:
                result = _b.sent();
                if (interactive)
                    (0, interactiveSetup_js_1.renderInteractiveSetupResult)(result, environment);
                else if (options.dryRun &&
                    !input.formatExplicit &&
                    hasInteractiveTerminal()) {
                    if (result.status === "planned")
                        (0, interactiveSetup_js_1.renderSetupDryRun)(result.plannedActions);
                    else
                        (0, interactiveSetup_js_1.renderInteractiveSetupResult)(result, environment);
                }
                return [2 /*return*/, result];
        }
    });
}); };
var setupRunOptions = function (input, interactive, hasExplicitScope) {
    var _a, _b;
    var options = input.options;
    var agentIntegrationSelected = options.allDetected ||
        options.client.length > 0 ||
        options.skillClient.length > 0;
    var hasSelectedClients = hasExplicitScope &&
        !options.allDetected &&
        (options.client.length > 0 || options.skillClient.length > 0);
    return __assign(__assign(__assign(__assign(__assign({ approved: options.yes && !options.dryRun, installHopper: options.installHopper, structured: input.formatExplicit || options.dryRun, dryRun: options.dryRun, allDetectedClients: options.allDetected, proposeHopper: interactive || options.installHopper }, (hasSelectedClients ? { clientIds: options.client } : {})), (options.skillClient.length > 0
        ? { skillClientIds: options.skillClient }
        : {})), (hasExplicitScope
        ? { installSkill: (_a = options.skill) !== null && _a !== void 0 ? _a : agentIntegrationSelected }
        : {})), (interactive ? { onProgress: interactiveSetup_js_1.renderSetupProgress } : {})), (hasSelectedClients
        ? {
            readinessScope: __assign(__assign({ clients: options.client }, (options.skillClient.length > 0
                ? { skillClients: options.skillClient }
                : {})), { providers: options.installHopper ? ["hopper"] : [], skill: (_b = options.skill) !== null && _b !== void 0 ? _b : agentIntegrationSelected }),
        }
        : {}));
};
var setupIsInteractive = function (options, formatExplicit) {
    return !options.yes &&
        !options.dryRun &&
        !formatExplicit &&
        hasInteractiveTerminal();
};
var hasInteractiveTerminal = function () {
    return process.stdin.isTTY === true &&
        process.stdout.isTTY === true &&
        process.stderr.isTTY === true;
};
var setupHasExplicitScope = function (options) {
    return options.allDetected ||
        options.client.length > 0 ||
        options.skillClient.length > 0 ||
        options.skill !== undefined ||
        options.installHopper;
};
var doctorScope = function (options) {
    return options.client.length === 0 &&
        options.provider.length === 0 &&
        options.skill === undefined
        ? undefined
        : {
            clients: options.client,
            providers: options.provider,
            skill: options.skill === true,
        };
};
