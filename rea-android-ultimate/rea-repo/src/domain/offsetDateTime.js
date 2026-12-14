"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareOffsetDateTimeInstants = exports.offsetDateTimeInstantFromEpochMilliseconds = exports.parseOffsetDateTimeInstant = exports.offsetDateTimeSchema = void 0;
var zod_1 = require("zod");
/**
 * ISO-8601 date-time that requires an explicit UTC offset.
 *
 * `z.string().datetime({ offset: true })` emits Zod's offset class as `[+-]`.
 * Annex B and `u` mode accept that, but ECMA-262 `v` mode rejects the
 * unescaped `-`, so any tool whose schema carries the pattern is unusable for a
 * client that compiles advertised patterns — schema compilation happens before
 * arguments are supplied, so the whole tools request fails rather than one call.
 *
 * The accepted set is identical to the Zod validator; only the offset class
 * escapes `-`, as `\x2d`, because an escaped `-` inside a character class is
 * removed by `oxlint --fix` as a useless escape.
 */
exports.offsetDateTimeSchema = zod_1.z
    .string()
    .regex(/^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|(?:[+\x2d](?:[01]\d|2[0-3]):[0-5]\d)))$/u, "Use an ISO-8601 date-time with an explicit UTC offset");
/** Parse an already validated offset timestamp without losing sub-millisecond precision. */
var parseOffsetDateTimeInstant = function (value) {
    var _a;
    var match = /^(.*?)(?:\.(\d+))?(Z|[+\x2d]\d{2}:\d{2})$/u.exec(value);
    if (match === null)
        throw new TypeError("Expected a validated offset date-time.");
    var dateTime = match[1], fractionalDigits = match[2], offset = match[3];
    if (dateTime === undefined || offset === undefined)
        throw new TypeError("Expected a validated offset date-time.");
    var wholeSecondMilliseconds = Date.parse("".concat(dateTime).concat(offset));
    if (!Number.isSafeInteger(wholeSecondMilliseconds) ||
        wholeSecondMilliseconds % 1000 !== 0)
        throw new TypeError("Offset date-time is outside the supported time range.");
    return {
        epochSecond: wholeSecondMilliseconds / 1000,
        fraction: (_a = fractionalDigits === null || fractionalDigits === void 0 ? void 0 : fractionalDigits.replace(/0+$/u, "")) !== null && _a !== void 0 ? _a : "",
    };
};
exports.parseOffsetDateTimeInstant = parseOffsetDateTimeInstant;
/** Convert a Date.now-style integer into the same exact comparison shape. */
var offsetDateTimeInstantFromEpochMilliseconds = function (epochMilliseconds) {
    if (!Number.isFinite(epochMilliseconds))
        throw new TypeError("Expected finite epoch milliseconds.");
    if (Math.abs(epochMilliseconds) > Number.MAX_SAFE_INTEGER)
        return { epochSecond: epochMilliseconds / 1000, fraction: "" };
    var epochSecond = Math.floor(epochMilliseconds / 1000);
    var millisecondsWithinSecond = epochMilliseconds - epochSecond * 1000;
    return {
        epochSecond: epochSecond,
        fraction: fractionalSecondFromMilliseconds(millisecondsWithinSecond),
    };
};
exports.offsetDateTimeInstantFromEpochMilliseconds = offsetDateTimeInstantFromEpochMilliseconds;
var fractionalSecondFromMilliseconds = function (milliseconds) {
    if (milliseconds === 0)
        return "";
    var _a = String(milliseconds)
        .toLowerCase()
        .split("e"), _b = _a[0], coefficient = _b === void 0 ? "" : _b, exponentText = _a[1];
    var exponent = exponentText === undefined ? 0 : Number(exponentText);
    var point = coefficient.indexOf(".");
    var decimalPosition = (point < 0 ? coefficient.length : point) + exponent - 3;
    var digits = coefficient.replace(".", "");
    var fraction = decimalPosition <= 0
        ? "0.".concat("0".repeat(-decimalPosition)).concat(digits)
        : decimalPosition < digits.length
            ? "".concat(digits.slice(0, decimalPosition), ".").concat(digits.slice(decimalPosition))
            : "".concat(digits).concat("0".repeat(decimalPosition - digits.length));
    return (fraction.includes(".") ? fraction.slice(fraction.indexOf(".") + 1) : "").replace(/0+$/u, "");
};
/** Compare instants exactly while treating absent fraction digits as zeroes. */
var compareOffsetDateTimeInstants = function (left, right) {
    if (left.epochSecond !== right.epochSecond)
        return left.epochSecond < right.epochSecond ? -1 : 1;
    var length = Math.max(left.fraction.length, right.fraction.length);
    for (var index = 0; index < length; index += 1) {
        var leftDigit = left.fraction.charCodeAt(index) || 48;
        var rightDigit = right.fraction.charCodeAt(index) || 48;
        if (leftDigit !== rightDigit)
            return leftDigit < rightDigit ? -1 : 1;
    }
    return 0;
};
exports.compareOffsetDateTimeInstants = compareOffsetDateTimeInstants;
