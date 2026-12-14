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
exports.systemUninstallHost = exports.runUninstall = exports.isUninstallFailure = void 0;
var ClientConfigurationDocument_js_1 = require("./ClientConfigurationDocument.js");
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var homeDirectory_js_1 = require("../config/homeDirectory.js");
var node_path_1 = require("node:path");
var write_file_atomic_1 = require("write-file-atomic");
var zod_1 = require("zod");
var identity_js_1 = require("../identity.js");
var SetupSkill_js_1 = require("./SetupSkill.js");
var ClientRegistrationIdentity_js_1 = require("./ClientRegistrationIdentity.js");
var CurrentEntrypointPath_js_1 = require("../process/CurrentEntrypointPath.js");
var DshCordisPatch_js_1 = require("./DshCordisPatch.js");
var ClientConfigPath_js_1 = require("./ClientConfigPath.js");
var SetupRecoveryBackup_js_1 = require("./SetupRecoveryBackup.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var SupportedClients_js_1 = require("./SupportedClients.js");
var MsixPackageStorage_js_1 = require("./MsixPackageStorage.js");
var UninstallFailure_js_1 = require("./UninstallFailure.js");
Object.defineProperty(exports, "isUninstallFailure", { enumerable: true, get: function () { return UninstallFailure_js_1.isUninstallFailure; } });
var systemFileSystem = function (resources) { return ({
    readText: function (path) { return (0, RegularFileRead_js_1.readRegularFileText)(path, { resources: resources }); },
    readRegularText: function (path) { return (0, SetupSkill_js_1.readSkillFile)(path, resources); },
    copy: function (source, destination) {
        return (0, promises_1.copyFile)(source, destination, node_fs_1.constants.COPYFILE_EXCL);
    },
    writeText: function (path, contents) {
        return (0, write_file_atomic_1.default)(path, contents, { encoding: "utf8" });
    },
    stat: function (path) { return (0, promises_1.lstat)(path); },
    realpath: function (path) { return (0, promises_1.realpath)(path); },
    remove: function (path, recursive) {
        if (recursive === void 0) { recursive = true; }
        return (0, promises_1.rm)(path, { recursive: recursive });
    },
    removeEmptyDirectory: function (path) { return (0, promises_1.rmdir)(path); },
}); };
/**
 * Remove only REA-owned registrations and managed files, optionally including
 * local state. A client configuration that cannot be read safely stops the
 * operation before anything is removed; one that fails during removal stops
 * the remaining removals.
 */
var runUninstall = function (purgeData_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([purgeData_1], args_1, true), void 0, function (purgeData, host) {
        var result, primaryFailure, failed, clients, blocked, _a, clients_1, client, blocking, skillBlocker, items_1, _b, reported, cause_1, cleanupFailure, cause_2, items;
        var _c, _d;
        if (host === void 0) { host = (0, exports.systemUninstallHost)(); }
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    failed = false;
                    _e.label = 1;
                case 1:
                    _e.trys.push([1, 11, , 12]);
                    return [4 /*yield*/, host.clients()];
                case 2:
                    clients = _e.sent();
                    blocked = [];
                    _a = 0, clients_1 = clients;
                    _e.label = 3;
                case 3:
                    if (!(_a < clients_1.length)) return [3 /*break*/, 6];
                    client = clients_1[_a];
                    return [4 /*yield*/, host.inspectClient(client)];
                case 4:
                    blocking = _e.sent();
                    if (blocking !== undefined)
                        blocked.push(blocking);
                    _e.label = 5;
                case 5:
                    _a++;
                    return [3 /*break*/, 3];
                case 6: return [4 /*yield*/, ((_c = host.inspectSkill) === null || _c === void 0 ? void 0 : _c.call(host))];
                case 7:
                    skillBlocker = _e.sent();
                    if (skillBlocker !== undefined)
                        blocked.push(skillBlocker);
                    if (!(blocked.length > 0)) return [3 /*break*/, 8];
                    _b = __spreadArray(__spreadArray([], blocked, true), [
                        item("uninstall", "skipped", "No REA registration, skill, or data was removed. Repair each failed configuration, then rerun uninstall."),
                    ], false);
                    return [3 /*break*/, 10];
                case 8: return [4 /*yield*/, removeAll(clients, purgeData, host)];
                case 9:
                    _b = _e.sent();
                    _e.label = 10;
                case 10:
                    items_1 = _b;
                    items_1.push({
                        name: "analysis_engine",
                        status: "retained",
                        detail: "Hopper is not owned by REA uninstall.",
                    });
                    reported = collapseUninstallItems(items_1);
                    result = {
                        status: reported.some(function (_a) {
                            var status = _a.status;
                            return status === "failed";
                        })
                            ? "failed"
                            : "complete",
                        items: reported,
                    };
                    return [3 /*break*/, 12];
                case 11:
                    cause_1 = _e.sent();
                    failed = true;
                    primaryFailure = cause_1;
                    return [3 /*break*/, 12];
                case 12:
                    _e.trys.push([12, 14, , 15]);
                    return [4 /*yield*/, ((_d = host.close) === null || _d === void 0 ? void 0 : _d.call(host))];
                case 13:
                    cleanupFailure = _e.sent();
                    return [3 /*break*/, 15];
                case 14:
                    cause_2 = _e.sent();
                    cleanupFailure = "Uninstall resource cleanup failed: ".concat(cause_2 instanceof Error ? cause_2.message : String(cause_2));
                    return [3 /*break*/, 15];
                case 15:
                    if (failed) {
                        if (cleanupFailure !== undefined)
                            throw new AggregateError([primaryFailure, new Error(cleanupFailure)], "Uninstall failed and its resource cleanup remains incomplete.", { cause: primaryFailure });
                        throw primaryFailure;
                    }
                    if (result === undefined)
                        throw new Error("Uninstall result was not produced.");
                    if (cleanupFailure === undefined)
                        return [2 /*return*/, result];
                    items = collapseUninstallItems(__spreadArray(__spreadArray([], result.items, true), [
                        item("uninstall_cleanup", "failed", cleanupFailure),
                    ], false));
                    return [2 /*return*/, { status: "failed", items: items }];
            }
        });
    });
};
exports.runUninstall = runUninstall;
/**
 * Each client is reread when it is edited, so a concurrent change is never
 * overwritten. A client that fails then still stops the remaining removals.
 */
