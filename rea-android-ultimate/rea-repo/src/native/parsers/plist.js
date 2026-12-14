"use strict";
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
exports.parsePlistXml = exports.parsePlistJson = exports.plistJsonNeedsNumberTypes = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var plistValue_js_1 = require("../../domain/apple/plistValue.js");
var propertyListKeys_js_1 = require("../../domain/propertyListKeys.js");
var result_js_1 = require("../../domain/result.js");
var plistObject = zod_1.z.record(zod_1.z.string(), zod_1.z.unknown());
/** Digits of a JSON number literal that has no fraction or exponent. */
var INTEGRAL_LITERAL = /^-?\d+$/u;
/**
 * Decode plutil JSON, passing each integral number literal beyond the exact
 * range of a JavaScript number, with its source digits, to `unsafe`.
 */
var decodePlistJson = function (output, unsafe) {
    // plutil output can carry a UTF-8 BOM, which JSON.parse rejects outright.
    var text = output.replace(/^\uFEFF/u, "");
    return JSON.parse(text, function (_key, item, context) {
        var source = context === null || context === void 0 ? void 0 : context.source;
        return typeof item !== "number" ||
            Number.isSafeInteger(item) ||
            source === undefined ||
            !INTEGRAL_LITERAL.test(source)
            ? item
            : unsafe(item, source);
    });
};
/**
 * Whether plutil JSON holds an integral number beyond the exact range of a
 * JSON number. JSON prints an integral `<real>` and an `<integer>` alike, so
 * such a number's element type must be read from plutil's XML conversion.
 */
var plistJsonNeedsNumberTypes = function (output) {
    var found = false;
    try {
        decodePlistJson(output, function (item) {
            found = true;
            return item;
        });
    }
    catch (_a) {
        // Malformed JSON is reported by `parsePlistJson`.
    }
    return found;
};
exports.plistJsonNeedsNumberTypes = plistJsonNeedsNumberTypes;
/**
 * Parse plutil JSON output and project stable bundle metadata. An integer
 * beyond the exact range of a JSON number keeps its decimal text when
 * `xmlConversion`, plutil's XML form of the same plist, shows that it came
 * from an `<integer>` rather than a `<real>`.
 */
var parsePlistJson = function (output, xmlConversion) {
    var literals = xmlConversion === undefined ? undefined : xmlNumberLiterals(xmlConversion);
    var exactIntegerCount = 0;
    var ambiguousNumberCount = 0;
    var classify = function (item, digits) {
        var _a;
        var exact = BigInt(digits).toString();
        var integer = ((_a = literals === null || literals === void 0 ? void 0 : literals.integers.get(item)) === null || _a === void 0 ? void 0 : _a.has(exact)) === true;
        var real = (literals === null || literals === void 0 ? void 0 : literals.reals.has(item)) === true;
        if (integer && !real) {
            exactIntegerCount += 1;
            return { $plist_type: "integer", decimal: digits };
        }
        // An integral <real> decodes exactly; only its JSON spelling is integral.
        if (real && !integer)
            return item;
        ambiguousNumberCount += 1;
        return item;
    };
    var decoded;
    try {
        decoded = (0, propertyListKeys_js_1.omitPrototypeKeys)(decodePlistJson(output, classify));
    }
    catch (cause) {
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("inspect_plist", cause instanceof Error ? cause.message : String(cause), { cause: cause }));
    }
    var value = decoded.value;
    return (0, result_js_1.ok)({
        value: value,
        bundle: projectPlistBundle(value),
        limitations: __spreadArray(__spreadArray([], numberLimitations(exactIntegerCount, ambiguousNumberCount), true), prototypeKeyLimitations(decoded.omittedPrototypeKeys), true),
    });
};
exports.parsePlistJson = parsePlistJson;
/**
 * Parse plutil XML output for a plist that JSON cannot express, such as one
 * containing data, dates, or non-finite reals.
 */
