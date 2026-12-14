"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.geminiServerPolicyBlock = exports.parseGeminiMcpPolicy = exports.clientRegistrationEntry = exports.legacyClientServerPath = exports.clientServerPath = exports.serializeClientConfiguration = exports.clientServerListedDisabled = exports.clientServerForcedEnabled = exports.ompServerListedDisabled = exports.OMP_DISABLED_SERVERS_KEY = exports.grokServerListedDisabled = exports.withClientServers = exports.effectiveClientServer = exports.parseClientConfiguration = exports.parseZcodeFallbackConfiguration = exports.ClientConfigurationShapeError = exports.clientConfigurationServersKey = exports.clientConfigurationValuesEqual = void 0;
var smol_toml_1 = require("smol-toml");
var node_util_1 = require("node:util");
var DshCordisPatch_js_1 = require("./DshCordisPatch.js");
var HermesConfigurationYaml_js_1 = require("./HermesConfigurationYaml.js");
var jsonc_parser_1 = require("jsonc-parser");
var zod_1 = require("zod");
var identity_js_1 = require("../identity.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var objectSchema = zod_1.z.record(zod_1.z.string(), zod_1.z.unknown());
/** Compare parsed configuration values without depending on parser prototypes. */
var clientConfigurationValuesEqual = function (left, right) {
    return (0, node_util_1.isDeepStrictEqual)(normalizeConfigurationValue(left), normalizeConfigurationValue(right));
};
exports.clientConfigurationValuesEqual = clientConfigurationValuesEqual;
var normalizeConfigurationValue = function (value) {
    if (Array.isArray(value))
        return value.map(normalizeConfigurationValue);
    if (typeof value !== "object" || value === null || value instanceof Date)
        return value;
    return Object.fromEntries(Object.entries(value)
        .sort(function (_a, _b) {
        var left = _a[0];
        var right = _b[0];
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
    })
        .map(function (_a) {
        var key = _a[0], nested = _a[1];
        return [key, normalizeConfigurationValue(nested)];
    }));
};
/** Return the top-level object used for MCP server registrations by a client. */
var clientConfigurationServersKey = function (format) {
    switch (format) {
        case "toml":
        case "grok":
        case "hermes":
            return "mcp_servers";
        case "opencode":
        case "zcode":
            return "mcp";
        case "vscode":
            return "servers";
        default:
            return "mcpServers";
    }
};
exports.clientConfigurationServersKey = clientConfigurationServersKey;
/**
 * Whether raw configuration text holds no settings to preserve. Some clients
 * create a zero-byte config file before any server is added.
 */
var isEmptyClientConfigurationText = function (text) {
    return text.replace(/^\uFEFF/, "").trim() === "";
};
var parseDocument = function (text, format) {
    if (format === "toml" || format === "grok")
        return requireObject((0, smol_toml_1.parse)(text), "The configuration root");
    // Pi loads `mcp.json` with a strict `JSON.parse` and no BOM tolerance, so
    // comments, trailing commas, a BOM, or an empty existing file must be
    // rejected instead of registering into a document the client cannot load.
    // Kimi also reads mcp.json with JSON.parse and an empty-file fallback.
    if (format === "pi" || format === "kimi") {
        if (format === "kimi" && text.trim().length === 0)
            return {};
        return requireObject(JSON.parse(text), "The configuration root");
    }
    // An empty file, which some clients create before any server is added,
    // holds no settings to preserve.
    if (isEmptyClientConfigurationText(text))
        return {};
    // Hermes stores MCP servers in `mcp_servers` inside a YAML document.
    if (format === "hermes")
        return requireObject((0, HermesConfigurationYaml_js_1.parseHermesConfigurationYaml)(text), "The configuration root");
    // ZCode loads nonempty native files with strict JSON.parse.
    if (format === "zcode")
        return requireObject(JSON.parse(text), "The configuration root");
    var errors = [];
    // Accept a UTF-8 BOM without shifting diagnostics or editing the original text.
    var jsonText = text.startsWith("\uFEFF") ? " ".concat(text.slice(1)) : text;
    var document = (0, jsonc_parser_1.parse)(jsonText, errors, { allowTrailingComma: true });
    var firstError = errors[0];
    if (firstError !== undefined)
        throw new SyntaxError("Invalid JSON/JSONC at offset ".concat(firstError.offset, ": ").concat((0, jsonc_parser_1.printParseErrorCode)(firstError.error)));
    return requireObject(document, "The configuration root");
};
/** A parsed configuration whose structure, not its syntax, cannot hold MCP servers. */
var ClientConfigurationShapeError = /** @class */ (function (_super) {
    __extends(ClientConfigurationShapeError, _super);
    function ClientConfigurationShapeError() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return ClientConfigurationShapeError;
}(TypeError));
exports.ClientConfigurationShapeError = ClientConfigurationShapeError;
/** Validate and copy own properties, excluding non-record YAML values and parser-injected prototypes. */
var requireObject = function (value, description) {
    var parsed = objectSchema.safeParse(value);
    if (parsed.success)
        return parsed.data;
    throw new ClientConfigurationShapeError("".concat(description, " must be an object"), {
        cause: parsed.error,
    });
};
/** ZCode reads the same-scope fallback as strict JSON with a mcpServers table. */
var parseZcodeFallbackConfiguration = function (text) {
    var document = requireObject(JSON.parse(text), "ZCode fallback root");
    return {
        document: document,
        servers: document.mcpServers === undefined
            ? {}
            : requireObject(document.mcpServers, "ZCode fallback mcpServers"),
        serversPath: ["mcpServers"],
        dialect: "zcode_fallback",
        legacyServers: {},
    };
};
exports.parseZcodeFallbackConfiguration = parseZcodeFallbackConfiguration;
/** Members of OpenCode V2's `mcp` object that are not server names. */
var OPENCODE_V2_MCP_SETTINGS = new Set(["servers", "timeout"]);
/** Parse a client document and reject malformed roots or MCP server tables. */
var parseClientConfiguration = function (text, format) {
    if (format === undefined || format === "unsupported")
        throw new TypeError("client does not have a supported MCP config format");
    // DeepSeek Harness stores a Cordis patch list, not a server table.
    if (format === "zcode_fallback")
        return (0, exports.parseZcodeFallbackConfiguration)(text);
    if (format === "dsh")
        return (0, DshCordisPatch_js_1.parseDshCordisDocument)(text);
    var document = parseDocument(text, format);
    var serversKey = (0, exports.clientConfigurationServersKey)(format);
    var value = document[serversKey];
    var servers = value === undefined ? {} : requireObject(value, "\"".concat(serversKey, "\""));
    // ZCode reads stdio servers from the nested `mcp.servers` table of
    // `~/.zcode/cli/config.json`; entries carry `command`, `args`, and `env`.
    if (format === "zcode") {
        var nested = servers.servers;
        return {
            document: document,
            servers: nested === undefined
                ? {}
                : requireObject(nested, "\"".concat(serversKey, ".servers\"")),
            serversPath: [serversKey, "servers"],
            dialect: format,
            legacyServers: {},
        };
    }
    var native = servers.servers;
    // A V1 server named `servers` has a string `type` discriminator; the V2
    // table may instead hold a server object named `type`.
    if (format !== "opencode" ||
        native === undefined ||
        (typeof native === "object" &&
            native !== null &&
            "type" in native &&
            typeof native.type === "string"))
        return {
            document: document,
            servers: servers,
            serversPath: [serversKey],
            dialect: format,
            legacyServers: {},
        };
    return {
        document: document,
        servers: requireObject(native, "\"".concat(serversKey, ".servers\"")),
        serversPath: [serversKey, "servers"],
        dialect: "opencode_v2",
        legacyServers: Object.fromEntries(Object.entries(servers).filter(function (_a) {
            var name = _a[0];
            return !OPENCODE_V2_MCP_SETTINGS.has(name);
        })),
    };
};
exports.parseClientConfiguration = parseClientConfiguration;
/** The registration a client loads for `name`, including OpenCode V1 entries. */
var effectiveClientServer = function (parsed, name) {
    return Object.hasOwn(parsed.servers, name)
        ? parsed.servers[name]
        : parsed.legacyServers[name];
};
exports.effectiveClientServer = effectiveClientServer;
/**
 * Return `parsed.document` with `servers` at its server table. A legacy OpenCode
 * V1 member named in `removeLegacy` is removed beside a native V2 table.
 */
var withClientServers = function (parsed, servers, removeLegacy) {
    var _a, _b, _c;
    // The Harness patch list upserts or removes by entry id, not by table.
    if (parsed.dialect === "dsh")
        return Object.hasOwn(servers, identity_js_1.PRODUCT_IDENTITY.mcpServerKey)
            ? (0, DshCordisPatch_js_1.editDshDocument)(parsed, objectSchema.parse(servers[identity_js_1.PRODUCT_IDENTITY.mcpServerKey]))
            : (0, DshCordisPatch_js_1.editDshDocument)(parsed);
    var _d = parsed.serversPath, _e = _d[0], key = _e === void 0 ? "" : _e, nested = _d[1];
    if (nested === undefined)
        return __assign(__assign({}, parsed.document), (_a = {}, _a[key] = servers, _a));
    // A fresh document may not hold the outer table yet (for example a new
    // ZCode `config.json` without an `mcp` object), so treat absence as empty.
    var outerValue = parsed.document[key];
    var outer = outerValue === undefined ? {} : __assign({}, objectSchema.parse(outerValue));
    if (parsed.dialect === "opencode_v2" &&
        removeLegacy !== undefined &&
        !OPENCODE_V2_MCP_SETTINGS.has(removeLegacy))
        delete outer[removeLegacy];
    return __assign(__assign({}, parsed.document), (_b = {}, _b[key] = __assign(__assign({}, outer), (_c = {}, _c[nested] = servers, _c)), _b));
};
exports.withClientServers = withClientServers;
/** Read the value at a key path, or `undefined` when any member is absent. */
var valueAt = function (document, path) {
    var current = document;
    for (var _i = 0, path_1 = path; _i < path_1.length; _i++) {
        var key = path_1[_i];
        var object = objectSchema.safeParse(current);
        if (!object.success || !Object.hasOwn(object.data, key))
            return undefined;
        current = object.data[key];
    }
    return current;
};
var TOML_BASIC_ESCAPES = {
    b: "\b",
    t: "\t",
    n: "\n",
    f: "\f",
    r: "\r",
    e: "\u001b",
    '"': '"',
    "\\": "\\",
};
var skipHorizontalSpace = function (line, index) {
    var next = index;
    while (line[next] === " " || line[next] === "\t")
        next += 1;
    return next;
};
var decodeBasicEscape = function (line, slash) {
    var escape = line[slash + 1];
    if (escape === undefined)
        return undefined;
    var simple = TOML_BASIC_ESCAPES[escape];
    if (simple !== undefined)
        return { value: simple, next: slash + 2 };
    // smol-toml accepts `\xHH` even though TOML 1.0 does not.
    if (escape === "x") {
        var hex_1 = line.slice(slash + 2, slash + 4);
        if (!/^[0-9A-Fa-f]{2}$/u.test(hex_1))
            return undefined;
        return {
            value: String.fromCodePoint(Number.parseInt(hex_1, 16)),
            next: slash + 4,
        };
    }
    if (escape !== "u" && escape !== "U")
        return undefined;
    var length = escape === "u" ? 4 : 8;
    var hex = line.slice(slash + 2, slash + 2 + length);
    if (!new RegExp("^[0-9A-Fa-f]{".concat(String(length), "}$"), "u").test(hex))
        return undefined;
    var code = Number.parseInt(hex, 16);
    if (code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff))
        return undefined;
    return { value: String.fromCodePoint(code), next: slash + 2 + length };
};
/** Read one single-line quoted key. Multiline quotes are not a header key. */
var parseQuotedKey = function (line, start) {
    var quote = line[start];
    if ((quote !== '"' && quote !== "'") ||
        line.startsWith(quote === '"' ? '"""' : "'''", start))
        return undefined;
    if (quote === "'") {
        var end = line.indexOf("'", start + 1);
        if (end < 0 || line.slice(start + 1, end).includes("\n"))
            return undefined;
        return { value: line.slice(start + 1, end), next: end + 1 };
    }
    var value = "";
    var index = start + 1;
    while (index < line.length) {
        var char = line[index];
        if (char === "\n" || char === "\r")
            return undefined;
        if (char === '"')
            return { value: value, next: index + 1 };
        if (char !== "\\") {
            value += char !== null && char !== void 0 ? char : "";
            index += 1;
            continue;
        }
        var decoded = decodeBasicEscape(line, index);
        if (decoded === undefined)
            return undefined;
        value += decoded.value;
        index = decoded.next;
    }
    return undefined;
};
var parseBareKey = function (line, start) {
    var _a;
    var index = start;
    while (/[A-Za-z0-9_-]/u.test((_a = line[index]) !== null && _a !== void 0 ? _a : ""))
        index += 1;
    if (index === start)
        return undefined;
    return { value: line.slice(start, index), next: index };
};
/**
 * Parse a table header. Quoted segments stay one key, so `mcp_servers."rea.env"`
 * is not the dotted path `mcp_servers.rea.env`.
 */
