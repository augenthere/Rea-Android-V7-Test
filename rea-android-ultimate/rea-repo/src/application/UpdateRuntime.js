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
exports.systemUpdateHost = exports.npmReleaseLookup = exports.parseNpmLatestVersion = exports.npmLatestVersionCommand = exports.BUN_LATEST_VERSION_COMMAND = exports.detectBunInstallation = exports.bunGlobalDirectory = exports.detectNpmInstallation = exports.runUpdateCommand = void 0;
var promises_1 = require("node:fs/promises");
var homeDirectory_js_1 = require("../config/homeDirectory.js");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var cross_spawn_1 = require("cross-spawn");
var semver_1 = require("semver");
var identity_js_1 = require("../identity.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var result_js_1 = require("../domain/result.js");
var safeJson_js_1 = require("../domain/safeJson.js");
var Update_js_1 = require("./Update.js");
var UpdateMaintenance_js_1 = require("./UpdateMaintenance.js");
var ClientRegistrationIdentity_js_1 = require("./ClientRegistrationIdentity.js");
/** Run an updater subprocess with complete diagnostics and isolated machine output. */
var runUpdateCommand = function (command, selectedEnvironment, output, workingDirectory) {
    if (output === void 0) { output = "structured"; }
    if (workingDirectory === void 0) { workingDirectory = undefined; }
    return new Promise(function (resolveResult) {
        var _a, _b, _c, _d;
        var executable = command[0], args = command.slice(1);
        if (executable === undefined) {
            resolveResult((0, result_js_1.err)("No executable supplied."));
            return;
        }
        // A fresh installed entry point must not inherit a package runner's invocation identity.
        var environment = (0, ClientRegistrationIdentity_js_1.withoutPackageRunnerIdentity)(selectedEnvironment);
        var child = (0, cross_spawn_1.default)(executable, args, __assign({ stdio: ["ignore", "pipe", "pipe"], env: environment, windowsHide: true }, (workingDirectory === undefined ? {} : { cwd: workingDirectory })));
        var stdout = "";
        var stderr = "";
        (_a = child.stdout) === null || _a === void 0 ? void 0 : _a.setEncoding("utf8");
        (_b = child.stderr) === null || _b === void 0 ? void 0 : _b.setEncoding("utf8");
        (_c = child.stdout) === null || _c === void 0 ? void 0 : _c.on("data", function (chunk) {
            stdout += chunk;
            if (output === "human")
                process.stderr.write(chunk);
        });
        (_d = child.stderr) === null || _d === void 0 ? void 0 : _d.on("data", function (chunk) {
            stderr += chunk;
            if (output === "human")
                process.stderr.write(chunk);
        });
        child.once("error", function (cause) { return resolveResult((0, result_js_1.err)(cause.message)); });
        child.once("close", function (code, signal) {
            return resolveResult(code === 0
                ? (0, result_js_1.ok)(stdout.trim())
                : (0, result_js_1.err)(stderr.trim() ||
                    stdout.trim() ||
                    (signal === null
                        ? "Process exited with code ".concat(String(code), ".")
                        : "Process terminated by ".concat(signal, "."))));
        });
    });
};
exports.runUpdateCommand = runUpdateCommand;
var requireCommandOutput = function (command, environment) { return __awaiter(void 0, void 0, void 0, function () {
    var result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, exports.runUpdateCommand)(command, environment)];
            case 1:
                result = _a.sent();
                if (!result.ok)
                    throw new Error(result.error);
                return [2 /*return*/, result.value];
        }
    });
}); };
/** Resolve the global prefix only when it owns the running package. */
var detectNpmInstallation = function (packageRoot, host) { return __awaiter(void 0, void 0, void 0, function () {
    var canonicalPackageRoot, cause_1, npmRoot, globalPackageRoot, prefix, cause_2, nodeModules, library;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, host.canonicalPath(packageRoot)];
            case 1:
                canonicalPackageRoot = _a.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_1 = _a.sent();
                // best-effort cleanup: optional install-location probing; unknown means not npm-managed.
                void cause_1;
                return [2 /*return*/, undefined];
            case 3:
                _a.trys.push([3, 8, , 9]);
                return [4 /*yield*/, host.globalRoot()];
            case 4:
                npmRoot = _a.sent();
                return [4 /*yield*/, host.canonicalPath((0, node_path_1.resolve)(npmRoot, identity_js_1.PRODUCT_IDENTITY.packageName))];
            case 5:
                globalPackageRoot = _a.sent();
                if (!(canonicalPackageRoot === globalPackageRoot)) return [3 /*break*/, 7];
                return [4 /*yield*/, host.globalPrefix()];
            case 6:
                prefix = _a.sent();
                return [2 /*return*/, prefix.length === 0
                        ? undefined
                        : { manager: "npm", prefix: prefix, packageRoot: canonicalPackageRoot }];
            case 7: return [3 /*break*/, 9];
            case 8:
                cause_2 = _a.sent();
                // The curl installer uses a Unix prefix that may differ from npm's current default.
                void cause_2;
                return [3 /*break*/, 9];
            case 9:
                nodeModules = (0, node_path_1.dirname)(canonicalPackageRoot);
                library = (0, node_path_1.dirname)(nodeModules);
                if ((0, node_path_1.basename)(canonicalPackageRoot) !== identity_js_1.PRODUCT_IDENTITY.packageName ||
                    (0, node_path_1.basename)(nodeModules) !== "node_modules" ||
                    (0, node_path_1.basename)(library) !== "lib")
                    return [2 /*return*/, undefined];
                return [2 /*return*/, {
                        manager: "npm",
                        prefix: (0, node_path_1.dirname)(library),
                        packageRoot: canonicalPackageRoot,
                    }];
        }
    });
}); };
exports.detectNpmInstallation = detectNpmInstallation;
var nonemptyEnvironment = function (value) {
    return value === undefined || value.length === 0 ? undefined : value;
};
/**
 * Bun's global project directory for the selected environment, in Bun's precedence:
 * BUN_INSTALL_GLOBAL_DIR, then $BUN_INSTALL/install/global, then
 * $XDG_CACHE_HOME/.bun/install/global, then ~/.bun/install/global.
 * Resolve against the caller's cwd before reusing the path as a subprocess cwd.
 */
