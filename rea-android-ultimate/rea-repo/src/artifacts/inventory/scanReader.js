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
exports.scanReader = void 0;
var node_path_1 = require("node:path");
var ArtifactPaths_js_1 = require("../ArtifactPaths.js");
var ArtifactReader_js_1 = require("../ArtifactReader.js");
var AsarArtifactReader_js_1 = require("../AsarArtifactReader.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var ArtifactGraphConstruction_js_1 = require("./ArtifactGraphConstruction.js");
var types_js_1 = require("./types.js");
var ArtifactHash_js_1 = require("../ArtifactHash.js");
var UNAVAILABLE_UNPACKED_LIMITATION = "ASAR unpacked companion bytes were unavailable; no content hash or child artifact was produced.";
var emptyScan = function () { return ({ nodes: new Map(), occurrences: [], pendingContradictions: [] }); };
var scanReader = function (reader_1, ownedReaders_1, signal_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([reader_1, ownedReaders_1, signal_1], args_1, true), void 0, function (reader, ownedReaders, signal, integrity) {
        var _a, nodes, occurrences, pendingContradictions, context, byPath, parentResolution, structuralLimitations;
        if (integrity === void 0) { integrity = types_js_1.STRICT_INTEGRITY_POLICY; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _a = emptyScan(), nodes = _a.nodes, occurrences = _a.occurrences, pendingContradictions = _a.pendingContradictions;
                    if (reader === undefined)
                        return [2 /*return*/, {
                                nodes: nodes,
                                occurrences: occurrences,
                                pendingContradictions: pendingContradictions,
                                caseCollisionLimitation: undefined,
                                unknownParentOccurrences: new Set(),
                                traversal: { status: "complete", limitations: [] },
                            }];
                    context = {
                        reader: reader,
                        signal: signal,
                        integrity: integrity,
                        nodes: nodes,
                        occurrences: occurrences,
                        pendingContradictions: pendingContradictions,
                        occurrenceCountByPath: new Map(),
                        registry: new ArtifactPaths_js_1.ArtifactPathRegistry(),
                        expandedContainerIds: new Set(),
                        ownedReaders: ownedReaders,
                        omissions: [],
                    };
                    return [4 /*yield*/, visitArtifactEntries(context, reader, "")];
                case 1:
                    _b.sent();
                    byPath = (0, ArtifactGraphConstruction_js_1.indexOccurrencesByPath)(occurrences);
                    parentResolution = (0, ArtifactGraphConstruction_js_1.resolveOccurrenceParents)(occurrences, byPath, context.expandedContainerIds);
                    structuralLimitations = __spreadArray([], parentResolution.limitations, true);
                    return [2 /*return*/, {
                            nodes: nodes,
                            occurrences: occurrences,
                            pendingContradictions: pendingContradictions,
                            caseCollisionLimitation: (0, ArtifactPaths_js_1.annotateEnglishUnicodeCaseCollisions)(occurrences),
                            unknownParentOccurrences: parentResolution.unknownParentOccurrences,
                            traversal: {
                                status: context.omissions.length === 0 && structuralLimitations.length === 0
                                    ? "complete"
                                    : "unknown",
                                limitations: __spreadArray([], new Set(__spreadArray(__spreadArray([], context.omissions.map(function (_a) {
                                    var path = _a.path, kind = _a.kind;
                                    return "Artifact traversal omitted ".concat(kind, " at ").concat(JSON.stringify(path), ".");
                                }), true), structuralLimitations, true)), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
                            },
                        }];
            }
        });
    });
};
exports.scanReader = scanReader;
var inventoryEntries = function (context, reader, prefix) {
    return reader
        .entries(context.signal, {
        onOmission: function (omission) {
            return context.omissions.push(__assign(__assign({}, omission), { path: (0, ArtifactPaths_js_1.normalizeArtifactPath)(prefix.length === 0 ? omission.path : "".concat(prefix, "/").concat(omission.path)) }));
        },
    })[Symbol.asyncIterator]();
};
var visitArtifactEntries = function (context, currentReader, prefix) { return __awaiter(void 0, void 0, void 0, function () {
    var stack, failure, frame, next, entry, logicalPath, expandableAsar, duplicateOrdinal, occurrence, digested, cause_1, nested, cause_2, _i, _a, _b, iterator, prefix_1, reader, cause_3;
    var _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                stack = [
                    {
                        reader: currentReader,
                        prefix: prefix,
                        iterator: inventoryEntries(context, currentReader, prefix),
                    },
                ];
                _e.label = 1;
            case 1:
                _e.trys.push([1, 11, 12, 19]);
                _e.label = 2;
            case 2:
                if (!(stack.length > 0)) return [3 /*break*/, 10];
                frame = stack.at(-1);
                if (frame === undefined)
                    return [3 /*break*/, 10];
                return [4 /*yield*/, frame.iterator.next()];
            case 3:
                next = _e.sent();
                if (next.done) {
                    stack.pop();
                    return [3 /*break*/, 2];
                }
                entry = next.value;
                logicalPath = (0, ArtifactPaths_js_1.normalizeArtifactPath)(frame.prefix.length === 0
                    ? entry.path
                    : "".concat(frame.prefix, "/").concat(entry.path));
                expandableAsar = isExpandableAsar(entry, logicalPath);
                context.registry.add(logicalPath, expandableAsar ? "directory" : entry.kind);
                duplicateOrdinal = (_c = context.occurrenceCountByPath.get(logicalPath)) !== null && _c !== void 0 ? _c : 0;
                context.occurrenceCountByPath.set(logicalPath, duplicateOrdinal + 1);
                occurrence = (0, ArtifactGraphConstruction_js_1.createOccurrence)(entry, logicalPath, null, duplicateOrdinal);
                digested = void 0;
                _e.label = 4;
            case 4:
                _e.trys.push([4, 6, , 7]);
                return [4 /*yield*/, digestArtifactEntry(context, frame.reader, entry, logicalPath, occurrence)];
            case 5:
                digested = _e.sent();
                return [3 /*break*/, 7];
            case 6:
                cause_1 = _e.sent();
                if (!isUnavailableUnpackedEntry(cause_1, entry))
                    throw cause_1;
                occurrence.hash_status = "unavailable";
                occurrence.limitations.push(UNAVAILABLE_UNPACKED_LIMITATION);
                return [3 /*break*/, 7];
            case 7:
                if (digested === undefined)
                    (0, ArtifactGraphConstruction_js_1.noteUnreadContainerSuffix)(occurrence);
                else {
                    context.nodes.set(digested.node.artifact_id, digested.node);
                    occurrence.artifact_id = digested.node.artifact_id;
                    occurrence.artifact_kind = digested.classification.kind;
                    occurrence.artifact_format = digested.classification.format;
                    occurrence.hash_status = digested.mismatched
                        ? "mismatched"
                        : "verified";
                    if (digested.mismatched)
                        occurrence.limitations.push("Declared integrity metadata contradicts observed bytes.");
                }
                context.occurrences.push(occurrence);
                if (!(expandableAsar &&
                    digested !== undefined &&
                    digested.classification.format === "asar" &&
                    !digested.mismatched)) return [3 /*break*/, 9];
                nested = new AsarArtifactReader_js_1.AsarArtifactReader(entry.adapterKey);
                context.ownedReaders.push(nested);
                return [4 /*yield*/, nested.prepareContainer(digested.node.sha256, context.signal)];
            case 8:
                _e.sent();
                // Only traversed containers can own members, not opaque ASAR-named files.
                context.expandedContainerIds.add(occurrence.occurrence_id);
                stack.push({
                    reader: nested,
                    prefix: logicalPath,
                    iterator: inventoryEntries(context, nested, logicalPath),
                });
                _e.label = 9;
            case 9: return [3 /*break*/, 2];
            case 10: return [3 /*break*/, 19];
            case 11:
                cause_2 = _e.sent();
                failure = { cause: cause_2 };
                return [3 /*break*/, 19];
            case 12:
                _i = 0, _a = stack.reverse();
                _e.label = 13;
            case 13:
                if (!(_i < _a.length)) return [3 /*break*/, 18];
                _b = _a[_i], iterator = _b.iterator, prefix_1 = _b.prefix, reader = _b.reader;
                _e.label = 14;
            case 14:
                _e.trys.push([14, 16, , 17]);
                return [4 /*yield*/, ((_d = iterator.return) === null || _d === void 0 ? void 0 : _d.call(iterator))];
            case 15:
                _e.sent();
                return [3 /*break*/, 17];
            case 16:
                cause_3 = _e.sent();
                failure = {
                    cause: ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure === undefined ? cause_3 : failure.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_3, "artifact traversal for ".concat(prefix_1 || reader.format))),
                };
                return [3 /*break*/, 17];
            case 17:
                _i++;
                return [3 /*break*/, 13];
            case 18: return [7 /*endfinally*/];
            case 19:
                if (failure !== undefined)
                    throw failure.cause;
                return [2 /*return*/];
        }
    });
}); };
var digestArtifactEntry = function (context, currentReader, entry, logicalPath, occurrence) { return __awaiter(void 0, void 0, void 0, function () {
    var digest, _a, mismatched, classified;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if ((entry.kind !== "file" && entry.kind !== "slice") || entry.encrypted)
                    return [2 /*return*/, undefined];
                _a = ArtifactHash_js_1.hashReadable;
                return [4 /*yield*/, currentReader.open(entry, context.signal)];
            case 1: return [4 /*yield*/, _a.apply(void 0, [_b.sent(), context.signal])];
            case 2:
                digest = _b.sent();
                mismatched = entry.declaredSha256 !== null && entry.declaredSha256 !== digest.sha256;
                if (mismatched && entry.declaredSha256 !== null) {
                    if (context.integrity.mode === "fail")
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Artifact integrity metadata disagrees with content: ".concat(logicalPath), undefined, {
                            logicalPath: logicalPath,
                            declaredSha256: entry.declaredSha256,
                            calculatedSha256: digest.sha256,
                            unpacked: entry.unpacked,
                        });
                    context.pendingContradictions.push({
                        occurrence: occurrence,
                        declaredSha256: entry.declaredSha256,
                        observedSha256: digest.sha256,
                        entryKind: entry.kind,
                        unpacked: entry.unpacked,
                    });
                }
                classified = entry.kind === "slice"
                    ? { kind: "universal-slice", format: "mach-o" }
                    : (0, ArtifactGraphConstruction_js_1.classifyArtifactContent)(logicalPath, digest.prefix, digest.bytes);
                return [2 /*return*/, {
                        node: (0, ArtifactGraphConstruction_js_1.createArtifactNode)({
                            sha256: digest.sha256,
                            size: digest.bytes,
                            format: (0, ArtifactGraphConstruction_js_1.classifyArtifactBytes)(digest.prefix, digest.bytes),
                            contentState: "embedded",
                        }),
                        mismatched: mismatched,
                        classification: classified,
                    }];
        }
    });
}); };
var isExpandableAsar = function (entry, logicalPath) {
    return entry.kind === "file" &&
        logicalPath.toLowerCase().endsWith(".asar") &&
        (0, node_path_1.isAbsolute)(entry.adapterKey);
};
var isUnavailableUnpackedEntry = function (cause, entry) {
    return entry.unpacked &&
        cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
        cause.reason === "unavailable";
};