var removeAll = function (clients, purgeData, host) { return __awaiter(void 0, void 0, void 0, function () {
    var items, _i, clients_2, client, removed, _a, _b, _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                items = [];
                _i = 0, clients_2 = clients;
                _f.label = 1;
            case 1:
                if (!(_i < clients_2.length)) return [3 /*break*/, 4];
                client = clients_2[_i];
                return [4 /*yield*/, host.removeClient(client)];
            case 2:
                removed = _f.sent();
                items.push(removed);
                if (removed.status === "failed")
                    return [2 /*return*/, __spreadArray(__spreadArray([], items, true), [
                            item("uninstall", "skipped", "Uninstall stopped at this failure; the items above report what changed. Repair the failed configuration, then rerun uninstall."),
                        ], false)];
                _f.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4:
                _b = (_a = items).push;
                return [4 /*yield*/, host.removeSkill()];
            case 5:
                _b.apply(_a, [_f.sent()]);
                if (!purgeData) return [3 /*break*/, 7];
                _d = (_c = items.push).apply;
                _e = [items];
                return [4 /*yield*/, host.purgeData()];
            case 6:
                _d.apply(_c, _e.concat([(_f.sent())]));
                _f.label = 7;
            case 7: return [2 /*return*/, items];
        }
    });
}); };
/** Create uninstall effects contained to detected client configs and REA-owned paths. */
var systemUninstallHost = function (selectedHome, selectedFileSystem, environment, platform) {
    if (selectedHome === void 0) { selectedHome = undefined; }
    if (selectedFileSystem === void 0) { selectedFileSystem = undefined; }
    if (environment === void 0) { environment = process.env; }
    if (platform === void 0) { platform = process.platform; }
    var home = selectedHome !== null && selectedHome !== void 0 ? selectedHome : (0, homeDirectory_js_1.homeDirectoryFromEnvironment)(environment, platform);
    var resources = new ArtifactResourceScope_js_1.ArtifactResourceScope();
    var fileSystem = selectedFileSystem !== null && selectedFileSystem !== void 0 ? selectedFileSystem : systemFileSystem(resources);
    // Set with the client list: the package view that redirects this
    // process's AppData writes, if any.
    var redirection;
    var clientWriteBlocker = function (client) {
        var _a;
        return (_a = (0, SupportedClients_js_1.registrationWriteBlocker)(client, "uninstall")) !== null && _a !== void 0 ? _a : (0, MsixPackageStorage_js_1.redirectedWriteBlocker)(redirection, [client.configPath], "uninstall");
    };
    var skillWriteBlocker = function (path) {
        return (0, MsixPackageStorage_js_1.redirectedWriteBlocker)(redirection, [path], "uninstall");
    };
    return {
        clients: function () {
            var clients = (0, SupportedClients_js_1.supportedClients)(home, platform, environment);
            redirection = (0, SupportedClients_js_1.appDataRedirection)(clients);
            return Promise.resolve(clients.flatMap(function (client) { return __spreadArray(__spreadArray([], uninstallConfigPaths(client).map(function (configPath) { return (__assign(__assign({}, client), { configPath: configPath })); }), true), (client.zcodeFallbackPath === undefined
                ? []
                : [
                    __assign(__assign({}, client), { configPath: client.zcodeFallbackPath, format: "zcode_fallback" }),
                ]), true); }));
        },
        inspectClient: function (client) { return __awaiter(void 0, void 0, void 0, function () {
            var read, removal, blocker;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, readClientConfiguration(client, fileSystem)];
                    case 1:
                        read = _a.sent();
                        if (read.kind === "item")
                            return [2 /*return*/, read.item.status === "failed" ? read.item : undefined];
                        removal = clientRegistrationRemoval(read.parsed, client);
                        if (!removal.removeNative && removal.legacyPath === undefined)
                            return [2 /*return*/, undefined];
                        blocker = clientWriteBlocker(client);
                        return [2 /*return*/, blocker === undefined
                                ? undefined
                                : item(client.name, "failed", blocker)];
                }
            });
        }); },
        removeClient: function (client) {
            return removeClient(client, fileSystem, resources, function () {
                return clientWriteBlocker(client);
            });
        },
        inspectSkill: function () { return __awaiter(void 0, void 0, void 0, function () {
            var _i, _a, destination, inspected, blocker;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _i = 0, _a = (0, SetupSkill_js_1.skillDestinations)(home, undefined, environment, platform);
                        _b.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 4];
                        destination = _a[_i];
                        return [4 /*yield*/, inspectManagedSkill(destination.path, destination.client, fileSystem)];
                    case 2:
                        inspected = _b.sent();
                        if ((inspected === null || inspected === void 0 ? void 0 : inspected.status) === "failed")
                            return [2 /*return*/, inspected];
                        if (inspected !== undefined)
                            return [3 /*break*/, 3];
                        blocker = skillWriteBlocker(destination.path);
                        if (blocker !== undefined)
                            return [2 /*return*/, item("skill", "failed", blocker)];
                        _b.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/, undefined];
                }
            });
        }); },
        removeSkill: function () {
            return removeManagedSkills(home, fileSystem, environment, platform, skillWriteBlocker);
        },
        purgeData: function () { return purgeManagedData((0, node_path_1.join)(home, ".rea"), fileSystem); },
        close: function () { return __awaiter(void 0, void 0, void 0, function () {
            var cause_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, resources.close()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, undefined];
                    case 2:
                        cause_3 = _a.sent();
                        return [2 /*return*/, "Uninstall resource cleanup failed: ".concat(cause_3 instanceof Error ? cause_3.message : String(cause_3))];
                    case 3: return [2 /*return*/];
                }
            });
        }); },
    };
};
exports.systemUninstallHost = systemUninstallHost;
/**
 * Every user file that can hold REA's registration for one client. An MSIX
 * package can read either its private copy or the AppData file, and earlier
 * setups wrote the AppData file, so both lose REA's entry.
 */