var parseTomlTableHeader = function (line) {
    var index = skipHorizontalSpace(line, 0);
    var array = line.startsWith("[[", index);
    if (!array && line[index] !== "[")
        return undefined;
    index += array ? 2 : 1;
    var path = [];
    for (;;) {
        index = skipHorizontalSpace(line, index);
        var key = line[index] === '"' || line[index] === "'"
            ? parseQuotedKey(line, index)
            : parseBareKey(line, index);
        if (key === undefined)
            return undefined;
        path.push(key.value);
        index = skipHorizontalSpace(line, key.next);
        if (line[index] !== ".")
            break;
        index += 1;
    }
    var close = array ? "]]" : "]";
    if (!line.startsWith(close, index))
        return undefined;
    index = skipHorizontalSpace(line, index + close.length);
    if (index < line.length && line[index] !== "#")
        return undefined;
    return { path: path };
};
/**
 * String state after one physical line, starting at `start`. A multiline
 * closer does not end the scan: `""", """` closes one string and opens another.
 */
var tomlStringModeAfter = function (line, mode, start) {
    if (start === void 0) { start = 0; }
    if (mode === "ml-basic" || mode === "ml-literal") {
        var delimiter = mode === "ml-basic" ? '"""' : "'''";
        var closed_1 = closeMultiline(line, start, delimiter, mode === "ml-basic");
        if (closed_1 === undefined)
            return mode;
        return tomlStringModeAfter(line, "none", closed_1);
    }
    var index = start;
    while (index < line.length) {
        if (line[index] === "#")
            return "none";
        if (line.startsWith('"""', index)) {
            var closed_2 = closeMultiline(line, index + 3, '"""', true);
            if (closed_2 === undefined)
                return "ml-basic";
            index = closed_2;
            continue;
        }
        if (line.startsWith("'''", index)) {
            var closed_3 = closeMultiline(line, index + 3, "'''", false);
            if (closed_3 === undefined)
                return "ml-literal";
            index = closed_3;
            continue;
        }
        var quote = line[index];
        if (quote === '"' || quote === "'") {
            var quoted = parseQuotedKey(line, index);
            if (quoted === undefined)
                return "none";
            index = quoted.next;
            continue;
        }
        index += 1;
    }
    return "none";
};
/** Index after a multiline delimiter, or undefined when this line does not close it. */
var closeMultiline = function (line, start, delimiter, escapes) {
    var index = start;
    while (index < line.length) {
        if (escapes && line[index] === "\\") {
            if (line[index + 1] === undefined)
                return undefined;
            index += 2;
            continue;
        }
        if (line.startsWith(delimiter, index)) {
            // One or two quotes before the closer belong to the string: """keep""""
            var end = index + delimiter.length;
            var quote = delimiter[0];
            var extra = 0;
            while (extra < 2 && line[end] === quote) {
                extra += 1;
                end += 1;
            }
            return end;
        }
        index += 1;
    }
    return undefined;
};
var isBlankOrComment = function (line) {
    var trimmed = line.trimStart();
    return trimmed === "" || trimmed.startsWith("#");
};
var looksLikeTomlHeader = function (line) {
    return line.trimStart().startsWith("[");
};
/** `mcp_servers.<server>` and tables nested under it, compared by key segment. */
var isTomlServerTable = function (path, serverKey) { return path[0] === "mcp_servers" && path[1] === serverKey; };
var parseKeyPath = function (text, start) {
    var segments = [];
    var index = start;
    for (;;) {
        index = skipHorizontalSpace(text, index);
        var current = text[index];
        if (current === undefined || current === "\n" || current === "\r")
            return undefined;
        var key = current === '"' || current === "'"
            ? parseQuotedKey(text, index)
            : parseBareKey(text, index);
        if (key === undefined)
            return undefined;
        segments.push(key.value);
        index = skipHorizontalSpace(text, key.next);
        if (text[index] !== ".")
            return { segments: segments, next: index };
        index += 1;
    }
};
var parseAssignment = function (line) {
    var key = parseKeyPath(line, 0);
    if (key === undefined)
        return undefined;
    var equals = skipHorizontalSpace(line, key.next);
    if (line[equals] !== "=")
        return undefined;
    return { segments: key.segments, equals: equals };
};
var skipWsAndComments = function (text, start) {
    var index = start;
    while (index < text.length) {
        var char = text[index];
        if (char === " " || char === "\t" || char === "\n" || char === "\r") {
            index += 1;
            continue;
        }
        if (char === "#") {
            while (index < text.length && text[index] !== "\n")
                index += 1;
            continue;
        }
        return index;
    }
    return index;
};
/** Index after one TOML value. Containers and multiline strings may cross lines. */
var endOfTomlValue = function (text, start) {
    var index = skipWsAndComments(text, start);
    if (index >= text.length)
        return index;
    if (text.startsWith('"""', index)) {
        var closed_4 = closeMultiline(text, index + 3, '"""', true);
        return closed_4 !== null && closed_4 !== void 0 ? closed_4 : text.length;
    }
    if (text.startsWith("'''", index)) {
        var closed_5 = closeMultiline(text, index + 3, "'''", false);
        return closed_5 !== null && closed_5 !== void 0 ? closed_5 : text.length;
    }
    var quote = text[index];
    if (quote === '"' || quote === "'") {
        var quoted = parseQuotedKey(text, index);
        return quoted === undefined ? text.length : quoted.next;
    }
    if (quote === "{" || quote === "[")
        return endOfContainer(text, index);
    var cursor = index;
    while (cursor < text.length) {
        var char = text[cursor];
        if (char === "\n" ||
            char === "#" ||
            char === "," ||
            char === "}" ||
            char === "]")
            break;
        cursor += 1;
    }
    return cursor;
};
var endOfContainer = function (text, open) {
    var closers = [text[open] === "{" ? "}" : "]"];
    var index = open + 1;
    while (index < text.length && closers.length > 0) {
        if (text.startsWith('"""', index)) {
            var closed_6 = closeMultiline(text, index + 3, '"""', true);
            if (closed_6 === undefined)
                return text.length;
            index = closed_6;
            continue;
        }
        if (text.startsWith("'''", index)) {
            var closed_7 = closeMultiline(text, index + 3, "'''", false);
            if (closed_7 === undefined)
                return text.length;
            index = closed_7;
            continue;
        }
        var quote = text[index];
        if (quote === '"' || quote === "'") {
            var quoted = parseQuotedKey(text, index);
            if (quoted === undefined)
                return text.length;
            index = quoted.next;
            continue;
        }
        if (quote === "#") {
            while (index < text.length && text[index] !== "\n")
                index += 1;
            continue;
        }
        if (quote === "{" || quote === "[") {
            closers.push(quote === "{" ? "}" : "]");
            index += 1;
            continue;
        }
        if (quote === closers[closers.length - 1]) {
            closers.pop();
            index += 1;
            continue;
        }
        index += 1;
    }
    return index;
};
/** TOML basic string. JSON leaves U+007F raw, which TOML rejects. */
var tomlBasicString = function (value) {
    return JSON.stringify(value).replaceAll("\u007f", "\\u007f");
};
var tomlInlineKey = function (key) {
    return /^[A-Za-z0-9_-]+$/u.test(key) ? key : tomlBasicString(key);
};
var tomlInlineValue = function (value) {
    if (typeof value === "string")
        return tomlBasicString(value);
    if (typeof value === "boolean")
        return value ? "true" : "false";
    if (typeof value === "number" && Number.isFinite(value))
        return String(value);
    if (Array.isArray(value))
        return "[".concat(value.map(function (item) { return tomlInlineValue(item); }).join(", "), "]");
    if (typeof value === "object" && value !== null) {
        var body = Object.entries(value)
            .map(function (_a) {
            var key = _a[0], nested = _a[1];
            return "".concat(tomlInlineKey(key), " = ").concat(tomlInlineValue(nested));
        })
            .join(", ");
        return "{ ".concat(body, " }");
    }
    return '""';
};
var readTrivia = function (text, start, limit) {
    var index = start;
    while (index < limit) {
        var char = text[index];
        if (char === " " ||
            char === "\t" ||
            char === "\n" ||
            char === "\r" ||
            char === ",") {
            index += 1;
            continue;
        }
        if (char === "#") {
            while (index < limit && text[index] !== "\n")
                index += 1;
            continue;
        }
        break;
    }
    return { text: text.slice(start, index), next: index };
};
var commasOutsideComments = function (trivia) {
    return trivia
        .split("\n")
        .map(function (part) {
        var comment = part.indexOf("#");
        if (comment < 0)
            return part.replaceAll(",", "");
        return "".concat(part.slice(0, comment).replaceAll(",", "")).concat(part.slice(comment));
    })
        .join("\n");
};
var hasSeparatorComma = function (trivia) {
    return trivia.split("\n").some(function (part) {
        var comment = part.indexOf("#");
        var code = comment < 0 ? part : part.slice(0, comment);
        return code.includes(",");
    });
};
/**
 * Replace or remove `serverKey` inside one `{ ... }` table. A closed inline
 * table cannot later grow a `[mcp_servers.rea]` header.
 */
