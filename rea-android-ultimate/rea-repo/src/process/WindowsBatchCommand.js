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
exports.windowsBatchCommand = exports.quoteWindowsBatchToken = exports.isWindowsBatchFile = exports.WindowsBatchCommandError = void 0;
var node_path_1 = require("node:path");
var snapshotEnvironment_js_1 = require("./snapshotEnvironment.js");
var WindowsBatchCommandError = /** @class */ (function (_super) {
    __extends(WindowsBatchCommandError, _super);
    function WindowsBatchCommandError(reason, message) {
        var _this = _super.call(this, message) || this;
        _this.reason = reason;
        _this.name = "WindowsBatchCommandError";
        return _this;
    }
    return WindowsBatchCommandError;
}(Error));
exports.WindowsBatchCommandError = WindowsBatchCommandError;
/**
 * Windows runs `.bat` and `.cmd` files only through cmd.exe, so Node rejects
 * them without a shell (CVE-2024-27980).
 */
var isWindowsBatchFile = function (command) {
    return /\.(?:bat|cmd)$/iu.test(command);
};
exports.isWindowsBatchFile = isWindowsBatchFile;
/**
 * Quote one token for cmd.exe. Tokens that cmd.exe could expand, split or
 * redirect are rejected instead of escaped.
 */
var quoteWindowsBatchToken = function (value) {
    if (value.length === 0 ||
        value.includes("\0") ||
        value.includes("\r") ||
        value.includes("\n") ||
        /["%^!&|<>]/u.test(value))
        throw new WindowsBatchCommandError("metacharacter", "Windows batch arguments cannot contain command-interpreter metacharacters");
    return "\"".concat(value, "\"");
};
exports.quoteWindowsBatchToken = quoteWindowsBatchToken;
/** Run a batch file through an explicit, non-AutoRun cmd.exe invocation. */
var windowsBatchCommand = function (options) {
    var _a, _b;
    var environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(options.environment, "win32");
    var systemRoot = environment.SYSTEMROOT;
    var comSpec = (_b = (_a = options.comSpec) !== null && _a !== void 0 ? _a : environment.COMSPEC) !== null && _b !== void 0 ? _b : (systemRoot === undefined
        ? "C:\\Windows\\System32\\cmd.exe"
        : node_path_1.win32.join(systemRoot, "System32", "cmd.exe"));
    if (!node_path_1.win32.isAbsolute(comSpec) ||
        node_path_1.win32.basename(comSpec).toLowerCase() !== "cmd.exe")
        throw new WindowsBatchCommandError("invalid_comspec", "Windows ComSpec must be an absolute cmd.exe path");
    var tokens = __spreadArray([options.batchPath], options.arguments, true).map(exports.quoteWindowsBatchToken);
    return {
        command: comSpec,
        arguments: ["/d", "/e:on", "/v:off", "/s", "/c", "\"".concat(tokens.join(" "), "\"")],
    };
};
exports.windowsBatchCommand = windowsBatchCommand;
