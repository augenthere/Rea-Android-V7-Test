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
exports.categorizeSwiftTypes = exports.discoverObjcProtocols = exports.discoverObjcClasses = void 0;
var swiftSymbolClassification_js_1 = require("./swiftSymbolClassification.js");
/** Objective-C class definition markers emitted by modern Apple clang. */
var OBJC_CLASS_MARKER = "OBJC_CLASS_$_";
/** Local class records emitted by Apple's fragile Objective-C ABI. */
var LEGACY_OBJC_CLASS_PREFIX = "l_OBJC_CLASS_";
/**
 * Objective-C protocol declaration marker. `PROTOCOL_REFERENCE` slots
 * share the substring but are uses, not definitions.
 */
var OBJC_PROTOCOL_MARKER = "OBJC_PROTOCOL_$_";
/** Select and deduplicate Objective-C class labels. */
var discoverObjcClasses = function (names, pattern) {
    var classes = uniqueByName(names
        .filter(function (_a) {
        var name = _a.name;
        return name.includes(OBJC_CLASS_MARKER) ||
            (name.startsWith(LEGACY_OBJC_CLASS_PREFIX) &&
                name.length > LEGACY_OBJC_CLASS_PREFIX.length &&
                !/^l_OBJC_CLASS_NAME_(?:\.\d+)?$/u.test(name));
    })
        .filter(function (_a) {
        var name = _a.name;
        return pattern.length === 0 || name.includes(pattern);
    }));
    return {
        count: classes.length,
        classes: classes.map(toJsonEntry),
    };
};
exports.discoverObjcClasses = discoverObjcClasses;
/** Select and deduplicate Objective-C and Swift protocol labels. */
var discoverObjcProtocols = function (names) {
    var protocols = uniqueByName(names.filter(function (_a) {
        var _b;
        var name = _a.name;
        return name.includes(OBJC_PROTOCOL_MARKER) ||
            name.includes("_TtP") ||
            (name.endsWith("Mp") &&
                ((_b = (0, swiftSymbolClassification_js_1.classifySwiftSymbol)(name)) === null || _b === void 0 ? void 0 : _b.category) === "protocols");
    }));
    return {
        count: protocols.length,
        protocols: protocols.map(toJsonEntry),
    };
};
exports.discoverObjcProtocols = discoverObjcProtocols;
/**
 * A Swift symbol carries either a demangler mangling or a name the category
 * decoder already accepts, including visible runtime class names (`_Tt…`) and
 * the optional leading underscore of legacy encodings (`__T0…`). Whether the
 * nominal category can be decoded is a separate question, so it must not decide
 * whether the symbol is Swift at all.
 */
var isSwiftSymbolName = function (name) {
    return (0, swiftSymbolClassification_js_1.isSwiftMangledSymbolName)(name) || (0, swiftSymbolClassification_js_1.classifySwiftSymbol)(name) !== undefined;
};
/** Categorize procedure names using Swift manglings at their exact addresses. */
var categorizeSwiftTypes = function (procedures, filter, symbols) {
    var _a, _b, _c, _d;
    if (filter === void 0) { filter = {}; }
    if (symbols === void 0) { symbols = []; }
    var groups = Object.fromEntries(["classes", "structs", "enums", "protocols", "extensions", "other"].map(function (category) { return [category, []]; }));
    var aliases = swiftAliasesByAddress(symbols);
    var pattern = filter.pattern;
    var seen = new Set();
    var unclassifiedNames = new Set();
    var unclassified = [];
    for (var _i = 0, procedures_1 = procedures; _i < procedures_1.length; _i++) {
        var entry = procedures_1[_i];
        if (seen.has(entry.name))
            continue;
        var mangledNames = __spreadArray([], new Set(__spreadArray(__spreadArray([], (isSwiftSymbolName(entry.name) ? [entry.name] : []), true), ((_a = aliases.get(entry.address)) !== null && _a !== void 0 ? _a : []), true)), true);
        if (mangledNames.length === 0)
            continue;
        if (pattern !== undefined &&
            !__spreadArray([entry.name], mangledNames, true).some(function (name) { return name.includes(pattern); }))
            continue;
        // Only decoded categories vote. A Swift-looking alias whose category is
        // not decoded remains evidence without erasing a decoded category.
        var kinds = new Set();
        for (var _e = 0, mangledNames_1 = mangledNames; _e < mangledNames_1.length; _e++) {
            var name_1 = mangledNames_1[_e];
            var decoded = (_b = (0, swiftSymbolClassification_js_1.classifySwiftSymbol)(name_1)) === null || _b === void 0 ? void 0 : _b.category;
            if (decoded !== undefined && decoded !== null)
                kinds.add(decoded);
        }
        var category = kinds.size === 1 ? ((_c = __spreadArray([], kinds, true)[0]) !== null && _c !== void 0 ? _c : null) : null;
        var item = {
            address: entry.address,
            name: entry.name,
            mangled_names: mangledNames,
        };
        if (category === null && !unclassifiedNames.has(entry.name)) {
            unclassifiedNames.add(entry.name);
            unclassified.push(__assign(__assign({}, item), { reason: kinds.size > 1 ? "conflicting_categories" : "category_not_decoded" }));
        }
        var bucket = category !== null && category !== void 0 ? category : "other";
        if (filter.category === undefined || filter.category === bucket) {
            seen.add(entry.name);
            (_d = groups[bucket]) === null || _d === void 0 ? void 0 : _d.push(item);
        }
    }
    var categories = Object.fromEntries(Object.entries(groups).map(function (_a) {
        var category = _a[0], items = _a[1];
        return [
            category,
            { count: items.length, items: items },
        ];
    }));
    return {
        total: Object.values(groups).reduce(function (sum, items) { return sum + items.length; }, 0),
        categories: categories,
        unclassified: unclassified,
        limitations: __spreadArray([
            "Identification uses Swift mangled procedure names or same-address symbol aliases. Demangled names without retained Swift manglings cannot be identified. Counts deduplicate procedure names, not source declarations."
        ], (unclassified.length === 0
            ? []
            : [
                "Some Swift categories could not be established from the retained manglings. Unclassified observations remain inline regardless of the category filter.",
            ]), true),
    };
};
exports.categorizeSwiftTypes = categorizeSwiftTypes;
var swiftAliasesByAddress = function (symbols) {
    var aliases = new Map();
    for (var _i = 0, symbols_1 = symbols; _i < symbols_1.length; _i++) {
        var _a = symbols_1[_i], address = _a.address, name_2 = _a.name;
        if (!isSwiftSymbolName(name_2))
            continue;
        var existing = aliases.get(address);
        if (existing === undefined)
            aliases.set(address, [name_2]);
        else
            existing.push(name_2);
    }
    return aliases;
};
var uniqueByName = function (entries) {
    var seen = new Set();
    return entries.filter(function (_a) {
        var name = _a.name;
        if (seen.has(name))
            return false;
        seen.add(name);
        return true;
    });
};
var toJsonEntry = function (_a) {
    var address = _a.address, name = _a.name;
    return ({
        address: address,
        name: name,
    });
};