var editInlineServerTable = function (table, serverKey, entry) {
    if (!table.startsWith("{"))
        return undefined;
    var end = endOfContainer(table, 0);
    if (table[end - 1] !== "}")
        return undefined;
    var pairs = [];
    var index = 1;
    var trailing = "";
    while (index < end - 1) {
        var trivia = readTrivia(table, index, end - 1);
        if (trivia.next >= end - 1) {
            trailing = trivia.text;
            break;
        }
        var key = parseKeyPath(table, trivia.next);
        if (key === undefined)
            return undefined;
        var equals = skipWsAndComments(table, key.next);
        if (table[equals] !== "=")
            return undefined;
        var valueEnd = endOfTomlValue(table, equals + 1);
        if (valueEnd > end - 1)
            return undefined;
        pairs.push({
            leading: trivia.text,
            text: table.slice(trivia.next, valueEnd),
            drop: key.segments[0] === serverKey,
        });
        index = valueEnd;
    }
    var insertion = entry === undefined
        ? undefined
        : "".concat(tomlInlineKey(serverKey), " = ").concat(tomlInlineValue(entry));
    if (insertion === undefined && pairs.every(function (pair) { return !pair.drop; }))
        return table;
    return rebuildInlineTable(pairs, trailing, insertion);
};
var rebuildInlineTable = function (pairs, trailing, insertion) { return rebuildDelimitedEntries(pairs, trailing, insertion, "{", "}"); };
/**
 * Rebuild `{ ... }` or `[ ... ]` after dropping entries. An empty container
 * keeps comment trivia; a table with no comments stays `{}`.
 */
