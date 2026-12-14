"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.homeDirectoryFromEnvironment = void 0;
var node_os_1 = require("node:os");
var firstNonempty = function () {
    var values = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        values[_i] = arguments[_i];
    }
    return values.find(function (value) { return value !== undefined && value.length > 0; });
};
/** Resolve the caller's selected home before consulting the host account. */
var homeDirectoryFromEnvironment = function (environment, platform) {
    var windowsDriveHome = environment.HOMEDRIVE !== undefined &&
        environment.HOMEDRIVE.length > 0 &&
        environment.HOMEPATH !== undefined &&
        environment.HOMEPATH.length > 0
        ? "".concat(environment.HOMEDRIVE).concat(environment.HOMEPATH)
        : undefined;
    var selected = platform === "win32"
        ? firstNonempty(environment.USERPROFILE, windowsDriveHome, environment.HOME)
        : firstNonempty(environment.HOME, environment.USERPROFILE);
    return selected !== null && selected !== void 0 ? selected : (0, node_os_1.userInfo)().homedir;
};
exports.homeDirectoryFromEnvironment = homeDirectoryFromEnvironment;
