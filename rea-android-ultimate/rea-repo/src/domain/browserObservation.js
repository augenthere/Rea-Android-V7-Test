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
exports.sanitizeEndpointCandidate = exports.sanitizeBrowserUrl = exports.sanitizedBrowserUrlSchema = exports.inspectWebPageInputSchema = exports.inspectWebPageWithSourceInputSchema = exports.listBrowserTargetsInputSchema = exports.browserAllowedOriginsSchema = exports.recordedBrowserObservationEndpointSchema = exports.browserObservationEndpointSchema = exports.browserEndpointSchema = exports.isLiteralLoopbackHostname = exports.browserOriginSchema = void 0;
var zod_1 = require("zod");
var urlComponents_js_1 = require("./urlComponents.js");
var recordedTransportUrl_js_1 = require("./recordedTransportUrl.js");
var parseExactOrigin = function (value) {
    var url;
    try {
        url = new URL(value);
    }
    catch (cause) {
        // Invalid input is represented by the undefined return.
        void cause;
        return undefined;
    }
    if ((url.protocol !== "http:" && url.protocol !== "https:") ||
        url.hostname.includes("*") ||
        url.username !== "" ||
        url.password !== "" ||
        url.pathname !== "/" ||
        (0, urlComponents_js_1.urlDeclaresQueryOrFragment)(url))
        return undefined;
    return url.origin;
};
/** Exact normalized HTTP(S) authority used for browser observation scope. */
exports.browserOriginSchema = zod_1.z
    .string()
    .min(1)
    .transform(function (value, context) {
    var origin = parseExactOrigin(value);
    if (origin === undefined) {
        context.addIssue({
            code: "custom",
            message: "Expected one exact HTTP(S) origin without a path or wildcard",
        });
        return zod_1.z.NEVER;
    }
    return origin;
});
/** Recognize the URL API's bracketed IPv6 form and normalized bare literals. */
var isLiteralLoopbackHostname = function (hostname) {
    return hostname === "127.0.0.1" || hostname === "[::1]" || hostname === "::1";
};
exports.isLiteralLoopbackHostname = isLiteralLoopbackHostname;
var HTTP_ENDPOINT_MESSAGE = "CDP endpoint must be an explicit-port HTTP URL on 127.0.0.1 or ::1";
var BROWSER_SOCKET_PATH = "/devtools/browser/";
var REDACTED_BROWSER_SOCKET_PATH = "".concat(BROWSER_SOCKET_PATH, "[REDACTED]");
/** Normalized origin of an accepted loopback CDP HTTP discovery endpoint. */
var httpDiscoveryOrigin = function (url) {
    return url.protocol === "http:" &&
        (0, exports.isLiteralLoopbackHostname)(url.hostname) &&
        url.port !== "" &&
        url.username === "" &&
        url.password === "" &&
        url.pathname === "/" &&
        !(0, urlComponents_js_1.urlDeclaresQueryOrFragment)(url)
        ? url.origin
        : undefined;
};
/** Scheme and authority of an accepted loopback CDP browser WebSocket. */
var browserSocketAuthority = function (url) {
    var id = url.pathname.slice(BROWSER_SOCKET_PATH.length);
    return url.protocol === "ws:" &&
        (0, exports.isLiteralLoopbackHostname)(url.hostname) &&
        url.port !== "" &&
        url.username === "" &&
        url.password === "" &&
        !(0, urlComponents_js_1.urlDeclaresQueryOrFragment)(url) &&
        url.pathname.startsWith(BROWSER_SOCKET_PATH) &&
        id.length > 0 &&
        !id.includes("/")
        ? "".concat(url.protocol, "//").concat(url.host)
        : undefined;
};
/** Loopback-only HTTP endpoint accepted for a user-owned CDP browser. */
exports.browserEndpointSchema = zod_1.z
    .string()
    .min(1)
    .transform(function (value, context) {
    var url = URL.parse(value);
    var origin = url === null ? undefined : httpDiscoveryOrigin(url);
    if (origin !== undefined)
        return origin;
    context.addIssue({
        code: "custom",
        message: url === null ? "Invalid CDP endpoint URL" : HTTP_ENDPOINT_MESSAGE,
    });
    return zod_1.z.NEVER;
});
/** Loopback CDP HTTP discovery origin or browser WebSocket URL. */
exports.browserObservationEndpointSchema = zod_1.z
    .string()
    .min(1)
    .describe("Literal loopback CDP endpoint: http://127.0.0.1:PORT, or ws://127.0.0.1:PORT/devtools/browser/ID.")
    .transform(function (value, context) {
    var url = URL.parse(value);
    if (url === null) {
        context.addIssue({ code: "custom", message: "Invalid CDP endpoint URL" });
        return zod_1.z.NEVER;
    }
    var origin = httpDiscoveryOrigin(url);
    if (origin !== undefined)
        return { transport: "http_discovery", url: origin, recorded: origin };
    var authority = browserSocketAuthority(url);
    if (authority !== undefined)
        return {
            transport: "browser_websocket",
            url: url.href,
            recorded: "".concat(authority).concat(REDACTED_BROWSER_SOCKET_PATH),
        };
    context.addIssue({
        code: "custom",
        message: url.protocol === "ws:"
            ? "CDP browser WebSocket must be ws://127.0.0.1:PORT/devtools/browser/ID or ws://[::1]:PORT/devtools/browser/ID"
            : HTTP_ENDPOINT_MESSAGE,
    });
    return zod_1.z.NEVER;
});
/** Evidence form of a passive browser endpoint, with any socket identifier redacted. */
exports.recordedBrowserObservationEndpointSchema = zod_1.z
    .string()
    .min(1)
    .refine(function (value) {
    var url = URL.parse(value);
    return (url !== null &&
        (httpDiscoveryOrigin(url) !== undefined ||
            (browserSocketAuthority(url) !== undefined &&
                url.pathname === REDACTED_BROWSER_SOCKET_PATH)));
}, {
    message: "Recorded CDP endpoint must be a loopback HTTP origin or a redacted browser WebSocket URL",
});
exports.browserAllowedOriginsSchema = zod_1.z
    .array(exports.browserOriginSchema)
    .transform(function (origins) { return Array.from(new Set(origins)).sort(); })
    .default([]);
