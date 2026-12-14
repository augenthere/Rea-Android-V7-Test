"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.htmlArtifactReferences = exports.HTML_INLINE_SCRIPT_LOCATION_LIMIT = void 0;
var parse5_1 = require("parse5");
/**
 * Inline bodies whose exact locations are retained per HTML file. Every body
 * is still counted; locations beyond this bound are reported as omitted.
 */
exports.HTML_INLINE_SCRIPT_LOCATION_LIMIT = 100;
// The JavaScript MIME type essences from the WHATWG MIME Sniffing standard.
var JAVASCRIPT_MIME_TYPES = new Set([
    "application/ecmascript",
    "application/javascript",
    "application/x-ecmascript",
    "application/x-javascript",
    "text/ecmascript",
    "text/javascript",
    "text/javascript1.0",
    "text/javascript1.1",
    "text/javascript1.2",
    "text/javascript1.3",
    "text/javascript1.4",
    "text/javascript1.5",
    "text/jscript",
    "text/livescript",
    "text/x-ecmascript",
    "text/x-javascript",
]);
/**
 * Classify a script element's type as HTML "prepare the script element" does.
 * Only a type attribute is whitespace-stripped, and only for the JavaScript
 * MIME check; `module` must match the type string exactly, ignoring ASCII
 * case. Import maps, speculation rules and data blocks are not JavaScript.
 */
var inlineScriptType = function (attrs) {
    var type = attrs.find(function (_a) {
        var name = _a.name;
        return name === "type";
    });
    var language = attrs.find(function (_a) {
        var name = _a.name;
        return name === "language";
    });
    var typeString = type !== undefined
        ? type.value
        : language !== undefined && language.value !== ""
            ? "text/".concat(language.value)
            : "";
    if (typeString === "")
        return "classic";
    var mimeCandidate = type === undefined
        ? typeString
        : typeString.replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/gu, "");
    if (JAVASCRIPT_MIME_TYPES.has(asciiLowercase(mimeCandidate)))
        return "classic";
    return asciiLowercase(typeString) === "module" ? "module" : null;
};
var asciiLowercase = function (value) {
    return value.replace(/[A-Z]/gu, function (letter) { return letter.toLowerCase(); });
};
/**
 * Extract inert HTML script references, inline JavaScript bodies, and the
 * first document base href.
 */
var htmlArtifactReferences = function (text) {
    var _a;
    var pending = [
        (0, parse5_1.parse)(text, { sourceCodeLocationInfo: true }),
    ];
    var scripts = [];
    var inlineScripts = [];
    var inlineScriptCount = 0;
    var baseHref = null;
    while (pending.length > 0) {
        var node = pending.pop();
        if (node === undefined)
            continue;
        if (parse5_1.defaultTreeAdapter.isElementNode(node) &&
            node.namespaceURI === "http://www.w3.org/1999/xhtml") {
            if (node.tagName === "base" && baseHref === null) {
                var href = node.attrs.find(function (_a) {
                    var name = _a.name;
                    return name === "href";
                });
                if (href !== undefined)
                    baseHref = href.value;
            }
            if (node.tagName === "script") {
                var src = node.attrs.find(function (_a) {
                    var name = _a.name;
                    return name === "src";
                });
                var location_1 = (_a = node.sourceCodeLocation) === null || _a === void 0 ? void 0 : _a.startTag;
                if (src !== undefined && src.value !== "" && location_1 !== undefined) {
                    scripts.push({
                        scriptPath: src.value,
                        location: {
                            start: sourcePoint(location_1.startLine, location_1.startCol),
                            end: sourcePoint(location_1.endLine, location_1.endCol),
                        },
                    });
                }
                var inline = src === undefined ? inlineScriptBody(node) : undefined;
                var scriptType = inline === undefined ? null : inlineScriptType(node.attrs);
                if (inline !== undefined && scriptType !== null) {
                    inlineScriptCount += 1;
                    if (inlineScripts.length < exports.HTML_INLINE_SCRIPT_LOCATION_LIMIT)
                        inlineScripts.push({ scriptType: scriptType, location: inline });
                }
            }
        }
        // Template content belongs to a separate inert document fragment. Only
        // traverse the actual document children, without recursion on deep input.
        if ("childNodes" in node) {
            for (var _i = 0, _b = node.childNodes.toReversed(); _i < _b.length; _i++) {
                var child = _b[_i];
                pending.push(child);
            }
        }
    }
    return { baseHref: baseHref, scripts: scripts, inlineScripts: inlineScripts, inlineScriptCount: inlineScriptCount };
};
exports.htmlArtifactReferences = htmlArtifactReferences;
/** Locate a script element's non-blank body; browsers ignore it when src is set. */
var inlineScriptBody = function (node) {
    var _a, _b;
    var startTag = (_a = node.sourceCodeLocation) === null || _a === void 0 ? void 0 : _a.startTag;
    if (startTag === undefined)
        return undefined;
    var blank = true;
    var end;
    for (var _i = 0, _c = node.childNodes; _i < _c.length; _i++) {
        var child = _c[_i];
        if (!parse5_1.defaultTreeAdapter.isTextNode(child))
            continue;
        if (blank && /\S/u.test(child.value))
            blank = false;
        end = (_b = child.sourceCodeLocation) !== null && _b !== void 0 ? _b : end;
    }
    // An unclosed script's element range ends at its opening tag, so the body's
    // own text location bounds it.
    if (blank || end == null)
        return undefined;
    return {
        start: sourcePoint(startTag.endLine, startTag.endCol),
        end: sourcePoint(end.endLine, end.endCol),
    };
};
/** parse5 lines and UTF-16 columns are one-based; ranges use zero-based columns. */
var sourcePoint = function (line, column) { return ({
    line: line,
    column: column - 1,
}); };
