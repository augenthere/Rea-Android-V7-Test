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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _MachOSliceArtifactReader_instances, _MachOSliceArtifactReader_command, _MachOSliceArtifactReader_source, _MachOSliceArtifactReader_ownedSource, _MachOSliceArtifactReader_pendingSource, _MachOSliceArtifactReader_entries, _MachOSliceArtifactReader_pendingCommands, _MachOSliceArtifactReader_ownsSource, _MachOSliceArtifactReader_closed, _MachOSliceArtifactReader_closePromise, _MachOSliceArtifactReader_releaseResources, _MachOSliceArtifactReader_ensureSource, _MachOSliceArtifactReader_acquireSource, _MachOSliceArtifactReader_closeSource, _MachOSliceArtifactReader_verifySource;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MachOSliceArtifactReader = void 0;
var ArtifactFileOperation_js_1 = require("./ArtifactFileOperation.js");
var promises_1 = require("node:fs/promises");
var node_stream_1 = require("node:stream");
var CommandRunner_js_1 = require("../native/CommandRunner.js");
var lipo_js_1 = require("../native/parsers/lipo.js");
var machoCpuIdentity_js_1 = require("../domain/apple/machoCpuIdentity.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var MachoLoadCommandReader_js_1 = require("./apple/MachoLoadCommandReader.js");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var StreamBytes_js_1 = require("./StreamBytes.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var readArtifactFileChunks_js_1 = require("./readArtifactFileChunks.js");
/** Read-only universal Mach-O slice reader backed by native lipo metadata. */
var MachOSliceArtifactReader = /** @class */ (function () {
    function MachOSliceArtifactReader(path, environment, runner, source) {
        if (runner === void 0) { runner = new CommandRunner_js_1.XcrunCommandRunner(environment); }
        _MachOSliceArtifactReader_instances.add(this);
        this.path = path;
        this.runner = runner;
        this.format = "file";
        _MachOSliceArtifactReader_command.set(this, void 0);
        _MachOSliceArtifactReader_source.set(this, void 0);
        _MachOSliceArtifactReader_ownedSource.set(this, void 0);
        _MachOSliceArtifactReader_pendingSource.set(this, void 0);
        _MachOSliceArtifactReader_entries.set(this, new Map());
        _MachOSliceArtifactReader_pendingCommands.set(this, new Set());
        _MachOSliceArtifactReader_ownsSource.set(this, void 0);
        _MachOSliceArtifactReader_closed.set(this, false);
        _MachOSliceArtifactReader_closePromise.set(this, void 0);
        __classPrivateFieldSet(this, _MachOSliceArtifactReader_source, source, "f");
        __classPrivateFieldSet(this, _MachOSliceArtifactReader_ownsSource, source === undefined, "f");
    }
    MachOSliceArtifactReader.prototype.entries = function (signal) {
        return __asyncGenerator(this, arguments, function entries_1() {
            var source, command, captured, fileSize, architectures, structural, slices, matchingSlices, unmatched, _loop_1, _i, architectures_1, reported, _a, architectures_2, architecture, structuralSlice, offset, sliceSize, entry;
            var _b, _c, _d, _e, _f, _g, _h, _j;
            return __generator(this, function (_k) {
                switch (_k.label) {
                    case 0:
                        __classPrivateFieldGet(this, _MachOSliceArtifactReader_entries, "f").clear();
                        return [4 /*yield*/, __await(__classPrivateFieldGet(this, _MachOSliceArtifactReader_instances, "m", _MachOSliceArtifactReader_ensureSource).call(this))];
                    case 1:
                        source = _k.sent();
                        return [4 /*yield*/, __await(__classPrivateFieldGet(this, _MachOSliceArtifactReader_instances, "m", _MachOSliceArtifactReader_verifySource).call(this, source))];
                    case 2:
                        _k.sent();
                        if (__classPrivateFieldGet(this, _MachOSliceArtifactReader_closed, "f"))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Universal Mach-O reader is closed");
                        command = this.runner.run("lipo", ["-detailed_info", this.path], signal === undefined ? {} : { signal: signal });
                        __classPrivateFieldGet(this, _MachOSliceArtifactReader_pendingCommands, "f").add(command);
                        _k.label = 3;
                    case 3:
                        _k.trys.push([3, , 5, 6]);
                        return [4 /*yield*/, __await(command)];
                    case 4:
                        captured = _k.sent();
                        return [3 /*break*/, 6];
                    case 5:
                        __classPrivateFieldGet(this, _MachOSliceArtifactReader_pendingCommands, "f").delete(command);
                        return [7 /*endfinally*/];
                    case 6:
                        if (!captured.ok)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure(captured.error.reason === "cancelled" ? "cancelled" : "unavailable", captured.error.detail === null
                                ? "lipo could not enumerate universal Mach-O slices"
                                : "lipo could not enumerate universal Mach-O slices: ".concat(captured.error.detail), __assign({ cause: captured.error }, (captured.error.cleanupFailure === null &&
                                captured.error.cleanupResources.length === 0
                                ? {}
                                : {
                                    cleanup: {
                                        reason: (_b = captured.error.cleanupFailure) !== null && _b !== void 0 ? _b : "Native command cleanup remains unverified",
                                        resources: __spreadArray([], captured.error.cleanupResources, true),
                                    },
                                })));
                        if (__classPrivateFieldGet(this, _MachOSliceArtifactReader_closed, "f"))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Universal Mach-O reader closed during slice discovery");
                        __classPrivateFieldSet(this, _MachOSliceArtifactReader_command, {
                            tool: captured.value.tool,
                            arguments: ["-detailed_info", "$ARTIFACT"],
                            tool_version: captured.value.toolVersion,
                            executable_sha256: captured.value.executableSha256,
                            exit_code: captured.value.exitCode,
                            effects: ["read"],
                        }, "f");
                        return [4 /*yield*/, __await(__classPrivateFieldGet(this, _MachOSliceArtifactReader_instances, "m", _MachOSliceArtifactReader_verifySource).call(this, source))];
                    case 7:
                        _k.sent();
                        fileSize = source.initial.size;
                        architectures = (0, lipo_js_1.parseLipoOutput)(captured.value.stdout, this.path).architectures;
                        return [4 /*yield*/, __await(readStructuralSlices(source.handle, fileSize))];
                    case 8:
                        structural = _k.sent();
                        return [4 /*yield*/, __await(__classPrivateFieldGet(this, _MachOSliceArtifactReader_instances, "m", _MachOSliceArtifactReader_verifySource).call(this, source))];
                    case 9:
                        _k.sent();
                        if (structural.status === "malformed")
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Mach-O structural slice index is malformed: ".concat(structural.reason));
                        // A valid universal binary can hold slices REA cannot index, such as
                        // big-endian PowerPC. lipo's own ranges still inventory every slice.
                        if (structural.status === "unsupported" &&
                            architectures.some(function (_a) {
                                var file_offset = _a.file_offset, size = _a.size;
                                return file_offset === null || size === null;
                            }))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Mach-O structural slice index is unsupported: ".concat(structural.reason));
                        slices = structural.status === "parsed" ? structural.slices : null;
                        matchingSlices = new Map();
                        if (slices !== null) {
                            if (slices.length !== architectures.length)
                                throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "lipo architecture count disagrees with the Mach-O FAT table");
                            unmatched = __spreadArray([], slices, true);
                            _loop_1 = function (reported) {
                                var match = unmatched.findIndex(function (observed) {
                                    return lipoMatchesSlice(reported, observed, slices.length === 1);
                                });
                                if (match < 0)
                                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "lipo slice metadata disagrees with the Mach-O FAT table: ".concat(reported.name, " (cputype=").concat((_c = reported.cpu_type) !== null && _c !== void 0 ? _c : "unknown", ", cpusubtype=").concat((_d = reported.cpu_subtype) !== null && _d !== void 0 ? _d : "unknown", ", offset=").concat((_e = reported.file_offset) !== null && _e !== void 0 ? _e : "unknown", ", size=").concat((_f = reported.size) !== null && _f !== void 0 ? _f : "unknown", ", alignment=").concat((_g = reported.alignment) !== null && _g !== void 0 ? _g : "unknown", ")"));
                                var observed = unmatched.splice(match, 1)[0];
                                if (observed !== undefined)
                                    matchingSlices.set(reported, observed);
                            };
                            for (_i = 0, architectures_1 = architectures; _i < architectures_1.length; _i++) {
                                reported = architectures_1[_i];
                                _loop_1(reported);
                            }
                        }
                        _a = 0, architectures_2 = architectures;
                        _k.label = 10;
                    case 10:
                        if (!(_a < architectures_2.length)) return [3 /*break*/, 14];
                        architecture = architectures_2[_a];
                        structuralSlice = matchingSlices.get(architecture);
                        offset = (_h = architecture.file_offset) !== null && _h !== void 0 ? _h : structuralSlice === null || structuralSlice === void 0 ? void 0 : structuralSlice.slice_offset;
                        sliceSize = (_j = architecture.size) !== null && _j !== void 0 ? _j : structuralSlice === null || structuralSlice === void 0 ? void 0 : structuralSlice.slice_size;
                        if (offset === undefined || sliceSize === undefined)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "lipo omitted a universal slice byte range");
                        if (!Number.isSafeInteger(offset) ||
                            !Number.isSafeInteger(sliceSize) ||
                            offset < 0 ||
                            sliceSize <= 0 ||
                            !Number.isSafeInteger(offset + sliceSize) ||
                            offset + sliceSize > fileSize)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "lipo reported an out-of-bounds Mach-O slice: ".concat(architecture.name));
                        entry = {
                            path: "slices/".concat(architecture.name),
                            kind: "slice",
                            declaredSize: sliceSize,
                            compressedSize: null,
                            executable: true,
                            encrypted: false,
                            byteOffset: offset,
                            declaredSha256: null,
                            unpacked: false,
                            limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray([], (structural.status === "not-mach-o"
                                ? [
                                    "Structural Mach-O facts were unavailable; slice range is based on lipo output.",
                                ]
                                : structural.status === "unsupported"
                                    ? [
                                        "Structural Mach-O facts were unsupported (".concat(structural.reason, "); slice range is based on lipo output."),
                                    ]
                                    : []), true), (architecture.file_offset === null || architecture.size === null
                                ? [
                                    "Slice range was derived from structural Mach-O facts because lipo omitted it.",
                                ]
                                : []), true), (architecture.cpu_type !== null &&
                                architecture.cpu_type_code === null
                                ? [
                                    "lipo CPU type is retained as unnormalized source text: ".concat(architecture.cpu_type),
                                ]
                                : []), true), (architecture.cpu_subtype !== null &&
                                architecture.cpu_subtype_code === null
                                ? [
                                    "lipo CPU subtype is retained as unnormalized source text: ".concat(architecture.cpu_subtype).concat(architecture.capabilities === null ? "" : "; capabilities ".concat(architecture.capabilities)),
                                ]
                                : []), true),
                            adapterKey: "".concat(String(offset), ":").concat(String(sliceSize)),
                        };
                        __classPrivateFieldGet(this, _MachOSliceArtifactReader_entries, "f").set(entry.adapterKey, (0, ArtifactReader_js_1.copyArtifactEntry)(entry));
                        return [4 /*yield*/, __await(entry)];
                    case 11: return [4 /*yield*/, _k.sent()];
                    case 12:
                        _k.sent();
                        _k.label = 13;
                    case 13:
                        _a++;
                        return [3 /*break*/, 10];
                    case 14: return [2 /*return*/];
                }
            });
        });
    };
    MachOSliceArtifactReader.prototype.open = function (entry, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var produced, offset, size, source, sourceStream, verifySource, validatingSource, completionFailure, output, onSourceError, onAbort;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            return [2 /*return*/, Promise.reject(new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Mach-O slice read cancelled", {
                                    cause: signal.reason,
                                }))];
                        produced = __classPrivateFieldGet(this, _MachOSliceArtifactReader_entries, "f").get(entry.adapterKey);
                        if (produced === undefined || !(0, ArtifactReader_js_1.sameArtifactEntry)(entry, produced))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Mach-O slice entry metadata does not match this reader's inventory");
                        offset = produced.byteOffset;
                        size = produced.declaredSize;
                        if (offset === null ||
                            size === null ||
                            !Number.isSafeInteger(offset) ||
                            !Number.isSafeInteger(size) ||
                            offset < 0 ||
                            size <= 0)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Invalid Mach-O slice byte range");
                        return [4 /*yield*/, __classPrivateFieldGet(this, _MachOSliceArtifactReader_instances, "m", _MachOSliceArtifactReader_ensureSource).call(this)];
                    case 1:
                        source = _a.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _MachOSliceArtifactReader_instances, "m", _MachOSliceArtifactReader_verifySource).call(this, source)];
                    case 2:
                        _a.sent();
                        if (!Number.isSafeInteger(offset + size) ||
                            offset + size > source.initial.size)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Mach-O slice range is outside the artifact: ".concat(entry.path));
                        sourceStream = (0, readArtifactFileChunks_js_1.readArtifactFileChunks)(source.handle, __assign({ start: offset, end: offset + size - 1 }, (signal === undefined ? {} : { signal: signal })));
                        verifySource = function () { return __classPrivateFieldGet(_this, _MachOSliceArtifactReader_instances, "m", _MachOSliceArtifactReader_verifySource).call(_this, source); };
                        validatingSource = false;
                        completionFailure = function () {
                            var coverage = sourceStream.readCoverage();
                            if (coverage.kind !== "complete")
                                return new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Mach-O slice read coverage is incomplete: ".concat(entry.path));
                            if (coverage.bytes !== BigInt(size))
                                return new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Mach-O slice size disagrees with lipo metadata: ".concat(entry.path));
                            if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                                return new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Mach-O slice read cancelled", { cause: signal.reason });
                            return undefined;
                        };
                        output = node_stream_1.Readable.from((function () {
                            return __asyncGenerator(this, arguments, function () {
                                var _a, sourceStream_1, sourceStream_1_1, raw, chunk, failure_1, e_1_1, cause_1, failure;
                                var _b, e_1, _c, _d;
                                return __generator(this, function (_e) {
                                    switch (_e.label) {
                                        case 0:
                                            _e.trys.push([0, 15, , 16]);
                                            _e.label = 1;
                                        case 1:
                                            _e.trys.push([1, 8, 9, 14]);
                                            _a = true, sourceStream_1 = __asyncValues(sourceStream);
                                            _e.label = 2;
                                        case 2: return [4 /*yield*/, __await(sourceStream_1.next())];
                                        case 3:
                                            if (!(sourceStream_1_1 = _e.sent(), _b = sourceStream_1_1.done, !_b)) return [3 /*break*/, 7];
                                            _d = sourceStream_1_1.value;
                                            _a = false;
                                            raw = _d;
                                            chunk = (0, StreamBytes_js_1.streamChunkToBuffer)(raw);
                                            if (sourceStream.readCoverage().kind === "complete" &&
                                                (signal === null || signal === void 0 ? void 0 : signal.aborted)) {
                                                failure_1 = completionFailure();
                                                if (failure_1 !== undefined)
                                                    throw failure_1;
                                            }
                                            return [4 /*yield*/, __await(chunk)];
                                        case 4: return [4 /*yield*/, _e.sent()];
                                        case 5:
                                            _e.sent();
                                            _e.label = 6;
                                        case 6:
                                            _a = true;
                                            return [3 /*break*/, 2];
                                        case 7: return [3 /*break*/, 14];
                                        case 8:
                                            e_1_1 = _e.sent();
                                            e_1 = { error: e_1_1 };
                                            return [3 /*break*/, 14];
                                        case 9:
                                            _e.trys.push([9, , 12, 13]);
                                            if (!(!_a && !_b && (_c = sourceStream_1.return))) return [3 /*break*/, 11];
                                            return [4 /*yield*/, __await(_c.call(sourceStream_1))];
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
                                            cause_1 = _e.sent();
                                            if (cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                                                throw cause_1;
                                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Could not read Mach-O slice range: ".concat(entry.path), { cause: cause_1 });
                                        case 16:
                                            validatingSource = true;
                                            failure = completionFailure();
                                            if (failure !== undefined)
                                                throw failure;
                                            _e.label = 17;
                                        case 17:
                                            _e.trys.push([17, , 19, 20]);
                                            return [4 /*yield*/, __await(verifySource())];
                                        case 18:
                                            _e.sent();
                                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                            return [3 /*break*/, 20];
                                        case 19:
                                            validatingSource = false;
                                            return [7 /*endfinally*/];
                                        case 20: return [2 /*return*/];
                                    }
                                });
                            });
                        })());
                        onSourceError = function (cause) {
                            var completedCancellation = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                                cause.reason === "cancelled" &&
                                sourceStream.readCoverage().kind === "complete" &&
                                !validatingSource
                                ? completionFailure()
                                : undefined;
                            output.destroy(completedCancellation !== null && completedCancellation !== void 0 ? completedCancellation : (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure
                                ? cause
                                : new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Could not read Mach-O slice range: ".concat(entry.path), { cause: cause })));
                        };
                        sourceStream.on("error", onSourceError);
                        sourceStream.once("close", function () {
                            return sourceStream.removeListener("error", onSourceError);
                        });
                        onAbort = function () {
                            if (sourceStream.readCoverage().kind === "complete" &&
                                (sourceStream.errored === null ||
                                    (sourceStream.errored instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                                        sourceStream.errored.reason === "cancelled")) &&
                                !validatingSource &&
                                !output.destroyed) {
                                var failure = completionFailure();
                                if (failure !== undefined)
                                    output.destroy(failure);
                            }
                        };
                        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
                        output.once("close", function () {
                            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
                            if (!sourceStream.destroyed)
                                sourceStream.destroy();
                        });
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            onAbort();
                        return [2 /*return*/, output];
                }
            });
        });
    };
    MachOSliceArtifactReader.prototype.provenance = function () {
        return __classPrivateFieldGet(this, _MachOSliceArtifactReader_command, "f") === undefined ? [] : [structuredClone(__classPrivateFieldGet(this, _MachOSliceArtifactReader_command, "f"))];
    };
    MachOSliceArtifactReader.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                __classPrivateFieldSet(this, _MachOSliceArtifactReader_closed, true, "f");
                __classPrivateFieldSet(this, _MachOSliceArtifactReader_closePromise, (_a = __classPrivateFieldGet(this, _MachOSliceArtifactReader_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _MachOSliceArtifactReader_instances, "m", _MachOSliceArtifactReader_releaseResources).call(this).catch(function (cause) {
                    __classPrivateFieldSet(_this, _MachOSliceArtifactReader_closePromise, undefined, "f");
                    throw cause;
                }), "f");
                return [2 /*return*/, __classPrivateFieldGet(this, _MachOSliceArtifactReader_closePromise, "f")];
            });
        });
    };
    return MachOSliceArtifactReader;
}());
exports.MachOSliceArtifactReader = MachOSliceArtifactReader;
_MachOSliceArtifactReader_command = new WeakMap(), _MachOSliceArtifactReader_source = new WeakMap(), _MachOSliceArtifactReader_ownedSource = new WeakMap(), _MachOSliceArtifactReader_pendingSource = new WeakMap(), _MachOSliceArtifactReader_entries = new WeakMap(), _MachOSliceArtifactReader_pendingCommands = new WeakMap(), _MachOSliceArtifactReader_ownsSource = new WeakMap(), _MachOSliceArtifactReader_closed = new WeakMap(), _MachOSliceArtifactReader_closePromise = new WeakMap(), _MachOSliceArtifactReader_instances = new WeakSet(), _MachOSliceArtifactReader_releaseResources = function _MachOSliceArtifactReader_releaseResources() {
    return __awaiter(this, void 0, void 0, function () {
        var cleanup, failures, cause_2, cause_3;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, Promise.allSettled(__classPrivateFieldGet(this, _MachOSliceArtifactReader_pendingCommands, "f"))];
                case 1:
                    _d.sent();
                    _d.label = 2;
                case 2:
                    _d.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, ((_b = (_a = this.runner).retryCleanup) === null || _b === void 0 ? void 0 : _b.call(_a))];
                case 3:
                    failures = (_c = (_d.sent())) !== null && _c !== void 0 ? _c : [];
                    if (failures.length > 0)
                        cleanup = {
                            reason: failures
                                .map(function (_a) {
                                var reason = _a.reason, resources = _a.resources;
                                return "".concat(resources.join(", "), ": ").concat(reason);
                            })
                                .join("; "),
                            resources: __spreadArray([], new Set(failures.flatMap(function (_a) {
                                var resources = _a.resources;
                                return resources;
                            })), true),
                        };
                    return [3 /*break*/, 5];
                case 4:
                    cause_2 = _d.sent();
                    cleanup = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_2, "native-command-process-cleanup");
                    return [3 /*break*/, 5];
                case 5:
                    _d.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _MachOSliceArtifactReader_instances, "m", _MachOSliceArtifactReader_closeSource).call(this)];
                case 6:
                    _d.sent();
                    return [3 /*break*/, 8];
                case 7:
                    cause_3 = _d.sent();
                    if (cleanup === undefined)
                        throw cause_3;
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(cause_3, cleanup);
                case 8:
                    if (cleanup !== undefined)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Native command process cleanup remains incomplete", { cleanup: cleanup });
                    return [2 /*return*/];
            }
        });
    });
}, _MachOSliceArtifactReader_ensureSource = function _MachOSliceArtifactReader_ensureSource() {
    return __awaiter(this, void 0, void 0, function () {
        var source;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _MachOSliceArtifactReader_closed, "f"))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Universal Mach-O reader is closed");
                    if (__classPrivateFieldGet(this, _MachOSliceArtifactReader_source, "f") !== undefined)
                        return [2 /*return*/, __classPrivateFieldGet(this, _MachOSliceArtifactReader_source, "f")];
                    __classPrivateFieldSet(this, _MachOSliceArtifactReader_pendingSource, (_a = __classPrivateFieldGet(this, _MachOSliceArtifactReader_pendingSource, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _MachOSliceArtifactReader_instances, "m", _MachOSliceArtifactReader_acquireSource).call(this), "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _MachOSliceArtifactReader_pendingSource, "f")];
                case 1:
                    source = _b.sent();
                    if (__classPrivateFieldGet(this, _MachOSliceArtifactReader_closed, "f"))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Universal Mach-O reader closed during source acquisition");
                    return [2 /*return*/, source];
            }
        });
    });
}, _MachOSliceArtifactReader_acquireSource = function _MachOSliceArtifactReader_acquireSource() {
    return __awaiter(this, void 0, void 0, function () {
        var handle, cause_4, primary, owner, initial, source, cause_5, cleanupCause_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(this.path, { symlinks: "reject" })];
                case 1:
                    handle = _a.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cause_4 = _a.sent();
                    if (!(cause_4 instanceof RegularFile_js_1.RegularFileAdmissionFailure))
                        throw cause_4;
                    __classPrivateFieldSet(this, _MachOSliceArtifactReader_ownedSource, cause_4.owner, "f");
                    primary = cause_4.cause instanceof RegularFile_js_1.NonRegularFileReadError
                        ? new ArtifactReader_js_1.ArtifactReaderFailure("format", "Universal Mach-O source is not a regular file: ".concat(this.path), { cause: cause_4.cause })
                        : cause_4.cause;
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(primary, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_4.cleanupCause, this.path));
                case 3:
                    owner = new OwnedFileHandle_js_1.OwnedFileHandle(handle);
                    __classPrivateFieldSet(this, _MachOSliceArtifactReader_ownedSource, owner, "f");
                    _a.label = 4;
                case 4:
                    _a.trys.push([4, 6, , 11]);
                    return [4 /*yield*/, handle.stat()];
                case 5:
                    initial = _a.sent();
                    source = { handle: handle, initial: initial };
                    __classPrivateFieldSet(this, _MachOSliceArtifactReader_source, source, "f");
                    return [2 /*return*/, source];
                case 6:
                    cause_5 = _a.sent();
                    _a.label = 7;
                case 7:
                    _a.trys.push([7, 9, , 10]);
                    return [4 /*yield*/, owner.close()];
                case 8:
                    _a.sent();
                    __classPrivateFieldSet(this, _MachOSliceArtifactReader_ownedSource, undefined, "f");
                    return [3 /*break*/, 10];
                case 9:
                    cleanupCause_1 = _a.sent();
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(cause_5, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanupCause_1, this.path));
                case 10: throw cause_5;
                case 11: return [2 /*return*/];
            }
        });
    });
}, _MachOSliceArtifactReader_closeSource = function _MachOSliceArtifactReader_closeSource() {
    return __awaiter(this, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, ((_a = __classPrivateFieldGet(this, _MachOSliceArtifactReader_pendingSource, "f")) === null || _a === void 0 ? void 0 : _a.catch(function () { return undefined; }))];
                case 1:
                    _b.sent();
                    if (!__classPrivateFieldGet(this, _MachOSliceArtifactReader_ownsSource, "f") || __classPrivateFieldGet(this, _MachOSliceArtifactReader_ownedSource, "f") === undefined)
                        return [2 /*return*/];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _MachOSliceArtifactReader_ownedSource, "f").close()];
                case 2:
                    _b.sent();
                    __classPrivateFieldSet(this, _MachOSliceArtifactReader_ownedSource, undefined, "f");
                    __classPrivateFieldSet(this, _MachOSliceArtifactReader_source, undefined, "f");
                    return [2 /*return*/];
            }
        });
    });
}, _MachOSliceArtifactReader_verifySource = function _MachOSliceArtifactReader_verifySource(source) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, opened, currentPath;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, Promise.all([
                        source.handle.stat(),
                        (0, promises_1.lstat)(this.path),
                    ])];
                case 1:
                    _a = _b.sent(), opened = _a[0], currentPath = _a[1];
                    if (!(0, RegularFile_js_1.sameRegularFileState)(source.initial, opened) ||
                        !(0, RegularFile_js_1.sameRegularFileState)(source.initial, currentPath))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Universal Mach-O source changed during inventory: ".concat(this.path));
                    return [2 /*return*/];
            }
        });
    });
};
/** Compare lipo's independent ranges with structurally parsed slice identity. */
var readStructuralSlices = function (file, size) { return __awaiter(void 0, void 0, void 0, function () {
    var readAt;
    return __generator(this, function (_a) {
        readAt = function (offset, length) { return __awaiter(void 0, void 0, void 0, function () {
            var bytes, bytesRead;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        bytes = Buffer.alloc(length);
                        return [4 /*yield*/, file.read(bytes, 0, length, offset)];
                    case 1:
                        bytesRead = (_a.sent()).bytesRead;
                        return [2 /*return*/, bytes.subarray(0, bytesRead)];
                }
            });
        }); };
        return [2 /*return*/, (0, MachoLoadCommandReader_js_1.readMachoImage)(readAt, size)];
    });
}); };
var lipoMatchesSlice = function (reported, observed, structurallyUnique) {
    var _a, _b;
    var observedCpuType = (_a = observed.fat_cpu_type) !== null && _a !== void 0 ? _a : observed.cpu_type;
    var observedCpuSubtype = (_b = observed.fat_cpu_subtype) !== null && _b !== void 0 ? _b : observed.cpu_subtype;
    var hasPhysicalIdentity = reported.file_offset !== null ||
        reported.size !== null ||
        reported.cpu_type_code !== null ||
        reported.cpu_subtype_code !== null;
    return ((hasPhysicalIdentity || structurallyUnique) &&
        lipoNameMatches(reported.name, observed.architecture) &&
        (reported.file_offset === null ||
            reported.file_offset === observed.slice_offset) &&
        (reported.size === null || reported.size === observed.slice_size) &&
        (reported.cpu_type_code === null ||
            reported.cpu_type_code === observedCpuType) &&
        lipoSubtypeMatches(reported, observedCpuSubtype) &&
        (reported.alignment === null ||
            observed.fat_alignment_exponent === null ||
            reported.alignment === Math.pow(2, observed.fat_alignment_exponent)));
};
/**
 * Compare the complete subtype when lipo printed its capability byte, and
 * otherwise only the subtype bits its record names.
 */
var lipoSubtypeMatches = function (reported, observedCpuSubtype) {
    if (reported.cpu_subtype_code !== null)
        return reported.cpu_subtype_code === observedCpuSubtype;
    return (reported.cpu_subtype_base === null ||
        reported.cpu_subtype_base === (0, machoCpuIdentity_js_1.machoCpuSubtypeBase)(observedCpuSubtype));
};
/**
 * Newer lipo names an arm64e ABI variant `arm64e.<variant>` (for example
 * `arm64e.v1` for pointer-auth ABI version 1). The FAT table names that slice
 * `arm64e`; its physical identity is still compared field by field.
 */
var lipoNameMatches = function (reported, observed) {
    return reported === observed ||
        (observed === "arm64e" && /^arm64e\.[A-Za-z0-9_]+$/u.test(reported));
};
