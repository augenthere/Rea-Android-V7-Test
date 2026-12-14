"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ghidraJavaMajorAccepted = exports.ghidraJavaRangeLabel = exports.ghidraJavaRequirement = exports.ghidraApplicationProperties = void 0;
var GhidraJavaProperties_js_1 = require("./GhidraJavaProperties.js");
var GhidraReleasePolicy_js_1 = require("./GhidraReleasePolicy.js");
/** Read the version and Java bounds Ghidra publishes for one installation. */
var ghidraApplicationProperties = function (content) {
    var _a;
    var parsed = (0, GhidraJavaProperties_js_1.parseGhidraJavaProperties)(content);
    if (!parsed.ok)
        return {
            providerVersion: null,
            configurationDirectoryName: null,
            javaMinimum: { status: "unresolved", raw: parsed.error },
            javaMaximum: { status: "unresolved", raw: parsed.error },
            parseError: parsed.error,
        };
    var providerVersion = parsed.value.get("application.version");
    // ApplicationIdentifier removes Java's ASCII whitespace and uppercases the
    // release name. Derive only a single safe component for official Ghidra builds.
    var releaseName = (_a = parsed.value
        .get("application.release.name")) === null || _a === void 0 ? void 0 : _a.replaceAll(/[ \t\n\r\f\v]/gu, "").toUpperCase();
    // providerVersion above remains the original evidence.
    var configurationVersion = providerVersion === undefined
        ? undefined
        : (0, GhidraReleasePolicy_js_1.ghidraConfigurationVersion)(providerVersion);
    var configurationDirectoryName = providerVersion !== undefined &&
        configurationVersion !== undefined &&
        releaseName !== undefined &&
        /^[A-Za-z0-9][A-Za-z0-9._+-]*$/u.test(providerVersion) &&
        /^[A-Za-z0-9][A-Za-z0-9._-]*$/u.test(releaseName)
        ? "ghidra_".concat(configurationVersion, "_").concat(releaseName)
        : null;
    var minimum = parsed.value.get("application.java.min");
    var maximum = parsed.value.get("application.java.max");
    return {
        providerVersion: providerVersion !== null && providerVersion !== void 0 ? providerVersion : null,
        configurationDirectoryName: configurationDirectoryName,
        javaMinimum: minimum === undefined ? { status: "absent" } : parseJavaBound(minimum),
        // Ghidra uses an explicitly empty maximum to mean no upper bound.
        javaMaximum: parseJavaMaximum(maximum),
        parseError: null,
    };
};
exports.ghidraApplicationProperties = ghidraApplicationProperties;
/** Resolve JDK majors from `application.java.min` and `application.java.max`. */
var ghidraJavaRequirement = function (properties) {
    if ((properties === null || properties === void 0 ? void 0 : properties.parseError) !== null && (properties === null || properties === void 0 ? void 0 : properties.parseError) !== undefined)
        return unresolvedJavaRequirement("application.properties parse failed: ".concat(properties.parseError));
    if (properties === undefined)
        return unresolvedJavaRequirement("application.properties is unavailable");
    var minimum = properties.javaMinimum;
    var maximum = properties.javaMaximum;
    if (minimum.status === "unresolved")
        return unresolvedJavaRequirement("application.java.min=".concat(minimum.raw));
    if (minimum.status === "absent")
        return unresolvedJavaRequirement("application.java.min is missing");
    if (maximum.status === "unresolved")
        return unresolvedJavaRequirement("application.java.max=".concat(maximum.raw));
    var minimumMajor = minimum.major;
    var maximumMajor = maximum.status === "major" ? maximum.major : null;
    if (maximumMajor !== null && maximumMajor < minimumMajor)
        return unresolvedJavaRequirement("application.java.max=".concat(String(maximumMajor), " is below application.java.min=").concat(String(minimumMajor)));
    return { minimumMajor: minimumMajor, maximumMajor: maximumMajor, unresolved: null };
};
exports.ghidraJavaRequirement = ghidraJavaRequirement;
/** Caller-facing description of one resolved or unreadable JDK range. */
var ghidraJavaRangeLabel = function (requirement) {
    if (requirement.unresolved !== null)
        return "a 64-bit full JDK matching the installation's declared Java bounds";
    if (requirement.maximumMajor === null)
        return "a 64-bit full JDK ".concat(String(requirement.minimumMajor), " or newer");
    if (requirement.maximumMajor === requirement.minimumMajor)
        return "a 64-bit full JDK ".concat(String(requirement.minimumMajor));
    return "a 64-bit full JDK ".concat(String(requirement.minimumMajor), " through ").concat(String(requirement.maximumMajor));
};
exports.ghidraJavaRangeLabel = ghidraJavaRangeLabel;
/** Whether an observed JDK satisfies the installation's declared range. */
var ghidraJavaMajorAccepted = function (major, requirement) {
    return requirement.unresolved === null &&
        major >= requirement.minimumMajor &&
        (requirement.maximumMajor === null || major <= requirement.maximumMajor);
};
exports.ghidraJavaMajorAccepted = ghidraJavaMajorAccepted;
var parseJavaBound = function (raw) {
    var major = parseJavaInteger(raw);
    return major === undefined
        ? { status: "unresolved", raw: raw }
        : { status: "major", major: major };
};
var parseJavaMaximum = function (raw) {
    if (raw === undefined || raw === "")
        return { status: "absent" };
    var bound = parseJavaBound(raw);
    return bound.status === "major" && bound.major === 0
        ? { status: "absent" }
        : bound;
};
var parseJavaInteger = function (raw) {
    var index = 0;
    var sign = 1;
    if (raw[index] === "+" || raw[index] === "-") {
        if (raw[index] === "-")
            sign = -1;
        index += 1;
    }
    if (index === raw.length)
        return undefined;
    var limit = sign < 0 ? 2147483648 : 2147483647;
    var value = 0;
    for (; index < raw.length; index += 1) {
        var character = raw[index];
        if (character === undefined)
            return undefined;
        var digit = javaDecimalDigit(character);
        if (digit === undefined)
            return undefined;
        if (value > Math.floor((limit - digit) / 10))
            return undefined;
        value = value * 10 + digit;
    }
    return sign * value;
};
/** Match Integer.parseInt(charAt) for BMP Decimal_Number characters. */
var javaDecimalDigit = function (character) {
    var code = character.charCodeAt(0);
    if (code >= 48 && code <= 57)
        return code - 48;
    if (!/^\p{Decimal_Number}$/u.test(character))
        return undefined;
    var blockStart = code;
    while (blockStart > 0 &&
        /^\p{Decimal_Number}$/u.test(String.fromCharCode(blockStart - 1)))
        blockStart -= 1;
    return (code - blockStart) % 10;
};
var unresolvedJavaRequirement = function (unresolved) { return ({
    unresolved: unresolved,
}); };
