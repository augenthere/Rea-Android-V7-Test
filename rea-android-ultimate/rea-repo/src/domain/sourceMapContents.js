"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hasValidSourceMapContents = void 0;
/**
 * Validate optional source-map content against its source inventory.
 *
 * ECMA-426 DecodeSourceMapSources reads a content slot only while its index is
 * within `sourcesContent`, so a shorter array leaves trailing sources without
 * content and a longer array contributes no extra sources. Only the entry types
 * are checked here.
 */
var hasValidSourceMapContents = function (contents) {
    return contents === undefined ||
        contents === null ||
        (Array.isArray(contents) &&
            contents.every(function (content) { return content === null || typeof content === "string"; }));
};
exports.hasValidSourceMapContents = hasValidSourceMapContents;
