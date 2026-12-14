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
Object.defineProperty(exports, "__esModule", { value: true });
exports.locationFields = exports.location = exports.resolveSpecifier = exports.isUrlLikeModuleSpecifier = exports.objectString = exports.objectValue = void 0;
var t = require("@babel/types");
var browserObservation_js_1 = require("./browserObservation.js");
var javascriptAstValues_js_1 = require("./javascript/javascriptAstValues.js");
/** Pick the endpoint argument for common network-call patterns. */
var objectValue = function (object, name) {
    var value;
    for (var _i = 0, _a = object.properties; _i < _a.length; _i++) {
        var property = _a[_i];
        if (t.isSpreadElement(property)) {
            value = undefined;
            continue;
        }
        var key = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(property.key, property.computed);
        if (key === "" && !t.isStringLiteral(property.key))
            value = undefined;
        else if (key === name)
            value = t.isObjectProperty(property) ? property.value : undefined;
    }
    return value;
};
exports.objectValue = objectValue;
var objectString = function (object, name) {
    var value = (0, exports.objectValue)(object, name);
    if (value === undefined)
        return undefined;
    var literal = (0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(value);
    return literal.found && typeof literal.value === "string"
        ? literal.value
        : undefined;
};
exports.objectString = objectString;
/** Whether module syntax supplies a URL location without a package/import-map resolver. */
var isUrlLikeModuleSpecifier = function (specifier) {
    return specifier.startsWith("/") ||
        specifier.startsWith("./") ||
        specifier.startsWith("../") ||
        /^[A-Za-z][A-Za-z0-9+.-]*:/u.test(specifier);
};
exports.isUrlLikeModuleSpecifier = isUrlLikeModuleSpecifier;
var resolveSpecifier = function (specifier, base) {
    try {
        var resolved = new URL(specifier, base);
        if (resolved.protocol !== "http:" && resolved.protocol !== "https:")
            return null;
        return (0, browserObservation_js_1.sanitizeBrowserUrl)(resolved.href).url;
    }
    catch (cause) {
        // Unresolvable specifiers are represented by the null return.
        void cause;
        return null;
    }
};
exports.resolveSpecifier = resolveSpecifier;
var location = function (scriptKey, node) { return (__assign({ script_key: scriptKey }, (0, exports.locationFields)(node))); };
exports.location = location;
var locationFields = function (node) {
    var _a, _b, _c, _d;
    return ({
        line: (_b = (_a = node.loc) === null || _a === void 0 ? void 0 : _a.start.line) !== null && _b !== void 0 ? _b : null,
        column: (_d = (_c = node.loc) === null || _c === void 0 ? void 0 : _c.start.column) !== null && _d !== void 0 ? _d : null,
    });
};
exports.locationFields = locationFields;
