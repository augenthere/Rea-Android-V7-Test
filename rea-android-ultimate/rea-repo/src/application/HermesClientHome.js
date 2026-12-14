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
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveHermesClientHome = exports.HermesClientPathError = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
/** An unresolved Hermes profile must not be configured as the default home. */
var HermesClientPathError = /** @class */ (function (_super) {
    __extends(HermesClientPathError, _super);
    function HermesClientPathError(path, message) {
        var _this = _super.call(this, message) || this;
        _this.path = path;
        _this.name = "HermesClientPathError";
        return _this;
    }
    return HermesClientPathError;
}(Error));
exports.HermesClientPathError = HermesClientPathError;
var defaultDirectory = function (home, platform, env) {
    var _a, _b;
    var suffix = (_a = env.HERMES_DATA_DIR_SUFFIX) !== null && _a !== void 0 ? _a : "";
    return platform === "win32"
        ? (0, node_path_1.join)(((_b = env.LOCALAPPDATA) === null || _b === void 0 ? void 0 : _b.trim()) || (0, node_path_1.join)(home, "AppData", "Local"), "hermes".concat(suffix))
        : (0, node_path_1.join)(home, ".hermes".concat(suffix));
};
var expandedDirectory = function (home, platform, env) {
    var _a;
    var override = (_a = env.HERMES_HOME) === null || _a === void 0 ? void 0 : _a.trim();
    if (!override)
        return undefined;
    var variables = override.replace(/\$(\w+|\{[^}]*\})/gu, function (match, variable) {
        var _a;
        var key = variable.startsWith("{") ? variable.slice(1, -1) : variable;
        return (_a = env[key]) !== null && _a !== void 0 ? _a : match;
    });
    var expanded = platform === "win32"
        ? variables.replace(/%([^%]+)%/gu, function (match, variable) { var _a; return (_a = env[variable]) !== null && _a !== void 0 ? _a : match; })
        : variables;
    if (expanded === "~")
        return home;
    if (expanded.startsWith("~/") ||
        (platform === "win32" && expanded.startsWith("~\\")))
        return (0, node_path_1.join)(home, expanded.slice(2));
    return (0, node_path_1.resolve)(expanded);
};
var physicalPath = function (path) {
    try {
        return (0, node_fs_1.realpathSync)(path);
    }
    catch (_a) {
        return (0, node_path_1.resolve)(path);
    }
};
var within = function (root, path) {
    var difference = (0, node_path_1.relative)(physicalPath(root), physicalPath(path));
    return (difference === "" ||
        (!(0, node_path_1.isAbsolute)(difference) &&
            difference !== ".." &&
            !difference.startsWith("..".concat(node_path_1.sep))));
};
var PROFILE_MARKERS = [
    "config.yaml",
    ".env",
    "SOUL.md",
    "profile.yaml",
    "auth.json",
    "state.db",
];
var RESERVED_PROFILES = new Set(["hermes", "test", "tmp", "root", "sudo"]);
var liveProfile = function (path) {
    try {
        if (!(0, node_fs_1.statSync)(path).isDirectory())
            return false;
        try {
            (0, node_fs_1.statSync)((0, node_path_1.join)((0, node_path_1.dirname)(path), ".deleted", (0, node_path_1.basename)(path)));
            return false;
        }
        catch (_a) {
            /* No tombstone. */
        }
        return PROFILE_MARKERS.some(function (marker) {
            try {
                var status_1 = (0, node_fs_1.lstatSync)((0, node_path_1.join)(path, marker));
                return status_1.isFile() || status_1.isSymbolicLink();
            }
            catch (_a) {
                return false;
            }
        });
    }
    catch (_b) {
        return false;
    }
};
/** Match Hermes CLI sticky-profile selection while retaining the configured path spelling. */
var resolveHermesClientHome = function (home, platform, env) {
    var _a;
    var native = defaultDirectory(home, platform, env);
    var root = (_a = expandedDirectory(home, platform, env)) !== null && _a !== void 0 ? _a : native;
    // An explicit named profile bypasses the root's sticky selection in Hermes CLI.
    if ((0, node_path_1.basename)((0, node_path_1.dirname)(root)) === "profiles")
        return root;
    var stickyRoot = within(native, root) ? native : root;
    var name;
    try {
        // Python uses utf-8-sig and ignores unreadable / invalid-UTF8 active_profile files.
        name = new TextDecoder("utf-8", { fatal: true })
            .decode((0, node_fs_1.readFileSync)((0, node_path_1.join)(stickyRoot, "active_profile")))
            .trim();
    }
    catch (_b) {
        return root;
    }
    if (name === "" || name === "default")
        return root;
    var canonical = name.toLowerCase();
    if (canonical === "default")
        return root;
    if (!/^[a-z0-9][a-z0-9_-]{0,63}$/u.test(canonical) ||
        RESERVED_PROFILES.has(canonical))
        throw new HermesClientPathError((0, node_path_1.join)(stickyRoot, "active_profile"), "Invalid saved Hermes profile ".concat(JSON.stringify(name), ". Run 'hermes profile use default' or repair active_profile."));
    var selected = (0, node_path_1.join)(root, "profiles", canonical);
    if (!liveProfile(selected))
        throw new HermesClientPathError(selected, "Saved Hermes profile ".concat(JSON.stringify(name), " is missing, deleted, or has no profile identity. Run 'hermes profile use default' or restore that profile before configuring it."));
    return selected;
};
exports.resolveHermesClientHome = resolveHermesClientHome;
