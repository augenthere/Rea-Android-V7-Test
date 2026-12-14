"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ghidraConfigurationVersion = exports.ghidraReleaseAccepted = exports.ghidraVersionDetail = exports.ghidraReleaseLine = exports.unverifiedGhidraBuildLimitation = exports.ghidraReleaseCompatibility = exports.SUPPORTED_GHIDRA_JAVA_MAJOR = exports.SUPPORTED_GHIDRA_VERSION = void 0;
/** Ghidra build whose bridge behavior this REA release verifies. */
exports.SUPPORTED_GHIDRA_VERSION = "12.1.4";
/** Verified JDK major; admission uses the installation's declared bounds. */
exports.SUPPORTED_GHIDRA_JAVA_MAJOR = 21;
var GHIDRA_RELEASE_PATTERN = /^(\d+)\.(\d+)(?:\.(\d+))?([-+].*)?$/u;
/** Classify `application.version` against the verified release line. */
var ghidraReleaseCompatibility = function (raw) {
    if (raw === null || raw === undefined)
        return { status: "unresolved", raw: null };
    var version = parseGhidraRelease(raw);
    if (version === undefined)
        return { status: "unresolved", raw: raw };
    if (raw === exports.SUPPORTED_GHIDRA_VERSION)
        return { status: "verified", version: version, raw: raw };
    var verified = verifiedGhidraRelease();
    return version.major === verified.major && version.minor === verified.minor
        ? { status: "compatible", version: version, raw: raw }
        : { status: "unsupported", version: version, raw: raw };
};
exports.ghidraReleaseCompatibility = ghidraReleaseCompatibility;
/**
 * Limitation recorded when a session runs a compatible build other than the
 * verified release. The observed version stays on the provider identity.
 */
var unverifiedGhidraBuildLimitation = function (providerVersion) {
    var compatibility = (0, exports.ghidraReleaseCompatibility)(providerVersion);
    if (compatibility.status !== "compatible")
        return undefined;
    return "This session uses Ghidra ".concat(providerVersion, ". The bridge is verified against ").concat(exports.SUPPORTED_GHIDRA_VERSION, "; other ").concat((0, exports.ghidraReleaseLine)(), " builds are accepted and the observed version is reported.");
};
exports.unverifiedGhidraBuildLimitation = unverifiedGhidraBuildLimitation;
/** Release line accepted by this bridge, such as `12.1.x`. */
var ghidraReleaseLine = function () {
    var verified = verifiedGhidraRelease();
    return "".concat(String(verified.major), ".").concat(String(verified.minor), ".x");
};
exports.ghidraReleaseLine = ghidraReleaseLine;
/** Detail for the installation version check, including the accepted line. */
var ghidraVersionDetail = function (raw) {
    var _a;
    var compatibility = (0, exports.ghidraReleaseCompatibility)(raw);
    switch (compatibility.status) {
        case "unresolved":
            return (_a = compatibility.raw) !== null && _a !== void 0 ? _a : "unknown";
        case "verified":
            return compatibility.raw;
        case "compatible":
            return "".concat(compatibility.raw, "; compatible ").concat((0, exports.ghidraReleaseLine)(), " release (verified build ").concat(exports.SUPPORTED_GHIDRA_VERSION, ")");
        case "unsupported":
            return "".concat(compatibility.raw, "; accepted releases are ").concat((0, exports.ghidraReleaseLine)(), " (verified build ").concat(exports.SUPPORTED_GHIDRA_VERSION, ")");
        default: {
            var unreachable = compatibility;
            return unreachable;
        }
    }
};
exports.ghidraVersionDetail = ghidraVersionDetail;
/** Whether this release line can run the packaged bridge. */
var ghidraReleaseAccepted = function (raw) {
    var status = (0, exports.ghidraReleaseCompatibility)(raw).status;
    return status === "verified" || status === "compatible";
};
exports.ghidraReleaseAccepted = ghidraReleaseAccepted;
var verifiedGhidraRelease = function () {
    var version = parseGhidraRelease(exports.SUPPORTED_GHIDRA_VERSION);
    if (version === undefined)
        throw new TypeError("SUPPORTED_GHIDRA_VERSION ".concat(exports.SUPPORTED_GHIDRA_VERSION, " is not a Ghidra release"));
    return version;
};
var parseGhidraRelease = function (raw) {
    var _a;
    var match = GHIDRA_RELEASE_PATTERN.exec(raw);
    var major = integerGroup(match === null || match === void 0 ? void 0 : match[1]);
    var minor = integerGroup(match === null || match === void 0 ? void 0 : match[2]);
    if (match === null || major === undefined || minor === undefined)
        return undefined;
    var patch = match[3] === undefined ? 0 : integerGroup(match[3]);
    return patch === undefined
        ? undefined
        : { major: major, minor: minor, patch: patch, suffix: (_a = match[4]) !== null && _a !== void 0 ? _a : "" };
};
/**
 * The version spelling Ghidra's `ApplicationVersion.toString` uses in its
 * settings directory: numeric components normalized, a zero patch and an
 * empty tag omitted. A build-metadata (`+`) suffix has no such spelling.
 */
var ghidraConfigurationVersion = function (raw) {
    var version = parseGhidraRelease(raw);
    if (version === undefined || version.suffix.startsWith("+"))
        return undefined;
    var patch = version.patch === 0 ? "" : ".".concat(String(version.patch));
    var suffix = version.suffix === "-" ? "" : version.suffix;
    return "".concat(String(version.major), ".").concat(String(version.minor)).concat(patch).concat(suffix);
};
exports.ghidraConfigurationVersion = ghidraConfigurationVersion;
var integerGroup = function (value) {
    if (value === undefined)
        return undefined;
    var parsed = Number(value);
    return Number.isSafeInteger(parsed) ? parsed : undefined;
};