var bunGlobalDirectory = function (environment, platform) {
    var _a;
    var explicit = nonemptyEnvironment(environment.BUN_INSTALL_GLOBAL_DIR);
    if (explicit !== undefined)
        return (0, node_path_1.resolve)(explicit);
    var installRoot = nonemptyEnvironment(environment.BUN_INSTALL);
    if (installRoot !== undefined)
        return (0, node_path_1.resolve)(installRoot, "install", "global");
    var cacheRoot = (_a = nonemptyEnvironment(environment.XDG_CACHE_HOME)) !== null && _a !== void 0 ? _a : (0, homeDirectory_js_1.homeDirectoryFromEnvironment)(environment, platform);
    return (0, node_path_1.resolve)(cacheRoot, ".bun", "install", "global");
};
exports.bunGlobalDirectory = bunGlobalDirectory;
/**
 * Identify the running package as Bun's global installation.
 * Bun walks up to an ancestor project when its global directory has no
 * package.json, so the global manifest must exist before `bun add --global`
 * can be trusted to update this package root.
 */
var detectBunInstallation = function (packageRoot, globalDirectory, host) { return __awaiter(void 0, void 0, void 0, function () {
    var canonicalPackageRoot, globalPackageRoot, _a, cause_3;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 5, , 6]);
                return [4 /*yield*/, host.canonicalPath(packageRoot)];
            case 1:
                canonicalPackageRoot = _b.sent();
                return [4 /*yield*/, host.canonicalPath((0, node_path_1.join)(globalDirectory, "node_modules", identity_js_1.PRODUCT_IDENTITY.packageName))];
            case 2:
                globalPackageRoot = _b.sent();
                _a = canonicalPackageRoot !== globalPackageRoot;
                if (_a) return [3 /*break*/, 4];
                return [4 /*yield*/, host.isFile((0, node_path_1.join)(globalDirectory, "package.json"))];
            case 3:
                _a = !(_b.sent());
                _b.label = 4;
            case 4:
                if (_a)
                    return [2 /*return*/, undefined];
                return [2 /*return*/, {
                        manager: "bun",
                        globalDirectory: globalDirectory,
                        packageRoot: canonicalPackageRoot,
                    }];
            case 5:
                cause_3 = _b.sent();
                // best-effort cleanup: optional install-location probing; unknown means not Bun-managed.
                void cause_3;
                return [2 /*return*/, undefined];
            case 6: return [2 /*return*/];
        }
    });
}); };
exports.detectBunInstallation = detectBunInstallation;
var INVALID_NPM_RELEASE_METADATA = "Invalid npm release metadata: expected a version string or a single-element version array.";
/** bun info arguments for dist-tags.latest; Bun resolves its configured registry. */
exports.BUN_LATEST_VERSION_COMMAND = [
    "bun",
    "info",
    identity_js_1.PRODUCT_IDENTITY.packageName,
    "dist-tags.latest",
    "--json",
];
/** npm view arguments for dist-tags.latest, scoped to the owning prefix when known. */
var npmLatestVersionCommand = function (installation) { return __spreadArray(__spreadArray([
    "npm",
    "view",
    "--global"
], (installation === undefined ? [] : ["--prefix", installation.prefix]), true), [
    identity_js_1.PRODUCT_IDENTITY.packageName,
    "dist-tags.latest",
    "--json",
    "--fetch-retries=0",
    "--fetch-timeout=10000",
], false); };
exports.npmLatestVersionCommand = npmLatestVersionCommand;
/**
 * Read one latest version from `npm view --json`.
 * npm 11 emits a JSON string. npm 12 emits that string as a one-element array.
 */