var uninstallConfigPaths = function (client) {
    var _a;
    return __spreadArray([], new Set(__spreadArray(__spreadArray([], ((_a = client.configPaths) !== null && _a !== void 0 ? _a : [client.configPath]), true), (client.msixPackage === undefined
        ? []
        : [
            client.msixPackage.privateConfigPath,
            client.msixPackage.appDataConfigPath,
        ]), true)), true);
};
/** Whether removal would change this configuration. */
var registrationPresent = function (parsed) {
    var name = identity_js_1.PRODUCT_IDENTITY.mcpServerKey;
    return (Object.hasOwn(parsed.servers, name) ||
        // Beside a native OpenCode V2 table, OpenCode also loads a V1 `mcp.rea`.
        (0, ClientConfigurationDocument_js_1.legacyClientServerPath)(parsed, name) !== undefined ||
        // Harness ownership is the stable entry id. A stale or malformed launcher
        // still belongs to that id, and so does a direct patch that projects no row.
        (parsed.dialect === "dsh" && (0, DshCordisPatch_js_1.dshDocument)(parsed.document).carriesEntry));
};
var readClientConfiguration = function (client, fileSystem) { return __awaiter(void 0, void 0, void 0, function () {
    var resolved, transactionPath, original, cause_4, readFailure, parsed;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (client.configPathError !== undefined)
                    return [2 /*return*/, itemRead(item(client.name, "failed", client.configPathError))];
                if (client.format === "unsupported")
                    return [2 /*return*/, itemRead(item(client.name, "skipped", (_a = (0, SupportedClients_js_1.manualRegistrationRemediation)(client.name)) !== null && _a !== void 0 ? _a : "This client has no documented local MCP configuration boundary."))];
                return [4 /*yield*/, resolveUninstallConfigPath(client, fileSystem)];
            case 1:
                resolved = _b.sent();
                if (typeof resolved !== "string")
                    return [2 /*return*/, itemRead(resolved)];
                transactionPath = resolved;
                _b.label = 2;
            case 2:
                _b.trys.push([2, 4, , 5]);
                return [4 /*yield*/, fileSystem.readText(transactionPath)];
            case 3:
                original = _b.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_4 = _b.sent();
                readFailure = cause_4 instanceof RegularFileRead_js_1.RegularFileCleanupFailure &&
                    cause_4.outcome.kind === "failed"
                    ? cause_4.outcome.cause
                    : cause_4;
                return [2 /*return*/, itemRead(isMissing(readFailure)
                        ? item(client.name, "skipped", "Configuration does not exist.")
                        : item(client.name, "failed", readFailure instanceof RegularFileRead_js_1.InvalidUtf8FileError
                            ? "Configuration is not valid UTF-8 and was not changed. Repair it, then rerun uninstall."
                            : "Configuration could not be read. Check file permissions, then rerun uninstall."))];
            case 5:
                try {
                    parsed = (0, ClientConfigurationDocument_js_1.parseClientConfiguration)(original, client.format);
                    return [2 /*return*/, { kind: "configuration", transactionPath: transactionPath, original: original, parsed: parsed }];
                }
                catch (cause) {
                    return [2 /*return*/, itemRead(item(client.name, "failed", cause instanceof ClientConfigurationDocument_js_1.ClientConfigurationShapeError
                            ? "Configuration was not changed: ".concat(cause.message, ". Repair it, then rerun uninstall.")
                            : "Configuration is not valid ".concat(client.format === "toml" || client.format === "grok" ? "TOML" : client.format === "opencode" ? "JSONC" : client.format === "hermes" || client.format === "dsh" ? "YAML" : "JSON", " and was not changed. Repair it, then rerun uninstall.")))];
                }
                return [2 /*return*/];
        }
    });
}); };
var itemRead = function (result) { return ({
    kind: "item",
    item: result,
}); };
/**
 * Share the exact ownership and applicability decision with preflight. A
 * removable legacy entry carries its document path, so removal edits exactly
 * the entry this decision admitted.
 */
