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
exports.parseXmlPropertyList = exports.decodeXmlText = exports.omitPrototypeKeys = exports.omittedPrototypeKeysLimitation = void 0;
var xmldom_1 = require("@xmldom/xmldom");
var plist_1 = require("plist");
var plistValue_js_1 = require("./apple/plistValue.js");
/** The dictionary key REA results cannot carry: validation strips it. */
var PROTOTYPE_KEY = "__proto__";
/** Limitation for results whose source plist held `__proto__` entries. */
var omittedPrototypeKeysLimitation = function (count) {
    return count === null
        ? "Dictionary entries keyed __proto__ were omitted because REA results cannot represent that key."
        : "".concat(String(count), " dictionary ").concat(count === 1 ? "entry" : "entries", " keyed __proto__ ").concat(count === 1 ? "was" : "were", " omitted because REA results cannot represent that key.");
};
exports.omittedPrototypeKeysLimitation = omittedPrototypeKeysLimitation;
var withoutKey = function (value, key) {
    var omitted = 0;
    var strip = function (item) {
        if (Array.isArray(item))
            return item.map(strip);
        if (item === null ||
            typeof item !== "object" ||
            item instanceof Date ||
            item instanceof Uint8Array)
            return item;
        return Object.fromEntries(Object.entries(item).flatMap(function (_a) {
            var name = _a[0], entry = _a[1];
            if (name !== key)
                return [[name, strip(entry)]];
            omitted += 1;
            return [];
        }));
    };
    var stripped = strip(value);
    return { value: stripped, omittedPrototypeKeys: omitted };
};
/** Remove own `__proto__` entries, such as JSON.parse creates, and count them. */
var omitPrototypeKeys = function (value) { return withoutKey(value, PROTOTYPE_KEY); };
exports.omitPrototypeKeys = omitPrototypeKeys;
var XML_ENTITIES = {
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    quot: '"',
};
/**
 * Expand XML character and predefined entity references. A reference beyond
 * Unicode stays as written: comments and CDATA may hold such text literally,
 * and the XML decoder rejects it anywhere else.
 */
var decodeXmlText = function (text) {
    return text.replace(/&(?:#x([\da-f]+)|#(\d+)|([a-z]+));/giu, function (entity, hex, decimal, name) {
        var _a;
        var codePoint = hex !== undefined
            ? parseInt(hex, 16)
            : decimal !== undefined
                ? parseInt(decimal, 10)
                : undefined;
        if (codePoint !== undefined)
            return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : entity;
        return (_a = (name === undefined ? undefined : XML_ENTITIES[name])) !== null && _a !== void 0 ? _a : entity;
    });
};
exports.decodeXmlText = decodeXmlText;
/**
 * Decode an XML plist whose dictionaries may use the legal key `__proto__`,
 * which the `plist` decoder rejects outright. Those entries are omitted and
 * counted so callers can report them instead of failing the whole document.
 */
var parseXmlPropertyList = function (text) {
    // Preserve the pinned decoder's existing OpenStep autodetection, also used
    // by app Info.plist resolution. Only XML needs the key-element substitution.
    var first = text.trimStart()[0];
    if (first === "{" || first === "(") {
        // The pinned decoder assigns a `__proto__` key to the object prototype, so
        // the entry is gone before the decoded value can be counted. Count keys in
        // the source instead; the rebuild still drops any prototype it replaced.
        var prototypeKeys = scanOpenStep(text);
        return {
            value: (0, exports.omitPrototypeKeys)((0, plist_1.parse)(text)).value,
            omittedPrototypeKeys: prototypeKeys,
        };
    }
    // Normalize only the literal line endings the pinned decoder normalizes.
    // Preserve character references in the source: serializing a DOM would turn
    // e.g. an encoded carriage return into a literal newline on the second parse.
    var normalized = (0, xmldom_1.normalizeLineEndings)(text);
    // The pinned XML parser is iterative. Reuse its document for the depth
    // preflight and key lookup so quoted attributes and declarations have the
    // same meaning at both boundaries, before plist's recursive value decode.
    var document = new xmldom_1.DOMParser().parseFromString(normalized, "text/xml");
    assertXmlPlistDepthWithinLimit(document);
    var _a = substitutePrototypeKeys(normalized, document), substituted = _a.substituted, placeholder = _a.placeholder;
    return withoutKey((0, plist_1.parse)(substituted), placeholder);
};
exports.parseXmlPropertyList = parseXmlPropertyList;
/** Consume only the punctuation expected between the pinned decoder's values. */
var consumeOpenStepSeparator = function (parent, character) {
    if ((parent === null || parent === void 0 ? void 0 : parent.next) === "after-value") {
        parent.next = "key";
        return character === ";" ? "consumed" : "none";
    }
    if ((parent === null || parent === void 0 ? void 0 : parent.next) !== "equals" && (parent === null || parent === void 0 ? void 0 : parent.next) !== "separator")
        return "none";
    if (character !== (parent.next === "equals" ? "=" : ","))
        return "invalid";
    parent.next = "value";
    return "consumed";
};
/** An array may close after a comma; a dictionary still needs its assigned value. */
var admitsOpenStepCloser = function (parent, character) {
    return (parent === null || parent === void 0 ? void 0 : parent.end) === character &&
        parent.next !== "equals" &&
        !(parent.end === "}" && parent.next === "value");
};
/**
 * Bound OpenStep value nesting before the pinned decoder recursively reads it,
 * and count the dictionary keys that decode to `__proto__`.
 */
