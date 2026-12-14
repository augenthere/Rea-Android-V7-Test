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
exports.createReverseEngineeringService = exports.createReverseEngineeringCommandPort = void 0;
var ReverseEngineeringService_js_1 = require("../application/reverse/ReverseEngineeringService.js");
var ObjdumpCommand_js_1 = require("../objdump/ObjdumpCommand.js");
var RizinCommand_js_1 = require("../rizin/RizinCommand.js");
var resolveWindowsProviderExecutable_js_1 = require("./resolveWindowsProviderExecutable.js");
var hostPlatform_js_1 = require("../platform/hostPlatform.js");
var createReverseEngineeringCommandPort = function (environment, platform) {
    if (platform === void 0) { platform = process.platform; }
    return ({
        objdump: function (input) {
            var _a;
            return ({
                executable: providerExecutable((_a = environment.REA_OBJDUMP_COMMAND) !== null && _a !== void 0 ? _a : "objdump", environment, platform),
                arguments: (0, ObjdumpCommand_js_1.objdumpCommand)(input),
                identity: ObjdumpCommand_js_1.OBJDUMP_PROVIDER_IDENTITY,
                environmentOverrides: { DEBUGINFOD_URLS: "" },
            });
        },
        rizin: function (input) {
            var _a, _b;
            var baseExecutable = (_a = environment.REA_RIZIN_COMMAND) !== null && _a !== void 0 ? _a : "rizin";
            var args = (0, RizinCommand_js_1.rizinCommand)(input);
            // On Android, rizin is a Termux binary whose linker cannot resolve
            // libzip without LD_LIBRARY_PATH, and the Termux exec interceptor loses
            // that variable. Route through /system/bin/env so the library path
            // survives into rizin's process.
            if ((0, hostPlatform_js_1.isAndroidHost)() && baseExecutable === "rizin") {
                var prefix = (_b = process.env.PREFIX) !== null && _b !== void 0 ? _b : "/data/local/tmp/androidharness/com.androidharness.app/linux";
                return {
                    executable: "/system/bin/env",
                    arguments: __spreadArray([
                        "LD_LIBRARY_PATH=".concat(prefix, "/lib"),
                        "rizin"
                    ], args, true),
                    identity: RizinCommand_js_1.RIZIN_PROVIDER_IDENTITY,
                };
            }
            return {
                executable: providerExecutable(baseExecutable, environment, platform),
                arguments: args,
                identity: RizinCommand_js_1.RIZIN_PROVIDER_IDENTITY,
            };
        },
    });
};
exports.createReverseEngineeringCommandPort = createReverseEngineeringCommandPort;
var providerExecutable = function (executable, environment, platform) {
    return platform === "win32"
        ? (0, resolveWindowsProviderExecutable_js_1.resolveWindowsProviderExecutable)(executable, environment)
        : executable;
};
/** Compose BYO reverse-engineering commands without acquiring tools at import time. */
var createReverseEngineeringService = function (environment, options) {
    if (environment === void 0) { environment = process.env; }
    if (options === void 0) { options = {}; }
    var environmentSnapshot = __assign({}, environment);
    return new ReverseEngineeringService_js_1.ReverseEngineeringService(__assign(__assign({}, options), { environment: environmentSnapshot, commands: (0, exports.createReverseEngineeringCommandPort)(environmentSnapshot) }));
};
exports.createReverseEngineeringService = createReverseEngineeringService;