var parseNpmLatestVersion = function (metadata) {
    var decoded = (0, safeJson_js_1.safeParseJson)(metadata);
    if (!decoded.ok)
        return (0, result_js_1.err)(decoded.error);
    var version = readNpmLatestVersion(decoded.value);
    return version === undefined
        ? (0, result_js_1.err)(INVALID_NPM_RELEASE_METADATA)
        : (0, result_js_1.ok)(version);
};
exports.parseNpmLatestVersion = parseNpmLatestVersion;
var readNpmLatestVersion = function (value) {
    if (typeof value === "string")
        return nonemptyVersion(value);
    if (!Array.isArray(value) || value.length !== 1)
        return undefined;
    var only = value[0];
    return typeof only === "string" ? nonemptyVersion(only) : undefined;
};
var nonemptyVersion = function (value) {
    return value.length === 0 ? undefined : value;
};
/** Classify `npm view` or `bun info` output as a version or a lookup failure. */
var npmReleaseLookup = function (response) {
    if (!response.ok)
        return (0, result_js_1.err)({ kind: "unavailable", detail: response.error });
    var parsed = (0, exports.parseNpmLatestVersion)(response.value);
    return parsed.ok
        ? (0, result_js_1.ok)(parsed.value)
        : (0, result_js_1.err)({ kind: "invalid-metadata", detail: parsed.error });
};
exports.npmReleaseLookup = npmReleaseLookup;
var isFile = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.stat)(path)];
            case 1: return [2 /*return*/, (_a.sent()).isFile()];
            case 2:
                cause_4 = _a.sent();
                // best-effort cleanup: a missing or unreadable manifest is not an owned Bun global project.
                void cause_4;
                return [2 /*return*/, false];
            case 3: return [2 /*return*/];
        }
    });
}); };
/**
 * Environment and working directory for package-manager subprocesses.
 * Bun commands run inside the identified global project with that directory
 * pinned, so the caller's current project and Bun's ancestor search are never
 * selected. npm keeps the caller's working directory; its prefix is explicit.
 */
