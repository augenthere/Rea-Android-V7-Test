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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
exports.readCdpJson = exports.parseCdpEndpointValue = exports.hasCdpTargetWebSocket = exports.cdpTargetWebSocket = exports.discoverCdpBrowserSocket = exports.withCdpDiscoveryDeadline = exports.discoverCdpEndpoint = void 0;
var node_http_1 = require("node:http");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var browserObservation_js_1 = require("../domain/browserObservation.js");
var urlComponents_js_1 = require("../domain/urlComponents.js");
var safeJson_js_1 = require("../domain/safeJson.js");
var endpointVersionSchema = zod_1.z.object({
    Browser: zod_1.z.string().min(1),
    "Protocol-Version": zod_1.z.string().min(1),
    "User-Agent": zod_1.z.string(),
    "V8-Version": zod_1.z.string(),
    "WebKit-Version": zod_1.z.string(),
    webSocketDebuggerUrl: zod_1.z.string().min(1),
});
var endpointTargetSchema = zod_1.z.object({
    id: zod_1.z.string().min(1),
    type: zod_1.z.string().min(1),
    title: zod_1.z.string().default(""),
    url: zod_1.z.string(),
    attached: zod_1.z.boolean().nullable().optional(),
    webSocketDebuggerUrl: zod_1.z.string().min(1).optional(),
});
var endpointTargetsSchema = zod_1.z.array(endpointTargetSchema);
/** Per-response bounds for loopback CDP discovery documents. */
var CDP_DISCOVERY_RESPONSE_LIMITS = {
    bytes: 8 * 1024 * 1024,
    timeoutMs: 10000,
};
var browserSocketVersionSchema = zod_1.z.object({
    protocolVersion: zod_1.z.string().min(1),
    product: zod_1.z.string().min(1),
    revision: zod_1.z.string(),
    userAgent: zod_1.z.string(),
    jsVersion: zod_1.z.string(),
});
var browserSocketTargetsSchema = zod_1.z.object({
    targetInfos: zod_1.z.array(zod_1.z.object({
        targetId: zod_1.z.string().min(1),
        type: zod_1.z.string().min(1),
        title: zod_1.z.string().default(""),
        url: zod_1.z.string(),
        attached: zod_1.z.boolean().optional(),
    })),
});
/** Read CDP discovery endpoints without following redirects. */
var discoverCdpEndpoint = function (endpoint, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var versionInput, targetsInput, version, targets;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, exports.readCdpJson)(new URL("/json/version", endpoint), operation, signal)];
            case 1:
                versionInput = _a.sent();
                return [4 /*yield*/, (0, exports.readCdpJson)(new URL("/json/list", endpoint), operation, signal)];
            case 2:
                targetsInput = _a.sent();
                version = (0, exports.parseCdpEndpointValue)(endpointVersionSchema, versionInput, operation);
                targets = (0, exports.parseCdpEndpointValue)(endpointTargetsSchema, targetsInput, operation);
                return [2 /*return*/, {
                        webSocket: safeCdpWebSocketEndpoint(endpoint, version.webSocketDebuggerUrl, operation),
                        version: {
                            product: version.Browser,
                            protocol_version: version["Protocol-Version"],
                            revision: version["WebKit-Version"],
                            user_agent: version["User-Agent"],
                            js_version: version["V8-Version"],
                        },
                        targets: targets.map(function (target) {
                            var _a;
                            return (__assign({ id: target.id, type: target.type, title: sanitizeTargetTitle(target.title, target.url), url: target.url, attached: (_a = target.attached) !== null && _a !== void 0 ? _a : null }, targetWebSocket(endpoint, target, operation)));
                        }),
                    }];
        }
    });
}); };
exports.discoverCdpEndpoint = discoverCdpEndpoint;
/**
 * Run browser-socket discovery work, including its WebSocket handshake, under
 * the HTTP discovery deadline. Reaching the deadline is a timeout, not a
 * caller cancellation, so the internal abort is not carried as its cause.
 */