var clientRegistrationRemoval = function (parsed, client) {
    var name = identity_js_1.PRODUCT_IDENTITY.mcpServerKey;
    if (parsed.dialect === "dsh" &&
        (0, DshCordisPatch_js_1.dshDocument)(parsed.document).hasUnknownStructure)
        return { removeNative: false, legacyPath: undefined };
    var legacyPath = (0, ClientConfigurationDocument_js_1.legacyClientServerPath)(parsed, name);
    return {
        removeNative: (parsed.dialect === "dsh" && (0, DshCordisPatch_js_1.dshDocument)(parsed.document).carriesEntry) ||
            (Object.hasOwn(parsed.servers, name) &&
                isOwnedRegistration(parsed.servers[name], client)),
        legacyPath: legacyPath !== undefined &&
            isOwnedRegistration(parsed.legacyServers[name], client)
            ? legacyPath
            : undefined,
    };
};
/** Preserve the bytes uninstall is about to edit and return the backup holding them. */
var backupClientConfiguration = function (client, transactionPath, original, options) { return __awaiter(void 0, void 0, void 0, function () {
    var failed, preserved, cause_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                failed = function (detail) {
                    return item(client.name, "failed", "Configuration could not be backed up, so no change was made. ".concat(detail));
                };
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, SetupRecoveryBackup_js_1.preserveCurrentRecoveryBackup)("".concat(client.configPath, ".rea.backup"), transactionPath, original, options)];
            case 2:
                preserved = _a.sent();
                if (preserved.ok)
                    return [2 /*return*/, preserved.value];
                if (preserved.error.kind === "occupied")
                    return [2 /*return*/, failed("".concat(preserved.error.detail, ". Move that file aside, then rerun uninstall."))];
                return [3 /*break*/, 4];
            case 3:
                cause_5 = _a.sent();
                // The resource scope retains a backup handle whose close failed.
                if (!(cause_5 instanceof RegularFileRead_js_1.RegularFileCleanupFailure))
                    throw cause_5;
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/, failed("Check file permissions, then rerun uninstall.")];
        }
    });
}); };
var removeClient = function (client, fileSystem, resources, writeBlocker) { return __awaiter(void 0, void 0, void 0, function () {
    var read, transactionPath, original, parsed, name, _a, removeNative, legacyPath, removeLegacy, blocker, remaining, document, editedPaths, backupPath, readback, _b, cause_6, restoreCause_1;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0: return [4 /*yield*/, readClientConfiguration(client, fileSystem)];
            case 1:
                read = _c.sent();
                if (read.kind === "item")
                    return [2 /*return*/, read.item];
                transactionPath = read.transactionPath, original = read.original, parsed = read.parsed;
                name = identity_js_1.PRODUCT_IDENTITY.mcpServerKey;
                if (parsed.dialect === "dsh" &&
                    (0, DshCordisPatch_js_1.dshDocument)(parsed.document).hasUnknownStructure)
                    return [2 /*return*/, item(client.name, "retained", "A Cordis expression may produce registration rows, so the patch was retained without changes.")];
                if (!registrationPresent(parsed))
                    return [2 /*return*/, item(client.name, "skipped", "REA registration is absent.")];
                _a = clientRegistrationRemoval(parsed, client), removeNative = _a.removeNative, legacyPath = _a.legacyPath;
                removeLegacy = legacyPath !== undefined;
                if (!removeNative && !removeLegacy)
                    return [2 /*return*/, item(client.name, "retained", "The rea-named registration is not REA-owned.")];
                blocker = writeBlocker === null || writeBlocker === void 0 ? void 0 : writeBlocker();
                if (blocker !== undefined)
                    return [2 /*return*/, item(client.name, "failed", blocker)];
                remaining = __assign({}, parsed.servers);
                if (removeNative)
                    delete remaining[name];
                document = (0, ClientConfigurationDocument_js_1.withClientServers)(parsed, remaining, removeLegacy ? name : undefined);
                editedPaths = __spreadArray(__spreadArray([], (removeNative ? [(0, ClientConfigurationDocument_js_1.clientServerPath)(parsed, name)] : []), true), (legacyPath === undefined ? [] : [legacyPath]), true);
                return [4 /*yield*/, backupClientConfiguration(client, transactionPath, original, {
                        copy: function (source, destination) { return fileSystem.copy(source, destination); },
                        resources: resources,
                    })];
            case 2:
                backupPath = _c.sent();
                if (typeof backupPath !== "string")
                    return [2 /*return*/, backupPath];
                _c.label = 3;
            case 3:
                _c.trys.push([3, 6, , 11]);
                return [4 /*yield*/, fileSystem.writeText(transactionPath, (0, ClientConfigurationDocument_js_1.serializeClientConfiguration)(document, client.format, original, editedPaths))];
            case 4:
                _c.sent();
                _b = ClientConfigurationDocument_js_1.parseClientConfiguration;
                return [4 /*yield*/, fileSystem.readText(transactionPath)];
            case 5:
                readback = _b.apply(void 0, [_c.sent(), client.format]);
                if ((removeNative && Object.hasOwn(readback.servers, name)) ||
                    (readback.dialect === "dsh" &&
                        (0, DshCordisPatch_js_1.dshDocument)(readback.document).carriesEntry) ||
                    (removeLegacy && Object.hasOwn(readback.legacyServers, name)))
                    throw new Error("registration readback mismatch");
                return [2 /*return*/, item(client.name, "removed", "Removed registration from ".concat(client.configPath, "."))];
            case 6:
                cause_6 = _c.sent();
                // Update failure attempts a restore before reporting; cause is preserved below.
                void cause_6;
                _c.label = 7;
            case 7:
                _c.trys.push([7, 9, , 10]);
                return [4 /*yield*/, fileSystem.writeText(transactionPath, original)];
            case 8:
                _c.sent();
                return [3 /*break*/, 10];
            case 9:
                restoreCause_1 = _c.sent();
                void restoreCause_1;
                return [2 /*return*/, item(client.name, "failed", "Configuration could not be updated or restored. Restore the backup at ".concat(backupPath, " manually, then rerun uninstall."))];
            case 10: return [2 /*return*/, item(client.name, "failed", "Configuration could not be updated. The original was restored and its backup at ".concat(backupPath, " was retained. Repair the configuration or restore that backup, then rerun uninstall."))];
            case 11: return [2 /*return*/];
        }
    });
}); };
var resolveUninstallConfigPath = function (client, fileSystem) { return __awaiter(void 0, void 0, void 0, function () {
    var path;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, ClientConfigPath_js_1.resolveClientConfigTransactionPath)(client.configPath, fileSystem.realpath === undefined
                    ? { lstat: fileSystem.stat }
                    : { lstat: fileSystem.stat, realpath: fileSystem.realpath })];
            case 1:
                path = _a.sent();
                return [2 /*return*/, (path !== null && path !== void 0 ? path : item(client.name, "failed", "Configuration path could not be safely verified. Check its permissions and, if it is a symbolic link, verify that the link resolves to a regular file owned by the current user, then rerun uninstall."))];
        }
    });
}); };
/** Ownership rule for persistent MCP registrations created by REA setup. */
var isOwnedRegistration = function (value, client) {
    if (client.format === "opencode") {
        var parsed_1 = zod_1.z
            .object({ type: zod_1.z.literal("local"), command: zod_1.z.array(zod_1.z.string()).min(1) })
            .passthrough()
            .safeParse(value);
        if (!parsed_1.success)
            return false;
        var command_1 = parsed_1.data.command;
        return (0, ClientRegistrationIdentity_js_1.isOwnedClientRegistrationCommand)(command_1, CurrentEntrypointPath_js_1.CURRENT_ENTRYPOINT_PATH);
    }
    var parsed = registrationSchema.safeParse(value);
    if (!parsed.success)
        return false;
    var _a = parsed.data, command = _a.command, args = _a.args;
    return (0, ClientRegistrationIdentity_js_1.isOwnedClientRegistrationCommand)(__spreadArray([command], args, true), CurrentEntrypointPath_js_1.CURRENT_ENTRYPOINT_PATH);
};
var purgeManagedData = function (root, fileSystem) { return __awaiter(void 0, void 0, void 0, function () {
    var names, stats, linked_1, cause_7, items, _i, names_1, name_1, _a, _b;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                names = ["cache", "state"];
                _d.label = 1;
            case 1:
                _d.trys.push([1, 3, , 4]);
                return [4 /*yield*/, fileSystem.stat(root)];
            case 2:
                stats = _d.sent();
                linked_1 = stats.isSymbolicLink();
                if (linked_1 || ((_c = stats.isDirectory) === null || _c === void 0 ? void 0 : _c.call(stats)) !== true)
                    return [2 /*return*/, names.map(function (name) {
                            return item(name, "retained", "REA did not remove this item because its managed data root ".concat(root, " is ").concat(linked_1 ? "a symbolic link" : "not a directory", ". Verify the root before removing its data manually."));
                        })];
                return [3 /*break*/, 4];
            case 3:
                cause_7 = _d.sent();
                return [2 /*return*/, names.map(function (name) {
                        return isMissing(cause_7)
                            ? item(name, "skipped", "".concat((0, node_path_1.join)(root, name), " does not exist."))
                            : item(name, "failed", "The managed data root ".concat(root, " could not be verified. Check its permissions, then rerun uninstall."));
                    })];
            case 4:
                items = [];
                _i = 0, names_1 = names;
                _d.label = 5;
            case 5:
                if (!(_i < names_1.length)) return [3 /*break*/, 8];
                name_1 = names_1[_i];
                _b = (_a = items).push;
                return [4 /*yield*/, removeManagedPath((0, node_path_1.join)(root, name_1), name_1, fileSystem)];
            case 6:
                _b.apply(_a, [_d.sent()]);
                _d.label = 7;
            case 7:
                _i++;
                return [3 /*break*/, 5];
            case 8: return [2 /*return*/, items];
        }
    });
}); };
var removeManagedPath = function (path, name, fileSystem) { return __awaiter(void 0, void 0, void 0, function () {
    var stats, cause_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, fileSystem.stat(path)];
            case 1:
                stats = _a.sent();
                if (stats.isSymbolicLink())
                    return [2 /*return*/, item(name, "retained", "REA did not remove this item because its managed path is a symbolic link. Verify the link target before removing it manually.")];
                return [4 /*yield*/, fileSystem.remove(path)];
            case 2:
                _a.sent();
                return [2 /*return*/, item(name, "removed", "Removed ".concat(path, "."))];
            case 3:
                cause_8 = _a.sent();
                return [2 /*return*/, isMissing(cause_8)
                        ? item(name, "skipped", "".concat(path, " does not exist."))
                        : item(name, "failed", "This item could not be removed. Check file permissions, then rerun uninstall.")];
            case 4: return [2 /*return*/];
        }
    });
}); };
var removeManagedSkills = function (home, fileSystem, environment, platform, writeBlocker) { return __awaiter(void 0, void 0, void 0, function () {
    var results, failed, status;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, Promise.all((0, SetupSkill_js_1.skillDestinations)(home, undefined, environment, platform).map(function (_a) {
                    var client = _a.client, path = _a.path;
                    return removeManagedSkill(path, "".concat(client, " (").concat(path, ")"), fileSystem, writeBlocker);
                }))];
            case 1:
                results = _a.sent();
                failed = results.find(function (_a) {
                    var status = _a.status;
                    return status === "failed";
                });
                if (failed !== undefined)
                    return [2 /*return*/, item("skill", "failed", results
                            .map(function (_a) {
                            var name = _a.name, status = _a.status, detail = _a.detail;
                            return "".concat(name, ": ").concat(status, " (").concat(detail, ")");
                        })
                            .join(" "))];
                status = results.some(function (_a) {
                    var resultStatus = _a.status;
                    return resultStatus === "removed";
                })
                    ? "removed"
                    : results.some(function (_a) {
                        var resultStatus = _a.status;
                        return resultStatus === "retained";
                    })
                        ? "retained"
                        : "skipped";
                return [2 /*return*/, item("skill", status, results
                        .map(function (_a) {
                        var name = _a.name, resultStatus = _a.status, detail = _a.detail;
                        return "".concat(name, ": ").concat(resultStatus, " (").concat(detail, ")");
                    })
                        .join(" "))];
        }
    });
}); };
var inspectManagedSkill = function (path, name, fileSystem) { return __awaiter(void 0, void 0, void 0, function () {
    var root, cause_9, manifestPath, manifest, cause_10, content, cause_11;
    var _a, _b, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                _e.trys.push([0, 2, , 3]);
                return [4 /*yield*/, fileSystem.stat(path)];
            case 1:
                root = _e.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_9 = _e.sent();
                return [2 /*return*/, isMissing(cause_9)
                        ? item(name, "skipped", "Skill directory does not exist.")
                        : item(name, "failed", "Skill directory could not be inspected.")];
            case 3:
                if (root.isSymbolicLink())
                    return [2 /*return*/, item(name, "retained", "Skill directory is a symbolic link.")];
                if (((_a = root.isDirectory) === null || _a === void 0 ? void 0 : _a.call(root)) !== true)
                    return [2 /*return*/, item(name, "retained", "Skill path is not a directory.")];
                manifestPath = (0, node_path_1.join)(path, "SKILL.md");
                _e.label = 4;
            case 4:
                _e.trys.push([4, 6, , 7]);
                return [4 /*yield*/, fileSystem.stat(manifestPath)];
            case 5:
                manifest = _e.sent();
                if (manifest.isSymbolicLink())
                    return [2 /*return*/, item(name, "retained", "Skill manifest is a symbolic link.")];
                if (((_b = manifest.isFile) === null || _b === void 0 ? void 0 : _b.call(manifest)) !== true)
                    return [2 /*return*/, item(name, "retained", "Skill manifest is not a regular file.")];
                return [3 /*break*/, 7];
            case 6:
                cause_10 = _e.sent();
                return [2 /*return*/, isMissing(cause_10)
                        ? item(name, "retained", "Skill ownership could not be established.")
                        : item(name, "failed", "Skill manifest could not be inspected.")];
            case 7:
                _e.trys.push([7, 9, , 10]);
                return [4 /*yield*/, ((_d = (_c = fileSystem.readRegularText) === null || _c === void 0 ? void 0 : _c.call(fileSystem, manifestPath)) !== null && _d !== void 0 ? _d : fileSystem.readText(manifestPath))];
            case 8:
                content = _e.sent();
                return [3 /*break*/, 10];
            case 9:
                cause_11 = _e.sent();
                return [2 /*return*/, isMissing(cause_11)
                        ? item(name, "retained", "Skill ownership could not be established.")
                        : item(name, "failed", "Skill manifest could not be read.")];
            case 10:
                if (!(0, SetupSkill_js_1.isManagedSkillManifest)(content))
                    return [2 /*return*/, item(name, "retained", "Skill manifest is not REA-owned.")];
                return [2 /*return*/, undefined];
        }
    });
}); };
var removeManagedSkill = function (path, name, fileSystem, writeBlocker) { return __awaiter(void 0, void 0, void 0, function () {
    var inspection, blocker, manifestName, otherFiles, results, _i, otherFiles_1, relativePath, _a, _b, manifest, directories, _c, failed, removed;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0: return [4 /*yield*/, inspectManagedSkill(path, name, fileSystem)];
            case 1:
                inspection = _d.sent();
                if (inspection !== undefined)
                    return [2 /*return*/, inspection];
                blocker = writeBlocker === null || writeBlocker === void 0 ? void 0 : writeBlocker(path);
                if (blocker !== undefined)
                    return [2 /*return*/, item(name, "failed", blocker)];
                manifestName = "SKILL.md";
                otherFiles = SetupSkill_js_1.MANAGED_SKILL_FILES.filter(function (relativePath) { return relativePath !== manifestName; });
                results = [];
                _i = 0, otherFiles_1 = otherFiles;
                _d.label = 2;
            case 2:
                if (!(_i < otherFiles_1.length)) return [3 /*break*/, 5];
                relativePath = otherFiles_1[_i];
                _b = (_a = results).push;
                return [4 /*yield*/, removeManagedSkillFile(path, relativePath, name, fileSystem)];
            case 3:
                _b.apply(_a, [_d.sent()]);
                _d.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5:
                if (!results.some(function (_a) {
                    var status = _a.status;
                    return status === "failed" || status === "retained";
                })) return [3 /*break*/, 6];
                results.push(item(name, "retained", "REA ownership manifest was retained because a managed file could not be safely removed."));
                return [3 /*break*/, 11];
            case 6: return [4 /*yield*/, removeManagedSkillFile(path, manifestName, name, fileSystem)];
            case 7:
                manifest = _d.sent();
                results.push(manifest);
                if (!(manifest.status === "removed")) return [3 /*break*/, 9];
                return [4 /*yield*/, removeEmptyManagedDirectories(path, name, fileSystem)];
            case 8:
                _c = _d.sent();
                return [3 /*break*/, 10];
            case 9:
                _c = undefined;
                _d.label = 10;
            case 10:
                directories = _c;
                if (directories !== undefined)
                    results.push(directories);
                _d.label = 11;
            case 11:
                failed = results.find(function (_a) {
                    var status = _a.status;
                    return status === "failed";
                });
                if (failed !== undefined)
                    return [2 /*return*/, item(name, "failed", results.map(function (_a) {
                            var detail = _a.detail;
                            return detail;
                        }).join(" "))];
                if (results.some(function (_a) {
                    var status = _a.status;
                    return status === "retained";
                }))
                    return [2 /*return*/, item(name, "retained", __spreadArray([], new Set(results.map(function (_a) {
                            var detail = _a.detail;
                            return detail;
                        })), true).join(" "))];
                removed = results.some(function (_a) {
                    var status = _a.status;
                    return status === "removed";
                });
                return [2 /*return*/, item(name, removed ? "removed" : "skipped", "REA-managed skill files were removed; other files were preserved.")];
        }
    });
}); };
/** Directories setup creates for managed files, deepest first, then the root. */
var MANAGED_SKILL_DIRECTORIES = __spreadArray([], new Set(SetupSkill_js_1.MANAGED_SKILL_FILES.map(function (relativePath) {
    return relativePath.split("/").slice(0, -1).join("/");
}).filter(function (directory) { return directory.length > 0; })), true).sort(function (left, right) { return right.split("/").length - left.split("/").length; });
/** Remove managed directories left empty; any remaining user file keeps them. */
var removeEmptyManagedDirectories = function (root, name, fileSystem) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, _a, directory, cause_12;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (fileSystem.removeEmptyDirectory === undefined)
                    return [2 /*return*/, undefined];
                _i = 0, _a = __spreadArray(__spreadArray([], MANAGED_SKILL_DIRECTORIES.map(function (relative) { return (0, node_path_1.join)(root, relative); }), true), [
                    root,
                ], false);
                _b.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 6];
                directory = _a[_i];
                _b.label = 2;
            case 2:
                _b.trys.push([2, 4, , 5]);
                return [4 /*yield*/, fileSystem.removeEmptyDirectory(directory)];
            case 3:
                _b.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_12 = _b.sent();
                // User files, an absent directory, or a non-directory keep it as is.
                if (!isKeptDirectory(cause_12))
                    return [2 /*return*/, item(name, "failed", "Managed skill directory could not be removed: ".concat(directory, "."))];
                return [3 /*break*/, 5];
            case 5:
                _i++;
                return [3 /*break*/, 1];
            case 6: return [2 /*return*/, undefined];
        }
    });
}); };
var isKeptDirectory = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        ["ENOTEMPTY", "EEXIST", "ENOENT", "ENOTDIR"].includes(String(cause.code));
};
var removeManagedSkillFile = function (root, relativePath, name, fileSystem) { return __awaiter(void 0, void 0, void 0, function () {
    var segments, parent, _i, _a, segment, stats_1, cause_13, target, stats, cause_14, cause_15;
    var _b, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                segments = relativePath.split(/[\\/]/u);
                parent = root;
                _i = 0, _a = segments.slice(0, -1);
                _e.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 6];
                segment = _a[_i];
                parent = (0, node_path_1.join)(parent, segment);
                _e.label = 2;
            case 2:
                _e.trys.push([2, 4, , 5]);
                return [4 /*yield*/, fileSystem.stat(parent)];
            case 3:
                stats_1 = _e.sent();
                if (stats_1.isSymbolicLink() || ((_b = stats_1.isDirectory) === null || _b === void 0 ? void 0 : _b.call(stats_1)) !== true)
                    return [2 /*return*/, item(name, "retained", "Managed path parent was retained: ".concat(parent, "."))];
                return [3 /*break*/, 5];
            case 4:
                cause_13 = _e.sent();
                return [2 /*return*/, isMissing(cause_13)
                        ? item(name, "skipped", "".concat((0, node_path_1.join)(parent, (_c = segments.at(-1)) !== null && _c !== void 0 ? _c : ""), " does not exist."))
                        : item(name, "failed", "Managed path parent could not be inspected: ".concat(parent, "."))];
            case 5:
                _i++;
                return [3 /*break*/, 1];
            case 6:
                target = (0, node_path_1.join)(root, relativePath);
                _e.label = 7;
            case 7:
                _e.trys.push([7, 9, , 10]);
                return [4 /*yield*/, fileSystem.stat(target)];
            case 8:
                stats = _e.sent();
                return [3 /*break*/, 10];
            case 9:
                cause_14 = _e.sent();
                return [2 /*return*/, isMissing(cause_14)
                        ? item(name, "skipped", "".concat(target, " does not exist."))
                        : item(name, "failed", "Managed file could not be inspected: ".concat(target, "."))];
            case 10:
                if (stats.isSymbolicLink())
                    return [2 /*return*/, item(name, "retained", "Managed file is a symbolic link: ".concat(target, "."))];
                if (((_d = stats.isFile) === null || _d === void 0 ? void 0 : _d.call(stats)) !== true)
                    return [2 /*return*/, item(name, "retained", "Managed path is not a regular file: ".concat(target, "."))];
                _e.label = 11;
            case 11:
                _e.trys.push([11, 13, , 14]);
                return [4 /*yield*/, fileSystem.remove(target, false)];
            case 12:
                _e.sent();
                return [2 /*return*/, item(name, "removed", "Removed ".concat(target, "."))];
            case 13:
                cause_15 = _e.sent();
                return [2 /*return*/, isMissing(cause_15)
                        ? item(name, "skipped", "".concat(target, " does not exist."))
                        : item(name, "failed", "Managed file could not be removed: ".concat(target, "."))];
            case 14: return [2 /*return*/];
        }
    });
}); };
var item = function (name, status, detail) { return ({ name: name, status: status, detail: detail }); };
/**
 * Layered clients are removed file by file, but callers look up one status by
 * client name. A missing earlier file must not hide a later removal.
 */
