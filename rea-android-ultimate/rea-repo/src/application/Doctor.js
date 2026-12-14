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
exports.systemDoctorHost = exports.runDoctorOwned = exports.runDoctor = void 0;
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var SharedStartupAttempt_js_1 = require("../process/SharedStartupAttempt.js");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var homeDirectory_js_1 = require("../config/homeDirectory.js");
var node_path_1 = require("node:path");
var analysisErrorPresentation_js_1 = require("../domain/analysisErrorPresentation.js");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var BinaryTargetResolver_js_1 = require("./BinaryTargetResolver.js");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var runtimeVersion_js_1 = require("../domain/runtimeVersion.js");
var homebrew_js_1 = require("./homebrew.js");
var MacHopperPaths_js_1 = require("./MacHopperPaths.js");
var LinuxHopper_js_1 = require("./LinuxHopper.js");
var SetupSkill_js_1 = require("./SetupSkill.js");
var catalogIdentity_js_1 = require("../catalogIdentity.js");
var identity_js_1 = require("../identity.js");
var ClientRegistrationStatus_js_1 = require("./ClientRegistrationStatus.js");
var DoctorDiagnostics_js_1 = require("./DoctorDiagnostics.js");
var DoctorScope_js_1 = require("./DoctorScope.js");
/**
 * Check requirements and an optional target without mutating the host.
 * Every failed check includes remediation suitable for either the one-shot CLI
 * or an agent consuming the structured result.
 */