var withCdpDiscoveryDeadline = function (operation_1, signal_1, work_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([operation_1, signal_1, work_1], args_1, true), void 0, function (operation, signal, work, timeoutMs) {
        var deadline, timer, cause_1;
        if (timeoutMs === void 0) { timeoutMs = CDP_DISCOVERY_RESPONSE_LIMITS.timeoutMs; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    deadline = new AbortController();
                    timer = setTimeout(function () { return deadline.abort(); }, timeoutMs);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, work(signal === undefined
                            ? deadline.signal
                            : AbortSignal.any([signal, deadline.signal]))];
                case 2: return [2 /*return*/, _a.sent()];
                case 3:
                    cause_1 = _a.sent();
                    if (deadline.signal.aborted && (signal === null || signal === void 0 ? void 0 : signal.aborted) !== true)
                        throw new browserObservationError_js_1.BrowserObservationError(operation, "timeout", {
                            detail: "CDP browser-socket discovery exceeded its ".concat(String(timeoutMs), " ms deadline."),
                        });
                    throw cause_1;
                case 4:
                    clearTimeout(timer);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
};
exports.withCdpDiscoveryDeadline = withCdpDiscoveryDeadline;
/**
 * Read discovery facts over a browser socket that has no HTTP discovery.
 * Each reply is bounded by the connection's protocol message limit; callers
 * apply the discovery deadline through `signal`.
 */
var discoverCdpBrowserSocket = function (connection, url, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var versionInput, targetsInput, version, targets;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, connection.send("Browser.getVersion", {}, undefined, signal)];
            case 1:
                versionInput = _a.sent();
                return [4 /*yield*/, connection.send("Target.getTargets", {}, undefined, signal)];
            case 2:
                targetsInput = _a.sent();
                version = (0, exports.parseCdpEndpointValue)(browserSocketVersionSchema, versionInput, operation);
                targets = (0, exports.parseCdpEndpointValue)(browserSocketTargetsSchema, targetsInput, operation);
                return [2 /*return*/, {
                        webSocket: { scope: "browser", url: url },
                        version: {
                            product: version.product,
                            protocol_version: version.protocolVersion,
                            revision: version.revision,
                            user_agent: version.userAgent,
                            js_version: version.jsVersion,
                        },
                        targets: targets.targetInfos.map(function (target) {
                            var _a;
                            return ({
                                id: target.targetId,
                                type: target.type,
                                title: sanitizeTargetTitle(target.title, target.url),
                                url: target.url,
                                attached: (_a = target.attached) !== null && _a !== void 0 ? _a : null,
                            });
                        }),
                    }];
        }
    });
}); };
exports.discoverCdpBrowserSocket = discoverCdpBrowserSocket;
var sanitizeTargetTitle = function (value, targetUrl) {
    var url;
    try {
        url = new URL(value);
    }
    catch (cause) {
        // Non-URL titles fall back to alias redaction.
        void cause;
        return sanitizeTargetUrlAlias(value, targetUrl);
    }
    return url.protocol === "http:" || url.protocol === "https:"
        ? (0, browserObservation_js_1.sanitizeBrowserUrl)(value).url
        : sanitizeTargetUrlAlias(value, targetUrl);
};
var sanitizeTargetUrlAlias = function (value, targetUrl) {
    var parsed;
    try {
        parsed = new URL(targetUrl);
    }
    catch (cause) {
        // Without a parseable target URL there is nothing to redact.
        void cause;
        return value;
    }
    var markers = [parsed.origin, "//".concat(parsed.host), parsed.host];
    if (parsed.pathname !== "/")
        markers.push(parsed.pathname);
    var candidatePattern = new RegExp("(?:".concat(markers.map(escapeRegExp).join("|"), ")[^\\s<>\"']*"), "gu");
    return value.replace(candidatePattern, function (candidate) {
        return sanitizeSameOriginTitleUrl(candidate, parsed);
    });
};
var sanitizeSameOriginTitleUrl = function (candidate, target) {
    var parsed;
    try {
        parsed = candidate.startsWith("//")
            ? new URL("".concat(target.protocol).concat(candidate))
            : candidate.startsWith(target.host)
                ? new URL("".concat(target.protocol, "//").concat(candidate))
                : new URL(candidate, target.origin);
    }
    catch (cause) {
        // Unparseable candidates are preserved verbatim.
        void cause;
        return candidate;
    }
    return parsed.origin === target.origin &&
        (parsed.username !== "" || parsed.password !== "")
        ? (0, browserObservation_js_1.sanitizeBrowserUrl)(candidate).url
        : candidate;
};
var escapeRegExp = function (value) {
    return value.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&");
};
/** Select a browser attachment socket or a direct socket for one page target. */
var cdpTargetWebSocket = function (discovery, target, operation) {
    var webSocket = availableCdpTargetWebSocket(discovery, target);
    if (webSocket !== undefined)
        return webSocket;
    throw new browserObservationError_js_1.BrowserObservationError(operation, "invalid_endpoint_response");
};
exports.cdpTargetWebSocket = cdpTargetWebSocket;
/** Report whether discovery contains a validated transport for one target. */
var hasCdpTargetWebSocket = function (discovery, target) { return availableCdpTargetWebSocket(discovery, target) !== undefined; };
exports.hasCdpTargetWebSocket = hasCdpTargetWebSocket;
var availableCdpTargetWebSocket = function (discovery, target) {
    if (discovery.webSocket.scope === "browser")
        return discovery.webSocket;
    if (target.webSocket !== undefined)
        return target.webSocket;
    return discovery.webSocket.targetId === target.id
        ? discovery.webSocket
        : undefined;
};
/** Parse one CDP discovery value through its exact boundary schema. */
var parseCdpEndpointValue = function (schema, input, operation) {
    var parsed = schema.safeParse(input);
    if (!parsed.success)
        throw new browserObservationError_js_1.BrowserObservationError(operation, "invalid_endpoint_response", {
            cause: parsed.error,
        });
    return parsed.data;
};
exports.parseCdpEndpointValue = parseCdpEndpointValue;
var safeCdpWebSocketEndpoint = function (endpoint, reported, operation) {
    var parsed;
    try {
        parsed = new URL(reported);
    }
    catch (cause) {
        throw new browserObservationError_js_1.BrowserObservationError(operation, "invalid_endpoint_response", {
            cause: cause,
        });
    }
    var trustedEndpoint = new URL(endpoint);
    var path = cdpWebSocketPath(parsed.pathname);
    if (parsed.protocol !== "ws:" ||
        parsed.port !== trustedEndpoint.port ||
        parsed.username !== "" ||
        parsed.password !== "" ||
        (0, urlComponents_js_1.urlDeclaresQueryOrFragment)(parsed) ||
        path === undefined)
        throw new browserObservationError_js_1.BrowserObservationError(operation, "invalid_endpoint_response");
    parsed.hostname = trustedEndpoint.hostname;
    return path.scope === "browser"
        ? { scope: "browser", url: parsed.href }
        : { scope: "page", targetId: path.targetId, url: parsed.href };
};
var cdpWebSocketPath = function (pathname) {
    var browserId = pathIdentifier(pathname, "/devtools/browser/");
    if (browserId !== undefined)
        return { scope: "browser" };
    var targetId = pathIdentifier(pathname, "/devtools/page/");
    return targetId === undefined ? undefined : { scope: "page", targetId: targetId };
};
var pathIdentifier = function (pathname, prefix) {
    if (!pathname.startsWith(prefix))
        return undefined;
    var identifier = pathname.slice(prefix.length);
    return identifier.length > 0 && !identifier.includes("/")
        ? identifier
        : undefined;
};
var targetWebSocket = function (endpoint, target, operation) {
    if (target.webSocketDebuggerUrl === undefined)
        return {};
    try {
        var webSocket = safeCdpWebSocketEndpoint(endpoint, target.webSocketDebuggerUrl, operation);
        return webSocket.scope === "page" && webSocket.targetId === target.id
            ? { webSocket: webSocket }
            : {};
    }
    catch (cause) {
        // Endpoint validation failures mean no validated transport exists.
        void cause;
        return {};
    }
};
/** Read one loopback CDP discovery document without redirects. */
var readCdpJson = function (url_1, operation_1, signal_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([url_1, operation_1, signal_1], args_1, true), void 0, function (url, operation, signal, limits) {
        if (limits === void 0) { limits = CDP_DISCOVERY_RESPONSE_LIMITS; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, new Promise(function (resolve, reject) {
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true) {
                            reject(new analysisErrorCore_js_1.AnalysisCancelledError(operation));
                            return;
                        }
                        var response;
                        var request_;
                        var timer;
                        var settled = false;
                        var removeAbort = function () {
                            return signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
                        };
                        var finish = function (error, value) {
                            if (settled)
                                return;
                            settled = true;
                            if (timer !== undefined)
                                clearTimeout(timer);
                            removeAbort();
                            if (error !== undefined) {
                                reject(error);
                                response === null || response === void 0 ? void 0 : response.destroy();
                                request_ === null || request_ === void 0 ? void 0 : request_.destroy();
                            }
                            else
                                resolve(value);
                        };
                        var onAbort = function () {
                            if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                                finish(new analysisErrorCore_js_1.AnalysisCancelledError(operation));
                        };
                        request_ = (0, node_http_1.request)(url, { method: "GET", headers: { Accept: "application/json" } }, function (received) {
                            response = received;
                            if (settled) {
                                received.destroy();
                                return;
                            }
                            if (received.statusCode !== 200) {
                                finish(new browserObservationError_js_1.BrowserObservationError(operation, "invalid_endpoint_response"));
                                return;
                            }
                            var chunks = [];
                            var bytes = 0;
                            received.on("data", function (chunk) {
                                if (settled)
                                    return;
                                bytes += chunk.byteLength;
                                if (bytes > limits.bytes) {
                                    finish(new browserObservationError_js_1.BrowserObservationError(operation, "payload_limit", {
                                        detail: "CDP discovery response exceeds its ".concat(String(limits.bytes), " byte limit."),
                                    }));
                                    return;
                                }
                                chunks.push(chunk);
                            });
                            received.on("end", function () {
                                if (settled)
                                    return;
                                var parsed = (0, safeJson_js_1.safeParseJson)(Buffer.concat(chunks, bytes).toString("utf8"));
                                if (!parsed.ok) {
                                    finish(new browserObservationError_js_1.BrowserObservationError(operation, "invalid_endpoint_response", { cause: parsed.cause }));
                                    return;
                                }
                                finish(undefined, parsed.value);
                            });
                            received.on("aborted", function () {
                                return finish(new browserObservationError_js_1.BrowserObservationError(operation, "invalid_endpoint_response"));
                            });
                            received.on("close", function () {
                                if (!settled && !received.complete)
                                    finish(new browserObservationError_js_1.BrowserObservationError(operation, "invalid_endpoint_response"));
                            });
                            received.on("error", function (cause) {
                                return finish(endpointFailure(cause, operation, signal));
                            });
                        });
                        request_.on("error", function (cause) {
                            return finish(endpointFailure(cause, operation, signal));
                        });
                        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
                        onAbort();
                        if (settled)
                            return;
                        timer = setTimeout(function () {
                            return finish(new browserObservationError_js_1.BrowserObservationError(operation, "timeout", {
                                detail: "CDP discovery response exceeded its ".concat(String(limits.timeoutMs), " ms deadline."),
                            }));
                        }, limits.timeoutMs);
                        request_.end();
                    })];
                case 1: return [2 /*return*/, _a.sent()];
            }
        });
    });
};
exports.readCdpJson = readCdpJson;
var endpointFailure = function (cause, operation, signal) {
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation);
    return new browserObservationError_js_1.BrowserObservationError(operation, "endpoint_unreachable", {
        cause: cause,
    });
};
