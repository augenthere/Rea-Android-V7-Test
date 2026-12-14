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
exports.parsePeResources = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:timers/promises");
var ArtifactFileOperation_js_1 = require("../../artifacts/ArtifactFileOperation.js");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var jsonSerialization_js_1 = require("../../domain/jsonSerialization.js");
var PeResourceLayout_js_1 = require("./PeResourceLayout.js");
var METADATA_BYTES = 8 * 1024 * 1024;
var limit = function (message, boundary) {
    throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", message, { boundary: boundary });
};
/** Count bytes through the canonical bounded JSON writer. */
var jsonBytes = function (value, maximum) {
    var size = 0;
    for (var _i = 0, _a = (0, jsonSerialization_js_1.jsonParts)(value); _i < _a.length; _i++) {
        var part = _a[_i];
        size += Buffer.byteLength(part, "utf8");
        if (size > maximum)
            return size;
    }
    return size;
};
var identityKey = function (id) {
    return id.kind === "id" ? "id:".concat(String(id.id)) : "name:".concat(id.utf16le_hex);
};
/** Decode the conventional type/name/language tree; never infer payload meaning or runtime loading. */
var parsePeResources = function (bytes, artifact, input, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var layout, directories, resources, occupied, names, examined, metadataBytes, ensureCapacity, accountBytes, account, reserveDecodedName, root, relative, recordRange, readIdentity, visit, hashes, _i, resources_1, resource, range, key, digest, hash, offset, iconGroups, report;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                layout = (0, PeResourceLayout_js_1.readPeResourceLayout)(bytes);
                directories = [];
                resources = [];
                occupied = [];
                names = new Map();
                examined = 0;
                metadataBytes = 0;
                ensureCapacity = function (projectedBytes) {
                    if (metadataBytes + projectedBytes > METADATA_BYTES)
                        limit("PE resource metadata exceeds the 8 MiB complete-result allocation budget.", "memory");
                };
                accountBytes = function (projectedBytes) {
                    ensureCapacity(projectedBytes);
                    metadataBytes += projectedBytes;
                };
                account = function (value) {
                    // Rows are retained in arrays; reserve a separator along with each row.
                    accountBytes(jsonBytes(value, METADATA_BYTES - metadataBytes - 1) + 1);
                };
                reserveDecodedName = function (utf16Units) {
                    // A JSON string can need six ASCII bytes per UTF-16 code unit (for example,
                    // a control character encoded as `\\u0000`). The original spelling and
                    // its hex form are both retained in the result.
                    var projectedBytes = 10 * utf16Units + 256;
                    ensureCapacity(projectedBytes);
                };
                root = layout.size === 0 ? 0 : layout.map(layout.rva, layout.size);
                relative = function (at, length) {
                    if (at > layout.size - length || at < 0)
                        (0, PeResourceLayout_js_1.peFailure)("Resource directory offset leaves the declared resource interval.");
                    (0, PeResourceLayout_js_1.requirePeRange)(bytes, root + at, length);
                    return root + at;
                };
                recordRange = function (offset, size, kind) {
                    var range = { offset: offset, bytes: size };
                    if (size > 0)
                        occupied.push(__assign(__assign({}, range), { kind: kind }));
                    return range;
                };
                readIdentity = function (encoded) {
                    if ((encoded & 0x80000000) === 0)
                        return { kind: "id", id: encoded };
                    var at = encoded & 0x7fffffff;
                    var previous = names.get(at);
                    if (previous !== undefined)
                        return previous;
                    if (at % 2 !== 0)
                        (0, PeResourceLayout_js_1.peFailure)("Unaligned PE resource name.");
                    var start = relative(at, 2);
                    var utf16Units = bytes.readUInt16LE(start);
                    reserveDecodedName(utf16Units);
                    var length = utf16Units * 2;
                    relative(at, 2 + length);
                    var raw = bytes.subarray(start + 2, start + 2 + length);
                    var value = {
                        kind: "name",
                        name: raw.toString("utf16le"),
                        utf16le_hex: raw.toString("hex"),
                        location: recordRange(start, 2 + length, "name"),
                    };
                    names.set(at, value);
                    return value;
                };
                visit = function (at, path, entryLocations, ancestors) { return __awaiter(void 0, void 0, void 0, function () {
                    var header, named, ids, count, directory, keys, nested, index, entry, encoded, identity, key, next, locations, target, offset, data, rva, size, payloadOffset, type, name_1, language, resource;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                if (ancestors.has(at))
                                    (0, PeResourceLayout_js_1.peFailure)("Cyclic PE resource directory.");
                                if (at % 4 !== 0)
                                    (0, PeResourceLayout_js_1.peFailure)("Unaligned PE resource directory.");
                                header = relative(at, 16);
                                named = bytes.readUInt16LE(header + 12);
                                ids = bytes.readUInt16LE(header + 14);
                                count = named + ids;
                                if (count > input.max_entries - examined)
                                    limit("PE resource directory entry budget exceeded; no partial inventory was returned.", "capacity");
                                examined += count;
                                relative(at, 16 + 8 * count);
                                directory = {
                                    location: recordRange(header, 16 + 8 * count, "directory"),
                                    characteristics: bytes.readUInt32LE(header),
                                    timestamp: bytes.readUInt32LE(header + 4),
                                    major_version: bytes.readUInt16LE(header + 8),
                                    minor_version: bytes.readUInt16LE(header + 10),
                                    named_entries: named,
                                    id_entries: ids,
                                };
                                account(directory);
                                directories.push(directory);
                                keys = new Set();
                                nested = new Set(__spreadArray(__spreadArray([], ancestors, true), [at], false));
                                index = 0;
                                _a.label = 1;
                            case 1:
                                if (!(index < count)) return [3 /*break*/, 7];
                                if (!(index % 128 === 0)) return [3 /*break*/, 3];
                                return [4 /*yield*/, (0, promises_1.setImmediate)()];
                            case 2:
                                _a.sent();
                                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                _a.label = 3;
                            case 3:
                                entry = header + 16 + index * 8;
                                encoded = bytes.readUInt32LE(entry);
                                if (((encoded & 0x80000000) !== 0) !== index < named)
                                    (0, PeResourceLayout_js_1.peFailure)("Resource name/ID entry counts disagree with encoded identities.");
                                identity = readIdentity(encoded);
                                key = identityKey(identity);
                                if (keys.has(key))
                                    (0, PeResourceLayout_js_1.peFailure)("Duplicate identity within a resource directory.");
                                keys.add(key);
                                next = __spreadArray(__spreadArray([], path, true), [identity], false);
                                locations = __spreadArray(__spreadArray([], entryLocations, true), [{ offset: entry, bytes: 8 }], false);
                                target = bytes.readUInt32LE(entry + 4);
                                offset = target & 0x7fffffff;
                                if (!((target & 0x80000000) !== 0)) return [3 /*break*/, 5];
                                if (next.length >= 3)
                                    (0, PeResourceLayout_js_1.peFailure)("Unsupported resource tree deeper than type/name/language.");
                                return [4 /*yield*/, visit(offset, next, locations, nested)];
                            case 4:
                                _a.sent();
                                return [3 /*break*/, 6];
                            case 5:
                                if (next.length !== 3)
                                    (0, PeResourceLayout_js_1.peFailure)("Unsupported resource leaf outside the type/name/language profile.");
                                data = relative(offset, 16);
                                if (offset % 4 !== 0)
                                    (0, PeResourceLayout_js_1.peFailure)("Unaligned resource data entry.");
                                rva = bytes.readUInt32LE(data);
                                size = bytes.readUInt32LE(data + 4);
                                payloadOffset = layout.map(rva, size);
                                type = next[0], name_1 = next[1], language = next[2];
                                if (type === undefined || name_1 === undefined || language === undefined)
                                    return [2 /*return*/, (0, PeResourceLayout_js_1.peFailure)("Incomplete resource identity.")];
                                resource = {
                                    index: resources.length,
                                    type: type,
                                    name: name_1,
                                    language: language,
                                    entry_locations: locations,
                                    data_entry_location: recordRange(data, 16, "data-entry"),
                                    code_page: bytes.readUInt32LE(data + 8),
                                    reserved: bytes.readUInt32LE(data + 12),
                                    payload: {
                                        rva: rva,
                                        location: recordRange(payloadOffset, size, "payload"),
                                        sha256: "0".repeat(64),
                                    },
                                };
                                account(resource);
                                resources.push(resource);
                                _a.label = 6;
                            case 6:
                                index++;
                                return [3 /*break*/, 1];
                            case 7: return [2 /*return*/];
                        }
                    });
                }); };
                if (!(layout.size > 0)) return [3 /*break*/, 2];
                return [4 /*yield*/, visit(0, [], [], new Set())];
            case 1:
                _a.sent();
                _a.label = 2;
            case 2:
                rejectOverlappingRanges(occupied);
                hashes = new Map();
                _i = 0, resources_1 = resources;
                _a.label = 3;
            case 3:
                if (!(_i < resources_1.length)) return [3 /*break*/, 10];
                resource = resources_1[_i];
                range = resource.payload.location;
                key = "".concat(String(range.offset), ":").concat(String(range.bytes));
                digest = hashes.get(key);
                if (!(digest === undefined)) return [3 /*break*/, 8];
                hash = (0, node_crypto_1.createHash)("sha256");
                offset = 0;
                _a.label = 4;
            case 4:
                if (!(offset < range.bytes)) return [3 /*break*/, 7];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 5:
                _a.sent();
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                hash.update(bytes.subarray(range.offset + offset, range.offset + Math.min(range.bytes, offset + 1048576)));
                _a.label = 6;
            case 6:
                offset += 1048576;
                return [3 /*break*/, 4];
            case 7:
                digest = hash.digest("hex");
                hashes.set(key, digest);
                _a.label = 8;
            case 8:
                resource.payload.sha256 = digest;
                _a.label = 9;
            case 9:
                _i++;
                return [3 /*break*/, 3];
            case 10:
                iconGroups = readIconGroups(bytes, resources, account, ensureCapacity);
                report = {
                    artifact: artifact,
                    format: layout.format,
                    machine: layout.machine,
                    directory: layout.size === 0
                        ? null
                        : {
                            rva: layout.rva,
                            location: { offset: root, bytes: layout.size },
                            data_directory_location: { offset: layout.directoryAt, bytes: 8 },
                        },
                    directories: directories,
                    resources: resources,
                    icon_groups: iconGroups,
                    coverage: {
                        status: "complete",
                        examined_entries: examined,
                        resources: resources.length,
                    },
                    limitations: [
                        "Static PE32/PE32+ type/name/language resource inventory; payloads other than RT_GROUP_ICON remain opaque.",
                        "Icon candidates are resource-table relationships. Language fallback, image decoding and actual shell/window loading are not observed.",
                        "Exact shared byte ranges are retained; non-identical overlapping resource structures or payloads are rejected.",
                    ],
                };
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                if (jsonBytes(report, METADATA_BYTES) > METADATA_BYTES)
                    limit("PE resource result exceeds the 8 MiB allocation budget.", "memory");
                return [2 /*return*/, report];
        }
    });
}); };
exports.parsePeResources = parsePeResources;
var rejectOverlappingRanges = function (ranges) {
    ranges.sort(function (left, right) { return left.offset - right.offset || right.bytes - left.bytes; });
    var previous;
    for (var _i = 0, ranges_1 = ranges; _i < ranges_1.length; _i++) {
        var current = ranges_1[_i];
        if (previous !== undefined &&
            current.offset < previous.offset + previous.bytes &&
            (current.offset !== previous.offset ||
                current.bytes !== previous.bytes ||
                current.kind !== previous.kind))
            (0, PeResourceLayout_js_1.peFailure)("Non-identical resource byte ranges overlap.");
        previous = current;
    }
};
var readIconGroups = function (bytes, resources, account, ensureCapacity) {
    var _a;
    var imagesById = new Map();
    for (var _i = 0, resources_2 = resources; _i < resources_2.length; _i++) {
        var resource = resources_2[_i];
        if (resource.type.kind !== "id" ||
            resource.type.id !== 3 ||
            resource.name.kind !== "id")
            continue;
        var candidates = (_a = imagesById.get(resource.name.id)) !== null && _a !== void 0 ? _a : [];
        candidates.push(resource);
        imagesById.set(resource.name.id, candidates);
    }
    return resources
        .filter(function (resource) { return resource.type.kind === "id" && resource.type.id === 14; })
        .map(function (group) {
        var _a, _b, _c, _d, _e, _f;
        var _g = group.payload.location, offset = _g.offset, size = _g.bytes;
        if (size < 6 ||
            bytes.readUInt16LE(offset) !== 0 ||
            bytes.readUInt16LE(offset + 2) !== 1)
            (0, PeResourceLayout_js_1.peFailure)("Malformed RT_GROUP_ICON header.");
        var count = bytes.readUInt16LE(offset + 4);
        if (size !== 6 + count * 14)
            (0, PeResourceLayout_js_1.peFailure)("RT_GROUP_ICON length does not match its image count.");
        var images = [];
        for (var index = 0; index < count; index++) {
            var at = offset + 6 + index * 14;
            var id = bytes.readUInt16LE(at + 12);
            var candidates = (_a = imagesById.get(id)) !== null && _a !== void 0 ? _a : [];
            var exact = candidates.find(function (resource) {
                return identityKey(resource.language) === identityKey(group.language);
            });
            // Indices are uint32 values and each needs at most ten decimal digits
            // plus a comma. Check the expanded candidate list before allocating it.
            ensureCapacity(302 + candidates.length * 11);
            var declaredBytes = bytes.readUInt32LE(at + 8);
            var image = {
                location: { offset: at, bytes: 14 },
                width: (_b = bytes[at]) !== null && _b !== void 0 ? _b : 0,
                height: (_c = bytes[at + 1]) !== null && _c !== void 0 ? _c : 0,
                color_count: (_d = bytes[at + 2]) !== null && _d !== void 0 ? _d : 0,
                reserved: (_e = bytes[at + 3]) !== null && _e !== void 0 ? _e : 0,
                planes: bytes.readUInt16LE(at + 4),
                bit_count: bytes.readUInt16LE(at + 6),
                declared_bytes: declaredBytes,
                resource_id: id,
                candidate_resource_indices: candidates.map(function (_a) {
                    var index = _a.index;
                    return index;
                }),
                same_language_resource_index: (_f = exact === null || exact === void 0 ? void 0 : exact.index) !== null && _f !== void 0 ? _f : null,
                size_matches: exact === undefined
                    ? null
                    : exact.payload.location.bytes === declaredBytes,
            };
            account(image);
            images.push(image);
        }
        account({ resource_index: group.index, images: [] });
        return { resource_index: group.index, images: images };
    });
};
