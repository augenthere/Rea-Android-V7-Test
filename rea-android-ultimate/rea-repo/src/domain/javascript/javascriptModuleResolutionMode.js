"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moduleResolutionModeForJavaScriptReference = void 0;
var node_path_1 = require("node:path");
/** Derive source mode only when syntax or an explicit source format owns it. */
var moduleResolutionModeForJavaScriptReference = function (sourcePath, referenceKind, explicitMode) {
    if (explicitMode !== undefined)
        return explicitMode;
    if (referenceKind === "require")
        return "require";
    if (referenceKind === "dynamic-import")
        return "import";
    var extension = node_path_1.posix.extname(sourcePath).toLowerCase();
    if (extension === ".cjs" || extension === ".cts")
        return "require";
    if (extension === ".mts")
        return "import";
    if (extension === ".ts" || extension === ".tsx")
        return "compiler-dependent";
    return "import";
};
exports.moduleResolutionModeForJavaScriptReference = moduleResolutionModeForJavaScriptReference;
