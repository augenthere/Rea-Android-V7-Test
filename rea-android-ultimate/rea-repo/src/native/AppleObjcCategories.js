"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeObjcCategories = exports.boundClassName = void 0;
var AppleObjcProperties_js_1 = require("./AppleObjcProperties.js");
var AppleDispatchDecodeFacts_js_1 = require("./AppleDispatchDecodeFacts.js");
var CLASS_SYMBOL = /^_OBJC_(?:META)?CLASS_\$_(.+)$/u;
/** External class name from a bound `_OBJC_CLASS_$_Name` symbol. */
var boundClassName = function (read, field) {
    var _a;
    var bound = read.bound(field);
    return bound === undefined ? undefined : (_a = CLASS_SYMBOL.exec(bound.symbol)) === null || _a === void 0 ? void 0 : _a[1];
};
exports.boundClassName = boundClassName;
/**
 * Decode `__objc_catlist` `category_t` records:
 * name, cls, instanceMethods, classMethods, protocols, instanceProperties.
 */
var decodeObjcCategories = function (input) {
    var read = input.read, result = input.result;
    var examined = 0;
    for (var _i = 0, _a = input.sections.filter(function (_a) {
        var name = _a.name;
        return name === "__objc_catlist";
    }); _i < _a.length; _i++) {
        var section = _a[_i];
        if (section.size % 8 !== 0)
            throw new RangeError("Misaligned Objective-C category list");
        for (var index = 0; index < section.size / 8; index++) {
            if (!input.admit())
                break;
            examined++;
            var field = section.address + BigInt(index * 8);
            try {
                var category = read.pointer(field);
                var name_1 = read.string(read.pointer(category));
                if (name_1.length === 0)
                    throw new TypeError("Objective-C category has an empty name");
                var external_1 = (0, exports.boundClassName)(read, category + 8n);
                var local = read.pointer(category + 8n);
                var className = external_1 !== null && external_1 !== void 0 ? external_1 : null;
                if (external_1 === undefined && local !== 0n)
                    try {
                        className = input.localClassName(local);
                    }
                    catch (cause) {
                        // The category's own name and methods do not depend on its owner;
                        // keep them and report the unreadable class reference.
                        input.issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("objc_properties_categories", "category_class_unresolved", "Category ".concat(name_1, " class reference 0x").concat(local.toString(16), ": ").concat(cause instanceof Error ? cause.message : String(cause)), "0x".concat((category + 8n).toString(16))));
                    }
                var owner = className !== null && className !== void 0 ? className : "(".concat(name_1, ")");
                result.objc_categories.push({
                    name: name_1,
                    class_name: className,
                    class_source: external_1 !== undefined
                        ? "external"
                        : className === null
                            ? "unresolved"
                            : "local",
                    instance_methods: input.methods(read.pointer(category + 16n), owner, "instance", name_1),
                    class_methods: input.methods(read.pointer(category + 24n), owner, "class", name_1),
                    protocols: input.protocols(read.pointer(category + 32n)),
                    properties: (0, AppleObjcProperties_js_1.readObjcPropertiesOf)(read, read.pointer(category + 40n), {
                        owner: "category ".concat(name_1),
                        admit: input.admit,
                        issues: input.issues,
                        location: "0x".concat(read.pointer(category + 40n).toString(16)),
                    }),
                    location: read.location(category),
                    decode: className === null
                        ? { status: "partial", reason: "category_class_unresolved" }
                        : { status: "decoded", reason: null },
                    evidence: read.evidence(category, "Objective-C category_t record"),
                });
            }
            catch (cause) {
                var message = cause instanceof Error ? cause.message : String(cause);
                input.issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("objc_properties_categories", "category_decode_failed", message, "0x".concat(field.toString(16))));
            }
        }
    }
    return examined;
};
exports.decodeObjcCategories = decodeObjcCategories;
