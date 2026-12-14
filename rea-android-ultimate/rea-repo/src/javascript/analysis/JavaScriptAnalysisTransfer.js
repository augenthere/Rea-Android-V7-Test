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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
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
exports.writeJavaScriptAnalysisTransfer = exports.measureJavaScriptModuleTransfer = exports.javaScriptTransferByteBudget = exports.javaScriptTransferRetentionBytes = exports.javaScriptAnalysisTransferDescriptorSchema = exports.JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES = void 0;
exports.readJavaScriptAnalysisTransfer = readJavaScriptAnalysisTransfer;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var digests_js_1 = require("../../domain/digests.js");
var JavaScriptAnalysisWorkerSchemas_js_1 = require("./JavaScriptAnalysisWorkerSchemas.js");
// Budgets bound transfer representation, independently of source length.
/** Record bound whose transient decoding expansion is reserved by the consumer. */
exports.JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES = 8 * 1024 * 1024;
var FRAME_BYTES = exports.JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES;
var TRANSFER_BYTES = 512 * 1024 * 1024;
var MAX_TRANSFER_BYTES = 2 * 1024 * 1024 * 1024;
var BATCH_BYTES = 1024 * 1024;
var recordSchema = zod_1.z.discriminatedUnion("kind", __spreadArray(__spreadArray([
    zod_1.z.strictObject({
        kind: zod_1.z.literal("projection-header"),
        value: JavaScriptAnalysisWorkerSchemas_js_1.javaScriptWorkerProjectionHeaderSchema,
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("module-header"),
        value: JavaScriptAnalysisWorkerSchemas_js_1.javaScriptWorkerModuleHeaderSchema,
    })
], JavaScriptAnalysisWorkerSchemas_js_1.javaScriptWorkerGraphRecordSchema.options, true), JavaScriptAnalysisWorkerSchemas_js_1.javaScriptWorkerModuleRecordSchema.options, true));
/** Complete-file coordinates authenticated before adopting any worker facts. */
exports.javaScriptAnalysisTransferDescriptorSchema = zod_1.z.strictObject({
    bytes: zod_1.z.number().int().nonnegative().max(MAX_TRANSFER_BYTES),
    sha256: digests_js_1.digestSchema,
    records: zod_1.z.number().int().nonnegative(),
    module_bytes: zod_1.z.number().int().nonnegative(),
    module_records: zod_1.z.number().int().nonnegative(),
    graph_bytes: zod_1.z.number().int().nonnegative(),
    graph_records: zod_1.z.number().int().nonnegative(),
});
/** Conservative retained-object and sealing expansion for validated transfer rows. */
var javaScriptTransferRetentionBytes = function (bytes, records) { return bytes * 8 + records * 64; };
exports.javaScriptTransferRetentionBytes = javaScriptTransferRetentionBytes;
/** Larger streamed files require corresponding parent admission capacity. */
var javaScriptTransferByteBudget = function (resultBudgetBytes) {
    return Math.min(MAX_TRANSFER_BYTES, Math.max(TRANSFER_BYTES, Math.floor(resultBudgetBytes / 8)));
};
exports.javaScriptTransferByteBudget = javaScriptTransferByteBudget;
var assertTransferByteBudget = function (transferBytes) {
    if (!Number.isSafeInteger(transferBytes) ||
        transferBytes < 1 ||
        transferBytes > MAX_TRANSFER_BYTES)
        throw new RangeError("JavaScript transfer requires a valid complete-file byte budget");
};
var encodeTransferRecord = function (input, previousBytes, transferBytes) {
    if (transferBytes === void 0) { transferBytes = TRANSFER_BYTES; }
    var record = recordSchema.parse(input);
    var line = "".concat(JSON.stringify(record), "\n");
    var size = Buffer.byteLength(line);
    if (size > FRAME_BYTES || previousBytes + size > transferBytes)
        throw new analysisErrorCore_js_1.AnalysisResourceConstraintError("analyze_javascript_application", "transport", size > FRAME_BYTES
            ? "A complete JavaScript fact exceeds the transfer record byte budget"
            : "Complete JavaScript file facts exceed the transfer byte budget", {
            transfer_record_bytes: FRAME_BYTES,
            transfer_file_bytes: transferBytes,
            record_bytes: size,
            transfer_bytes_at_least: previousBytes + size,
        });
    return { line: line, size: size, kind: record.kind };
};
function moduleTransferRecords(module) {
    var _i, _a, value, _b, _c, value, _d, _e, value, _f, _g, value;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0: return [4 /*yield*/, {
                    kind: "module-header",
                    value: { coverage: module.coverage, limitations: module.limitations },
                }];
            case 1:
                _h.sent();
                _i = 0, _a = module.scopes;
                _h.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                value = _a[_i];
                return [4 /*yield*/, { kind: "scope", value: value }];
            case 3:
                _h.sent();
                _h.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5:
                _b = 0, _c = module.bindings;
                _h.label = 6;
            case 6:
                if (!(_b < _c.length)) return [3 /*break*/, 9];
                value = _c[_b];
                return [4 /*yield*/, { kind: "binding", value: value }];
            case 7:
                _h.sent();
                _h.label = 8;
            case 8:
                _b++;
                return [3 /*break*/, 6];
            case 9:
                _d = 0, _e = module.callables;
                _h.label = 10;
            case 10:
                if (!(_d < _e.length)) return [3 /*break*/, 13];
                value = _e[_d];
                return [4 /*yield*/, { kind: "callable", value: value }];
            case 11:
                _h.sent();
                _h.label = 12;
            case 12:
                _d++;
                return [3 /*break*/, 10];
            case 13:
                _f = 0, _g = module.moduleLinks;
                _h.label = 14;
            case 14:
                if (!(_f < _g.length)) return [3 /*break*/, 17];
                value = _g[_f];
                return [4 /*yield*/, { kind: "module-link", value: value }];
            case 15:
                _h.sent();
                _h.label = 16;
            case 16:
                _f++;
                return [3 /*break*/, 14];
            case 17: return [2 /*return*/];
        }
    });
}
/** Measure actual validated module rows before allocating an unadmittable graph. */
var measureJavaScriptModuleTransfer = function (module, transferBytes) {
    if (transferBytes === void 0) { transferBytes = TRANSFER_BYTES; }
    assertTransferByteBudget(transferBytes);
    var bytes = 0;
    var records = 0;
    for (var _i = 0, _a = moduleTransferRecords(module); _i < _a.length; _i++) {
        var record = _a[_i];
        bytes += encodeTransferRecord(record, bytes, transferBytes).size;
        records += 1;
    }
    return {
        bytes: bytes,
        records: records,
        retentionBytes: (0, exports.javaScriptTransferRetentionBytes)(bytes, records),
    };
};
exports.measureJavaScriptModuleTransfer = measureJavaScriptModuleTransfer;
/** Encode validated facts in bounded records, without serializing a whole graph or IR. */
var writeJavaScriptAnalysisTransfer = function (path_1, module_1, projection_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, module_1, projection_1], args_1, true), void 0, function (path, module, projection, transferBytes) {
        var output, digest, bytes, records, moduleBytes, moduleRecords, graphBytes, graphRecords, batch, batchBytes, flush, append, _a, _b, record, _c, _d, value, _e, _f, value, _g, _h, value, _j, _k, value, _l, _m, value;
        if (transferBytes === void 0) { transferBytes = TRANSFER_BYTES; }
        return __generator(this, function (_o) {
            switch (_o.label) {
                case 0:
                    assertTransferByteBudget(transferBytes);
                    return [4 /*yield*/, (0, promises_1.open)(path, "wx", 384)];
                case 1:
                    output = _o.sent();
                    digest = (0, node_crypto_1.createHash)("sha256");
                    bytes = 0;
                    records = 0;
                    moduleBytes = 0;
                    moduleRecords = 0;
                    graphBytes = 0;
                    graphRecords = 0;
                    batch = [];
                    batchBytes = 0;
                    flush = function () { return __awaiter(void 0, void 0, void 0, function () {
                        var buffer;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    if (batch.length === 0)
                                        return [2 /*return*/];
                                    buffer = Buffer.from(batch.join(""));
                                    // FileHandle.write can be short; writeFile completes the buffer.
                                    return [4 /*yield*/, output.writeFile(buffer)];
                                case 1:
                                    // FileHandle.write can be short; writeFile completes the buffer.
                                    _a.sent();
                                    digest.update(buffer);
                                    batch = [];
                                    batchBytes = 0;
                                    return [2 /*return*/];
                            }
                        });
                    }); };
                    append = function (input) { return __awaiter(void 0, void 0, void 0, function () {
                        var _a, line, size, kind;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    _a = encodeTransferRecord(input, bytes, transferBytes), line = _a.line, size = _a.size, kind = _a.kind;
                                    bytes += size;
                                    records += 1;
                                    if (["module-header", "scope", "binding", "callable", "module-link"].includes(kind)) {
                                        moduleBytes += size;
                                        moduleRecords += 1;
                                    }
                                    else {
                                        graphBytes += size;
                                        graphRecords += 1;
                                    }
                                    batch.push(line);
                                    batchBytes += size;
                                    if (!(batchBytes >= BATCH_BYTES)) return [3 /*break*/, 2];
                                    return [4 /*yield*/, flush()];
                                case 1:
                                    _b.sent();
                                    _b.label = 2;
                                case 2: return [2 /*return*/];
                            }
                        });
                    }); };
                    _o.label = 2;
                case 2:
                    _o.trys.push([2, , 29, 31]);
                    return [4 /*yield*/, append({
                            kind: "projection-header",
                            value: { roots: projection.roots, truncated: projection.truncated },
                        })];
                case 3:
                    _o.sent();
                    _a = 0, _b = moduleTransferRecords(module);
                    _o.label = 4;
                case 4:
                    if (!(_a < _b.length)) return [3 /*break*/, 7];
                    record = _b[_a];
                    return [4 /*yield*/, append(record)];
                case 5:
                    _o.sent();
                    _o.label = 6;
                case 6:
                    _a++;
                    return [3 /*break*/, 4];
                case 7:
                    _c = 0, _d = projection.evidenceContexts;
                    _o.label = 8;
                case 8:
                    if (!(_c < _d.length)) return [3 /*break*/, 11];
                    value = _d[_c];
                    return [4 /*yield*/, append({ kind: "evidence-context", value: value })];
                case 9:
                    _o.sent();
                    _o.label = 10;
                case 10:
                    _c++;
                    return [3 /*break*/, 8];
                case 11:
                    _e = 0, _f = projection.nodes;
                    _o.label = 12;
                case 12:
                    if (!(_e < _f.length)) return [3 /*break*/, 15];
                    value = _f[_e];
                    return [4 /*yield*/, append({ kind: "node", value: value })];
                case 13:
                    _o.sent();
                    _o.label = 14;
                case 14:
                    _e++;
                    return [3 /*break*/, 12];
                case 15:
                    _g = 0, _h = projection.relations;
                    _o.label = 16;
                case 16:
                    if (!(_g < _h.length)) return [3 /*break*/, 19];
                    value = _h[_g];
                    return [4 /*yield*/, append({ kind: "relation", value: value })];
                case 17:
                    _o.sent();
                    _o.label = 18;
                case 18:
                    _g++;
                    return [3 /*break*/, 16];
                case 19:
                    _j = 0, _k = projection.unknowns;
                    _o.label = 20;
                case 20:
                    if (!(_j < _k.length)) return [3 /*break*/, 23];
                    value = _k[_j];
                    return [4 /*yield*/, append({ kind: "unknown", value: value })];
                case 21:
                    _o.sent();
                    _o.label = 22;
                case 22:
                    _j++;
                    return [3 /*break*/, 20];
                case 23:
                    _l = 0, _m = projection.fingerprints;
                    _o.label = 24;
                case 24:
                    if (!(_l < _m.length)) return [3 /*break*/, 27];
                    value = _m[_l];
                    return [4 /*yield*/, append({ kind: "fingerprint", value: value })];
                case 25:
                    _o.sent();
                    _o.label = 26;
                case 26:
                    _l++;
                    return [3 /*break*/, 24];
                case 27: return [4 /*yield*/, flush()];
                case 28:
                    _o.sent();
                    return [2 /*return*/, {
                            bytes: bytes,
                            sha256: digest.digest("hex"),
                            records: records,
                            module_bytes: moduleBytes,
                            module_records: moduleRecords,
                            graph_bytes: graphBytes,
                            graph_records: graphRecords,
                        }];
                case 29: return [4 /*yield*/, output.close()];
                case 30:
                    _o.sent();
                    return [7 /*endfinally*/];
                case 31: return [2 /*return*/];
            }
        });
    });
};
exports.writeJavaScriptAnalysisTransfer = writeJavaScriptAnalysisTransfer;
function readJavaScriptAnalysisTransfer(path_1, descriptor_1, source_1, signal_1) {
    return __awaiter(this, arguments, void 0, function (path, descriptor, source, signal, retainGraph) {
        var expected, scopes, bindings, callables, moduleLinks, evidenceContexts, nodes, relations, unknowns, fingerprints, projectionHeader, moduleHeader, identities, retainIdentity, records, moduleBytes, moduleRecords, graphBytes, graphRecords, digest, stream, bytes, pending, _a, stream_1, stream_1_1, chunk, newline, line, input, record, e_1_1;
        var _b, e_1, _c, _d;
        if (retainGraph === void 0) { retainGraph = true; }
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    expected = exports.javaScriptAnalysisTransferDescriptorSchema.parse(descriptor);
                    return [4 /*yield*/, (0, promises_1.stat)(path)];
                case 1:
                    if ((_e.sent()).size !== expected.bytes)
                        throw new TypeError("JavaScript analysis transfer byte count does not match");
                    scopes = [];
                    bindings = [];
                    callables = [];
                    moduleLinks = [];
                    evidenceContexts = [];
                    nodes = [];
                    relations = [];
                    unknowns = [];
                    fingerprints = [];
                    identities = new Map();
                    retainIdentity = function (kind, identifier) {
                        var seen = identities.get(kind);
                        if (seen === undefined) {
                            seen = new Set();
                            identities.set(kind, seen);
                        }
                        if (seen.has(identifier))
                            throw new TypeError("Duplicate JavaScript transfer ".concat(kind, " identity: ").concat(identifier));
                        seen.add(identifier);
                    };
                    records = 0;
                    moduleBytes = 0;
                    moduleRecords = 0;
                    graphBytes = 0;
                    graphRecords = 0;
                    digest = (0, node_crypto_1.createHash)("sha256");
                    stream = (0, node_fs_1.createReadStream)(path, __assign({ highWaterMark: 64 * 1024 }, (signal === undefined ? {} : { signal: signal })));
                    bytes = 0;
                    pending = "";
                    stream.setEncoding("utf8");
                    _e.label = 2;
                case 2:
                    _e.trys.push([2, , 15, 16]);
                    _e.label = 3;
                case 3:
                    _e.trys.push([3, 8, 9, 14]);
                    _a = true, stream_1 = __asyncValues(stream);
                    _e.label = 4;
                case 4: return [4 /*yield*/, stream_1.next()];
                case 5:
                    if (!(stream_1_1 = _e.sent(), _b = stream_1_1.done, !_b)) return [3 /*break*/, 7];
                    _d = stream_1_1.value;
                    _a = false;
                    chunk = _d;
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    if (typeof chunk !== "string")
                        throw new TypeError("JavaScript transfer stream is not UTF-8 text");
                    bytes += Buffer.byteLength(chunk);
                    if (bytes > expected.bytes)
                        throw new RangeError("JavaScript transfer grew while being read");
                    digest.update(chunk);
                    pending += chunk;
                    newline = void 0;
                    while ((newline = pending.indexOf("\n")) >= 0) {
                        line = pending.slice(0, newline);
                        pending = pending.slice(newline + 1);
                        if (Buffer.byteLength(line) + 1 > FRAME_BYTES)
                            throw new RangeError("JavaScript transfer record exceeds its byte budget");
                        input = JSON.parse(line);
                        record = recordSchema.parse(input);
                        if ([
                            "module-header",
                            "scope",
                            "binding",
                            "callable",
                            "module-link",
                        ].includes(record.kind)) {
                            moduleBytes += Buffer.byteLength(line) + 1;
                            moduleRecords += 1;
                        }
                        else {
                            graphBytes += Buffer.byteLength(line) + 1;
                            graphRecords += 1;
                        }
                        if (record.kind === "projection-header") {
                            if (records !== 0 || projectionHeader !== undefined)
                                throw new TypeError("Duplicate or late JavaScript projection header");
                            projectionHeader = record.value;
                        }
                        else if (record.kind === "module-header") {
                            if (records !== 1 || moduleHeader !== undefined)
                                throw new TypeError("Duplicate or late JavaScript module header");
                            moduleHeader = record.value;
                        }
                        else {
                            if (projectionHeader === undefined || moduleHeader === undefined)
                                throw new TypeError("JavaScript transfer facts precede their headers");
                            if (!retainGraph &&
                                [
                                    "evidence-context",
                                    "node",
                                    "relation",
                                    "unknown",
                                    "fingerprint",
                                ].includes(record.kind)) {
                                if (record.kind === "node" &&
                                    (record.value.identity.artifact_sha256 !== source.sha256 ||
                                        record.value.identity.module_path !== source.path))
                                    throw new TypeError("JavaScript transfer node belongs to a different artifact source");
                                records += 1;
                                continue;
                            }
                            switch (record.kind) {
                                case "scope":
                                    retainIdentity(record.kind, record.value.scopeId);
                                    scopes.push(record.value);
                                    break;
                                case "binding":
                                    retainIdentity(record.kind, record.value.bindingId);
                                    bindings.push(record.value);
                                    break;
                                case "callable":
                                    retainIdentity(record.kind, record.value.callableId);
                                    callables.push(record.value);
                                    break;
                                case "module-link":
                                    moduleLinks.push(record.value);
                                    break;
                                case "evidence-context":
                                    retainIdentity(record.kind, record.value.context_id);
                                    evidenceContexts.push(record.value);
                                    break;
                                case "node": {
                                    retainIdentity(record.kind, record.value.node_id);
                                    if (record.value.identity.artifact_sha256 !== source.sha256 ||
                                        record.value.identity.module_path !== source.path)
                                        throw new TypeError("JavaScript transfer node belongs to a different artifact source");
                                    nodes.push(record.value);
                                    break;
                                }
                                case "relation":
                                    retainIdentity(record.kind, record.value.relation_id);
                                    relations.push(record.value);
                                    break;
                                case "unknown":
                                    retainIdentity(record.kind, record.value.unknown_id);
                                    unknowns.push(record.value);
                                    break;
                                case "fingerprint":
                                    retainIdentity(record.kind, record.value.fingerprint_id);
                                    fingerprints.push(record.value);
                                    break;
                            }
                        }
                        records += 1;
                    }
                    if (Buffer.byteLength(pending) + 1 > FRAME_BYTES)
                        throw new RangeError("Unterminated JavaScript transfer record exceeds its byte budget");
                    _e.label = 6;
                case 6:
                    _a = true;
                    return [3 /*break*/, 4];
                case 7: return [3 /*break*/, 14];
                case 8:
                    e_1_1 = _e.sent();
                    e_1 = { error: e_1_1 };
                    return [3 /*break*/, 14];
                case 9:
                    _e.trys.push([9, , 12, 13]);
                    if (!(!_a && !_b && (_c = stream_1.return))) return [3 /*break*/, 11];
                    return [4 /*yield*/, _c.call(stream_1)];
                case 10:
                    _e.sent();
                    _e.label = 11;
                case 11: return [3 /*break*/, 13];
                case 12:
                    if (e_1) throw e_1.error;
                    return [7 /*endfinally*/];
                case 13: return [7 /*endfinally*/];
                case 14: return [3 /*break*/, 16];
                case 15:
                    stream.destroy();
                    return [7 /*endfinally*/];
                case 16:
                    if (pending !== "" ||
                        records !== expected.records ||
                        bytes !== expected.bytes ||
                        moduleBytes !== expected.module_bytes ||
                        moduleRecords !== expected.module_records ||
                        graphBytes !== expected.graph_bytes ||
                        graphRecords !== expected.graph_records ||
                        digest.digest("hex") !== expected.sha256)
                        throw new TypeError("JavaScript analysis transfer is incomplete or its digest does not match");
                    if (projectionHeader === undefined || moduleHeader === undefined)
                        throw new TypeError("JavaScript analysis transfer is missing its headers");
                    return [2 /*return*/, {
                            module: __assign(__assign({}, moduleHeader), { scopes: scopes, bindings: bindings, callables: callables, moduleLinks: moduleLinks }),
                            projection: retainGraph
                                ? __assign(__assign({}, projectionHeader), { evidenceContexts: evidenceContexts, nodes: nodes, relations: relations, unknowns: unknowns, fingerprints: fingerprints }) : null,
                        }];
            }
        });
    });
}
