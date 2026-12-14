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
exports.editHermesConfigurationYaml = exports.parseHermesConfigurationYaml = exports.stringifyHermesConfigurationYaml = void 0;
var yaml_1 = require("yaml");
var SOURCE_SCALAR_TAGS = new Set([
    "tag:yaml.org,2002:int",
    "tag:yaml.org,2002:float",
    "tag:yaml.org,2002:timestamp",
]);
// Hermes's ruamel reader resolves dates even with an explicit YAML 1.2 directive.
var timestampTag = new yaml_1.Schema({ schema: "yaml-1.1" }).tags.find(function (tag) {
    return tag.tag === "tag:yaml.org,2002:timestamp" && tag.collection === undefined;
});
if (timestampTag === undefined)
    throw new Error("The YAML 1.1 schema must provide its timestamp tag");
var timestampSource = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:(?:[Tt]|[ \t]+)(\d{1,2}):(\d{2}):(\d{2})(?:\.([0-9]*))?(?:[ \t]*(Z|([-+])(\d{1,2})(?::(\d{2}))?))?)?$/;
var hermesTimestampImplicit = /^(?:\d{4}-\d{2}-\d{2}|\d{4}-\d{1,2}-\d{1,2}(?:[Tt]|[ \t]+)\d{1,2}:\d{2}:\d{2}(?:\.[0-9]*)?(?:[ \t]*(?:Z|[-+]\d{1,2}(?::\d{2})?))?)$/;
var floorDivide = function (value, divisor) {
    return Math.floor(value / divisor);
};
/** Days since 1970-01-01 using the proleptic Gregorian calendar. */
var civilDay = function (year, month, day) {
    var adjustedYear = year - (month <= 2 ? 1 : 0);
    var era = floorDivide(adjustedYear, 400);
    var yearOfEra = adjustedYear - era * 400;
    var adjustedMonth = month + (month > 2 ? -3 : 9);
    var dayOfYear = floorDivide(153 * adjustedMonth + 2, 5) + day - 1;
    var dayOfEra = yearOfEra * 365 +
        floorDivide(yearOfEra, 4) -
        floorDivide(yearOfEra, 100) +
        dayOfYear;
    return era * 146097 + dayOfEra - 719468;
};
/** Parse the exact timestamp forms and values accepted by ruamel's safe loader. */
var parseHermesTimestamp = function (source) {
    var _a;
    var match = timestampSource.exec(source);
    if (match === null)
        return undefined;
    var yearText = match[1], monthText = match[2], dayText = match[3], hourText = match[4], minuteText = match[5], secondText = match[6], fraction = match[7], zone = match[8], sign = match[9], zoneHourText = match[10], zoneMinuteText = match[11];
    if (yearText === undefined ||
        monthText === undefined ||
        dayText === undefined)
        return undefined;
    var year = Number(yearText);
    var month = Number(monthText);
    var dayOfMonth = Number(dayText);
    if (year < 1 || year > 9999 || month < 1 || month > 12)
        return undefined;
    var leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    var monthDays = [
        31,
        leapYear ? 29 : 28,
        31,
        30,
        31,
        30,
        31,
        31,
        30,
        31,
        30,
        31,
    ];
    if (dayOfMonth < 1 || dayOfMonth > ((_a = monthDays[month - 1]) !== null && _a !== void 0 ? _a : 0))
        return undefined;
    var date = "".concat(yearText, "-").concat(monthText.padStart(2, "0"), "-").concat(dayText.padStart(2, "0"));
    var day = civilDay(year, month, dayOfMonth);
    if (hourText === undefined) {
        var micros_1 = BigInt(day) * 86400000000n;
        return { key: "date:".concat(date), value: new Date(Number(micros_1 / 1000n)) };
    }
    var hour = Number(hourText);
    var minute = Number(minuteText);
    var second = Number(secondText);
    if (hour > 23 || minute > 59 || second > 59)
        return undefined;
    var zoneHour = Number(zoneHourText !== null && zoneHourText !== void 0 ? zoneHourText : 0);
    var zoneMinute = Number(zoneMinuteText !== null && zoneMinuteText !== void 0 ? zoneMinuteText : 0);
    if (zoneHour > 23 || zoneMinute > 59)
        return undefined;
    var microseconds = 0;
    if (fraction !== undefined && fraction.length > 0) {
        microseconds = Number((fraction.slice(0, 6) + "000000").slice(0, 6));
        if (fraction.length > 6 && Number(fraction[6]) > 4)
            microseconds += 1;
    }
    var wholeSeconds = hour * 3600 + minute * 60 + second;
    if (year === 9999 &&
        month === 12 &&
        dayOfMonth === 31 &&
        wholeSeconds === 86399 &&
        microseconds === 1000000)
        return undefined;
    var micros = BigInt(day) * 86400000000n +
        BigInt(wholeSeconds) * 1000000n +
        BigInt(microseconds);
    if (zone !== undefined && zone !== "Z") {
        var offset = (zoneHour * 60 + zoneMinute) * (sign === "+" ? 1 : -1);
        micros -= BigInt(offset) * 60000000n;
    }
    return {
        key: zone === undefined
            ? "datetime-local:".concat(micros)
            : "datetime-utc:".concat(micros),
        value: new Date(Number(micros / 1000n - (micros % 1000n < 0n ? 1n : 0n))),
    };
};
var numericValue = function (value) {
    if (typeof value === "boolean")
        return value ? 1n : 0n;
    if (typeof value === "bigint" || typeof value === "number")
        return value;
    return undefined;
};
var numericValuesEqual = function (left, right) {
    if (typeof left === "bigint" && typeof right === "bigint")
        return left === right;
    if (typeof left === "number" && typeof right === "number")
        return left === right || (Number.isNaN(left) && Number.isNaN(right));
    var integer = typeof left === "bigint" ? left : right;
    var number = typeof left === "number" ? left : right;
    return (Number.isFinite(number) &&
        Number.isInteger(number) &&
        BigInt(number) === integer);
};
var sameResolvedScalarValue = function (left, right) {
    return Object.is(left, right) ||
        (left instanceof Date &&
            right instanceof Date &&
            left.getTime() === right.getTime());
};
/**
 * Write a parsed scalar with its source spelling while that spelling still
 * reads as the node's value. Hermes reads config.yaml as YAML 1.1 with exact
 * integers, so re-printing a JavaScript number changes what it reads: a
 * Discord channel ID loses its low digits, `0600` (octal) becomes `600`, and
 * `0.0000001` becomes `1e-7`, which YAML 1.1 does not define as a float.
 * Timestamp source also retains precision and offsets absent from JS Dates.
 */