var rebuildDelimitedEntries = function (pairs, trailing, insertion, open, close) {
    var parts = [open];
    var emitted = false;
    // A comma already emitted in a dropped pair's comment trivia.
    var separatorPending = false;
    for (var _i = 0, pairs_1 = pairs; _i < pairs_1.length; _i++) {
        var pair = pairs_1[_i];
        if (pair.drop) {
            if (!pair.leading.includes("#"))
                continue;
            // A separator already emitted must not be repeated for the next field.
            var dropped = !emitted || separatorPending
                ? commasOutsideComments(pair.leading)
                : pair.leading;
            parts.push(dropped);
            separatorPending = separatorPending || hasSeparatorComma(dropped);
            continue;
        }
        var kept = emitted ? pair.leading : commasOutsideComments(pair.leading);
        parts.push(separatorPending ? commasOutsideComments(kept) : kept);
        if (emitted && !separatorPending && !pair.leading.includes(","))
            parts.push(", ");
        separatorPending = false;
        parts.push(pair.text);
        emitted = true;
    }
    if (insertion !== undefined) {
        if (!(emitted && separatorPending))
            parts.push(emitted ? ", " : " ");
        parts.push(insertion);
        emitted = true;
    }
    if (!emitted) {
        var retained = "".concat(parts.slice(1).join("")).concat(commasOutsideComments(trailing));
        return retained.includes("#")
            ? "".concat(open).concat(retained).concat(close)
            : "".concat(open).concat(close);
    }
    var tail = commasOutsideComments(trailing);
    parts.push(tail);
    if (tail === "" && open === "{")
        parts.push(" ");
    parts.push(close);
    return parts.join("");
};
/**
 * Decoded TOML string, or undefined when the token is not a string.
 * The document parser accepts multiline basic and literal strings.
 */
