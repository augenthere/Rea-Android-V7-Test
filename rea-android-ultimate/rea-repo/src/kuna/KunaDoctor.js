"use strict";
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
exports.inspectKunaProvider = void 0;
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var KunaConfiguration_js_1 = require("./KunaConfiguration.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var KunaInstallation_js_1 = require("./KunaInstallation.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
/** Settings a registration may carry; only those the caller set explicitly. */
var REGISTRATION_SETTINGS = [
    "REA_KUNA_COMMAND",
    "REA_KUNA_CACHE_DIR",
    "REA_KUNA_CACHE_MAX_BYTES",
    "REA_KUNA_PROJECT_TIMEOUT_MS",
    "REA_KUNA_TIMEOUT_MS",
    "REA_KUNA_JOBS",
];
/** Project Kuna readiness into the doctor contract without writing anything. */
var inspectKunaProvider = function (environment_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([environment_1], args_1, true), void 0, function (environment, platform, options) {
        var installation, cause_1, configured, value, _a;
        var _b;
        if (platform === void 0) { platform = process.platform; }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _c.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, (0, KunaInstallation_js_1.inspectKunaInstallation)(environment, {
                            platform: platform,
                            fileCloseResources: options.fileCloseResources,
                        })];
                case 1:
                    installation = _c.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cause_1 = _c.sent();
                    if (!(cause_1 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure))
                        throw cause_1;
                    return [2 /*return*/, {
                            id: KunaRelease_js_1.KUNA_PROVIDER_ID,
                            configured: environment.REA_KUNA_COMMAND !== undefined,
                            available: false,
                            providerVersion: null,
                            registrationEnvironment: {},
                            checks: [
                                {
                                    name: "installation",
                                    ok: false,
                                    code: "cleanup_incomplete",
                                    detail: "Kuna installation inspection could not confirm file cleanup: ".concat(cause_1 instanceof Error ? cause_1.message : String(cause_1)),
                                    remediation: null,
                                    classification: "config_drift",
                                    details: { cleanup_incomplete: true },
                                },
                            ],
                        }];
                case 3:
                    configured = environment.REA_KUNA_COMMAND !== undefined &&
                        environment.REA_KUNA_COMMAND.length > 0;
                    if (!installation.ok)
                        return [2 /*return*/, {
                                id: KunaRelease_js_1.KUNA_PROVIDER_ID,
                                configured: configured,
                                available: false,
                                providerVersion: null,
                                registrationEnvironment: {},
                                checks: [installationFailure(installation.error, configured)],
                            }];
                    value = installation.value;
                    _b = {
                        id: KunaRelease_js_1.KUNA_PROVIDER_ID,
                        configured: configured,
                        available: true,
                        providerVersion: value.version,
                        registrationEnvironment: Object.fromEntries(REGISTRATION_SETTINGS.flatMap(function (name) {
                            var setting = environment[name];
                            return setting === undefined ? [] : [[name, setting]];
                        }))
                    };
                    _a = [{
                            name: "installation",
                            ok: true,
                            code: null,
                            detail: "".concat(value.executable, " reports Kuna ").concat(value.version, " (sha256 ").concat(value.sha256, ")").concat(value.verified
                                ? "."
                                : "; REA verified ".concat(KunaRelease_js_1.KUNA_VERIFIED_VERSION, ", so this release's project layout is unverified.")),
                            remediation: null,
                            classification: "config_drift",
                            details: {
                                executable: value.executable,
                                version: value.version,
                                verified_version: KunaRelease_js_1.KUNA_VERIFIED_VERSION,
                                sha256: value.sha256,
                            },
                        }];
                    return [4 /*yield*/, cacheCheck(environment, platform)];
                case 4: return [2 /*return*/, (_b.checks = _a.concat([
                        _c.sent()
                    ]),
                        _b)];
            }
        });
    });
};
exports.inspectKunaProvider = inspectKunaProvider;
var installationFailure = function (failure, configured) { return ({
    name: "installation",
    ok: false,
    code: failure.code,
    detail: failure.reason,
    remediation: failure.code === "unsupported_host"
        ? KunaRelease_js_1.KUNA_UNSUPPORTED_HOST_REMEDIATION
        : failure.code === "version_unresolved"
            ? KunaRelease_js_1.KUNA_VERSION_PROBE_REMEDIATION
            : KunaRelease_js_1.KUNA_COMMAND_REMEDIATION,
    classification: failure.code === "unsupported_host"
        ? "unsupported_host"
        : configured
            ? "config_drift"
            : "missing_analysis_engine",
    details: failure.diagnostics,
}); };
/** The cache root may not exist yet; doctor reports it without creating it. */
var cacheCheck = function (environment, platform) { return __awaiter(void 0, void 0, void 0, function () {
    var configuration, _a, cacheRoot, cacheMaxBytes, details, cause_2, creatable;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                configuration = (0, KunaConfiguration_js_1.readKunaConfiguration)(environment, platform);
                if (!configuration.ok)
                    return [2 /*return*/, {
                            name: "cache",
                            ok: false,
                            code: configuration.error.code,
                            detail: configuration.error.reason,
                            remediation: KunaRelease_js_1.KUNA_COMMAND_REMEDIATION,
                            classification: "config_drift",
                        }];
                _a = configuration.value, cacheRoot = _a.cacheRoot, cacheMaxBytes = _a.cacheMaxBytes;
                details = { cache_root: cacheRoot, cache_max_bytes: cacheMaxBytes };
                _b.label = 1;
            case 1:
                _b.trys.push([1, 4, , 7]);
                return [4 /*yield*/, (0, promises_1.stat)(cacheRoot)];
            case 2:
                if (!(_b.sent()).isDirectory())
                    return [2 /*return*/, {
                            name: "cache",
                            ok: false,
                            code: "open_options_invalid",
                            detail: "The Kuna cache root ".concat(cacheRoot, " exists but is not a directory."),
                            remediation: "Set REA_KUNA_CACHE_DIR to a directory REA may own, or remove the conflicting file.",
                            classification: "config_drift",
                            details: details,
                        }];
                return [4 /*yield*/, (0, promises_1.access)(cacheRoot, node_fs_1.constants.W_OK | node_fs_1.constants.X_OK)];
            case 3:
                _b.sent();
                return [3 /*break*/, 7];
            case 4:
                cause_2 = _b.sent();
                if (!(cause_2 instanceof Error && "code" in cause_2 && cause_2.code === "ENOENT")) return [3 /*break*/, 6];
                return [4 /*yield*/, nearestDirectoryWritable(cacheRoot)];
            case 5:
                creatable = _b.sent();
                return [2 /*return*/, creatable.ok
                        ? {
                            name: "cache",
                            ok: true,
                            code: null,
                            detail: "REA creates the Kuna project cache at ".concat(cacheRoot, " on first use."),
                            remediation: null,
                            classification: "config_drift",
                            details: details,
                        }
                        : {
                            name: "cache",
                            ok: false,
                            code: "open_options_invalid",
                            detail: "REA cannot create the Kuna cache root ".concat(cacheRoot, ": ").concat(creatable.reason),
                            remediation: "Set REA_KUNA_CACHE_DIR to a directory the REA process user can create or write.",
                            classification: "config_drift",
                            details: details,
                        }];
            case 6: return [2 /*return*/, {
                    name: "cache",
                    ok: false,
                    code: "open_options_invalid",
                    detail: "REA cannot write the Kuna cache root ".concat(cacheRoot, ": ").concat(cause_2 instanceof Error ? cause_2.message : String(cause_2)),
                    remediation: "Set REA_KUNA_CACHE_DIR to a directory the REA process user can write.",
                    classification: "config_drift",
                    details: details,
                }];
            case 7: return [2 /*return*/, {
                    name: "cache",
                    ok: true,
                    code: null,
                    detail: "Kuna project exports are cached in ".concat(cacheRoot, " (at most ").concat(String(cacheMaxBytes), " bytes)."),
                    remediation: null,
                    classification: "config_drift",
                    details: details,
                }];
        }
    });
}); };
/** Whether the nearest existing ancestor is a directory REA may create entries in. */
var nearestDirectoryWritable = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var candidate, cause_3, missing, parent_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                candidate = (0, node_path_1.dirname)(path);
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.stat)(candidate)];
            case 2:
                if (!(_a.sent()).isDirectory())
                    return [2 /*return*/, { ok: false, reason: "".concat(candidate, " is not a directory.") }];
                return [4 /*yield*/, (0, promises_1.access)(candidate, node_fs_1.constants.W_OK | node_fs_1.constants.X_OK)];
            case 3:
                _a.sent();
                return [2 /*return*/, { ok: true }];
            case 4:
                cause_3 = _a.sent();
                missing = cause_3 instanceof Error && "code" in cause_3 && cause_3.code === "ENOENT";
                parent_1 = (0, node_path_1.dirname)(candidate);
                if (!missing || parent_1 === candidate)
                    return [2 /*return*/, {
                            ok: false,
                            reason: "".concat(candidate, " is not writable: ").concat(cause_3 instanceof Error ? cause_3.message : String(cause_3)),
                        }];
                candidate = parent_1;
                return [3 /*break*/, 5];
            case 5: return [3 /*break*/, 1];
            case 6: return [2 /*return*/];
        }
    });
}); };
