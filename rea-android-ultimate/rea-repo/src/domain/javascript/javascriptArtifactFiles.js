"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isJavaScriptSourcePath = void 0;
/** Whether an inventoried path has a source extension read by the analyzer. */
var isJavaScriptSourcePath = function (path) {
    return /\.(?:cjs|cts|mjs|mts|js|jsx|ts|tsx)$/iu.test(path);
};
exports.isJavaScriptSourcePath = isJavaScriptSourcePath;
