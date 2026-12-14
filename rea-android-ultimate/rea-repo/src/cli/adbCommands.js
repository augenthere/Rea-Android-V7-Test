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
exports.registerAdbCommands = void 0;
var incur_1 = require("incur");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var AdbDeviceAnalysisService_js_1 = require("../application/adb/AdbDeviceAnalysisService.js");
var adb_js_1 = require("../composition/adb.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Expose the same explicit ADB requests through one-shot CLI commands. */
var registerAdbCommands = function (cli, logger, environment, provider) {
    if (provider === void 0) { provider = (0, adb_js_1.createAdbDeviceAnalysisProvider)(environment); }
    var service = new AdbDeviceAnalysisService_js_1.AdbDeviceAnalysisService(provider);
    var execute = function (name, operation, input) {
        return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
            return (0, cliLogging_js_1.logCliCommand)(logger, name, function () {
                return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () { return service.execute(operation, input, { signal: signal }); }, { close: function () { return provider.close(); } }, "adb", operation);
            });
        });
    };
    var serial = incur_1.z
        .string()
        .min(1)
        .describe("Device serial exactly as `adb devices` reports it");
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectAdbClient, {
        description: "Inspect the caller-selected adb client without contacting devices",
        args: incur_1.z.object({}),
        run: function () { return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectAdbClient, "inspect_adb_client", {}); },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listAdbDevices, {
        description: "List attached devices with serial, state, transport, and inferred kind",
        args: incur_1.z.object({}),
        run: function () { return execute(cliCommandNames_js_1.CLI_COMMANDS.listAdbDevices, "list_adb_devices", {}); },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectAdbDevice, {
        description: "Inspect one device's build identity through a fixed getprop whitelist",
        args: incur_1.z.object({ serial: serial }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectAdbDevice, "inspect_adb_device", args);
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listAdbPackages, {
        description: "List installed packages on one device with base APK device paths",
        args: incur_1.z.object({ serial: serial }),
        options: incur_1.z.object({
            scope: incur_1.z
                .enum(["all", "third_party", "system"])
                .default("all")
                .describe("Restrict to third-party or system packages"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.listAdbPackages, "list_adb_packages", {
                serial: args.serial,
                scope: options.scope,
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.pullAdbPackage, {
        description: "Pull one installed package's complete APK set with SHA-256 digests",
        args: incur_1.z.object({
            serial: serial,
            package: incur_1.z.string().min(1).describe("Installed package name"),
        }),
        options: incur_1.z.object({
            "output-directory": incur_1.z
                .string()
                .min(1)
                .describe("Local directory for the pulled APK set; a package-named subdirectory is created inside"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.pullAdbPackage, "pull_adb_package", {
                serial: args.serial,
                package: args.package,
                output_directory: options["output-directory"],
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.readAdbLogcat, {
        description: "Read a bounded dump of the device log for one buffer",
        args: incur_1.z.object({ serial: serial }),
        options: incur_1.z.object({
            count: incur_1.z
                .number()
                .int()
                .min(1)
                .max(10000)
                .default(500)
                .describe("Number of most recent lines to read"),
            buffer: incur_1.z
                .enum(["main", "system", "radio", "events", "crash"])
                .default("main")
                .describe("Log buffer to read"),
            pid: incur_1.z
                .number()
                .int()
                .positive()
                .optional()
                .describe("Restrict to one process id"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.readAdbLogcat, "read_adb_logcat", __assign({ serial: args.serial, count: options.count, buffer: options.buffer }, (options.pid === undefined ? {} : { pid: options.pid })));
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectAdbPackage, {
        description: "Inspect one installed package's version, installer, and flags through dumpsys",
        args: incur_1.z.object({ serial: serial, package: incur_1.z.string().min(1).describe("Package") }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectAdbPackage, "inspect_adb_package", {
                serial: args.serial,
                package: args.package,
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.pullAdbFile, {
        description: "Pull one device file to a local copy with a SHA-256 digest",
        args: incur_1.z.object({
            serial: serial,
            "device-path": incur_1.z.string().min(1).describe("Absolute device path to pull"),
        }),
        options: incur_1.z.object({
            "output-directory": incur_1.z
                .string()
                .min(1)
                .describe("Local directory for the pulled file"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.pullAdbFile, "pull_adb_file", {
                serial: args.serial,
                device_path: args["device-path"],
                output_directory: options["output-directory"],
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.pushAdbFile, {
        description: "Push one local file to the device; refuses existing targets without --overwrite",
        args: incur_1.z.object({
            serial: serial,
            "local-path": incur_1.z.string().min(1).describe("Existing local file"),
            "device-path": incur_1.z.string().min(1).describe("Absolute device destination"),
        }),
        options: incur_1.z.object({
            overwrite: incur_1.z
                .boolean()
                .default(false)
                .describe("Allow replacing an existing device file"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.pushAdbFile, "push_adb_file", {
                serial: args.serial,
                local_path: args["local-path"],
                device_path: args["device-path"],
                overwrite: options.overwrite,
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.captureAdbScreen, {
        description: "Capture one screen frame as a digested PNG",
        args: incur_1.z.object({ serial: serial }),
        options: incur_1.z.object({
            "output-directory": incur_1.z
                .string()
                .min(1)
                .describe("Local directory for screen.png"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.captureAdbScreen, "capture_adb_screen", {
                serial: args.serial,
                output_directory: options["output-directory"],
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listAdbProcesses, {
        description: "List running processes exactly as ps -A reports them",
        args: incur_1.z.object({ serial: serial }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.listAdbProcesses, "list_adb_processes", args);
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listAdbDirectory, {
        description: "List one device directory with kinds, permissions, and sizes",
        args: incur_1.z.object({
            serial: serial,
            "device-path": incur_1.z
                .string()
                .min(1)
                .describe("Absolute device directory path to list"),
        }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.listAdbDirectory, "list_adb_directory", {
                serial: args.serial,
                device_path: args["device-path"],
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listAdbFeatures, {
        description: "List the device's declared hardware and software features",
        args: incur_1.z.object({ serial: serial }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.listAdbFeatures, "list_adb_features", args);
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listAdbServices, {
        description: "List the device's binder services and interfaces",
        args: incur_1.z.object({ serial: serial }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.listAdbServices, "list_adb_services", args);
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectAdbDisplay, {
        description: "Report the display's declared size and density",
        args: incur_1.z.object({ serial: serial }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectAdbDisplay, "inspect_adb_display", args);
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectAdbWindow, {
        description: "Report the window manager's current focus declarations",
        args: incur_1.z.object({ serial: serial }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectAdbWindow, "inspect_adb_window", args);
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.readAdbSetting, {
        description: "Read one settings value from system, secure, or global",
        args: incur_1.z.object({
            serial: serial,
            namespace: incur_1.z
                .enum(["system", "secure", "global"])
                .describe("Settings namespace to read"),
            key: incur_1.z.string().min(1).describe("Setting key to read"),
        }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.readAdbSetting, "read_adb_setting", {
                serial: args.serial,
                namespace: args.namespace,
                key: args.key,
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.collectAdbBugreport, {
        description: "Collect and digest one device-generated bugreport archive",
        args: incur_1.z.object({ serial: serial }),
        options: incur_1.z.object({
            "output-directory": incur_1.z
                .string()
                .min(1)
                .describe("Local directory for the bugreport zip"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.collectAdbBugreport, "collect_adb_bugreport", {
                serial: args.serial,
                output_directory: options["output-directory"],
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.resolveAdbPackages, {
        description: "Find installed packages by case-insensitive name substring",
        args: incur_1.z.object({
            serial: serial,
            query: incur_1.z.string().min(2).describe("Package-name substring to find"),
        }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.resolveAdbPackages, "resolve_adb_packages", {
                serial: args.serial,
                query: args.query,
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.installAdbPackage, {
        description: "Install one local APK; --replace requests reinstall mode to keep existing app data",
        args: incur_1.z.object({
            serial: serial,
            "apk-path": incur_1.z.string().min(1).describe("Local APK file to install"),
        }),
        options: incur_1.z.object({
            replace: incur_1.z
                .boolean()
                .default(false)
                .describe("Request reinstall mode and keep existing app data if present"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.installAdbPackage, "install_adb_package", {
                serial: args.serial,
                apk_path: args["apk-path"],
                replace: options.replace,
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.uninstallAdbPackage, {
        description: "Uninstall one package and its data from the device",
        args: incur_1.z.object({
            serial: serial,
            package: incur_1.z.string().min(1).describe("Installed package to uninstall"),
        }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.uninstallAdbPackage, "uninstall_adb_package", {
                serial: args.serial,
                package: args.package,
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.startAdbApp, {
        description: "Start one installed app by resolving and launching its launcher activity",
        args: incur_1.z.object({
            serial: serial,
            package: incur_1.z.string().min(1).describe("Installed package to start"),
        }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.startAdbApp, "start_adb_app", {
                serial: args.serial,
                package: args.package,
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.startAdbActivity, {
        description: "Start an intent with am start (action, URI, component, extras)",
        args: incur_1.z.object({
            serial: serial,
            action: incur_1.z.string().min(1).describe("Intent action to start"),
        }),
        options: incur_1.z.object({
            "data-uri": incur_1.z.string().min(1).optional().describe("Intent data URI (-d)"),
            component: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Explicit component in package/activity form (-n)"),
            extra: incur_1.z
                .array(incur_1.z.string().min(1))
                .default([])
                .describe("Typed extra as type:key:value (string, boolean, int, long, float), repeatable"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            var extras = [];
            var _loop_1 = function (index, entry) {
                var first = entry.indexOf(":");
                var second = entry.indexOf(":", first + 1);
                if (first === -1 || second === -1)
                    return { value: (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.startAdbActivity, function () { return __awaiter(void 0, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                throw new analysisErrorCore_js_1.AnalysisInputError("start_adb_activity", undefined, [
                                    {
                                        path: ["extras", index],
                                        reason: "invalid_format",
                                        message: "Expected --extra in type:key:value form.",
                                        expected: "type:key:value",
                                    },
                                ]);
                            });
                        }); }) };
                extras.push({
                    type: entry.slice(0, first),
                    key: entry.slice(first + 1, second),
                    value: entry.slice(second + 1),
                });
            };
            for (var _i = 0, _b = options.extra.entries(); _i < _b.length; _i++) {
                var _c = _b[_i], index = _c[0], entry = _c[1];
                var state_1 = _loop_1(index, entry);
                if (typeof state_1 === "object")
                    return state_1.value;
            }
            return execute(cliCommandNames_js_1.CLI_COMMANDS.startAdbActivity, "start_adb_activity", __assign(__assign(__assign({ serial: args.serial, action: args.action }, (options["data-uri"] === undefined
                ? {}
                : { data_uri: options["data-uri"] })), (options.component === undefined
                ? {}
                : { component: options.component })), { extras: extras }));
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.stopAdbApp, {
        description: "Force-stop every process of one package",
        args: incur_1.z.object({
            serial: serial,
            package: incur_1.z.string().min(1).describe("Package to force-stop"),
        }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.stopAdbApp, "stop_adb_app", {
                serial: args.serial,
                package: args.package,
            });
        },
    });
};
exports.registerAdbCommands = registerAdbCommands;
