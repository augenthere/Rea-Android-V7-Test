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
exports.readJavaScriptArtifactFiles = void 0;
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var AsarArtifactReader_js_1 = require("../AsarArtifactReader.js");
var ArtifactPaths_js_1 = require("../ArtifactPaths.js");
var ArtifactReader_js_1 = require("../ArtifactReader.js");
var StreamBytes_js_1 = require("../StreamBytes.js");
var ArtifactHash_js_1 = require("../ArtifactHash.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var javascriptArtifactFiles_js_1 = require("../../domain/javascript/javascriptArtifactFiles.js");
/** Verify inventoried entries; acquire text only inside the caller's scope. */
var readJavaScriptArtifactFiles = function (reader, snapshot, resources, signal, sourcePaths) { return __awaiter(void 0, void 0, void 0, function () {
    var inventory, expected, selectedPaths, issues, unavailablePath, root, _a, context, files, unanalyzedFiles, unavailableRelevantFiles;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                inventory = expectedInventory(snapshot);
                expected = inventory.files;
                selectedPaths = sourcePaths === undefined
                    ? undefined
                    : new Map(__spreadArray([], new Set(sourcePaths), true).map(function (path, index) { return [path, index]; }));
                issues = (sourcePaths !== null && sourcePaths !== void 0 ? sourcePaths : []).flatMap(function (path, index) {
                    return expected.has(path) || inventory.unavailableFiles.has(path)
                        ? []
                        : [
                            {
                                path: ["source_paths", index],
                                reason: "invalid_value",
                                message: "Select an exact relevant file path from the artifact inventory; no globs or path aliases.",
                            },
                        ];
                });
                if (issues.length > 0)
                    throw new analysisErrorCore_js_1.AnalysisInputError("analyze_javascript_application", undefined, issues);
                unavailablePath = sourcePaths === null || sourcePaths === void 0 ? void 0 : sourcePaths.find(function (path) {
                    return inventory.unavailableFiles.has(path);
                });
                if (unavailablePath !== undefined)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Selected inventoried source bytes are unavailable: ".concat(unavailablePath), {
                        partialObservation: { kind: "artifact-inventory", inventory: snapshot },
                    });
                if (!(reader instanceof AsarArtifactReader_js_1.AsarArtifactReader)) return [3 /*break*/, 3];
                root = snapshot.nodes.find(function (_a) {
                    var artifact_id = _a.artifact_id;
                    return artifact_id === snapshot.manifest.root_artifact_id;
                });
                if (root === undefined)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Root artifact node is missing");
                _a = verifyEntryBytes;
                return [4 /*yield*/, reader.openContainer(signal)];
            case 1: return [4 /*yield*/, _a.apply(void 0, [_b.sent(), { path: ".", sha256: root.sha256, bytes: root.size },
                    signal])];
            case 2:
                _b.sent();
                _b.label = 3;
            case 3:
                context = {
                    resources: resources,
                    expected: expected,
                    expectedContainers: inventory.containers,
                    registry: new ArtifactPaths_js_1.ArtifactPathRegistry(),
                    files: [],
                    containers: [],
                    signal: signal,
                    selectedPaths: selectedPaths,
                    textBytes: 0,
                    invalidUtf8: 0,
                };
                return [4 /*yield*/, visitReader(reader, "", snapshot.manifest.root_sha256, context)];
            case 4:
                _b.sent();
                files = context.files.sort(function (left, right) {
                    var _a, _b;
                    var leftPriority = (_a = selectedPaths === null || selectedPaths === void 0 ? void 0 : selectedPaths.get(left.path)) !== null && _a !== void 0 ? _a : Infinity;
                    var rightPriority = (_b = selectedPaths === null || selectedPaths === void 0 ? void 0 : selectedPaths.get(right.path)) !== null && _b !== void 0 ? _b : Infinity;
                    if (leftPriority !== rightPriority)
                        return leftPriority - rightPriority;
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path);
                });
                unanalyzedFiles = createUnanalyzedArtifactLookup(snapshot, context.containers);
                unavailableRelevantFiles = __spreadArray([], inventory.unavailableFiles, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints)
                    .flatMap(function (path) {
                    var unavailable = unanalyzedFiles.get(path);
                    return unavailable === undefined ? [] : [unavailable];
                });
                assertExpectedFilesWereVisited(expected, files);
                return [2 /*return*/, __assign({ files: files, unanalyzed_files: unanalyzedFiles, unavailable_relevant_files: unavailableRelevantFiles, containers: context.containers.sort(function (left, right) {
                            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path);
                        }), text_bytes_read: context.textBytes, invalid_utf8_files: context.invalidUtf8 }, (sourcePaths === undefined
                        ? {}
                        : {
                            source_selection: {
                                requested_paths: __spreadArray([], sourcePaths, true),
                                unselected_files: files.filter(function (_a) {
                                    var text = _a.text;
                                    return !text.included && text.reason === "outside-analysis-scope";
                                }).length,
                            },
                        }))];
        }
    });
}); };
exports.readJavaScriptArtifactFiles = readJavaScriptArtifactFiles;
var visitReader = function (reader, prefix, containerSha256, context) { return __awaiter(void 0, void 0, void 0, function () {
    var stack, ownedReaders, failure, frame, next, entry, path, nestedAsar, container, inventory, _a, nested, expected, text, cause_1, _i, _b, _c, iterator, prefix_1, reader_1, cause_2, _d, _e, owned, resource, cleanup;
    var _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                stack = [
                    {
                        reader: reader,
                        prefix: prefix,
                        containerSha256: containerSha256,
                        iterator: reader.entries(context.signal)[Symbol.asyncIterator](),
                    },
                ];
                ownedReaders = [];
                _g.label = 1;
            case 1:
                _g.trys.push([1, 10, 11, 22]);
                _g.label = 2;
            case 2:
                if (!(stack.length > 0)) return [3 /*break*/, 9];
                frame = stack.at(-1);
                if (frame === undefined)
                    return [3 /*break*/, 9];
                return [4 /*yield*/, frame.iterator.next()];
            case 3:
                next = _g.sent();
                if (next.done) {
                    stack.pop();
                    return [3 /*break*/, 2];
                }
                entry = next.value;
                abortIfNeeded(context.signal);
                path = (0, ArtifactPaths_js_1.normalizeArtifactPath)(frame.prefix === "" ? entry.path : "".concat(frame.prefix, "/").concat(entry.path));
                nestedAsar = isFilesystemAsar(entry, path);
                context.registry.add(path, nestedAsar ? "directory" : entry.kind);
                if (!nestedAsar) return [3 /*break*/, 7];
                container = context.expectedContainers.get(path);
                // Inventory deliberately does not expand unverified or unavailable
                // nested archives. Keep the same boundary here when reconstruction
                // reads the active entries again.
                if (container === undefined)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Nested ASAR was not present in inventory: ".concat(path));
                if (container.hash_status === "mismatched")
                    return [3 /*break*/, 2];
                if (container.hash_status === "unavailable")
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Nested ASAR bytes were unavailable during inventory: ".concat(path));
                if (container.hash_status !== "verified")
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Nested ASAR was not integrity-verified: ".concat(path));
                // Inventory expands an ASAR-named file only when its bytes are an
                // ASAR. One it recorded as ordinary bytes has no members to read.
                if (container.format !== "asar")
                    return [3 /*break*/, 2];
                inventory = container.inventory;
                if (inventory === null)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Verified nested ASAR has no inventory node: ".concat(path));
                _a = verifyEntryBytes;
                return [4 /*yield*/, frame.reader.open(entry, context.signal)];
            case 4: return [4 /*yield*/, _a.apply(void 0, [_g.sent(), inventory,
                    context.signal])];
            case 5:
                _g.sent();
                context.containers.push(inventory);
                nested = new AsarArtifactReader_js_1.AsarArtifactReader(entry.adapterKey);
                ownedReaders.push({ reader: nested, path: path });
                stack.push({
                    reader: nested,
                    prefix: path,
                    containerSha256: inventory.sha256,
                    iterator: nested.entries(context.signal)[Symbol.asyncIterator](),
                });
                return [4 /*yield*/, nested.prepareContainer(inventory.sha256, context.signal)];
            case 6:
                _g.sent();
                return [3 /*break*/, 2];
            case 7:
                expected = context.expected.get(path);
                if (expected === undefined)
                    return [3 /*break*/, 2];
                return [4 /*yield*/, readText(context, {
                        reader: frame.reader,
                        entry: entry,
                        expected: expected,
                    })];
            case 8:
                text = _g.sent();
                context.files.push({
                    path: path,
                    container_sha256: frame.containerSha256,
                    sha256: expected.sha256,
                    bytes: expected.bytes,
                    inventory_artifact_id: expected.inventoryArtifactId,
                    kind: expected.kind,
                    unpacked: entry.unpacked,
                    text: text,
                });
                return [3 /*break*/, 2];
            case 9: return [3 /*break*/, 22];
            case 10:
                cause_1 = _g.sent();
                failure = { cause: cause_1 };
                return [3 /*break*/, 22];
            case 11:
                _i = 0, _b = stack.reverse();
                _g.label = 12;
            case 12:
                if (!(_i < _b.length)) return [3 /*break*/, 17];
                _c = _b[_i], iterator = _c.iterator, prefix_1 = _c.prefix, reader_1 = _c.reader;
                _g.label = 13;
            case 13:
                _g.trys.push([13, 15, , 16]);
                return [4 /*yield*/, ((_f = iterator.return) === null || _f === void 0 ? void 0 : _f.call(iterator))];
            case 14:
                _g.sent();
                return [3 /*break*/, 16];
            case 15:
                cause_2 = _g.sent();
                failure = {
                    cause: ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure === undefined ? cause_2 : failure.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_2, "JavaScript artifact traversal for ".concat(prefix_1 || reader_1.format))),
                };
                return [3 /*break*/, 16];
            case 16:
                _i++;
                return [3 /*break*/, 12];
            case 17:
                _d = 0, _e = ownedReaders.reverse();
                _g.label = 18;
            case 18:
                if (!(_d < _e.length)) return [3 /*break*/, 21];
                owned = _e[_d];
                resource = "nested ASAR reader for ".concat(owned.path);
                return [4 /*yield*/, context.resources.release({
                        kind: "reader",
                        reader: owned.reader,
                        resource: resource,
                    })];
            case 19:
                cleanup = _g.sent();
                if (cleanup.kind === "failed") {
                    failure = {
                        cause: ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure === undefined ? cleanup.cause : failure.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanup.cause, resource)),
                    };
                }
                _g.label = 20;
            case 20:
                _d++;
                return [3 /*break*/, 18];
            case 21: return [7 /*endfinally*/];
            case 22:
                if (failure !== undefined)
                    throw failure.cause;
                return [2 /*return*/];
        }
    });
}); };
var readText = function (context, input) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, _b, bytes, _c, digest;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                if (!(context.selectedPaths !== undefined &&
                    !context.selectedPaths.has(input.expected.path))) return [3 /*break*/, 3];
                _a = verifyEntryBytes;
                return [4 /*yield*/, input.reader.open(input.entry, context.signal)];
            case 1: 
            // Keep the inventory/acquisition identity check without allocating or
            // decoding an unrelated source's text.
            return [4 /*yield*/, _a.apply(void 0, [_d.sent(), input.expected,
                    context.signal])];
            case 2:
                // Keep the inventory/acquisition identity check without allocating or
                // decoding an unrelated source's text.
                _d.sent();
                return [2 /*return*/, { included: false, reason: "outside-analysis-scope" }];
            case 3:
                if (!(input.expected.kind === "native-addon")) return [3 /*break*/, 6];
                _b = verifyEntryBytes;
                return [4 /*yield*/, input.reader.open(input.entry, context.signal)];
            case 4: return [4 /*yield*/, _b.apply(void 0, [_d.sent(), input.expected,
                    context.signal])];
            case 5:
                _d.sent();
                return [2 /*return*/, { included: false, reason: "not-applicable" }];
            case 6:
                _c = readAll;
                return [4 /*yield*/, input.reader.open(input.entry, context.signal)];
            case 7: return [4 /*yield*/, _c.apply(void 0, [_d.sent(), context.signal])];
            case 8:
                bytes = _d.sent();
                digest = (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
                if (digest !== input.expected.sha256 || bytes.length !== input.expected.bytes)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Artifact entry changed after inventory: ".concat(input.expected.path));
                context.textBytes += bytes.length;
                try {
                    return [2 /*return*/, {
                            included: true,
                            value: new TextDecoder("utf-8", {
                                fatal: true,
                                ignoreBOM: input.expected.kind === "javascript" ||
                                    input.expected.kind === "html",
                            }).decode(bytes),
                        }];
                }
                catch (cause) {
                    // Non-UTF8 bytes are counted; the fixed reason preserves the schema.
                    void cause;
                    context.invalidUtf8 += 1;
                    return [2 /*return*/, { included: false, reason: "invalid-utf8" }];
                }
                return [2 /*return*/];
        }
    });
}); };
var verifyEntryBytes = function (stream, expected, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var digest, cause_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, ArtifactHash_js_1.hashReadable)(stream, signal)];
            case 1:
                digest = _a.sent();
                if (digest.sha256 !== expected.sha256 || digest.bytes !== expected.bytes)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Artifact entry changed after inventory: ".concat(expected.path));
                return [3 /*break*/, 3];
            case 2:
                cause_3 = _a.sent();
                abortIfNeeded(signal);
                throw cause_3;
            case 3: return [2 /*return*/];
        }
    });
}); };
var expectedInventory = function (snapshot) {
    var nodes = new Map(snapshot.nodes.map(function (node) { return [node.artifact_id, node]; }));
    var files = new Map();
    var containers = new Map();
    var unavailableFiles = new Set();
    for (var _i = 0, _a = snapshot.occurrences; _i < _a.length; _i++) {
        var occurrence = _a[_i];
        if (occurrence.logical_path === ".")
            continue;
        var isNestedAsar = occurrence.entry_kind === "file" &&
            occurrence.logical_path.toLowerCase().endsWith(".asar");
        if (occurrence.artifact_id === null) {
            if (occurrence.entry_kind === "file" &&
                relevantKind(occurrence.logical_path) !== undefined)
                unavailableFiles.add(occurrence.logical_path);
            if (isNestedAsar)
                containers.set(occurrence.logical_path, {
                    hash_status: occurrence.hash_status,
                    format: occurrence.artifact_format,
                    inventory: null,
                });
            continue;
        }
        var node = nodes.get(occurrence.artifact_id);
        if (node === undefined)
            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Artifact inventory node is missing: ".concat(occurrence.logical_path));
        // Inventory occurrences can have content identities for directories too.
        // Suffixes only describe file candidates; a directory such as
        // node_modules/@zip.js remains a graph node and must never be opened.
        if (occurrence.entry_kind !== "file")
            continue;
        if (isNestedAsar)
            containers.set(occurrence.logical_path, {
                hash_status: occurrence.hash_status,
                format: occurrence.artifact_format,
                inventory: {
                    path: occurrence.logical_path,
                    sha256: node.sha256,
                    bytes: node.size,
                    inventory_artifact_id: node.artifact_id,
                },
            });
        var kind = relevantKind(occurrence.logical_path);
        if (kind === undefined)
            continue;
        files.set(occurrence.logical_path, {
            path: occurrence.logical_path,
            sha256: node.sha256,
            bytes: node.size,
            inventoryArtifactId: node.artifact_id,
            kind: kind,
        });
    }
    return { files: files, containers: containers, unavailableFiles: unavailableFiles };
};
/** Canonical snapshot arrays are already ordered by code-point identity. */
var lowerBound = function (rows, key, identity) {
    var low = 0;
    var high = rows.length;
    while (low < high) {
        var middle = low + Math.floor((high - low) / 2);
        var row = rows[middle];
        if (row !== undefined && (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(identity(row), key) < 0)
            low = middle + 1;
        else
            high = middle;
    }
    return low;
};
var createUnanalyzedArtifactLookup = function (snapshot, containers) {
    var requested = new Map();
    var directories = new Map();
    var containerIds = new Map(containers.map(function (container) { return [container.path, container.sha256]; }));
    var containerFor = function (path) {
        var prefix = path;
        for (;;) {
            var slash = prefix.lastIndexOf("/");
            if (slash < 0)
                return snapshot.manifest.root_sha256;
            prefix = prefix.slice(0, slash);
            var sha256 = containerIds.get(prefix);
            if (sha256 !== undefined)
                return sha256;
        }
    };
    var isOpaque = function (occurrence) {
        return occurrence.entry_kind === "file" &&
            relevantKind(occurrence.logical_path) === undefined;
    };
    var isUnavailableRelevant = function (occurrence) {
        return occurrence.entry_kind === "file" &&
            occurrence.artifact_id === null &&
            relevantKind(occurrence.logical_path) !== undefined;
    };
    return {
        get: function (path) {
            var _a, _b;
            if (requested.has(path))
                return requested.get(path);
            var occurrence = snapshot.occurrences[lowerBound(snapshot.occurrences, path, function (entry) { return entry.logical_path; })];
            var kind = relevantKind(path);
            var id = (occurrence === null || occurrence === void 0 ? void 0 : occurrence.logical_path) === path &&
                (isOpaque(occurrence) || isUnavailableRelevant(occurrence))
                ? occurrence.artifact_id
                : undefined;
            var candidate = id == null
                ? undefined
                : snapshot.nodes[lowerBound(snapshot.nodes, id, function (entry) { return entry.artifact_id; })];
            var node = (candidate === null || candidate === void 0 ? void 0 : candidate.artifact_id) === id ? candidate : undefined;
            var file = (occurrence === null || occurrence === void 0 ? void 0 : occurrence.logical_path) !== path ||
                (!isOpaque(occurrence) && !isUnavailableRelevant(occurrence))
                ? undefined
                : __assign(__assign({ path: path, container_sha256: containerFor(path), sha256: (_a = node === null || node === void 0 ? void 0 : node.sha256) !== null && _a !== void 0 ? _a : null, bytes: (_b = node === null || node === void 0 ? void 0 : node.size) !== null && _b !== void 0 ? _b : occurrence.declared_size, inventory_artifact_id: occurrence.artifact_id, inventory_occurrence_id: occurrence.occurrence_id }, (kind === undefined ? {} : { kind: kind })), { artifact_kind: occurrence.artifact_kind, hash_status: occurrence.hash_status, limitations: occurrence.limitations });
            requested.set(path, file);
            return file;
        },
        hasDirectory: function (path, containerSha256) {
            var results = directories.get(path);
            var previous = results === null || results === void 0 ? void 0 : results.get(containerSha256);
            if (previous !== undefined)
                return previous;
            var prefix = "".concat(path, "/");
            var present = false;
            for (var index = lowerBound(snapshot.occurrences, prefix, function (entry) { return entry.logical_path; }); index < snapshot.occurrences.length; index += 1) {
                var entry = snapshot.occurrences[index];
                if (entry === undefined || !entry.logical_path.startsWith(prefix))
                    break;
                if ((isOpaque(entry) || isUnavailableRelevant(entry)) &&
                    (containerSha256 === undefined ||
                        containerFor(entry.logical_path) === containerSha256)) {
                    present = true;
                    break;
                }
            }
            if (results === undefined) {
                results = new Map();
                directories.set(path, results);
            }
            results.set(containerSha256, present);
            return present;
        },
    };
};
var readAll = function (stream, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var chunks, bytes, raw, chunk, e_1_1;
    var _a, stream_1, stream_1_1;
    var _b, e_1, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                chunks = [];
                bytes = 0;
                _e.label = 1;
            case 1:
                _e.trys.push([1, 6, 7, 12]);
                _a = true, stream_1 = __asyncValues(stream);
                _e.label = 2;
            case 2: return [4 /*yield*/, stream_1.next()];
            case 3:
                if (!(stream_1_1 = _e.sent(), _b = stream_1_1.done, !_b)) return [3 /*break*/, 5];
                _d = stream_1_1.value;
                _a = false;
                raw = _d;
                abortIfNeeded(signal);
                chunk = (0, StreamBytes_js_1.streamChunkToBuffer)(raw);
                bytes += chunk.length;
                chunks.push(chunk);
                _e.label = 4;
            case 4:
                _a = true;
                return [3 /*break*/, 2];
            case 5: return [3 /*break*/, 12];
            case 6:
                e_1_1 = _e.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 12];
            case 7:
                _e.trys.push([7, , 10, 11]);
                if (!(!_a && !_b && (_c = stream_1.return))) return [3 /*break*/, 9];
                return [4 /*yield*/, _c.call(stream_1)];
            case 8:
                _e.sent();
                _e.label = 9;
            case 9: return [3 /*break*/, 11];
            case 10:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 11: return [7 /*endfinally*/];
            case 12: return [2 /*return*/, Buffer.concat(chunks, bytes)];
        }
    });
}); };
var assertExpectedFilesWereVisited = function (expected, actual) {
    var observed = new Set(actual.map(function (_a) {
        var path = _a.path;
        return path;
    }));
    for (var _i = 0, _a = expected.keys(); _i < _a.length; _i++) {
        var path = _a[_i];
        if (!observed.has(path))
            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Relevant artifact entry disappeared after inventory: ".concat(path));
    }
};
var relevantKind = function (path) {
    var lower = path.toLowerCase();
    if (lower === "package.json" || lower.endsWith("/package.json"))
        return "package-json";
    if (lower.endsWith(".json"))
        return "json";
    if ((0, javascriptArtifactFiles_js_1.isJavaScriptSourcePath)(path))
        return "javascript";
    if (/\.html?$/u.test(lower))
        return "html";
    if (lower.endsWith(".map"))
        return "source-map";
    if (lower.endsWith(".node"))
        return "native-addon";
    return undefined;
};
var isFilesystemAsar = function (entry, path) {
    return entry.kind === "file" &&
        path.toLowerCase().endsWith(".asar") &&
        (0, node_path_1.isAbsolute)(entry.adapterKey);
};
var abortIfNeeded = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "JavaScript artifact reconstruction cancelled");
};
