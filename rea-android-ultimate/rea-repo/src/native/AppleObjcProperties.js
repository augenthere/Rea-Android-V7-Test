"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readObjcPropertiesOf = exports.readObjcPropertyList = exports.parsePropertyAttributes = void 0;
var AppleDispatchDecodeFacts_js_1 = require("./AppleDispatchDecodeFacts.js");
/**
 * Parse an `@property` attribute string such as `T@"NSString",C,N,V_name`.
 * Each comma-separated token is one attribute; `T` is the type encoding.
 */
var parsePropertyAttributes = function (name, attributes) { return decodePropertyAttributes(name, attributes).property; };
exports.parsePropertyAttributes = parsePropertyAttributes;
/**
 * Decode one attribute string. A quoted class name that never closes leaves
 * the string incomplete: later attributes may be inside the unfinished type,
 * so a missing `N` or `R` does not establish the Objective-C defaults.
 */
var decodePropertyAttributes = function (name, attributes) {
    var _a = attributes.length === 0
        ? { tokens: [], complete: true }
        : splitAttributes(attributes), tokens = _a.tokens, complete = _a.complete;
    var typeAttributes = tokens.filter(function (token) { return token[0] === "T"; });
    var typeAttribute = typeAttributes.length === 1 ? typeAttributes[0] : undefined;
    var typeEncoding = typeAttribute !== undefined && typeAttribute.length > 1
        ? typeAttribute.slice(1)
        : null;
    var value = function (code) { var _a, _b; return (_b = (_a = tokens.find(function (token) { return token[0] === code; })) === null || _a === void 0 ? void 0 : _a.slice(1)) !== null && _b !== void 0 ? _b : null; };
    var defaultsEstablished = typeEncoding !== null && complete;
    var property = {
        name: name,
        type_encoding: typeEncoding,
        attributes: tokens.map(function (token) { return ({
            name: token.slice(0, 1),
            value: token.slice(1),
        }); }),
        atomicity: tokens.includes("N")
            ? "nonatomic"
            : defaultsEstablished
                ? "atomic"
                : null,
        is_readonly: tokens.includes("R")
            ? true
            : defaultsEstablished
                ? false
                : null,
        getter: value("G"),
        setter: value("S"),
    };
    return { property: property, complete: complete };
};
/**
 * Split on commas that are outside a quoted class name in the type encoding,
 * and report whether every quote closed.
 */
var splitAttributes = function (attributes) {
    var tokens = [];
    var current = "";
    var quoted = false;
    for (var _i = 0, attributes_1 = attributes; _i < attributes_1.length; _i++) {
        var character = attributes_1[_i];
        if (character === '"')
            quoted = !quoted;
        if (character === "," && !quoted) {
            tokens.push(current);
            current = "";
        }
        else
            current += character;
    }
    tokens.push(current);
    return {
        tokens: tokens.filter(function (token) { return token.length > 0; }),
        complete: !quoted,
    };
};
/**
 * Decode `property_list_t { entsize_and_flags, count, property_t[] }`. Each
 * entry is decoded on its own, so one malformed entry is reported without
 * discarding the properties decoded before or after it.
 */
var readObjcPropertyList = function (read, list, admit) {
    var properties = [];
    var issues = [];
    if (list === 0n)
        return { properties: properties, issues: issues };
    var entrySize = read.u32(list) & ~3;
    var count = read.u32(list + 4n);
    if (entrySize !== 16)
        throw new TypeError("Unsupported Objective-C property entry size ".concat(entrySize));
    for (var index = 0; index < count; index++) {
        if (!admit())
            break;
        var entry = list + 8n + BigInt(index * entrySize);
        var location_1 = "0x".concat(entry.toString(16));
        try {
            var name_1 = read.string(read.pointer(entry));
            if (name_1.length === 0)
                throw new TypeError("the property name is empty");
            var decoded = decodePropertyAttributes(name_1, read.string(read.pointer(entry + 8n)));
            properties.push(decoded.property);
            if (!decoded.complete)
                issues.push({
                    code: "property_attributes_incomplete",
                    message: "property ".concat(name_1, " has an unterminated quoted class name in its type attribute, so atomicity and unestablished read-only state are unknown"),
                    location: location_1,
                });
        }
        catch (cause) {
            issues.push({
                code: "property_decode_failed",
                message: "property ".concat(String(index), " could not be decoded: ").concat(cause instanceof Error ? cause.message : String(cause)),
                location: location_1,
            });
        }
    }
    return { properties: properties, issues: issues };
};
exports.readObjcPropertyList = readObjcPropertyList;
/** Decode a property list, recording a failure for `owner` instead of throwing. */
var readObjcPropertiesOf = function (read, list, context) {
    try {
        var _a = (0, exports.readObjcPropertyList)(read, list, context.admit), properties = _a.properties, issues = _a.issues;
        for (var _i = 0, issues_1 = issues; _i < issues_1.length; _i++) {
            var item = issues_1[_i];
            context.issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("objc_properties_categories", item.code, "".concat(context.owner, ": ").concat(item.message), item.location));
        }
        return properties;
    }
    catch (cause) {
        context.issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("objc_properties_categories", "property_decode_failed", "".concat(context.owner, ": ").concat(cause instanceof Error ? cause.message : String(cause)), context.location));
        return [];
    }
};
exports.readObjcPropertiesOf = readObjcPropertiesOf;
