"use strict";
/**
 * Parsers for fixed observation commands REA runs through `adb shell`.
 *
 * Formats follow toybox output on Android 8+ (verified against an Android 14
 * emulator). Unparseable lines are retained rather than dropped so callers
 * can see the format drift instead of silently losing rows.
 */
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
exports.parsePngDimensions = exports.parseAmStartOutput = exports.parseResolveActivityOutput = exports.parsePackageChangeOutput = exports.packageChangeFailureReason = exports.parseBugreportCopiedPath = exports.parseSettingsGetOutput = exports.parseDumpsysPackageOutput = exports.parseWindowFocusOutput = exports.parseWmDensityOutput = exports.parseWmSizeOutput = exports.parseServiceListOutput = exports.parseFeatureListOutput = exports.parseProcessListOutput = void 0;
var PROCESS_LINE = /^(\S+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(.+)$/u;
/** Parse `ps -A` output; the header line is preserved verbatim as `columns`. */
var parseProcessListOutput = function (stdout) {
    var processes = [];
    var unparsedLines = [];
    var columns = null;
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var rawLine = _a[_i];
        var line = rawLine.trimEnd();
        if (line === "")
            continue;
        if (/^USER\s+PID\s+PPID\b/u.test(line)) {
            columns = line.trim();
            continue;
        }
        var match = PROCESS_LINE.exec(line);
        if (match === null) {
            unparsedLines.push(line);
            continue;
        }
        processes.push({
            user: match[1],
            pid: Number(match[2]),
            ppid: Number.isSafeInteger(Number(match[3])) ? Number(match[3]) : null,
            rss: Number.isSafeInteger(Number(match[5])) ? Number(match[5]) : null,
            state: match[8],
            name: match[9].trim(),
        });
    }
    return { columns: columns, processes: processes, unparsedLines: unparsedLines };
};
exports.parseProcessListOutput = parseProcessListOutput;
var FEATURE_LINE = /^feature:([^=\s]+)(?:=(0x[0-9a-fA-F]+|\d+))?$/u;
var parseFeatureVersion = function (text) {
    return text.startsWith("0x") ? Number.parseInt(text.slice(2), 16) : Number(text);
};
/** Parse `pm list features` output, including hex GL versions. */
var parseFeatureListOutput = function (stdout) {
    var features = [];
    var unparsedLines = [];
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var rawLine = _a[_i];
        var line = rawLine.trim();
        if (line === "")
            continue;
        var match = FEATURE_LINE.exec(line);
        if (match === null) {
            unparsedLines.push(line);
            continue;
        }
        features.push({
            name: match[1],
            version: match[2] === undefined ? null : parseFeatureVersion(match[2]),
        });
    }
    return { features: features, unparsedLines: unparsedLines };
};
exports.parseFeatureListOutput = parseFeatureListOutput;
var SERVICE_LINE = /^\s*(?:\d+\s+)?([A-Za-z0-9._$/-]+):\s*\[([^\]]*)\]\s*$/u;
/** Parse `service list` output, tolerating numbered and plain formats. */
var parseServiceListOutput = function (stdout) {
    var services = [];
    var unparsedLines = [];
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var rawLine = _a[_i];
        var line = rawLine.trimEnd();
        if (line.trim() === "" || /^Found \d+ services:/u.test(line.trim()))
            continue;
        var match = SERVICE_LINE.exec(line);
        if (match === null) {
            if (line.trim() !== "")
                unparsedLines.push(line.trim());
            continue;
        }
        services.push({
            name: match[1],
            interface: match[2] === "" ? null : match[2],
        });
    }
    return { services: services, unparsedLines: unparsedLines };
};
exports.parseServiceListOutput = parseServiceListOutput;
var SIZE_PAIR = /^Physical size:\s+(\d+)x(\d+)$/u;
var SIZE_OVERRIDE = /^Override size:\s+(\d+)x(\d+)$/u;
var DENSITY_PHYSICAL = /^Physical density:\s+(\d+)$/u;
var DENSITY_OVERRIDE = /^Override density:\s+(\d+)$/u;
var DENSITY_BARE = /^(\d+)$/u;
/** Parse `wm size` output into physical and optional override sizes. */
var parseWmSizeOutput = function (stdout) {
    var physical = null;
    var override = null;
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var line = _a[_i];
        var trimmed = line.trim();
        var physicalMatch = SIZE_PAIR.exec(trimmed);
        if (physicalMatch !== null)
            physical = {
                width: Number(physicalMatch[1]),
                height: Number(physicalMatch[2]),
            };
        var overrideMatch = SIZE_OVERRIDE.exec(trimmed);
        if (overrideMatch !== null)
            override = {
                width: Number(overrideMatch[1]),
                height: Number(overrideMatch[2]),
            };
    }
    return { physical: physical, override: override };
};
exports.parseWmSizeOutput = parseWmSizeOutput;
/**
 * Parse `wm density` output. Current builds print labeled physical and
 * optional override lines; older builds print the physical density as a
 * bare number on its own line (morluto/rea#3942). A labeled declaration
 * wins over a bare one so a mixed dump cannot downgrade the physical value.
 */
