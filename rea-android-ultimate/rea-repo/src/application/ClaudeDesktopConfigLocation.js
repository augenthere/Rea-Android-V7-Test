"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveWindowsClaudeDesktopLocation = exports.CLAUDE_DESKTOP_PACKAGE_FAMILY = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var result_js_1 = require("../domain/result.js");
var MsixPackageStorage_js_1 = require("./MsixPackageStorage.js");
var CONFIG_FILE = "claude_desktop_config.json";
/** Private files compared at most when looking for a redirected AppData view. */
var PROCESS_VIEW_PROBES = 8;
/**
 * Claude Desktop's MSIX package family: package name `Claude` and the
 * publisher ID Windows derives from `CN="Anthropic, PBC", O="Anthropic, PBC",
 * L=San Francisco, S=California, C=US, …`.
 */
exports.CLAUDE_DESKTOP_PACKAGE_FAMILY = "Claude_pzs8sxrjxfjjc";
/** Observed Claude package names plus Windows' 13-character publisher ID. */
var CLAUDE_PACKAGE_FAMILY = /^(?:AnthropicPBC\.)?Claude_[0-9a-hjkmnp-tv-z]{13}$/iu;
var systemFileSystem = {
    readdir: function (path) { return (0, node_fs_1.readdirSync)(path); },
    lstat: function (path) { return (0, node_fs_1.lstatSync)(path); },
    realpath: function (path) { return node_fs_1.realpathSync.native(path); },
};
/**
 * Resolve the `claude_desktop_config.json` that Windows Claude Desktop reads.
 * Without its MSIX package storage, that is the AppData file. With it, the
 * package reads its private copy when one exists and the AppData file
 * otherwise; a new registration goes to the private copy. Other Claude
 * package identities and deployments leave the reader unknown.
 */
var resolveWindowsClaudeDesktopLocation = function (home, env, fileSystem) {
    var _a;
    if (fileSystem === void 0) { fileSystem = systemFileSystem; }
    var roots = (0, MsixPackageStorage_js_1.windowsAppDataRoots)(home, env);
    var appDataDirectory = (0, node_path_1.join)(roots.roaming, "Claude");
    var appDataConfigPath = (0, node_path_1.join)(appDataDirectory, CONFIG_FILE);
    var packagesDirectory = (0, node_path_1.join)(roots.local, "Packages");
    var families;
    try {
        families = fileSystem
            .readdir(packagesDirectory)
            .filter(function (name) { return CLAUDE_PACKAGE_FAMILY.test(name); });
    }
    catch (cause) {
        if (!isMissing(cause))
            return (0, result_js_1.err)({
                path: packagesDirectory,
                message: "MSIX package storage ".concat(packagesDirectory, " could not be inspected, so REA cannot establish whether Claude Desktop reads ").concat(appDataConfigPath, " or a package-private copy: ").concat(errorMessage(cause), ". Repair access to that directory, then rerun."),
            });
        families = [];
    }
    var foreign = families.filter(function (name) {
        return name.toLowerCase() !== exports.CLAUDE_DESKTOP_PACKAGE_FAMILY.toLowerCase();
    });
    if (foreign.length > 0)
        return (0, result_js_1.err)({
            path: (0, node_path_1.join)(packagesDirectory, (_a = foreign[0]) !== null && _a !== void 0 ? _a : ""),
            message: "MSIX package storage ".concat(foreign.map(function (name) { return (0, node_path_1.join)(packagesDirectory, name); }).join(", "), " has an unrecognized Claude Desktop package identity or deployment (the supported identity is ").concat(exports.CLAUDE_DESKTOP_PACKAGE_FAMILY, "). REA cannot establish which ").concat(CONFIG_FILE, " that package reads and does not fall back to ").concat(appDataConfigPath, ". Quit Claude Desktop fully and register REA in the configuration the installed app reads."),
        });
    var family = families[0];
    if (family === undefined)
        return (0, result_js_1.ok)({ configPath: appDataConfigPath, markerPath: appDataDirectory });
    var container = (0, node_path_1.join)(packagesDirectory, family);
    var privateDirectory = (0, node_path_1.join)(container, "LocalCache", "Roaming", "Claude");
    var privateConfigPath = (0, node_path_1.join)(privateDirectory, CONFIG_FILE);
    var privateCopy = present(fileSystem, privateConfigPath);
    if (!privateCopy.ok)
        return privateCopy;
    var appDataCopy = privateCopy.value
        ? (0, result_js_1.ok)(false)
        : present(fileSystem, appDataConfigPath);
    if (!appDataCopy.ok)
        return appDataCopy;
    return (0, result_js_1.ok)({
        configPath: privateCopy.value || !appDataCopy.value
            ? privateConfigPath
            : appDataConfigPath,
        markerPath: container,
        msixPackage: {
            packageFamilyName: family,
            privateConfigPath: privateConfigPath,
            appDataConfigPath: appDataConfigPath,
            virtualizedRoots: [roots.roaming, roots.local],
            processView: processView(fileSystem, privateDirectory, appDataDirectory, privateCopy.value),
        },
    });
};
exports.resolveWindowsClaudeDesktopLocation = resolveWindowsClaudeDesktopLocation;
/**
 * A process the package started sees the package's private files at their
 * AppData paths; any other process sees the real AppData files or nothing.
 * Claude Desktop saves its user data there while it runs, so the
 * configuration, or any other private file, can show which view this is.
 */
var processView = function (fileSystem, privateDirectory, appDataDirectory, privateConfig) {
    var probes;
    try {
        probes = privateConfig
            ? [CONFIG_FILE]
            : fileSystem
                .readdir(privateDirectory)
                .filter(function (name) {
                try {
                    return fileSystem.lstat((0, node_path_1.join)(privateDirectory, name)).isFile();
                }
                catch (cause) {
                    // A candidate may vanish or become unreadable while listed.
                    void cause;
                    return false;
                }
            })
                .slice(0, PROCESS_VIEW_PROBES);
    }
    catch (cause) {
        // No private file can be listed, so no view can be compared.
        void cause;
        return "unknown";
    }
    var view = "unknown";
    for (var _i = 0, probes_1 = probes; _i < probes_1.length; _i++) {
        var name_1 = probes_1[_i];
        var privateTarget = void 0;
        try {
            privateTarget = fileSystem.realpath((0, node_path_1.join)(privateDirectory, name_1));
        }
        catch (cause) {
            // A private file that vanished cannot be compared; try another.
            void cause;
            continue;
        }
        try {
            if (fileSystem.realpath((0, node_path_1.join)(appDataDirectory, name_1)) === privateTarget)
                return "redirected";
            view = "direct";
        }
        catch (cause) {
            if (!isMissing(cause))
                return "unknown";
            view = "direct";
        }
    }
    return view;
};
var present = function (fileSystem, path) {
    try {
        fileSystem.lstat(path);
        return (0, result_js_1.ok)(true);
    }
    catch (cause) {
        if (isMissing(cause))
            return (0, result_js_1.ok)(false);
        return (0, result_js_1.err)({
            path: path,
            message: "".concat(path, " could not be inspected, so REA cannot establish which ").concat(CONFIG_FILE, " Claude Desktop's MSIX package reads: ").concat(errorMessage(cause), ". Repair access to that path, then rerun."),
        });
    }
};
var isMissing = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        (cause.code === "ENOENT" || cause.code === "ENOTDIR");
};
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
