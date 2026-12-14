"use strict";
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
exports.createIdaDiagnosticRedactor = exports.IDA_DIAGNOSTIC_SOURCE_BYTES = void 0;
var IdaJsonDiagnostic_js_1 = require("./IdaJsonDiagnostic.js");
var IdaDiagnosticWriter_js_1 = require("./IdaDiagnosticWriter.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
// Diagnostic text is bounded before decoding or replacement expansion.
exports.IDA_DIAGNOSTIC_SOURCE_BYTES = 64 * 1024;
var omittedDiagnostic = "[IDA diagnostic omitted: exceeds 65536 UTF-8 bytes]";
var boundedDiagnostic = function (redact) {
    return function (message) {
        return Buffer.byteLength(message, "utf8") > exports.IDA_DIAGNOSTIC_SOURCE_BYTES
            ? redact(omittedDiagnostic)
            : redact(message);
    };
};
/** RFC 7617 user-pass candidates; the configured request carries no charset. */
var basicPayloads = function (payload) {
    if (!/^[A-Za-z\d+/]+={0,2}$/u.test(payload))
        return [];
    var octets = Buffer.from(payload, "base64");
    var canonical = octets.toString("base64");
    // Match the supported padded/unpadded policy without accepting Buffer's
    // permissive alphabet or discarding nonzero pad bits.
    if (canonical.replace(/=+$/u, "") !== payload.replace(/=+$/u, "") ||
        octets.indexOf(0x3a) < 0)
        return [];
    // Basic user-id and password exclude ASCII control characters.
    if (octets.some(function (value) { return value < 0x20 || value === 0x7f; }))
        return [];
    var candidates = [octets.toString("latin1")];
    try {
        candidates.push(new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(octets));
    }
    catch (_a) {
        // Invalid UTF-8 has no decoded Unicode candidate. Exact Latin-1 preserves
        // each octet; do not invent a replacement-character credential.
    }
    // The default charset is unknown. Retain both supported interpretations
    // rather than selecting one or normalizing their configured source bytes.
    return __spreadArray([
        canonical,
        canonical.replace(/=+$/u, "")
    ], candidates.flatMap(function (pair) {
        var separator = pair.indexOf(":");
        // The complete pair and password are credentials; a bare user-id is not.
        return [pair, pair.slice(separator + 1)].filter(function (value) { return value.length > 0; });
    }), true);
};
/** RFC 9110 credentials: any scheme, followed by opaque data or auth-params. */
var authorizationPayloads = function (header) {
    var _a, _b;
    var credentials = header.match(/^([!#$%&'*+.^_`|~\dA-Za-z-]+)[ \t]+([\s\S]+)$/u);
    var payload = credentials === null || credentials === void 0 ? void 0 : credentials[2];
    if (payload === undefined)
        return [];
    if (((_a = credentials === null || credentials === void 0 ? void 0 : credentials[1]) === null || _a === void 0 ? void 0 : _a.toLowerCase()) === "basic")
        return __spreadArray([payload], basicPayloads(payload), true);
    var values = [payload];
    // A sticky parse cannot reinterpret commas inside an incomplete quoted value.
    // Keep complete parameters preceding malformed input; the opaque payload above
    // remains a known credential even when the parameter grammar is not satisfied.
    var parameter = /[ \t,]*[!#$%&'*+.^_`|~\dA-Za-z-]+[ \t]*=[ \t]*("(?:[^"\\\r\n]|\\[^\r\n])*"|[!#$%&'*+.^_`|~\dA-Za-z-]+)[ \t]*(?:,|$)/uy;
    var cursor = 0;
    while (cursor < payload.length) {
        parameter.lastIndex = cursor;
        var match = parameter.exec(payload);
        if (match === null)
            break;
        cursor = parameter.lastIndex;
        var value = (_b = match[1]) !== null && _b !== void 0 ? _b : "";
        if (!value.startsWith('"')) {
            values.push(value);
            continue;
        }
        var quoted = value.slice(1, -1);
        if (quoted.length > 0)
            values.push(value, quoted, quoted.replace(/\\([^\r\n])/gu, "$1"));
    }
    return values;
};
/** RFC 6265 cookie-pairs: retain duplicates and '=' inside values. */
var cookiePayloads = function (header) {
    return header.split(";").flatMap(function (pair) {
        var _a;
        var value = (_a = pair.match(/^[ \t]*[!#$%&'*+.^_`|~\dA-Za-z-]+[ \t]*=[ \t]*(.*?)[ \t]*$/u)) === null || _a === void 0 ? void 0 : _a[1];
        if (value === undefined)
            return [];
        var payload = value.startsWith('"') && value.endsWith('"') ? value.slice(1, -1) : value;
        // Cookie quotes wrap cookie-octets; they do not introduce escape syntax.
        if (!/^[\x21\x23-\x2b\x2d-\x3a\x3c-\x5b\x5d-\x7e]+$/u.test(payload))
            return [];
        return [value, payload];
    });
};
/** Choose one marker for this credential owner, including replacement boundaries. */
var redactionMarker = function (secrets) {
    // Crossing either edge of the default marker requires a square bracket.
    // A credential wholly inside the marker must also be excluded.
    if (secrets.every(function (secret) {
        return !secret.includes("[") &&
            !secret.includes("]") &&
            !IdaDiagnosticWriter_js_1.IDA_REDACTION_MARKER.includes(secret);
    }))
        return IdaDiagnosticWriter_js_1.IDA_REDACTION_MARKER;
    var characters = new Set();
    for (var _i = 0, secrets_1 = secrets; _i < secrets_1.length; _i++) {
        var secret = secrets_1[_i];
        for (var _a = 0, secret_1 = secret; _a < secret_1.length; _a++) {
            var character = secret_1[_a];
            characters.add(character);
        }
    }
    // A graphic scalar absent from every credential cannot contain or connect
    // a credential, and can be written verbatim inside a JSON string.
    var graphic = /[\p{L}\p{N}\p{P}\p{S}]/u;
    for (var point = 0x241f; point <= 0x10ffff; point++) {
        if (point >= 0xd800 && point <= 0xdfff)
            continue;
        var character = String.fromCodePoint(point);
        if (graphic.test(character) && !characters.has(character))
            return character;
    }
    throw new analysisErrorCore_js_1.AnalysisProtocolError("Configured IDA credentials leave no available diagnostic redaction character.");
};
/** Own configured credential interpretation for all IDA error diagnostics. */
var createIdaDiagnosticRedactor = function (config) {
    var headers = config !== undefined && "headers" in config
        ? Object.entries(config.headers)
        : [];
    var values = headers.flatMap(function (_a) {
        var name = _a[0], value = _a[1];
        if (!/^(?:authorization|proxy-authorization|cookie)$/iu.test(name))
            return [];
        // Fetch normalizes surrounding HTTP whitespace before sending headers.
        var normalized = value.replace(/^[ \t\r\n]+|[ \t\r\n]+$/gu, "");
        if (normalized.length === 0)
            return [];
        return __spreadArray([
            value,
            normalized
        ], (name.toLowerCase() === "cookie"
            ? cookiePayloads(normalized)
            : authorizationPayloads(normalized)), true);
    });
    var secrets = __spreadArray([], new Set(values.filter(function (value) { return value.length > 0; })), true).sort(function (left, right) { return right.length - left.length; });
    var replacement = secrets.length === 0 ? IdaDiagnosticWriter_js_1.IDA_REDACTION_MARKER : redactionMarker(secrets);
    var alternatives = secrets
        .map(function (secret) { return secret.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&"); })
        .join("|");
    // Look ahead at each source position; a global consuming match loses overlap.
    // Longest-first alternatives cover every shorter match at the same position.
    var pattern = alternatives.length === 0
        ? undefined
        : new RegExp("(?=(" + alternatives + "))", "gu");
    var matches = function (value) {
        var pending, _i, _a, match, credential, span;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (pattern === undefined)
                        return [2 /*return*/];
                    _i = 0, _a = value.matchAll(pattern);
                    _b.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 6];
                    match = _a[_i];
                    credential = match[1];
                    if (credential === undefined || credential.length === 0)
                        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA diagnostic matching omitted its credential span.");
                    span = { start: match.index, end: match.index + credential.length };
                    if (!(pending !== undefined && span.start < pending.end)) return [3 /*break*/, 2];
                    pending = {
                        start: pending.start,
                        end: Math.max(pending.end, span.end),
                    };
                    return [3 /*break*/, 5];
                case 2:
                    if (!(pending !== undefined)) return [3 /*break*/, 4];
                    return [4 /*yield*/, pending];
                case 3:
                    _b.sent();
                    _b.label = 4;
                case 4:
                    pending = span;
                    _b.label = 5;
                case 5:
                    _i++;
                    return [3 /*break*/, 1];
                case 6:
                    if (!(pending !== undefined)) return [3 /*break*/, 8];
                    return [4 /*yield*/, pending];
                case 7:
                    _b.sent();
                    _b.label = 8;
                case 8: return [2 /*return*/];
            }
        });
    };
    var text = boundedDiagnostic(function (message) {
        return (0, IdaDiagnosticWriter_js_1.writeIdaDiagnostic)(message, matches(message), replacement);
    });
    var json = boundedDiagnostic(function (message) {
        return secrets.length === 0
            ? message
            : (0, IdaJsonDiagnostic_js_1.redactIdaJsonDiagnostic)(message, matches, replacement);
    });
    return {
        text: text,
        json: json,
        blocks: function (messages) {
            var bytes = 0;
            var sourceUnits = 0;
            for (var index = 0; index < messages.length; index++) {
                var value = messages[index];
                bytes += Buffer.byteLength(value, "utf8") + (index === 0 ? 0 : 1);
                sourceUnits += value.length + (index === 0 ? 0 : 1);
                if (bytes > exports.IDA_DIAGNOSTIC_SOURCE_BYTES)
                    return text(omittedDiagnostic);
            }
            function parts() {
                var index, value;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            index = 0;
                            _a.label = 1;
                        case 1:
                            if (!(index < messages.length)) return [3 /*break*/, 6];
                            if (!(index > 0)) return [3 /*break*/, 3];
                            return [4 /*yield*/, "\n"];
                        case 2:
                            _a.sent();
                            _a.label = 3;
                        case 3:
                            value = messages[index];
                            return [4 /*yield*/, secrets.length === 0 || value.length === 0
                                    ? value
                                    : (0, IdaJsonDiagnostic_js_1.redactIdaUnclassifiedDiagnostic)(value, matches, replacement)];
                        case 4:
                            _a.sent();
                            _a.label = 5;
                        case 5:
                            index++;
                            return [3 /*break*/, 1];
                        case 6: return [2 /*return*/];
                    }
                });
            }
            return (0, IdaDiagnosticWriter_js_1.joinIdaDiagnosticParts)(parts(), sourceUnits);
        },
        message: function (prefix, ownedBody) {
            // Normalized wire headers and supported decoded candidates have no LF.
            // Preserve the already-owned body without inspecting its replacement text.
            return (0, IdaDiagnosticWriter_js_1.joinIdaDiagnosticParts)([text(prefix), "\n", ownedBody], prefix.length + 1 + ownedBody.length);
        },
    };
};
exports.createIdaDiagnosticRedactor = createIdaDiagnosticRedactor;