var parseWmDensityOutput = function (stdout) {
    var physical = null;
    var override = null;
    var bare = null;
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var line = _a[_i];
        var trimmed = line.trim();
        var physicalMatch = DENSITY_PHYSICAL.exec(trimmed);
        if (physicalMatch !== null)
            physical = Number(physicalMatch[1]);
        var overrideMatch = DENSITY_OVERRIDE.exec(trimmed);
        if (overrideMatch !== null)
            override = Number(overrideMatch[1]);
        var bareMatch = DENSITY_BARE.exec(trimmed);
        if (bareMatch !== null && bare === null)
            bare = Number(bareMatch[1]);
    }
    return { physical: physical !== null && physical !== void 0 ? physical : bare, override: override };
};
exports.parseWmDensityOutput = parseWmDensityOutput;
/** A missing declaration differs from a declared null object reference. */
var parseWindowFocusOutput = function (stdout) {
    var focusedWindow = null;
    var focusedApp = null;
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var line = _a[_i];
        var trimmed = line.trim();
        if (focusedWindow === null && trimmed.startsWith("mCurrentFocus=")) {
            var value = trimmed.slice("mCurrentFocus=".length).trim();
            focusedWindow = { value: value === "null" ? null : value, rawLine: line };
        }
        if (focusedApp === null && trimmed.startsWith("mFocusedApp=")) {
            var value = trimmed.slice("mFocusedApp=".length).trim();
            focusedApp = { value: value === "null" ? null : value, rawLine: line };
        }
    }
    return { focusedWindow: focusedWindow, focusedApp: focusedApp };
};
exports.parseWindowFocusOutput = parseWindowFocusOutput;
var DETAIL_LINE = /^\s+([A-Za-z][A-Za-z0-9_]*)=(.*)$/u;
/**
 * Project `dumpsys package PACKAGE` output. Only the listed fields are
 * extracted; the input is version-dependent and everything else is ignored
 * by design rather than guessed.
 */
var parseDumpsysPackageOutput = function (stdout) {
    var details = {
        versionName: null,
        versionCode: null,
        firstInstallTime: null,
        lastUpdateTime: null,
        installerPackageName: null,
        userId: null,
        pkgFlags: null,
    };
    var inPermissions = false;
    var permissions = 0;
    for (var _i = 0, _a = stdout.split(/\r?\n/u); _i < _a.length; _i++) {
        var line = _a[_i];
        if (line.trim().startsWith("requested permissions:")) {
            inPermissions = true;
            continue;
        }
        // Android 10 and 11 mark restricted entries as "NAME: restricted=true".
        if (inPermissions &&
            /^\s{2,}[A-Za-z0-9._]+(?:: restricted=true)?$/u.test(line)) {
            permissions += 1;
            continue;
        }
        inPermissions = false;
        var match = DETAIL_LINE.exec(line);
        if (match === null)
            continue;
        var key = match[1];
        var value = match[2].trim();
        if (key === "versionName" && details.versionName === null)
            details.versionName = value === "" ? null : value;
        else if (key === "versionCode" && details.versionCode === null) {
            var parsed = /^(-?\d+)/u.exec(value);
            if (parsed !== null)
                details.versionCode = parsed[1];
        }
        else if (key === "firstInstallTime" && details.firstInstallTime === null)
            details.firstInstallTime = value === "" ? null : value;
        else if (key === "lastUpdateTime" && details.lastUpdateTime === null)
            details.lastUpdateTime = value === "" ? null : value;
        else if (key === "installerPackageName" &&
            details.installerPackageName === null)
            details.installerPackageName = value === "" ? null : value;
        else if (key === "userId" && details.userId === null) {
            var parsed = /^(\d+)/u.exec(value);
            if (parsed !== null)
                details.userId = Number(parsed[1]);
        }
        else if (key === "pkgFlags" && details.pkgFlags === null)
            details.pkgFlags = value === "" ? null : value;
    }
    return __assign(__assign({}, details), { requestedPermissions: permissions });
};
exports.parseDumpsysPackageOutput = parseDumpsysPackageOutput;
/**
 * Parse `settings get` output. Android prints the literal string `null` for
 * absent keys; that is reported as a device-side null observation.
 */
var parseSettingsGetOutput = function (stdout) {
    var trimmed = stdout.replace(/\r?\n$/u, "");
    if (trimmed === "null")
        return { value: null, deviceReportedNull: true };
    return { value: trimmed, deviceReportedNull: false };
};
exports.parseSettingsGetOutput = parseSettingsGetOutput;
/** Parse the host-side completion line from `adb bugreport`. */
var parseBugreportCopiedPath = function (stdout) {
    var match = /^Bug report copied to (.+)\r?$/mu.exec(stdout.trim());
    return match === null ? null : match[1];
};
exports.parseBugreportCopiedPath = parseBugreportCopiedPath;
/** Read the device's `Failure [REASON]` verdict from package-change output. */
var packageChangeFailureReason = function (output) { var _a, _b; return (_b = (_a = /Failure \[([^\]]+)\]/u.exec(output)) === null || _a === void 0 ? void 0 : _a[1]) !== null && _b !== void 0 ? _b : null; };
exports.packageChangeFailureReason = packageChangeFailureReason;
/**
 * Parse `adb install`/`adb uninstall` output. adb can print `Failure [...]`
 * with a zero exit code, so the text decides, not the exit status.
 */
