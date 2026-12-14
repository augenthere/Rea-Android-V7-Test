"use strict";
/**
 * Parsers for the exact adb and Package Manager output formats REA consumes.
 *
 * Each parser preserves what the tool actually printed: unparseable lines are
 * retained rather than silently dropped, and derived classifications carry
 * their evidence basis.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsePmPathOutput = exports.displayDevicePath = exports.parsePackageListOutput = exports.parseGetpropOutput = exports.parseAdbDevicesOutput = void 0;
var AdbHostFileName_js_1 = require("./AdbHostFileName.js");
var adbDeviceAnalysis_js_1 = require("../domain/adb/adbDeviceAnalysis.js");
var DEVICE_LINE = /^(\S+)\s+(.*)$/u;
var normalizeAdbOutputLine = function (rawLine) { return rawLine.trimEnd(); };
var isSuccessfulDaemonStartNotice = function (line) {
    return line === "* daemon started successfully" ||
        line === "* daemon started successfully *";
};
var metadataValue = function (remainder, key) {
    var match = new RegExp("(?:^|\\s)".concat(key, ":(\\S+)"), "u").exec(remainder);
    return match === null ? null : match[1];
};
/**
 * Parse `adb devices -l` device lines. The banner, blank lines, and the
 * daemon startup notices adb prints on first use are recognized separately;
 * every other unrecognized line is returned for honest reporting.
 */
var parseAdbDevicesOutput = function (stdout, stderr) {
    if (stderr === void 0) { stderr = ""; }
    var devices = [];
    var unparsedLines = [];
    var daemonStarted = false;
    var _loop_1 = function (rawLine) {
        var line = normalizeAdbOutputLine(rawLine);
        if (isSuccessfulDaemonStartNotice(line)) {
            daemonStarted = true;
            return "continue";
        }
        if (line === "" || line.startsWith("List of devices attached"))
            return "continue";
        if (line.startsWith("* daemon"))
            return "continue";
        var match = DEVICE_LINE.exec(line);
        var state = adbDeviceAnalysis_js_1.ADB_DEVICE_STATES.find(function (candidate) {
            var remainder = match === null || match === void 0 ? void 0 : match[2];
            if (remainder === undefined || !remainder.startsWith(candidate))
                return false;
            var next = remainder[candidate.length];
            return next === undefined || /\s/u.test(next);
        });
        if (match === null || state === undefined) {
            if (rawLine.trim() !== "")
                unparsedLines.push(rawLine);
            return "continue";
        }
        var serial = match[1];
        var remainder = match[2].slice(state.length);
        var usb = metadataValue(remainder, "usb");
        var transportIdText = metadataValue(remainder, "transport_id");
        var parsedTransportId = transportIdText === null || !/^\d+$/u.test(transportIdText)
            ? null
            : Number(transportIdText);
        var isEmulator = /^emulator-\d+$/u.test(serial);
        var kind = isEmulator
            ? "emulator"
            : usb !== null
                ? "physical"
                : "unknown";
        devices.push({
            serial: serial,
            state: state,
            transport: usb !== null
                ? "usb"
                : isEmulator || serial.includes(":")
                    ? "tcp"
                    : "unknown",
            product: metadataValue(remainder, "product"),
            model: metadataValue(remainder, "model"),
            device: metadataValue(remainder, "device"),
            transport_id: parsedTransportId,
            kind: kind,
            kind_basis: kind === "emulator"
                ? "emulator_serial_prefix"
                : kind === "physical"
                    ? "usb_transport"
                    : "none",
        });
    };
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var rawLine = _a[_i];
        _loop_1(rawLine);
    }
    if (!daemonStarted && stderr !== "") {
        for (var _b = 0, _c = stderr.split(/\r?\n/u); _b < _c.length; _b++) {
            var rawLine = _c[_b];
            var line = normalizeAdbOutputLine(rawLine);
            if (isSuccessfulDaemonStartNotice(line)) {
                daemonStarted = true;
                break;
            }
        }
    }
    return { devices: devices, unparsedLines: unparsedLines, daemonStarted: daemonStarted };
};
exports.parseAdbDevicesOutput = parseAdbDevicesOutput;
/**
 * Properties projected from a `getprop` dump. The whitelist keeps device
 * inspection to build identity facts; a full dump is out of scope.
 */
