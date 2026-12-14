"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJavaScriptArtifactReader = void 0;
var AsarArtifactReader_js_1 = require("../AsarArtifactReader.js");
var DirectoryArtifactReader_js_1 = require("../DirectoryArtifactReader.js");
/** Create the reader for an admitted JavaScript artifact format. */
var createJavaScriptArtifactReader = function (path, format) {
    return format === "asar"
        ? new AsarArtifactReader_js_1.AsarArtifactReader(path)
        : new DirectoryArtifactReader_js_1.DirectoryArtifactReader(path);
};
exports.createJavaScriptArtifactReader = createJavaScriptArtifactReader;
