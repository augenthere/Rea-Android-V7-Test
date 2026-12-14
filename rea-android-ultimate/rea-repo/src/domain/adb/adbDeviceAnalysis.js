"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adbResultSchemas = exports.adbRequestSchema = exports.adbInputSchemas = exports.adbDeviceStateSchema = exports.ADB_DEVICE_STATES = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var stringPatterns_js_1 = require("../stringPatterns.js");
/**
 * Device serials as adb prints them: emulator-5554, USB identifiers, and
 * host:port transports. The pattern keeps arguments free of whitespace and
 * quotes; argv is positional in the provider, so this is admission hygiene
 * rather than injection defense.
 */
var deviceSerialSchema = zod_1.z
    .string()
    .min(1)
    .max(256)
    .regex(/^[^\x00\s"']+$/u, "Device serial cannot contain whitespace or quotes");
/**
 * Android package names as Package Manager reports them. System entries can
 * be a single segment (`android`), so at least one identifier is required.
 */
var packageNameSchema = zod_1.z
    .string()
    .min(1)
    .max(256)
    .regex(/^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)*$/u, "Package name must be dot-separated Java identifiers");
/** Text states emitted by adb's ConnectionState formatter. */
exports.ADB_DEVICE_STATES = [
    "no permissions",
    "unauthorized",
    "authorizing",
    "offline",
    "recovery",
    "sideload",
    "connecting",
    "bootloader",
    "device",
    "unknown",
    "host",
    "rescue",
    "detached",
];
exports.adbDeviceStateSchema = zod_1.z.enum(exports.ADB_DEVICE_STATES);
var keyStringSchema = zod_1.z.string().min(1).max(256);
var keyPattern = /^[A-Za-z0-9._\x2d]+$/u;
/**
 * Caller intent for ADB-backed device inspection and acquisition.
 *
 * REA never installs platform tools, starts an emulator, or manages devices;
 * every operation addresses devices the caller already connected, through the
 * adb binary the caller selected.
 */
exports.adbInputSchemas = {
    inspect_adb_client: zod_1.z.strictObject({}),
    list_adb_devices: zod_1.z.strictObject({}),
    inspect_adb_device: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
    }),
    list_adb_packages: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        scope: zod_1.z
            .enum(["all", "third_party", "system"])
            .default("all")
            .describe("Package scope: all packages, third-party only (-3), or system only (-s)"),
    }),
    pull_adb_package: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        package: packageNameSchema.describe("Installed package name whose APK set is pulled"),
        output_directory: localPath_js_1.localPathStringSchema.describe("Local directory for the pulled APK set; REA creates a package-named subdirectory inside it"),
    }),
    read_adb_logcat: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        count: zod_1.z
            .number()
            .int()
            .min(1)
            .max(10000)
            .default(500)
            .describe("Number of most recent lines to read (logcat -d -t)"),
        buffer: zod_1.z
            .enum(["main", "system", "radio", "events", "crash"])
            .default("main")
            .describe("Log buffer to read (logcat -b)"),
        pid: zod_1.z
            .number()
            .int()
            .positive()
            .optional()
            .describe("Restrict to one process id (logcat --pid)"),
    }),
    inspect_adb_package: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        package: packageNameSchema.describe("Installed package to inspect"),
    }),
    pull_adb_file: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        device_path: zod_1.z
            .string()
            .min(1)
            .regex(/^\/[^\x00]*$/u, "Device path must be absolute")
            .describe("Absolute device filesystem path to pull"),
        output_directory: localPath_js_1.localPathStringSchema.describe("Local directory for the pulled file; must not already contain the file"),
    }),
    push_adb_file: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        local_path: localPath_js_1.localPathStringSchema.describe("Existing local regular file to push"),
        device_path: zod_1.z
            .string()
            .min(1)
            .regex(/^\/[^\x00]*$/u, "Device path must be absolute")
            .describe("Absolute destination path on the device"),
        overwrite: zod_1.z
            .boolean()
            .default(false)
            .describe("Allow replacing an existing device file; refused by default"),
    }),
    capture_adb_screen: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        output_directory: localPath_js_1.localPathStringSchema.describe("Local directory for the captured PNG; must not already contain it"),
    }),
    list_adb_processes: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
    }),
    list_adb_directory: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        device_path: zod_1.z
            .string()
            .min(1)
            .regex(/^\/[^\x00]*$/u, "Device path must be absolute")
            .describe("Absolute device directory path to list, including hidden children"),
    }),
    list_adb_features: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
    }),
    list_adb_services: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
    }),
    inspect_adb_display: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
    }),
    inspect_adb_window: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
    }),
    read_adb_setting: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        namespace: zod_1.z
            .enum(["system", "secure", "global"])
            .describe("Settings namespace to read"),
        key: keyStringSchema
            .regex(keyPattern, "Setting keys are restricted to identifiers")
            .describe("Setting key to read"),
    }),
    collect_adb_bugreport: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        output_directory: localPath_js_1.localPathStringSchema.describe("Local directory for the bugreport archive; REA writes exactly one new zip into it"),
    }),
    resolve_adb_packages: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        query: zod_1.z
            .string()
            .min(2)
            .max(256)
            .describe("Case-insensitive substring matched against installed package names (e.g. whatsapp)"),
    }),
    install_adb_package: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        apk_path: localPath_js_1.localPathStringSchema.describe("Existing local APK file to install"),
        replace: zod_1.z
            .boolean()
            .default(false)
            .describe("Request replacement mode and keep existing app data if present (adb install -r); does not establish whether the app was already installed"),
    }),
    uninstall_adb_package: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        package: packageNameSchema.describe("Installed package to uninstall"),
    }),
    start_adb_app: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        package: packageNameSchema.describe("Installed package whose launcher activity is started"),
    }),
    start_adb_activity: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        action: zod_1.z
            .string()
            .min(1)
            .max(256)
            .regex(stringPatterns_js_1.IDENTIFIER_PATTERN, "Intent action must be a dotted identifier such as android.intent.action.VIEW")
            .describe("Intent action to start"),
        data_uri: zod_1.z
            .string()
            .min(1)
            .max(2048)
            .regex(/^[^\x00\s]+$/u, "Data URI cannot contain whitespace or NUL")
            .optional()
            .describe("Intent data URI (-d)"),
        component: zod_1.z
            .string()
            .min(1)
            .max(512)
            .regex(/^[A-Za-z0-9._\x2d]+(\/[A-Za-z0-9._\x2d]*)?$/u, "Component must be package/activity form")
            .optional()
            .describe("Explicit component to start (-n)"),
        extras: zod_1.z
            .array(zod_1.z.strictObject({
            key: keyStringSchema
                .regex(keyPattern, "Extra keys are identifiers")
                .describe("Extra key"),
            type: zod_1.z
                .enum(["string", "boolean", "int", "long", "float"])
                .describe("Extra value type"),
            value: zod_1.z
                .string()
                .min(1)
                .max(2048)
                .regex(/^[^\x00]*$/u, "Extra values cannot contain NUL")
                .describe("Extra value as text, parsed per type"),
        }))
            .max(16)
            .default([])
            .describe("Typed intent extras (--es/--ez/--ei/--el/--ef)"),
    }),
    stop_adb_app: zod_1.z.strictObject({
        serial: deviceSerialSchema.describe("Device serial exactly as `adb devices` reports it"),
        package: packageNameSchema.describe("Package whose processes are force-stopped"),
    }),
};
/** Validate operation and input together so their types remain correlated. */
exports.adbRequestSchema = zod_1.z.discriminatedUnion("operation", [
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_adb_client"),
        input: exports.adbInputSchemas.inspect_adb_client,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("list_adb_devices"),
        input: exports.adbInputSchemas.list_adb_devices,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_adb_device"),
        input: exports.adbInputSchemas.inspect_adb_device,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("list_adb_packages"),
        input: exports.adbInputSchemas.list_adb_packages,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("pull_adb_package"),
        input: exports.adbInputSchemas.pull_adb_package,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("read_adb_logcat"),
        input: exports.adbInputSchemas.read_adb_logcat,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_adb_package"),
        input: exports.adbInputSchemas.inspect_adb_package,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("pull_adb_file"),
        input: exports.adbInputSchemas.pull_adb_file,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("push_adb_file"),
        input: exports.adbInputSchemas.push_adb_file,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("capture_adb_screen"),
        input: exports.adbInputSchemas.capture_adb_screen,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("list_adb_processes"),
        input: exports.adbInputSchemas.list_adb_processes,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("list_adb_directory"),
        input: exports.adbInputSchemas.list_adb_directory,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("list_adb_features"),
        input: exports.adbInputSchemas.list_adb_features,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("list_adb_services"),
        input: exports.adbInputSchemas.list_adb_services,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_adb_display"),
        input: exports.adbInputSchemas.inspect_adb_display,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_adb_window"),
        input: exports.adbInputSchemas.inspect_adb_window,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("read_adb_setting"),
        input: exports.adbInputSchemas.read_adb_setting,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("collect_adb_bugreport"),
        input: exports.adbInputSchemas.collect_adb_bugreport,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("resolve_adb_packages"),
        input: exports.adbInputSchemas.resolve_adb_packages,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("install_adb_package"),
        input: exports.adbInputSchemas.install_adb_package,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("uninstall_adb_package"),
        input: exports.adbInputSchemas.uninstall_adb_package,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("start_adb_app"),
        input: exports.adbInputSchemas.start_adb_app,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("start_adb_activity"),
        input: exports.adbInputSchemas.start_adb_activity,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("stop_adb_app"),
        input: exports.adbInputSchemas.stop_adb_app,
    }),
]);
var client = zod_1.z.strictObject({
    binary_path: zod_1.z.string().min(1),
    path_source: zod_1.z.enum(["environment", "path"]),
    version: zod_1.z.string().min(1).nullable(),
    installed_path: zod_1.z.string().min(1).nullable(),
});
var device = zod_1.z.strictObject({
    serial: zod_1.z.string().min(1),
    state: exports.adbDeviceStateSchema,
    transport: zod_1.z.enum(["usb", "tcp", "unknown"]),
    product: zod_1.z.string().nullable(),
    model: zod_1.z.string().nullable(),
    device: zod_1.z.string().nullable(),
    transport_id: zod_1.z.number().int().positive().nullable(),
    /**
     * Inferred device kind with its evidence basis. The serial prefix and the
     * `device:` metadata line are observations; the kind itself is derived.
     */
    kind: zod_1.z.enum(["emulator", "physical", "unknown"]),
    kind_basis: zod_1.z.enum(["emulator_serial_prefix", "usb_transport", "none"]),
});
var pulledArtifact = zod_1.z.strictObject({
    device_path: zod_1.z.string().min(1),
    file_name: zod_1.z.string().min(1),
    local_path: zod_1.z.string().min(1),
    bytes: zod_1.z.number().int().nonnegative(),
    sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    role: zod_1.z.enum(["base", "split", "unknown"]),
    role_basis: zod_1.z.literal("file_name"),
});
var pullFailure = zod_1.z.strictObject({
    device_path: zod_1.z.string().min(1).nullable(),
    stage: zod_1.z.enum(["resolve_paths", "pull", "digest"]),
    message: zod_1.z.string().min(1),
});
/** Portable ADB observations with explicit identity and coverage limitations. */
exports.adbResultSchemas = {
    inspect_adb_client: zod_1.z.strictObject({
        client: client,
        /**
         * `adb version` never contacts the adb server; this tool starts nothing.
         * Recorded explicitly so the session keeps the distinction observable.
         */
        contacted_adb_server: zod_1.z.literal(false),
    }),
    list_adb_devices: zod_1.z.strictObject({
        client: client,
        devices: zod_1.z.array(device),
        /**
         * Starting the local adb server is an adb client behavior on first use;
         * REA observes whichever server state the caller's environment has.
         */
        may_have_started_adb_server: zod_1.z.boolean(),
    }),
    inspect_adb_device: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        properties: zod_1.z.array(zod_1.z.strictObject({ name: zod_1.z.string().min(1), value: zod_1.z.string().min(1) })),
        property_count: zod_1.z.number().int().nonnegative(),
        emulator_observed: zod_1.z.boolean().nullable(),
    }),
    list_adb_packages: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        scope: zod_1.z.enum(["all", "third_party", "system"]),
        packages: zod_1.z.array(zod_1.z.strictObject({
            package_name: packageNameSchema,
            /** Device filesystem path; not a host-local path. */
            base_apk_device_path: zod_1.z.string().min(1),
        })),
        unparsed_lines: zod_1.z.array(zod_1.z.string().min(1)),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    pull_adb_package: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        package_name: packageNameSchema,
        output_directory: zod_1.z.string().min(1),
        artifacts: zod_1.z.array(pulledArtifact),
        failures: zod_1.z.array(pullFailure),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    read_adb_logcat: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        count: zod_1.z.number().int().positive(),
        buffer: zod_1.z.enum(["main", "system", "radio", "events", "crash"]),
        pid: zod_1.z.number().int().positive().nullable(),
        lines: zod_1.z.array(zod_1.z.string()),
        total_bytes: zod_1.z.number().int().nonnegative(),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    inspect_adb_package: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        package_name: packageNameSchema,
        version_name: zod_1.z.string().nullable(),
        version_code: zod_1.z
            .string()
            .regex(/^-?\d+$/u)
            .nullable()
            .describe("Long version code exactly as dumpsys package prints it; may exceed the JSON safe-integer range"),
        first_install_time: zod_1.z.string().nullable(),
        last_update_time: zod_1.z.string().nullable(),
        installer_package_name: zod_1.z.string().nullable(),
        user_id: zod_1.z.number().int().nullable(),
        pkg_flags: zod_1.z.string().nullable(),
        requested_permissions_count: zod_1.z.number().int().nonnegative().nullable(),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    pull_adb_file: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        device_path: zod_1.z.string().min(1),
        local_path: zod_1.z.string().min(1),
        bytes: zod_1.z.number().int().nonnegative(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    }),
    push_adb_file: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        local_path: zod_1.z.string().min(1),
        device_path: zod_1.z.string().min(1),
        bytes: zod_1.z.number().int().nonnegative(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        device_sha256: zod_1.z
            .string()
            .regex(/^[a-f0-9]{64}$/u)
            .nullable(),
        overwritten: zod_1.z.boolean(),
        device_digest_source: zod_1.z.enum(["device_sha256sum", "unavailable"]),
    }),
    capture_adb_screen: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        local_path: zod_1.z.string().min(1),
        bytes: zod_1.z.number().int().nonnegative(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        width: zod_1.z.number().int().positive().nullable(),
        height: zod_1.z.number().int().positive().nullable(),
    }),
    list_adb_processes: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        columns: zod_1.z.string().nullable(),
        processes: zod_1.z.array(zod_1.z.strictObject({
            user: zod_1.z.string(),
            pid: zod_1.z.number().int().nonnegative(),
            ppid: zod_1.z.number().int().nullable(),
            rss: zod_1.z.number().int().nullable(),
            state: zod_1.z.string().nullable(),
            name: zod_1.z.string(),
        })),
        unparsed_lines: zod_1.z.array(zod_1.z.string().min(1)),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    list_adb_directory: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        device_path: zod_1.z.string().min(1),
        entries: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string().min(1),
            kind: zod_1.z.enum(["directory", "file", "symlink", "other"]),
            permissions: zod_1.z.string().nullable(),
            owner: zod_1.z.string().nullable(),
            group: zod_1.z.string().nullable(),
            bytes: zod_1.z.number().int().nullable(),
            date: zod_1.z.string().nullable(),
            link_target: zod_1.z.string().nullable(),
        })),
        unparsed_lines: zod_1.z.array(zod_1.z.string().min(1)),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    list_adb_features: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        features: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string().min(1),
            version: zod_1.z.number().int().nullable(),
        })),
        unparsed_lines: zod_1.z.array(zod_1.z.string().min(1)),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    list_adb_services: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        services: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string().min(1),
            interface: zod_1.z.string().nullable(),
        })),
        unparsed_lines: zod_1.z.array(zod_1.z.string().min(1)),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    inspect_adb_display: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        physical_size: zod_1.z.strictObject({
            width: zod_1.z.number().int().positive(),
            height: zod_1.z.number().int().positive(),
        }),
        override_size: zod_1.z
            .strictObject({
            width: zod_1.z.number().int().positive(),
            height: zod_1.z.number().int().positive(),
        })
            .nullable(),
        physical_density: zod_1.z.number().int().positive().nullable(),
        override_density: zod_1.z.number().int().positive().nullable(),
    }),
    inspect_adb_window: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        focused_window: zod_1.z.string().nullable(),
        focused_app: zod_1.z.string().nullable(),
        observed_lines: zod_1.z.array(zod_1.z.string().min(1)),
    }),
    read_adb_setting: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        namespace: zod_1.z.enum(["system", "secure", "global"]),
        key: zod_1.z.string().min(1),
        value: zod_1.z.string().nullable(),
        device_reported_null: zod_1.z.boolean(),
    }),
    collect_adb_bugreport: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        local_path: zod_1.z.string().min(1),
        bytes: zod_1.z.number().int().nonnegative(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        adb_reported_path: zod_1.z.string().nullable(),
    }),
    resolve_adb_packages: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        query: zod_1.z.string().min(1),
        matches: zod_1.z.array(zod_1.z.strictObject({
            package_name: packageNameSchema,
            base_apk_device_path: zod_1.z.string().min(1),
        })),
        exact_match: zod_1.z.boolean(),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    install_adb_package: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        apk_path: zod_1.z.string().min(1),
        bytes: zod_1.z.number().int().nonnegative(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        replace_requested: zod_1.z.boolean(),
        replaced: zod_1.z.boolean().nullable(),
    }),
    uninstall_adb_package: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        package_name: packageNameSchema,
    }),
    start_adb_app: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        package_name: packageNameSchema,
        component: zod_1.z.string().min(1),
        started_activity: zod_1.z.string().nullable(),
        reported_activity: zod_1.z.string().nullable().optional(),
        reported_status: zod_1.z.string().nullable().optional(),
    }),
    start_adb_activity: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        action: zod_1.z.string().min(1),
        data_uri: zod_1.z.string().nullable(),
        component: zod_1.z.string().nullable(),
        extras: zod_1.z.array(zod_1.z.strictObject({
            key: zod_1.z.string().min(1),
            type: zod_1.z.enum(["string", "boolean", "int", "long", "float"]),
            value: zod_1.z.string(),
        })),
        started_activity: zod_1.z.string().nullable(),
        reported_activity: zod_1.z.string().nullable().optional(),
        reported_status: zod_1.z.string().nullable().optional(),
    }),
    stop_adb_app: zod_1.z.strictObject({
        client: client,
        serial: zod_1.z.string().min(1),
        package_name: packageNameSchema,
    }),
};
