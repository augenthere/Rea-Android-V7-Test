"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeSazMetadata = void 0;
var xmldom_1 = require("@xmldom/xmldom");
var saxes_1 = require("saxes");
var webNetworkCapture_js_1 = require("../../domain/webNetworkCapture.js");
var propertyListXmlText_js_1 = require("../../domain/propertyListXmlText.js");
var CaptureFormatError_js_1 = require("./CaptureFormatError.js");
/** Preserve XML node order, attribute names and text without interpreting producer-specific flags. */
var decodeSazMetadata = function (bytes) {
    var _a;
    var xml;
    try {
        xml = (0, propertyListXmlText_js_1.decodeXmlPlistText)(bytes);
    }
    catch (cause) {
        if (cause instanceof propertyListXmlText_js_1.XmlPlistTextDecodeError &&
            cause.reason === "unsupported-encoding")
            throw new CaptureFormatError_js_1.CaptureFormatError("unsupported", "SAZ metadata declares unsupported XML encoding ".concat(cause.declaredEncoding, "."), "", cause);
        if (cause instanceof propertyListXmlText_js_1.XmlPlistTextDecodeError &&
            cause.reason === "encoding-mismatch")
            throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ metadata encoding declaration disagrees with its bytes.", "", cause);
        throw new CaptureFormatError_js_1.CaptureFormatError("unsupported", "SAZ metadata must use UTF-8 or BOM-marked UTF-16.", "", cause);
    }
    validateSazXml(xml);
    var parseFailed = false;
    var document;
    try {
        document = new xmldom_1.DOMParser({
            normalizeLineEndings: function (source) { return source; },
            onError: function (level, message) {
                // The parser warns whenever the source contains U+FFFD. It is a legal
                // XML Char, and the fatal decoder above already rejected invalid
                // source bytes, so only that warning is not a well-formedness failure.
                if (level === "warning" &&
                    message.startsWith("Unicode replacement character detected"))
                    return;
                parseFailed = true;
            },
        }).parseFromString(xml, "application/xml");
    }
    catch (cause) {
        if (!(cause instanceof xmldom_1.ParseError))
            throw cause;
        throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ metadata is not well-formed XML.");
    }
    if (parseFailed)
        throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ metadata is not well-formed XML.");
    if (((_a = document.documentElement) === null || _a === void 0 ? void 0 : _a.tagName) !== "Session")
        throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ metadata must have a Session document element.");
    var visit = function (node, depth) {
        if (depth > webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.depth)
            throw new CaptureFormatError_js_1.CaptureFormatError("input-limit", "SAZ metadata exceeds the complete-evidence nesting budget.");
        var children = [];
        for (var child = node.firstChild; child !== null; child = child.nextSibling)
            children.push(visit(child, depth + 1));
        var attributes = [];
        if (node.nodeType === 1) {
            var element = node;
            for (var i = 0; i < element.attributes.length; i++) {
                var attribute = element.attributes.item(i);
                if (attribute !== null)
                    attributes.push({ name: attribute.name, value: attribute.value });
            }
        }
        return {
            name: node.nodeName,
            type: node.nodeType,
            value: node.nodeValue,
            attributes: attributes,
            children: children,
        };
    };
    return visit(document, 0);
};
exports.decodeSazMetadata = decodeSazMetadata;
/** Validate well-formedness before the DOM parser projects retained evidence. */
var validateSazXml = function (xml) {
    var parser = new saxes_1.SaxesParser({
        defaultXMLVersion: "1.0",
        forceXMLVersion: true,
    });
    var hasDoctype = false;
    parser.on("doctype", function () {
        hasDoctype = true;
    });
    try {
        parser.write(xml).close();
    }
    catch (_a) {
        if (hasDoctype)
            throw new CaptureFormatError_js_1.CaptureFormatError("unsupported", "SAZ metadata DTDs are unsupported.");
        throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ metadata is not well-formed XML.");
    }
    if (hasDoctype)
        throw new CaptureFormatError_js_1.CaptureFormatError("unsupported", "SAZ metadata DTDs are unsupported.");
};
