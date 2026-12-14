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
exports.scanCanonicalArtifactInventoryInScope = exports.scanCanonicalArtifactInventory = void 0;
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var AsarArtifactReader_js_1 = require("../AsarArtifactReader.js");
var promises_1 = require("node:fs/promises");
var ArtifactReader_js_1 = require("../ArtifactReader.js");
var artifactGraph_js_1 = require("../../domain/artifactGraph.js");
var ArtifactGraphConstruction_js_1 = require("./ArtifactGraphConstruction.js");
var artifactIdentity_js_1 = require("../../domain/artifactIdentity.js");
var classify_js_1 = require("./classify.js");
var hostExecutableMarking_js_1 = require("../hostExecutableMarking.js");
var hashStableRootArtifact_js_1 = require("./hashStableRootArtifact.js");
var reader_js_1 = require("./reader.js");
var scanReader_js_1 = require("./scanReader.js");
var types_js_1 = require("./types.js");
var scanCanonicalArtifactInventory = function (path_1, options_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, options_1], args_1, true), void 0, function (path, options, readerFactory) {
        if (readerFactory === void 0) { readerFactory = reader_js_1.createReader; }
        return __generator(this, function (_a) {
            return [2 /*return*/, options.resourceScope.run(function () {
                    return (0, exports.scanCanonicalArtifactInventoryInScope)(path, options, readerFactory);
                })];
        });
    });
};
exports.scanCanonicalArtifactInventory = scanCanonicalArtifactInventory;
var scanCanonicalArtifactInventoryInScope = function (path_1, options_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, options_1], args_1, true), void 0, function (path, options, readerFactory) {
        var integrity, metadata, _a, rootFormat, rootDigest, rootSource, reader, readerCreationFailure, ownedReaders, outcome, _b, nodes, occurrences, pendingContradictions, caseCollisionLimitation, unknownParentOccurrences, traversal, cause_1, cleanupFailure;
        var _c;
        var _d, _e;
        if (readerFactory === void 0) { readerFactory = reader_js_1.createReader; }
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    integrity = (_d = options.integrity) !== null && _d !== void 0 ? _d : types_js_1.STRICT_INTEGRITY_POLICY;
                    return [4 /*yield*/, (0, promises_1.lstat)(path)];
                case 1:
                    metadata = _f.sent();
                    return [4 /*yield*/, (0, classify_js_1.classifyAndHashRootForInventory)(path, metadata.isDirectory(), metadata, options)];
                case 2:
                    _a = _f.sent(), rootFormat = _a.format, rootDigest = _a.digest, rootSource = _a.rootSource;
                    try {
                        reader = readerFactory(path, rootFormat, (_e = options.environment) !== null && _e !== void 0 ? _e : {}, rootSource);
                    }
                    catch (cause) {
                        readerCreationFailure = { cause: cause };
                    }
                    ownedReaders = reader === undefined ? [] : [reader];
                    _f.label = 3;
                case 3:
                    _f.trys.push([3, 8, , 9]);
                    if (readerCreationFailure !== undefined)
                        throw readerCreationFailure.cause;
                    if (!(reader instanceof AsarArtifactReader_js_1.AsarArtifactReader)) return [3 /*break*/, 5];
                    return [4 /*yield*/, reader.prepareContainer(rootDigest === null || rootDigest === void 0 ? void 0 : rootDigest.sha256, options.signal)];
                case 4:
                    _f.sent();
                    _f.label = 5;
                case 5: return [4 /*yield*/, (0, scanReader_js_1.scanReader)(reader, ownedReaders, options.signal, integrity)];
                case 6:
                    _b = _f.sent(), nodes = _b.nodes, occurrences = _b.occurrences, pendingContradictions = _b.pendingContradictions, caseCollisionLimitation = _b.caseCollisionLimitation, unknownParentOccurrences = _b.unknownParentOccurrences, traversal = _b.traversal;
                    _c = {
                        kind: "completed"
                    };
                    return [4 /*yield*/, buildInventorySnapshot({
                            path: path,
                            metadata: metadata,
                            rootFormat: rootFormat,
                            rootDigest: rootDigest,
                            rootSource: rootSource,
                            resourceScope: options.resourceScope,
                            reader: reader,
                            signal: options.signal,
                            nodes: nodes,
                            occurrences: occurrences,
                            pendingContradictions: pendingContradictions,
                            caseCollisionLimitation: caseCollisionLimitation,
                            unknownParentOccurrences: unknownParentOccurrences,
                            traversal: traversal,
                        })];
                case 7:
                    outcome = (_c.snapshot = _f.sent(),
                        _c);
                    return [3 /*break*/, 9];
                case 8:
                    cause_1 = _f.sent();
                    outcome = { kind: "failed", cause: cause_1 };
                    return [3 /*break*/, 9];
                case 9: return [4 /*yield*/, cleanupInventoryOwners({
                        path: path,
                        options: options,
                        rootSource: rootSource,
                        ownedReaders: ownedReaders,
                        outcome: outcome,
                    })];
                case 10:
                    cleanupFailure = _f.sent();
                    if (cleanupFailure !== undefined)
                        throw cleanupFailure;
                    if (outcome.kind === "failed")
                        throw outcome.cause;
                    return [2 /*return*/, outcome.snapshot];
            }
        });
    });
};
exports.scanCanonicalArtifactInventoryInScope = scanCanonicalArtifactInventoryInScope;
var cleanupInventoryOwners = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var cleanupFailure, owners, _i, owners_1, owner, attempt, primary;
    var path = _b.path, options = _b.options, rootSource = _b.rootSource, ownedReaders = _b.ownedReaders, outcome = _b.outcome;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                owners = __spreadArray([], ownedReaders, true).reverse()
                    .map(function (reader) { return ({
                    kind: "reader",
                    reader: reader,
                    resource: "artifact reader for ".concat(path),
                }); });
                if (rootSource !== undefined)
                    owners.push({
                        kind: "file-handle",
                        handle: rootSource.owner,
                        resource: "root artifact descriptor for ".concat(path),
                    });
                _i = 0, owners_1 = owners;
                _c.label = 1;
            case 1:
                if (!(_i < owners_1.length)) return [3 /*break*/, 4];
                owner = owners_1[_i];
                return [4 /*yield*/, options.resourceScope.release(owner)];
            case 2:
                attempt = _c.sent();
                if (attempt.kind === "released")
                    return [3 /*break*/, 3];
                primary = cleanupFailure !== null && cleanupFailure !== void 0 ? cleanupFailure : (outcome.kind === "failed" ? outcome.cause : attempt.cause);
                cleanupFailure = ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(primary, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(attempt.cause, owner.resource), outcome.kind === "completed"
                    ? { kind: "artifact-inventory", inventory: outcome.snapshot }
                    : undefined);
                _c.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, cleanupFailure];
        }
    });
}); };
var buildInventorySnapshot = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var path, metadata, rootFormat, rootDigest, rootSource, reader, signal, rootNode, rootOccurrence, _i, _a, occurrence, occurrenceById, integrityContradictions, edgeResult, edges, orderedNodes, orderedOccurrences, orderedEdges, graphSha256, manifest, traversal, coverage;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                path = input.path, metadata = input.metadata, rootFormat = input.rootFormat, rootDigest = input.rootDigest, rootSource = input.rootSource, reader = input.reader, signal = input.signal;
                (0, ArtifactGraphConstruction_js_1.materializeDirectoryNodes)(input.occurrences, input.nodes);
                rootNode = (0, ArtifactGraphConstruction_js_1.createRootNode)({
                    digest: rootDigest,
                    occurrences: input.occurrences,
                });
                input.nodes.set(rootNode.artifact_id, rootNode);
                (0, ArtifactGraphConstruction_js_1.rekeyOccurrences)(rootNode.artifact_id, input.occurrences);
                rootOccurrence = (0, ArtifactGraphConstruction_js_1.rootOccurrenceFor)(rootNode, {
                    size: metadata.size,
                    executable: (0, hostExecutableMarking_js_1.hostExecutableMarking)(path, metadata),
                    format: rootFormat,
                    path: path,
                });
                for (_i = 0, _a = input.occurrences; _i < _a.length; _i++) {
                    occurrence = _a[_i];
                    if (occurrence.parent_occurrence_id === null &&
                        !input.unknownParentOccurrences.has(occurrence))
                        occurrence.parent_occurrence_id = rootOccurrence.occurrence_id;
                }
                input.occurrences.unshift(rootOccurrence);
                occurrenceById = new Map(input.occurrences.map(function (occurrence) { return [
                    occurrence.occurrence_id,
                    occurrence,
                ]; }));
                integrityContradictions = buildIntegrityContradictions(input.pendingContradictions, occurrenceById, rootNode);
                edgeResult = (0, ArtifactGraphConstruction_js_1.createArtifactEdges)(rootNode.artifact_id, input.occurrences, reader === null || reader === void 0 ? void 0 : reader.provenance()[0]);
                edges = edgeResult.edges;
                orderedNodes = sortNodes(__spreadArray([], input.nodes.values(), true));
                orderedOccurrences = sortOccurrences(input.occurrences);
                orderedEdges = sortEdges(edges).map(function (edge, ordinal) { return (__assign(__assign({}, edge), { ordinal: ordinal })); });
                return [4 /*yield*/, verifyRootDigest(path, rootDigest, rootSource, input.resourceScope, signal)];
            case 1:
                _c.sent();
                graphSha256 = (0, artifactIdentity_js_1.artifactGraphDigest)({
                    nodes: orderedNodes,
                    occurrences: orderedOccurrences,
                    edges: orderedEdges,
                    contradictions: integrityContradictions,
                });
                manifest = buildManifest({
                    rootNode: rootNode,
                    rootFormat: rootFormat,
                    graphSha256: graphSha256,
                    orderedNodes: orderedNodes,
                    orderedOccurrences: orderedOccurrences,
                    orderedEdges: orderedEdges,
                });
                traversal = (0, reader_js_1.inventoryCoverage)(rootFormat, reader, input.traversal);
                coverage = edgeResult.limitations.length === 0
                    ? traversal.coverage
                    : __assign(__assign({}, traversal.coverage), { status: "unknown" });
                return [2 /*return*/, {
                        manifest: manifest,
                        nodes: orderedNodes,
                        occurrences: orderedOccurrences,
                        edges: orderedEdges,
                        provenance: (_b = reader === null || reader === void 0 ? void 0 : reader.provenance()) !== null && _b !== void 0 ? _b : [],
                        integrity_contradictions: integrityContradictions,
                        coverage: coverage,
                        limitations: buildLimitations(__spreadArray(__spreadArray([], traversal.limitations, true), edgeResult.limitations, true), integrityContradictions, input.caseCollisionLimitation),
                    }];
        }
    });
}); };
var buildIntegrityContradictions = function (pending, occurrenceById, rootNode) {
    return pending.map(function (contradiction) {
        var _a;
        var occurrence = contradiction.occurrence;
        var parent = occurrence.parent_occurrence_id === null
            ? undefined
            : occurrenceById.get(occurrence.parent_occurrence_id);
        var parentArtifactId = (_a = parent === null || parent === void 0 ? void 0 : parent.artifact_id) !== null && _a !== void 0 ? _a : rootNode.artifact_id;
        return {
            contradiction_id: (0, artifactIdentity_js_1.artifactContradictionId)({
                rootArtifactId: rootNode.artifact_id,
                logicalPath: occurrence.logical_path,
                declaredSha256: contradiction.declaredSha256,
                observedSha256: contradiction.observedSha256,
            }),
            occurrence_id: occurrence.occurrence_id,
            parent_artifact_id: parentArtifactId,
            logical_path: occurrence.logical_path,
            declared_sha256: contradiction.declaredSha256,
            observed_sha256: contradiction.observedSha256,
            entry_kind: contradiction.entryKind,
            unpacked: contradiction.unpacked,
            trust: "observed-untrusted",
            provenance: "container-integrity-metadata-versus-observed-bytes",
            limitations: [
                "Observed bytes contradict declared integrity metadata and cannot support equivalence.",
            ],
        };
    });
};
var verifyRootDigest = function (path, rootDigest, rootSource, resourceScope, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var verified, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (rootDigest === null)
                    return [2 /*return*/];
                if (!(rootSource === undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, (0, hashStableRootArtifact_js_1.hashStableRootArtifact)(path, resourceScope, signal)];
            case 1:
                _a = _b.sent();
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, (0, hashStableRootArtifact_js_1.hashStableRootArtifactHandle)(path, rootSource.handle, rootSource.initial, signal)];
            case 3:
                _a = _b.sent();
                _b.label = 4;
            case 4:
                verified = _a;
                if (verified.sha256 !== rootDigest.sha256 ||
                    verified.bytes !== rootDigest.bytes)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Root artifact changed during inventory");
                return [2 /*return*/];
        }
    });
}); };
var sortNodes = function (nodes) {
    return nodes.sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.artifact_id, right.artifact_id);
    });
};
var sortOccurrences = function (occurrences) {
    return occurrences.sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.logical_path, right.logical_path);
    });
};
var sortEdges = function (edges) {
    return edges.sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.edge_id, right.edge_id);
    });
};
var buildManifest = function (_a) {
    var rootNode = _a.rootNode, rootFormat = _a.rootFormat, graphSha256 = _a.graphSha256, orderedNodes = _a.orderedNodes, orderedOccurrences = _a.orderedOccurrences, orderedEdges = _a.orderedEdges;
    return artifactGraph_js_1.artifactInventoryResultSchema.shape.manifest.parse({
        manifest_id: (0, artifactIdentity_js_1.artifactManifestId)(rootNode.artifact_id, graphSha256),
        root_artifact_id: rootNode.artifact_id,
        root_sha256: rootNode.sha256,
        root_format: rootFormat,
        graph_sha256: graphSha256,
        node_count: orderedNodes.length,
        occurrence_count: orderedOccurrences.length,
        edge_count: orderedEdges.length,
    });
};
var buildLimitations = function (scopeLimitations, integrityContradictions, caseCollisionLimitation) { return __spreadArray(__spreadArray(__spreadArray([], scopeLimitations, true), (caseCollisionLimitation === undefined ? [] : [caseCollisionLimitation]), true), (integrityContradictions.length === 0
    ? []
    : [
        "".concat(String(integrityContradictions.length), " integrity contradiction(s) were recorded; mismatched content is observed-untrusted."),
    ]), true); };
