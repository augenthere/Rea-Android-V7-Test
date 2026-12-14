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
exports.detectClients = exports.systemSetupHost = exports.hostRemediation = exports.filterClientsNeedingConfigure = exports.setupRegistrationCommand = void 0;
var promises_1 = require("node:fs/promises");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var ClientRegistrationIdentity_js_1 = require("./ClientRegistrationIdentity.js");
var runtimeVersion_js_1 = require("../domain/runtimeVersion.js");
var Doctor_js_1 = require("./Doctor.js");
var LinuxHopper_js_1 = require("./LinuxHopper.js");
var MacHopper_js_1 = require("./MacHopper.js");
var LinuxHopperPublisher_js_1 = require("./LinuxHopperPublisher.js");
var SupportedClients_js_1 = require("./SupportedClients.js");
var SetupSkill_js_1 = require("./SetupSkill.js");
var SetupClientConfiguration_js_1 = require("./SetupClientConfiguration.js");
var SetupClients_js_1 = require("./SetupClients.js");
var SetupInstallFailure_js_1 = require("./SetupInstallFailure.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
var SetupRegistrationEnvironment_js_1 = require("./SetupRegistrationEnvironment.js");
var MsixPackageStorage_js_1 = require("./MsixPackageStorage.js");
var CurrentEntrypointPath_js_1 = require("../process/CurrentEntrypointPath.js");
var providerSelection_js_1 = require("../contracts/providerSelection.js");
/** Resolve the executable and arguments used in a managed MCP registration. */
var setupRegistrationCommand = function (platform, packageRunner, entrypointPath) {
    if (packageRunner !== undefined)
        return (0, ClientRegistrationIdentity_js_1.packageRunnerRegistrationCommand)(packageRunner, platform);
    if (entrypointPath === undefined || entrypointPath.length === 0)
        return [];
    return platform === "win32"
        ? [process.execPath, entrypointPath, "mcp"]
        : [entrypointPath, "mcp"];
};
exports.setupRegistrationCommand = setupRegistrationCommand;
/**
 * The launcher setup registers, and why it must not be registered when it
 * exists only inside one MSIX package's private storage.
 */
var setupRegistration = function (platform, homeDirectory, environment) {
    var registrationCommand = (0, exports.setupRegistrationCommand)(platform, (0, ClientRegistrationIdentity_js_1.invokingPackageRunner)(environment, platform), CurrentEntrypointPath_js_1.CURRENT_ENTRYPOINT_PATH);
    var registrationCommandBlocker = registrationCommand.length === 0
        ? "REA could not determine the current executable entrypoint. Run setup through the installed REA CLI or a supported package runner before configuring clients."
        : platform === "win32"
            ? (0, MsixPackageStorage_js_1.packagePrivateLauncherBlocker)(registrationCommand, (0, MsixPackageStorage_js_1.msixPackagesDirectory)(homeDirectory, environment))
            : undefined;
    return registrationCommandBlocker === undefined
        ? { registrationCommand: registrationCommand }
        : { registrationCommand: registrationCommand, registrationCommandBlocker: registrationCommandBlocker };
};
var filterClientsNeedingConfigure = function (host, detectedClients, providerEnvironment, command) { return __awaiter(void 0, void 0, void 0, function () {
    var needs;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, Promise.all(detectedClients.map(function (client) {
                    return host.clientNeedsConfigure(client, providerEnvironment, command);
                }))];
            case 1:
                needs = _a.sent();
                return [2 /*return*/, detectedClients.filter(function (_, index) { return needs[index]; })];
        }
    });
}); };
exports.filterClientsNeedingConfigure = filterClientsNeedingConfigure;
var hostRemediation = function (host, installHopper) { return __awaiter(void 0, void 0, void 0, function () {
    var version;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!(0, runtimeVersion_js_1.supportsNodeVersion)(host.nodeVersion))
                    return [2 /*return*/, "Install ".concat(runtimeVersion_js_1.SUPPORTED_NODE_VERSION_PROSE, " and rerun setup.")];
                if (!installHopper)
                    return [2 /*return*/, undefined];
                if (host.platform !== "darwin" && host.platform !== "linux")
                    return [2 /*return*/, "REA supports Hopper on macOS and selected 64-bit Linux distributions."];
                if (!(host.platform === "darwin")) return [3 /*break*/, 2];
                return [4 /*yield*/, host.macosVersion()];
            case 1:
                version = _b.sent();
                return [2 /*return*/, version === undefined || major(version) < 12
                        ? "Upgrade to macOS 12 or newer."
                        : undefined];
            case 2: return [4 /*yield*/, host.linuxDistribution()];
            case 3:
                if (((_a = (_b.sent())) === null || _a === void 0 ? void 0 : _a.hopperSetupSupported) === true)
                    return [2 /*return*/, undefined];
                return [2 /*return*/, "Automated Hopper setup supports Ubuntu 24.04+, Fedora 41+, Nobara 44+, 64-bit Arch Linux, CachyOS, and Omarchy; configure an existing supported provider instead."];
        }
    });
}); };
exports.hostRemediation = hostRemediation;
/** Production setup effects for Hopper, agent configuration, and the canonical skill directory. */
var systemSetupHost = function (selectedDoctorHost, environment) {
    if (selectedDoctorHost === void 0) { selectedDoctorHost = undefined; }
    if (environment === void 0) { environment = process.env; }
    var doctorHost = selectedDoctorHost !== null && selectedDoctorHost !== void 0 ? selectedDoctorHost : (0, Doctor_js_1.systemDoctorHost)({ environment: environment });
    var platform = doctorHost.platform;
    var homeDirectory = doctorHost.homeDirectory;
    var macHopperHost = platform === "darwin"
        ? (0, MacHopper_js_1.systemMacHopperInstallHost)(homeDirectory, environment)
        : undefined;
    var resources = new ArtifactResourceScope_js_1.ArtifactResourceScope();
    var linuxHopperHost = (0, LinuxHopper_js_1.systemLinuxHopperInstallHost)(environment);
    var pendingLinuxHopperCleanup = new LinuxHopper_js_1.LinuxHopperTemporaryCleanupOwner();
    return __assign(__assign(__assign(__assign(__assign(__assign({ platform: platform, homeDirectory: homeDirectory }, (platform === "linux"
        ? {
            linuxHopperReleaseCache: (0, LinuxHopperPublisher_js_1.linuxHopperReleaseCacheDirectory)(environment),
        }
        : {})), { skillDestinations: function (clientIds) {
            return (0, SetupSkill_js_1.skillDestinations)(homeDirectory, clientIds, environment, platform);
        } }), setupRegistration(platform, homeDirectory, environment)), { nodeVersion: process.versions.node, macosVersion: function () { return doctorHost.macosVersion(); }, linuxDistribution: LinuxHopper_js_1.readLinuxDistribution, close: function () {
            return closeSetupResources(resources, macHopperHost, doctorHost, function () {
                return closeLinuxHopperInstallHost(linuxHopperHost, pendingLinuxHopperCleanup);
            });
        }, initialSetupState: function (scope) { return __awaiter(void 0, void 0, void 0, function () {
            var diagnosis, providerEnvironment, requestedProvider;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0: return [4 /*yield*/, (0, Doctor_js_1.runDoctor)(undefined, doctorHost, scope)];
                    case 1:
                        diagnosis = _d.sent();
                        providerEnvironment = __assign(__assign(__assign(__assign({}, (0, SetupRegistrationEnvironment_js_1.providerRegistrationEnvironment)((_a = diagnosis.providerInspections) !== null && _a !== void 0 ? _a : [])), (_b = doctorHost.providerRegistrationEnvironment) === null || _b === void 0 ? void 0 : _b.call(doctorHost)), (0, SetupRegistrationEnvironment_js_1.explicitSetupRegistrationEnvironment)(environment)), (diagnosis.hopperPath === undefined
                            ? {}
                            : { HOPPER_LAUNCHER_PATH: diagnosis.hopperPath }));
                        requestedProvider = providerSelection_js_1.analysisProviderSelectorSchema.safeParse(environment.REA_ANALYSIS_PROVIDER);
                        return [2 /*return*/, __assign(__assign(__assign({}, (diagnosis.hopperPath === undefined
                                ? {}
                                : { hopperPath: diagnosis.hopperPath })), (typeof environment.HOPPER_LAUNCHER_PATH === "string" &&
                                environment.HOPPER_LAUNCHER_PATH.trim() !== "" &&
                                diagnosis.hopperPath === environment.HOPPER_LAUNCHER_PATH
                                ? { hopperLauncherConfigured: true }
                                : {})), { providerConfigured: diagnosis.hopperPath !== undefined ||
                                    ((_c = diagnosis.providerInspections) === null || _c === void 0 ? void 0 : _c.some(function (_a) {
                                        var configured = _a.configured;
                                        return configured;
                                    })) === true ||
                                    providerEnvironment.REA_JEB_MCP_URL !== undefined ||
                                    (requestedProvider.success && requestedProvider.data !== "auto"), providerEnvironment: providerEnvironment, doctor: diagnosis })];
                }
            });
        }); }, installHopper: function (replaceExisting) { return __awaiter(void 0, void 0, void 0, function () {
            var result_1, failure_1, result, failure, diagnostic;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(platform === "linux")) return [3 /*break*/, 2];
                        return [4 /*yield*/, (0, LinuxHopper_js_1.installLinuxHopper)(linuxHopperHost)];
                    case 1:
                        result_1 = _a.sent();
                        if (result_1.cleanupFailure !== undefined)
                            pendingLinuxHopperCleanup.retain(result_1.cleanupFailure);
                        if (result_1.status === "installed")
                            return [2 /*return*/, { status: "installed", launcherPath: result_1.launcherPath }];
                        failure_1 = (0, SetupInstallFailure_js_1.setupInstallFailure)(result_1.reason, result_1.packageFailure, "linux");
                        return [2 /*return*/, result_1.verificationFailure !== undefined
                                ? __assign(__assign({}, failure_1), { remediation: "".concat(result_1.verificationFailure.message, " ").concat(failure_1.remediation) }) : failure_1];
                    case 2:
                        if (macHopperHost === undefined)
                            return [2 /*return*/, (0, SetupInstallFailure_js_1.setupInstallFailure)("unsupported_host")];
                        return [4 /*yield*/, (0, MacHopper_js_1.installMacHopper)({ replaceExisting: replaceExisting }, macHopperHost)];
                    case 3:
                        result = _a.sent();
                        if (result.status === "installed")
                            return [2 /*return*/, __assign(__assign({ status: "installed", launcherPath: result.launcherPath }, (result.openFailure === undefined
                                    ? {}
                                    : {
                                        warning: "Hopper was installed, but macOS could not open it: ".concat(result.openFailure, ". Open ").concat(result.launcherPath, " manually to complete first-run setup."),
                                    })), (result.cleanupFailure === undefined
                                    ? {}
                                    : { cleanupFailure: result.cleanupFailure }))];
                        failure = (0, SetupInstallFailure_js_1.setupInstallFailure)(result.reason);
                        diagnostic = setupInstallerDiagnostic(result.diagnostic);
                        return [2 /*return*/, __assign(__assign({}, failure), { remediation: __spreadArray(__spreadArray([
                                    failure.remediation
                                ], (diagnostic === undefined
                                    ? []
                                    : ["Installer detail: ".concat(diagnostic)]), true), (result.cleanupFailure === undefined
                                    ? []
                                    : [result.cleanupFailure]), true).join(" ") })];
                }
            });
        }); }, detectedClients: function () { return (0, exports.detectClients)(homeDirectory, platform, environment); }, supportedClients: function () {
            return Promise.resolve((0, SupportedClients_js_1.supportedClients)(homeDirectory, platform, environment));
        } }), clientConfigurationOperations(resources, doctorHost.resolveProviderRequestBudget)), { skillNeedsInstall: function (clientIds) {
            return (0, SetupSkill_js_1.canonicalSkillNeedsInstall)(homeDirectory, clientIds, environment, platform, resources);
        }, validateSkillDirectories: function (clientIds) {
            return (0, SetupSkill_js_1.validateCanonicalSkillDirectories)(homeDirectory, clientIds, environment, platform);
        }, installSkill: function (clientIds) {
            return (0, SetupSkill_js_1.installCanonicalSkill)(homeDirectory, clientIds, environment, platform, undefined, resources);
        }, doctor: function (scope) { return (0, Doctor_js_1.runDoctor)(undefined, doctorHost, scope); } });
};
exports.systemSetupHost = systemSetupHost;
var setupInstallerDiagnostic = function (value) {
    if (value === undefined)
        return undefined;
    var normalized = value
        .replace(/\u001b(?:\[[0-9;?]*[ -/]*[@-~]|\([0-9A-Za-z]|[@-Z\\^_])/gu, "")
        .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/gu, "")
        .replace(/\s+/gu, " ")
        .trim();
    if (normalized === "")
        return undefined;
    return normalized.length <= 400
        ? normalized
        : "".concat(normalized.slice(0, 397).trimEnd(), "...");
};
var clientConfigurationOperations = function (resources, resolveProviderRequestBudget) { return ({
    configureClient: function (client, providerEnvironment, command) {
        return runClientConfigurationOperation(resources, function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, client.format === "unsupported"
                        ? { status: "skipped" }
                        : (0, SetupClientConfiguration_js_1.configureClientConfiguration)(client, providerEnvironment, command, resolveProviderRequestBudget)];
            });
        }); });
    },
    clientNeedsConfigure: function (client, providerEnvironment, command) {
        return runClientConfigurationOperation(resources, function () { return __awaiter(void 0, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(client.format === "unsupported")) return [3 /*break*/, 1];
                        _a = false;
                        return [3 /*break*/, 3];
                    case 1: return [4 /*yield*/, (0, SetupClientConfiguration_js_1.clientConfigurationAligned)(client, providerEnvironment, command, resolveProviderRequestBudget)];
                    case 2:
                        _a = !(_b.sent());
                        _b.label = 3;
                    case 3: return [2 /*return*/, _a];
                }
            });
        }); });
    },
    inspectClientConfiguration: function (client, providerEnvironment, command) {
        return runClientConfigurationOperation(resources, function () {
            return (0, SetupClientConfiguration_js_1.inspectClientConfiguration)(client, providerEnvironment, command, resolveProviderRequestBudget);
        });
    },
}); };
var closeSetupResources = function (resources, macHopperHost, doctorHost, retryLinuxHopperCleanup) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, resourceCleanup, hopperCleanup, doctorCleanup, linuxCleanup, failures;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, Promise.allSettled([
                    resources.close(),
                    Promise.resolve().then(function () { return macHopperHost === null || macHopperHost === void 0 ? void 0 : macHopperHost.close(); }),
                    Promise.resolve().then(function () { var _a; return (_a = doctorHost.close) === null || _a === void 0 ? void 0 : _a.call(doctorHost); }),
                    retryLinuxHopperCleanup(),
                ])];
            case 1:
                _a = _b.sent(), resourceCleanup = _a[0], hopperCleanup = _a[1], doctorCleanup = _a[2], linuxCleanup = _a[3];
                failures = [];
                if (hopperCleanup.status === "rejected")
                    failures.push("Hopper host cleanup failed: ".concat(errorMessage(hopperCleanup.reason)));
                else if (hopperCleanup.value !== undefined)
                    failures.push(hopperCleanup.value);
                if (doctorCleanup.status === "rejected")
                    failures.push("Doctor host cleanup failed: ".concat(errorMessage(doctorCleanup.reason)));
                else if (doctorCleanup.value !== undefined)
                    failures.push(doctorCleanup.value);
                if (linuxCleanup.status === "rejected")
                    failures.push("Linux Hopper cleanup retry failed: ".concat(errorMessage(linuxCleanup.reason)));
                else if (linuxCleanup.value !== undefined)
                    failures.push(linuxCleanup.value);
                if (resourceCleanup.status === "rejected")
                    failures.push(errorMessage(resourceCleanup.reason));
                return [2 /*return*/, failures.length === 0 ? undefined : failures.join("; ")];
        }
    });
}); };
var runClientConfigurationOperation = function (resources, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, resources.run(function () { return __awaiter(void 0, void 0, void 0, function () {
                        var cause_2, cleanup, primary, rollbackMessage;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    _a.trys.push([0, 2, , 4]);
                                    return [4 /*yield*/, operation()];
                                case 1: return [2 /*return*/, _a.sent()];
                                case 2:
                                    cause_2 = _a.sent();
                                    if (!(cause_2 instanceof RegularFileRead_js_1.RegularFileCleanupFailure))
                                        throw cause_2;
                                    return [4 /*yield*/, (0, RegularFileRead_js_1.retryRegularFileCleanup)(cause_2, resources)];
                                case 3:
                                    cleanup = _a.sent();
                                    primary = cleanup.outcome.kind === "failed"
                                        ? cleanup.outcome.cause
                                        : cause_2.cleanupCause;
                                    rollbackMessage = cause_2 instanceof SetupClientConfiguration_js_1.ClientConfigurationCleanupRollbackFailure
                                        ? " ".concat((0, SetupClients_js_1.failedConfigurationMessage)(cause_2.configurationFailure))
                                        : "";
                                    throw configurationCleanupError("Could not safely access client configuration at ".concat(cause_2.path, ": ").concat(errorMessage(primary), ".").concat(rollbackMessage), cause_2, cleanup.cleanup);
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_1 = _a.sent();
                if (cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                    throw configurationCleanupError(cause_1.message, cause_1, cause_1.cleanup);
                throw cause_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
var configurationCleanupError = function (message, cause, cleanup) {
    return new configurationErrors_js_1.ConfigurationError(message, __assign({ cause: cause, settings: [{ setting: "client configuration", constraint: message }] }, (cleanup === undefined ? {} : { cleanup: cleanup })));
};
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
var closeLinuxHopperInstallHost = function (host, temporaryOwner) { return __awaiter(void 0, void 0, void 0, function () {
    var reasons, temporary, cause_3;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                reasons = [];
                return [4 /*yield*/, temporaryOwner.retry(host.cleanup)];
            case 1:
                temporary = _b.sent();
                if (temporary !== undefined)
                    reasons.push(temporary);
                _b.label = 2;
            case 2:
                _b.trys.push([2, 4, , 5]);
                return [4 /*yield*/, ((_a = host.close) === null || _a === void 0 ? void 0 : _a.call(host))];
            case 3:
                _b.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_3 = _b.sent();
                reasons.push("Linux Hopper publisher cleanup failed: ".concat(errorMessage(cause_3)));
                return [3 /*break*/, 5];
            case 5: return [2 /*return*/, reasons.length === 0 ? undefined : reasons.join("; ")];
        }
    });
}); };
/** Detect supported agents from their config files or stable installation markers. */
var detectClients = function (home_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([home_1], args_1, true), void 0, function (home, platform, environment) {
        var detected, _a, _b, candidate;
        if (platform === void 0) { platform = process.platform; }
        if (environment === void 0) { environment = process.env; }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    detected = [];
                    _a = 0, _b = (0, SupportedClients_js_1.supportedClients)(home, platform, environment);
                    _c.label = 1;
                case 1:
                    if (!(_a < _b.length)) return [3 /*break*/, 4];
                    candidate = _b[_a];
                    if (candidate.configPathError !== undefined)
                        return [3 /*break*/, 3];
                    return [4 /*yield*/, clientEvidencePresent(candidate)];
                case 2:
                    if (_c.sent())
                        detected.push(candidate);
                    _c.label = 3;
                case 3:
                    _a++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/, detected];
            }
        });
    });
};
exports.detectClients = detectClients;
var major = function (version) { var _a; return Number.parseInt((_a = version.split(".")[0]) !== null && _a !== void 0 ? _a : "0", 10); };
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
    var cause_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.access)(path)];
            case 1:
                _a.sent();
                return [2 /*return*/, true];
            case 2:
                cause_4 = _a.sent();
                // best-effort cleanup: optional host probing; absence means unavailable.
                void cause_4;
                return [2 /*return*/, false];
            case 3: return [2 /*return*/];
        }
    });
}); };