var tomlStringValue = function (text) {
    try {
        var value = (0, smol_toml_1.parse)("value = ".concat(text))["value"];
        return typeof value === "string" ? value : undefined;
    }
    catch (cause) {
        void cause;
        return undefined;
    }
};
/**
 * Array text with `serverKey` removed. `""` means the assignment itself can
 * be deleted. Undefined when the array cannot be edited safely.
 */
var tomlArrayWithoutString = function (array, serverKey) {
    if (!array.startsWith("["))
        return undefined;
    var end = endOfContainer(array, 0);
    if (end !== array.length || array[end - 1] !== "]")
        return undefined;
    var pairs = [];
    var index = 1;
    var trailing = "";
    while (index < end - 1) {
        var trivia = readTrivia(array, index, end - 1);
        if (trivia.next >= end - 1) {
            trailing = trivia.text;
            break;
        }
        var valueEnd = endOfTomlValue(array, trivia.next);
        if (valueEnd > end - 1)
            return undefined;
        var text = array.slice(trivia.next, valueEnd);
        pairs.push({
            leading: trivia.text,
            text: text,
            drop: tomlStringValue(text) === serverKey,
        });
        index = valueEnd;
    }
    if (pairs.every(function (pair) { return !pair.drop; }))
        return array;
    var rebuilt = rebuildDelimitedEntries(pairs, trailing, undefined, "[", "]");
    return rebuilt === "[]" ? "" : rebuilt;
};
/** Drop `serverKey` from a root `disabled_mcp_servers` array while installing. */
var disabledServerListEdit = function (input) {
    if (input.entry === undefined ||
        input.tablePath.length !== 0 ||
        input.segments.length !== 1 ||
        input.segments[0] !== "disabled_mcp_servers")
        return { kind: "ignore" };
    var open = skipWsAndComments(input.text, input.valueOffset);
    if (input.text[open] !== "[")
        return { kind: "ignore" };
    var arrayText = input.text.slice(open, input.valueEnd);
    var edited = tomlArrayWithoutString(arrayText, input.serverKey);
    if (edited === undefined || edited === arrayText)
        return { kind: "keep" };
    if (edited === "") {
        var suffix = input.text.slice(input.valueEnd, input.statementEnd);
        var hash = suffix.indexOf("#");
        return {
            kind: "delete",
            comment: hash < 0 ? undefined : suffix.slice(hash),
        };
    }
    return {
        kind: "replace",
        text: "".concat(input.text.slice(input.lineStart, open)).concat(edited).concat(input.text.slice(input.valueEnd, input.statementEnd)),
    };
};
/** Lines that replace a disabled-server assignment, or undefined to leave it. */
var disabledServerListLines = function (edit, lines, lineIndex, endLine) {
    switch (edit.kind) {
        case "ignore":
            return undefined;
        case "keep":
            return lines.slice(lineIndex, endLine + 1);
        case "replace":
            return edit.text.split("\n");
        case "delete":
            return edit.comment === undefined ? [] : [edit.comment];
        default: {
            var unreachable = edit;
            return unreachable;
        }
    }
};
/**
 * Replace REA's TOML server tables and assignments. Comments that introduce a
 * following table stay. Codex also retains comments around REA's own table.
 * Text inside strings is not treated as a header. Only Grok Build reads the
 * root `disabled_mcp_servers` list that registration also edits.
 */