var parsePlistXml = function (output) {
    var projected;
    var omittedPrototypeKeys;
    try {
        var decoded = (0, propertyListKeys_js_1.parseXmlPropertyList)(output);
        omittedPrototypeKeys = decoded.omittedPrototypeKeys;
        projected = (0, plistValue_js_1.projectPlistValue)(decoded.value);
    }
    catch (cause) {
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("inspect_plist", "plutil XML conversion was not a readable plist", { cause: cause }));
    }
    // The XML decoder turns <integer> and <real> into numbers before REA sees
    // them, rounding integers beyond the exact range.
    var literals = xmlNumberLiterals(output);
    var exactIntegerCount = 0;
    var ambiguousNumberCount = 0;
    var value = mapJsonNumbers(projected.value, function (item) {
        var decimals = literals.integers.get(item);
        if (decimals === undefined)
            return item;
        var decimal = decimals[0];
        if (decimals.size !== 1 ||
            decimal === undefined ||
            literals.reals.has(item)) {
            ambiguousNumberCount += 1;
            return item;
        }
        exactIntegerCount += 1;
        return { $plist_type: "integer", decimal: decimal };
    });
    return (0, result_js_1.ok)({
        value: value,
        bundle: projectPlistBundle(value),
        limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray([
            'plutil cannot express this plist as JSON, so it was decoded from plutil\'s XML conversion; data and date values are typed objects such as { "$plist_type": "data", "base64": ... }.'
        ], (projected.unknownRealCount === 0
            ? []
            : [
                "".concat(String(projected.unknownRealCount), " non-finite real value(s) are reported as { \"$plist_type\": \"real\", \"value\": null } because the XML decoder does not distinguish NaN from infinity."),
            ]), true), (projected.unknownDateCount === 0
            ? []
            : [(0, plistValue_js_1.unknownDateLimitation)(projected.unknownDateCount)]), true), numberLimitations(exactIntegerCount, ambiguousNumberCount), true), prototypeKeyLimitations(omittedPrototypeKeys), true),
    });
};
exports.parsePlistXml = parsePlistXml;
// plutil escapes "<" in keys and strings, so these element literals can be
// read from the XML text.
var xmlNumberLiterals = function (xml) {
    var _a;
    var integers = new Map();
    for (var _i = 0, _b = xml.matchAll(/<integer>\s*([+-]?\d+)\s*<\/integer>/gu); _i < _b.length; _i++) {
        var _c = _b[_i], _d = _c[1], decimal = _d === void 0 ? "" : _d;
        var rounded = Number(decimal);
        if (Number.isSafeInteger(rounded))
            continue;
        integers.set(rounded, ((_a = integers.get(rounded)) !== null && _a !== void 0 ? _a : new Set()).add(BigInt(decimal).toString()));
    }
    var reals = new Set(__spreadArray([], xml.matchAll(/<real>([^<]*)<\/real>/gu), true).map(function (_a) {
        var _b = _a[1], text = _b === void 0 ? "" : _b;
        return Number.parseFloat(text);
    }));
    return { integers: integers, reals: reals };
};
var prototypeKeyLimitations = function (count) {
    return count === 0 ? [] : [(0, propertyListKeys_js_1.omittedPrototypeKeysLimitation)(count)];
};
var numberLimitations = function (exactIntegerCount, ambiguousNumberCount) { return __spreadArray(__spreadArray([], (exactIntegerCount === 0
    ? []
    : [
        "".concat(String(exactIntegerCount), " integer value(s) exceed the exact range of a JSON number and are reported as { \"$plist_type\": \"integer\", \"decimal\": \"<exact digits>\" }."),
    ]), true), (ambiguousNumberCount === 0
    ? []
    : [
        "".concat(String(ambiguousNumberCount), " number(s) beyond the exact range of a JSON number are reported as decoded because the XML literal they came from, a rounded <integer> or a <real>, cannot be identified."),
    ]), true); };
var mapJsonNumbers = function (value, map) {
    if (typeof value === "number")
        return map(value);
    if (Array.isArray(value))
        return value.map(function (item) { return mapJsonNumbers(item, map); });
    if (value !== null && typeof value === "object")
        return Object.fromEntries(Object.entries(value).map(function (_a) {
            var key = _a[0], item = _a[1];
            return [
                key,
                mapJsonNumbers(item, map),
            ];
        }));
    return value;
};
var projectPlistBundle = function (value) {
    var object = plistObject.safeParse(value);
    var field = function (name) {
        if (!object.success)
            return null;
        var candidate = object.data[name];
        return typeof candidate === "string" ? candidate : null;
    };
    return {
        identifier: field("CFBundleIdentifier"),
        executable: field("CFBundleExecutable"),
        name: field("CFBundleName"),
        version: field("CFBundleVersion"),
        short_version: field("CFBundleShortVersionString"),
    };
};