var browserInput = {
    cdp_endpoint: exports.browserObservationEndpointSchema,
    allowed_origins: exports.browserAllowedOriginsSchema,
};
/** Public input for complete discovery, optionally filtered by exact origin. */
exports.listBrowserTargetsInputSchema = zod_1.z.strictObject(__assign({}, browserInput));
var inspectWebPageInputFacts = __assign(__assign({}, browserInput), { target_id: zod_1.z.string().trim().min(1), observation_ms: zod_1.z.number().int().min(0).default(500), include_accessibility_text: zod_1.z.boolean().default(false), include_console_text: zod_1.z.boolean().default(false), include_json_body_shapes: zod_1.z.boolean().default(false), include_websocket_shapes: zod_1.z.boolean().default(false), include_storage_keys: zod_1.z.boolean().default(false), include_storage_fingerprints: zod_1.z.boolean().default(false) });
var inspectWebPageWithoutSourceSchema = zod_1.z.strictObject(__assign(__assign({}, inspectWebPageInputFacts), { include_script_sources: zod_1.z.literal(false).optional().default(false) }));
var inspectWebPageWithSourceShapeSchema = zod_1.z.strictObject(__assign(__assign({}, inspectWebPageInputFacts), { include_script_sources: zod_1.z.literal(true).default(true) }));
var refineInspectWebPageInput = function (input, context) {
    if (input.include_storage_fingerprints && !input.include_storage_keys)
        context.addIssue({
            code: "custom",
            path: ["include_storage_fingerprints"],
            message: "Storage fingerprints require storage key capture",
        });
};
/** Caller schema for source-capturing inspection and bundle analysis. */
exports.inspectWebPageWithSourceInputSchema = inspectWebPageWithSourceShapeSchema.superRefine(refineInspectWebPageInput);
/** Caller-visible schema for one passive inspection. */
exports.inspectWebPageInputSchema = zod_1.z.discriminatedUnion("include_script_sources", [
    inspectWebPageWithoutSourceSchema.superRefine(refineInspectWebPageInput),
    inspectWebPageWithSourceShapeSchema
        .extend({
        include_script_sources: zod_1.z.literal(true),
    })
        .superRefine(refineInspectWebPageInput),
]);
exports.sanitizedBrowserUrlSchema = zod_1.z.object({
    url: zod_1.z.string(),
    origin: zod_1.z.string().nullable(),
    query_parameter_names: zod_1.z.array(zod_1.z.string()),
    redacted: zod_1.z.boolean(),
});
/** Preserve local URL data while removing only URL userinfo credentials. */
var sanitizeBrowserUrl = function (value) {
    var parsed;
    try {
        parsed = new URL(value);
    }
    catch (cause) {
        // Unparseable input is preserved verbatim in the sanitized result.
        void cause;
        return {
            url: value,
            origin: null,
            query_parameter_names: [],
            redacted: false,
        };
    }
    var hadCredentials = parsed.username !== "" || parsed.password !== "";
    var names = __spreadArray([], (0, recordedTransportUrl_js_1.parseUrlQueryParameterNames)(parsed.search), true);
    var sanitizedUrl = hadCredentials
        ? removeUrlUserInfo(value, parsed)
        : value;
    return {
        url: sanitizedUrl,
        origin: parsed.origin === "null" ? null : parsed.origin,
        query_parameter_names: names,
        redacted: hadCredentials,
    };
};
exports.sanitizeBrowserUrl = sanitizeBrowserUrl;
var removeUrlUserInfo = function (value, parsed) {
    var schemeSeparator = value.indexOf("://");
    var authorityStart = schemeSeparator < 0
        ? value.startsWith("//")
            ? 2
            : -1
        : schemeSeparator + 3;
    if (authorityStart < 0)
        return credentialFreeHref(parsed);
    var remaining = value.slice(authorityStart);
    var delimiter = remaining.search(/[/?#]/u);
    var authorityEnd = delimiter < 0 ? value.length : authorityStart + delimiter;
    var authority = value.slice(authorityStart, authorityEnd);
    var userInfoEnd = authority.lastIndexOf("@");
    if (userInfoEnd < 0)
        return credentialFreeHref(parsed);
    var candidate = "".concat(value.slice(0, authorityStart)).concat(authority.slice(userInfoEnd + 1)).concat(value.slice(authorityEnd));
    try {
        var candidateUrl = new URL(candidate);
        return candidateUrl.username === "" && candidateUrl.password === ""
            ? candidate
            : credentialFreeHref(parsed);
    }
    catch (cause) {
        // Fallback to the already-sanitized href when the candidate is invalid.
        void cause;
        return credentialFreeHref(parsed);
    }
};
var credentialFreeHref = function (parsed) {
    parsed.username = "";
    parsed.password = "";
    return parsed.href;
};
/** Normalize endpoint candidates without discarding local query or fragment data. */
var sanitizeEndpointCandidate = function (value) {
    return (0, exports.sanitizeBrowserUrl)(value).url;
};
exports.sanitizeEndpointCandidate = sanitizeEndpointCandidate;