var upsertTomlServerSection = function (originalText, serverKey, entry, format) {
    var _a;
    var _b, _c, _d;
    // smol-toml accepts a leading BOM. Leave it in place or the first header is missed.
    var bom = originalText.startsWith("\uFEFF");
    var source = bom ? originalText.slice(1) : originalText;
    // Keep a preceding \r on each line. Rewriting \r\n in the whole file would
    // change string values. A file whose every break is CRLF gets a CRLF section.
    var crlf = source.includes("\r\n") && !source.replaceAll("\r\n", "").includes("\n");
    var text = source;
    var lines = text.split("\n");
    var lineStarts = [];
    var cursor = 0;
    for (var _i = 0, lines_1 = lines; _i < lines_1.length; _i++) {
        var line = lines_1[_i];
        lineStarts.push(cursor);
        cursor += line.length + 1;
    }
    var kept = [];
    var pending = [];
    var skipping = false;
    var inlineServerTable = false;
    var mode = "none";
    var tablePath = [];
    var discardPending = function () {
        pending.length = 0;
    };
    var flushPending = function () {
        kept.push.apply(kept, pending);
        pending.length = 0;
    };
    var lineIndexAt = function (offset) {
        var _a;
        var line = 0;
        for (var index = 0; index < lineStarts.length; index += 1)
            if (((_a = lineStarts[index]) !== null && _a !== void 0 ? _a : 0) <= offset)
                line = index;
        return line;
    };
    var lineIndex = 0;
    while (lineIndex < lines.length) {
        var physical = (_b = lines[lineIndex]) !== null && _b !== void 0 ? _b : "";
        var line = physical.endsWith("\r") ? physical.slice(0, -1) : physical;
        if (mode !== "none") {
            mode = tomlStringModeAfter(line, mode);
            if (skipping)
                discardPending();
            else
                kept.push(physical);
            lineIndex += 1;
            continue;
        }
        var header = parseTomlTableHeader(line);
        if (header !== undefined) {
            tablePath = header.path;
            if (isTomlServerTable(header.path, serverKey)) {
                discardPending();
                skipping = true;
                lineIndex += 1;
                continue;
            }
            skipping = false;
            flushPending();
            kept.push(physical);
            lineIndex += 1;
            continue;
        }
        var assignment = parseAssignment(line);
        if (assignment !== undefined) {
            var lineStart = (_c = lineStarts[lineIndex]) !== null && _c !== void 0 ? _c : 0;
            var valueOffset = lineStart + assignment.equals + 1;
            var valueEnd = endOfTomlValue(text, valueOffset);
            var statementEnd = valueEnd;
            while (statementEnd < text.length && text[statementEnd] !== "\n")
                statementEnd += 1;
            var endLine = lineIndexAt(Math.max(statementEnd - 1, lineStart));
            if (skipping) {
                discardPending();
                lineIndex = endLine + 1;
                mode = "none";
                continue;
            }
            var disabledLines = format === "grok"
                ? disabledServerListLines(disabledServerListEdit({
                    text: text,
                    lineStart: lineStart,
                    valueOffset: valueOffset,
                    valueEnd: valueEnd,
                    statementEnd: statementEnd,
                    tablePath: tablePath,
                    segments: assignment.segments,
                    serverKey: serverKey,
                    entry: entry,
                }), lines, lineIndex, endLine)
                : undefined;
            if (disabledLines !== undefined) {
                flushPending();
                kept.push.apply(kept, disabledLines);
                lineIndex = endLine + 1;
                mode = "none";
                continue;
            }
            var absolute = __spreadArray(__spreadArray([], tablePath, true), assignment.segments, true);
            var open_1 = skipWsAndComments(text, valueOffset);
            var closesServerTable = absolute.length === 1 &&
                absolute[0] === "mcp_servers" &&
                text[open_1] === "{";
            if (closesServerTable || isTomlServerTable(absolute, serverKey)) {
                if (closesServerTable) {
                    flushPending();
                    var edited = editInlineServerTable(text.slice(open_1, valueEnd), serverKey, entry);
                    var prefix = text.slice(lineStart, open_1);
                    var suffix = text.slice(valueEnd, statementEnd);
                    var replacement = edited === undefined
                        ? text.slice(lineStart, statementEnd)
                        : "".concat(prefix).concat(edited).concat(suffix);
                    kept.push.apply(kept, replacement.split("\n"));
                    inlineServerTable = true;
                }
                else
                    discardPending();
            }
            else {
                flushPending();
                for (var index = lineIndex; index <= endLine; index += 1)
                    kept.push((_d = lines[index]) !== null && _d !== void 0 ? _d : "");
            }
            lineIndex = endLine + 1;
            mode = "none";
            continue;
        }
        if (isBlankOrComment(line)) {
            if (format === "toml" && line.trimStart().startsWith("#")) {
                flushPending();
                kept.push(physical);
            }
            else
                pending.push(physical);
            lineIndex += 1;
            continue;
        }
        mode = tomlStringModeAfter(line, "none");
        if (skipping) {
            if (looksLikeTomlHeader(line)) {
                flushPending();
                skipping = false;
                tablePath = ["\0"];
                kept.push(physical);
            }
            else
                discardPending();
        }
        else {
            flushPending();
            kept.push(physical);
        }
        lineIndex += 1;
    }
    if (!skipping)
        flushPending();
    var body = kept.join("\n");
    // The last kept CRLF line has no following LF from the join.
    if (body.endsWith("\r"))
        body += "\n";
    if (entry !== undefined && !inlineServerTable) {
        var fragment = (0, smol_toml_1.stringify)({
            mcp_servers: (_a = {}, _a[serverKey] = entry, _a),
        }).replace(/\n+$/u, "");
        if (crlf)
            fragment = fragment.replaceAll("\n", "\r\n");
        var nl = crlf ? "\r\n" : "\n";
        var endedWithNewline = body.endsWith("\n");
        var base = body.replace(/\n+$/u, "");
        var trimmed = endedWithNewline && base.endsWith("\r") ? base.slice(0, -1) : base;
        body =
            trimmed.length === 0
                ? "".concat(fragment).concat(nl)
                : "".concat(trimmed).concat(nl).concat(nl).concat(fragment).concat(nl);
    }
    return bom ? "\uFEFF".concat(body) : body;
};
var tomlServerEntry = function (document, serverKey) {
    var servers = objectSchema.safeParse(document.mcp_servers);
    if (!servers.success || !Object.hasOwn(servers.data, serverKey))
        return undefined;
    return servers.data[serverKey];
};
/** Whether Grok Build's root disable list names `serverKey`. */
var grokServerListedDisabled = function (document, serverKey) {
    return Array.isArray(document.disabled_mcp_servers) &&
        document.disabled_mcp_servers.includes(serverKey);
};
exports.grokServerListedDisabled = grokServerListedDisabled;
/**
 * OMP's user `disabledServers` denylist hides a server by name regardless of
 * its entry, so a listed REA registration is not loaded.
 */
exports.OMP_DISABLED_SERVERS_KEY = "disabledServers";
/** Whether OMP's root `disabledServers` denylist names `serverKey`. */
var ompServerListedDisabled = function (document, serverKey) {
    var listed = document[exports.OMP_DISABLED_SERVERS_KEY];
    return Array.isArray(listed) && listed.includes(serverKey);
};
exports.ompServerListedDisabled = ompServerListedDisabled;
/** OMP's user `enabledServers` allowlist overrides an entry's `enabled: false`. */
var OMP_ENABLED_SERVERS_KEY = "enabledServers";
/**
 * Whether OMP's allowlist forces `serverKey` on despite its entry's
 * `enabled: false`. The `disabledServers` denylist still wins over it.
 */