var packageManagerContext = function (installation, environment) {
    return (installation === null || installation === void 0 ? void 0 : installation.manager) === "bun"
        ? {
            environment: __assign(__assign({}, environment), { BUN_INSTALL_GLOBAL_DIR: installation.globalDirectory }),
            workingDirectory: installation.globalDirectory,
        }
        : { environment: environment, workingDirectory: undefined };
};
/** Create package-manager, registry, verification, and read-only maintenance effects. */
var systemUpdateHost = function (packageRoot, home, environment) {
    if (packageRoot === void 0) { packageRoot = (0, node_url_1.fileURLToPath)(new URL("../..", import.meta.url)); }
    if (home === void 0) { home = undefined; }
    if (environment === void 0) { environment = process.env; }
    var resources = new ArtifactResourceScope_js_1.ArtifactResourceScope();
    return {
        installation: function () { return __awaiter(void 0, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, (0, exports.detectBunInstallation)(packageRoot, (0, exports.bunGlobalDirectory)(environment, process.platform), { canonicalPath: promises_1.realpath, isFile: isFile })];
                    case 1: return [2 /*return*/, (_a = (_b.sent())) !== null && _a !== void 0 ? _a : (0, exports.detectNpmInstallation)(packageRoot, {
                            canonicalPath: promises_1.realpath,
                            globalRoot: function () {
                                return requireCommandOutput(["npm", "root", "--global"], environment);
                            },
                            globalPrefix: function () {
                                return requireCommandOutput(["npm", "prefix", "--global"], environment);
                            },
                        })];
                }
            });
        }); },
        latestVersion: function (installation) { return __awaiter(void 0, void 0, void 0, function () {
            var context, version, bunVersion, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        context = packageManagerContext(installation, environment);
                        if (!((installation === null || installation === void 0 ? void 0 : installation.manager) === "bun")) return [3 /*break*/, 2];
                        return [4 /*yield*/, (0, exports.runUpdateCommand)(["bun", "--version"], context.environment, "structured", context.workingDirectory)];
                    case 1:
                        version = _b.sent();
                        if (!version.ok)
                            return [2 /*return*/, (0, result_js_1.err)({ kind: "unavailable", detail: version.error })];
                        bunVersion = (0, semver_1.valid)(version.value);
                        // bun info was introduced in 1.2.17; older releases reserve the command.
                        if (bunVersion === null || (0, semver_1.lt)(bunVersion, "1.2.17"))
                            return [2 /*return*/, (0, result_js_1.err)({
                                    kind: "unsupported-package-manager",
                                    detail: "REA updates for Bun global installations require Bun 1.2.17 or later; bun --version returned ".concat(JSON.stringify(version.value), ". Upgrade Bun manually, then rerun rea update."),
                                })];
                        _b.label = 2;
                    case 2:
                        _a = exports.npmReleaseLookup;
                        return [4 /*yield*/, (0, exports.runUpdateCommand)((installation === null || installation === void 0 ? void 0 : installation.manager) === "bun"
                                ? exports.BUN_LATEST_VERSION_COMMAND
                                : (0, exports.npmLatestVersionCommand)(installation), context.environment, "structured", context.workingDirectory)];
                    case 3: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
                }
            });
        }); },
        installVersion: function (installation, version, output) { return __awaiter(void 0, void 0, void 0, function () {
            var context, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        context = packageManagerContext(installation, environment);
                        return [4 /*yield*/, (0, exports.runUpdateCommand)((0, Update_js_1.updateInstallCommand)(installation, version), context.environment, output, context.workingDirectory)];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, result.ok ? (0, result_js_1.ok)(undefined) : result];
                }
            });
        }); },
        installedVersion: function (installation) {
            return (0, exports.runUpdateCommand)([
                process.execPath,
                (0, node_path_1.join)(installation.packageRoot, "scripts", "rea.mjs"),
                "--version",
            ], environment);
        },
        planMaintenance: function (installation) {
            return (0, UpdateMaintenance_js_1.planIntegrationMaintenance)(home !== null && home !== void 0 ? home : (0, homeDirectory_js_1.homeDirectoryFromEnvironment)(environment, process.platform), (0, node_path_1.join)(installation.packageRoot, "scripts", "rea.mjs"), environment, function (command) { return (0, exports.runUpdateCommand)(command, environment); }, resources);
        },
        close: function () { return __awaiter(void 0, void 0, void 0, function () {
            var cause_5;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, resources.close()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, undefined];
                    case 2:
                        cause_5 = _a.sent();
                        return [2 /*return*/, "Update resource cleanup failed: ".concat(cause_5 instanceof Error ? cause_5.message : String(cause_5))];
                    case 3: return [2 /*return*/];
                }
            });
        }); },
    };
};
exports.systemUpdateHost = systemUpdateHost;