var parsePackageChangeOutput = function (stdout) {
    var _a;
    var text = stdout.trim();
    if (/^Success$/mu.test(text))
        return { status: "success", reason: null };
    return {
        status: "failure",
        reason: (_a = (0, exports.packageChangeFailureReason)(text)) !== null && _a !== void 0 ? _a : (text === "" ? null : text.slice(0, 512)),
    };
};
exports.parsePackageChangeOutput = parsePackageChangeOutput;
/**
 * Parse `cmd package resolve-activity --brief` output: the component is the
 * last non-empty line.
 */
var parseResolveActivityOutput = function (stdout) {
    var lines = stdout
        .split(/\r?\n/u)
        .map(function (line) { return line.trim(); })
        .filter(function (line) { return line !== "" && !/^No activity found$/iu.test(line); });
    return lines.length === 0 ? null : lines[lines.length - 1];
};
exports.parseResolveActivityOutput = parseResolveActivityOutput;
/**
 * Parse the complete `am start -W` report. `Starting:` records an attempt;
 * hard errors and any non-ok Activity Manager status determine the verdict.
 */
var parseAmStartOutput = function (stdout, stderr) {
    var _a, _b, _c, _d, _e, _f, _g;
    if (stderr === void 0) { stderr = ""; }
    var normalizedStdout = stdout.replaceAll("\r\n", "\n");
    var starting = /^Starting:[ \t]+Intent[ \t]*\{(.*)\}[ \t]*$/mu.exec(normalizedStdout);
    var startedActivity = (_b = (_a = starting === null || starting === void 0 ? void 0 : starting[1]) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : null;
    var activityMatch = /^Activity:[ \t]*(.*)$/mu.exec(normalizedStdout);
    var activity = ((_c = activityMatch === null || activityMatch === void 0 ? void 0 : activityMatch[1]) === null || _c === void 0 ? void 0 : _c.trim()) || null;
    var statuses = __spreadArray([], normalizedStdout.matchAll(/^Status:[ \t]*(.*)$/gmu), true).map(function (match) { return match[1].trim(); });
    var nonOkStatus = statuses.find(function (status) { return status.toLowerCase() !== "ok"; });
    var reportedStatus = (_d = nonOkStatus !== null && nonOkStatus !== void 0 ? nonOkStatus : statuses[0]) !== null && _d !== void 0 ? _d : null;
    var error = [normalizedStdout, stderr.replaceAll("\r\n", "\n")]
        .flatMap(function (stream) { return stream.split("\n"); })
        .map(function (line) { return line.trim(); })
        .map(function (line) { return ({
        line: line,
        match: /^(?:Error|Exception)(?::|\b)(.*)$/iu.exec(line),
    }); })
        .find(function (_a) {
        var match = _a.match;
        return match !== null;
    });
    var errorReason = ((_f = (_e = error === null || error === void 0 ? void 0 : error.match) === null || _e === void 0 ? void 0 : _e[1]) === null || _f === void 0 ? void 0 : _f.trim()) || (error === null || error === void 0 ? void 0 : error.line) || null;
    var statusReason = nonOkStatus === ""
        ? "am start reported an empty status"
        : nonOkStatus === undefined
            ? null
            : "am start reported status: ".concat(nonOkStatus);
    var reason = (_g = errorReason !== null && errorReason !== void 0 ? errorReason : statusReason) !== null && _g !== void 0 ? _g : (/^Warning:/mu.test(normalizedStdout.trim())
        ? normalizedStdout.trim().slice(0, 512)
        : null);
    if (errorReason !== null || nonOkStatus !== undefined)
        return {
            status: "refused",
            startedActivity: startedActivity,
            activity: activity,
            reportedStatus: reportedStatus,
            reason: reason !== null && reason !== void 0 ? reason : "am start did not report a successful launch",
        };
    if (startedActivity !== null)
        return {
            status: "started",
            startedActivity: startedActivity,
            activity: activity,
            reportedStatus: reportedStatus,
            reason: null,
        };
    var text = "".concat(normalizedStdout, "\n").concat(stderr.replaceAll("\r\n", "\n")).trim();
    return {
        status: "refused",
        startedActivity: startedActivity,
        activity: activity,
        reportedStatus: reportedStatus,
        reason: reason !== null && reason !== void 0 ? reason : (text === "" ? "am start returned no activity" : text.slice(0, 512)),
    };
};
exports.parseAmStartOutput = parseAmStartOutput;
var PNG_SIGNATURE = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
/** Read image dimensions from a PNG header, or null for other payloads. */
var parsePngDimensions = function (bytes) {
    if (bytes.length < 24 ||
        !Buffer.from(bytes.subarray(0, 8)).equals(PNG_SIGNATURE))
        return { width: null, height: null };
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    return {
        width: view.getUint32(16),
        height: view.getUint32(20),
    };
};
exports.parsePngDimensions = parsePngDimensions;
