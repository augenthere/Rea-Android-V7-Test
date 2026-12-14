"use strict";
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
exports.STATIC_ROUTE_CALL_NAMES = exports.sha256Text = exports.sortedUnique = exports.registrationKey = exports.detectVendors = exports.sourceRangesEqual = exports.rangeForOffsets = exports.range = exports.sourceSlice = exports.prefixedArgument = exports.argumentValue = exports.stringValue = exports.calleeName = exports.storageKind = exports.endpointArgument = exports.isImportMetaUrl = exports.staticPath = exports.staticPathResolutionContext = exports.staticArrayValues = exports.factoryRequireName = exports.modulePropertyName = exports.moduleFactory = exports.chunkRuntime = exports.argumentNode = exports.failedJavaScriptStaticAnalysis = void 0;
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Explicit result for source text that Babel cannot parse. */
var failedJavaScriptStaticAnalysis = function () { return ({
    parse_status: "failed",
    parse_error_count: 1,
    visited_ast_nodes: 0,
    references: [],
    endpoints: [],
    storage: [],
    bundler_registrations: [],
    role_paths: [],
    source_map_urls: [],
    vendors: [],
    electron: {
        browser_windows: [],
        context_bridge_apis: [],
        ipc: [],
        sender_validations: [],
        utility_processes: [],
        native_addon_bindings: [],
    },
    limitations: [
        "JavaScript source could not be parsed; absence of findings is not evidence of absence.",
        "JavaScript syntax was parsed as data and was never evaluated.",
    ],
}); };
exports.failedJavaScriptStaticAnalysis = failedJavaScriptStaticAnalysis;
/** Normalize one Babel call/new argument into the inert node shared by inspectors. */
var argumentNode = function (argument) {
    return argument !== null && t.isNode(argument) ? argument : undefined;
};
exports.argumentNode = argumentNode;
/** Recognize the runtime name for a Webpack/Rspack push call. */
var chunkRuntime = function (call) {
    if (!t.isMemberExpression(call.callee) &&
        !t.isOptionalMemberExpression(call.callee))
        return undefined;
    if ((0, javascriptAstValues_js_1.semanticStaticPropertyName)(call.callee.property, call.callee.computed) !==
        "push")
        return undefined;
    return findChunkRuntime(call.callee.object);
};
exports.chunkRuntime = chunkRuntime;
var findChunkRuntime = function (node) {
    var pending = [node];
    while (pending.length > 0) {
        var current = pending.pop();
        if (current === undefined)
            continue;
        if (t.isIdentifier(current) &&
            /(?:webpack|rspack)Chunk/iu.test(current.name))
            return current.name;
        if (t.isMemberExpression(current) ||
            t.isOptionalMemberExpression(current)) {
            var property = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(current.property, current.computed);
            if (/(?:webpack|rspack)Chunk/iu.test(property))
                return property;
            if (t.isNode(current.object))
                pending.push(current.object);
            continue;
        }
        if (t.isAssignmentExpression(current)) {
            pending.push(current.right, current.left);
            continue;
        }
        if (t.isLogicalExpression(current) || t.isBinaryExpression(current)) {
            pending.push(current.right, current.left);
            continue;
        }
        var unwrapped = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current).node;
        if (unwrapped !== current)
            pending.push(unwrapped);
    }
    return undefined;
};
/** Return a literal function factory from one module-table property. */
var moduleFactory = function (property) {
    if (t.isObjectMethod(property))
        return property;
    if (t.isObjectProperty(property) &&
        (t.isFunctionExpression(property.value) ||
            t.isArrowFunctionExpression(property.value)))
        return property.value;
    return undefined;
};
exports.moduleFactory = moduleFactory;
/** Derive a literal or explicitly computed module key. */
var modulePropertyName = function (property) {
    var _a, _b, _c;
    if (!t.isObjectMethod(property) && !t.isObjectProperty(property))
        return "[unknown@".concat(String((_a = property.start) !== null && _a !== void 0 ? _a : -1), "]");
    var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
    if (key !== null)
        return key;
    return property.computed
        ? "[computed@".concat(String((_b = property.start) !== null && _b !== void 0 ? _b : -1), "]")
        : "[unknown@".concat(String((_c = property.start) !== null && _c !== void 0 ? _c : -1), "]");
};
exports.modulePropertyName = modulePropertyName;
/** Read the factory-local bundler require parameter when declared. */
var factoryRequireName = function (factory) {
    var parameter = (0, javascriptAstValues_js_1.runtimeFunctionParameters)(factory)[2];
    return t.isIdentifier(parameter) ? parameter.name : null;
};
exports.factoryRequireName = factoryRequireName;
/** Collect all unique static literal values from an array. */
var staticArrayValues = function (array) {
    var staticValues = array.elements.flatMap(function (element) {
        var value = (0, exports.argumentValue)(element);
        return value === undefined ? [] : [value];
    });
    var values = __spreadArray([], new Set(staticValues), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
    return {
        values: values,
        unknown: array.elements.length - staticValues.length,
    };
};
exports.staticArrayValues = staticArrayValues;
/** Classify whether inert path syntax is a module specifier or file expression. */
var staticPathResolutionContext = function (node) {
    return isFilesystemPathExpression(node)
        ? "filesystem-expression"
        : "module-specifier";
};
exports.staticPathResolutionContext = staticPathResolutionContext;
/** Resolve a path composed only from inert literal syntax. */
var staticPath = function (node) {
    node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    var value = (0, exports.stringValue)(node);
    if (value !== undefined)
        return value;
    if (t.isBinaryExpression(node, { operator: "+" }))
        return staticConcatenation(node);
    if (t.isCallExpression(node) || t.isNewExpression(node))
        return staticCallPath(node);
    return undefined;
};
exports.staticPath = staticPath;
/**
 * Concatenate inert text. A leading source directory contributes no text:
 * `__dirname + "/preload.js"` names a file inside it, while text without a
 * leading separator extends the directory's own name and stays unknown.
 */
var staticConcatenation = function (node) {
    var operands = [];
    var current = node;
    while (t.isBinaryExpression(current, { operator: "+" })) {
        operands.push(current.right);
        current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current.left).node;
    }
    var anchored = isDirectoryPath(current);
    if (!anchored)
        operands.push(current);
    var text = "";
    for (var _i = 0, _a = operands.reverse(); _i < _a.length; _i++) {
        var operand = _a[_i];
        var value = (0, exports.staticPath)(operand);
        if (value === undefined)
            return undefined;
        text += value;
    }
    if (!anchored)
        return text;
    return text.startsWith("/") ? node_path_1.posix.join(".", text) : undefined;
};
var staticCallPath = function (node) {
    var name = (0, exports.calleeName)(node.callee);
    if (name === "URL" || name.endsWith(".URL"))
        return isFileIdentity((0, exports.argumentNode)(node.arguments[1]))
            ? (0, exports.stringValue)(node.arguments[0])
            : undefined;
    if (name === "fileURLToPath" || name.endsWith(".fileURLToPath")) {
        return staticFileUrlPath(node);
    }
    if (name.endsWith(".resolve"))
        return name === "win32.resolve" || name.endsWith(".win32.resolve")
            ? undefined
            : staticResolvedPath(node);
    if (!name.endsWith(".join") && name !== "join")
        return undefined;
    var parts = [];
    for (var _i = 0, _a = node.arguments; _i < _a.length; _i++) {
        var argument = _a[_i];
        if (isDirectoryIdentity((0, exports.argumentNode)(argument))) {
            // join never resets at an absolute segment, so `/preload.js` after the
            // source directory stays inside it.
            parts.push(".");
            continue;
        }
        var value = t.isNode(argument) ? (0, exports.staticPath)(argument) : undefined;
        if (value === undefined)
            return undefined;
        parts.push(value);
    }
    return parts.length === 0 ? undefined : node_path_1.posix.join.apply(node_path_1.posix, parts);
};
var staticFileUrlPath = function (node) {
    var _a;
    if (node.arguments.length !== 1)
        return undefined;
    var rawArgument = (0, exports.argumentNode)(node.arguments[0]);
    if (rawArgument === undefined)
        return undefined;
    var argument = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(rawArgument).node;
    if (isSourceFileUrl(argument))
        return sourceRelativeFileUrlPath(argument);
    var value = (0, exports.staticPath)(argument);
    var rawPath = (_a = value === null || value === void 0 ? void 0 : value.split(/[?#]/u, 1)[0]) !== null && _a !== void 0 ? _a : "";
    if (value === undefined ||
        !/^file:/iu.test(value) ||
        value !== value.trim() ||
        value.includes("\\") ||
        __spreadArray([], value, true).some(function (character) { return character.charCodeAt(0) < 32; }) ||
        /%(?:2f|5c)/iu.test(rawPath))
        return undefined;
    try {
        var url = new URL(value);
        if (url.protocol !== "file:")
            return undefined;
        // Canonical analysis paths use POSIX spelling so results do not depend on
        // the analyzer host. Drive and UNC paths need an explicit target platform.
        var path = (0, node_url_1.fileURLToPath)(url, { windows: false });
        return /^\/[a-z]:/iu.test(path) ? undefined : path;
    }
    catch (cause) {
        void cause;
        return undefined;
    }
};
/** Project a known source-relative URL through the actual file URL decoder. */
var sourceRelativeFileUrlPath = function (node) {
    var _a, _b;
    var value = (0, exports.stringValue)(node.arguments[0]);
    if (value === undefined ||
        ((_a = value.split(/[?#]/u, 1)[0]) !== null && _a !== void 0 ? _a : "") === "" ||
        value !== value.trim() ||
        value.includes("\\") ||
        __spreadArray([], value, true).some(function (character) { return character.charCodeAt(0) < 32; }) ||
        /^[a-z][a-z0-9+.-]*:/iu.test(value) ||
        value.startsWith("//") ||
        /%(?:2e|2f|5c)/iu.test((_b = value.split(/[?#]/u, 1)[0]) !== null && _b !== void 0 ? _b : ""))
        return undefined;
    // A sufficiently deep inert anchor preserves any leading parent segments
    // without using this host's cwd or inventing the application's directory.
    var directory = "/".concat("source/".repeat(value.split("/").length + 1));
    try {
        var resolved = new URL(value, "file://".concat(directory, "entry.js"));
        var path = (0, node_url_1.fileURLToPath)(resolved, { windows: false });
        if (value.startsWith("/"))
            return path;
        var relative = node_path_1.posix.relative(directory, path) || ".";
        // Keep the established explicit source-directory observation spelling.
        return value.startsWith("./") &&
            relative !== "." &&
            !relative.startsWith("../")
            ? "./".concat(relative)
            : relative;
    }
    catch (cause) {
        // Malformed escapes and non-file URL forms remain unknown.
        void cause;
        return undefined;
    }
};
var isSourceFileUrl = function (node) {
    return (t.isCallExpression(node) || t.isNewExpression(node)) &&
        ((0, exports.calleeName)(node.callee) === "URL" ||
            (0, exports.calleeName)(node.callee).endsWith(".URL")) &&
        isFileIdentity((0, exports.argumentNode)(node.arguments[1]));
};
var staticResolvedPath = function (node) {
    var parts = [];
    for (var _i = 0, _a = node.arguments; _i < _a.length; _i++) {
        var argument = _a[_i];
        if (isDirectoryIdentity((0, exports.argumentNode)(argument))) {
            parts.push(null);
            continue;
        }
        var value = t.isNode(argument) ? (0, exports.staticPath)(argument) : undefined;
        // Validate every argument, including those before the last anchor.
        if (value === undefined)
            return undefined;
        parts.push(value);
    }
    var anchor = parts.findLastIndex(function (part) { return part === null || node_path_1.posix.isAbsolute(part); });
    // Relative-only calls depend on the target process cwd, which is unknown.
    if (anchor === -1)
        return undefined;
    // A null anchor is the source directory; preserve its relative projection.
    var path = node_path_1.posix.join.apply(node_path_1.posix, parts.slice(anchor).filter(function (part) { return part !== null; }));
    return path === "/" ? path : path.replace(/\/$/u, "");
};
var isFilesystemPathExpression = function (node) {
    node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    var value = (0, exports.stringValue)(node);
    if (value !== undefined)
        return value.startsWith("/");
    if (isFileIdentity(node) || isDirectoryIdentity(node))
        return true;
    if (t.isBinaryExpression(node, { operator: "+" }))
        return (isFilesystemPathExpression(node.left) ||
            isFilesystemPathExpression(node.right));
    if (t.isCallExpression(node) || t.isNewExpression(node)) {
        var name_1 = (0, exports.calleeName)(node.callee);
        if (name_1.endsWith(".resolve") && staticCallPath(node) !== undefined)
            return true;
        if (name_1 === "URL" || name_1.endsWith(".URL"))
            return isFileIdentity((0, exports.argumentNode)(node.arguments[1]));
        if (name_1 === "fileURLToPath" || name_1.endsWith(".fileURLToPath"))
            return (staticFileUrlPath(node) !== undefined ||
                node.arguments.some(function (argument) {
                    var value = (0, exports.argumentNode)(argument);
                    return value !== undefined && isFilesystemPathExpression(value);
                }));
        return node.arguments.some(function (argument) {
            var value = (0, exports.argumentNode)(argument);
            return value !== undefined && isFilesystemPathExpression(value);
        });
    }
    return false;
};
var isDirectoryIdentity = function (node) {
    if (node !== undefined)
        node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if (isDirectoryPath(node))
        return true;
    if (!t.isCallExpression(node) && !t.isNewExpression(node))
        return false;
    var name = (0, exports.calleeName)(node.callee);
    return ((name === "URL" || name.endsWith(".URL")) &&
        isFileIdentity((0, exports.argumentNode)(node.arguments[1])));
};
/** `__dirname` or the dirname of the source file, as a string. */
var isDirectoryPath = function (node) {
    if (node !== undefined)
        node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if (t.isIdentifier(node, { name: "__dirname" }))
        return true;
    if (!t.isCallExpression(node))
        return false;
    var name = (0, exports.calleeName)(node.callee);
    return ((name === "dirname" || name.endsWith(".dirname")) &&
        isFileIdentity((0, exports.argumentNode)(node.arguments[0])));
};
/** Whether the expression denotes the current module's URL. */
var isImportMetaUrl = function (node) {
    if (node === undefined)
        return false;
    var expression = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if (!t.isMemberExpression(expression))
        return false;
    var object = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(expression.object).node;
    return (t.isMetaProperty(object) &&
        object.meta.name === "import" &&
        object.property.name === "meta" &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyName)(expression.property, expression.computed) ===
            "url");
};
exports.isImportMetaUrl = isImportMetaUrl;
var isFileIdentity = function (node) {
    if (node !== undefined)
        node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if (t.isIdentifier(node, { name: "__filename" }) || (0, exports.isImportMetaUrl)(node))
        return true;
    if (!t.isCallExpression(node))
        return false;
    var name = (0, exports.calleeName)(node.callee);
    return ((name === "fileURLToPath" || name.endsWith(".fileURLToPath")) &&
        isFileIdentity((0, exports.argumentNode)(node.arguments[0])));
};
var XHR_METHODS = new Set([
    "CONNECT",
    "DELETE",
    "GET",
    "HEAD",
    "OPTIONS",
    "PATCH",
    "POST",
    "PUT",
    "TRACE",
]);
/** Legacy URL/path shapes that bypass the overloaded lookup exclusions. */
var isRequestUrlOrPathLiteral = function (value) {
    return /^(?:https?|wss?):\/\//iu.test(value) ||
        value.startsWith("/") ||
        value.startsWith("./") ||
        value.startsWith("../");
};
/** Explicit request references, classified after receiver-specific exclusions. */
var isRequestUrlReference = function (value) {
    if (isRequestUrlOrPathLiteral(value) ||
        value.startsWith("?") ||
        value.startsWith("#"))
        return true;
    // WHATWG accepts HTTP/WS scheme forms without authority slashes. Parse
    // without a base so bare keys stay ambiguous, and keep the source spelling.
    if (!/^(?:https?|wss?):/iu.test(value))
        return false;
    return URL.parse(value) !== null;
};
/**
 * Browsing-context and document `open` take a URL or type first and a target
 * name second. The name is only a spelling, since `parent` or `self` may be a
 * local XHR binding, so it never overrides a literal HTTP method.
 */
var WINDOW_OPEN_CALL = /(?:^|\.)(?:window|self|globalThis|top|parent|opener|frames|document)\.open$/u;
/** Node `fs.open` flag strings, which are never request URLs. */
var FS_OPEN_FLAGS = new Set([
    "a",
    "a+",
    "as",
    "as+",
    "ax",
    "ax+",
    "r",
    "r+",
    "rs",
    "rs+",
    "sa",
    "sa+",
    "sr",
    "sr+",
    "w",
    "w+",
    "wx",
    "wx+",
    "xa",
    "xa+",
    "xw",
    "xw+",
]);
/** Reserved browsing-context names (ASCII case-insensitive). */
var BROWSING_CONTEXT_KEYWORDS = new Set([
    "_blank",
    "_parent",
    "_self",
    "_top",
]);
/**
 * Read `XMLHttpRequest.open(method, url)`. `fs.open(path, "r")` and
 * `window.open(url, "_blank")` share the callee name. A literal method must
 * be an HTTP method; with a computed method, the second literal is a URL
 * unless it is provably an fs flag or a browsing-context keyword, or the
 * receiver is spelled as a browsing context or storage. XHR normalizes the standard
 * methods' case; extension methods such as WebDAV `PROPFIND` are
 * conventionally uppercase tokens.
 */
var xhrOpenUrl = function (name, methodNode, urlNode, receiverFact) {
    var url = (0, exports.stringValue)(urlNode);
    if (url === undefined)
        return undefined;
    // A lexical fact is stronger than the receiver's spelling. In particular,
    // browser Window and Document globals overload `open` with URL/content APIs.
    if (receiverFact === "window")
        return undefined;
    var method = (0, exports.stringValue)(methodNode);
    // IndexedDB and Cache Storage `open` take a name and a version, so a
    // receiver spelled as storage needs a standard HTTP method literal.
    var storage = receiverFact === "local-indexed-db" ||
        receiverFact === "local-cache-storage" ||
        receiverFact === "indexed-db" ||
        receiverFact === "cache-storage" ||
        (0, exports.storageKind)(name) !== undefined;
    if (method === undefined)
        return storage ||
            (receiverFact === undefined && WINDOW_OPEN_CALL.test(name)) ||
            FS_OPEN_FLAGS.has(url) ||
            BROWSING_CONTEXT_KEYWORDS.has(url.toLowerCase())
            ? undefined
            : url;
    return XHR_METHODS.has(method.toUpperCase()) ||
        ((!storage ||
            receiverFact === "local-indexed-db" ||
            receiverFact === "local-cache-storage") &&
            /^[A-Z][A-Z-]*$/u.test(method))
        ? url
        : undefined;
};
var KEYED_COLLECTION_CONSTRUCTORS = new Set([
    "FormData",
    "Headers",
    "Map",
    "Set",
    "URLSearchParams",
    "WeakMap",
    "WeakSet",
]);
/**
 * Whether a get/delete receiver is spelled as a keyed collection: a
 * constructed Map, Set, Headers, FormData, or URLSearchParams, or a
 * `headers`/`searchParams` property. Spelling alone does not prove the
 * binding, so callers keep URL and path literals as requests.
 */
var isKeyedCollectionReceiver = function (callee) {
    callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee).node;
    if (!t.isMemberExpression(callee) && !t.isOptionalMemberExpression(callee))
        return false;
    var receiver = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee.object).node;
    if (t.isNewExpression(receiver)) {
        var constructor = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(receiver.callee).node;
        return (t.isIdentifier(constructor) &&
            KEYED_COLLECTION_CONSTRUCTORS.has(constructor.name));
    }
    if (!t.isMemberExpression(receiver) &&
        !t.isOptionalMemberExpression(receiver))
        return false;
    var property = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(receiver.property, receiver.computed);
    return (property === "headers" ||
        property === "headersList" ||
        property === "searchParams");
};
/** Classify one literal without treating a generic method name as network identity. */
var endpointArgument = function (name, args, callee, receiverFact) {
    var literal = function (value) {
        return value === undefined ? undefined : { kind: "endpoint", value: value };
    };
    if (receiverFact === "window")
        return undefined;
    if (name === "fetch" ||
        name.endsWith(".fetch") ||
        name === "WebSocket" ||
        name === "EventSource" ||
        name.endsWith(".EventSource"))
        return literal((0, exports.stringValue)(args[0]));
    if (name.endsWith(".open")) {
        var value = xhrOpenUrl(name, args[0], args[1], receiverFact);
        if (value === undefined)
            return undefined;
        return {
            kind: (0, exports.stringValue)(args[0]) !== undefined || isRequestUrlReference(value)
                ? "endpoint"
                : "candidate",
            value: value,
        };
    }
    var method = ["get", "post", "put", "patch", "delete", "request"].find(function (candidate) { return name === candidate || name.endsWith(".".concat(candidate)); });
    if (method !== undefined) {
        var value = (0, exports.stringValue)(args[0]);
        // Only get and delete also belong to the keyed-collection APIs, whose
        // keys are header, field, and parameter names rather than URLs or paths.
        // Configuration `get` reads setting keys.
        if (value === undefined)
            return undefined;
        if ((method === "get" || method === "delete") &&
            !isRequestUrlOrPathLiteral(value) &&
            (isKeyedCollectionReceiver(callee) ||
                (method === "get" &&
                    (receiverFact === "configuration" ||
                        receiverFact === "extension-state"))))
            return undefined;
        return {
            kind: isRequestUrlReference(value) ? "endpoint" : "candidate",
            value: value,
        };
    }
    // Beacon URLs are endpoint observations, retaining the upstream API support.
    if (name === "sendBeacon" || name.endsWith(".sendBeacon"))
        return literal((0, exports.stringValue)(args[0]));
    if (name === "loadURL" || name.endsWith(".loadURL"))
        return literal((0, exports.stringValue)(args[0]));
    return undefined;
};
exports.endpointArgument = endpointArgument;
/** Classify a recognized storage API call name. */
var storageKind = function (name) {
    if (name.includes("localStorage."))
        return "local-storage";
    if (name.includes("sessionStorage."))
        return "session-storage";
    if (name.endsWith("indexedDB.open"))
        return "indexed-db";
    if (name.endsWith("caches.open"))
        return "cache-storage";
    if (name === "Database" || name.endsWith(".Database"))
        return "sqlite";
    return undefined;
};
exports.storageKind = storageKind;
/** Produce a dotted callee name through type-erased expression wrappers. */
var calleeName = function (node) {
    node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    var segments = [];
    while (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) {
        // Dynamic keys retain their syntax identity instead of inventing a name.
        segments.push(memberPropertyName(node));
        if (!t.isNode(node.object))
            break;
        node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.object).node;
    }
    var base = t.isIdentifier(node)
        ? node.name
        : t.isImport(node)
            ? "import"
            : "";
    segments.push(base);
    segments.reverse();
    var first = segments.findIndex(function (segment) { return segment !== ""; });
    return first === -1 ? "" : segments.slice(first).join(".");
};
exports.calleeName = calleeName;
/** Read a member property only when its syntax commits an exact name. */
var memberPropertyName = function (node) {
    var _a, _b;
    return (_a = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, node.computed)) !== null && _a !== void 0 ? _a : (node.computed ? "[computed@".concat(String((_b = node.property.start) !== null && _b !== void 0 ? _b : -1), "]") : "");
};
/**
 * Return a string literal value without evaluating an expression. A template
 * literal without substitutions denotes the same exact string.
 */
var stringValue = function (node) {
    if (node === null || node === undefined)
        return undefined;
    var literal = (0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(node);
    return literal.found && typeof literal.value === "string"
        ? literal.value
        : undefined;
};
exports.stringValue = stringValue;
/** Return a string or numeric argument literal. */
var argumentValue = function (node) {
    return t.isNumericLiteral(node) ? String(node.value) : (0, exports.stringValue)(node);
};
exports.argumentValue = argumentValue;
/** Prefix a static argument value when one is available. */
var prefixedArgument = function (prefix, node) {
    var value = (0, exports.argumentValue)(node);
    return value === undefined ? undefined : "".concat(prefix).concat(value);
};
exports.prefixedArgument = prefixedArgument;
/** Retain the exact source span represented by an AST node. */
var sourceSlice = function (source, node) {
    return typeof node.start !== "number" || typeof node.end !== "number"
        ? ""
        : source.slice(node.start, node.end);
};
exports.sourceSlice = sourceSlice;
/** Convert Babel locations into the stable graph source-range shape. */
var range = function (node) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
    return ({
        start: {
            line: (_b = (_a = node.loc) === null || _a === void 0 ? void 0 : _a.start.line) !== null && _b !== void 0 ? _b : 1,
            column: (_d = (_c = node.loc) === null || _c === void 0 ? void 0 : _c.start.column) !== null && _d !== void 0 ? _d : 0,
        },
        end: {
            line: (_h = (_f = (_e = node.loc) === null || _e === void 0 ? void 0 : _e.end.line) !== null && _f !== void 0 ? _f : (_g = node.loc) === null || _g === void 0 ? void 0 : _g.start.line) !== null && _h !== void 0 ? _h : 1,
            column: (_m = (_k = (_j = node.loc) === null || _j === void 0 ? void 0 : _j.end.column) !== null && _k !== void 0 ? _k : (_l = node.loc) === null || _l === void 0 ? void 0 : _l.start.column) !== null && _m !== void 0 ? _m : 0,
        },
    });
};
exports.range = range;
/** Convert exact text offsets into a source range. */
var rangeForOffsets = function (source, start, end) { return ({
    start: pointForOffset(source, start),
    end: pointForOffset(source, end),
}); };
exports.rangeForOffsets = rangeForOffsets;
/** Compare two exact source ranges. */
var sourceRangesEqual = function (left, right) {
    return left !== null &&
        left.start.line === right.start.line &&
        left.start.column === right.start.column &&
        left.end.line === right.end.line &&
        left.end.column === right.end.column;
};
exports.sourceRangesEqual = sourceRangesEqual;
var pointForOffset = function (source, offset) {
    var _a, _b;
    var before = source.slice(0, offset);
    // Match JavaScript line terminators, treating CRLF as a single newline.
    var lines = before.split(/\r\n|[\n\r\u2028\u2029]/u);
    return { line: lines.length, column: (_b = (_a = lines.at(-1)) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0 };
};
/** Observe known bundler/framework marker strings without claiming dependency use. */
var detectVendors = function (source) {
    return vendorPatterns.flatMap(function (_a) {
        var name = _a.name, patterns = _a.patterns;
        return patterns.some(function (pattern) { return source.includes(pattern); }) ? [name] : [];
    });
};
exports.detectVendors = detectVendors;
/** Commit the static semantic content used to deduplicate registrations. */
var registrationKey = function (registration) {
    // Collision-free tuple: chunk/module keys are variable-length source-derived
    // lists, so NUL-joins would collapse ["a\0b"] with ["a", "b"].
    return (0, unicodeCodePointOrder_js_1.compositeKey)([
        registration.runtime,
        registration.chunk_keys,
        String(registration.unknown_chunk_keys),
        // Equal factory tables can be registered with different runtime callbacks.
        // Both early collection and finalization must retain those recovered facts.
        registration.runtime_require_name,
        registration.runtime_module_cache_status,
        registration.entry_module_keys,
        String(registration.unknown_entry_module_keys),
        registration.async_chunk_keys,
        String(registration.unknown_async_chunk_keys),
        registration.modules.map(function (_a) {
            var key = _a.module_key, digest = _a.source_sha256;
            return [
                key,
                digest,
            ];
        }),
    ]);
};
exports.registrationKey = registrationKey;
/** Sort values by a deterministic unique semantic key. */
var sortedUnique = function (values, key) {
    return __spreadArray([], new Map(values.map(function (value) { return [key(value), value]; })).values(), true).sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(key(left), key(right)); });
};
exports.sortedUnique = sortedUnique;
/** Hash exact UTF-8 source text. */
var sha256Text = function (value) {
    return (0, node_crypto_1.createHash)("sha256").update(value).digest("hex");
};
exports.sha256Text = sha256Text;
/** Recognized route-construction call suffixes. */
exports.STATIC_ROUTE_CALL_NAMES = [
    "route",
    "addRoute",
    "useRoutes",
    "createBrowserRouter",
    "createHashRouter",
];
var vendorPatterns = [
    { name: "webpack", patterns: ["__webpack_require__", "webpackChunk"] },
    { name: "Rspack", patterns: ["__webpack_require__.f", "rspackChunk"] },
    { name: "Vite", patterns: ["__vite__", "import.meta.hot"] },
    { name: "Rollup", patterns: ["ROLLUP_FILE_URL", "import.meta.ROLLUP"] },
    { name: "esbuild", patterns: ["__commonJS", "__esm"] },
    { name: "React", patterns: ["React.createElement", "react/jsx-runtime"] },
    { name: "Vue", patterns: ["__VUE__", "createApp("] },
    { name: "Next.js", patterns: ["__NEXT_DATA__", "/_next/"] },
    { name: "Angular", patterns: ["ɵɵdefineComponent"] },
    { name: "Svelte", patterns: ["svelte/internal"] },
];