var clientServerForcedEnabled = function (parsed, serverKey) {
    if (parsed.dialect !== "omp")
        return false;
    var listed = parsed.document[OMP_ENABLED_SERVERS_KEY];
    return Array.isArray(listed) && listed.includes(serverKey);
};
exports.clientServerForcedEnabled = clientServerForcedEnabled;
/** Whether a client's own disable list suppresses `serverKey`. */
var clientServerListedDisabled = function (parsed, serverKey) {
    return (parsed.dialect === "grok" &&
        (0, exports.grokServerListedDisabled)(parsed.document, serverKey)) ||
        (parsed.dialect === "omp" &&
            (0, exports.ompServerListedDisabled)(parsed.document, serverKey));
};
exports.clientServerListedDisabled = clientServerListedDisabled;
/** Keep an existing Grok document intact aside from the REA server tables. */
var serializeGrokConfiguration = function (document, originalText) {
    var entry = tomlServerEntry(document, identity_js_1.PRODUCT_IDENTITY.mcpServerKey);
    if (originalText === undefined)
        return (0, smol_toml_1.stringify)(document);
    return upsertTomlServerSection(originalText, identity_js_1.PRODUCT_IDENTITY.mcpServerKey, entry, "grok");
};
/** Removing the last server leaves an empty table, which equals an absent one. */
var withoutEmptyServerTable = function (document) {
    var servers = objectSchema.safeParse(document.mcp_servers);
    if (!servers.success || Object.keys(servers.data).length > 0)
        return document;
    var empty = document.mcp_servers, rest = __rest(document, ["mcp_servers"]);
    void empty;
    return rest;
};
/**
 * Keep an existing Codex document intact aside from the REA server tables.
 * An edit that would change any other parsed value falls back to a full
 * rewrite, which keeps every value but not comments or spelling.
 */
var serializeCodexConfiguration = function (document, originalText) {
    if (originalText === undefined ||
        isEmptyClientConfigurationText(originalText))
        return (0, smol_toml_1.stringify)(document);
    var upserted = upsertTomlServerSection(originalText, identity_js_1.PRODUCT_IDENTITY.mcpServerKey, tomlServerEntry(document, identity_js_1.PRODUCT_IDENTITY.mcpServerKey), "toml");
    // Removing a final table also drops the file's last line break.
    var edited = originalText.endsWith("\n") && !upserted.endsWith("\n")
        ? "".concat(upserted).concat(originalText.endsWith("\r\n") ? "\r\n" : "\n")
        : upserted;
    return tomlTextHolds(edited, document) ? edited : (0, smol_toml_1.stringify)(document);
};
var tomlTextHolds = function (text, document) {
    try {
        return (0, exports.clientConfigurationValuesEqual)(withoutEmptyServerTable(objectSchema.parse((0, smol_toml_1.parse)(text))), withoutEmptyServerTable(document));
    }
    catch (cause) {
        // An unparsable edit is rejected in favor of the full rewrite.
        void cause;
        return false;
    }
};
// jsonc-parser declares SyntaxKind as an ambient const enum, so keep its token
// code local and type-checked as in the JSON scanner used by IDA diagnostics.
var JSON_COMMA = 5;
/** Find the next non-trivia JSONC token at or after `offset`. */
var nextJsoncToken = function (text, offset) {
    var scanner = (0, jsonc_parser_1.createScanner)(text, true);
    scanner.setPosition(offset);
    var kind = scanner.scan();
    return { kind: kind, offset: scanner.getTokenOffset() };
};
/**
 * Delete a property by its JSONC AST span and the separator needed to keep its
 * parent object valid. All whitespace and comments outside those tokens stay
 * byte-for-byte in place.
 */
var deleteJsonProperty = function (text, path) {
    var root = (0, jsonc_parser_1.parseTree)(text, [], { allowTrailingComma: true });
    var value = root === undefined ? undefined : (0, jsonc_parser_1.findNodeAtLocation)(root, __spreadArray([], path, true));
    var property = value === null || value === void 0 ? void 0 : value.parent;
    var parent = property === null || property === void 0 ? void 0 : property.parent;
    if (property === undefined ||
        (parent === null || parent === void 0 ? void 0 : parent.type) !== "object" ||
        property.type !== "property" ||
        parent.children === undefined)
        return undefined;
    var propertyIndex = parent.children.indexOf(property);
    if (propertyIndex < 0)
        return undefined;
    var previous = parent.children[propertyIndex - 1];
    var next = parent.children[propertyIndex + 1];
    var commaOffset;
    if (previous !== undefined) {
        var comma = nextJsoncToken(text, previous.offset + previous.length);
        if (comma.kind !== JSON_COMMA)
            return undefined;
        commaOffset = comma.offset;
    }
    else {
        var token = nextJsoncToken(text, property.offset + property.length);
        if (token.kind === JSON_COMMA)
            commaOffset = token.offset;
        else if (next !== undefined)
            return undefined;
    }
    var edits = __spreadArray([
        { offset: property.offset, length: property.length, content: "" }
    ], (commaOffset === undefined
        ? []
        : [{ offset: commaOffset, length: 1, content: "" }]), true);
    return (0, jsonc_parser_1.applyEdits)(text, edits);
};
/** Serialize a validated client document, retaining JSONC and TOML comments. */
var serializeClientConfiguration = function (document, format, originalText, editedPaths) {
    if (format === undefined || format === "unsupported")
        throw new TypeError("client does not have a supported MCP config format");
    if (format === "toml")
        return serializeCodexConfiguration(document, originalText);
    if (format === "grok")
        return serializeGrokConfiguration(document, originalText);
    if (format === "hermes")
        return serializeHermesConfiguration(document, originalText);
    if (format === "dsh")
        return (0, DshCordisPatch_js_1.serializeDshDocument)(document);
    // An empty original holds no comments or settings to preserve. Writing a
    // fresh document also keeps a lone BOM from shifting past the closing brace.
    if (originalText !== undefined &&
        !isEmptyClientConfigurationText(originalText) &&
        editedPaths !== undefined)
        return editedPaths.reduce(function (text, path) {
            var value = valueAt(document, path);
            if (value === undefined) {
                var preserved = deleteJsonProperty(text, path);
                if (preserved !== undefined)
                    return preserved;
            }
            return (0, jsonc_parser_1.applyEdits)(text, (0, jsonc_parser_1.modify)(text, __spreadArray([], path, true), value, {
                formattingOptions: { insertSpaces: true, tabSize: 2, eol: "\n" },
            }));
        }, originalText);
    return "".concat(JSON.stringify(document, null, 2), "\n");
};
exports.serializeClientConfiguration = serializeClientConfiguration;
/** Key path of a named registration in the server table. */
var clientServerPath = function (parsed, name) { return __spreadArray(__spreadArray([], parsed.serversPath, true), [name], false); };
exports.clientServerPath = clientServerPath;
/** Key path of a present OpenCode V1 entry beside a native V2 table. */
var legacyClientServerPath = function (parsed, name) {
    var _a;
    return Object.hasOwn(parsed.legacyServers, name)
        ? [(_a = parsed.serversPath[0]) !== null && _a !== void 0 ? _a : "mcp", name]
        : undefined;
};
exports.legacyClientServerPath = legacyClientServerPath;
/**
 * Keep an existing Hermes `config.yaml` intact aside from the REA server entry.
 * Hermes config files carry user comments and unrelated settings, so the rea
 * entry is upserted into the parsed YAML document (which retains formatting and
 * comments) rather than re-serializing the whole object.
 */