var keepScalarSource = function (tag) {
    if (typeof tag === "string" || tag.collection !== undefined)
        return tag;
    var stringify = tag.stringify;
    if (!SOURCE_SCALAR_TAGS.has(tag.tag) || stringify === undefined)
        return tag;
    return __assign(__assign({}, tag), { stringify: function (item, context) {
            var rest = [];
            for (var _i = 2; _i < arguments.length; _i++) {
                rest[_i - 2] = arguments[_i];
            }
            var source = item.source;
            if (source === undefined)
                return stringify.apply(void 0, __spreadArray([item, context], rest, false));
            var reader = context.doc.schema.tags.find(function (candidate) { var _a; return candidate.default === true && ((_a = candidate.test) === null || _a === void 0 ? void 0 : _a.test(source)) === true; });
            var read = reader === null || reader === void 0 ? void 0 : reader.resolve(source, function () { return undefined; }, context.doc.options);
            return sameResolvedScalarValue((0, yaml_1.isScalar)(read) ? read.value : read, item.value)
                ? source
                : stringify.apply(void 0, __spreadArray([item, context], rest, false));
        } });
};
var createHermesYamlOptions = function () {
    var timestamps = new Map();
    var timestampFacts = function (source) {
        if (timestamps.has(source))
            return timestamps.get(source);
        var facts = parseHermesTimestamp(source);
        timestamps.set(source, facts);
        return facts;
    };
    var hermesTimestampTag = __assign(__assign({}, timestampTag), { test: hermesTimestampImplicit, resolve: function (source) {
            var facts = timestampFacts(source);
            if (facts === undefined)
                throw new Error("Invalid Hermes YAML timestamp: ".concat(source));
            return facts.value;
        } });
    var keyFacts = new WeakMap();
    var hermesKey = function (node) {
        var _a, _b, _c, _d;
        var cached = keyFacts.get(node);
        if (cached !== undefined)
            return cached;
        if (!(0, yaml_1.isScalar)(node))
            return { kind: "other", value: node };
        var numeric = numericValue(node.value);
        var key = numeric !== undefined
            ? { kind: "numeric", value: numeric }
            : node.value instanceof Date
                ? {
                    kind: "timestamp",
                    value: (_c = (_b = timestampFacts((_a = node.source) !== null && _a !== void 0 ? _a : "")) === null || _b === void 0 ? void 0 : _b.key) !== null && _c !== void 0 ? _c : "invalid:".concat((_d = node.source) !== null && _d !== void 0 ? _d : ""),
                }
                : { kind: "other", value: node.value };
        keyFacts.set(node, key);
        return key;
    };
    /** Python dict key equality is Hermes' duplicate-key behavior (bool is int). */
    var hermesKeysEqual = function (leftNode, rightNode) {
        var left = hermesKey(leftNode);
        var right = hermesKey(rightNode);
        if (left.kind !== right.kind)
            return false;
        if (left.kind === "numeric" && right.kind === "numeric")
            return numericValuesEqual(left.value, right.value);
        return left.value === right.value;
    };
    return {
        // Hermes defaults to YAML 1.1; an explicit document directive still wins.
        // Use the same schema to interpret existing values and quote new strings.
        version: "1.1",
        // Keep integer key identity exact; parseHermesConfigurationYaml's reviver
        // restores the existing number-valued consumer contract.
        intAsBigInt: true,
        customTags: function (tags) {
            var hasTimestamp = tags.some(function (tag) { return typeof tag !== "string" && tag.tag === timestampTag.tag; });
            var withHermesTimestamp = hasTimestamp
                ? tags.map(function (tag) {
                    return typeof tag !== "string" && tag.tag === timestampTag.tag
                        ? hermesTimestampTag
                        : tag;
                })
                : __spreadArray(__spreadArray([], tags, true), [hermesTimestampTag], false);
            return withHermesTimestamp.map(keepScalarSource);
        },
        uniqueKeys: hermesKeysEqual,
    };
};
/** Create a Hermes config using the same scalar rules as edits and readback. */
var stringifyHermesConfigurationYaml = function (document) {
    return new yaml_1.Document(document, createHermesYamlOptions()).toString({ lineWidth: 0 });
};
exports.stringifyHermesConfigurationYaml = stringifyHermesConfigurationYaml;
// A comment-only document has no root; a bare marker has an unwritten null
// scalar. Explicit null values, tags and anchors remain actual values.
var isEmptyYamlRoot = function (root) {
    return root === null ||
        ((0, yaml_1.isScalar)(root) &&
            root.value === null &&
            root.source === "" &&
            root.tag === undefined &&
            root.anchor === undefined);
};
var parseHermesDocument = function (text) {
    var document = (0, yaml_1.parseDocument)(text, createHermesYamlOptions());
    var error = document.errors[0];
    if (error !== undefined)
        throw error;
    return document;
};
/** Parse a Hermes `config.yaml`, preserving the distinction between no root and explicit null. */
var parseHermesConfigurationYaml = function (text) {
    var document = parseHermesDocument(text);
    return isEmptyYamlRoot(document.contents)
        ? {}
        : document.toJS({
            reviver: function (_key, value) {
                return typeof value === "bigint" ? Number(value) : value;
            },
        });
};
exports.parseHermesConfigurationYaml = parseHermesConfigurationYaml;
/** Keep unchanged scalar nodes, including their quoting and explicit tags. */
var retainHermesScalarSource = function (previous, next) {
    if ((0, yaml_1.isScalar)(previous) && (0, yaml_1.isScalar)(next) && previous.value === next.value)
        return previous;
    if ((0, yaml_1.isMap)(previous) && (0, yaml_1.isMap)(next)) {
        var entries = new Map(previous.items.flatMap(function (pair) {
            return (0, yaml_1.isScalar)(pair.key) && typeof pair.key.value === "string"
                ? [[pair.key.value, pair]]
                : [];
        }));
        for (var _i = 0, _a = next.items; _i < _a.length; _i++) {
            var pair = _a[_i];
            var key = (0, yaml_1.isScalar)(pair.key) ? pair.key.value : undefined;
            var prior = typeof key === "string" ? entries.get(key) : undefined;
            if (prior === undefined)
                continue;
            pair.key = prior.key;
            if ((0, yaml_1.isNode)(pair.value))
                pair.value = retainHermesScalarSource(prior.value, pair.value);
        }
    }
    else if ((0, yaml_1.isSeq)(previous) && (0, yaml_1.isSeq)(next)) {
        next.items = next.items.map(function (item, index) {
            return (0, yaml_1.isNode)(item)
                ? retainHermesScalarSource(previous.items[index], item)
                : item;
        });
    }
    return next;
};
/** Set or delete one value in a Hermes `config.yaml`, keeping the rest as written. */
var editHermesConfigurationYaml = function (text, path, value) {
    var _a;
    // A plain Document, so a bare `---` root can be replaced by a new map.
    var document = parseHermesDocument(text);
    var root = document.contents;
    if (isEmptyYamlRoot(root)) {
        var map = document.createNode({});
        if ((0, yaml_1.isScalar)(root))
            map.commentBefore = [root.commentBefore, root.comment]
                .filter(function (comment) { return comment !== undefined; })
                .join("\n");
        document.contents = map;
    }
    if (value === undefined)
        document.deleteIn(path);
    else {
        // setIn's implicit JS Map parents serialize as !!omap in YAML 1.1.
        // Config settings are ordinary mappings, including absent server tables.
        for (var length_1 = 1; length_1 < path.length; length_1++) {
            var parent_1 = path.slice(0, length_1);
            if (!document.hasIn(parent_1))
                document.setIn(parent_1, document.createNode({}));
        }
        var previous = document.getIn(path, true);
        // Let YAML's scalar update preserve numeric formats for a direct edit.
        // Replacing containers needs explicit retention of unchanged child nodes.
        document.setIn(path, (0, yaml_1.isMap)(previous) || (0, yaml_1.isSeq)(previous)
            ? retainHermesScalarSource(previous, document.createNode(value))
            : value);
    }
    // Editing REA must not reflow unrelated user prompts or other YAML scalars.
    return document.toString(__assign({ lineWidth: 0 }, (((_a = document.directives) === null || _a === void 0 ? void 0 : _a.yaml.version) === "1.2"
        ? {
            defaultStringType: "QUOTE_DOUBLE",
            defaultKeyType: "QUOTE_DOUBLE",
        }
        : {})));
};
exports.editHermesConfigurationYaml = editHermesConfigurationYaml;