var DEVICE_PROPERTY_WHITELIST = [
    "ro.build.version.release",
    "ro.build.version.sdk",
    "ro.build.version.security_patch",
    "ro.build.id",
    "ro.build.fingerprint",
    "ro.build.characteristics",
    "ro.debuggable",
    "ro.kernel.qemu",
    "ro.product.brand",
    "ro.product.device",
    "ro.product.manufacturer",
    "ro.product.model",
    "ro.product.cpu.abilist",
];
/** Parse a full `getprop` dump into `[name]: [value]` pairs. */
var parseGetpropOutput = function (stdout) {
    var values = new Map();
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var rawLine = _a[_i];
        var match = /^\[([^\]]+)\]:\s*\[(.*)\]$/u.exec(rawLine.trim());
        if (match === null)
            continue;
        values.set(match[1], match[2]);
    }
    var properties = DEVICE_PROPERTY_WHITELIST.flatMap(function (name) {
        var value = values.get(name);
        return value === undefined || value === ""
            ? []
            : [{ name: name, value: value }];
    });
    var qemu = values.get("ro.kernel.qemu");
    return {
        properties: properties,
        emulatorObserved: qemu === undefined ? null : qemu === "1",
    };
};
exports.parseGetpropOutput = parseGetpropOutput;
var PACKAGE_LINE = /^package:(.+)=([^\s=]+)$/u;
/** Parse `pm list packages -f` lines, retaining unrecognized lines. */
var parsePackageListOutput = function (stdout) {
    var packages = [];
    var unparsedLines = [];
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var rawLine = _a[_i];
        var line = rawLine.trim();
        if (line === "")
            continue;
        var match = PACKAGE_LINE.exec(line);
        if (match === null) {
            unparsedLines.push(rawLine);
            continue;
        }
        packages.push({
            package_name: match[2],
            base_apk_device_path: match[1],
        });
    }
    return { packages: packages, unparsedLines: unparsedLines };
};
exports.parsePackageListOutput = parsePackageListOutput;
/** Quote raw device paths for prose without allowing bidi or invisible text. */
var displayDevicePath = function (devicePath) {
    var excerpt = "";
    var count = 0;
    for (var _i = 0, devicePath_1 = devicePath; _i < devicePath_1.length; _i++) {
        var character = devicePath_1[_i];
        if (count === 160)
            break;
        excerpt += character;
        count += 1;
    }
    var quoted = JSON.stringify(excerpt).replace(/[\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/gu, function (character) {
        return character === " "
            ? character
            : "\\u{".concat(character.codePointAt(0).toString(16).toUpperCase(), "}");
    });
    return excerpt.length === devicePath.length ? quoted : "".concat(quoted, " (excerpt)");
};
exports.displayDevicePath = displayDevicePath;
/**
 * Parse `pm path PACKAGE` lines. The base/split role is derived from the file
 * name (`base.apk`, `split_*.apk`), which is the only signal the output
 * carries; any other name reports an unknown role.
 */
var parsePmPathOutput = function (stdout) {
    var paths = [];
    var rejectedPaths = [];
    var unparsedLines = [];
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var rawLine = _a[_i];
        if (rawLine === "")
            continue;
        var match = /^package:(.*)$/u.exec(rawLine);
        if (match === null) {
            unparsedLines.push(rawLine);
            continue;
        }
        var devicePath = match[1];
        var validated = (0, AdbHostFileName_js_1.adbHostFileName)(devicePath);
        if (!validated.ok) {
            rejectedPaths.push({
                device_path: devicePath,
                reason: validated.reason,
            });
            continue;
        }
        var fileName = validated.fileName;
        paths.push({
            device_path: devicePath,
            file_name: fileName,
            role: fileName === "base.apk"
                ? "base"
                : fileName.startsWith("split_") && fileName.endsWith(".apk")
                    ? "split"
                    : "unknown",
        });
    }
    return { paths: paths, rejectedPaths: rejectedPaths, unparsedLines: unparsedLines };
};
exports.parsePmPathOutput = parsePmPathOutput;
