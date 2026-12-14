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
exports.materializeArtifactInventory = exports.extractArtifact = void 0;
var promises_1 = require("node:fs/promises");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var canonicalDigest_js_1 = require("../../domain/canonicalDigest.js");
var AsarArtifactReader_js_1 = require("../AsarArtifactReader.js");
var ArtifactPaths_js_1 = require("../ArtifactPaths.js");
var ArtifactReader_js_1 = require("../ArtifactReader.js");
var ArtifactHash_js_1 = require("../ArtifactHash.js");
var DirectoryArtifactReader_js_1 = require("../DirectoryArtifactReader.js");
var SafeOutputTree_js_1 = require("../SafeOutputTree.js");
var SafeOutputTreeCreationFailure_js_1 = require("../SafeOutputTreeCreationFailure.js");
var ZipArtifactReader_js_1 = require("../ZipArtifactReader.js");
var zipPackageFormat_js_1 = require("../../domain/zipPackageFormat.js");
var MachOSliceArtifactReader_js_1 = require("../MachOSliceArtifactReader.js");
var artifactGraph_js_1 = require("../../domain/artifactGraph.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var binaryTargetTypes_js_1 = require("../../domain/binaryTargetTypes.js");
var ArtifactInventory_js_1 = require("../inventory/ArtifactInventory.js");
/** Extract every regular inventory occurrence into an exclusively owned absent root. */
var extractArtifact = function (input, signal) { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
    return [2 /*return*/, input.resourceScope.run(function () { return extractArtifactInScope(input, signal); })];
}); }); };
exports.extractArtifact = extractArtifact;
var extractArtifactInScope = function (input, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var sourcePath, snapshot;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                // Cancellation wins over every later refusal, including unsupported formats.
                (0, ArtifactHash_js_1.abortIfNeeded)(signal);
                return [4 /*yield*/, (0, promises_1.realpath)(input.inputPath)];
            case 1:
                sourcePath = _a.sent();
                return [4 /*yield*/, requireExtractableFormat(sourcePath, input)];
            case 2:
                _a.sent();
                return [4 /*yield*/, (0, ArtifactInventory_js_1.scanArtifactInventoryInScope)(sourcePath, {
                        resourceScope: input.resourceScope,
                        signal: signal,
                        environment: input.environment,
                        integrity: { mode: input.integrityPolicy },
                    })];
            case 3:
                snapshot = _a.sent();
                return [2 /*return*/, materializeArtifactInventoryInScope(input, sourcePath, snapshot, signal)];
        }
    });
}); };
/** Materialize a scanned inventory, verifying every current occurrence against it. */
var materializeArtifactInventory = function (input, sourcePath, snapshot, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, input.resourceScope.run(function () {
                return materializeArtifactInventoryInScope(input, sourcePath, snapshot, signal);
            })];
    });
}); };
exports.materializeArtifactInventory = materializeArtifactInventory;
var materializeArtifactInventoryInScope = function (input, sourcePath, snapshot, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var selectedOccurrences, regularPaths, activeOccurrences, selectedIds, neededNodes, nodes, _i, _a, node, inventory, selected;
    return __generator(this, function (_b) {
        (0, ArtifactHash_js_1.abortIfNeeded)(signal);
        selectedOccurrences = snapshot.occurrences.filter(function (occurrence) {
            return (occurrence.entry_kind === "file" || occurrence.entry_kind === "slice") &&
                occurrence.logical_path !== ".";
        });
        regularPaths = new Set(selectedOccurrences.map(function (_a) {
            var path = _a.logical_path;
            return path;
        }));
        activeOccurrences = selectedOccurrences.filter(function (_a) {
            var logical_path = _a.logical_path;
            // Nested members remain represented by their containing regular file;
            // only entries exposed by the active reader are materialized.
            var path = logical_path;
            for (var slash = path.lastIndexOf("/"); slash >= 0; slash = path.lastIndexOf("/")) {
                path = path.slice(0, slash);
                if (regularPaths.has(path))
                    return false;
            }
            return true;
        });
        selectedIds = new Set(activeOccurrences.map(function (_a) {
            var id = _a.occurrence_id;
            return id;
        }));
        neededNodes = new Set(activeOccurrences.map(function (_a) {
            var id = _a.artifact_id;
            return id;
        }));
        nodes = new Map();
        for (_i = 0, _a = snapshot.nodes; _i < _a.length; _i++) {
            node = _a[_i];
            if (neededNodes.has(node.artifact_id))
                nodes.set(node.artifact_id, node);
        }
        inventory = {
            manifest: snapshot.manifest,
            integrityContradictions: snapshot.integrity_contradictions.filter(function (_a) {
                var id = _a.occurrence_id;
                return selectedIds.has(id);
            }),
        };
        selected = activeOccurrences.map(function (occurrence) {
            // REA never decrypts archive entries, so an encrypted entry makes the
            // complete extraction unsupported rather than the archive invalid.
            if (occurrence.encrypted)
                throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("extract_artifact", input.inputPath, "Archive entry ".concat(occurrence.logical_path, " is encrypted; REA does not decrypt archive entries, so the archive cannot be extracted completely"));
            // Inventory keeps an ASAR unpacked entry whose companion file is absent,
            // but extraction cannot materialize bytes it never observed.
            if (occurrence.entry_kind === "file" &&
                occurrence.artifact_id === null &&
                occurrence.hash_status === "unavailable")
                throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "ASAR unpacked companion bytes are unavailable for ".concat(occurrence.logical_path), undefined, {
                    logicalPath: occurrence.logical_path,
                    declaredSha256: null,
                    calculatedSha256: null,
                    unpacked: true,
                });
            if ((occurrence.entry_kind !== "file" && occurrence.entry_kind !== "slice") ||
                occurrence.artifact_id === null ||
                occurrence.logical_path === ".")
                throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "Selected occurrence is not an extractable regular child file: ".concat(occurrence.logical_path, " (").concat(occurrence.occurrence_id, ")"));
            var node = nodes.get(occurrence.artifact_id);
            if (node === undefined)
                throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Selected occurrence has no inventory node: ".concat(occurrence.occurrence_id));
            return { occurrence: occurrence, node: node };
        });
        return [2 /*return*/, materializeSelection({
                input: input,
                sourcePath: sourcePath,
                inventory: inventory,
                selected: selected,
                signal: signal,
            })];
    });
}); };
var materializeSelection = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var byPath, _i, selected_1, item, path, reader, readerOwner, localReaderOwner, output, completed, extracted, cause_1, closeAttempt, cause_2, cleanupFailures, observations;
    var input = _b.input, sourcePath = _b.sourcePath, inventory = _b.inventory, selected = _b.selected, signal = _b.signal;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                byPath = new Map();
                for (_i = 0, selected_1 = selected; _i < selected_1.length; _i++) {
                    item = selected_1[_i];
                    path = item.occurrence.logical_path;
                    if (byPath.has(path))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Artifact extraction path collision: ".concat(JSON.stringify(path), ". Multiple selected occurrences share this normalized logical path; they cannot be materialized at the same destination path, even when the archive is valid. Inventory retains each occurrence."));
                    byPath.set(path, item);
                }
                return [4 /*yield*/, createReader(sourcePath, input)];
            case 1:
                reader = _c.sent();
                readerOwner = {
                    kind: "reader",
                    reader: reader,
                    resource: "artifact reader for ".concat(sourcePath),
                };
                localReaderOwner = readerOwner;
                extracted = [];
                _c.label = 2;
            case 2:
                _c.trys.push([2, 10, , 12]);
                _c.label = 3;
            case 3:
                _c.trys.push([3, 5, , 6]);
                return [4 /*yield*/, SafeOutputTree_js_1.SafeOutputTree.create(input.outputRoot)];
            case 4:
                output = _c.sent();
                return [3 /*break*/, 6];
            case 5:
                cause_1 = _c.sent();
                if (cause_1 instanceof SafeOutputTreeCreationFailure_js_1.SafeOutputTreeCreationFailure)
                    output = cause_1.tree;
                throw cause_1;
            case 6: return [4 /*yield*/, writeSelectedEntries({ reader: reader, output: output, byPath: byPath, extracted: extracted, signal: signal })];
            case 7:
                _c.sent();
                localReaderOwner = undefined;
                return [4 /*yield*/, input.resourceScope.release(readerOwner)];
            case 8:
                closeAttempt = _c.sent();
                if (closeAttempt.kind === "failed")
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(closeAttempt.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(closeAttempt.cause, readerOwner.resource));
                extracted.sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.relative_path, right.relative_path);
                });
                completed = createExtractionResult(input, inventory, selected, extracted);
                return [4 /*yield*/, output.commit(signal)];
            case 9:
                _c.sent();
                return [2 /*return*/, completed];
            case 10:
                cause_2 = _c.sent();
                return [4 /*yield*/, releaseExtractionOwners(input.resourceScope, localReaderOwner, output, input.outputRoot)];
            case 11:
                cleanupFailures = _c.sent();
                if (cleanupFailures.length > 0) {
                    observations = cleanupFailures.map(function (_a) {
                        var cleanupCause = _a.cause, resource = _a.resource;
                        return ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanupCause, resource);
                    });
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(cause_2, {
                        reason: observations.map(function (_a) {
                            var reason = _a.reason;
                            return reason;
                        }).join("; "),
                        resources: __spreadArray([], new Set(observations.flatMap(function (_a) {
                            var resources = _a.resources;
                            return resources;
                        })), true),
                    }, (output === null || output === void 0 ? void 0 : output.published) === true && completed !== undefined
                        ? { kind: "artifact-extraction", extraction: completed }
                        : undefined);
                }
                if ((output === null || output === void 0 ? void 0 : output.published) === true && completed !== undefined)
                    return [2 /*return*/, completed];
                throw cause_2;
            case 12: return [2 /*return*/];
        }
    });
}); };
var writeSelectedEntries = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var registry, _c, _d, _e, entry, path, selectedItem, stream, written, e_1_1;
    var _f, e_1, _g, _h;
    var reader = _b.reader, output = _b.output, byPath = _b.byPath, extracted = _b.extracted, signal = _b.signal;
    return __generator(this, function (_j) {
        switch (_j.label) {
            case 0:
                registry = new ArtifactPaths_js_1.ArtifactPathRegistry();
                _j.label = 1;
            case 1:
                _j.trys.push([1, 8, 9, 14]);
                _c = true, _d = __asyncValues(reader.entries(signal));
                _j.label = 2;
            case 2: return [4 /*yield*/, _d.next()];
            case 3:
                if (!(_e = _j.sent(), _f = _e.done, !_f)) return [3 /*break*/, 7];
                _h = _e.value;
                _c = false;
                entry = _h;
                path = (0, ArtifactPaths_js_1.normalizeArtifactPath)(entry.path);
                registry.add(path, entry.kind);
                selectedItem = byPath.get(path);
                if (selectedItem === undefined) {
                    if (entry.kind === "file" || entry.kind === "slice")
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Regular artifact entry is missing from inventory: ".concat(path));
                    return [3 /*break*/, 6];
                }
                preflight(entry);
                return [4 /*yield*/, reader.open(entry, signal)];
            case 4:
                stream = _j.sent();
                return [4 /*yield*/, output.write(path, stream, {
                        sha256: selectedItem.node.sha256,
                        bytes: selectedItem.node.size,
                    }, signal)];
            case 5:
                written = _j.sent();
                extracted.push({
                    artifact_id: selectedItem.node.artifact_id,
                    relative_path: written.relativePath,
                    sha256: written.sha256,
                    bytes_written: written.bytesWritten,
                    created: true,
                });
                byPath.delete(path);
                _j.label = 6;
            case 6:
                _c = true;
                return [3 /*break*/, 2];
            case 7: return [3 /*break*/, 14];
            case 8:
                e_1_1 = _j.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 14];
            case 9:
                _j.trys.push([9, , 12, 13]);
                if (!(!_c && !_f && (_g = _d.return))) return [3 /*break*/, 11];
                return [4 /*yield*/, _g.call(_d)];
            case 10:
                _j.sent();
                _j.label = 11;
            case 11: return [3 /*break*/, 13];
            case 12:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 13: return [7 /*endfinally*/];
            case 14:
                if (byPath.size > 0)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Inventoried regular artifact entries were not materialized: ".concat(__spreadArray([], byPath.keys(), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints).join(", ")));
                return [2 /*return*/];
        }
    });
}); };
var releaseExtractionOwners = function (resourceScope, readerOwner, output, outputRoot) { return __awaiter(void 0, void 0, void 0, function () {
    var failures, attempt, owner, attempt;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                failures = [];
                if (!(readerOwner !== undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, resourceScope.release(readerOwner)];
            case 1:
                attempt = _a.sent();
                if (attempt.kind === "failed")
                    failures.push({ cause: attempt.cause, resource: readerOwner.resource });
                _a.label = 2;
            case 2:
                if (!(output !== undefined)) return [3 /*break*/, 4];
                owner = {
                    kind: "output-tree",
                    tree: output,
                    resource: outputRoot,
                };
                return [4 /*yield*/, resourceScope.release(owner)];
            case 3:
                attempt = _a.sent();
                if (attempt.kind === "failed")
                    failures.push({ cause: attempt.cause, resource: owner.resource });
                _a.label = 4;
            case 4: return [2 /*return*/, failures];
        }
    });
}); };
var createExtractionResult = function (input, inventory, selected, extracted) {
    var extractionSemantic = {
        source_manifest_id: inventory.manifest.manifest_id,
        selected_occurrence_ids: selected
            .map(function (_a) {
            var occurrence = _a.occurrence;
            return occurrence.occurrence_id;
        })
            .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
        files_sha256: (0, canonicalDigest_js_1.digestCanonicalValue)(extracted, "Artifact"),
        output_root_alias: "$OUTPUT_ROOT",
    };
    return artifactGraph_js_1.artifactExtractionResultSchema.parse({
        manifest: inventory.manifest,
        extraction_manifest: __assign(__assign({}, extractionSemantic), { extraction_id: "aex_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(extractionSemantic, "Artifact")) }),
        output_root: input.outputRoot,
        artifacts: extracted,
        containment_verified: true,
        cleanup: { attempted: false, verified: true, residual_paths: [] },
        provenance: [],
        integrity_contradictions: inventory.integrityContradictions,
        limitations: __spreadArray([
            "All regular files in the active artifact were materialized; nested archive contents remain represented by their containing file."
        ], (inventory.integrityContradictions.length === 0
            ? []
            : [
                "".concat(String(inventory.integrityContradictions.length), " extracted file(s) contradict declared integrity metadata; their bytes are observed-untrusted."),
            ]), true),
    });
};
/**
 * Refuse a format without an extraction reader before inventory work starts.
 * The target kind, not the host, is unsupported by extraction. The error keeps
 * the caller's spelling of the path; I/O uses the canonical path.
 */
var requireExtractableFormat = function (path, input) { return __awaiter(void 0, void 0, void 0, function () {
    var format, directory;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                format = input.inputFormat;
                return [4 /*yield*/, (0, promises_1.lstat)(path)];
            case 1:
                directory = (_a.sent()).isDirectory();
                if (!directory &&
                    format !== "asar" &&
                    !(0, binaryTargetTypes_js_1.isMachOFormat)(format) &&
                    !(0, zipPackageFormat_js_1.isZipPackageFormat)(format))
                    throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("extract_artifact", input.inputPath, "Artifact format has no extraction reader: ".concat(format));
                return [2 /*return*/, directory];
        }
    });
}); };
var createReader = function (path, input) { return __awaiter(void 0, void 0, void 0, function () {
    var format;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                format = input.inputFormat;
                return [4 /*yield*/, requireExtractableFormat(path, input)];
            case 1:
                if (_a.sent())
                    return [2 /*return*/, new DirectoryArtifactReader_js_1.DirectoryArtifactReader(path)];
                if (format === "asar")
                    return [2 /*return*/, new AsarArtifactReader_js_1.AsarArtifactReader(path)];
                if ((0, zipPackageFormat_js_1.isZipPackageFormat)(format))
                    return [2 /*return*/, new ZipArtifactReader_js_1.ZipArtifactReader(path, format)];
                return [2 /*return*/, new MachOSliceArtifactReader_js_1.MachOSliceArtifactReader(path, input.environment)];
        }
    });
}); };
var preflight = function (entry) {
    if ((entry.kind !== "file" && entry.kind !== "slice") || entry.encrypted)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "Selected artifact entry cannot be read: ".concat(entry.path));
};
