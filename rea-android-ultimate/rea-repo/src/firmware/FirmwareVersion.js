"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.admitFirmwareVersion = exports.firmwareReleaseLine = exports.firmwareEngineLabel = void 0;
var FirmwareRelease_js_1 = require("./FirmwareRelease.js");
var TOKEN = /^(\d+)\.(\d+)\.(\d+)([-+][0-9A-Za-z.-]+)?$/u;
var parseToken = function (token) {
    var _a;
    var match = TOKEN.exec(token);
    if (match === null)
        return undefined;
    var major = Number(match[1]);
    var minor = Number(match[2]);
    var patch = Number(match[3]);
    if (![major, minor, patch].every(function (part) { return Number.isSafeInteger(part); }))
        return undefined;
    var suffix = (_a = match[4]) !== null && _a !== void 0 ? _a : "";
    return { major: major, minor: minor, patch: patch, suffix: suffix, token: token };
};
var verifiedRelease = function (engine) {
    var parsed = parseToken(FirmwareRelease_js_1.FIRMWARE_RELEASES[engine].version);
    if (parsed === undefined || parsed.suffix !== "")
        throw new Error("FIRMWARE_RELEASES.".concat(engine, ".version is not a release number"));
    return parsed;
};
/** Caller-facing engine name. */
var firmwareEngineLabel = function (engine) {
    switch (engine) {
        case "binwalk":
            return "Binwalk";
        case "unblob":
            return "Unblob";
        default: {
            var unreachable = engine;
            return unreachable;
        }
    }
};
exports.firmwareEngineLabel = firmwareEngineLabel;
/** Release line accepted for one engine, such as `Binwalk 3.1.x`. */
var firmwareReleaseLine = function (engine) {
    var verified = verifiedRelease(engine);
    return "".concat((0, exports.firmwareEngineLabel)(engine), " ").concat(String(verified.major), ".").concat(String(verified.minor), ".x");
};
exports.firmwareReleaseLine = firmwareReleaseLine;
/**
 * Classify a `--version` banner against the audited release line.
 * Binwalk prints `binwalk <version>`; Unblob prints the version alone.
 */
var admitFirmwareVersion = function (engine, banner) {
    var token = versionToken(engine, banner);
    var parsed = token === undefined ? undefined : parseToken(token);
    var verified = verifiedRelease(engine);
    var accepted = "accepted releases are ".concat((0, exports.firmwareReleaseLine)(engine), " (verified with ").concat(verified.token, ")");
    if (parsed === undefined)
        return {
            status: "unresolved",
            message: "Unsupported tool version ".concat(banner.length === 0 ? "missing" : banner, "; ").concat(accepted, "."),
        };
    if (parsed.major !== verified.major || parsed.minor !== verified.minor)
        return {
            status: "unsupported",
            message: "Unsupported tool version ".concat(banner, "; ").concat(accepted, "."),
        };
    if (parsed.token === verified.token)
        return { status: "verified", version: parsed.token };
    var line = "".concat(String(verified.major), ".").concat(String(verified.minor), ".x");
    return {
        status: "compatible",
        version: parsed.token,
        limitation: "This session uses ".concat((0, exports.firmwareEngineLabel)(engine), " ").concat(parsed.token, ". The report parser is verified against ").concat(verified.token, "; other ").concat(line, " builds are accepted and the observed version is reported."),
    };
};
exports.admitFirmwareVersion = admitFirmwareVersion;
var versionToken = function (engine, banner) {
    switch (engine) {
        case "binwalk":
            return banner.startsWith("binwalk ")
                ? banner.slice("binwalk ".length)
                : undefined;
        case "unblob":
            return banner;
        default: {
            var unreachable = engine;
            return unreachable;
        }
    }
};
