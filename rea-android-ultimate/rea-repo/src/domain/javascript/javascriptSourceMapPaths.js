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
exports.resolveJavaScriptSourceMapUrl = exports.resolveJavaScriptSourceMapReferences = exports.javascriptSourceMapReferenceSchema = void 0;
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var trace_mapping_1 = require("@jridgewell/trace-mapping");
var zod_1 = require("zod");
/** Map-scoped source declaration and its path interpretation for matching. */
exports.javascriptSourceMapReferenceSchema = zod_1.z.strictObject({
    source_name: zod_1.z.string(),
    source_root: zod_1.z.string().nullable(),
    map_path: zod_1.z.string().min(1),
    resolution: zod_1.z.discriminatedUnion("kind", [
        zod_1.z.strictObject({
            kind: zod_1.z.enum(["artifact-relative", "suffix"]),
            path: zod_1.z.string().min(1),
        }),
        zod_1.z.strictObject({
            kind: zod_1.z.literal("unresolved"),
            reason: zod_1.z.string().min(1),
        }),
    ]),
});
/** Interpret declarations together once at their source-map ingestion boundary. */
var resolveJavaScriptSourceMapReferences = function (sourceNames, sourceRoot, mapPath) {
    if (sourceNames.length === 0)
        return [];
    var resolvedSources = resolveSourceMapUrls(sourceNames.map(function (sourceName) { return sourceName !== null && sourceName !== void 0 ? sourceName : ""; }), sourceRoot, "");
    return sourceNames.map(function (sourceName, index) {
        if (sourceName === null)
            return null;
        var reference = resolvedSources[index];
        if (reference === undefined)
            throw new TypeError("TraceMap did not resolve source declaration ".concat(String(index)));
        return {
            source_name: sourceName,
            source_root: sourceRoot,
            map_path: mapPath,
            resolution: resolveJavaScriptSourceMapPath(reference, mapPath),
        };
    });
};
exports.resolveJavaScriptSourceMapReferences = resolveJavaScriptSourceMapReferences;
/** Resolve a source declaration using the same pinned format implementation as map consumers. */
var resolveJavaScriptSourceMapUrl = function (source, sourceRoot, mapUrl) {
    var resolved = resolveSourceMapUrls([source !== null && source !== void 0 ? source : ""], sourceRoot, mapUrl)[0];
    if (resolved === undefined)
        throw new TypeError("TraceMap did not resolve its single source declaration");
    return resolved;
};
exports.resolveJavaScriptSourceMapUrl = resolveJavaScriptSourceMapUrl;
var resolveSourceMapUrls = function (sources, sourceRoot, mapUrl) {
    return new trace_mapping_1.TraceMap(__assign(__assign({ version: 3, names: [], sources: sources }, (sourceRoot == null ? {} : { sourceRoot: sourceRoot })), { mappings: "" }), mapUrl).resolvedSources;
};
/** Resolve a source-map URL reference without changing its recorded identity. */
var resolveJavaScriptSourceMapPath = function (source, mapPath) {
    var _a, _b, _c;
    var portable = source.replaceAll("\\", "/");
    var windowsPath = /^[a-z]:\//iu.test(portable) || source.startsWith("\\\\");
    // Preserve parent traversal rather than letting URL resolution clamp at '/'.
    var anchor = "/".concat("source/".repeat(portable.split("/").length + 1));
    var directory = node_path_1.posix.join(anchor, node_path_1.posix.dirname(mapPath));
    var base = (0, node_url_1.pathToFileURL)("".concat(directory, "/"), { windows: false });
    var absolute = windowsPath ? windowsFileUrl(source) : URL.parse(source);
    var resolved = windowsPath ? absolute : URL.parse(source, base);
    if (resolved === null)
        return {
            kind: "unresolved",
            reason: "Source reference is not a valid URL or filesystem path.",
        };
    if (!resolved.pathname.startsWith("/"))
        return {
            kind: "unresolved",
            reason: "Source reference uses a non-hierarchical URL without a file pathname.",
        };
    if (resolved.pathname.endsWith("/"))
        return {
            kind: "unresolved",
            reason: "Source reference names a directory rather than a file.",
        };
    // Reject separators in declarations, not escaped literal names in the owned base.
    var declaredPath = windowsPath
        ? ((_a = absolute === null || absolute === void 0 ? void 0 : absolute.pathname) !== null && _a !== void 0 ? _a : "")
        : ((_c = (_b = URL.parse(source, "file:///")) === null || _b === void 0 ? void 0 : _b.pathname) !== null && _c !== void 0 ? _c : "");
    if (/%(?:2f|5c)/iu.test(declaredPath))
        return {
            kind: "unresolved",
            reason: "Source reference contains an encoded path separator.",
        };
    var relative = absolute === null
        ? !portable.startsWith("/")
        : absolute.href !== resolved.href;
    var path = decodedUrlPath(resolved);
    if (path === null)
        return {
            kind: "unresolved",
            reason: "Source reference has malformed URL encoding or an invalid file URL.",
        };
    var value = relative
        ? node_path_1.posix.relative(anchor, path)
        : path.replace(/^\/+/, "");
    if (value === "" || value === ".." || value.startsWith("../"))
        return {
            kind: "unresolved",
            reason: "Source reference resolves outside the inventoried artifact.",
        };
    return { path: value, kind: relative ? "artifact-relative" : "suffix" };
};
// Reject URL delimiters/escapes before IDNA can truncate or decode the host.
var unusableHost = /[\0\t\n\r #/:<>?@[\\\]^|%]/u;
// URL/IDNA validation also rejects Unicode hosts that normalize to empty.
var carriesUsableHost = function (host) {
    return !unusableHost.test(host) && (0, node_url_1.domainToASCII)(host) !== "";
};
var windowsFileUrl = function (path) {
    var _a;
    // A malformed UNC host aborts pathToFileURL() on the Node builds this
    // package admits, so decline the reference before handing the path over
    // rather than trusting a TypeError that never arrives.
    if (path.startsWith("\\\\") &&
        !carriesUsableHost((_a = path.slice(2).split("\\")[0]) !== null && _a !== void 0 ? _a : ""))
        return null;
    try {
        return (0, node_url_1.pathToFileURL)(path, { windows: true });
    }
    catch (cause) {
        if (cause instanceof TypeError)
            return null;
        throw cause;
    }
};
var decodedUrlPath = function (url) {
    try {
        if (url.protocol === "file:") {
            var windows = url.hostname !== "" && url.hostname !== "localhost";
            var path = (0, node_url_1.fileURLToPath)(url, { windows: windows });
            return windows ? path.replaceAll("\\", "/") : path;
        }
        return "".concat(url.host).concat(decodeURIComponent(url.pathname));
    }
    catch (cause) {
        if (cause instanceof URIError || cause instanceof TypeError)
            return null;
        throw cause;
    }
};
