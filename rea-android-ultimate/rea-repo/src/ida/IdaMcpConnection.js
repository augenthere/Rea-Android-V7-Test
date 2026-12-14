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
Object.defineProperty(exports, "__esModule", { value: true });
exports.createIdaMcpConnection = exports.decodeIdaToolResult = void 0;
var IdaDiagnosticRedactor_js_1 = require("./IdaDiagnosticRedactor.js");
var IdaDiagnosticWriter_js_1 = require("./IdaDiagnosticWriter.js");
var node_child_process_1 = require("node:child_process");
var node_net_1 = require("node:net");
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var client_1 = require("@modelcontextprotocol/client");
var stdio_1 = require("@modelcontextprotocol/client/stdio");
var zod_1 = require("zod");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var toolResultSchema = zod_1.z.object({
    isError: zod_1.z.boolean().optional(),
    structuredContent: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).optional(),
    content: zod_1.z.array(zod_1.z.object({ type: zod_1.z.string(), text: zod_1.z.string().optional() }).passthrough()),
    _meta: zod_1.z
        .object({
        ida_mcp: zod_1.z
            .object({
            output_truncated: zod_1.z.boolean().optional(),
            download_hint: zod_1.z.string().optional(),
        })
            .passthrough()
            .optional(),
    })
        .passthrough()
        .optional(),
});
var IDA_STDIO_MAX_MESSAGE_BYTES = 64 * 1024 * 1024;
var parseIdaJsonText = function (text) {
    var value;
    try {
        value = JSON.parse(text);
    }
    catch (_a) {
        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA MCP returned malformed JSON text.");
    }
    return jsonValue_js_1.jsonValueSchema.parse(value);
};
/** Decode Python FastMCP's scalar wrapper without dropping structured dictionaries. */
var decodeIdaToolResult = function (input, protocol, diagnostic) {
    var _a, _b, _c, _d, _e;
    if (diagnostic === void 0) { diagnostic = (0, IdaDiagnosticRedactor_js_1.createIdaDiagnosticRedactor)(); }
    var result = toolResultSchema.parse(input);
    var blocks = result.content.flatMap(function (block) {
        return block.type === "text" && block.text !== undefined ? [block.text] : [];
    });
    if (result.isError === true) {
        var reason = diagnostic.blocks(blocks);
        throw new analysisErrorCore_js_1.AnalysisProtocolError(diagnostic.message("IDA MCP tool failed: ", reason), {
            diagnostics: { reason: reason },
        });
    }
    if (((_b = (_a = result._meta) === null || _a === void 0 ? void 0 : _a.ida_mcp) === null || _b === void 0 ? void 0 : _b.output_truncated) === true)
        throw new analysisErrorCore_js_1.AnalysisProtocolError(diagnostic.message("IDA MCP truncated its output; the preview cannot establish a complete observation. ", diagnostic.blocks([
            (_c = result._meta.ida_mcp.download_hint) !== null && _c !== void 0 ? _c : "Use the upstream output download workflow to retrieve the full result.",
        ])));
    // Native MCP retains the complete JSON text while structuredContent may
    // contain a shortened preview. Parse that producer-owned representation once.
    if (protocol === "native") {
        if (blocks.length !== 1)
            throw new analysisErrorCore_js_1.AnalysisProtocolError("Native IDA MCP omitted its complete JSON text result.");
        return parseIdaJsonText((_d = blocks[0]) !== null && _d !== void 0 ? _d : "");
    }
    if (result.structuredContent !== undefined) {
        var value = result.structuredContent;
        return jsonValue_js_1.jsonValueSchema.parse(Object.keys(value).length === 1 && "result" in value
            ? value.result
            : value);
    }
    if (blocks.length !== 1)
        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA MCP omitted a single structured or text result; unsupported content cannot establish an empty observation.");
    var values = blocks.map(function (text) {
        try {
            return jsonValue_js_1.jsonValueSchema.parse(JSON.parse(text));
        }
        catch (_a) {
            return text;
        }
    });
    return (_e = values[0]) !== null && _e !== void 0 ? _e : null;
};
exports.decodeIdaToolResult = decodeIdaToolResult;
// Retain only producer-sanitized JSON diagnostics, never a native parser cause.
var IdaHttpJsonError = /** @class */ (function (_super) {
    __extends(IdaHttpJsonError, _super);
    function IdaHttpJsonError(text, redactor) {
        return _super.call(this, redactor.message("IDA MCP returned malformed HTTP JSON. Response body: ", text)) || this;
    }
    return IdaHttpJsonError;
}(Error));
var httpQuotedOctet = function (code) {
    return code === 9 ||
        code === 32 ||
        (code >= 33 && code <= 126) ||
        (code >= 128 && code <= 255);
};
/** Consume one complete RFC 9110 media type; never discard a malformed parameter. */
var parseIdaContentType = function (text) {
    var _a, _b, _c;
    var cursor = 0;
    var token = new RegExp("[!#$%&'*+.^_`|~0-9A-Za-z-]+", "y");
    var readToken = function () {
        token.lastIndex = cursor;
        var match = token.exec(text);
        if (match === null)
            return undefined;
        cursor = token.lastIndex;
        return match[0];
    };
    var readOws = function () {
        while (text[cursor] === " " || text[cursor] === "\t")
            cursor++;
    };
    var readQuoted = function () {
        cursor++;
        var value = "";
        while (cursor < text.length) {
            var code = text.charCodeAt(cursor++);
            if (code === 34)
                return value;
            if (code === 92) {
                code = text.charCodeAt(cursor++);
                if (!httpQuotedOctet(code))
                    return undefined;
            }
            else if (!httpQuotedOctet(code))
                return undefined;
            value += String.fromCharCode(code);
        }
        return undefined;
    };
    readOws();
    var type = (_a = readToken()) === null || _a === void 0 ? void 0 : _a.toLowerCase();
    if (type === undefined || text[cursor++] !== "/")
        return (0, result_js_1.err)("malformed");
    var subtype = (_b = readToken()) === null || _b === void 0 ? void 0 : _b.toLowerCase();
    if (subtype === undefined)
        return (0, result_js_1.err)("malformed");
    var parameters = new Map();
    var ambiguous = false;
    while (true) {
        readOws();
        if (cursor === text.length)
            break;
        if (text[cursor++] !== ";")
            return (0, result_js_1.err)("malformed");
        readOws();
        // RFC 9110 parameters admit an empty item after a semicolon.
        if (cursor === text.length || text[cursor] === ";")
            continue;
        var name_1 = (_c = readToken()) === null || _c === void 0 ? void 0 : _c.toLowerCase();
        if (name_1 === undefined || text[cursor++] !== "=")
            return (0, result_js_1.err)("malformed");
        var value = text[cursor] === '"' ? readQuoted() : readToken();
        if (value === undefined)
            return (0, result_js_1.err)("malformed");
        // Repetition is ambiguous for this owner, even if both values agree.
        // Keep parsing so syntax errors anywhere in the field cannot be discarded.
        if (parameters.has(name_1))
            ambiguous = true;
        else
            parameters.set(name_1, value);
    }
    return ambiguous
        ? (0, result_js_1.err)("ambiguous")
        : (0, result_js_1.ok)({
            essence: type + "/" + subtype,
            subtype: subtype,
            charset: parameters.get("charset"),
            parameters: parameters,
        });
};
var httpErrorBody = function (response, text, redactor) {
    var _a;
    var omitted = redactor.text("IDA MCP response body omitted: unsupported or unknown format or character encoding.");
    var contentType = response.headers.get("content-type");
    if (contentType === null)
        return omitted;
    var mediaType = parseIdaContentType(contentType);
    if (!mediaType.ok)
        return omitted;
    var charset = (_a = mediaType.value.charset) === null || _a === void 0 ? void 0 : _a.toLowerCase();
    if (charset !== undefined &&
        !["utf-8", "utf8", "us-ascii", "ascii"].includes(charset))
        return omitted;
    if (mediaType.value.subtype === "json" ||
        mediaType.value.subtype.endsWith("+json"))
        return redactor.json(text);
    if (mediaType.value.essence === "text/plain")
        return redactor.text(text);
    return omitted;
};
/** Keep error-body materialization within the diagnostic source-byte budget. */
var readBoundedResponseText = function (response) { return __awaiter(void 0, void 0, void 0, function () {
    var reader, chunks, total, _a, done, value;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (response.body === null)
                    return [2 /*return*/, ""];
                reader = response.body.getReader();
                chunks = [];
                total = 0;
                _b.label = 1;
            case 1:
                _b.trys.push([1, , 8, 9]);
                _b.label = 2;
            case 2: return [4 /*yield*/, reader.read()];
            case 3:
                _a = _b.sent(), done = _a.done, value = _a.value;
                if (done)
                    return [2 /*return*/, Buffer.concat(chunks, total).toString("utf8")];
                total += value.byteLength;
                if (!(total > IdaDiagnosticRedactor_js_1.IDA_DIAGNOSTIC_SOURCE_BYTES)) return [3 /*break*/, 5];
                return [4 /*yield*/, reader.cancel().catch(function () { return undefined; })];
            case 4:
                _b.sent();
                return [2 /*return*/, undefined];
            case 5:
                chunks.push(Buffer.from(value));
                _b.label = 6;
            case 6: return [3 /*break*/, 2];
            case 7: return [3 /*break*/, 9];
            case 8:
                reader.releaseLock();
                return [7 /*endfinally*/];
            case 9: return [2 /*return*/];
        }
    });
}); };
var diagnosticFetch = function (redactor) {
    return function (input, init) { return __awaiter(void 0, void 0, void 0, function () {
        var response, readText, safeBody, sourceBody, body_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch(input, init)];
                case 1:
                    response = _a.sent();
                    readText = response.text.bind(response);
                    if (!!response.ok) return [3 /*break*/, 3];
                    return [4 /*yield*/, readBoundedResponseText(response)];
                case 2:
                    sourceBody = _a.sent();
                    safeBody =
                        sourceBody === undefined
                            ? redactor.text("IDA MCP response body omitted: exceeds ".concat(IdaDiagnosticRedactor_js_1.IDA_DIAGNOSTIC_SOURCE_BYTES, " UTF-8 bytes."))
                            : httpErrorBody(response, sourceBody, redactor);
                    body_1 = safeBody;
                    Object.defineProperty(response, "text", {
                        value: function () { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
                            return [2 /*return*/, body_1];
                        }); }); },
                    });
                    _a.label = 3;
                case 3:
                    // Successful JSON remains lazy, and SSE keeps its original body stream.
                    Object.defineProperty(response, "json", {
                        value: function () { return __awaiter(void 0, void 0, void 0, function () {
                            var text, _a, value;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        if (!(safeBody !== null && safeBody !== void 0)) return [3 /*break*/, 1];
                                        _a = safeBody;
                                        return [3 /*break*/, 3];
                                    case 1: return [4 /*yield*/, readText()];
                                    case 2:
                                        _a = (_b.sent());
                                        _b.label = 3;
                                    case 3:
                                        text = _a;
                                        try {
                                            value = JSON.parse(text);
                                            return [2 /*return*/, value];
                                        }
                                        catch (_c) {
                                            // Parsing failure owns diagnostics even when the HTTP status succeeded.
                                            throw new IdaHttpJsonError(safeBody !== null && safeBody !== void 0 ? safeBody : httpErrorBody(response, text, redactor), redactor);
                                        }
                                        return [2 /*return*/];
                                }
                            });
                        }); },
                    });
                    return [2 /*return*/, response];
            }
        });
    }); };
};
var retainedTransportCause = function (cause, message) {
    // Do not clone arbitrary upstream fields, stacks, data or nested causes.
    if (cause instanceof client_1.SdkHttpError)
        return new client_1.SdkHttpError(cause.code, message, {
            status: cause.data.status,
            statusText: "",
        });
    if (cause instanceof client_1.ProtocolError)
        return new client_1.ProtocolError(cause.code, message);
    return new Error(message);
};
/** Create a standard SDK connection to an existing upstream registration. */
var createIdaMcpConnection = function (config, environment, dependencies) {
    var _a, _b;
    if (dependencies === void 0) { dependencies = {}; }
    var client = new client_1.Client({ name: "rea-ida-provider", version: "1" });
    var redactor = ((_a = dependencies.createDiagnosticRedactor) !== null && _a !== void 0 ? _a : IdaDiagnosticRedactor_js_1.createIdaDiagnosticRedactor)(config);
    var stderr = Buffer.alloc(0);
    var stderrBytes = 0;
    var transportFailure = function (cause, operation, requestTimeoutMs) {
        if (operation === void 0) { operation = "ida_mcp_response"; }
        if (requestTimeoutMs === void 0) { requestTimeoutMs = config.timeoutMs; }
        var bufferLimit = cause instanceof Error
            ? /ReadBuffer exceeded maximum size of (\d+) bytes/u.exec(cause.message)
            : null;
        if (cause instanceof IdaDiagnosticWriter_js_1.IdaDiagnosticResourceError)
            throw cause;
        var failure;
        if (cause instanceof IdaHttpJsonError)
            failure = new Error(cause.message, { cause: cause });
        else {
            var message = cause instanceof Error
                ? cause.message
                : "Unknown IDA MCP transport failure";
            var body = cause instanceof client_1.SdkHttpError ? cause.data.text : undefined;
            // Only the pinned SDK POST producer places this owned body at a known
            // span. Equal substrings elsewhere remain untrusted SDK context.
            var prefix = "Error POSTing to endpoint: ";
            var ownedPostBody = cause instanceof client_1.SdkHttpError &&
                cause.code === client_1.SdkErrorCode.ClientHttpNotImplemented &&
                typeof body === "string" &&
                message === prefix + body;
            // Normalized wire headers and supported decoded candidates have no LF.
            // Separating owners prevents their concatenation from spelling a credential.
            var safeMessage = ownedPostBody
                ? redactor.message(prefix, body)
                : redactor.blocks([message]);
            failure = new Error(safeMessage, {
                cause: retainedTransportCause(cause, safeMessage),
            });
        }
        var start = 0;
        if (stderrBytes > stderr.length)
            while (start < stderr.length && (stderr[start] & 0xc0) === 0x80)
                start++;
        var capturedOutput = {
            stdout: "",
            stderr: redactor.blocks([stderr.subarray(start).toString("utf8")]),
            truncated: stderrBytes > stderr.length - start,
            stdout_bytes: 0,
            stderr_bytes: stderrBytes,
        };
        if (cause instanceof client_1.SdkError && cause.code === client_1.SdkErrorCode.RequestTimeout)
            throw new analysisErrorCore_js_1.AnalysisTimeoutError(operation, requestTimeoutMs, {
                cause: failure,
                capturedOutput: capturedOutput,
            });
        if (bufferLimit !== null)
            throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "transport", "Upstream IDA MCP reply exceeded the ".concat(bufferLimit[1], "-byte transport limit; no partial Evidence was returned."), { max_response_bytes: Number(bufferLimit[1]) }, { cause: cause, capturedOutput: capturedOutput });
        if (stderrBytes === 0)
            throw failure;
        throw new providerAdapterError_js_1.ProviderAdapterError("ida", "transport", {
            cause: failure,
            diagnostics: { reason: failure.message },
            capturedOutput: capturedOutput,
        });
    };
    var transport = "command" in config
        ? new stdio_1.StdioClientTransport({
            command: config.command,
            args: config.args,
            env: __assign(__assign(__assign(__assign({}, Object.fromEntries(stdio_1.DEFAULT_INHERITED_ENV_VARS.map(function (key) { return [key, ""]; }))), Object.fromEntries(Object.entries((0, snapshotEnvironment_js_1.snapshotEnvironment)(environment)).filter(function (entry) { return entry[1] !== undefined; }))), { IDA_MCP_MAX_WORKERS: "1" }), (0, snapshotEnvironment_js_1.snapshotEnvironment)(config.env)),
            stderr: "pipe",
            maxBufferSize: IDA_STDIO_MAX_MESSAGE_BYTES,
        })
        : new client_1.StreamableHTTPClientTransport(new URL(config.url), {
            requestInit: { headers: config.headers, redirect: "error" },
            fetch: diagnosticFetch(redactor),
        });
    // Keep a bounded diagnostic tail for genuine failures; never persist ambient variables.
    if (transport instanceof stdio_1.StdioClientTransport)
        (_b = transport.stderr) === null || _b === void 0 ? void 0 : _b.on("data", function (chunk) {
            stderrBytes += chunk.length;
            var combined = Buffer.concat([stderr, chunk]);
            stderr = Buffer.from(combined.subarray(Math.max(0, combined.length - 16384)));
        });
    return {
        connect: function () {
            return __awaiter(this, void 0, void 0, function () {
                var catalog;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, client
                                .connect(transport, { timeout: config.timeoutMs })
                                .catch(function (cause) { return transportFailure(cause, "ida_mcp_connect"); })];
                        case 1:
                            _a.sent();
                            return [4 /*yield*/, client
                                    .listTools(undefined, {
                                    timeout: config.timeoutMs,
                                })
                                    .catch(function (cause) { return transportFailure(cause, "ida_mcp_catalog"); })];
                        case 2:
                            catalog = _a.sent();
                            return [2 /*return*/, catalog.tools.map(function (_a) {
                                    var name = _a.name;
                                    return name;
                                })];
                    }
                });
            });
        },
        call: function (name, args, options) {
            return __awaiter(this, void 0, void 0, function () {
                var requestTimeoutMs, _a;
                var _b;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            requestTimeoutMs = Math.min(config.timeoutMs, (_b = options === null || options === void 0 ? void 0 : options.timeoutMs) !== null && _b !== void 0 ? _b : config.timeoutMs);
                            _a = exports.decodeIdaToolResult;
                            return [4 /*yield*/, client
                                    .callTool({ name: name, arguments: args }, { timeout: requestTimeoutMs })
                                    .catch(function (cause) {
                                    return transportFailure(cause, name, requestTimeoutMs);
                                })];
                        case 1: return [2 /*return*/, _a.apply(void 0, [_c.sent(), config.protocol,
                                redactor])];
                    }
                });
            });
        },
        readResource: function (uri) {
            return __awaiter(this, void 0, void 0, function () {
                var response, resource;
                var _a, _b;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0: return [4 /*yield*/, client
                                .readResource({ uri: uri }, { timeout: config.timeoutMs })
                                .catch(function (cause) {
                                return transportFailure(cause, "ida_mcp_read_resource");
                            })];
                        case 1:
                            response = _c.sent();
                            resource = zod_1.z
                                .object({
                                contents: zod_1.z
                                    .array(zod_1.z.object({
                                    uri: zod_1.z.literal(uri),
                                    mimeType: zod_1.z.literal("application/json"),
                                    text: zod_1.z.string(),
                                }))
                                    .length(1),
                            })
                                .parse(response);
                            return [2 /*return*/, parseIdaJsonText((_b = (_a = resource.contents[0]) === null || _a === void 0 ? void 0 : _a.text) !== null && _b !== void 0 ? _b : "")];
                    }
                });
            });
        },
        serverInfo: function () { var _a; return jsonValue_js_1.jsonValueSchema.parse((_a = client.getServerVersion()) !== null && _a !== void 0 ? _a : null); },
        close: function () { return client.close().catch(transportFailure); },
        detach: function () {
            if (!(transport instanceof stdio_1.StdioClientTransport))
                return;
            // The SDK exposes only the child's pid, not the handles it holds.
            var child = Reflect.get(transport, "_process");
            if (!(child instanceof node_child_process_1.ChildProcess))
                return;
            child.unref();
            for (var _i = 0, _a = [child.stdin, child.stdout, child.stderr]; _i < _a.length; _i++) {
                var stream = _a[_i];
                if (stream instanceof node_net_1.Socket)
                    stream.unref();
            }
        },
    };
};
exports.createIdaMcpConnection = createIdaMcpConnection;
