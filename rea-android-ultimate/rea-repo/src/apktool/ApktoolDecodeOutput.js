"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDecodedStrings = exports.parseManifestPackage = exports.parseApktoolYml = void 0;
var xmldom_1 = require("@xmldom/xmldom");
var yaml_1 = require("yaml");
var metaInfoTag = {
    tag: "tag:yaml.org,2002:brut.androlib.meta.MetaInfo",
    collection: "map",
    resolve: function (map) { return map; },
};
/**
 * Read values from Apktool's tagged metadata document. YAML's core schema
 * distinguishes null from quoted strings; numeric values use their source
 * range so version codes retain the spelling Apktool emitted.
 */
var parseApktoolYml = function (yml) {
    var _a, _b;
    var document = (0, yaml_1.parseDocument)(yml, {
        schema: "core",
        customTags: [metaInfoTag],
        strict: true,
        uniqueKeys: true,
    });
    if (document.errors.length > 0)
        throw new TypeError("apktool.yml is not valid Apktool metadata: ".concat((_b = (_a = document.errors[0]) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : "YAML parse error"));
    if (!(0, yaml_1.isMap)(document.contents))
        throw new TypeError("apktool.yml root must be an Apktool metadata mapping");
    return {
        versionName: yamlScalar(document, ["versionInfo", "versionName"], yml),
        versionCode: yamlScalar(document, ["versionInfo", "versionCode"], yml),
        minSdkVersion: yamlScalar(document, ["sdkInfo", "minSdkVersion"], yml),
        targetSdkVersion: yamlScalar(document, ["sdkInfo", "targetSdkVersion"], yml),
    };
};
exports.parseApktoolYml = parseApktoolYml;
/** Read the package attribute from the decoded Android manifest root. */
var parseManifestPackage = function (manifest) {
    var document = parseXml(manifest, "AndroidManifest.xml");
    var root = document.documentElement;
    if (root === null || root.nodeName !== "manifest")
        throw new TypeError("AndroidManifest.xml root must be <manifest>");
    return root.getAttribute("package") || null;
};
exports.parseManifestPackage = parseManifestPackage;
/**
 * Project direct `<string>` children from decoded resources XML. DOM parsing
 * identifies elements and attributes; text values are sliced from the input
 * at parser-reported locations so entity spelling and whitespace are kept.
 * Markup-bearing string values are omitted and counted as partial evidence.
 */
var parseDecodedStrings = function (stringsXml) {
    var document;
    try {
        document = parseXml(stringsXml, "strings.xml");
    }
    catch (_a) {
        return { entries: [], unparsedCount: 1 };
    }
    var root = document.documentElement;
    if (root === null || root.nodeName !== "resources")
        return { entries: [], unparsedCount: 1 };
    var entries = [];
    var unparsedCount = 0;
    var offsets = sourceLineOffsets(stringsXml);
    for (var _i = 0, _b = childNodes(root); _i < _b.length; _i++) {
        var child = _b[_i];
        if (child.nodeType !== 1)
            continue;
        var element = child;
        if (element.nodeName !== "string")
            continue;
        var name_1 = element.getAttribute("name");
        if (name_1 === null || name_1.length === 0) {
            unparsedCount += 1;
            continue;
        }
        var content = childNodes(element);
        if (content.some(function (node) { return node.nodeType !== 3 && node.nodeType !== 8; })) {
            unparsedCount += 1;
            continue;
        }
        if (content.every(function (node) { return node.nodeType === 8; })) {
            entries.push({ name: name_1, value: "" });
            continue;
        }
        var value = content
            .filter(function (node) { return node.nodeType === 3; })
            .map(function (node) {
            var start = sourceOffset(node, offsets);
            if (start === undefined)
                return null;
            // A literal '<' cannot appear in well-formed XML text. Ending here
            // also excludes comments after the document element from this value.
            var end = stringsXml.indexOf("<", start);
            if (end < start)
                return null;
            return stringsXml.slice(start, end);
        });
        if (value.some(function (part) { return part === null; })) {
            unparsedCount += 1;
            continue;
        }
        entries.push({ name: name_1, value: value.join("") });
    }
    return { entries: entries, unparsedCount: unparsedCount };
};
exports.parseDecodedStrings = parseDecodedStrings;
var yamlScalar = function (document, path, source) {
    var node = document.getIn(path, true);
    if (!(0, yaml_1.isScalar)(node) || node.value === null)
        return null;
    if (typeof node.value === "string")
        return node.value;
    var range = node.range;
    return range === null || range === undefined
        ? String(node.value)
        : source.slice(range[0], range[1]);
};
var parseXml = function (xml, label) {
    var errors = [];
    var document = new xmldom_1.DOMParser({
        normalizeLineEndings: function (source) { return source; },
        onError: function (_level, message) { return errors.push(message); },
    }).parseFromString(xml, "application/xml");
    if (errors.length > 0 || document.documentElement === null)
        throw new TypeError("".concat(label, " is not well-formed XML").concat(errors[0] === undefined ? "" : ": ".concat(errors[0])));
    return document;
};
var childNodes = function (node) {
    var children = [];
    for (var child = node.firstChild; child !== null; child = child.nextSibling)
        children.push(child);
    return children;
};
var sourceLineOffsets = function (source) {
    var offsets = [0];
    for (var _i = 0, _a = source.matchAll(/\r\n?|\n/gu); _i < _a.length; _i++) {
        var match = _a[_i];
        var index = match.index;
        offsets.push(index + match[0].length);
    }
    return offsets;
};
var sourceOffset = function (node, lineOffsets) {
    var line = node.lineNumber;
    var column = node.columnNumber;
    if (line === undefined || column === undefined)
        return undefined;
    var lineStart = lineOffsets[line - 1];
    return lineStart === undefined ? undefined : lineStart + column - 1;
};