var collapseUninstallItems = function (items) {
    var collapsed = [];
    var _loop_1 = function (next) {
        var index = collapsed.findIndex(function (_a) {
            var name = _a.name;
            return name === next.name;
        });
        var current = collapsed[index];
        if (current === undefined) {
            collapsed.push(next);
            return "continue";
        }
        collapsed[index] = mergeUninstallItems(current, next);
    };
    for (var _i = 0, items_2 = items; _i < items_2.length; _i++) {
        var next = items_2[_i];
        _loop_1(next);
    }
    return collapsed;
};
var mergeUninstallItems = function (current, next) {
    var status = preferredUninstallStatus(current.status, next.status);
    var details = [current, next]
        .filter(function (entry) {
        return entry.status === status ||
            (status === "removed" && entry.status === "retained");
    })
        .map(function (_a) {
        var detail = _a.detail;
        return detail;
    });
    return item(current.name, status, __spreadArray([], new Set(details), true).join(" "));
};
var preferredUninstallStatus = function (current, next) {
    return uninstallStatusPriority(next) > uninstallStatusPriority(current)
        ? next
        : current;
};
var uninstallStatusPriority = function (status) {
    switch (status) {
        case "failed":
            return 3;
        case "removed":
            return 2;
        case "retained":
            return 1;
        case "skipped":
            return 0;
        default: {
            var exhaustive = status;
            throw new TypeError("Unhandled uninstall item status: ".concat(String(exhaustive)));
        }
    }
};
var registrationSchema = zod_1.z
    .object({ command: zod_1.z.string(), args: zod_1.z.array(zod_1.z.string()) })
    .passthrough();
var isMissing = function (cause) {
    return cause instanceof Error && "code" in cause && cause.code === "ENOENT";
};
