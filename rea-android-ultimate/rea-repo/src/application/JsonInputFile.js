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
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
var __asyncGenerator = (this && this.__asyncGenerator) || function (thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
    function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
    function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
    function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
    function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
    function fulfill(value) { resume("next", value); }
    function reject(value) { resume("throw", value); }
    function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readJsonInputFile = exports.readJsonObjectFile = void 0;
var node_buffer_1 = require("node:buffer");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:stream/promises");
var node_v8_1 = require("node:v8");
var stream_chain_1 = require("stream-chain");
var fun_js_1 = require("stream-chain/fun.js");
var parser_js_1 = require("stream-json/parser.js");
var stream_values_js_1 = require("stream-json/streamers/stream-values.js");
var stream_array_js_1 = require("stream-json/streamers/stream-array.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
var Utf8JsonInput_js_1 = require("./Utf8JsonInput.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var READ_CHUNK_BYTES = 64 * 1024;
var PACKED_TOKEN_PART_CODE_UNITS = 64 * 1024;
// Retain native-parser speed for modest inputs while bounding its extra copies.
// This selects an implementation; larger files remain accepted through streaming.
var NATIVE_PARSE_READ_BUDGET = 8 * 1024 * 1024;
/** Keep native parsing only when input copies and value expansion fit live headroom. */
var nativeParseFits = function (inputBytes) {
    return inputBytes <= NATIVE_PARSE_READ_BUDGET &&
        // The assembler estimate reserves up to 128 bytes per two-byte container.
        // Allow that 64x expansion plus byte/text copies before native JSON.parse,
        // whose individual container allocations cannot be intercepted.
        inputBytes * 72 + READ_CHUNK_BYTES <=
            (0, node_v8_1.getHeapStatistics)().total_available_size;
};
/** Scan selected members without retaining skipped subtrees or prior array items. */
var readJsonObjectFile = function (path, operation, scans, signal, resources) {
    return (0, RegularFileRead_js_1.withRegularFile)(path, function (handle, stats) { return __awaiter(void 0, void 0, void 0, function () {
        var previousDigest, native, value, _i, scans_1, members, _a, members_1, _b, key, member, selected, _c, _d, item, cause_1, _loop_1, _e, scans_2, members, state_1, cause_2, failure;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    _f.trys.push([0, 17, , 18]);
                    return [4 /*yield*/, readNativeJson(handle, stats.size, path, operation, signal)];
                case 1:
                    native = _f.sent();
                    if (!(native !== undefined)) return [3 /*break*/, 12];
                    if (!native.ok)
                        return [2 /*return*/, native];
                    value = native.value;
                    if (typeof value !== "object" ||
                        value === null ||
                        Array.isArray(value))
                        return [2 /*return*/, (0, result_js_1.err)(invalidJson(operation, "JSON document root must be an object"))];
                    _i = 0, scans_1 = scans;
                    _f.label = 2;
                case 2:
                    if (!(_i < scans_1.length)) return [3 /*break*/, 11];
                    members = scans_1[_i];
                    _a = 0, members_1 = members;
                    _f.label = 3;
                case 3:
                    if (!(_a < members_1.length)) return [3 /*break*/, 10];
                    _b = members_1[_a], key = _b[0], member = _b[1];
                    if (!Object.hasOwn(value, key))
                        return [3 /*break*/, 9];
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    member.begin();
                    selected = Reflect.get(value, key);
                    if (member.mode === "array" && !Array.isArray(selected)) {
                        member.reject(new TypeError("JSON member ".concat(key, " must be an array")));
                        return [3 /*break*/, 9];
                    }
                    _c = 0, _d = member.mode === "array" &&
                        Array.isArray(selected)
                        ? selected
                        : [selected];
                    _f.label = 4;
                case 4:
                    if (!(_c < _d.length)) return [3 /*break*/, 9];
                    item = _d[_c];
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    _f.label = 5;
                case 5:
                    _f.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, member.accept(item)];
                case 6:
                    _f.sent();
                    return [3 /*break*/, 8];
                case 7:
                    cause_1 = _f.sent();
                    member.reject(cause_1);
                    return [3 /*break*/, 8];
                case 8:
                    _c++;
                    return [3 /*break*/, 4];
                case 9:
                    _a++;
                    return [3 /*break*/, 3];
                case 10:
                    _i++;
                    return [3 /*break*/, 2];
                case 11: return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                case 12:
                    _loop_1 = function (members) {
                        var hash, rootObject, depth, key, consume, digest;
                        return __generator(this, function (_g) {
                            switch (_g.label) {
                                case 0:
                                    hash = (0, node_crypto_1.createHash)("sha256");
                                    rootObject = false;
                                    depth = 0;
                                    return [4 /*yield*/, (0, promises_1.pipeline)(decodedChunks(handle, stats.size, path, signal, function (bytes) {
                                            hash.update(bytes);
                                        }), (0, stream_chain_1.asStream)((0, fun_js_1.default)((0, parser_js_1.default)({
                                            jsonStreaming: false,
                                            streamValues: false,
                                            packKeys: false,
                                            packStrings: false,
                                            packNumbers: false,
                                        }), packJsonScalars(operation, stats.size, path), function (token) {
                                            var opens = token.name === "startObject" || token.name === "startArray";
                                            var closes = token.name === "endObject" || token.name === "endArray";
                                            if (depth === 0) {
                                                rootObject = token.name === "startObject";
                                            }
                                            else if (rootObject &&
                                                depth === 1 &&
                                                token.name === "keyValue") {
                                                key = token.value;
                                            }
                                            else if (rootObject && depth === 1 && !closes) {
                                                var member = key === undefined ? undefined : members.get(key);
                                                consume = undefined;
                                                if (member !== undefined) {
                                                    member.begin();
                                                    if (member.mode === "array" &&
                                                        token.name !== "startArray") {
                                                        member.reject(new TypeError("JSON member ".concat(key, " must be an array")));
                                                    }
                                                    else {
                                                        consume = memberConsumer(member, operation, stats.size, path);
                                                    }
                                                }
                                                key = undefined;
                                            }
                                            var selected = consume;
                                            if (opens)
                                                depth += 1;
                                            if (closes)
                                                depth -= 1;
                                            if (rootObject && depth === 1 && token.name !== "keyValue")
                                                consume = undefined;
                                            if (selected === undefined)
                                                return stream_chain_1.none;
                                            return selected(token);
                                        })), signal === undefined ? {} : { signal: signal })];
                                case 1:
                                    _g.sent();
                                    if (!rootObject)
                                        return [2 /*return*/, { value: (0, result_js_1.err)(invalidJson(operation, "JSON document root must be an object")) }];
                                    digest = hash.digest("hex");
                                    if (previousDigest !== undefined && digest !== previousDigest)
                                        throw new RegularFile_js_1.RegularFileChangedError(path);
                                    previousDigest = digest;
                                    return [2 /*return*/];
                            }
                        });
                    };
                    _e = 0, scans_2 = scans;
                    _f.label = 13;
                case 13:
                    if (!(_e < scans_2.length)) return [3 /*break*/, 16];
                    members = scans_2[_e];
                    return [5 /*yield**/, _loop_1(members)];
                case 14:
                    state_1 = _f.sent();
                    if (typeof state_1 === "object")
                        return [2 /*return*/, state_1.value];
                    _f.label = 15;
                case 15:
                    _e++;
                    return [3 /*break*/, 13];
                case 16: return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                case 17:
                    cause_2 = _f.sent();
                    failure = jsonReadFailure(cause_2, operation, stats.size, path);
                    if (failure !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(failure)];
                    throw cause_2;
                case 18: return [2 /*return*/];
            }
        });
    }); }, __assign({ signal: signal }, (resources === undefined ? {} : { resources: resources })));
};
exports.readJsonObjectFile = readJsonObjectFile;
var memberConsumer = function (member, operation, size, path) {
    var admit = admitJsonAssembly(operation, size, path);
    var streamer = member.mode === "array" ? (0, stream_array_js_1.default)() : (0, stream_values_js_1.default)();
    var consume = (0, fun_js_1.default)(function (token) { return admit(token); }, streamer, function (row) {
        if (typeof row !== "object" || row === null || !("value" in row))
            throw new Error("Unexpected JSON member parser result");
        // The preceding array item has left the assembler; retain only what the
        // consumer owns and use live headroom when admitting the next item.
        admit = admitJsonAssembly(operation, size, path);
        try {
            var accepted = member.accept(row.value);
            if (accepted instanceof Promise)
                return accepted.then(function () { return stream_chain_1.none; }, function (cause) {
                    member.reject(cause);
                    return stream_chain_1.none;
                });
        }
        catch (cause) {
            member.reject(cause);
        }
        return stream_chain_1.none;
    });
    return function (token) {
        var consumed = consume(token);
        return consumed instanceof Promise ? consumed.then(function () { return stream_chain_1.none; }) : stream_chain_1.none;
    };
};
/** Parse strict UTF-8 JSON without requiring a whole-document string. */
var readJsonInputFile = function (path, operation, signal, resources) {
    return (0, RegularFileRead_js_1.withRegularFile)(path, function (handle, stats) { return __awaiter(void 0, void 0, void 0, function () {
        var found, value, native, cause_3, failure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    found = false;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 5]);
                    return [4 /*yield*/, readNativeJson(handle, stats.size, path, operation, signal)];
                case 2:
                    native = _a.sent();
                    if (native !== undefined)
                        return [2 /*return*/, native];
                    return [4 /*yield*/, (0, promises_1.pipeline)(decodedChunks(handle, stats.size, path, signal), 
                        // Fuse synchronous token stages so only file chunks cross the async
                        // stream boundary. Admission still precedes scalar/value assembly.
                        (0, stream_chain_1.asStream)((0, fun_js_1.default)((0, parser_js_1.default)({
                            jsonStreaming: false,
                            streamValues: false,
                            packKeys: false,
                            packStrings: false,
                            packNumbers: false,
                        }), packJsonScalars(operation, stats.size, path), admitJsonAssembly(operation, stats.size, path), (0, stream_values_js_1.default)(), function (row) {
                            if (found ||
                                typeof row !== "object" ||
                                row === null ||
                                !("key" in row) ||
                                row.key !== 0 ||
                                !("value" in row))
                                throw new Error("Unexpected JSON parser result");
                            found = true;
                            value = row.value;
                            return stream_chain_1.none;
                        })), signal === undefined ? {} : { signal: signal })];
                case 3:
                    _a.sent();
                    return [2 /*return*/, found
                            ? (0, result_js_1.ok)(value)
                            : (0, result_js_1.err)(invalidJson(operation, "JSON document is empty"))];
                case 4:
                    cause_3 = _a.sent();
                    failure = jsonReadFailure(cause_3, operation, stats.size, path);
                    if (failure !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(failure)];
                    throw cause_3;
                case 5: return [2 /*return*/];
            }
        });
    }); }, __assign({ signal: signal }, (resources === undefined ? {} : { resources: resources })));
};
exports.readJsonInputFile = readJsonInputFile;
var jsonReadFailure = function (cause, operation, size, path) {
    if (cause instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
        return cause;
    if (cause instanceof TypeError &&
        "code" in cause &&
        cause.code === "ERR_ENCODING_INVALID_ENCODED_DATA")
        return invalidJson(operation, "JSON input is not valid UTF-8", cause);
    if (cause instanceof SyntaxError ||
        (cause instanceof Error && cause.message.startsWith("Parser ")))
        return invalidJson(operation, cause.message, cause);
    if (cause instanceof Error &&
        ((cause instanceof RangeError &&
            cause.message === "Invalid string length") ||
            ("code" in cause && cause.code === "ERR_STRING_TOO_LONG")))
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "An individual JSON string or number token exceeds the runtime string limit", {
            input_path: path,
            input_file_bytes: size,
            max_string_code_units: node_buffer_1.constants.MAX_STRING_LENGTH,
        }, {
            cause: cause,
            remediationAction: Utf8JsonInput_js_1.JSON_INPUT_RESOURCE_REMEDIATION,
        });
    return undefined;
};
var packJsonScalars = function (operation, inputFileBytes, path) {
    var kind;
    var length = 0;
    var value = "";
    var parts = [];
    var partLength = 0;
    return function (token) {
        if (typeof token !== "object" || token === null || !("name" in token))
            throw new Error("Unexpected JSON parser token");
        switch (token.name) {
            case "startKey":
            case "startString":
                kind = token.name === "startKey" ? "keyValue" : "stringValue";
                break;
            case "startNumber":
                kind = "numberValue";
                break;
            case "numberChunk":
            case "stringChunk":
                if (kind === undefined ||
                    !("value" in token) ||
                    typeof token.value !== "string")
                    throw new Error("Unexpected JSON scalar fragment");
                length += token.value.length;
                if (length > node_buffer_1.constants.MAX_STRING_LENGTH)
                    throw new RangeError("Invalid string length");
                parts.push(token.value);
                partLength += token.value.length;
                if (partLength >= PACKED_TOKEN_PART_CODE_UNITS) {
                    // The tokenizer emits short fragments. Coalesce them before retaining
                    // a scalar so millions of substring/rope nodes cannot exhaust the heap
                    // before the native string-length constraint can be reported.
                    requireStringAssemblyHeadroom(operation, inputFileBytes, path, length);
                    value += parts.join("");
                    parts = [];
                    partLength = 0;
                }
                break;
            case "endKey":
            case "endString":
            case "endNumber": {
                if (kind === undefined)
                    throw new Error("Unexpected JSON scalar end");
                requireStringAssemblyHeadroom(operation, inputFileBytes, path, length);
                var packed = { name: kind, value: value + parts.join("") };
                kind = undefined;
                length = 0;
                value = "";
                parts = [];
                partLength = 0;
                return packed;
            }
            default:
                return token;
        }
        return stream_chain_1.none;
    };
};
/** Admit the retained value graph before the upstream assembler grows it. */
var admitJsonAssembly = function (operation, inputFileBytes, path) {
    var projectedBytes = 0;
    var nextCheck = 0;
    return function (token) {
        if (typeof token !== "object" || token === null || !("name" in token))
            throw new Error("Unexpected JSON assembly token");
        if (token.name === "startObject" || token.name === "startArray") {
            projectedBytes += 128;
        }
        else if (token.name === "keyValue" || token.name === "stringValue") {
            if (!("value" in token) || typeof token.value !== "string")
                throw new Error("Unexpected packed JSON string");
            projectedBytes += 64 + token.value.length * 2;
        }
        else if (token.name === "numberValue" ||
            token.name === "nullValue" ||
            token.name === "trueValue" ||
            token.name === "falseValue") {
            projectedBytes += 64;
        }
        if (projectedBytes >= nextCheck) {
            var heap = (0, node_v8_1.getHeapStatistics)();
            // Conservative capacity for containers, property/array slots and UTF-16
            // values. Keep another whole projection available for container growth,
            // plus the next chunk of estimates between samples. This is admission
            // against live runtime headroom, not a fixed document-size policy.
            var requiredBytes = projectedBytes + READ_CHUNK_BYTES;
            if (requiredBytes > heap.total_available_size)
                throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "Insufficient heap headroom to materialize the complete JSON value", {
                    input_path: path,
                    input_file_bytes: inputFileBytes,
                    projected_value_bytes: projectedBytes,
                    assembly_headroom_bytes: requiredBytes,
                    available_heap_bytes: heap.total_available_size,
                    heap_size_limit_bytes: heap.heap_size_limit,
                }, { remediationAction: Utf8JsonInput_js_1.JSON_INPUT_RESOURCE_REMEDIATION });
            nextCheck = projectedBytes + READ_CHUNK_BYTES;
        }
        return token;
    };
};
var requireStringAssemblyHeadroom = function (operation, inputFileBytes, path, stringCodeUnits) {
    if (stringCodeUnits < PACKED_TOKEN_PART_CODE_UNITS)
        return;
    var heap = (0, node_v8_1.getHeapStatistics)();
    // Concatenation or key interning may flatten the retained rope. Reserve its
    // UTF-16 representation and the next coalesced part before that allocation.
    var requiredBytes = 2 * (stringCodeUnits + PACKED_TOKEN_PART_CODE_UNITS);
    if (requiredBytes > heap.total_available_size)
        throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "Insufficient heap headroom to assemble a complete JSON string", {
            input_path: path,
            input_file_bytes: inputFileBytes,
            string_code_units: stringCodeUnits,
            string_assembly_headroom_bytes: requiredBytes,
            available_heap_bytes: heap.total_available_size,
            heap_size_limit_bytes: heap.heap_size_limit,
        }, {
            remediationAction: Utf8JsonInput_js_1.JSON_INPUT_RESOURCE_REMEDIATION,
        });
};
function decodedChunks(handle, admittedBytes, path, signal, observe) {
    return __asyncGenerator(this, arguments, function decodedChunks_1() {
        var decoder, leading, checked, bytes, observedBytes, read, chunk;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
                    leading = true;
                    checked = function (text) {
                        if (leading && text.length > 0) {
                            leading = false;
                            if (text.startsWith("\uFEFF"))
                                throw new JsonByteOrderMarkError();
                        }
                        return text;
                    };
                    bytes = Buffer.allocUnsafe(READ_CHUNK_BYTES);
                    observedBytes = 0;
                    _a.label = 1;
                case 1:
                    if (!true) return [3 /*break*/, 5];
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [4 /*yield*/, __await(handle.read(bytes, 0, Math.min(bytes.length, admittedBytes - observedBytes + 1), observedBytes))];
                case 2:
                    read = _a.sent();
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    if (read.bytesRead === 0)
                        return [3 /*break*/, 5];
                    observedBytes += read.bytesRead;
                    if (observedBytes > admittedBytes)
                        throw new RegularFile_js_1.RegularFileChangedError(path);
                    chunk = bytes.subarray(0, read.bytesRead);
                    observe === null || observe === void 0 ? void 0 : observe(chunk);
                    return [4 /*yield*/, __await(checked(decoder.decode(chunk, { stream: true })))];
                case 3: return [4 /*yield*/, _a.sent()];
                case 4:
                    _a.sent();
                    return [3 /*break*/, 1];
                case 5:
                    if (observedBytes !== admittedBytes)
                        throw new RegularFile_js_1.RegularFileChangedError(path);
                    return [4 /*yield*/, __await(checked(decoder.decode()))];
                case 6: return [4 /*yield*/, _a.sent()];
                case 7:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
/** A streamed JSON file begins with a byte-order mark; reported as invalid JSON. */
var JsonByteOrderMarkError = /** @class */ (function (_super) {
    __extends(JsonByteOrderMarkError, _super);
    function JsonByteOrderMarkError() {
        return _super.call(this, Utf8JsonInput_js_1.JSON_BYTE_ORDER_MARK_MESSAGE) || this;
    }
    return JsonByteOrderMarkError;
}(SyntaxError));
var readPrefix = function (handle, size, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var bytes, offset, read;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                bytes = Buffer.allocUnsafe(size);
                offset = 0;
                _a.label = 1;
            case 1:
                if (!(offset < bytes.length)) return [3 /*break*/, 3];
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [4 /*yield*/, handle.read(bytes, offset, bytes.length - offset, null)];
            case 2:
                read = _a.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                if (read.bytesRead === 0)
                    return [2 /*return*/, { bytes: bytes.subarray(0, offset), complete: true }];
                offset += read.bytesRead;
                return [3 /*break*/, 1];
            case 3: 
            // One byte beyond the admitted extent proves the selected file changed.
            return [2 /*return*/, { bytes: bytes, complete: false }];
        }
    });
}); };
var readNativeJson = function (handle, size, path, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var prefix, parsed;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!nativeParseFits(size))
                    return [2 /*return*/, undefined];
                return [4 /*yield*/, readPrefix(handle, size + 1, signal)];
            case 1:
                prefix = _a.sent();
                if (!prefix.complete || prefix.bytes.length !== size)
                    throw new RegularFile_js_1.RegularFileChangedError(path);
                parsed = (0, Utf8JsonInput_js_1.parseUtf8Json)(prefix.bytes, operation, path, "json-file-input");
                return [2 /*return*/, parsed.ok
                        ? (0, result_js_1.ok)(parsed.value)
                        : (0, result_js_1.err)(invalidJson(operation, parsed.error, parsed.cause))];
        }
    });
}); };
var invalidJson = function (operation, message, cause) {
    return new analysisErrorCore_js_1.AnalysisInputError(operation, cause === undefined ? undefined : { cause: cause }, [{ path: [], reason: "invalid_format", expected: "JSON", message: message }]);
};
