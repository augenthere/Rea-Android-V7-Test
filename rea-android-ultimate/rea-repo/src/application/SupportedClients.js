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
exports.clientSkillDirectories = exports.supportedClients = exports.clientEvidencePaths = exports.SUPPORTED_CLIENT_DEFINITIONS = exports.appDataRedirection = exports.registrationWriteBlocker = exports.registrationPersistenceDetail = exports.manualRegistrationRemediation = exports.GROK_BOT_MANUAL_REGISTRATION_REMEDIATION = void 0;
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var node_fs_1 = require("node:fs");
var result_js_1 = require("../domain/result.js");
var HermesClientHome_js_1 = require("./HermesClientHome.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var ClaudeDesktopConfigLocation_js_1 = require("./ClaudeDesktopConfigLocation.js");
/** XDG treats an empty config-home value as unset. */
var xdgConfigHome = function (_a) {
    var home = _a.home, env = _a.env;
    return env.XDG_CONFIG_HOME || (0, node_path_1.join)(home, ".config");
};
var vscodeUserDirectory = function (_a) {
    var _b;
    var home = _a.home, platform = _a.platform, env = _a.env;
    if (platform === "win32")
        return (0, node_path_1.join)((_b = env.APPDATA) !== null && _b !== void 0 ? _b : (0, node_path_1.join)(home, "AppData", "Roaming"), "Code", "User");
    if (platform === "darwin")
        return (0, node_path_1.join)(home, "Library", "Application Support", "Code", "User");
    return (0, node_path_1.join)(xdgConfigHome({ home: home, platform: platform, env: env }), "Code", "User");
};
var traeUserDirectory = function (_a) {
    var _b;
    var home = _a.home, platform = _a.platform, env = _a.env;
    if (platform === "win32")
        return (0, node_path_1.join)((_b = env.APPDATA) !== null && _b !== void 0 ? _b : (0, node_path_1.join)(home, "AppData", "Roaming"), "Trae", "User");
    if (platform === "darwin")
        return (0, node_path_1.join)(home, "Library", "Application Support", "Trae", "User");
    return (0, node_path_1.join)(xdgConfigHome({ home: home, platform: platform, env: env }), "Trae", "User");
};
/** Windows packaging decides which file Claude Desktop reads; see its resolver. */
var claudeDesktopLocation = function (context) {
    if (context.platform === "win32")
        return (0, ClaudeDesktopConfigLocation_js_1.resolveWindowsClaudeDesktopLocation)(context.home, context.env);
    var directory = context.platform === "linux"
        ? (0, node_path_1.join)(xdgConfigHome(context), "Claude")
        : (0, node_path_1.join)(context.home, "Library", "Application Support", "Claude");
    return (0, result_js_1.ok)({
        configPath: (0, node_path_1.join)(directory, "claude_desktop_config.json"),
        markerPath: directory,
    });
};
var claudeCodeConfigDirectory = function (_a) {
    var home = _a.home, env = _a.env;
    return env.CLAUDE_CONFIG_DIR || home;
};
var claudeCodeMarkerDirectory = function (_a) {
    var home = _a.home, env = _a.env;
    return env.CLAUDE_CONFIG_DIR || (0, node_path_1.join)(home, ".claude");
};
var codexDirectory = function (_a) {
    var home = _a.home, env = _a.env;
    return env.CODEX_HOME || (0, node_path_1.join)(home, ".codex");
};
/** Kimi Code stores MCP declarations beside the rest of its home data. */
var kimiDirectory = function (_a) {
    var home = _a.home, env = _a.env;
    return env.KIMI_CODE_HOME || (0, node_path_1.join)(home, ".kimi-code");
};
var qoderDirectory = function (_a) {
    var home = _a.home, env = _a.env;
    return env.QODER_CONFIG_DIR || (0, node_path_1.join)(home, ".qoder");
};
var factoryDirectory = function (_a) {
    var home = _a.home;
    return (0, node_path_1.join)(home, ".factory");
};
/** Match Qwen Code's home override, including tilde and cwd-relative paths. */
var qwenCodeDirectory = function (_a) {
    var home = _a.home, env = _a.env;
    var override = env.QWEN_HOME;
    if (!override)
        return (0, node_path_1.join)(home, ".qwen");
    var expanded = override === "~"
        ? home
        : override.startsWith("~/") || override.startsWith("~\\")
            ? node_path_1.join.apply(void 0, __spreadArray([home], override
                .slice(2)
                .split(/[/\\]+/)
                .filter(Boolean), false)) : override;
    return (0, node_path_1.isAbsolute)(expanded) ? expanded : (0, node_path_1.resolve)(expanded);
};
var grokDirectory = function (_a) {
    var home = _a.home, env = _a.env;
    return env.GROK_HOME || (0, node_path_1.join)(home, ".grok");
};
/** Match Harness home-paths for both independent roots; trim only to detect blanks. */
var dshDirectory = function (home, override, fallback) {
    var selected = override !== undefined && override.trim().length > 0
        ? override
        : (0, node_path_1.join)(home, fallback);
    var expanded = selected === "~"
        ? home
        : selected.startsWith("~/") || selected.startsWith("~\\")
            ? (0, node_path_1.join)(home, selected.slice(2))
            : selected;
    return (0, node_path_1.resolve)(expanded);
};
var dshHomeDirectory = function (_a) {
    var home = _a.home, env = _a.env;
    return dshDirectory(home, env.DSH_HOME, ".dsh");
};
var dshPatchDirectory = function (context) {
    return (0, node_path_1.join)(dshHomeDirectory(context), "cordis.patch.yml");
};
var hermesDirectory = function (_a) {
    var home = _a.home, platform = _a.platform, env = _a.env;
    return (0, HermesClientHome_js_1.resolveHermesClientHome)(home, platform, env);
};
/** Grok Bot uses an absolute SAND_DATA_ROOT; anything else stays ~/.grokbot. */
var grokBotDirectory = function (_a) {
    var home = _a.home, env = _a.env;
    var root = env.SAND_DATA_ROOT;
    return root !== undefined && root !== "" && (0, node_path_1.isAbsolute)(root)
        ? root
        : (0, node_path_1.join)(home, ".grokbot");
};
/**
 * Grok Bot stores connectors in the signed-in account and runs them on its
 * hosted computer. The data directory is only a detection marker.
 */
exports.GROK_BOT_MANUAL_REGISTRATION_REMEDIATION = "Grok Bot keeps connectors in the signed-in account and runs them on its hosted computer. Setup does not write that account store, and a data-directory mcp.json is not a registration. In the Grok Bot chat, add a custom MCP server named rea that runs on the Bot's computer with `npx -y rea-agents@<version> mcp`. Do not put credentials in the command or arguments. A stdio server on this machine is not attached.";
/** Remediation for a client whose connector is not a local configuration file. */
var manualRegistrationRemediation = function (clientName) {
    return clientName === "grok_bot"
        ? exports.GROK_BOT_MANUAL_REGISTRATION_REMEDIATION
        : undefined;
};
exports.manualRegistrationRemediation = manualRegistrationRemediation;
/**
 * Facts a setup plan must disclose so an approved registration persists:
 * which file an MSIX package reads, and that a running client can overwrite it.
 */
var registrationPersistenceDetail = function (client) {
    var _a;
    var name = (_a = client.displayName) !== null && _a !== void 0 ? _a : client.name;
    var msix = client.msixPackage;
    var packageDetail = msix === undefined
        ? undefined
        : client.configPath === msix.privateConfigPath
            ? "".concat(name, " is installed as MSIX package ").concat(msix.packageFamilyName, ", which reads this package-private file instead of ").concat(msix.appDataConfigPath, ".")
            : "".concat(name, " is installed as MSIX package ").concat(msix.packageFamilyName, ", which reads this file until it saves its own copy at ").concat(msix.privateConfigPath, ".");
    var quitDetail = client.quitBeforeSetup === true
        ? "Quit ".concat(name, " fully before approving; closing its window is not enough. A running ").concat(name, " can rewrite this file from memory and drop the registration. Start it again after setup.")
        : undefined;
    var details = [packageDetail, quitDetail].filter(function (detail) { return detail !== undefined; });
    return details.length === 0 ? undefined : details.join(" ");
};
exports.registrationPersistenceDetail = registrationPersistenceDetail;
/**
 * Why this process must not change an MSIX client's configuration. A process
 * the running app started sees its redirected AppData, and the app would
 * overwrite the change from memory; an unknown view cannot rule that out.
 */
var registrationWriteBlocker = function (client, operation) {
    var _a;
    var msix = client.msixPackage;
    if (msix === undefined || msix.processView === "direct")
        return undefined;
    var name = (_a = client.displayName) !== null && _a !== void 0 ? _a : client.name;
    return msix.processView === "redirected"
        ? "This process was started from ".concat(name, "'s MSIX package ").concat(msix.packageFamilyName, ": its AppData is redirected into that package, so ").concat(name, " is running and would overwrite ").concat(msix.privateConfigPath, " from memory. Quit ").concat(name, " fully, then rerun ").concat(operation, " from a terminal that ").concat(name, " did not start.")
        : "REA cannot tell whether ".concat(name, "'s MSIX package ").concat(msix.packageFamilyName, " started this process, because none of its files under ").concat((0, node_path_1.dirname)(msix.privateConfigPath), " could be compared with ").concat((0, node_path_1.dirname)(msix.appDataConfigPath), ". A running ").concat(name, " would overwrite the change. Open ").concat(name, " once if it has never run, quit it fully, then rerun ").concat(operation, " from a terminal that ").concat(name, " did not start.");
};
exports.registrationWriteBlocker = registrationWriteBlocker;
/** The MSIX package view, if any, that redirects this process's AppData writes. */
var appDataRedirection = function (clients) {
    var _a;
    return (_a = clients.find(function (_a) {
        var msixPackage = _a.msixPackage;
        return (msixPackage === null || msixPackage === void 0 ? void 0 : msixPackage.processView) === "redirected";
    })) === null || _a === void 0 ? void 0 : _a.msixPackage;
};
exports.appDataRedirection = appDataRedirection;
var OMP_PROFILE_NAME = /^[a-z0-9][a-z0-9._-]{0,63}$/u;
var OMP_RESERVED_PROFILE = /^(?:CON|PRN|AUX|NUL|COM[0-9]|LPT[0-9])(?:\..*)?$/iu;
/**
 * The OMP agent directory whose `mcp.json` holds user-scope MCP servers. OMP
 * joins PI_CONFIG_DIR to the home directory, and a named profile ignores
 * PI_CODING_AGENT_DIR. Relative overrides use the setup process working directory.
 */
var ompAgentDirectory = function (context) {
    var _a, _b;
    var root = (0, node_path_1.join)(context.home, context.env.PI_CONFIG_DIR || ".omp");
    // OMP_PROFILE wins even when empty. Match OMP's validation on every host.
    var profile = (_b = ((_a = context.env.OMP_PROFILE) !== null && _a !== void 0 ? _a : context.env.PI_PROFILE)) === null || _b === void 0 ? void 0 : _b.trim();
    if (profile !== undefined && profile !== "" && profile !== "default") {
        if (!OMP_PROFILE_NAME.test(profile) ||
            profile.endsWith(".") ||
            OMP_RESERVED_PROFILE.test(profile))
            return (0, result_js_1.err)({
                path: root,
                message: "Invalid OMP profile ".concat(JSON.stringify(profile), ": names must match ^[a-z0-9][a-z0-9._-]{0,63}$, cannot end with \".\", and cannot be a Windows reserved device name (CON, PRN, AUX, NUL, COM0-9, LPT0-9, including extensions). Repair OMP_PROFILE or PI_PROFILE before configuring OMP."),
            });
        return (0, result_js_1.ok)((0, node_path_1.join)(root, "profiles", profile, "agent"));
    }
    var override = context.env.PI_CODING_AGENT_DIR;
    return (0, result_js_1.ok)(override ? (0, node_path_1.resolve)(override) : (0, node_path_1.join)(root, "agent"));
};
/**
 * Pi's public getAgentDir()/normalizePath semantics, not OMP's profiles.
 * Keep relative overrides relative: filesystem consumers resolve them in cwd.
 */
var piAgentDirectory = function (_a) {
    var _b, _c, _d;
    var home = _a.home, platform = _a.platform, env = _a.env;
    var paths = platform === "win32" ? node_path_1.win32 : { join: node_path_1.join };
    var directory = env.PI_CODING_AGENT_DIR;
    if (!directory)
        return paths.join(home, ".pi", "agent");
    if (platform === "win32" &&
        directory.startsWith("/") &&
        !directory.startsWith("//") &&
        !directory.includes("\\")) {
        var drive = /^\/(?:mnt\/|cygdrive\/)?([a-z])(?:\/(.*))?$/iu.exec(directory);
        if (drive !== null)
            directory = "".concat((_b = drive[1]) === null || _b === void 0 ? void 0 : _b.toUpperCase(), ":\\").concat((_d = (_c = drive[2]) === null || _c === void 0 ? void 0 : _c.replaceAll("/", "\\")) !== null && _d !== void 0 ? _d : "");
    }
    if (directory === "~")
        return home;
    if (directory.startsWith("~/") ||
        (platform === "win32" && directory.startsWith("~\\")))
        return paths.join(home, directory.slice(2));
    if (directory.startsWith("file://"))
        return (0, node_url_1.fileURLToPath)(directory, { windows: platform === "win32" });
    return directory;
};
var copilotDirectory = function (_a) {
    var _b;
    var home = _a.home, env = _a.env;
    return (_b = env.COPILOT_HOME) !== null && _b !== void 0 ? _b : (0, node_path_1.join)(home, ".copilot");
};
var commandCodeDirectory = function (_a) {
    var home = _a.home;
    return (0, node_path_1.join)(home, ".commandcode");
};
/**
 * OpenCode appends `OPENCODE_CONFIG_DIR` only when the value is non-empty.
 * An empty variable is the same as unset and leaves the XDG directory in place.
 */
var openCodeOverrideDirectory = function (env) {
    var directory = env.OPENCODE_CONFIG_DIR;
    return directory === undefined || directory === "" ? undefined : directory;
};
var opencodeDirectory = function (context) {
    var _a;
    return (_a = openCodeOverrideDirectory(context.env)) !== null && _a !== void 0 ? _a : (0, node_path_1.join)(xdgConfigHome(context), "opencode");
};
/** OpenCode loads global JSON before JSONC, then explicit file and directory overrides. */
var openCodeConfigurationPaths = function (context) {
    var directory = (0, node_path_1.join)(xdgConfigHome(context), "opencode");
    var overrideDirectory = openCodeOverrideDirectory(context.env);
    var paths = __spreadArray(__spreadArray([
        (0, node_path_1.join)(directory, "config.json"),
        (0, node_path_1.join)(directory, "opencode.json"),
        (0, node_path_1.join)(directory, "opencode.jsonc")
    ], (context.env.OPENCODE_CONFIG ? [context.env.OPENCODE_CONFIG] : []), true), (overrideDirectory !== undefined
        ? [
            (0, node_path_1.join)(overrideDirectory, "opencode.json"),
            (0, node_path_1.join)(overrideDirectory, "opencode.jsonc"),
        ]
        : []), true);
    var resolved = paths.map(function (path) { return (0, node_path_1.resolve)(path); });
    return resolved.filter(function (path, index) { return resolved.lastIndexOf(path) === index; });
};
var existingOpenCodeConfigPath = function (context) {
    var _a;
    // The selected directory is loaded after an explicit file by OpenCode V1.
    var overrideDirectory = openCodeOverrideDirectory(context.env);
    var candidates = overrideDirectory !== undefined
        ? [
            (0, node_path_1.join)(overrideDirectory, "opencode.json"),
            (0, node_path_1.join)(overrideDirectory, "opencode.jsonc"),
        ].map(function (path) { return (0, node_path_1.resolve)(path); })
        : context.env.OPENCODE_CONFIG
            ? [(0, node_path_1.resolve)(context.env.OPENCODE_CONFIG)]
            : [
                (0, node_path_1.join)(opencodeDirectory(context), "opencode.json"),
                (0, node_path_1.join)(opencodeDirectory(context), "opencode.jsonc"),
            ].map(function (path) { return (0, node_path_1.resolve)(path); });
    return ((_a = __spreadArray([], candidates, true).reverse().find(function (path) {
        try {
            (0, node_fs_1.lstatSync)(path);
            return true;
        }
        catch (cause) {
            return !(cause instanceof Error &&
                "code" in cause &&
                cause.code === "ENOENT");
        }
    })) !== null && _a !== void 0 ? _a : (0, node_path_1.resolve)(overrideDirectory !== undefined
        ? (0, node_path_1.join)(overrideDirectory, "opencode.json")
        : context.env.OPENCODE_CONFIG ||
            (0, node_path_1.join)(opencodeDirectory(context), "opencode.json")));
};
var geminiSettings = function (_a) {
    var home = _a.home, platform = _a.platform, env = _a.env;
    var system = env.GEMINI_CLI_SYSTEM_SETTINGS_PATH ||
        (platform === "darwin"
            ? "/Library/Application Support/GeminiCli/settings.json"
            : platform === "win32"
                ? "C:\\ProgramData\\gemini-cli\\settings.json"
                : "/etc/gemini-cli/settings.json");
    var trustOverride = env.GEMINI_RESTRICTED_MODE === "true" ||
        env.GEMINI_CLI_TRUST_WORKSPACE === "false"
        ? false
        : env.GEMINI_CLI_TRUST_WORKSPACE === "true"
            ? true
            : undefined;
    return __assign(__assign({ systemPath: system, defaultsPath: env.GEMINI_CLI_SYSTEM_DEFAULTS_PATH ||
            (0, node_path_1.join)((0, node_path_1.dirname)(system), "system-defaults.json"), workspaceDirectory: process.cwd(), trustedFoldersPath: env.GEMINI_CLI_TRUSTED_FOLDERS_PATH ||
            (0, node_path_1.join)(env.GEMINI_CLI_HOME || home, ".gemini", "trustedFolders.json") }, (trustOverride === undefined ? {} : { trustOverride: trustOverride })), { platform: platform });
};
var devinDirectory = function (_a) {
    var _b;
    var home = _a.home, platform = _a.platform, env = _a.env;
    return platform === "win32"
        ? (0, node_path_1.join)((_b = env.APPDATA) !== null && _b !== void 0 ? _b : (0, node_path_1.join)(home, "AppData", "Roaming"), "devin")
        : (0, node_path_1.join)(env.XDG_CONFIG_HOME || (0, node_path_1.join)(home, ".config"), "devin");
};
/** Stable product metadata used to derive setup discovery and documentation. */
exports.SUPPORTED_CLIENT_DEFINITIONS = [
    {
        name: "claude_code",
        displayName: "Claude Code",
        skillPath: function (context) {
            return (0, node_path_1.join)(claudeCodeMarkerDirectory(context), "skills");
        },
        configPath: function (context) {
            return (0, node_path_1.join)(claudeCodeConfigDirectory(context), ".claude.json");
        },
        markerPath: claudeCodeMarkerDirectory,
        format: "json",
    },
    {
        name: "claude_desktop",
        displayName: "Claude Desktop",
        location: claudeDesktopLocation,
        quitBeforeSetup: true,
        format: "json",
    },
    {
        name: "codex",
        displayName: "Codex",
        configPath: function (context) {
            return (0, node_path_1.join)(codexDirectory(context), "config.toml");
        },
        markerPath: codexDirectory,
        format: "toml",
    },
    {
        name: "cursor",
        displayName: "Cursor",
        configPath: [".cursor", "mcp.json"],
        markerPath: [".cursor"],
        format: "json",
    },
    {
        name: "gemini_cli",
        displayName: "Gemini CLI",
        geminiSettings: geminiSettings,
        configPath: function (_a) {
            var home = _a.home, env = _a.env;
            return (0, node_path_1.join)(env.GEMINI_CLI_HOME || home, ".gemini", "settings.json");
        },
        markerPath: function (_a) {
            var home = _a.home, env = _a.env;
            return (0, node_path_1.join)(env.GEMINI_CLI_HOME || home, ".gemini");
        },
        skillPath: function (_a) {
            var home = _a.home, env = _a.env;
            return (0, node_path_1.join)(env.GEMINI_CLI_HOME || home, ".agents", "skills");
        },
        format: "json",
    },
    {
        name: "windsurf",
        displayName: "Windsurf",
        configPath: [".codeium", "windsurf", "mcp_config.json"],
        markerPath: [".codeium", "windsurf"],
        format: "json",
    },
    {
        name: "devin",
        displayName: "Devin",
        configPath: function (_a) {
            var home = _a.home, platform = _a.platform, env = _a.env;
            return (0, node_path_1.join)(devinDirectory({ home: home, platform: platform, env: env }), "mcp_config.json");
        },
        markerPath: devinDirectory,
        format: "json",
    },
    {
        name: "opencode",
        displayName: "OpenCode",
        configPath: existingOpenCodeConfigPath,
        configPaths: openCodeConfigurationPaths,
        markerPath: opencodeDirectory,
        format: "opencode",
    },
    {
        name: "antigravity",
        displayName: "Antigravity",
        skillPath: [".gemini", "config", "skills"],
        configPath: [".gemini", "config", "mcp_config.json"],
        markerPath: [".gemini", "config"],
        format: "json",
    },
    {
        name: "copilot_cli",
        displayName: "GitHub Copilot CLI",
        configPath: function (context) {
            return (0, node_path_1.join)(copilotDirectory(context), "mcp-config.json");
        },
        markerPath: copilotDirectory,
        format: "copilot_cli",
    },
    {
        name: "commandcode",
        displayName: "Command Code",
        configPath: function (context) {
            return (0, node_path_1.join)(commandCodeDirectory(context), "mcp.json");
        },
        markerPath: commandCodeDirectory,
        format: "commandcode",
    },
    {
        name: "qwen_code",
        displayName: "Qwen Code",
        configPath: function (context) {
            return (0, node_path_1.join)(qwenCodeDirectory(context), "settings.json");
        },
        markerPath: qwenCodeDirectory,
        format: "json",
    },
    {
        name: "kimi",
        displayName: "Kimi Code",
        configPath: function (context) {
            return (0, node_path_1.join)(kimiDirectory(context), "mcp.json");
        },
        markerPath: kimiDirectory,
        format: "kimi",
    },
    {
        name: "vscode",
        displayName: "VS Code",
        configPath: function (context) {
            return (0, node_path_1.join)(vscodeUserDirectory(context), "mcp.json");
        },
        markerPath: vscodeUserDirectory,
        format: "vscode",
    },
    {
        name: "trae",
        displayName: "Trae",
        skillPath: [".trae", "skills"],
        configPath: function (context) {
            return (0, node_path_1.join)(traeUserDirectory(context), "mcp.json");
        },
        markerPath: traeUserDirectory,
        format: "json",
    },
    {
        name: "workbuddy",
        displayName: "WorkBuddy",
        skillPath: [".workbuddy", "skills"],
        configPath: [".workbuddy", "mcp.json"],
        markerPath: [".workbuddy"],
        format: "json",
    },
    {
        name: "grok_build",
        displayName: "Grok Build",
        configPath: function (context) {
            return (0, node_path_1.join)(grokDirectory(context), "config.toml");
        },
        markerPath: grokDirectory,
        format: "grok",
    },
    {
        name: "omp",
        displayName: "OMP",
        configPath: function (context) {
            var directory = ompAgentDirectory(context);
            return directory.ok ? (0, result_js_1.ok)((0, node_path_1.join)(directory.value, "mcp.json")) : directory;
        },
        markerPath: ompAgentDirectory,
        format: "omp",
    },
    {
        name: "pi",
        displayName: "Pi",
        configPath: function (context) {
            return (context.platform === "win32" ? node_path_1.win32 : { join: node_path_1.join }).join(piAgentDirectory(context), "mcp.json");
        },
        markerPath: piAgentDirectory,
        format: "pi",
    },
    {
        name: "hermes",
        displayName: "Hermes",
        skillPath: function (context) {
            return (0, node_path_1.join)(hermesDirectory(context), "skills");
        },
        configPath: function (context) {
            return (0, node_path_1.join)(hermesDirectory(context), "config.yaml");
        },
        markerPath: hermesDirectory,
        format: "hermes",
    },
    {
        name: "qoder",
        displayName: "Qoder",
        skillPath: function (context) {
            return (0, node_path_1.join)(qoderDirectory(context), "skills");
        },
        configPath: function (context) {
            return (0, node_path_1.join)(qoderDirectory(context), "settings.json");
        },
        markerPath: qoderDirectory,
        format: "json",
    },
    {
        name: "droid",
        displayName: "Factory Droid",
        skillPath: function (context) {
            return (0, node_path_1.join)(factoryDirectory(context), "skills");
        },
        configPath: function (context) {
            return (0, node_path_1.join)(factoryDirectory(context), "mcp.json");
        },
        markerPath: factoryDirectory,
        format: "json",
    },
    {
        name: "zcode",
        zcodeFallbackPath: function (_a) {
            var home = _a.home;
            return (0, node_path_1.join)(home, ".agents", "mcp.json");
        },
        displayName: "ZCode",
        configPath: [".zcode", "cli", "config.json"],
        markerPath: [".zcode", "cli"],
        skillPath: [".zcode", "skills"],
        format: "zcode",
    },
    {
        name: "dsh",
        displayName: "DeepSeek Harness",
        // The home Cordis patch applies to every profile; the skill directory is
        // shared agent storage Harness discovers.
        skillPath: function (_a) {
            var home = _a.home, env = _a.env;
            return (0, node_path_1.join)(dshDirectory(home, env.DSH_AGENTS_HOME, ".agents"), "skills");
        },
        configPath: dshPatchDirectory,
        markerPath: dshHomeDirectory,
        format: "dsh",
    },
    {
        name: "grok_bot",
        displayName: "Grok Bot",
        configPath: grokBotDirectory,
        markerPath: grokBotDirectory,
        format: "unsupported",
    },
];
/**
 * Paths whose presence means doctor and setup should inspect the client.
 * Layered sources count: OpenCode still loads its XDG files when a custom
 * directory override does not exist.
 */
var clientEvidencePaths = function (client) {
    var _a;
    return __spreadArray([], new Set(__spreadArray(__spreadArray([
        client.configPath
    ], ((_a = client.configPaths) !== null && _a !== void 0 ? _a : []), true), [
        client.markerPath,
    ], false).filter(function (path) { return path !== undefined && path.length > 0; })), true);
};
exports.clientEvidencePaths = clientEvidencePaths;
var resolvePath = function (path, context) {
    var resolved = typeof path === "function" ? path(context) : node_path_1.join.apply(void 0, __spreadArray([context.home], path, false));
    return typeof resolved === "string" ? (0, result_js_1.ok)(resolved) : resolved;
};
var resolveLocation = function (definition, context) {
    if (definition.location !== undefined)
        return definition.location(context);
    var config = resolvePath(definition.configPath, context);
    if (!config.ok)
        return config;
    var marker = resolvePath(definition.markerPath, context);
    return marker.ok
        ? (0, result_js_1.ok)({ configPath: config.value, markerPath: marker.value })
        : marker;
};
/** Describe every client location that setup, doctor, or uninstall may inspect. */
var supportedClients = function (home, platform, env) {
    if (platform === void 0) { platform = process.platform; }
    if (env === void 0) { env = process.env; }
    var context = { home: home, platform: platform, env: env };
    var definitions = exports.SUPPORTED_CLIENT_DEFINITIONS;
    return definitions.map(function (definition) {
        var _a;
        try {
            var location_1 = resolveLocation(definition, context);
            if (!location_1.ok)
                return {
                    name: definition.name,
                    displayName: definition.displayName,
                    format: definition.format,
                    configPath: location_1.error.path,
                    configPathError: location_1.error.message,
                };
            var _b = location_1.value, configPath = _b.configPath, markerPath = _b.markerPath, msixPackage = _b.msixPackage;
            return __assign(__assign(__assign(__assign(__assign(__assign(__assign({ name: definition.name, displayName: definition.displayName, configPath: configPath }, (definition.geminiSettings === undefined
                ? {}
                : { geminiSettings: definition.geminiSettings(context) })), (definition.configPaths === undefined
                ? {}
                : {
                    configPaths: __spreadArray([], new Set(__spreadArray(__spreadArray([], definition.configPaths(context), true), [configPath], false)), true),
                })), (definition.zcodeFallbackPath === undefined
                ? {}
                : { zcodeFallbackPath: definition.zcodeFallbackPath(context) })), { markerPath: markerPath }), (msixPackage === undefined ? {} : { msixPackage: msixPackage })), (definition.quitBeforeSetup === true
                ? { quitBeforeSetup: true }
                : {})), { format: definition.format });
        }
        catch (cause) {
            if (cause instanceof HermesClientHome_js_1.HermesClientPathError)
                return {
                    name: definition.name,
                    displayName: definition.displayName,
                    format: definition.format,
                    configPath: cause.path,
                    configPathError: cause.message,
                };
            if (definition.name !== "pi")
                throw cause;
            return {
                name: definition.name,
                displayName: definition.displayName,
                format: definition.format,
                configPath: (_a = env.PI_CODING_AGENT_DIR) !== null && _a !== void 0 ? _a : "",
                configPathError: "Invalid PI_CODING_AGENT_DIR: ".concat(cause instanceof Error ? cause.message : String(cause), ". Repair the override before configuring Pi."),
            };
        }
    });
};
exports.supportedClients = supportedClients;
/** Resolve personal skill roots using the same client environment as setup. */
var clientSkillDirectories = function (home, clientIds, environment, platform) {
    if (environment === void 0) { environment = {}; }
    if (platform === void 0) { platform = process.platform; }
    var definitions = exports.SUPPORTED_CLIENT_DEFINITIONS;
    var selected = clientIds === undefined
        ? __spreadArray([
            "shared"
        ], definitions
            .filter(function (_a) {
            var skillPath = _a.skillPath;
            return skillPath !== undefined;
        })
            .map(function (_a) {
            var name = _a.name;
            return name;
        }), true) : clientIds.length === 0
        ? ["shared"]
        : clientIds;
    var destinations = new Map();
    var _loop_1 = function (client) {
        var definition = definitions.find(function (_a) {
            var name = _a.name;
            return name === client;
        });
        var directory = void 0;
        try {
            var resolved = (definition === null || definition === void 0 ? void 0 : definition.skillPath) === undefined
                ? (0, result_js_1.ok)((0, node_path_1.join)(home, ".agents", "skills"))
                : resolvePath(definition.skillPath, {
                    home: home,
                    platform: platform,
                    env: environment,
                });
            if (!resolved.ok)
                return "continue";
            directory = resolved.value;
        }
        catch (cause) {
            // Registration diagnostics own an unresolved profile; never fall back to another skill root.
            if (cause instanceof HermesClientHome_js_1.HermesClientPathError)
                return "continue";
            throw cause;
        }
        if (!destinations.has(directory))
            destinations.set(directory, {
                client: directory === (0, node_path_1.join)(home, ".agents", "skills") ? "shared" : client,
                directory: directory,
            });
    };
    for (var _i = 0, selected_1 = selected; _i < selected_1.length; _i++) {
        var client = selected_1[_i];
        _loop_1(client);
    }
    return __spreadArray([], destinations.values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.directory, right.directory);
    });
};
exports.clientSkillDirectories = clientSkillDirectories;
