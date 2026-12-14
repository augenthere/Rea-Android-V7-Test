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
exports.analyzeInterfaceBuilderBundle = void 0;
var node_crypto_1 = require("node:crypto");
var plist_1 = require("plist");
var appleAssetCatalog_js_1 = require("../../domain/apple/appleAssetCatalog.js");
var interfaceBuilderKeyedArchive_js_1 = require("../../domain/apple/interfaceBuilderKeyedArchive.js");
var DirectoryArtifactReader_js_1 = require("../DirectoryArtifactReader.js");
var plistValue_js_1 = require("../../domain/apple/plistValue.js");
var propertyListKeys_js_1 = require("../../domain/propertyListKeys.js");
var NibArchive_js_1 = require("./NibArchive.js");
var InterfaceBuilderDecodeBudget_js_1 = require("./InterfaceBuilderDecodeBudget.js");
var interfaceBuilderGraph_js_1 = require("../../domain/apple/interfaceBuilderGraph.js");
var NibViewHierarchy_js_1 = require("./NibViewHierarchy.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var propertyListXmlText_js_1 = require("../../domain/propertyListXmlText.js");
var PlistNumberLiterals_js_1 = require("./PlistNumberLiterals.js");
var appleArchiveFormat_js_1 = require("../../domain/apple/appleArchiveFormat.js");
var MAX_AGGREGATE_INPUT_BYTES = 32 * 1024 * 1024;
var MAX_AGGREGATE_DECODE_BYTES = 256 * 1024 * 1024;
var MAX_REPORTED_OMITTED_ARCHIVES = 64;
/** Decode compiled Interface Builder archives from a local app bundle. */
var analyzeInterfaceBuilderBundle = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var limits, reader, documents, invalid, omittedArchives, unreportedOmittedArchives, incompleteHierarchies, unresolvedConnections, prototypeKeyOmissions, unknownDates, omitted, attempted, aggregateInputBytes, decodeBudget, recordOmittedArchive, selection, _i, _a, entry, _b, _c, entry, plistReservation, remainingInputBytes, bytes, isNibArchive, nib, xmlText, binaryPrototypeKeyObserved, documentBudget, decodedReservation, _d, raw, omittedPrototypeKeys, unknownDateCount, numberLiterals, documentHash, cause_1, result;
    var _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                limits = interfaceBuilderGraph_js_1.interfaceBuilderLimitsSchema.parse((_e = input.limits) !== null && _e !== void 0 ? _e : {});
                reader = new DirectoryArtifactReader_js_1.DirectoryArtifactReader(input.bundlePath);
                documents = [];
                invalid = [];
                omittedArchives = [];
                unreportedOmittedArchives = 0;
                incompleteHierarchies = new Map();
                unresolvedConnections = new Map();
                prototypeKeyOmissions = new Map();
                unknownDates = new Map();
                omitted = 0;
                attempted = 0;
                aggregateInputBytes = 0;
                decodeBudget = new InterfaceBuilderDecodeBudget_js_1.InterfaceBuilderDecodeBudget(MAX_AGGREGATE_DECODE_BYTES);
                recordOmittedArchive = function (path, reason) {
                    if (omittedArchives.length < MAX_REPORTED_OMITTED_ARCHIVES)
                        omittedArchives.push({ path: path, reason: reason });
                    else
                        unreportedOmittedArchives += 1;
                };
                _g.label = 1;
            case 1:
                _g.trys.push([1, , 9, 11]);
                return [4 /*yield*/, selectInterfaceBuilderCandidates(reader, input.signal, limits.max_documents)];
            case 2:
                selection = _g.sent();
                omitted = selection.omitted;
                for (_i = 0, _a = selection.omittedSamples; _i < _a.length; _i++) {
                    entry = _a[_i];
                    recordOmittedArchive(entry.path, "max_documents");
                }
                unreportedOmittedArchives += selection.unreportedOmitted;
                _b = 0, _c = selection.selected;
                _g.label = 3;
            case 3:
                if (!(_b < _c.length)) return [3 /*break*/, 8];
                entry = _c[_b];
                plistReservation = 0;
                _g.label = 4;
            case 4:
                _g.trys.push([4, 6, , 7]);
                remainingInputBytes = MAX_AGGREGATE_INPUT_BYTES - aggregateInputBytes;
                if (entry.declaredSize !== null &&
                    entry.declaredSize > remainingInputBytes) {
                    omitted += 1;
                    recordOmittedArchive(entry.path, "aggregate_decode_budget_exhausted");
                    return [3 /*break*/, 7];
                }
                attempted += 1;
                return [4 /*yield*/, readEntry(reader, entry, input.signal, remainingInputBytes)];
            case 5:
                bytes = _g.sent();
                aggregateInputBytes += bytes.length;
                isNibArchive = (0, appleArchiveFormat_js_1.hasNibArchiveSignature)(bytes);
                nib = null;
                xmlText = void 0;
                binaryPrototypeKeyObserved = false;
                if (isNibArchive) {
                    documentBudget = new InterfaceBuilderDecodeBudget_js_1.InterfaceBuilderDecodeBudget(decodeBudget.remainingBytes);
                    nib = projectNibArchive((0, NibArchive_js_1.decodeNibArchive)(bytes, documentBudget), documentBudget, limits.max_objects);
                    decodeBudget.reserve(documentBudget.usedBytes, "NIBArchive representation exceeds the aggregate Interface Builder decode budget");
                }
                else {
                    if (!(0, appleArchiveFormat_js_1.hasBinaryPlistSignature)(bytes))
                        xmlText = (0, propertyListXmlText_js_1.decodeXmlPlistText)(bytes);
                    decodedReservation = (0, InterfaceBuilderDecodeBudget_js_1.preflightPropertyListDecode)(bytes, decodeBudget.remainingBytes, xmlText, { numberProjection: true });
                    decodeBudget.reserve(decodedReservation.estimatedBytes, "plist representation exceeds the aggregate Interface Builder decode budget");
                    plistReservation = decodedReservation.estimatedBytes;
                    binaryPrototypeKeyObserved =
                        decodedReservation.binaryPrototypeKeyObserved;
                }
                _d = nib === null
                    ? decodePlist(bytes, xmlText, binaryPrototypeKeyObserved)
                    : {
                        value: nib.raw,
                        omittedPrototypeKeys: 0,
                        unknownDateCount: 0,
                        numberLiterals: undefined,
                    }, raw = _d.value, omittedPrototypeKeys = _d.omittedPrototypeKeys, unknownDateCount = _d.unknownDateCount, numberLiterals = _d.numberLiterals;
                if (nib !== null && nib.omitted > 0)
                    incompleteHierarchies.set(entry.path, nib.omitted);
                if (nib !== null && nib.unresolvedConnections > 0)
                    unresolvedConnections.set(entry.path, nib.unresolvedConnections);
                if (omittedPrototypeKeys !== 0)
                    prototypeKeyOmissions.set(entry.path, omittedPrototypeKeys);
                if (unknownDateCount !== 0)
                    unknownDates.set(entry.path, unknownDateCount);
                documentHash = (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
                documents.push(__assign(__assign({ relativePath: entry.path, archiveSha256: documentHash, documentKind: entry.path.includes(".storyboardc/")
                        ? "storyboard_scene"
                        : "nib", raw: raw }, (numberLiterals === undefined ? {} : { numberLiterals: numberLiterals })), (nib === null || nib.omitted === 0
                    ? {}
                    : { omittedSerializedHierarchyReferences: nib.omitted })));
                return [3 /*break*/, 7];
            case 6:
                cause_1 = _g.sent();
                if (((_f = input.signal) === null || _f === void 0 ? void 0 : _f.aborted) === true)
                    throw cause_1;
                if (cause_1 instanceof InterfaceBuilderDecodeBudget_js_1.InterfaceBuilderDecodeBudgetExceeded) {
                    // A document rejected while decoding, e.g. beyond the shared depth
                    // limit, retains no representation; later documents keep its share.
                    decodeBudget.release(plistReservation);
                    omitted += 1;
                    recordOmittedArchive(entry.path, cause_1.reason);
                    return [3 /*break*/, 7];
                }
                invalid.push("".concat(entry.path, ": ").concat(cause_1 instanceof Error ? cause_1.message : "archive decode failed"));
                return [3 /*break*/, 7];
            case 7:
                _b++;
                return [3 /*break*/, 3];
            case 8: return [3 /*break*/, 11];
            case 9: return [4 /*yield*/, reader.close()];
            case 10:
                _g.sent();
                return [7 /*endfinally*/];
            case 11:
                result = (0, interfaceBuilderGraph_js_1.buildInterfaceBuilderAnalysis)({
                    targetSha256: input.targetSha256,
                    toolVersion: "rea-interface-builder/1",
                    documents: documents,
                    limits: limits,
                });
                return [2 /*return*/, finalizeHierarchyCoverage(result, {
                        incompleteHierarchies: incompleteHierarchies,
                        unresolvedConnections: unresolvedConnections,
                        prototypeKeyOmissions: prototypeKeyOmissions,
                        unknownDates: unknownDates,
                        invalid: invalid,
                        omittedArchives: omittedArchives,
                        unreportedOmittedArchives: unreportedOmittedArchives,
                        attempted: attempted,
                        omitted: omitted,
                    })];
        }
    });
}); };
exports.analyzeInterfaceBuilderBundle = analyzeInterfaceBuilderBundle;
/** Select lexically earliest document paths independent of host traversal order. */
var selectInterfaceBuilderCandidates = function (reader, signal, maximumDocuments) { return __awaiter(void 0, void 0, void 0, function () {
    var capacity, candidates, total, _a, _b, _c, entry, e_1_1, omittedSamples;
    var _d, e_1, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                capacity = maximumDocuments + MAX_REPORTED_OMITTED_ARCHIVES;
                candidates = [];
                total = 0;
                _g.label = 1;
            case 1:
                _g.trys.push([1, 6, 7, 12]);
                _a = true, _b = __asyncValues(reader.entries(signal));
                _g.label = 2;
            case 2: return [4 /*yield*/, _b.next()];
            case 3:
                if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 5];
                _f = _c.value;
                _a = false;
                entry = _f;
                if (entry.kind !== "file" || !isInterfaceBuilderArchive(entry.path))
                    return [3 /*break*/, 4];
                total += 1;
                retainCandidate(candidates, entry, capacity);
                _g.label = 4;
            case 4:
                _a = true;
                return [3 /*break*/, 2];
            case 5: return [3 /*break*/, 12];
            case 6:
                e_1_1 = _g.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 12];
            case 7:
                _g.trys.push([7, , 10, 11]);
                if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 9];
                return [4 /*yield*/, _e.call(_b)];
            case 8:
                _g.sent();
                _g.label = 9;
            case 9: return [3 /*break*/, 11];
            case 10:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 11: return [7 /*endfinally*/];
            case 12:
                omittedSamples = candidates.slice(maximumDocuments, capacity);
                return [2 /*return*/, {
                        selected: candidates.slice(0, maximumDocuments),
                        omittedSamples: omittedSamples,
                        omitted: Math.max(0, total - maximumDocuments),
                        unreportedOmitted: Math.max(0, total - maximumDocuments - omittedSamples.length),
                    }];
        }
    });
}); };
/** Keep the earliest bounded path set; directory iteration order is host-defined. */
var retainCandidate = function (candidates, entry, maximum) {
    var low = 0;
    var high = candidates.length;
    while (low < high) {
        var middle = Math.floor((low + high) / 2);
        var existing = candidates[middle];
        if (existing !== undefined &&
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(existing.path, entry.path) < 0)
            low = middle + 1;
        else
            high = middle;
    }
    candidates.splice(low, 0, entry);
    if (candidates.length > maximum)
        candidates.pop();
};
var finalizeHierarchyCoverage = function (result, counts) {
    var incompleteHierarchies = counts.incompleteHierarchies, unresolvedConnections = counts.unresolvedConnections, prototypeKeyOmissions = counts.prototypeKeyOmissions, unknownDates = counts.unknownDates, invalid = counts.invalid, omittedArchives = counts.omittedArchives, unreportedOmittedArchives = counts.unreportedOmittedArchives;
    var archiveDecodePartial = invalid.length > 0 ||
        prototypeKeyOmissions.size > 0 ||
        omittedArchives.length > 0;
    return __assign(__assign({}, result), { documents: result.documents.map(function (document) {
            var _a;
            return (__assign(__assign({}, document), { connection_count: document.connection_count +
                    ((_a = unresolvedConnections.get(document.relative_path)) !== null && _a !== void 0 ? _a : 0) }));
        }), graph: __assign(__assign({}, result.graph), { coverage: __spreadArray(__spreadArray([], result.graph.coverage.map(function (facet) {
                var _a;
                var omittedConnection = unresolvedConnections.get(facet.facet.replace(/^connections:/u, ""));
                return facet.facet.startsWith("connections:") &&
                    omittedConnection !== undefined
                    ? __assign(__assign({}, facet), { status: "partial", 
                        // A connection dropped by the limit is recoverable by raising
                        // it, so that cause keeps the reason the graph already named.
                        // Only a facet with no other cause reports the omission.
                        reason: (_a = facet.reason) !== null && _a !== void 0 ? _a : "connection_unresolved", omitted: facet.omitted + omittedConnection }) : facet;
            }), true), [
                {
                    facet: "archive_decode",
                    status: archiveDecodePartial
                        ? "partial"
                        : "complete",
                    reason: omittedArchives.some(function (_a) {
                        var reason = _a.reason;
                        return reason === "aggregate_decode_budget_exhausted";
                    })
                        ? "aggregate_decode_budget_exhausted"
                        : omittedArchives.some(function (_a) {
                            var reason = _a.reason;
                            return reason === "max_documents";
                        })
                            ? "document_limit_reached"
                            : omittedArchives.length > 0
                                ? "archive_decode_budget_exhausted"
                                : invalid.length > 0
                                    ? "one_or_more_archives_invalid"
                                    : prototypeKeyOmissions.size > 0
                                        ? "dictionary_entries_omitted"
                                        : null,
                    examined: counts.attempted,
                    omitted: counts.omitted,
                },
            ], false), truncated: result.graph.truncated ||
                counts.omitted > 0 ||
                archiveDecodePartial ||
                unresolvedConnections.size > 0 }), limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], result.limitations, true), [
            "Compiled Interface Builder archives are private serialized object graphs. The decoder reports only recognized keyed-archive objects and connections; unrecognized object classes and fields remain unknown."
        ], false), (incompleteHierarchies.size === 0
            ? []
            : [
                "Some serialized hierarchy links could not be projected within the bounded hierarchy; their parentage remains unknown.",
            ]), true), (unresolvedConnections.size === 0
            ? []
            : [
                "Some recognized NIBArchive connectors declare no resolvable owner; they carry no connection evidence and are reported as omissions.",
            ]), true), (invalid.length === 0
            ? []
            : [
                "Some Interface Builder archives could not be decoded: ".concat(invalid.slice(0, 16).join("; ")),
            ]), true), __spreadArray([], prototypeKeyOmissions, true).map(function (_a) {
            var path = _a[0], count = _a[1];
            return "".concat(path, ": ").concat((0, propertyListKeys_js_1.omittedPrototypeKeysLimitation)(count));
        }), true), __spreadArray([], unknownDates, true).map(function (_a) {
            var path = _a[0], count = _a[1];
            return "".concat(path, ": ").concat((0, plistValue_js_1.unknownDateLimitation)(count));
        }), true), omittedArchives.map(function (_a) {
            var path = _a.path, reason = _a.reason;
            return "".concat(path, ": omitted because ").concat(reason.replaceAll("_", " "), ".");
        }), true), (unreportedOmittedArchives === 0
            ? []
            : [
                "".concat(unreportedOmittedArchives, " additional omitted archive path(s) and their reasons were not retained; reporting is bounded to ").concat(MAX_REPORTED_OMITTED_ARCHIVES, " paths."),
            ]), true) });
};
/** Project decoded NIB records into the same bounded graph input as ibtool. */
var projectNibArchive = function (archive, budget, maxHierarchyNodes) {
    var _a, _b;
    var _c;
    var byId = new Map(archive.objects.map(function (object) { return [object.id, object]; }));
    var normalizedClassNames = new Map();
    var normalizeClassName = function (value) {
        var known = normalizedClassNames.get(value);
        if (known !== undefined)
            return known;
        var normalized = value.replace(/\0+$/u, "");
        normalizedClassNames.set(value, normalized);
        return normalized;
    };
    var decodedStrings = new Map();
    var decodedString = function (objectId, object) {
        var _a;
        if (decodedStrings.has(objectId))
            return (_a = decodedStrings.get(objectId)) !== null && _a !== void 0 ? _a : null;
        var data = object.values["NS.bytes"];
        if (typeof data !== "object" || data === null || Array.isArray(data)) {
            decodedStrings.set(objectId, null);
            return null;
        }
        var encoded = data.$nib_data_base64;
        if (typeof encoded !== "string") {
            decodedStrings.set(objectId, null);
            return null;
        }
        budget.reserve(64 + encoded.length * 2, "NIBArchive string projection exceeds the aggregate Interface Builder decode budget");
        var value = Buffer.from(encoded, "base64").toString("utf8");
        decodedStrings.set(objectId, value);
        return value;
    };
    var projectedFields = 0;
    for (var _i = 0, _d = archive.objects; _i < _d.length; _i++) {
        var object = _d[_i];
        projectedFields += Object.keys(object.values).length;
    }
    budget.reserve(archive.objects.length * 128 + projectedFields * 128, "NIBArchive graph projection exceeds the aggregate Interface Builder decode budget");
    budget.reserve(archive.classes.length * 96, "NIBArchive class projection exceeds the aggregate Interface Builder decode budget");
    var dereference = function (value) {
        if (typeof value !== "object" || value === null || Array.isArray(value))
            return value;
        var encodedData = value.$nib_data_base64;
        if (typeof encodedData === "string") {
            budget.reserveBase64JsonStringOccurrence(encodedData);
            return value;
        }
        var ref = value.$nib_object_ref;
        if (typeof ref !== "number")
            return value;
        var target = byId.get(ref);
        if (target === undefined)
            return undefined;
        if (normalizeClassName(target.class_name) === "NSString") {
            var string = decodedString(ref, target);
            if (string !== null) {
                budget.reserveJsonStringOccurrence(string);
                return string;
            }
        }
        return { objectID: String(ref) };
    };
    var referencedString = function (value) {
        if (typeof value !== "object" || value === null || Array.isArray(value))
            return null;
        var ref = value.$nib_object_ref;
        if (typeof ref !== "number")
            return null;
        var target = byId.get(ref);
        if (target === undefined ||
            normalizeClassName(target.class_name) !== "NSString")
            return null;
        var string = decodedString(ref, target);
        if (string === null)
            return null;
        budget.reserveJsonStringOccurrence(string);
        return string;
    };
    var runtimeClasses = new Map();
    var runtimeClass = function (objectId) {
        var _a, _b, _c;
        if (runtimeClasses.has(objectId))
            return (_a = runtimeClasses.get(objectId)) !== null && _a !== void 0 ? _a : null;
        var object = byId.get(objectId);
        if (object === undefined)
            return null;
        var storedClass = normalizeClassName(object.class_name);
        var resolvedClass = storedClass === "NSClassSwapper"
            ? ((_b = referencedString(object.values.NSClassName)) !== null && _b !== void 0 ? _b : storedClass)
            : storedClass === "UIClassSwapper"
                ? ((_c = referencedString(object.values.UIClassName)) !== null && _c !== void 0 ? _c : storedClass)
                : storedClass;
        runtimeClasses.set(objectId, resolvedClass);
        return resolvedClass;
    };
    var objects = Object.fromEntries(archive.objects
        .filter(function (object) {
        var _a;
        var name = (_a = runtimeClass(object.id)) !== null && _a !== void 0 ? _a : "";
        return (!/^(?:NSObject|NSIBObjectData|NSString|NSMutableString|NSNumber|NSArray|NSMutableArray|NSSet|NSMutableSet|NSDictionary|NSMutableDictionary|NSApplication|NSNib.*Connector)$/u.test(name) && !(0, interfaceBuilderKeyedArchive_js_1.isUIKitRuntimeConnectionClass)(name));
    })
        .map(function (object) {
        var _a;
        var className = (_a = runtimeClass(object.id)) !== null && _a !== void 0 ? _a : normalizeClassName(object.class_name);
        budget.reserveJsonStringOccurrence(className);
        var name = className;
        for (var _i = 0, _b = Object.entries(object.values); _i < _b.length; _i++) {
            var _c = _b[_i], key = _c[0], value = _c[1];
            if (!/(?:title|label|identifier|accessibility|name|contents)/iu.test(key))
                continue;
            var resolved = dereference(value);
            if (typeof resolved !== "string")
                continue;
            name = resolved;
            break;
        }
        budget.reserveJsonStringOccurrence(name);
        var nibValues = Object.fromEntries(Object.entries(object.values).map(function (_a) {
            var _b;
            var key = _a[0], value = _a[1];
            budget.reserveJsonPropertyNameOccurrence(key);
            return [key, (_b = dereference(value)) !== null && _b !== void 0 ? _b : null];
        }));
        // Normalize only recognized scalar fields at the format owner. A keyed
        // archive's authored nibValues dictionary must not gain this meaning.
        var resourceFields = (0, appleAssetCatalog_js_1.appleResourceKeyFields)(nibValues);
        for (var _d = 0, resourceFields_1 = resourceFields; _d < resourceFields_1.length; _d++) {
            var _e = resourceFields_1[_d], field = _e[0], value = _e[1];
            budget.reserveJsonPropertyNameOccurrence(field);
            budget.reserveJsonStringOccurrence(value);
        }
        return [
            String(object.id),
            __assign({ customClass: className, label: name, objectID: String(object.id), nibValues: nibValues }, Object.fromEntries(resourceFields)),
        ];
    }));
    var connections = {};
    var hierarchy = [];
    // A recognized connector whose owner reference cannot be resolved produces no
    // connection entry, so the omission has to be counted here: the projected
    // dictionary carries no trace of it for a downstream consumer to find.
    var unresolvedConnections = 0;
    var reference = function (value) {
        if (typeof value !== "object" || value === null || Array.isArray(value))
            return null;
        return typeof value.$nib_object_ref === "number"
            ? value.$nib_object_ref
            : null;
    };
    for (var _e = 0, _f = archive.objects; _e < _f.length; _e++) {
        var object = _f[_e];
        var className = normalizeClassName(object.class_name);
        // AppKit connectors use NS-prefixed keys; UIKit's runtime outlet and
        // event connections use UI-prefixed keys with the same roles.
        var uiKit = (0, interfaceBuilderKeyedArchive_js_1.isUIKitRuntimeConnectionClass)(className);
        if (!uiKit && !className.includes("Connector"))
            continue;
        var values = object.values;
        var connectionFields = (0, interfaceBuilderKeyedArchive_js_1.interfaceBuilderConnectionFieldNames)(className);
        var source = reference(values[connectionFields.source]);
        if (source === null) {
            unresolvedConnections += 1;
            continue;
        }
        var destination = reference(values[connectionFields.destination]);
        var label = referencedString(values[connectionFields.label]);
        var type = className.includes("Outlet")
            ? "outlet"
            : className.includes("Control") || className.includes("Event")
                ? "action"
                : className;
        budget.reserveJsonStringOccurrence(type);
        var eventMask = values.UIEventMask;
        // The source is the outlet owner or the sending control; the destination
        // is the outlet value or the action target, and a nil target is the
        // first responder.
        ((_a = connections[_c = String(source)]) !== null && _a !== void 0 ? _a : (connections[_c] = [])).push(__assign({ type: type, "destination-id": destination === null ? null : String(destination), label: label, source_id: String(source), archive_object_id: String(object.id) }, (typeof eventMask === "number" ? { ui_event_mask: eventMask } : {})));
    }
    var hierarchyOmitted = 0;
    var hierarchyNodeCount = 0;
    var hierarchyFor = function (objectId, seen, depth) {
        if (depth > 32 || seen.has(objectId)) {
            hierarchyOmitted += 1;
            return null;
        }
        if (hierarchyNodeCount >= maxHierarchyNodes) {
            hierarchyOmitted += 1;
            return null;
        }
        if (!budget.tryReserve(128)) {
            hierarchyOmitted += 1;
            return null;
        }
        var object = byId.get(objectId);
        if (object === undefined) {
            hierarchyOmitted += 1;
            return null;
        }
        hierarchyNodeCount += 1;
        var nextSeen = new Set(seen).add(objectId);
        var children = [];
        for (var _i = 0, _a = Object.entries(object.values); _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], value = _b[1];
            if (!/(?:subviews|contentview|childviewcontrollers|view)$/iu.test(key))
                continue;
            var direct = reference(value);
            if (direct === null)
                continue;
            var target = byId.get(direct);
            if (target === undefined) {
                hierarchyOmitted += 1;
                continue;
            }
            if (/array|set/iu.test(target.class_name)) {
                for (var _c = 0, _d = Object.values(target.values); _c < _d.length; _c++) {
                    var candidate = _d[_c];
                    var child = reference(candidate);
                    var nested = child === null ? null : hierarchyFor(child, nextSeen, depth + 1);
                    if (nested !== null)
                        children.push(nested);
                }
            }
            else {
                var nested = hierarchyFor(direct, nextSeen, depth + 1);
                if (nested !== null)
                    children.push(nested);
            }
        }
        return { objectID: String(objectId), children: children };
    };
    var ibData = archive.objects.find(function (_a) {
        var class_name = _a.class_name;
        return normalizeClassName(class_name) === "NSIBObjectData";
    });
    var rootId = reference(ibData === null || ibData === void 0 ? void 0 : ibData.values.NSRoot);
    var hierarchyRoots = rootId === null ? [] : [rootId];
    for (var _g = 0, hierarchyRoots_1 = hierarchyRoots; _g < hierarchyRoots_1.length; _g++) {
        var hierarchyRoot = hierarchyRoots_1[_g];
        var root = hierarchyFor(hierarchyRoot, new Set(), 0);
        if (root !== null)
            hierarchy.push(root);
    }
    var viewHierarchy = (0, NibViewHierarchy_js_1.projectNibViewHierarchy)(archive.objects, new Set(Object.keys(objects).map(Number)), function () { return budget.tryReserve(128); }, maxHierarchyNodes);
    var merged = (0, NibViewHierarchy_js_1.mergeNibHierarchies)(hierarchy, (_b = viewHierarchy.hierarchy) !== null && _b !== void 0 ? _b : [], function () { return budget.tryReserve(96); }, maxHierarchyNodes);
    return {
        omitted: viewHierarchy.omitted + hierarchyOmitted + merged.omitted,
        unresolvedConnections: unresolvedConnections,
        raw: jsonValue_js_1.jsonValueSchema.parse({
            "com.apple.ibtool.document.objects": objects,
            "com.apple.ibtool.document.connections": connections,
            "com.apple.ibtool.document.hierarchy": merged.hierarchy,
            "com.apple.ibtool.document.classes": Object.fromEntries(archive.classes.map(function (name) {
                var className = normalizeClassName(name);
                budget.reserveJsonPropertyNameOccurrence(className);
                return [className, {}];
            })),
        }),
    };
};
var isInterfaceBuilderArchive = function (path) {
    var lower = path.toLowerCase();
    return lower.endsWith(".nib") || lower.endsWith("/objects.nib");
};
var readEntry = function (reader_1, entry_1, signal_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([reader_1, entry_1, signal_1], args_1, true), void 0, function (reader, entry, signal, maxInputBytes) {
        var stream, chunks, length, _a, stream_1, stream_1_1, chunk, bytes, e_2_1;
        var _b, e_2, _c, _d;
        if (maxInputBytes === void 0) { maxInputBytes = MAX_AGGREGATE_INPUT_BYTES; }
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    if (entry.declaredSize !== null && entry.declaredSize > maxInputBytes)
                        throw new InterfaceBuilderDecodeBudget_js_1.InterfaceBuilderDecodeBudgetExceeded("aggregate_decode_budget_exhausted", "archive exceeds the aggregate Interface Builder decode budget");
                    return [4 /*yield*/, reader.open(entry, signal)];
                case 1:
                    stream = _e.sent();
                    chunks = [];
                    length = 0;
                    _e.label = 2;
                case 2:
                    _e.trys.push([2, 7, 8, 13]);
                    _a = true, stream_1 = __asyncValues(stream);
                    _e.label = 3;
                case 3: return [4 /*yield*/, stream_1.next()];
                case 4:
                    if (!(stream_1_1 = _e.sent(), _b = stream_1_1.done, !_b)) return [3 /*break*/, 6];
                    _d = stream_1_1.value;
                    _a = false;
                    chunk = _d;
                    bytes = Buffer.isBuffer(chunk)
                        ? chunk
                        : Buffer.from(chunk);
                    length += bytes.length;
                    if (length > maxInputBytes) {
                        stream.destroy();
                        throw new InterfaceBuilderDecodeBudget_js_1.InterfaceBuilderDecodeBudgetExceeded("aggregate_decode_budget_exhausted", "archive exceeded the aggregate Interface Builder decode budget");
                    }
                    chunks.push(bytes);
                    _e.label = 5;
                case 5:
                    _a = true;
                    return [3 /*break*/, 3];
                case 6: return [3 /*break*/, 13];
                case 7:
                    e_2_1 = _e.sent();
                    e_2 = { error: e_2_1 };
                    return [3 /*break*/, 13];
                case 8:
                    _e.trys.push([8, , 11, 12]);
                    if (!(!_a && !_b && (_c = stream_1.return))) return [3 /*break*/, 10];
                    return [4 /*yield*/, _c.call(stream_1)];
                case 9:
                    _e.sent();
                    _e.label = 10;
                case 10: return [3 /*break*/, 12];
                case 11:
                    if (e_2) throw e_2.error;
                    return [7 /*endfinally*/];
                case 12: return [7 /*endfinally*/];
                case 13: return [2 /*return*/, Buffer.concat(chunks, length)];
            }
        });
    });
};
/**
 * The shared parser bounds plist value nesting before its recursive decode and
 * reports the limit as a RangeError; that is an omitted archive, not a
 * malformed one.
 */
