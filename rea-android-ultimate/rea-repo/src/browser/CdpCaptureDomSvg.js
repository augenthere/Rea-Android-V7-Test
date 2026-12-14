"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.domSvgLink = exports.createDocumentSvgAncestry = exports.capturedSvgNodeKind = void 0;
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var CdpSnapshotStrings_js_1 = require("./CdpSnapshotStrings.js");
var SVG_NAMESPACE = "http://www.w3.org/2000/svg";
var XLINK_NAMESPACE = "http://www.w3.org/1999/xlink";
/** Bind the browser's SVG flag to the exact snapshotted element. */
var capturedSvgNodeKind = function (query, result) {
    var _a;
    var node = (0, CdpCaptureValues_js_1.recordValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(result)) === null || _a === void 0 ? void 0 : _a.node);
    if ((node === null || node === void 0 ? void 0 : node.backendNodeId) !== query.backendNodeId ||
        node.nodeName !== query.nodeName ||
        node.nodeType !== 1)
        return undefined;
    // CDP omits isSVG for non-SVG nodes. Other values are malformed, not false.
    return node.isSVG === undefined
        ? false
        : typeof node.isSVG === "boolean"
            ? node.isSVG
            : undefined;
};
exports.capturedSvgNodeKind = capturedSvgNodeKind;
var numberArray = function (value) {
    return Array.isArray(value)
        ? value.map(function (item) {
            var number = (0, CdpCaptureValues_js_1.numberValue)(item);
            return number !== undefined && Number.isSafeInteger(number)
                ? number
                : undefined;
        })
        : [];
};
// DOMSnapshot has no namespace URI. HTML documents use uppercase `HTML` and
// the parser's local names. XML documents preserve prefixed names and xmlns
// declarations, including those on standalone SVG roots.
var xmlDocument = function (nodes) {
    var documentIndex = nodes.nodeTypes.findIndex(function (nodeType) { return nodeType === 9; });
    if (documentIndex < 0)
        return false;
    if (!validSvgSourceNode(nodes, documentIndex) ||
        nodes.parents[documentIndex] !== -1)
        return undefined;
    for (var index = 0; index < nodes.nodeTypes.length; index += 1) {
        if (nodes.nodeTypes[index] !== 1)
            continue;
        if (nodes.parents[index] !== documentIndex)
            continue;
        var name_1 = (0, CdpSnapshotStrings_js_1.cdpSnapshotString)(nodes.strings, nodes.nodeNames[index]);
        if (name_1 === undefined || !validSvgSourceNode(nodes, index))
            return undefined;
        if (name_1 === "HTML")
            return false;
        if (name_1 === "html" || name_1.includes(":"))
            return true;
        // Explicit namespaces also identify standalone SVG and other XML roots.
        // Namespace-free synthetic snapshots retain the legacy HTML behavior.
        var attributes = numberArray(nodes.attributes[index]);
        for (var offset = 0; offset + 1 < attributes.length; offset += 2) {
            var value = attributes[offset];
            var attributeName = (0, CdpSnapshotStrings_js_1.cdpSnapshotString)(nodes.strings, value);
            if (attributeName === undefined)
                return undefined;
            if (xmlnsPrefix(attributeName) !== undefined)
                return true;
        }
        return false;
    }
    return false;
};
var createDocumentSvgAncestry = function (nodes) {
    var xml = xmlDocument(nodes);
    return {
        xml: xml,
        xmlLinks: xml === true ? resolveXmlElements(nodes) : new Map(),
    };
};
exports.createDocumentSvgAncestry = createDocumentSvgAncestry;
var domSvgLink = function (ancestry, index) {
    if (ancestry.xml === false) {
        return {
            svgElement: false,
            xmlDocument: false,
            xlinkHref: undefined,
        };
    }
    if (ancestry.xml === undefined) {
        return {
            svgElement: false,
            xmlDocument: undefined,
            xlinkHref: undefined,
        };
    }
    var resolved = ancestry.xmlLinks.get(index);
    if (resolved === undefined) {
        return {
            svgElement: false,
            xmlDocument: undefined,
            xlinkHref: undefined,
        };
    }
    return {
        svgElement: resolved.svgElement,
        xmlDocument: true,
        xlinkHref: resolved.xlinkHref,
    };
};
exports.domSvgLink = domSvgLink;
// Walk parent-before-child with one mutable namespace environment. Restore
// declarations on exit so siblings retain their own scope. Only declarations
// on the active path are retained, rather than cumulative maps at every node.
var resolveXmlElements = function (nodes) {
    var _a;
    var children = new Map();
    var pending = [];
    for (var node = 0; node < nodes.nodeNames.length; node += 1) {
        var parent_1 = nodes.parents[node];
        if (parent_1 === undefined || parent_1 < -1 || parent_1 >= nodes.nodeNames.length)
            continue;
        if (parent_1 < 0)
            pending.push({ node: node });
        else if (parent_1 < nodes.nodeNames.length && parent_1 !== node) {
            var siblings = children.get(parent_1);
            if (siblings === undefined)
                children.set(parent_1, [node]);
            else
                siblings.push(node);
        }
    }
    var bindings = new Map();
    var resolved = new Map();
    while (pending.length > 0) {
        var step = pending.pop();
        if (step === undefined)
            break;
        if ("restore" in step) {
            for (var _i = 0, _b = step.restore; _i < _b.length; _i++) {
                var _c = _b[_i], prefix = _c.prefix, previous = _c.previous;
                if (previous === undefined)
                    bindings.delete(prefix);
                else
                    bindings.set(prefix, previous);
            }
            continue;
        }
        var node = step.node;
        if (!validSvgSourceNode(nodes, node))
            continue;
        var attributes = numberArray(nodes.attributes[node]);
        var restore = applyDeclarations(bindings, attributes, nodes.strings);
        var svgElement = nodes.nodeTypes[node] === 1 &&
            elementNamespace((0, CdpSnapshotStrings_js_1.cdpSnapshotString)(nodes.strings, nodes.nodeNames[node]), bindings) === SVG_NAMESPACE;
        resolved.set(node, {
            svgElement: svgElement,
            xlinkHref: svgElement
                ? xlinkHrefValue(attributes, nodes.strings, bindings)
                : undefined,
        });
        pending.push({ restore: restore });
        for (var _d = 0, _e = (_a = children.get(node)) !== null && _a !== void 0 ? _a : []; _d < _e.length; _d++) {
            var child = _e[_d];
            pending.push({ node: child });
        }
    }
    // Cycles (including self-parents) and dangling chains cannot reach a root,
    // so remain unresolved instead of deriving URLs from an invalid ancestry.
    return resolved;
};
var applyDeclarations = function (bindings, attributes, strings) {
    var restore = [];
    var seen = new Set();
    for (var index = 0; index + 1 < attributes.length; index += 2) {
        var nameIndex = attributes[index];
        var valueIndex = attributes[index + 1];
        if (nameIndex === undefined || valueIndex === undefined)
            continue;
        var name_2 = (0, CdpSnapshotStrings_js_1.cdpSnapshotString)(strings, nameIndex);
        var value = (0, CdpSnapshotStrings_js_1.cdpSnapshotValueString)(strings, valueIndex);
        if (name_2 === undefined || value === undefined)
            continue;
        var prefix = xmlnsPrefix(name_2);
        if (prefix === undefined || seen.has(prefix))
            continue;
        seen.add(prefix);
        restore.push({ prefix: prefix, previous: bindings.get(prefix) });
        if (value.length === 0)
            bindings.delete(prefix);
        else
            bindings.set(prefix, value);
    }
    return restore;
};
var xmlnsPrefix = function (name) {
    if (name === undefined)
        return undefined;
    if (name === "xmlns")
        return "";
    if (!name.startsWith("xmlns:"))
        return undefined;
    var prefix = name.slice("xmlns:".length);
    if (prefix.length === 0 || prefix === "xmlns" || prefix.includes(":"))
        return undefined;
    return prefix;
};
var elementNamespace = function (nodeName, bindings) {
    var _a, _b;
    if (nodeName === undefined)
        return "";
    var colon = nodeName.indexOf(":");
    if (colon < 0)
        return (_a = bindings.get("")) !== null && _a !== void 0 ? _a : "";
    var prefix = nodeName.slice(0, colon);
    var local = nodeName.slice(colon + 1);
    if (prefix.length === 0 ||
        local.length === 0 ||
        local.includes(":") ||
        prefix === "xmlns")
        return "";
    return (_b = bindings.get(prefix)) !== null && _b !== void 0 ? _b : "";
};
// First prefixed href bound to the XLink namespace. Duplicate names keep the
// earlier value. Plain href is applied by the caller and wins even when empty.
var xlinkHrefValue = function (attributes, strings, bindings) {
    var seen = new Set();
    for (var index = 0; index + 1 < attributes.length; index += 2) {
        var nameIndex = attributes[index];
        var valueIndex = attributes[index + 1];
        if (nameIndex === undefined || valueIndex === undefined)
            continue;
        var name_3 = (0, CdpSnapshotStrings_js_1.cdpSnapshotString)(strings, nameIndex);
        if (name_3 === undefined)
            continue;
        if (seen.has(name_3))
            continue;
        seen.add(name_3);
        var colon = name_3.indexOf(":");
        if (colon <= 0)
            continue;
        var prefix = name_3.slice(0, colon);
        var local = name_3.slice(colon + 1);
        if (local !== "href" || bindings.get(prefix) !== XLINK_NAMESPACE)
            continue;
        return (0, CdpSnapshotStrings_js_1.cdpSnapshotValueString)(strings, valueIndex);
    }
    return undefined;
};
var validSvgSourceNode = function (nodes, index) {
    if (nodes.nodeTypes[index] === undefined ||
        (0, CdpSnapshotStrings_js_1.cdpSnapshotString)(nodes.strings, nodes.nodeNames[index]) === undefined)
        return false;
    var rawAttributes = nodes.attributes[index];
    if (!Array.isArray(rawAttributes))
        return false;
    var attributes = numberArray(rawAttributes);
    return (attributes.length === rawAttributes.length &&
        (0, CdpSnapshotStrings_js_1.cdpSnapshotAttributesResolve)(nodes.strings, attributes));
};
