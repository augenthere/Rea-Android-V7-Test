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
Object.defineProperty(exports, "__esModule", { value: true });
exports.runCliAndroidPackageOverview = exports.registerAndroidCommands = void 0;
var incur_1 = require("incur");
var AndroidAnalysisService_js_1 = require("../application/android/AndroidAnalysisService.js");
var android_js_1 = require("../composition/android.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Expose the same explicit APK requests through one-shot CLI commands. */
var registerAndroidCommands = function (cli, logger, environment) {
    var provider = (0, android_js_1.createAndroidAnalysisProvider)(environment);
    var service = new AndroidAnalysisService_js_1.AndroidAnalysisService(provider);
    var execute = function (name, operation, input) {
        return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
            return (0, cliLogging_js_1.logCliCommand)(logger, name, function () {
                return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () { return service.execute(operation, input, { signal: signal }); }, { close: function () { return provider.close(); } }, "jadx", operation);
            });
        });
    };
    var path = incur_1.z.string().describe("Local standalone APK path");
    var className = incur_1.z.string().describe("Exact fully qualified class name");
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectAndroidPackage, {
        description: "Inspect APK declarations and decoded manifest without executing it",
        args: incur_1.z.object({ path: path }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectAndroidPackage, "inspect_android_package", args);
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.searchAndroidClasses, {
        description: "Search APK class names; empty query inventories all classes",
        args: incur_1.z.object({
            path: path,
            query: incur_1.z
                .string()
                .describe("Case-sensitive class-name substring; empty lists all classes"),
        }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.searchAndroidClasses, "search_android_classes", args);
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectAndroidClass, {
        description: "Inspect one exact APK class's member inventory",
        args: incur_1.z.object({ path: path, className: className }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectAndroidClass, "inspect_android_class", {
                path: args.path,
                class_name: args.className,
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectAndroidMethod, {
        description: "Decompile one APK method with explicit overload selection",
        args: incur_1.z.object({
            path: path,
            className: className,
            methodName: incur_1.z.string().describe("Exact declared method name"),
        }),
        options: incur_1.z.object({
            overloadIndex: incur_1.z
                .number()
                .int()
                .nonnegative()
                .optional()
                .describe("Explicit zero-based index among same-name methods; required when ambiguous"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectAndroidMethod, "inspect_android_method", __assign({ path: args.path, class_name: args.className, method_name: args.methodName }, (options.overloadIndex === undefined
                ? {}
                : { overload_index: options.overloadIndex })));
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.traceAndroidReferences, {
        description: "Trace incoming APK using nodes for a class or selected method",
        args: incur_1.z.object({ path: path, className: className }),
        options: incur_1.z.object({
            methodName: incur_1.z
                .string()
                .optional()
                .describe("Declared method name; omit for class references"),
            overloadIndex: incur_1.z
                .number()
                .int()
                .nonnegative()
                .optional()
                .describe("Index among same-name methods from inspect-android-class"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.traceAndroidReferences, "trace_android_references", __assign(__assign({ path: args.path, class_name: args.className }, (options.methodName === undefined
                ? {}
                : { method_name: options.methodName })), (options.overloadIndex === undefined
                ? {}
                : { overload_index: options.overloadIndex })));
        },
    });
};
exports.registerAndroidCommands = registerAndroidCommands;
/** One-shot CLI boundary for APK overview via the analyze command. */
var runCliAndroidPackageOverview = function (input, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var AndroidAnalysisService, createAndroidAnalysisProvider, provider, service, result, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/android/AndroidAnalysisService.js"); })];
            case 1:
                AndroidAnalysisService = (_b.sent()).AndroidAnalysisService;
                return [4 /*yield*/, Promise.resolve().then(function () { return require("../composition/android.js"); })];
            case 2:
                createAndroidAnalysisProvider = (_b.sent()).createAndroidAnalysisProvider;
                provider = createAndroidAnalysisProvider(process.env);
                service = new AndroidAnalysisService(provider);
                return [4 /*yield*/, service.execute("inspect_android_package", input, __assign({}, (signal === undefined ? {} : { signal: signal })))];
            case 3:
                result = _b.sent();
                _b.label = 4;
            case 4:
                _b.trys.push([4, 6, , 7]);
                return [4 /*yield*/, provider.close()];
            case 5:
                _b.sent();
                return [3 /*break*/, 7];
            case 6:
                _a = _b.sent();
                return [3 /*break*/, 7];
            case 7:
                if (result.ok) {
                    return [2 /*return*/, result.value];
                }
                throw new Error(JSON.stringify(result.error));
        }
    });
}); };
exports.runCliAndroidPackageOverview = runCliAndroidPackageOverview;
