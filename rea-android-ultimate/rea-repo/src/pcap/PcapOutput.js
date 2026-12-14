"use strict";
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
exports.parseTsharkJsonOutput = exports.parseCapinfosOutput = exports.TSHARK_JSON_MAX_BYTES = void 0;
var promises_1 = require("node:timers/promises");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var recordedTransportUrl_js_1 = require("../domain/recordedTransportUrl.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var OPERATION = "inspect_pcap_capture";
/** Bounds JSON decoding plus its expanded object graph before JSON.parse. */
exports.TSHARK_JSON_MAX_BYTES = 8 * 1024 * 1024;
var MAX_RETAINED_BYTES = 16 * 1024 * 1024;
var MAX_DECODED_BYTES = 128 * 1024 * 1024;
var protocolFailure = function (reason) {
    throw new analysisErrorCore_js_1.AnalysisProtocolError("Invalid packet-capture output: ".concat(reason));
};
/** capinfos -M with a C locale provides exact numbers instead of "20 k". */
var parseCapinfosOutput = function (stdout) {
    var _a, _b, _c, _d, _e, _f;
    var lines = new Map();
    for (var _i = 0, _g = stdout.split(/\r?\n/u); _i < _g.length; _i++) {
        var line = _g[_i];
        var at = line.indexOf(":");
        if (at >= 0 && !/^\s/u.test(line))
            lines.set(line.slice(0, at), line.slice(at + 1).trim());
    }
    var fileType = lines.get("File type");
    var encapsulation = lines.get("File encapsulation");
    var countText = lines.get("Number of packets");
    if (!fileType ||
        !encapsulation ||
        countText === undefined ||
        !/^\d+$/u.test(countText))
        return protocolFailure("capinfos did not provide machine-readable type, encapsulation and packet count");
    var packetCount = Number(countText);
    if (!Number.isSafeInteger(packetCount))
        return protocolFailure("packet count is not representable");
    var durationText = lines.get("Capture duration");
    var duration = durationText === undefined
        ? null
        : /^(\d+(?:\.\d+)?)(?:\s+seconds?)?$/u.exec(durationText);
    var snapshot = /^file hdr:\s*(\d+) bytes$/u.exec((_a = lines.get("Packet size limit")) !== null && _a !== void 0 ? _a : "");
    var snapshotLength = snapshot === null ? null : Number(snapshot[1]);
    var sha256 = (_b = lines.get("SHA256")) !== null && _b !== void 0 ? _b : null;
    if (sha256 !== null && !/^[0-9a-f]{64}$/u.test(sha256))
        return protocolFailure("capinfos SHA256 is malformed");
    return {
        fileType: fileType,
        encapsulation: encapsulation,
        packetCount: packetCount,
        captureStart: (_d = (_c = lines.get("Earliest packet time")) !== null && _c !== void 0 ? _c : lines.get("First packet time")) !== null && _d !== void 0 ? _d : null,
        captureEnd: (_f = (_e = lines.get("Latest packet time")) !== null && _e !== void 0 ? _e : lines.get("Last packet time")) !== null && _f !== void 0 ? _f : null,
        captureDurationSeconds: duration === null ? null : Number(duration[1]),
        snapshotLength: snapshotLength !== null &&
            Number.isSafeInteger(snapshotLength) &&
            snapshotLength > 0
            ? snapshotLength
            : null,
        sha256: sha256,
    };
};
exports.parseCapinfosOutput = parseCapinfosOutput;
var object = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
/** Validate the fixed JSON field representation before retaining aggregate facts. */
var parseTsharkJsonOutput = function (stdout, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var depth, quoted, escaped, decodedBytes, index, char, packets, endpoints, dns, sni, protocols, uris, observedUris, uriRedactions, unattributed, unattributedPackets, retainedBytes, charge, add, _loop_1, index, state_1;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                if (Buffer.byteLength(stdout) > exports.TSHARK_JSON_MAX_BYTES)
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "tshark JSON exceeds the bounded decoding budget", { max_json_bytes: exports.TSHARK_JSON_MAX_BYTES });
                depth = 0, quoted = false, escaped = false;
                decodedBytes = stdout.length * 2;
                index = 0;
                _c.label = 1;
            case 1:
                if (!(index < stdout.length)) return [3 /*break*/, 5];
                if (!(index % 65536 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 2:
                _c.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                _c.label = 3;
            case 3:
                char = stdout[index];
                if (quoted) {
                    if (escaped)
                        escaped = false;
                    else if (char === "\\")
                        escaped = true;
                    else if (char === '"')
                        quoted = false;
                }
                else if (char === '"') {
                    quoted = true;
                    decodedBytes += 64;
                }
                else if (char === "{" || char === "[") {
                    decodedBytes += 128;
                    if (++depth > 5)
                        protocolFailure("unexpected JSON nesting");
                }
                else if (char === "}" || char === "]")
                    depth -= 1;
                else if (char === ":" || char === ",")
                    decodedBytes += 128;
                if (decodedBytes > MAX_DECODED_BYTES)
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "tshark JSON expansion exceeds the decoding budget", { max_decoded_bytes: MAX_DECODED_BYTES });
                _c.label = 4;
            case 4:
                index += 1;
                return [3 /*break*/, 1];
            case 5:
                try {
                    packets = JSON.parse(stdout);
                }
                catch (cause) {
                    throw new analysisErrorCore_js_1.AnalysisProtocolError("tshark emitted malformed JSON", { cause: cause });
                }
                if (!Array.isArray(packets))
                    return [2 /*return*/, protocolFailure("tshark packet root must be an array")];
                endpoints = new Map();
                dns = new Map();
                sni = new Set();
                protocols = new Map();
                uris = new Set();
                observedUris = new Set();
                uriRedactions = 0;
                unattributed = new Set();
                unattributedPackets = 0;
                retainedBytes = 0;
                charge = function (value) {
                    retainedBytes += 192 + 2 * Buffer.byteLength(value);
                    if (retainedBytes > MAX_RETAINED_BYTES)
                        throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "Packet inventory exceeds the retained-fact budget", { max_retained_bytes: MAX_RETAINED_BYTES });
                };
                add = function (set, value) {
                    if (!set.has(value)) {
                        charge(value);
                        set.add(value);
                    }
                };
                _loop_1 = function (index) {
                    var packet, layers, _i, _d, _e, key, value, field, frame, _f, _g, address, questions, _h, questions_1, question, addresses, response, values, _j, addresses_1, address, _k, addresses_2, address, _l, _m, value, _o, _p, value, _q, _r, value, credentials;
                    return __generator(this, function (_s) {
                        switch (_s.label) {
                            case 0:
                                if (!(index % 256 === 0)) return [3 /*break*/, 2];
                                return [4 /*yield*/, (0, promises_1.setImmediate)()];
                            case 1:
                                _s.sent();
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                _s.label = 2;
                            case 2:
                                packet = packets[index];
                                if (!object(packet) ||
                                    !object(packet._source) ||
                                    !object(packet._source.layers))
                                    return [2 /*return*/, { value: protocolFailure("packet ".concat(String(index + 1), " lacks _source.layers")) }];
                                layers = packet._source.layers;
                                for (_i = 0, _d = Object.entries(layers); _i < _d.length; _i++) {
                                    _e = _d[_i], key = _e[0], value = _e[1];
                                    if (!Array.isArray(value) ||
                                        !value.every(function (item) { return typeof item === "string"; }))
                                        return [2 /*return*/, { value: protocolFailure("packet ".concat(String(index + 1), " field ").concat(key, " must be an array of strings")) }];
                                }
                                field = function (name) { var _a; return (_a = layers[name]) !== null && _a !== void 0 ? _a : []; };
                                frame = field("frame.number");
                                if (frame.length !== 1 ||
                                    !/^\d+$/u.test(frame[0]) ||
                                    Number(frame[0]) !== index + 1)
                                    return [2 /*return*/, { value: protocolFailure("frame inventory is missing, duplicated or out of order") }];
                                if (field("frame.protocols").length !== 1 ||
                                    field("frame.protocols")[0] === "")
                                    return [2 /*return*/, { value: protocolFailure("packet protocol inventory is missing or ambiguous") }];
                                // Count one occurrence per packet even for loopback or nested IP layers.
                                for (_f = 0, _g = new Set(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], field("ip.src"), true), field("ip.dst"), true), field("ipv6.src"), true), field("ipv6.dst"), true)); _f < _g.length; _f++) {
                                    address = _g[_f];
                                    if (address === "")
                                        continue;
                                    if (!endpoints.has(address))
                                        charge(address);
                                    endpoints.set(address, ((_a = endpoints.get(address)) !== null && _a !== void 0 ? _a : 0) + 1);
                                }
                                questions = new Set(field("dns.qry.name").filter(function (value) { return value !== ""; }));
                                for (_h = 0, questions_1 = questions; _h < questions_1.length; _h++) {
                                    question = questions_1[_h];
                                    if (!dns.has(question)) {
                                        charge(question);
                                        dns.set(question, new Set());
                                    }
                                }
                                addresses = __spreadArray(__spreadArray([], field("dns.a"), true), field("dns.aaaa"), true).filter(function (value) { return value !== ""; });
                                response = field("dns.flags.response");
                                if (addresses.length > 0) {
                                    if (questions.size === 1 &&
                                        response.length > 0 &&
                                        response.every(function (value) { return value === "True" || value === "1"; })) {
                                        values = dns.get(questions.values().next().value);
                                        for (_j = 0, addresses_1 = addresses; _j < addresses_1.length; _j++) {
                                            address = addresses_1[_j];
                                            add(values, address);
                                        }
                                    }
                                    else {
                                        unattributedPackets += 1;
                                        for (_k = 0, addresses_2 = addresses; _k < addresses_2.length; _k++) {
                                            address = addresses_2[_k];
                                            add(unattributed, address);
                                        }
                                    }
                                }
                                for (_l = 0, _m = field("tls.handshake.extensions_server_name"); _l < _m.length; _l++) {
                                    value = _m[_l];
                                    if (value !== "")
                                        add(sni, value);
                                }
                                for (_o = 0, _p = new Set(field("frame.protocols")); _o < _p.length; _o++) {
                                    value = _p[_o];
                                    if (value === "")
                                        continue;
                                    if (!protocols.has(value))
                                        charge(value);
                                    protocols.set(value, ((_b = protocols.get(value)) !== null && _b !== void 0 ? _b : 0) + 1);
                                }
                                for (_q = 0, _r = field("http.request.full_uri"); _q < _r.length; _q++) {
                                    value = _r[_q];
                                    if (value === "" || observedUris.has(value))
                                        continue;
                                    add(observedUris, value);
                                    credentials = (0, recordedTransportUrl_js_1.parseRecordedTransportUrl)(value).credentials;
                                    if (credentials !== null)
                                        uriRedactions += 1;
                                    if (credentials === "ambiguous")
                                        continue;
                                    add(uris, credentials === null
                                        ? value
                                        : value.slice(0, credentials.start) + value.slice(credentials.end));
                                }
                                return [2 /*return*/];
                        }
                    });
                };
                index = 0;
                _c.label = 6;
            case 6:
                if (!(index < packets.length)) return [3 /*break*/, 9];
                return [5 /*yield**/, _loop_1(index)];
            case 7:
                state_1 = _c.sent();
                if (typeof state_1 === "object")
                    return [2 /*return*/, state_1.value];
                _c.label = 8;
            case 8:
                index += 1;
                return [3 /*break*/, 6];
            case 9:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [2 /*return*/, {
                        endpoints: __spreadArray([], endpoints, true).sort(function (a, b) { return b[1] - a[1] || (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(a[0], b[0]); })
                            .map(function (_a) {
                            var address = _a[0], packet_count = _a[1];
                            return ({
                                address: address,
                                port: null,
                                packet_count: packet_count,
                            });
                        }),
                        endpointCount: endpoints.size,
                        dnsQueries: __spreadArray([], dns, true).map(function (_a) {
                            var query = _a[0], addresses = _a[1];
                            return ({
                                query: query,
                                response_addresses: __spreadArray([], addresses, true),
                                response_address_count: addresses.size,
                            });
                        }),
                        dnsQueryCount: dns.size,
                        tlsSniValues: __spreadArray([], sni, true),
                        tlsSniCount: sni.size,
                        protocolDistribution: __spreadArray([], protocols, true).sort(function (a, b) { return b[1] - a[1] || (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(a[0], b[0]); })
                            .map(function (_a) {
                            var protocol = _a[0], packet_count = _a[1];
                            return ({ protocol: protocol, packet_count: packet_count });
                        }),
                        protocolCount: protocols.size,
                        httpRequestUris: __spreadArray([], uris, true),
                        httpRequestUriCount: observedUris.size,
                        httpUriRedactionCount: uriRedactions,
                        unattributedDnsAddresses: __spreadArray([], unattributed, true),
                        unattributedDnsAddressCount: unattributed.size,
                        unattributedDnsPackets: unattributedPackets,
                        packetCount: packets.length,
                        partial: observedUris.size > uris.size || unattributedPackets > 0,
                    }];
        }
    });
}); };
exports.parseTsharkJsonOutput = parseTsharkJsonOutput;