var serializeHermesConfiguration = function (document, originalText) {
    if (originalText === undefined ||
        isEmptyClientConfigurationText(originalText))
        return (0, HermesConfigurationYaml_js_1.stringifyHermesConfigurationYaml)(document);
    var serversKey = (0, exports.clientConfigurationServersKey)("hermes");
    var servers = document[serversKey];
    var entry = typeof servers === "object" && servers !== null
        ? servers[identity_js_1.PRODUCT_IDENTITY.mcpServerKey]
        : undefined;
    return (0, HermesConfigurationYaml_js_1.editHermesConfigurationYaml)(originalText, [serversKey, identity_js_1.PRODUCT_IDENTITY.mcpServerKey], entry);
};
/** Build the stdio entry shape expected by one client's configuration dialect. */
var clientRegistrationEntry = function (format, command, environment) {
    var _a = command[0], executable = _a === void 0 ? "rea" : _a, args = command.slice(1);
    switch (format) {
        case "opencode":
            return __assign({ type: "local", command: __spreadArray([], command, true), enabled: true }, (Object.keys(environment).length === 0
                ? {}
                : { environment: __assign({}, environment) }));
        case "kimi":
            // Kimi infers stdio from command; it uses `transport`, not `type`.
            return __assign({ command: executable, args: args }, (Object.keys(environment).length === 0 ? {} : { env: environment }));
        case "opencode_v2":
            // V2 connects servers unless `disabled` is true.
            return __assign({ type: "local", command: __spreadArray([], command, true) }, (Object.keys(environment).length === 0
                ? {}
                : { environment: __assign({}, environment) }));
        case "vscode":
        case "omp":
        case "pi":
            return __assign({ type: "stdio", command: executable, args: args }, (Object.keys(environment).length === 0 ? {} : { env: environment }));
        case "copilot_cli":
            return __assign({ type: "stdio", command: executable, args: args, tools: ["*"] }, (Object.keys(environment).length === 0 ? {} : { env: environment }));
        case "commandcode":
            return __assign({ transport: "stdio", enabled: true, command: executable, args: args }, (Object.keys(environment).length === 0 ? {} : { env: environment }));
        case "dsh":
            return (0, DshCordisPatch_js_1.dshClientRegistrationEntry)(command, environment);
        case "hermes":
            // Hermes reads stdio servers from `mcp_servers.<name>` and connects them
            // unless `enabled` is false, so the entry states it explicitly.
            return __assign(__assign({ command: executable, args: args }, (Object.keys(environment).length === 0 ? {} : { env: environment })), { enabled: true });
        default:
            return __assign({ command: executable, args: args }, (Object.keys(environment).length === 0 ? {} : { env: environment }));
    }
};
exports.clientRegistrationEntry = clientRegistrationEntry;
/** Parse one Gemini policy at its source boundary before consolidating scopes. */
var parseGeminiMcpPolicy = function (parsed) {
    var _a;
    return zod_1.z
        .object({
        allowed: zod_1.z.array(zod_1.z.string()).optional(),
        excluded: zod_1.z.array(zod_1.z.string()).optional(),
    })
        .passthrough()
        .parse((_a = parsed.document.mcp) !== null && _a !== void 0 ? _a : {});
};
exports.parseGeminiMcpPolicy = parseGeminiMcpPolicy;
/** One server-name comparison for the exclusion, intersection and membership rules below. */
var normalizeGeminiServerName = function (name) {
    return name.toLowerCase().trim();
};
/** Gemini consolidates excludes by union and allowlists by normalized intersection. */
var geminiServerPolicyBlock = function (policies, serverKey) {
    // Hand-authored settings cannot be assumed to spell the product key exactly,
    // so every rule compares normalized names. Testing the consolidated list
    // against the raw key instead would make the outcome depend on which policy
    // supplied the spelling that survived the intersection.
    var key = normalizeGeminiServerName(serverKey);
    if (policies.some(function (_a) {
        var excluded = _a.excluded;
        return excluded === null || excluded === void 0 ? void 0 : excluded.some(function (name) { return normalizeGeminiServerName(name) === key; });
    }))
        return "Gemini mcp.excluded blocks ".concat(serverKey, ". Review the selected settings policies before rerunning setup.");
    var allowlists = policies.flatMap(function (_a) {
        var allowed = _a.allowed;
        return allowed === undefined ? [] : [allowed];
    });
    var allowed = allowlists.reduce(function (previous, current) {
        if (previous === undefined)
            return current;
        var normalized = new Set(current.map(normalizeGeminiServerName));
        return previous.filter(function (name) {
            return normalized.has(normalizeGeminiServerName(name));
        });
    }, undefined);
    // Gemini's manager applies the consolidated allowlist only when nonempty.
    if (allowed !== undefined &&
        allowed.length > 0 &&
        !allowed.some(function (name) { return normalizeGeminiServerName(name) === key; }))
        return "Gemini mcp.allowed does not include ".concat(serverKey, ". Review the selected settings policies before rerunning setup.");
    return undefined;
};
exports.geminiServerPolicyBlock = geminiServerPolicyBlock;
