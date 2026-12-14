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
exports.inspectClientConfiguration = exports.clientConfigurationAligned = exports.configureClientConfiguration = exports.ClientConfigurationCleanupRollbackFailure = void 0;
var GeminiClientSettings_js_1 = require("./GeminiClientSettings.js");
var ClientConfigurationFiles_js_1 = require("./ClientConfigurationFiles.js");
var result_js_1 = require("../domain/result.js");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var ClientConfigurationDocument_js_1 = require("./ClientConfigurationDocument.js");
var DshCordisPatch_js_1 = require("./DshCordisPatch.js");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var write_file_atomic_1 = require("write-file-atomic");
var ClientRegistrationEnvironment_js_1 = require("./ClientRegistrationEnvironment.js");
var identity_js_1 = require("../identity.js");
var ClientRegistrationIdentity_js_1 = require("./ClientRegistrationIdentity.js");
var mcpStartupPolicy_js_1 = require("../mcpStartupPolicy.js");
var ClientConfigPath_js_1 = require("./ClientConfigPath.js");
var MsixPackageStorage_js_1 = require("./MsixPackageStorage.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
var SetupRecoveryBackup_js_1 = require("./SetupRecoveryBackup.js");
var SupportedClients_js_1 = require("./SupportedClients.js");
var ClientConfigurationCleanupRollbackFailure = /** @class */ (function (_super) {
    __extends(ClientConfigurationCleanupRollbackFailure, _super);
    function ClientConfigurationCleanupRollbackFailure(failure, configurationFailure) {
        var _this = _super.call(this, failure.path, failure.owner, failure.outcome, new AggregateError([failure.cleanupCause, new Error(configurationFailure.failure.detail)], "Configuration readback cleanup and rollback failed: ".concat(configurationFailure.failure.path)), failure.retention, failure.completionCancellation) || this;
        _this.configurationFailure = configurationFailure;
        return _this;
    }
    return ClientConfigurationCleanupRollbackFailure;
}(RegularFileRead_js_1.RegularFileCleanupFailure));
exports.ClientConfigurationCleanupRollbackFailure = ClientConfigurationCleanupRollbackFailure;
/** Configure one supported client's native stdio MCP registration shape. */
var configureClientConfiguration = function (client, environment, command, resolveProviderRequestBudget) {
    if (environment === void 0) { environment = {}; }
    if (command === void 0) { command = (0, ClientRegistrationIdentity_js_1.npxRegistrationCommand)(); }
    if (client.configPathError !== undefined)
        return Promise.resolve({ status: "failed", reason: "path" });
    return configureClientDocument(client, environment, command, resolveProviderRequestBudget);
};
exports.configureClientConfiguration = configureClientConfiguration;
var configureClientDocument = function (client, environment, command, resolveProviderRequestBudget) { return __awaiter(void 0, void 0, void 0, function () {
    var format, files, existing, editabilityError, policy, transactionPath, original, cause_1, parsed, policy_1, cause_2, fallback, desired;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                format = client.format;
                if (format === undefined || format === "unsupported")
                    return [2 /*return*/, { status: "failed", reason: "readback" }];
                return [4 /*yield*/, (0, ClientConfigurationFiles_js_1.readClientConfigurationFiles)(client)];
            case 1:
                files = _a.sent();
                if (!files.ok) {
                    throwCleanupFailure(files.error);
                    return [2 /*return*/, { status: "failed", reason: "readback" }];
                }
                existing = files.value.find(function (_a) {
                    var sourcePath = _a.sourcePath;
                    return sourcePath === client.configPath;
                });
                editabilityError = (existing === null || existing === void 0 ? void 0 : existing.dialect) === "dsh"
                    ? (0, DshCordisPatch_js_1.dshDocument)(existing.document).editabilityError
                    : undefined;
                if (editabilityError !== undefined)
                    return [2 /*return*/, { status: "failed", reason: "readback" }];
                return [4 /*yield*/, (0, GeminiClientSettings_js_1.readClientPolicyBlock)(client, undefined, clientConfigurationDesired(client, environment, command, existing, files.value, resolveProviderRequestBudget))];
            case 2:
                policy = _a.sent();
                if (!policy.ok) {
                    throwCleanupFailure(policy.error);
                    return [2 /*return*/, { status: "failed", reason: "readback" }];
                }
                if (policy.value !== undefined)
                    return [2 /*return*/, { status: "failed", reason: "readback" }];
                return [4 /*yield*/, (0, ClientConfigPath_js_1.resolveClientConfigTransactionPath)(client.configPath)];
            case 3:
                transactionPath = _a.sent();
                if (transactionPath === undefined)
                    return [2 /*return*/, { status: "failed", reason: "path" }];
                _a.label = 4;
            case 4:
                _a.trys.push([4, 6, , 7]);
                return [4 /*yield*/, (0, RegularFileRead_js_1.readRegularFileText)(transactionPath)];
            case 5:
                original = _a.sent();
                return [3 /*break*/, 7];
            case 6:
                cause_1 = _a.sent();
                if (cause_1 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                    throw cause_1;
                if (!isMissing(cause_1))
                    return [2 /*return*/, { status: "failed", reason: "readback" }];
                return [3 /*break*/, 7];
            case 7:
                _a.trys.push([7, 9, , 10]);
                parsed = (0, ClientConfigurationDocument_js_1.parseClientConfiguration)(original !== null && original !== void 0 ? original : (format === "toml" || format === "grok" || format === "dsh"
                    ? ""
                    : "{}"), format);
                return [4 /*yield*/, (0, GeminiClientSettings_js_1.readClientPolicyBlock)(client, parsed, clientConfigurationDesired(client, environment, command, parsed, files.value, resolveProviderRequestBudget))];
            case 8:
                policy_1 = _a.sent();
                if (!policy_1.ok) {
                    throwCleanupFailure(policy_1.error);
                    return [2 /*return*/, { status: "failed", reason: "readback" }];
                }
                if (policy_1.value !== undefined)
                    return [2 /*return*/, { status: "failed", reason: "readback" }];
                return [3 /*break*/, 10];
            case 9:
                cause_2 = _a.sent();
                if (cause_2 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                    throw cause_2;
                // Malformed existing configuration fails the readback gate.
                void cause_2;
                return [2 /*return*/, { status: "failed", reason: "readback" }];
            case 10: return [4 /*yield*/, readZcodeFallbackServers(client, parsed)];
            case 11:
                fallback = _a.sent();
                if (!fallback.ok) {
                    throwCleanupFailure(fallback.error);
                    return [2 /*return*/, { status: "failed", reason: "readback" }];
                }
                desired = clientConfigurationDesired(client, environment, command, __assign(__assign({}, parsed), { servers: __assign(__assign({}, fallback.value), parsed.servers) }), files.value, resolveProviderRequestBudget);
                if (registrationCurrent(parsed, desired))
                    return [2 /*return*/, { status: "unchanged" }];
                return [2 /*return*/, persistClientConfiguration({
                        client: client,
                        transactionPath: transactionPath,
                        format: format,
                        original: original,
                        parsed: parsed,
                        desired: desired,
                        fallbackServers: fallback.value,
                    })];
        }
    });
}); };
var persistClientConfiguration = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var target, recoveryBackupPath, preserved, legacyPath, registered, ompDisabled, enableOmp, document, cause_3, readback_1, _c, cause_4, rollback;
    var _d, _e;
    var client = _b.client, transactionPath = _b.transactionPath, format = _b.format, original = _b.original, parsed = _b.parsed, desired = _b.desired, fallbackServers = _b.fallbackServers;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                if (!(client.msixPackage !== undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, (0, MsixPackageStorage_js_1.packageReadTargetChanged)(client.msixPackage, client.configPath)];
            case 1:
                target = _f.sent();
                if (!target.ok)
                    return [2 /*return*/, {
                            status: "failed",
                            reason: "target_unavailable",
                            failure: {
                                kind: "inspect",
                                path: target.error.path,
                                detail: target.error.detail,
                            },
                        }];
                if (target.value)
                    return [2 /*return*/, { status: "failed", reason: "target_changed" }];
                _f.label = 2;
            case 2:
                if (!(original !== undefined)) return [3 /*break*/, 4];
                return [4 /*yield*/, (0, SetupRecoveryBackup_js_1.preserveCurrentRecoveryBackup)("".concat(client.configPath, ".rea.backup"), transactionPath, original)];
            case 3:
                preserved = _f.sent();
                if (!preserved.ok)
                    return [2 /*return*/, { status: "failed", reason: "backup" }];
                recoveryBackupPath = preserved.value;
                _f.label = 4;
            case 4:
                legacyPath = (0, ClientConfigurationDocument_js_1.legacyClientServerPath)(parsed, identity_js_1.PRODUCT_IDENTITY.mcpServerKey);
                registered = (0, ClientConfigurationDocument_js_1.withClientServers)(parsed, __assign(__assign(__assign({}, fallbackServers), parsed.servers), (_d = {}, _d[identity_js_1.PRODUCT_IDENTITY.mcpServerKey] = desired, _d)), identity_js_1.PRODUCT_IDENTITY.mcpServerKey);
                ompDisabled = parsed.dialect === "omp"
                    ? parsed.document[ClientConfigurationDocument_js_1.OMP_DISABLED_SERVERS_KEY]
                    : undefined;
                enableOmp = Array.isArray(ompDisabled) &&
                    ompDisabled.includes(identity_js_1.PRODUCT_IDENTITY.mcpServerKey);
                document = enableOmp && Array.isArray(ompDisabled)
                    ? __assign(__assign({}, registered), (_e = {}, _e[ClientConfigurationDocument_js_1.OMP_DISABLED_SERVERS_KEY] = ompDisabled.filter(function (name) { return name !== identity_js_1.PRODUCT_IDENTITY.mcpServerKey; }), _e)) : registered;
                _f.label = 5;
            case 5:
                _f.trys.push([5, 8, , 9]);
                return [4 /*yield*/, (0, promises_1.mkdir)((0, node_path_1.dirname)(client.configPath), { recursive: true })];
            case 6:
                _f.sent();
                return [4 /*yield*/, (0, write_file_atomic_1.default)(transactionPath, (0, ClientConfigurationDocument_js_1.serializeClientConfiguration)(document, format, original, __spreadArray(__spreadArray(__spreadArray(__spreadArray([], Object.keys(fallbackServers)
                        .filter(function (name) { return name !== identity_js_1.PRODUCT_IDENTITY.mcpServerKey; })
                        .map(function (name) { return (0, ClientConfigurationDocument_js_1.clientServerPath)(parsed, name); }), true), [
                        (0, ClientConfigurationDocument_js_1.clientServerPath)(parsed, identity_js_1.PRODUCT_IDENTITY.mcpServerKey)
                    ], false), (legacyPath === undefined ? [] : [legacyPath]), true), (enableOmp ? [[ClientConfigurationDocument_js_1.OMP_DISABLED_SERVERS_KEY]] : []), true)), {
                        encoding: "utf8",
                        mode: 384,
                    })];
            case 7:
                _f.sent();
                return [3 /*break*/, 9];
            case 8:
                cause_3 = _f.sent();
                // Write failure is reported by the status reason.
                void cause_3;
                return [2 /*return*/, { status: "failed", reason: "write" }];
            case 9:
                _f.trys.push([9, 11, , 14]);
                _c = ClientConfigurationDocument_js_1.parseClientConfiguration;
                return [4 /*yield*/, (0, RegularFileRead_js_1.readRegularFileText)(transactionPath)];
            case 10:
                readback_1 = _c.apply(void 0, [_f.sent(), format]);
                if (!registrationCurrent(readback_1, desired) ||
                    Object.entries(fallbackServers).some(function (_a) {
                        var name = _a[0], entry = _a[1];
                        return name !== identity_js_1.PRODUCT_IDENTITY.mcpServerKey &&
                            !(0, ClientConfigurationDocument_js_1.clientConfigurationValuesEqual)(readback_1.servers[name], entry);
                    })) {
                    return [2 /*return*/, rollbackOrReadbackFailure(transactionPath, original, recoveryBackupPath)];
                }
                return [3 /*break*/, 14];
            case 11:
                cause_4 = _f.sent();
                if (!(cause_4 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)) return [3 /*break*/, 13];
                return [4 /*yield*/, restoreConfig(transactionPath, original)];
            case 12:
                rollback = _f.sent();
                if (!rollback.ok)
                    throw new ClientConfigurationCleanupRollbackFailure(cause_4, __assign(__assign({ status: "failed", reason: "rollback" }, (recoveryBackupPath === undefined
                        ? {}
                        : { backupPath: recoveryBackupPath })), { failure: rollback.error }));
                throw cause_4;
            case 13:
                // Readback failure restores the transaction before reporting.
                void cause_4;
                return [2 /*return*/, rollbackOrReadbackFailure(transactionPath, original, recoveryBackupPath)];
            case 14: return [2 /*return*/, __assign({ status: "configured" }, (recoveryBackupPath === undefined
                    ? {}
                    : { backupPath: recoveryBackupPath }))];
        }
    });
}); };
/** Determine whether an existing client configuration matches the desired registration. */
var clientConfigurationAligned = function (client, providerEnvironment, command, resolveProviderRequestBudget) { return __awaiter(void 0, void 0, void 0, function () {
    var files, original, parsed, policy, cause_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (client.configPathError !== undefined)
                    return [2 /*return*/, false];
                _a.label = 1;
            case 1:
                _a.trys.push([1, 5, , 6]);
                return [4 /*yield*/, (0, ClientConfigurationFiles_js_1.readClientConfigurationFiles)(client)];
            case 2:
                files = _a.sent();
                if (!files.ok) {
                    throwCleanupFailure(files.error);
                    return [2 /*return*/, false];
                }
                return [4 /*yield*/, (0, RegularFileRead_js_1.readRegularFileText)(client.configPath)];
            case 3:
                original = _a.sent();
                parsed = (0, ClientConfigurationDocument_js_1.parseClientConfiguration)(original, client.format);
                return [4 /*yield*/, (0, GeminiClientSettings_js_1.readClientPolicyBlock)(client, parsed, clientConfigurationDesired(client, providerEnvironment, command, parsed, files.value, resolveProviderRequestBudget))];
            case 4:
                policy = _a.sent();
                if (!policy.ok) {
                    throwCleanupFailure(policy.error);
                    return [2 /*return*/, false];
                }
                return [2 /*return*/, (policy.value === undefined &&
                        registrationCurrent(parsed, clientConfigurationDesired(client, providerEnvironment, command, parsed, files.value, resolveProviderRequestBudget)))];
            case 5:
                cause_5 = _a.sent();
                if (cause_5 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                    throw cause_5;
                // Unreadable configuration is treated as not aligned so setup repairs it.
                void cause_5;
                return [2 /*return*/, false];
            case 6: return [2 /*return*/];
        }
    });
}); };
exports.clientConfigurationAligned = clientConfigurationAligned;
/** Preflight one client configuration before setup presents any mutations. */
var inspectClientConfiguration = function (client, providerEnvironment, command, resolveProviderRequestBudget) { return __awaiter(void 0, void 0, void 0, function () {
    var inspection, blocker;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, inspectClientDocument(client, providerEnvironment, command, resolveProviderRequestBudget)];
            case 1:
                inspection = _a.sent();
                if (inspection.status !== "create" && inspection.status !== "update")
                    return [2 /*return*/, inspection];
                blocker = (0, SupportedClients_js_1.registrationWriteBlocker)(client, "setup");
                return [2 /*return*/, blocker === undefined
                        ? inspection
                        : { status: "invalid", remediation: blocker }];
        }
    });
}); };
exports.inspectClientConfiguration = inspectClientConfiguration;
var inspectClientDocument = function (client, providerEnvironment, command, resolveProviderRequestBudget) { return __awaiter(void 0, void 0, void 0, function () {
    var files, existing, editabilityError, policy, transactionPath, original, cause_6, fallback, parsed, policy_2, desired, fallback, cause_7, backupSelection;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (client.configPathError !== undefined)
                    return [2 /*return*/, { status: "invalid", remediation: client.configPathError }];
                if (client.format === "unsupported")
                    return [2 /*return*/, { status: "already_current" }];
                return [4 /*yield*/, (0, ClientConfigurationFiles_js_1.readClientConfigurationFiles)(client)];
            case 1:
                files = _a.sent();
                if (!files.ok) {
                    throwCleanupFailure(files.error);
                    return [2 /*return*/, {
                            status: "invalid",
                            remediation: files.error.detail,
                        }];
                }
                existing = files.value.find(function (_a) {
                    var sourcePath = _a.sourcePath;
                    return sourcePath === client.configPath;
                });
                editabilityError = (existing === null || existing === void 0 ? void 0 : existing.dialect) === "dsh"
                    ? (0, DshCordisPatch_js_1.dshDocument)(existing.document).editabilityError
                    : undefined;
                if (editabilityError !== undefined)
                    return [2 /*return*/, {
                            status: "invalid",
                            remediation: editabilityError.message,
                        }];
                return [4 /*yield*/, (0, GeminiClientSettings_js_1.readClientPolicyBlock)(client, undefined, clientConfigurationDesired(client, providerEnvironment, command, existing, files.value, resolveProviderRequestBudget))];
            case 2:
                policy = _a.sent();
                if (!policy.ok) {
                    throwCleanupFailure(policy.error);
                    return [2 /*return*/, {
                            status: "invalid",
                            remediation: policy.error.detail,
                        }];
                }
                if (policy.value !== undefined)
                    return [2 /*return*/, { status: "invalid", remediation: policy.value }];
                return [4 /*yield*/, (0, ClientConfigPath_js_1.resolveClientConfigTransactionPath)(client.configPath)];
            case 3:
                transactionPath = _a.sent();
                if (transactionPath === undefined)
                    return [2 /*return*/, {
                            status: "invalid",
                            remediation: "The configuration path is unsafe or unresolved. Check ownership and symbolic links before rerunning setup.",
                        }];
                _a.label = 4;
            case 4:
                _a.trys.push([4, 6, , 9]);
                return [4 /*yield*/, (0, RegularFileRead_js_1.readRegularFileText)(transactionPath)];
            case 5:
                original = _a.sent();
                return [3 /*break*/, 9];
            case 6:
                cause_6 = _a.sent();
                if (cause_6 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                    throw cause_6;
                if (!isMissing(cause_6)) return [3 /*break*/, 8];
                return [4 /*yield*/, readZcodeFallbackServers(client)];
            case 7:
                fallback = _a.sent();
                if (!fallback.ok) {
                    throwCleanupFailure(fallback.error);
                    return [2 /*return*/, { status: "invalid", remediation: fallback.error.detail }];
                }
                return [2 /*return*/, { status: "create" }];
            case 8: return [2 /*return*/, {
                    status: "invalid",
                    remediation: "The configuration file could not be read. Check its permissions before rerunning setup. ".concat(cause_6 instanceof Error ? cause_6.message : String(cause_6)),
                }];
            case 9:
                _a.trys.push([9, 12, , 13]);
                parsed = (0, ClientConfigurationDocument_js_1.parseClientConfiguration)(original, client.format);
                return [4 /*yield*/, (0, GeminiClientSettings_js_1.readClientPolicyBlock)(client, parsed, clientConfigurationDesired(client, providerEnvironment, command, parsed, files.value, resolveProviderRequestBudget))];
            case 10:
                policy_2 = _a.sent();
                if (!policy_2.ok) {
                    throwCleanupFailure(policy_2.error);
                    return [2 /*return*/, {
                            status: "invalid",
                            remediation: policy_2.error.detail,
                        }];
                }
                if (policy_2.value !== undefined)
                    return [2 /*return*/, { status: "invalid", remediation: policy_2.value }];
                desired = clientConfigurationDesired(client, providerEnvironment, command, parsed, files.value, resolveProviderRequestBudget);
                if (registrationCurrent(parsed, desired))
                    return [2 /*return*/, { status: "already_current" }];
                return [4 /*yield*/, readZcodeFallbackServers(client, parsed)];
            case 11:
                fallback = _a.sent();
                if (!fallback.ok) {
                    throwCleanupFailure(fallback.error);
                    return [2 /*return*/, { status: "invalid", remediation: fallback.error.detail }];
                }
                return [3 /*break*/, 13];
            case 12:
                cause_7 = _a.sent();
                if (cause_7 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                    throw cause_7;
                if (cause_7 instanceof configurationErrors_js_1.ConfigurationError)
                    return [2 /*return*/, { status: "invalid", remediation: cause_7.message }];
                // Malformed configuration is reported with the invalid remediation.
                void cause_7;
                return [2 /*return*/, {
                        status: "invalid",
                        remediation: "The existing configuration is malformed. Repair it before setup applies any other changes.",
                    }];
            case 13: return [4 /*yield*/, (0, SetupRecoveryBackup_js_1.selectCurrentRecoveryBackup)("".concat(client.configPath, ".rea.backup"), original)];
            case 14:
                backupSelection = _a.sent();
                if (!backupSelection.ok)
                    return [2 /*return*/, {
                            status: "invalid",
                            remediation: backupSelection.error.detail,
                        }];
                return [2 /*return*/, {
                        status: "update",
                        backupPath: backupSelection.value.backupPath,
                    }];
        }
    });
}); };
var isMissing = function (cause) {
    return cause instanceof Error && "code" in cause && cause.code === "ENOENT";
};
var throwCleanupFailure = function (error) {
    if (error.cleanupFailure !== undefined)
        throw error.cleanupFailure;
};
/** Admit the fallback only when the first native ZCode server would suppress it. */
var readZcodeFallbackServers = function (client, parsed) { return __awaiter(void 0, void 0, void 0, function () {
    var path, detail, transactionPath, source, parsed_1, environment;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (client.format !== "zcode" ||
                    (parsed !== undefined && Object.keys(parsed.servers).length > 0))
                    return [2 /*return*/, (0, result_js_1.ok)({})];
                path = client.zcodeFallbackPath;
                detail = "The ZCode fallback configuration ".concat(path !== null && path !== void 0 ? path : "path", " is unresolved, malformed or unreadable. Repair it before rerunning setup: the first native server would suppress that fallback.");
                if (path === undefined)
                    return [2 /*return*/, (0, result_js_1.err)({ kind: "unreadable", path: client.configPath, detail: detail })];
                return [4 /*yield*/, (0, ClientConfigPath_js_1.resolveClientConfigTransactionPath)(path)];
            case 1:
                transactionPath = _a.sent();
                if (transactionPath === undefined)
                    return [2 /*return*/, (0, result_js_1.err)({ kind: "unreadable", path: path, detail: detail })];
                return [4 /*yield*/, (0, ClientConfigurationFiles_js_1.readConfigurationText)(transactionPath)];
            case 2:
                source = _a.sent();
                if (!source.ok)
                    return [2 /*return*/, (0, result_js_1.err)(__assign(__assign({}, source.error), { detail: "".concat(detail, " ").concat(source.error.detail) }))];
                if (source.value === undefined)
                    return [2 /*return*/, (0, result_js_1.ok)({})];
                try {
                    parsed_1 = (0, ClientConfigurationDocument_js_1.parseZcodeFallbackConfiguration)(source.value);
                    environment = (0, ClientRegistrationEnvironment_js_1.clientRegistrationEnvironment)(parsed_1);
                    if (!environment.ok)
                        return [2 /*return*/, (0, result_js_1.err)({
                                kind: "malformed",
                                path: path,
                                detail: "".concat(detail, " ").concat(environment.error.settings.map(function (_a) {
                                    var setting = _a.setting, constraint = _a.constraint;
                                    return "".concat(setting, ": ").concat(constraint);
                                }).join("; ")),
                            })];
                    return [2 /*return*/, (0, result_js_1.ok)(parsed_1.servers)];
                }
                catch (cause) {
                    return [2 /*return*/, (0, result_js_1.err)({
                            kind: "malformed",
                            path: path,
                            detail: "".concat(detail, " ").concat(cause instanceof Error ? cause.message : String(cause)),
                        })];
                }
                return [2 /*return*/];
        }
    });
}); };
var restoreConfig = function (path, original) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 5, , 6]);
                if (!(original === undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, (0, promises_1.rm)(path, { force: true })];
            case 1:
                _a.sent();
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, (0, promises_1.writeFile)(path, original, { encoding: "utf8", mode: 384 })];
            case 3:
                _a.sent();
                _a.label = 4;
            case 4: return [2 /*return*/, (0, result_js_1.ok)(undefined)];
            case 5:
                cause_8 = _a.sent();
                return [2 /*return*/, (0, result_js_1.err)({ kind: "restore", path: path, detail: errorDetail(cause_8) })];
            case 6: return [2 /*return*/];
        }
    });
}); };
var rollbackOrReadbackFailure = function (targetPath, original, backupPath) { return __awaiter(void 0, void 0, void 0, function () {
    var rollback;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, restoreConfig(targetPath, original)];
            case 1:
                rollback = _a.sent();
                return [2 /*return*/, rollback.ok
                        ? __assign({ status: "failed", reason: "readback" }, (backupPath === undefined ? {} : { backupPath: backupPath })) : __assign(__assign({ status: "failed", reason: "rollback" }, (backupPath === undefined ? {} : { backupPath: backupPath })), { failure: rollback.error })];
        }
    });
}); };
var errorDetail = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
/** Whether REA's entry matches, no legacy entry remains, and no client disable list suppresses it. */
var registrationCurrent = function (parsed, desired) {
    return (parsed.dialect !== "dsh" || (0, DshCordisPatch_js_1.dshDocument)(parsed.document).ready) &&
        (0, ClientConfigurationDocument_js_1.clientConfigurationValuesEqual)(parsed.servers[identity_js_1.PRODUCT_IDENTITY.mcpServerKey], desired) &&
        !Object.hasOwn(parsed.legacyServers, identity_js_1.PRODUCT_IDENTITY.mcpServerKey) &&
        !(0, ClientConfigurationDocument_js_1.clientServerListedDisabled)(parsed, identity_js_1.PRODUCT_IDENTITY.mcpServerKey);
};
var clientConfigurationDesired = function (client, providerEnvironment, command, parsed, sources, resolveProviderRequestBudget) {
    var _a, _b, _c, _d, _e, _f;
    var effective = (0, ClientConfigurationFiles_js_1.effectiveClientConfiguration)(sources, {
        client: client,
        document: parsed,
    });
    var format = (_b = (_a = parsed === null || parsed === void 0 ? void 0 : parsed.dialect) !== null && _a !== void 0 ? _a : client.format) !== null && _b !== void 0 ? _b : "json";
    var launcher = command.length === 0 ? [identity_js_1.PRODUCT_IDENTITY.cliBinary, "mcp"] : command;
    if (format === "dsh") {
        var validated_1 = (0, ClientRegistrationEnvironment_js_1.clientRegistrationEnvironment)(effective, providerEnvironment);
        if (!validated_1.ok)
            throw validated_1.error;
        var desired = (parsed === undefined
            ? new DshCordisPatch_js_1.DshCordisDocument("")
            : (0, DshCordisPatch_js_1.dshDocument)(parsed.document)).desired(launcher, providerEnvironment);
        if (!desired.ok)
            throw desired.error;
        return desired.value;
    }
    var validated = (0, ClientRegistrationEnvironment_js_1.clientRegistrationEnvironmentDetails)(effective, providerEnvironment, "effective", client.name === "codex" || client.name === "kimi"
        ? resolveProviderRequestBudget
        : undefined);
    if (!validated.ok)
        throw validated.error;
    // Preserve explicitly configured server settings, never the ambient process
    // environment. The effective layered view validates precedence and supplies
    // timeout facts; the target file's fragment remains the value being written.
    var environment = (0, ClientRegistrationEnvironment_js_1.clientRegistrationEnvironment)(parsed, providerEnvironment, "fragment");
    if (!environment.ok)
        throw environment.error;
    var registrationEnvironment = client.name === "kimi" &&
        environment.value.REA_MCP_INPUT_SCHEMA_PROFILE === undefined
        ? __assign(__assign({}, environment.value), { REA_MCP_INPUT_SCHEMA_PROFILE: "compact" }) : environment.value;
    var registration = (0, ClientConfigurationDocument_js_1.clientRegistrationEntry)(format, launcher, registrationEnvironment);
    var previous = parsed === null || parsed === void 0 ? void 0 : parsed.servers[identity_js_1.PRODUCT_IDENTITY.mcpServerKey];
    if (client.name === "kimi" &&
        typeof previous === "object" &&
        previous !== null &&
        "enabledTools" in previous)
        registration.enabledTools = previous.enabledTools;
    return __assign(__assign(__assign(__assign({}, registration), (client.name === "codex" || client.name === "grok_build"
        ? {
            startup_timeout_sec: client.name === "codex"
                ? ((_c = positiveTimeout(previous, "startup_timeout_sec")) !== null && _c !== void 0 ? _c : mcpStartupPolicy_js_1.MCP_STARTUP_POLICY.codexStartupTimeoutSeconds)
                : mcpStartupPolicy_js_1.MCP_STARTUP_POLICY.codexStartupTimeoutSeconds,
        }
        : {})), (client.name === "codex"
        ? {
            tool_timeout_sec: (_d = positiveTimeout(previous, "tool_timeout_sec")) !== null && _d !== void 0 ? _d : (0, mcpStartupPolicy_js_1.recommendedMcpToolTimeoutSeconds)(validated.value.timeoutInputs),
        }
        : {})), (client.name === "kimi"
        ? {
            startupTimeoutMs: (_e = positiveTimeout(previous, "startupTimeoutMs")) !== null && _e !== void 0 ? _e : mcpStartupPolicy_js_1.MCP_STARTUP_POLICY.kimiStartupTimeoutMs,
            toolTimeoutMs: (_f = positiveTimeout(previous, "toolTimeoutMs")) !== null && _f !== void 0 ? _f : (0, mcpStartupPolicy_js_1.recommendedMcpToolTimeoutMs)(validated.value.timeoutInputs),
        }
        : {}));
};
var positiveTimeout = function (registration, key) {
    if (typeof registration !== "object" || registration === null)
        return;
    var value = Reflect.get(registration, key);
    return typeof value === "number" && Number.isFinite(value) && value > 0
        ? value
        : undefined;
};