var runDoctor = function (target, selectedHost, requestedScope) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, selectedHost === undefined
                ? (0, exports.runDoctorOwned)(target, (0, exports.systemDoctorHost)(), requestedScope)
                : inspectDoctor(target, selectedHost, requestedScope)];
    });
}); };
exports.runDoctor = runDoctor;
/** Inspect with a host whose lifetime belongs to this operation. */
var runDoctorOwned = function (target, host, requestedScope) { return __awaiter(void 0, void 0, void 0, function () {
    var report, cause_1, cleanup_1, cleanupError, cleanup;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 4]);
                return [4 /*yield*/, inspectDoctor(target, host, requestedScope)];
            case 1:
                report = _b.sent();
                return [3 /*break*/, 4];
            case 2:
                cause_1 = _b.sent();
                return [4 /*yield*/, closeDoctorHost(host)];
            case 3:
                cleanup_1 = _b.sent();
                if (cleanup_1 !== undefined && cause_1 instanceof analysisErrorBase_js_1.AnalysisError) {
                    cleanupError = typeof cleanup_1 === "string"
                        ? new providerCleanupError_js_1.ProviderCleanupError("rea", [], { reason: cleanup_1 }, { operation: "doctor" })
                        : cleanup_1;
                    throw (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(cause_1, cleanupError, "doctor").bindCleanupDependencies([cause_1, cleanupError]);
                }
                if (cleanup_1 !== undefined)
                    throw new AggregateError([cause_1, typeof cleanup_1 === "string" ? new Error(cleanup_1) : cleanup_1], "Doctor failed and its resource cleanup remains incomplete.", { cause: cause_1 });
                throw cause_1;
            case 4: return [4 /*yield*/, closeDoctorHost(host)];
            case 5:
                cleanup = _b.sent();
                if (cleanup === undefined && report.healthy && ((_a = host.signal) === null || _a === void 0 ? void 0 : _a.aborted))
                    throw new analysisErrorCore_js_1.AnalysisCancelledError("doctor", {
                        cause: host.signal.reason,
                        diagnostics: { doctor_report: jsonValue_js_1.jsonValueSchema.parse(report) },
                    });
                return [2 /*return*/, cleanup === undefined
                        ? report
                        : doctorReportWithCleanup(report, cleanup)];
        }
    });
}); };
exports.runDoctorOwned = runDoctorOwned;
var inspectDoctor = function (target, host, requestedScope) { return __awaiter(void 0, void 0, void 0, function () {
    var scope, _a, diagnosticChecks, hopperPath, providerInspections, identity, checks, providers, environmentHealthy, scoped;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if ((_b = host.signal) === null || _b === void 0 ? void 0 : _b.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError("doctor", { cause: host.signal.reason });
                scope = (0, DoctorScope_js_1.normalizeDoctorScope)(requestedScope, target);
                return [4 /*yield*/, (0, DoctorDiagnostics_js_1.collectDoctorDiagnostics)(target, host)];
            case 1:
                _a = _c.sent(), diagnosticChecks = _a.checks, hopperPath = _a.hopperPath, providerInspections = _a.providerInspections;
                return [4 /*yield*/, collectDoctorIdentity(host, scope)];
            case 2:
                identity = _c.sent();
                checks = __spreadArray(__spreadArray(__spreadArray([], diagnosticChecks, true), identity.checks, true), registrationAdvisoryChecks(identity.value.registrations), true);
                providers = {
                    hopperAvailable: hopperPath !== undefined &&
                        checks
                            .filter(function (_a) {
                            var name = _a.name;
                            return name.startsWith("hopper");
                        })
                            .every(function (_a) {
                            var ok = _a.ok;
                            return ok;
                        }),
                    hopperConfigured: host.configuredHopperPath !== undefined,
                    providerInspections: providerInspections,
                };
                environmentHealthy = (0, DoctorDiagnostics_js_1.doctorHealthy)(checks, providers);
                scoped = (0, DoctorScope_js_1.scopeDoctorChecks)({
                    checks: checks,
                    registrations: identity.value.registrations,
                    skillState: identity.value.skill.state,
                    providers: providers,
                    scope: scope,
                });
                return [2 /*return*/, __assign(__assign(__assign({ healthy: scope.mode === "audit-wide" ? environmentHealthy : scoped.healthy, environment_healthy: environmentHealthy, scope: scope, scope_checks: scope.mode === "audit-wide" ? checks : scoped.scopeChecks, informational_checks: scope.mode === "audit-wide" ? [] : scoped.informationalChecks }, (hopperPath === undefined ? {} : { hopperPath: hopperPath })), (providerInspections === undefined ? {} : { providerInspections: providerInspections })), { checks: checks, identity: identity.value })];
        }
    });
}); };
var registrationAdvisoryChecks = function (registrations) {
    return registrations.flatMap(function (_a) {
        var client = _a.client, advisory = _a.advisory;
        return advisory === undefined
            ? []
            : [
                {
                    name: "registration_timeout:".concat(client),
                    ok: true,
                    classification: "healthy",
                    detail: advisory,
                },
            ];
    });
};
var closeDoctorHost = function (host) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_2;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                return [4 /*yield*/, ((_a = host.close) === null || _a === void 0 ? void 0 : _a.call(host))];
            case 1: return [2 /*return*/, _b.sent()];
            case 2:
                cause_2 = _b.sent();
                if (cause_2 instanceof analysisErrorBase_js_1.AnalysisError)
                    return [2 /*return*/, cause_2];
                return [2 /*return*/, "Doctor host cleanup failed: ".concat(cause_2 instanceof Error ? cause_2.message : String(cause_2))];
            case 3: return [2 /*return*/];
        }
    });
}); };
var doctorReportWithCleanup = function (report, cleanup) {
    var check = __assign(__assign({ name: "doctor-resource-cleanup", ok: false, classification: "config_drift", detail: typeof cleanup === "string"
            ? cleanup
            : "".concat(cleanup.message, " ").concat(cleanup.cleanupResources.join(", ")) }, (typeof cleanup === "string"
        ? {}
        : { details: { cleanup_failure: (0, analysisErrorProjection_js_1.projectAnalysisError)(cleanup) } })), { remediation: "Resolve the reported cleanup failure, then rerun rea doctor." });
    return __assign(__assign({}, report), { healthy: false, environment_healthy: false, checks: __spreadArray(__spreadArray([], report.checks, true), [check], false), scope_checks: __spreadArray(__spreadArray([], report.scope_checks, true), [check], false) });
};
var collectDoctorIdentity = function (host, scope) { return __awaiter(void 0, void 0, void 0, function () {
    var installationPaths, registrations, skillClientIds, installedSkillIdentity, skillAligned;
    var _a, _b, _c, _d, _e, _f, _g, _h;
    return __generator(this, function (_j) {
        switch (_j.label) {
            case 0: return [4 /*yield*/, ((_a = host.installationPaths) === null || _a === void 0 ? void 0 : _a.call(host))];
            case 1:
                installationPaths = (_b = (_j.sent())) !== null && _b !== void 0 ? _b : [];
                return [4 /*yield*/, ((_c = host.clientRegistrations) === null || _c === void 0 ? void 0 : _c.call(host))];
            case 2:
                registrations = (_d = (_j.sent())) !== null && _d !== void 0 ? _d : [];
                skillClientIds = (_e = scope.skill_clients) !== null && _e !== void 0 ? _e : (scope.clients.length > 0 ? scope.clients : undefined);
                return [4 /*yield*/, ((_f = host.installedSkillIdentity) === null || _f === void 0 ? void 0 : _f.call(host, skillClientIds))];
            case 3:
                installedSkillIdentity = _j.sent();
                skillAligned = skillIdentityAligned(installedSkillIdentity);
                return [2 /*return*/, {
                        checks: __spreadArray(__spreadArray([], (skillAligned ? [] : [skillIdentityCheck(installedSkillIdentity)]), true), registrations
                            .filter(function (registration) {
                            return registration.state !== "aligned" && registration.state !== "manual";
                        })
                            .map(registrationCheck), true),
                        value: {
                            cli_package_version: identity_js_1.PRODUCT_IDENTITY.packageVersion,
                            expected_skill_version: identity_js_1.PRODUCT_IDENTITY.skillVersion,
                            sdk: identity_js_1.SDK_IDENTITY,
                            catalog: {
                                counts: catalogIdentity_js_1.CATALOG_IDENTITY.counts,
                                digests: catalogIdentity_js_1.CATALOG_IDENTITY.digests,
                            },
                            live_server: {
                                state: "unknown",
                                remediation: "Call binary_session in the active client to inspect the running server identity.",
                            },
                            installations: {
                                paths: installationPaths,
                                state: installationState(installationPaths),
                            },
                            skill: __assign(__assign({ installed_version: (_g = installedSkillIdentity === null || installedSkillIdentity === void 0 ? void 0 : installedSkillIdentity.version) !== null && _g !== void 0 ? _g : null, installed_tool_count: (_h = installedSkillIdentity === null || installedSkillIdentity === void 0 ? void 0 : installedSkillIdentity.toolCount) !== null && _h !== void 0 ? _h : null, state: skillIdentityState(installedSkillIdentity) }, ((installedSkillIdentity === null || installedSkillIdentity === void 0 ? void 0 : installedSkillIdentity.issues) === undefined
                                ? {}
                                : { issues: installedSkillIdentity.issues })), { remediation: skillAligned
                                    ? null
                                    : skillIdentityRemediation(installedSkillIdentity) }),
                            registrations: registrations,
                        },
                    }];
        }
    });
}); };
var skillIdentityAligned = function (identity) {
    return (identity === null || identity === void 0 ? void 0 : identity.version) === identity_js_1.PRODUCT_IDENTITY.skillVersion &&
        identity.toolCount === catalogIdentity_js_1.CATALOG_IDENTITY.counts.mcp_tools &&
        identity.canonical;
};
var skillIdentityState = function (identity) {
    var _a, _b, _c;
    if ((_a = identity === null || identity === void 0 ? void 0 : identity.issues) === null || _a === void 0 ? void 0 : _a.some(function (_a) {
        var kind = _a.kind;
        return kind === "unreadable";
    }))
        return "unknown";
    if (((_c = (_b = identity === null || identity === void 0 ? void 0 : identity.issues) === null || _b === void 0 ? void 0 : _b.length) !== null && _c !== void 0 ? _c : 0) > 0)
        return "unmanaged";
    return identity === undefined
        ? "missing"
        : skillIdentityAligned(identity)
            ? "aligned"
            : "stale";
};
var skillIdentityRemediation = function (identity) {
    var issues = identity === null || identity === void 0 ? void 0 : identity.issues;
    if (issues !== undefined && issues.length > 0)
        return "".concat(issues.map(function (_a) {
            var path = _a.path, detail = _a.detail;
            return "".concat(detail, " (").concat(path, ")");
        }).join(" "), " Verify the reported paths and use regular skill directories, or run rea setup with --skill=false to configure the client without installing the skill.");
    return "Run rea setup to update the installed REA skill.";
};
var skillIdentityCheck = function (identity) {
    var issues = identity === null || identity === void 0 ? void 0 : identity.issues;
    return {
        name: "skill:identity",
        ok: false,
        classification: "config_drift",
        detail: issues !== undefined && issues.length > 0
            ? "Selected skill identity is ".concat(skillIdentityState(identity), ": ").concat(issues.map(function (_a) {
                var path = _a.path;
                return path;
            }).join(", "), ".")
            : identity === undefined
                ? "Installed REA skill identity is missing."
                : "Installed REA skill identity is stale.",
        remediation: skillIdentityRemediation(identity),
    };
};
var registrationCheck = function (registration) { return ({
    name: "registration:".concat(registration.client),
    ok: false,
    classification: registration.state === "unknown" ? "unknown" : "config_drift",
    detail: registration.config_path,
    remediation: registration.remediation,
}); };
var installationState = function (paths) {
    return paths.length === 0 ? "unknown" : paths.length === 1 ? "single" : "multiple";
};
/** Create diagnostics backed by the current process and host commands. */
var systemDoctorHost = function (options) {
    var _a, _b, _c, _d, _e;
    if (options === void 0) { options = {}; }
    var resources = new ArtifactResourceScope_js_1.ArtifactResourceScope();
    var controller = new AbortController();
    var inspectionSignal = options.signal === undefined
        ? controller.signal
        : AbortSignal.any([options.signal, controller.signal]);
    var platform = (_a = options.platform) !== null && _a !== void 0 ? _a : process.platform;
    var architecture = (_b = options.architecture) !== null && _b !== void 0 ? _b : process.arch;
    var environment = (_c = options.environment) !== null && _c !== void 0 ? _c : process.env;
    var hostExecFileOutput = (_d = options.execFileOutput) !== null && _d !== void 0 ? _d : ExecFileOutput_js_1.execFileOutput;
    var homeDirectory = (0, homeDirectory_js_1.homeDirectoryFromEnvironment)(environment, platform);
    var commandEnvironment = { env: environment };
    var fileCloseResources = {
        retain: function (owner, resource) {
            return resources.retain({
                kind: "lease",
                resource: resource,
                lease: new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return owner.close(); }, [resource]),
            });
        },
        run: function (operation) { return resources.run(operation); },
    };
    return __assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({}, (options.signal === undefined ? {} : { signal: options.signal })), { platform: platform, architecture: architecture, runtime: (0, runtimeVersion_js_1.javaScriptRuntime)(process.versions), homeDirectory: homeDirectory }), (environment.HOPPER_LAUNCHER_PATH === undefined
        ? {}
        : { configuredHopperPath: environment.HOPPER_LAUNCHER_PATH })), (environment.REA_ILSPY_CMD_PATH === undefined
        ? {}
        : { configuredIlspyCmdPath: environment.REA_ILSPY_CMD_PATH })), { macosVersion: function () {
            return readMacosVersion(hostExecFileOutput, commandEnvironment);
        }, linuxDistribution: LinuxHopper_js_1.readLinuxDistribution, validTarget: function (path) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, BinaryTargetResolver_js_1.parseBinaryTarget)(path, {
                                cwd: process.cwd(),
                                hostArchitecture: architecture,
                            })];
                        case 1: return [2 /*return*/, (_a.sent()).ok];
                    }
                });
            });
        }, inspectTarget: function (path) {
            return __awaiter(this, void 0, void 0, function () {
                var result, error, targetError;
                var _a;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0: return [4 /*yield*/, (0, BinaryTargetResolver_js_1.parseBinaryTarget)(path, {
                                cwd: process.cwd(),
                                hostArchitecture: architecture,
                            })];
                        case 1:
                            result = _b.sent();
                            if (result.ok)
                                return [2 /*return*/, {
                                        name: "target",
                                        ok: true,
                                        classification: "healthy",
                                        detail: path,
                                    }];
                            error = result.error;
                            targetError = error instanceof configurationErrors_js_1.BinaryTargetError ? error : undefined;
                            return [2 /*return*/, {
                                    name: "target",
                                    ok: false,
                                    classification: (targetError === null || targetError === void 0 ? void 0 : targetError.constraint) !== undefined
                                        ? "unsupported_target"
                                        : "config_drift",
                                    detail: path,
                                    details: __assign({ reason: (_a = targetError === null || targetError === void 0 ? void 0 : targetError.reason) !== null && _a !== void 0 ? _a : error.message }, ((targetError === null || targetError === void 0 ? void 0 : targetError.constraint) === undefined
                                        ? {}
                                        : { constraint: targetError.constraint })),
                                    remediation: (0, analysisErrorPresentation_js_1.analysisErrorRemediationAction)(error),
                                }];
                    }
                });
            });
        }, executable: function (path) {
            return executableAvailable(path, platform, hostExecFileOutput, commandEnvironment);
        }, linuxDemoRuntimeCheck: (_e = options.linuxDemoRuntimeCheck) !== null && _e !== void 0 ? _e : uncomposedLinuxDemoRuntimeCheck, inspectLinuxHopper: function (path) { return (0, LinuxHopper_js_1.inspectLinuxHopperLauncher)(path, environment); }, brewHopperPath: function () {
            return __awaiter(this, void 0, void 0, function () {
                var _this = this;
                return __generator(this, function (_a) {
                    return [2 /*return*/, (0, homebrew_js_1.probeHomebrew)(function (command) { return __awaiter(_this, void 0, void 0, function () {
                            var caskroom, cause_3, appdir;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        _a.trys.push([0, 2, , 3]);
                                        return [4 /*yield*/, hostExecFileOutput(command, ["--caskroom"], commandEnvironment)];
                                    case 1:
                                        // Without a cask argument, `--caskroom` does not load Homebrew's
                                        // cask API, so doctor writes no Homebrew cache files.
                                        caskroom = (_a.sent()).stdout.trim();
                                        return [3 /*break*/, 3];
                                    case 2:
                                        cause_3 = _a.sent();
                                        // best-effort cleanup: optional Homebrew probing; absence means uninstalled.
                                        void cause_3;
                                        return [2 /*return*/, undefined];
                                    case 3: return [4 /*yield*/, (0, homebrew_js_1.installedCaskAppdir)(caskroom, "hopper-disassembler", homeDirectory)];
                                    case 4:
                                        appdir = _a.sent();
                                        return [2 /*return*/, appdir === undefined
                                                ? undefined
                                                : (0, node_path_1.join)(appdir, "Hopper Disassembler.app/Contents/MacOS/hopper")];
                                }
                            });
                        }); })];
                });
            });
        }, manualHopperPaths: function () { return manualHopperPaths(homeDirectory); } }), (options.providerInspections === undefined
        ? {}
        : {
            providerInspections: function () {
                return resources.run(function () {
                    return options.providerInspections(fileCloseResources, inspectionSignal);
                });
            },
        })), (options.providerRegistrationEnvironment === undefined
        ? {}
        : {
            providerRegistrationEnvironment: options.providerRegistrationEnvironment,
        })), (options.resolveProviderRequestBudget === undefined
        ? {}
        : { resolveProviderRequestBudget: options.resolveProviderRequestBudget })), { ilspyCmdVersion: function (path) {
            return __awaiter(this, void 0, void 0, function () {
                var _a, cause_4;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _b.trys.push([0, 3, , 4]);
                            return [4 /*yield*/, (0, promises_1.access)(path, node_fs_1.constants.X_OK)];
                        case 1:
                            _b.sent();
                            _a = firstIlspyVersionLine;
                            return [4 /*yield*/, hostExecFileOutput(path, ["--version"], __assign({ timeout: 10000 }, commandEnvironment))];
                        case 2: return [2 /*return*/, _a.apply(void 0, [(_b.sent()).stdout])];
                        case 3:
                            cause_4 = _b.sent();
                            // best-effort cleanup: optional version probing; failure means unavailable.
                            void cause_4;
                            return [2 /*return*/, undefined];
                        case 4: return [2 /*return*/];
                    }
                });
            });
        }, installationPaths: function () {
            return __awaiter(this, void 0, void 0, function () {
                var command, arguments_, _a, cause_5;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _b.trys.push([0, 2, , 3]);
                            command = platform === "win32" ? "where" : "which";
                            arguments_ = platform === "win32" ? ["rea"] : ["-a", "rea"];
                            _a = uniqueLines;
                            return [4 /*yield*/, hostExecFileOutput(command, arguments_, commandEnvironment)];
                        case 1: return [2 /*return*/, _a.apply(void 0, [(_b.sent())
                                    .stdout])];
                        case 2:
                            cause_5 = _b.sent();
                            // best-effort cleanup: optional path probing; failure means none found.
                            void cause_5;
                            return [2 /*return*/, []];
                        case 3: return [2 /*return*/];
                    }
                });
            });
        }, installedSkillIdentity: function (clientIds) {
            return (0, SetupSkill_js_1.readInstalledSkillIdentity)(homeDirectory, clientIds, environment, platform, resources);
        }, close: function () { return __awaiter(void 0, void 0, void 0, function () {
            var cause_6, observation, failure;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        controller.abort(SharedStartupAttempt_js_1.STARTUP_OWNER_CLOSED);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, resources.close()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, undefined];
                    case 3:
                        cause_6 = _a.sent();
                        observation = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_6, "doctor resources");
                        failure = new providerCleanupError_js_1.ProviderCleanupError("rea", observation.resources, { reason: observation.reason }, { cause: cause_6, operation: "doctor" });
                        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_6, failure);
                        throw failure;
                    case 4: return [2 /*return*/];
                }
            });
        }); }, clientRegistrations: function () {
            return (0, ClientRegistrationStatus_js_1.readClientRegistrationStatuses)(homeDirectory, undefined, __assign({ platform: platform, environment: environment, resources: resources }, (options.resolveProviderRequestBudget === undefined
                ? {}
                : {
                    resolveProviderRequestBudget: options.resolveProviderRequestBudget,
                })));
        } });
};
exports.systemDoctorHost = systemDoctorHost;
var readMacosVersion = function (run, options) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, run("sw_vers", ["-productVersion"], options)];
            case 1: return [2 /*return*/, (_a.sent()).stdout.trim()];
            case 2:
                cause_7 = _a.sent();
                // best-effort cleanup: optional OS version probing; failure means unknown.
                void cause_7;
                return [2 /*return*/, undefined];
            case 3: return [2 /*return*/];
        }
    });
}); };
var executableAvailable = function (path, platform, run, options) { return __awaiter(void 0, void 0, void 0, function () {
    var linked, cause_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.access)(path, node_fs_1.constants.X_OK)];
            case 1:
                _a.sent();
                return [4 /*yield*/, (0, promises_1.stat)(path)];
            case 2:
                if (!(_a.sent()).isFile())
                    return [2 /*return*/, false];
                if (platform !== "linux")
                    return [2 /*return*/, true];
                return [4 /*yield*/, run("ldd", [path], options)];
            case 3:
                linked = _a.sent();
                return [2 /*return*/, (0, LinuxHopper_js_1.linuxSharedLibrariesAvailable)("".concat(linked.stdout, "\n").concat(linked.stderr))];
            case 4:
                cause_8 = _a.sent();
                // best-effort cleanup: optional executable probing; failure means unavailable.
                void cause_8;
                return [2 /*return*/, false];
            case 5: return [2 /*return*/];
        }
    });
}); };
var uncomposedLinuxDemoRuntimeCheck = function () {
    return Promise.resolve({
        name: "hopper-demo-runtime",
        ok: false,
        classification: "config_drift",
        detail: "Linux Hopper private-display diagnostics were not composed",
        remediation: "Run rea doctor through the production CLI adapter.",
    });
};
var manualHopperPaths = function (home) { return __awaiter(void 0, void 0, void 0, function () {
    var roots, bundleNamesByRoot, _i, roots_1, root, _a, _b, _c, cause_9;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                roots = (0, MacHopperPaths_js_1.macHopperApplicationRoots)(home);
                bundleNamesByRoot = new Map();
                _i = 0, roots_1 = roots;
                _d.label = 1;
            case 1:
                if (!(_i < roots_1.length)) return [3 /*break*/, 6];
                root = roots_1[_i];
                _d.label = 2;
            case 2:
                _d.trys.push([2, 4, , 5]);
                _b = (_a = bundleNamesByRoot).set;
                _c = [root];
                return [4 /*yield*/, (0, promises_1.readdir)(root, { withFileTypes: true })];
            case 3:
                _b.apply(_a, _c.concat([(_d.sent())
                        .filter(function (entry) { return entry.isDirectory(); })
                        .map(function (_a) {
                        var name = _a.name;
                        return name;
                    })]));
                return [3 /*break*/, 5];
            case 4:
                cause_9 = _d.sent();
                // A missing or unreadable optional application directory is not fatal.
                void cause_9;
                return [3 /*break*/, 5];
            case 5:
                _i++;
                return [3 /*break*/, 1];
            case 6: return [2 /*return*/, (0, MacHopperPaths_js_1.macHopperRenamedLauncherCandidates)(home, bundleNamesByRoot)];
        }
    });
}); };
var uniqueLines = function (value) { return __spreadArray([], new Set(value
    .split(/\r?\n/u)
    .map(function (line) { return line.trim(); })
    .filter(function (line) { return line.length > 0; })), true); };
var firstIlspyVersionLine = function (value) {
    return uniqueLines(value).find(function (line) { return line.startsWith("ilspycmd:"); });
};
