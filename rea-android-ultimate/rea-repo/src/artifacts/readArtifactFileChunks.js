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
exports.readArtifactFileChunks = void 0;
var readFileHandleChunks_js_1 = require("../filesystem/readFileHandleChunks.js");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
/** Produce artifact cancellation facts at the actual descriptor read boundary. */
var readArtifactFileChunks = function (handle, options) {
    if (options === void 0) { options = {}; }
    return (0, readFileHandleChunks_js_1.readFileHandleChunks)(handle, __assign(__assign({}, options), { cancellationFailure: function (reason) {
            return new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Artifact file read cancelled", {
                cause: reason,
            });
        } }));
};
exports.readArtifactFileChunks = readArtifactFileChunks;