var scanOpenStep = function (text) {
    var _a;
    var prototypeKeys = 0;
    var containers = [];
    var completeValue = function () {
        var parent = containers.at(-1);
        if (parent !== undefined)
            parent.next =
                parent.next === "key"
                    ? "equals"
                    : parent.end === "}"
                        ? "after-value"
                        : "separator";
    };
    var assertDepth = function () {
        if (containers.length > plistValue_js_1.MAX_PLIST_DEPTH)
            throw new RangeError("Plist exceeds ".concat(String(plistValue_js_1.MAX_PLIST_DEPTH), " nesting levels"));
    };
    var cursor = 0;
    while (cursor < text.length) {
        var afterTrivia = skipOpenStepTrivia(text, cursor);
        if (afterTrivia !== cursor) {
            cursor = afterTrivia;
            continue;
        }
        var character = (_a = text[cursor]) !== null && _a !== void 0 ? _a : "";
        var parent_1 = containers.at(-1);
        // Stop at the first impossible token: only the pinned decoder owns syntax
        // diagnostics. A later deep suffix cannot change that failure into a limit.
        if (character === "}" || character === ")") {
            if (!admitsOpenStepCloser(parent_1, character))
                return prototypeKeys;
            var closed_1 = containers.pop();
            if ((closed_1 === null || closed_1 === void 0 ? void 0 : closed_1.keyStart) !== undefined &&
                isOpenStepPrototypeKey(text.slice(closed_1.keyStart, cursor + 1)))
                prototypeKeys += 1;
            // parseOpenStep returns the first root value without reading trailing text.
            if (containers.length === 0)
                return prototypeKeys;
            completeValue();
            cursor += 1;
            continue;
        }
        var separator = consumeOpenStepSeparator(parent_1, character);
        if (separator === "invalid")
            return prototypeKeys;
        if (separator === "consumed") {
            cursor += 1;
            continue;
        }
        if (character === "{" || character === "(") {
            assertDepth();
            containers.push(__assign({ end: character === "{" ? "}" : ")", next: character === "{" ? "key" : "value" }, ((parent_1 === null || parent_1 === void 0 ? void 0 : parent_1.next) === "key" ? { keyStart: cursor } : {})));
            cursor += 1;
            continue;
        }
        var end = skipOpenStepScalar(text, cursor);
        if (end === cursor)
            return prototypeKeys;
        if ((parent_1 === null || parent_1 === void 0 ? void 0 : parent_1.next) === "key") {
            if (isOpenStepPrototypeKey(text.slice(cursor, end)))
                prototypeKeys += 1;
        }
        else
            assertDepth();
        cursor = end;
        completeValue();
    }
    return prototypeKeys;
};
/**
 * Whether one OpenStep key, scalar or compound, becomes the property name
 * `__proto__` when the decoder assigns `obj[key]`. Plain strings compare
 * directly; any other key is decoded by the pinned decoder itself and
 * coerced to a property name the same way that assignment does.
 */
