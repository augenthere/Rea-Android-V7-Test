"use strict";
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
var _MetadataRowCursor_offset;
Object.defineProperty(exports, "__esModule", { value: true });
exports.metadataCodedTokenInvalidReason = exports.metadataCodedToken = exports.metadataRowCursor = exports.sha256Bytes = exports.metadataToken = exports.readMetadataGuid = exports.readMetadataUserString = exports.readMetadataBlob = exports.readMetadataString = exports.MetadataRowCursor = void 0;
var node_crypto_1 = require("node:crypto");
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedMetadataLayout_js_1 = require("./ManagedMetadataLayout.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
/** Cursor for checked fixed-width metadata row decoding. */
var MetadataRowCursor = /** @class */ (function () {
    function MetadataRowCursor(bytes, start, end, scope) {
        this.bytes = bytes;
        this.start = start;
        this.end = end;
        this.scope = scope;
        _MetadataRowCursor_offset.set(this, void 0);
        __classPrivateFieldSet(this, _MetadataRowCursor_offset, start, "f");
    }
    Object.defineProperty(MetadataRowCursor.prototype, "offset", {
        get: function () {
            return __classPrivateFieldGet(this, _MetadataRowCursor_offset, "f");
        },
        enumerable: false,
        configurable: true
    });
    MetadataRowCursor.prototype.readUInt16 = function () {
        this.require(2);
        var value = this.bytes.readUInt16LE(__classPrivateFieldGet(this, _MetadataRowCursor_offset, "f"));
        __classPrivateFieldSet(this, _MetadataRowCursor_offset, __classPrivateFieldGet(this, _MetadataRowCursor_offset, "f") + 2, "f");
        return value;
    };
    MetadataRowCursor.prototype.readUInt32 = function () {
        this.require(4);
        var value = this.bytes.readUInt32LE(__classPrivateFieldGet(this, _MetadataRowCursor_offset, "f"));
        __classPrivateFieldSet(this, _MetadataRowCursor_offset, __classPrivateFieldGet(this, _MetadataRowCursor_offset, "f") + 4, "f");
        return value;
    };
    MetadataRowCursor.prototype.readIndex = function (size) {
        return size === 2 ? this.readUInt16() : this.readUInt32();
    };
    MetadataRowCursor.prototype.require = function (length) {
        if (__classPrivateFieldGet(this, _MetadataRowCursor_offset, "f") < this.start || __classPrivateFieldGet(this, _MetadataRowCursor_offset, "f") > this.end - length)
            throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", this.scope, "".concat(this.scope, " row ended before all declared columns"), __classPrivateFieldGet(this, _MetadataRowCursor_offset, "f"));
    };
    return MetadataRowCursor;
}());
exports.MetadataRowCursor = MetadataRowCursor;
_MetadataRowCursor_offset = new WeakMap();
// Issue code and label for the heap item a compressed length prefixes.
var PREFIXED_ITEMS = {
    blob: { code: "invalid-blob", label: "Metadata blob" },
    userString: { code: "invalid-string", label: "User string" },
};
var compressedLength = function (bytes, offset, scope, item) {
    var _a, _b, _c, _d, _e;
    var _f = PREFIXED_ITEMS[item], code = _f.code, label = _f.label;
    var requirePrefix = function (size) {
        if (offset < 0 || offset > bytes.length - size)
            throw (0, ManagedReaderFailure_js_1.managedFailure)(code, scope, "".concat(label, " length prefix leaves the artifact byte range"), offset >= 0 ? offset : null);
    };
    requirePrefix(1);
    var first = (_a = bytes[offset]) !== null && _a !== void 0 ? _a : 0;
    if ((first & 0x80) === 0)
        return { length: first, prefix: 1, minimal: true };
    if ((first & 0xc0) === 0x80) {
        requirePrefix(2);
        var length_1 = ((first & 0x3f) << 8) | ((_b = bytes[offset + 1]) !== null && _b !== void 0 ? _b : 0);
        return { length: length_1, prefix: 2, minimal: length_1 >= 0x80 };
    }
    if ((first & 0xe0) === 0xc0) {
        requirePrefix(4);
        var length_2 = (first & 0x1f) * 16777216 +
            ((_c = bytes[offset + 1]) !== null && _c !== void 0 ? _c : 0) * 65536 +
            ((_d = bytes[offset + 2]) !== null && _d !== void 0 ? _d : 0) * 0x0100 +
            ((_e = bytes[offset + 3]) !== null && _e !== void 0 ? _e : 0);
        return { length: length_2, prefix: 4, minimal: length_2 >= 0x4000 };
    }
    throw (0, ManagedReaderFailure_js_1.managedFailure)(code, scope, "".concat(label, " uses a reserved compressed-length prefix"), offset);
};
/** Read one UTF-8 value from #Strings within its PE/CLI stream extent. */
var readMetadataString = function (bytes, layout, index, heapExtent) {
    if (index === 0)
        return "";
    if (index < 0 || index >= layout.strings.size)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-heap-index", "metadata.#Strings", "String heap index is outside #Strings", layout.strings.offset + Math.max(index, 0));
    var start = layout.strings.offset + index;
    var cached = (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).cachedString(index);
    if (cached !== undefined && cached.encodedBytes <= heapExtent) {
        (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserveString(cached.encodedBytes, start);
        return cached.value;
    }
    var maximum = Math.min(layout.strings.offset + layout.strings.size, start + heapExtent + 1);
    var end = start;
    while (end < maximum && bytes[end] !== 0)
        end += 1;
    if (end === maximum)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-string", "metadata.#Strings", "String heap item has no terminator within #Strings", start);
    (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserveString(end - start, start);
    try {
        var value = new TextDecoder("utf-8", {
            fatal: true,
            ignoreBOM: true,
        }).decode(bytes.subarray(start, end));
        (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).cacheString(index, value, end - start);
        return value;
    }
    catch (cause) {
        void cause;
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-string", "metadata.#Strings", "String heap item is not valid UTF-8", start);
    }
};
exports.readMetadataString = readMetadataString;
/** Read one #Blob item while validating its encoded extent against the heap. */
var readMetadataBlob = function (bytes, layout, index, heapExtent) {
    if (index === 0)
        return Buffer.alloc(0);
    if (index < 0 || index >= layout.blob.size)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-heap-index", "metadata.#Blob", "Blob heap index is outside #Blob", layout.blob.offset + Math.max(index, 0));
    var start = layout.blob.offset + index;
    var decoded = compressedLength(bytes, start, "metadata.#Blob", "blob");
    if (decoded.length > heapExtent)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-blob", "metadata.#Blob", "Blob length exceeds the admitted heap extent", start);
    var content = start + decoded.prefix;
    if (content > layout.blob.offset + layout.blob.size - decoded.length)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-blob", "metadata.#Blob", "Blob heap item leaves #Blob", start);
    return bytes.subarray(content, content + decoded.length);
};
exports.readMetadataBlob = readMetadataBlob;
/**
 * Read the #US literal named by a `0x70` user-string token: a compressed byte
 * length, UTF-16LE code units, then one ECMA-335 terminal flag byte. Code units
 * are kept as stored, including unpaired surrogates. `parseUserStrings` owns
 * which `ldstr` operands are user-string tokens.
 */
var readMetadataUserString = function (bytes, layout, token) {
    var heap = layout.userStrings;
    var scope = "metadata.#US:".concat(token);
    if (heap === null)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("missing-stream", scope, "ldstr references #US, but the metadata has no #US stream");
    var index = Number.parseInt(token.slice(4), 16);
    if (index >= heap.size)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-heap-index", scope, "ldstr operand does not name an item inside #US", heap.offset + index);
    var start = heap.offset + index;
    var decoded = compressedLength(bytes, start, scope, "userString");
    var content = start + decoded.prefix;
    if (content > heap.offset + heap.size - decoded.length)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-string", scope, "User string leaves #US", start);
    var budget = (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout);
    // A wider length prefix than the value needs still reads unambiguously, so
    // it is reported like the flag rather than discarding the literal. It is
    // admitted only on paths that return the literal, so a fatal item leaves
    // no budget behind.
    var conformance = function () {
        if (decoded.minimal)
            return [];
        budget.reserve(512, start);
        return [
            {
                code: "invalid-string",
                scope: scope,
                offset: start,
                detail: "User string length ".concat(String(decoded.length), " uses a ").concat(String(decoded.prefix), "-byte prefix wider than ECMA-335 II.23.2 assigns; readable UTF-16 is preserved and runtime acceptance is not assessed"),
            },
        ];
    };
    // ECMA-335 II.24.2.4: offset 0 is the heap's empty entry, a zero length
    // with no terminal flag byte; every other item carries the flag.
    if (index === 0) {
        if (decoded.length === 0)
            return { offset: start, value: "", issues: conformance() };
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-string", scope, "#US offset 0 is the reserved empty entry, but it encodes ".concat(String(decoded.length), " byte(s)"), start);
    }
    if (decoded.length % 2 !== 1)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-string", scope, "User string length is not UTF-16 code units plus one terminal flag byte", start);
    var units = (decoded.length - 1) / 2;
    // Admit the literal before scanning it: JSON spends at most six bytes per
    // UTF-16 code unit.
    budget.reserveString(units, start);
    // Check the serialized flag independently of literal decoding. A difference
    // from ECMA-335 is observable metadata, not proof of runtime rejection.
    var expectedFlag = 0;
    for (var unitIndex = 0; unitIndex < units; unitIndex++) {
        var unit = bytes.readUInt16LE(content + unitIndex * 2);
        if (unit > 0xff ||
            (unit >= 0x01 && unit <= 0x08) ||
            (unit >= 0x0e && unit <= 0x1f) ||
            unit === 0x27 ||
            unit === 0x2d ||
            unit === 0x7f) {
            expectedFlag = 1;
            break;
        }
    }
    var flagOffset = content + units * 2;
    var actualFlag = bytes[flagOffset];
    var issues = conformance();
    if (actualFlag !== expectedFlag) {
        budget.reserve(512, flagOffset);
        issues.push({
            code: "invalid-string",
            scope: scope,
            offset: flagOffset,
            detail: "User string terminal flag ".concat(String(actualFlag), " differs from ECMA-335 II.24.2.4 value ").concat(String(expectedFlag), "; readable UTF-16 is preserved and runtime acceptance is not assessed"),
        });
    }
    return {
        offset: start,
        value: bytes.subarray(content, flagOffset).toString("utf16le"),
        issues: issues,
    };
};
exports.readMetadataUserString = readMetadataUserString;
/** Read one conventional GUID value from the one-based #GUID heap. */
var readMetadataGuid = function (bytes, layout, index) {
    if (index === 0)
        return null;
    var relative = (index - 1) * 16;
    if (relative < 0 || relative > layout.guid.size - 16)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-guid", "metadata.#GUID", "GUID heap index is outside #GUID", layout.guid.offset + Math.max(relative, 0));
    var offset = layout.guid.offset + relative;
    var part1 = bytes.readUInt32LE(offset).toString(16).padStart(8, "0");
    var part2 = bytes
        .readUInt16LE(offset + 4)
        .toString(16)
        .padStart(4, "0");
    var part3 = bytes
        .readUInt16LE(offset + 6)
        .toString(16)
        .padStart(4, "0");
    var part4 = bytes.subarray(offset + 8, offset + 10).toString("hex");
    var part5 = bytes.subarray(offset + 10, offset + 16).toString("hex");
    return "".concat(part1, "-").concat(part2, "-").concat(part3, "-").concat(part4, "-").concat(part5);
};
exports.readMetadataGuid = readMetadataGuid;
/** Format one metadata table/row pair as an exact build-local token. */
var metadataToken = function (table, row) {
    return "0x".concat((table * 16777216 + row).toString(16).padStart(8, "0"));
};
exports.metadataToken = metadataToken;
/** Hash bytes without exposing their contents. */
var sha256Bytes = function (bytes) {
    return (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
};
exports.sha256Bytes = sha256Bytes;
/** Create a cursor bounded to one admitted metadata table row. */
var metadataRowCursor = function (bytes, layout, table, row) {
    var descriptor = layout.table(table);
    var start = (0, ManagedMetadataLayout_js_1.metadataRowOffset)(layout, table, row);
    if (descriptor === undefined)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", "metadata.".concat(String(table)), "Metadata table is absent", start);
    // Temporary cursors may revisit a row while resolving owners or references.
    // Bind fixed retained bookkeeping to that row's identity, not each lookup.
    (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserveRow(table, row, start);
    return new MetadataRowCursor(bytes, start, start + descriptor.rowSize, "metadata.".concat(descriptor.name));
};
exports.metadataRowCursor = metadataRowCursor;
/** Decode a metadata coded index without signed 32-bit coercion. */
var metadataCodedToken = function (raw, bits, tables, rowCounts) {
    var _a;
    if (raw === 0)
        return null;
    var tag = raw & (Math.pow(2, bits) - 1);
    var row = Math.floor(raw / Math.pow(2, bits));
    var table = tables[tag];
    return table === undefined || row === 0 || row > ((_a = rowCounts[table]) !== null && _a !== void 0 ? _a : 0)
        ? null
        : (0, exports.metadataToken)(table, row);
};
exports.metadataCodedToken = metadataCodedToken;
/** Explain why a non-null coded index cannot name an admitted metadata row. */
var metadataCodedTokenInvalidReason = function (raw, bits, tables, rowCounts) {
    var _a;
    if (raw === 0)
        return null;
    var tag = raw & (Math.pow(2, bits) - 1);
    var row = Math.floor(raw / Math.pow(2, bits));
    var table = tables[tag];
    if (table === undefined)
        return "coded index tag ".concat(tag, " is not defined");
    if (row === 0)
        return "coded index selects row zero in table ".concat(table);
    var count = (_a = rowCounts[table]) !== null && _a !== void 0 ? _a : 0;
    return row > count
        ? "coded index selects row ".concat(row, " in table ").concat(table, ", which has ").concat(count, " rows")
        : null;
};
exports.metadataCodedTokenInvalidReason = metadataCodedTokenInvalidReason;
