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
exports.safeResponseMetadata = void 0;
var browserObservation_js_1 = require("../domain/browserObservation.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
/** Normalize an allowlisted subset of response metadata and discard raw headers. */
var safeResponseMetadata = function (requestId, url, response, allowedOrigins) {
    var headers = normalizedHeaders(response.headers);
    var links = parseLinks(headers.get("link"), url, allowedOrigins);
    var csp = parseCsp(headers.get("content-security-policy"), url, allowedOrigins);
    var agentHints = __spreadArray(__spreadArray(__spreadArray([], links.flatMap(function (link) {
        return link.rel.some(isAgentRel)
            ? [agentHint("link_rel", link.rel.join(" "), link.href)]
            : [];
    }), true), agentHeaderNames.flatMap(function (name) {
        return headers.has(name) ? [agentHint("response_header", name, null)] : [];
    }), true), wellKnownHint(url), true);
    return {
        response: {
            request_id: requestId,
            url: url,
            mime_type: boundedHeader((0, CdpCaptureValues_js_1.cdpStringValue)(response.mimeType)),
            content_length: contentLength(headers.get("content-length")),
            content_encoding: boundedHeader(headers.get("content-encoding")),
            csp: csp,
            links: links,
            policies: {
                coop: policyToken(headers.get("cross-origin-opener-policy")),
                coep: policyToken(headers.get("cross-origin-embedder-policy")),
                corp: policyToken(headers.get("cross-origin-resource-policy")),
                referrer_policy: referrerPolicy(headers.get("referrer-policy")),
                x_content_type_options: policyToken(headers.get("x-content-type-options")),
                permissions_policy_features: permissionFeatures(headers.get("permissions-policy")),
            },
        },
        agentHints: agentHints,
    };
};
exports.safeResponseMetadata = safeResponseMetadata;
var normalizedHeaders = function (value) {
    if (typeof value !== "object" || value === null || Array.isArray(value))
        return new Map();
    var headers = new Map();
    for (var _i = 0, _a = Object.entries(value); _i < _a.length; _i++) {
        var _b = _a[_i], name_1 = _b[0], raw = _b[1];
        var normalized = name_1.toLowerCase();
        var header = typeof raw === "string"
            ? raw
            : typeof raw === "number" && Number.isFinite(raw)
                ? String(raw)
                : undefined;
        if (header !== undefined)
            headers.set(normalized, header);
    }
    return headers;
};
var parseCsp = function (value, baseUrl, allowedOrigins) {
    var directives = [];
    var nonceCount = 0;
    var hashCount = 0;
    for (var _i = 0, _a = (value !== null && value !== void 0 ? value : "").split(";"); _i < _a.length; _i++) {
        var rawDirective = _a[_i];
        var _b = rawDirective.trim().split(/\s+/u), rawName = _b[0], tokens = _b.slice(1);
        var name_2 = (rawName !== null && rawName !== void 0 ? rawName : "").toLowerCase();
        if (!/^[a-z][a-z0-9\x2d]*$/u.test(name_2))
            continue;
        var sources = [];
        for (var _c = 0, tokens_1 = tokens; _c < tokens_1.length; _c++) {
            var token = tokens_1[_c];
            var lower = token.toLowerCase();
            if (lower.startsWith("'nonce-")) {
                nonceCount += 1;
                continue;
            }
            if (lower.startsWith("'sha256-") ||
                lower.startsWith("'sha384-") ||
                lower.startsWith("'sha512-")) {
                hashCount += 1;
                continue;
            }
            sources.push(cspSource(token, baseUrl, allowedOrigins));
        }
        directives.push({ name: name_2, sources: sources });
    }
    return { directives: directives, nonce_count: nonceCount, hash_count: hashCount };
};
var cspSource = function (token, baseUrl, allowedOrigins) {
    var lower = token.toLowerCase();
    if (/^'[a-z0-9\x2d]+'$/u.test(lower))
        return { kind: "keyword", value: lower };
    if (/^[a-z][a-z0-9+.\x2d]*:$/u.test(lower))
        return { kind: "scheme", value: lower };
    var hostOrigin = cspHostSourceOrigin(token, baseUrl);
    if (hostOrigin === undefined)
        return { kind: "other", value: null };
    return hostOrigin !== null && allowedOrigins.has(hostOrigin)
        ? { kind: "approved_origin", value: hostOrigin }
        : { kind: "external_origin", value: null };
};
/**
 * Resolve a CSP host-source (CSP3 §2.3.1) to the single origin it names. A
 * scheme-less source inherits the protected resource's scheme instead of being
 * resolved as a page-relative path. Returns `null` for a recognized wildcard
 * host or port, which denotes a set of origins rather than one origin, and
 * `undefined` when the token is not a host-source at all.
 */
var cspHostSourceOrigin = function (token, baseUrl) {
    var _a, _b;
    var match = /^(?:([a-z][a-z0-9+.\x2d]*):\/\/)?([^\x2f?#]+)(?:\/[^?#]*)?$/iu.exec(token);
    var authority = match === null || match === void 0 ? void 0 : match[2];
    if (authority === undefined || authority.length === 0)
        return undefined;
    var scheme = (_b = ((_a = match === null || match === void 0 ? void 0 : match[1]) !== null && _a !== void 0 ? _a : schemeOf(baseUrl))) === null || _b === void 0 ? void 0 : _b.toLowerCase();
    if (scheme === undefined || !/^[a-z][a-z0-9+.\x2d]*$/u.test(scheme))
        return undefined;
    if (!/^(?:\*|(?:\*\.)?[a-z0-9\x2d]+(?:\.[a-z0-9\x2d]+)*\.?)(?::(?:\*|\d+))?$/iu.test(authority))
        return undefined;
    if (authority.includes("*"))
        return null;
    try {
        var parsed = new URL("".concat(scheme, "://").concat(authority));
        return parsed.username === "" &&
            parsed.password === "" &&
            parsed.pathname === "/" &&
            parsed.origin !== "null"
            ? parsed.origin
            : undefined;
    }
    catch (cause) {
        // Authorities that are not a bare host[:port] are classified as other.
        void cause;
        return undefined;
    }
};
var schemeOf = function (baseUrl) {
    try {
        return new URL(baseUrl).protocol.replace(/:$/u, "");
    }
    catch (cause) {
        // An unparseable protected-resource URL cannot lend a scheme.
        void cause;
        return undefined;
    }
};
var parseLinks = function (value, baseUrl, allowedOrigins) {
    var _a, _b, _c;
    var links = [];
    for (var _i = 0, _d = splitLinkHeader(value !== null && value !== void 0 ? value : ""); _i < _d.length; _i++) {
        var entry = _d[_i];
        var match = /^\s*<([^>]*)>(.*)$/u.exec(entry);
        if (match === null)
            continue;
        var parameters = linkParameters((_a = match[2]) !== null && _a !== void 0 ? _a : "");
        var destination = safeDestination((_b = match[1]) !== null && _b !== void 0 ? _b : "", baseUrl, allowedOrigins);
        links.push({
            href: destination.url,
            destination_scope: destination.scope,
            rel: ((_c = parameters.get("rel")) !== null && _c !== void 0 ? _c : "")
                .toLowerCase()
                .split(/\s+/u)
                .filter(Boolean),
            as: boundedHeader(parameters.get("as")),
            type: boundedHeader(parameters.get("type")),
            crossorigin: boundedHeader(parameters.get("crossorigin")),
        });
    }
    return links;
};
var splitLinkHeader = function (value, delimiter) {
    if (delimiter === void 0) { delimiter = ","; }
    var entries = [];
    var start = 0;
    var quoted = false;
    var escaped = false;
    var target = false;
    for (var index = 0; index < value.length; index += 1) {
        var character = value[index];
        if (quoted) {
            if (escaped)
                escaped = false;
            else if (character === "\\")
                escaped = true;
            else if (character === '"')
                quoted = false;
            continue;
        }
        if (character === '"' && !target)
            quoted = true;
        else if (delimiter === "," && character === "<")
            target = true;
        else if (delimiter === "," && character === ">")
            target = false;
        else if (character === delimiter && !target) {
            entries.push(value.slice(start, index));
            start = index + 1;
        }
    }
    entries.push(value.slice(start));
    return entries;
};
var linkParameters = function (value) {
    var parameters = new Map();
    for (var _i = 0, _a = splitLinkHeader(value, ";").slice(1); _i < _a.length; _i++) {
        var raw = _a[_i];
        var separator = raw.indexOf("=");
        var name_3 = (separator < 0 ? raw : raw.slice(0, separator))
            .trim()
            .toLowerCase();
        if (!/^[a-z][a-z0-9\x2d]*$/u.test(name_3))
            continue;
        var parameter = separator < 0 ? "" : raw.slice(separator + 1).trim();
        parameters.set(name_3, unquote(parameter));
    }
    return parameters;
};
var safeDestination = function (value, baseUrl, allowedOrigins) {
    try {
        var parsed = new URL(value, baseUrl);
        var sanitized = (0, browserObservation_js_1.sanitizeBrowserUrl)(parsed.href).url;
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:")
            return { url: sanitized, scope: "unsupported" };
        if (!allowedOrigins.has(parsed.origin))
            return { url: sanitized, scope: "outside_policy" };
        return { url: sanitized, scope: "approved" };
    }
    catch (cause) {
        // Unparseable link values keep their raw text for the analyst.
        void cause;
        return { url: value, scope: "unsupported" };
    }
};
var permissionFeatures = function (value) {
    return __spreadArray([], new Set((value !== null && value !== void 0 ? value : "")
        .split(",")
        .map(function (entry) { var _a, _b; return (_b = (_a = entry.split("=", 1)[0]) === null || _a === void 0 ? void 0 : _a.trim().toLowerCase()) !== null && _b !== void 0 ? _b : ""; })
        .filter(function (feature) { return /^[a-z][a-z0-9\x2d]*$/u.test(feature); })), true).sort();
};
var wellKnownHint = function (url) {
    try {
        var path = new URL(url).pathname.toLowerCase();
        return wellKnownAgentPaths.has(path)
            ? [agentHint("well_known_resource", path, (0, browserObservation_js_1.sanitizeBrowserUrl)(url).url)]
            : [];
    }
    catch (cause) {
        // Non-URL input yields no well-known hint.
        void cause;
        return [];
    }
};
var agentHint = function (mechanism, declaration, url) { return ({
    mechanism: mechanism,
    declaration: declaration,
    url: url,
    trust: "page-declared-untrusted",
}); };
var isAgentRel = function (value) {
    return ["mcp", "model-context", "ai-plugin", "service-desc"].includes(value);
};
var referrerPolicies = new Set([
    "no-referrer",
    "no-referrer-when-downgrade",
    "same-origin",
    "origin",
    "strict-origin",
    "origin-when-cross-origin",
    "strict-origin-when-cross-origin",
    "unsafe-url",
]);
var referrerPolicy = function (value) {
    var policy = null;
    for (var _i = 0, _a = (value !== null && value !== void 0 ? value : "").split(","); _i < _a.length; _i++) {
        var raw = _a[_i];
        var token = raw.trim().toLowerCase();
        if (token === "")
            continue;
        if (!/^[a-z\x2d]+$/u.test(token))
            return null;
        if (referrerPolicies.has(token))
            policy = token;
    }
    return policy;
};
var policyToken = function (value) {
    var token = (value !== null && value !== void 0 ? value : "").trim().toLowerCase();
    return /^[a-z][a-z0-9_.\x2d]*$/u.test(token) ? token : null;
};
// RFC 9110 section 8.6: Content-Length = 1*DIGIT. Other spellings declare no length.
var contentLength = function (value) {
    var token = (value !== null && value !== void 0 ? value : "").trim();
    if (!/^[0-9]+$/u.test(token))
        return null;
    var length = Number(token);
    return Number.isSafeInteger(length) ? length : null;
};
var boundedHeader = function (value) {
    return value === undefined ? null : value.trim().toLowerCase();
};
var unquote = function (value) {
    return value.startsWith('"') && value.endsWith('"') ? value.slice(1, -1) : value;
};
var agentHeaderNames = ["x-model-context", "x-webmcp", "mcp-server"];
var wellKnownAgentPaths = new Set([
    "/.well-known/ai-plugin.json",
    "/.well-known/mcp",
    "/.well-known/model-context",
]);