var parseXmlWithinDecodeBudget = function (text) {
    try {
        return (0, propertyListKeys_js_1.parseXmlPropertyList)(text);
    }
    catch (cause) {
        if (cause instanceof RangeError)
            throw new InterfaceBuilderDecodeBudget_js_1.InterfaceBuilderDecodeBudgetExceeded("aggregate_decode_budget_exhausted", cause.message);
        throw cause;
    }
};
/** Project decoded plist data and dates while retaining omitted-key coverage. */
var decodePlist = function (bytes, xmlText, binaryPrototypeKeyObserved) {
    var binary = (0, appleArchiveFormat_js_1.hasBinaryPlistSignature)(bytes);
    var binaryNumberMetadata = binary
        ? (0, PlistNumberLiterals_js_1.scanBinaryPlistNumberLiterals)(bytes)
        : undefined;
    var _a = binary
        ? {
            value: (0, plist_1.parseBinary)((0, PlistNumberLiterals_js_1.decodeBinaryPlistNumbers)(bytes, binaryNumberMetadata)),
            omittedPrototypeKeys: binaryPrototypeKeyObserved ? null : 0,
        }
        : parseXmlWithinDecodeBudget(xmlText !== null && xmlText !== void 0 ? xmlText : (0, propertyListXmlText_js_1.decodeXmlPlistText)(bytes)), value = _a.value, omittedPrototypeKeys = _a.omittedPrototypeKeys;
    var projected = (0, plistValue_js_1.projectPlistValue)(value);
    return {
        value: projected.value,
        omittedPrototypeKeys: omittedPrototypeKeys,
        unknownDateCount: projected.unknownDateCount,
        numberLiterals: binary
            ? binaryNumberMetadata.literals
            : (0, PlistNumberLiterals_js_1.xmlPlistNumberLiterals)(xmlText !== null && xmlText !== void 0 ? xmlText : (0, propertyListXmlText_js_1.decodeXmlPlistText)(bytes)),
    };
};
