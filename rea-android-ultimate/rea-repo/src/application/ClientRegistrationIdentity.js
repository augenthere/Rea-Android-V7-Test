"use strict";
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
exports.isOwnedClientRegistrationCommand = exports.classifyClientRegistrationCommand = exports.clientRegistrationPackageReference = exports.npxRegistrationCommand = exports.packageRunnerRegistrationCommand = exports.withoutPackageRunnerIdentity = exports.invokingPackageRunner = void 0;
var node_path_1 = require("node:path");
var semver_1 = require("semver");
var identity_js_1 = require("../identity.js");
/** Read one variable; Windows variable names are case-insensitive. */
var environmentValue = function (environment, name, platform) {
    if (platform !== "win32")
        return environment[name];
    var target = name.toLowerCase();
    var key = Object.keys(environment).findLast(function (candidate) { return candidate.toLowerCase() === target; });
    return key === undefined ? undefined : environment[key];
};
/** Identify the package runner that launched this process, if any. */
var invokingPackageRunner = function (environment, platform) {
    var _a;
    if (platform === void 0) { platform = process.platform; }
    if (environmentValue(environment, "npm_command", platform) !== "exec")
        return undefined;
    // `bunx` and `bun x` also report npm_command=exec, with a bun user agent.
    return ((_a = environmentValue(environment, "npm_config_user_agent", platform)) === null || _a === void 0 ? void 0 : _a.startsWith("bun/")) === true
        ? "bunx"
        : "npx";
};
exports.invokingPackageRunner = invokingPackageRunner;
/** Copy an environment without the variable that marks a package-runner launch. */
var withoutPackageRunnerIdentity = function (environment, platform) {
    if (platform === void 0) { platform = process.platform; }
    return Object.fromEntries(Object.entries(environment).filter(function (_a) {
        var key = _a[0];
        return platform === "win32"
            ? key.toLowerCase() !== "npm_command"
            : key !== "npm_command";
    }));
};
exports.withoutPackageRunnerIdentity = withoutPackageRunnerIdentity;
/** Resolve a pinned package-runner launcher that stdio clients can spawn on the host. */
var packageRunnerRegistrationCommand = function (runner, platform) {
    if (platform === void 0) { platform = process.platform; }
    var command = runner === "npx"
        ? ["npx", "-y", identity_js_1.PRODUCT_IDENTITY.registrationPackageSpecifier, "mcp"]
        : ["bunx", identity_js_1.PRODUCT_IDENTITY.registrationPackageSpecifier, "mcp"];
    // Both runners may be .cmd shims on Windows, which clients cannot spawn directly.
    return platform === "win32" ? __spreadArray(["cmd.exe", "/d", "/c"], command, true) : command;
};
exports.packageRunnerRegistrationCommand = packageRunnerRegistrationCommand;
/** Resolve a pinned npx launcher that stdio clients can spawn on the host. */
var npxRegistrationCommand = function (platform) {
    if (platform === void 0) { platform = process.platform; }
    return (0, exports.packageRunnerRegistrationCommand)("npx", platform);
};
exports.npxRegistrationCommand = npxRegistrationCommand;
var unwrapCmdCommand = function (command) {
    var _a, _b, _c, _d;
    var executable = (_a = command[0]) === null || _a === void 0 ? void 0 : _a.toLowerCase();
    if (executable !== "cmd" && executable !== "cmd.exe")
        return command;
    if (((_b = command[1]) === null || _b === void 0 ? void 0 : _b.toLowerCase()) === "/c")
        return command.slice(2);
    if (((_c = command[1]) === null || _c === void 0 ? void 0 : _c.toLowerCase()) === "/d" && ((_d = command[2]) === null || _d === void 0 ? void 0 : _d.toLowerCase()) === "/c")
        return command.slice(3);
    return [];
};
/** Preserve the package argument from a supported package-runner command. */
var clientRegistrationPackageReference = function (command) {
    var arguments_ = unwrapCmdCommand(command);
    if (arguments_.length === 4 &&
        arguments_[0] === "npx" &&
        arguments_[1] === "-y" &&
        arguments_[3] === "mcp")
        return arguments_[2];
    if (arguments_.length === 3 &&
        arguments_[0] === "bunx" &&
        arguments_[2] === "mcp")
        return arguments_[1];
    return undefined;
};
exports.clientRegistrationPackageReference = clientRegistrationPackageReference;
var isOwnedPackageReference = function (packageReference) {
    if (packageReference === identity_js_1.PRODUCT_IDENTITY.packageName ||
        packageReference === identity_js_1.PRODUCT_IDENTITY.packageSpecifier ||
        packageReference === identity_js_1.PRODUCT_IDENTITY.registrationPackageSpecifier)
        return true;
    var versionPrefix = "".concat(identity_js_1.PRODUCT_IDENTITY.packageName, "@");
    return (packageReference.startsWith(versionPrefix) &&
        (0, semver_1.valid)(packageReference.slice(versionPrefix.length)) !== null);
};
/** Classify only what the command and current executable identity establish. */
var classifyClientRegistrationCommand = function (command, currentCommandPath) {
    var _a, _b, _c;
    var packageReference = (0, exports.clientRegistrationPackageReference)(command);
    if (packageReference !== undefined)
        return (0, exports.isOwnedClientRegistrationCommand)(command, currentCommandPath)
            ? "owned"
            : "foreign";
    var currentPathAvailable = currentCommandPath !== undefined && currentCommandPath.length > 0;
    var nodeScript = command.length === 3 && command[2] === "mcp";
    if (nodeScript) {
        if (!(0, node_path_1.isAbsolute)((_a = command[0]) !== null && _a !== void 0 ? _a : "") ||
            !(0, node_path_1.isAbsolute)((_b = command[1]) !== null && _b !== void 0 ? _b : "") ||
            !currentPathAvailable)
            return "unknown";
        return (0, exports.isOwnedClientRegistrationCommand)(command, currentCommandPath)
            ? "owned"
            : "foreign";
    }
    if (command.length === 2 && command[1] === "mcp") {
        var executable = (_c = command[0]) !== null && _c !== void 0 ? _c : "";
        if (executable === identity_js_1.PRODUCT_IDENTITY.cliBinary)
            return "owned";
        var relativePathLike = !(0, node_path_1.isAbsolute)(executable) && /[./\\]/u.test(executable);
        if (relativePathLike || ((0, node_path_1.isAbsolute)(executable) && !currentPathAvailable))
            return "unknown";
    }
    if ((0, exports.isOwnedClientRegistrationCommand)(command, currentCommandPath))
        return "owned";
    return "foreign";
};
exports.classifyClientRegistrationCommand = classifyClientRegistrationCommand;
var isOwnedClientRegistrationCommand = function (command, currentCommandPath) {
    var _a, _b, _c, _d, _e;
    if (currentCommandPath !== undefined &&
        currentCommandPath.length > 0 &&
        command.length === 3 &&
        command[2] === "mcp" &&
        (0, node_path_1.isAbsolute)((_a = command[0]) !== null && _a !== void 0 ? _a : "") &&
        (0, node_path_1.isAbsolute)((_b = command[1]) !== null && _b !== void 0 ? _b : "") &&
        (0, node_path_1.resolve)((_c = command[0]) !== null && _c !== void 0 ? _c : "") === (0, node_path_1.resolve)(process.execPath) &&
        (0, node_path_1.resolve)((_d = command[1]) !== null && _d !== void 0 ? _d : "") === currentCommandPath)
        return true;
    if (command.length === 2 && command[1] === "mcp") {
        var executable = (_e = command[0]) !== null && _e !== void 0 ? _e : "";
        if (executable === identity_js_1.PRODUCT_IDENTITY.cliBinary ||
            ((0, node_path_1.isAbsolute)(executable) &&
                currentCommandPath !== undefined &&
                currentCommandPath.length > 0 &&
                (0, node_path_1.resolve)(executable) === currentCommandPath))
            return true;
    }
    var packageReference = (0, exports.clientRegistrationPackageReference)(command);
    return (packageReference !== undefined && isOwnedPackageReference(packageReference));
};
exports.isOwnedClientRegistrationCommand = isOwnedClientRegistrationCommand;
