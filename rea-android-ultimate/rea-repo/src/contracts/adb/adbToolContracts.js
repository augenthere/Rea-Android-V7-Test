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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADB_TOOL_CONTRACTS = void 0;
var adbDeviceAnalysis_js_1 = require("../../domain/adb/adbDeviceAnalysis.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("../toolEffects.js");
/** ADB device inspection and acquisition over a caller-supplied binary. */
exports.ADB_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_adb_client" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_adb_client")), { description: "Inspect the caller-selected adb client: resolved binary, version, and install path. Never contacts devices and never starts the adb server. REA never installs platform tools; select a binary with REA_ADB_PATH (absolute) or adb on PATH.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.inspect_adb_client, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.inspect_adb_client), examples: [{ title: "Check the adb client", input: {} }] }),
    __assign(__assign({ name: "list_adb_devices" }, (0, toolEffects_js_1.toolContractMetadata)("list_adb_devices")), { description: "List attached devices exactly as `adb devices -l` reports them: serial, state, transport, model metadata, and an inferred emulator/physical kind with its evidence basis. Emulators and USB or network devices appear alike; REA neither starts nor manages them. May start the local adb server on first use.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.list_adb_devices, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.list_adb_devices), examples: [{ title: "List attached devices", input: {} }] }),
    __assign(__assign({ name: "inspect_adb_device" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_adb_device")), { description: "Inspect one device's build identity through a fixed `getprop` whitelist: Android and SDK versions, security patch, fingerprint, product identity, CPU ABIs, and debuggable flag, plus the observed emulator indicator ro.kernel.qemu. Read-only with respect to the device.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.inspect_adb_device, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.inspect_adb_device), examples: [
            { title: "Inspect one device", input: { serial: "emulator-5554" } },
        ] }),
    __assign(__assign({ name: "list_adb_packages" }, (0, toolEffects_js_1.toolContractMetadata)("list_adb_packages")), { description: "List installed packages on one device with each base APK's device path, optionally scoped to third-party or system packages. Paths are device filesystem paths, not host-local. Read-only.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.list_adb_packages, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.list_adb_packages), examples: [
            {
                title: "List third-party packages",
                input: { serial: "emulator-5554", scope: "third_party" },
            },
        ] }),
    __assign(__assign({ name: "pull_adb_package" }, (0, toolEffects_js_1.toolContractMetadata)("pull_adb_package")), { description: "Pull one installed package's complete APK set (base plus every split, as `pm path` reports) from the device into a caller-selected output directory, creating a package-named subdirectory that must not already exist. Every pulled file is digested with SHA-256; partial pulls keep successful artifacts and per-file failure reasons. The device keeps the originals.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.pull_adb_package, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.pull_adb_package), examples: [
            {
                title: "Pull a package APK set",
                input: {
                    serial: "emulator-5554",
                    package: "com.example.app",
                    output_directory: "/tmp/rea-pulls",
                },
            },
        ] }),
    __assign(__assign({ name: "read_adb_logcat" }, (0, toolEffects_js_1.toolContractMetadata)("read_adb_logcat")), { description: "Read a bounded dump of the device log (`logcat -d -t`) for one buffer, optionally restricted to a process id. No streaming, no clearing; the newest lines are kept when the count cap trims. Read-only.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.read_adb_logcat, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.read_adb_logcat), examples: [
            {
                title: "Read the last 200 main-buffer lines",
                input: { serial: "emulator-5554", count: 200, buffer: "main" },
            },
        ] }),
    __assign(__assign({ name: "inspect_adb_package" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_adb_package")), { description: "Inspect one installed package through `dumpsys package`: version name/code, install and update times, installer, user id, flags, and the requested-permission count. A fixed projection of version-dependent output; unknown sections are ignored rather than guessed. Read-only.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.inspect_adb_package, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.inspect_adb_package), examples: [
            {
                title: "Inspect an installed package",
                input: { serial: "emulator-5554", package: "com.example.app" },
            },
        ] }),
    __assign(__assign({ name: "pull_adb_file" }, (0, toolEffects_js_1.toolContractMetadata)("pull_adb_file")), { description: "Pull one absolute device path (a database, shared-preferences XML, or any readable file) into a caller-selected output directory, digesting it with SHA-256. The local copy must not already exist. Read-only with respect to the device.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.pull_adb_file, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.pull_adb_file), examples: [
            {
                title: "Pull an app database",
                input: {
                    serial: "emulator-5554",
                    device_path: "/data/data/com.example.app/databases/app.db",
                    output_directory: "/tmp/rea-pulls",
                },
            },
        ] }),
    __assign(__assign({ name: "push_adb_file" }, (0, toolEffects_js_1.toolContractMetadata)("push_adb_file")), { description: "Push one local file to an absolute device path. A device-mutating tool: checks for an existing device file before transfer and refuses it unless overwrite is explicitly requested; this check is not an atomic create and another process can create the path before adb writes. When the device provides sha256sum, the transfer is verified by comparing it with the local digest.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.push_adb_file, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.push_adb_file), examples: [
            {
                title: "Push a script to tmp",
                input: {
                    serial: "emulator-5554",
                    local_path: "/tmp/frida-server",
                    device_path: "/data/local/tmp/frida-server",
                },
            },
        ] }),
    __assign(__assign({ name: "capture_adb_screen" }, (0, toolEffects_js_1.toolContractMetadata)("capture_adb_screen")), { description: "Capture one frame of the device screen as a PNG (`screencap -p` through exec-out, no device-side file) into a caller-selected output directory, digesting it and reporting its dimensions. No recording or interaction.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.capture_adb_screen, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.capture_adb_screen), examples: [
            {
                title: "Capture the current screen",
                input: {
                    serial: "emulator-5554",
                    output_directory: "/tmp/rea-captures",
                },
            },
        ] }),
    __assign(__assign({ name: "list_adb_processes" }, (0, toolEffects_js_1.toolContractMetadata)("list_adb_processes")), { description: "List running processes exactly as `ps -A` reports them: user, pid, ppid, rss, state, and name. Useful for pairing with instrumentation lanes. Read-only.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.list_adb_processes, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.list_adb_processes), examples: [{ title: "List processes", input: { serial: "emulator-5554" } }] }),
    __assign(__assign({ name: "list_adb_directory" }, (0, toolEffects_js_1.toolContractMetadata)("list_adb_directory")), { description: "List the immediate children of one absolute device directory, including hidden entries: names, kinds, permissions, owner, group, sizes, dates, and symlink targets. Names and targets preserve embedded newlines. Recognizes the standard errors for absent paths and denied reads. Read-only.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.list_adb_directory, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.list_adb_directory), examples: [
            {
                title: "List an app's data directory",
                input: {
                    serial: "emulator-5554",
                    device_path: "/data/data/com.example.app",
                },
            },
        ] }),
    __assign(__assign({ name: "list_adb_features" }, (0, toolEffects_js_1.toolContractMetadata)("list_adb_features")), { description: "List the device's declared hardware and software features (`pm list features`) for device fingerprinting. Read-only.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.list_adb_features, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.list_adb_features), examples: [{ title: "List features", input: { serial: "emulator-5554" } }] }),
    __assign(__assign({ name: "list_adb_services" }, (0, toolEffects_js_1.toolContractMetadata)("list_adb_services")), { description: "List the device's binder services with their interfaces (`service list`). Read-only.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.list_adb_services, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.list_adb_services), examples: [{ title: "List services", input: { serial: "emulator-5554" } }] }),
    __assign(__assign({ name: "inspect_adb_display" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_adb_display")), { description: "Report the display's physical and any overridden size (`wm size`) and density (`wm density`) as the device declares them. Read-only; setting values is not exposed.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.inspect_adb_display, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.inspect_adb_display), examples: [
            { title: "Inspect the display", input: { serial: "emulator-5554" } },
        ] }),
    __assign(__assign({ name: "inspect_adb_window" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_adb_window")), { description: "Report the window manager's current focus declarations (mCurrentFocus and mFocusedApp from `dumpsys window windows`, or from `dumpsys window displays` when the windows section declares neither, as on Android 16) — what is on screen at read time without any interaction. Read-only.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.inspect_adb_window, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.inspect_adb_window), examples: [
            { title: "Inspect window focus", input: { serial: "emulator-5554" } },
        ] }),
    __assign(__assign({ name: "read_adb_setting" }, (0, toolEffects_js_1.toolContractMetadata)("read_adb_setting")), { description: "Read one settings value (`settings get`) from the system, secure, or global namespace. Absent keys report the device's own null observation. Read-only; writing settings is not exposed.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.read_adb_setting, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.read_adb_setting), examples: [
            {
                title: "Read the ADB-enabled setting",
                input: {
                    serial: "emulator-5554",
                    namespace: "secure",
                    key: "adb_enabled",
                },
            },
        ] }),
    __assign(__assign({ name: "collect_adb_bugreport" }, (0, toolEffects_js_1.toolContractMetadata)("collect_adb_bugreport")), { description: "Collect one device-generated bugreport archive (`adb bugreport`) into a caller-selected output directory, digesting the zip. The archive contains the device's own dumpstate, dumpsys, and logcat report; collection can take minutes. Read-only with respect to configuration.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.collect_adb_bugreport, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.collect_adb_bugreport), examples: [
            {
                title: "Collect a bugreport",
                input: {
                    serial: "emulator-5554",
                    output_directory: "/tmp/rea-bugreports",
                },
            },
        ] }),
    __assign(__assign({ name: "resolve_adb_packages" }, (0, toolEffects_js_1.toolContractMetadata)("resolve_adb_packages")), { description: "Find installed packages by case-insensitive substring of the package name (e.g. `whatsapp` → `com.whatsapp`), returning each match's base APK device path. The first step of an easy get: resolve, then pull_adb_package the exact name. Read-only.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.resolve_adb_packages, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.resolve_adb_packages), examples: [
            {
                title: "Find a package by partial name",
                input: { serial: "emulator-5554", query: "whatsapp" },
            },
        ] }),
    __assign(__assign({ name: "install_adb_package" }, (0, toolEffects_js_1.toolContractMetadata)("install_adb_package")), { description: "Install one local APK on the device (`adb install [-r]`), recording the APK's host digest and byte size. A device-mutating tool: `replace_requested` records whether `-r` was selected; `replaced` is null because install success does not establish prior package state. The device's own Success/Failure verdict is preserved with its reason.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.install_adb_package, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.install_adb_package), examples: [
            {
                title: "Install an APK",
                input: { serial: "emulator-5554", apk_path: "/tmp/app.apk" },
            },
            {
                title: "Request reinstall mode to keep existing app data",
                input: {
                    serial: "emulator-5554",
                    apk_path: "/tmp/app.apk",
                    replace: true,
                },
            },
        ] }),
    __assign(__assign({ name: "uninstall_adb_package" }, (0, toolEffects_js_1.toolContractMetadata)("uninstall_adb_package")), { description: "Uninstall one package from the device (`adb uninstall`), removing its data for user 0. A device-mutating tool; absent packages report the device's own refusal reason.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.uninstall_adb_package, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.uninstall_adb_package), examples: [
            {
                title: "Uninstall a package",
                input: { serial: "emulator-5554", package: "com.example.app" },
            },
        ] }),
    __assign(__assign({ name: "start_adb_app" }, (0, toolEffects_js_1.toolContractMetadata)("start_adb_app")), { description: "Start one installed app's resolved launcher activity with `am start -W -n`. A device-mutating tool for dynamic analysis. The full wait report determines success; failures retain launch-attempt facts and raw output. Pair with `read_adb_logcat` (pid filter) and `list_adb_processes` to observe the app, and `stop_adb_app` to end the run.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.start_adb_app, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.start_adb_app), examples: [
            {
                title: "Start an app",
                input: { serial: "emulator-5554", package: "com.example.app" },
            },
        ] }),
    __assign(__assign({ name: "start_adb_activity" }, (0, toolEffects_js_1.toolContractMetadata)("start_adb_activity")), { description: "Start an intent with `am start -W`: one action, optional data URI, optional explicit component, and up to 16 typed extras (string, boolean, int, long, float). A device-mutating tool; the full wait report determines success, with failed-attempt facts and raw output retained.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.start_adb_activity, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.start_adb_activity), examples: [
            {
                title: "Open a deep link",
                input: {
                    serial: "emulator-5554",
                    action: "android.intent.action.VIEW",
                    data_uri: "https://example.com/path",
                },
            },
            {
                title: "Start with typed extras",
                input: {
                    serial: "emulator-5554",
                    action: "com.example.APP_ACTION",
                    extras: [{ key: "level", type: "int", value: "3" }],
                },
            },
        ] }),
    __assign(__assign({ name: "stop_adb_app" }, (0, toolEffects_js_1.toolContractMetadata)("stop_adb_app")), { description: "Force-stop every process of one package (`am force-stop`), ending a dynamic-analysis run. A device-mutating tool; it succeeds whether or not the package had running processes.", kind: "adb-provider", inputSchema: adbDeviceAnalysis_js_1.adbInputSchemas.stop_adb_app, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(adbDeviceAnalysis_js_1.adbResultSchemas.stop_adb_app), examples: [
            {
                title: "Stop an app",
                input: { serial: "emulator-5554", package: "com.example.app" },
            },
        ] }),
];
