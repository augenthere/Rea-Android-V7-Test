"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isRelativeJavaScriptModuleSpecifier = void 0;
/** Relative module syntax differs from an arbitrary dot-prefixed filename. */
var isRelativeJavaScriptModuleSpecifier = function (value) {
    return value === "." ||
        value === ".." ||
        value.startsWith("./") ||
        value.startsWith("../");
};
exports.isRelativeJavaScriptModuleSpecifier = isRelativeJavaScriptModuleSpecifier;