var isOpenStepPrototypeKey = function (token) {
    if (!/^["({<]/u.test(token))
        return token === PROTOTYPE_KEY;
    if (token.startsWith('"') && !token.includes("\\"))
        return token === "\"".concat(PROTOTYPE_KEY, "\"");
    try {
        return String((0, plist_1.parseOpenStep)(token)) === PROTOTYPE_KEY;
    }
    catch (_a) {
        // An unterminated token is the decoder's syntax error to report.
        return false;
    }
};
/** Skip grammar trivia without interpreting delimiter examples inside comments. */
var skipOpenStepTrivia = function (text, cursor) {
    var _a;
    if (/\s/u.test((_a = text[cursor]) !== null && _a !== void 0 ? _a : ""))
        return cursor + 1;
    if (!text.startsWith("//", cursor) && !text.startsWith("/*", cursor))
        return cursor;
    var line = text[cursor + 1] === "/";
    var end = text.indexOf(line ? "\n" : "*/", cursor + 2);
    return end === -1 ? text.length : end + (line ? 1 : 2);
};
/** Read the extent of one opaque scalar; the pinned decoder still owns its value. */
var skipOpenStepScalar = function (text, start) {
    var _a;
    var cursor = start;
    var character = text[cursor];
    if (character === '"') {
        cursor += 1;
        while (cursor < text.length) {
            var next = text[cursor];
            cursor += next === "\\" ? 2 : 1;
            if (next === '"')
                break;
        }
    }
    else if (character === "<") {
        var end = text.indexOf(">", cursor + 1);
        cursor = end === -1 ? text.length : end + 1;
    }
    else {
        // Match the pinned OpenStep decoder's unquoted-string alphabet. Other
        // syntax remains for the decoder to reject; preflight only owns depth.
        while (cursor < text.length &&
            /[a-zA-Z0-9._/$:-]/u.test((_a = text[cursor]) !== null && _a !== void 0 ? _a : ""))
            cursor += 1;
    }
    return cursor;
};
/** Elements whose children the pinned plist value decoder visits recursively. */
var PLIST_CONTAINER_ELEMENTS = new Set(["plist", "dict", "array"]);
/**
 * Reject XML plists nested deeper than the projection supports before any
 * recursive value pass runs. `plist` and the prototype-key traversal recurse once
 * per nesting level, so a deeply nested document exhausts the call stack
 * before the projection limit can report the resource bound. The failure
 * matches `projectPlistValue` so callers classify it as a limit failure.
 *
 * Depth counts values the way the projection does: the root value is level 0
 * and every container member is one level deeper. A dictionary key names a
 * member instead of nesting one, and a self-closing element is the value at
 * its own level. The outer plist envelope is unwrapped by the decoder;
 * nested plist elements decode as arrays and must count toward the bound.
 */
var assertXmlPlistDepthWithinLimit = function (document) {
    var root = document.documentElement;
    if (root === null)
        return;
    var pending = [
        { node: root, depth: -1 },
    ];
    while (pending.length > 0) {
        var entry = pending.pop();
        if (entry === undefined)
            break;
        var node = entry.node, depth = entry.depth;
        // Schedule only the next sibling, keeping traversal storage proportional
        // to depth rather than the number of members in a wide container.
        if (node.nextSibling !== null)
            pending.push({ node: node.nextSibling, depth: depth });
        if (node.nodeType !== node.ELEMENT_NODE)
            continue;
        if (node.nodeName !== "key" && depth > plistValue_js_1.MAX_PLIST_DEPTH)
            throw new RangeError("Plist exceeds ".concat(String(plistValue_js_1.MAX_PLIST_DEPTH), " nesting levels"));
        if (PLIST_CONTAINER_ELEMENTS.has(node.nodeName) && node.firstChild !== null)
            pending.push({ node: node.firstChild, depth: depth + 1 });
    }
};
/** Locate keys with the same XML parser and first-child semantics as plist. */
var substitutePrototypeKeys = function (text, document) {
    var keys = Array.from(document.getElementsByTagName("key"));
    var decodedKeys = new Set(keys.map(function (key) { var _a; return (_a = key.firstChild) === null || _a === void 0 ? void 0 : _a.nodeValue; }));
    var placeholder = "__rea_prototype_key__";
    while (decodedKeys.has(placeholder))
        placeholder = "_".concat(placeholder);
    var omitted = keys
        .map(function (key) { return key.firstChild; })
        .filter(function (node) { return (node === null || node === void 0 ? void 0 : node.nodeValue) === PROTOTYPE_KEY; });
    if (omitted.length === 0)
        return { substituted: text, placeholder: placeholder };
    // xmldom uses one-based locators in document order. Scan forward only to
    // needed lines instead of retaining an offset for every source newline.
    var line = 1;
    var lineStart = 0;
    var parts = [];
    var cursor = 0;
    for (var _i = 0, omitted_1 = omitted; _i < omitted_1.length; _i++) {
        var node = omitted_1[_i];
        var nodeLine = node === null || node === void 0 ? void 0 : node.lineNumber;
        var column = node === null || node === void 0 ? void 0 : node.columnNumber;
        if (nodeLine === undefined || column === undefined)
            throw new TypeError("XML plist key has no source location");
        while (line < nodeLine) {
            var newline = text.indexOf("\n", lineStart);
            if (newline === -1)
                throw new TypeError("XML plist key has an invalid source location");
            lineStart = newline + 1;
            line += 1;
        }
        var offset = lineStart + column - 1;
        parts.push(text.slice(cursor, offset), "<![CDATA[".concat(placeholder, "]]>"));
        cursor = offset;
    }
    parts.push(text.slice(cursor));
    return { substituted: parts.join(""), placeholder: placeholder };
};
