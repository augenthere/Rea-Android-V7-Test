"use strict";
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
exports.metadataRowOffset = exports.readManagedMetadataLayout = exports.METADATA_TABLE_NAMES = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var ManagedMetadataRowSizes_js_1 = require("./ManagedMetadataRowSizes.js");
exports.METADATA_TABLE_NAMES = [
    "Module",
    "TypeRef",
    "TypeDef",
    "FieldPtr",
    "Field",
    "MethodPtr",
    "MethodDef",
    "ParamPtr",
    "Param",
    "InterfaceImpl",
    "MemberRef",
    "Constant",
    "CustomAttribute",
    "FieldMarshal",
    "DeclSecurity",
    "ClassLayout",
    "FieldLayout",
    "StandAloneSig",
    "EventMap",
    "EventPtr",
    "Event",
    "PropertyMap",
    "PropertyPtr",
    "Property",
    "MethodSemantics",
    "MethodImpl",
    "ModuleRef",
    "TypeSpec",
    "ImplMap",
    "FieldRVA",
    "ENCLog",
    "ENCMap",
    "Assembly",
    "AssemblyProcessor",
    "AssemblyOS",
    "AssemblyRef",
    "AssemblyRefProcessor",
    "AssemblyRefOS",
    "File",
    "ExportedType",
    "ManifestResource",
    "NestedClass",
    "GenericParam",
    "MethodSpec",
    "GenericParamConstraint",
];
var CODED_INDEXES = {
    TypeDefOrRef: { bits: 2, tables: [2, 1, 27] },
    HasConstant: { bits: 2, tables: [4, 8, 23] },
    HasCustomAttribute: {
        bits: 5,
        tables: [
            6, 4, 1, 2, 8, 9, 10, 0, 14, 23, 20, 17, 26, 27, 32, 35, 38, 39, 40, 42,
            44, 43,
        ],
    },
    HasFieldMarshal: { bits: 1, tables: [4, 8] },
    HasDeclSecurity: { bits: 2, tables: [2, 6, 32] },
    MemberRefParent: { bits: 3, tables: [2, 1, 26, 6, 27] },
    HasSemantics: { bits: 1, tables: [20, 23] },
    MethodDefOrRef: { bits: 1, tables: [6, 10] },
    MemberForwarded: { bits: 1, tables: [4, 6] },
    Implementation: { bits: 2, tables: [38, 35, 39] },
    CustomAttributeType: { bits: 3, tables: [6, 10] },
    ResolutionScope: { bits: 2, tables: [0, 26, 35, 1] },
    TypeOrMethodDef: { bits: 1, tables: [2, 6] },
};
var SUPPORTED_TABLE_MASK = (1n << BigInt(exports.METADATA_TABLE_NAMES.length)) - 1n;
/** Check a range within `bytes`, which start at artifact file offset `base`. */
var requireRange = function (bytes, base, offset, length, scope) {
    if (!Number.isSafeInteger(offset) ||
        !Number.isSafeInteger(length) ||
        offset < 0 ||
        length < 0 ||
        offset > bytes.length - length)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-metadata-root", scope, "".concat(scope, " leaves the metadata byte range"), Number.isSafeInteger(base + offset) && offset >= 0 ? base + offset : null);
};
var align4 = function (value) { return Math.ceil(value / 4) * 4; };
/** Read within the metadata root; report failures at artifact file offsets. */
var readStreamName = function (bytes, rootOffset, offset) {
    var endLimit = Math.min(bytes.length, offset + 32);
    var end = offset;
    while (end < endLimit && bytes[end] !== 0)
        end += 1;
    if (end === endLimit)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-stream", "metadata.stream-name", "Metadata stream name is missing a bounded terminator", rootOffset + offset);
    var nameBytes = bytes.subarray(offset, end);
    if (nameBytes.some(function (byte) { return byte < 0x20 || byte > 0x7e; }))
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-stream", "metadata.stream-name", "Metadata stream name is not printable ASCII", rootOffset + offset);
    return {
        name: nameBytes.toString("ascii"),
        next: align4(end + 1),
    };
};
var streamByName = function (streams, names) {
    for (var _i = 0, names_1 = names; _i < names_1.length; _i++) {
        var name_1 = names_1[_i];
        var stream = streams.get(name_1);
        if (stream !== undefined)
            return stream;
    }
    return undefined;
};
var requireStream = function (streams, name) {
    var stream = streams.get(name);
    if (stream === undefined)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("missing-stream", "metadata.".concat(name), "Required metadata stream ".concat(name, " is absent"));
    return stream;
};
var codedSize = function (name, rowCounts) {
    var _a;
    var descriptor = CODED_INDEXES[name];
    var maximum = 0;
    for (var _i = 0, _b = descriptor.tables; _i < _b.length; _i++) {
        var table = _b[_i];
        maximum = Math.max(maximum, (_a = rowCounts[table]) !== null && _a !== void 0 ? _a : 0);
    }
    return maximum < Math.pow(2, (16 - descriptor.bits)) ? 2 : 4;
};
var tableSize = function (index, rows) { var _a; return ((_a = rows[index]) !== null && _a !== void 0 ? _a : 0) < 65536 ? 2 : 4; };
var readMetadataStreams = function (bytes, rootOffset, budget) {
    if (bytes.readUInt32LE(0) !== 1112167234)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-metadata-root", "metadata.signature", "CLI metadata signature is not BSJB", rootOffset);
    var versionLength = bytes.readUInt32LE(12);
    requireRange(bytes, rootOffset, 16, versionLength, "metadata.version");
    var versionBytes = bytes.subarray(16, 16 + versionLength);
    var zero = versionBytes.indexOf(0);
    var decodedVersionLength = zero < 0 ? versionBytes.length : zero;
    budget.reserveString(decodedVersionLength, rootOffset + 16);
    var version = versionBytes
        .subarray(0, decodedVersionLength)
        .toString("utf8");
    var cursor = align4(16 + versionLength);
    requireRange(bytes, rootOffset, cursor, 4, "metadata.stream-count");
    var streamCount = bytes.readUInt16LE(cursor + 2);
    if (streamCount === 0 || streamCount > 64)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-stream", "metadata.stream-count", "Metadata stream count is outside the admitted range", rootOffset + cursor + 2);
    cursor += 4;
    var streams = new Map();
    for (var index = 0; index < streamCount; index += 1) {
        requireRange(bytes, rootOffset, cursor, 8, "metadata.stream-header");
        var relativeOffset = bytes.readUInt32LE(cursor);
        var streamSize = bytes.readUInt32LE(cursor + 4);
        var named = readStreamName(bytes, rootOffset, cursor + 8);
        if (streams.has(named.name))
            throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-stream", "metadata.stream-header", "Duplicate metadata stream ".concat(named.name), rootOffset + cursor);
        requireRange(bytes, rootOffset, relativeOffset, streamSize, "metadata.".concat(named.name));
        streams.set(named.name, {
            name: named.name,
            offset: rootOffset + relativeOffset,
            size: streamSize,
        });
        cursor = named.next;
    }
    return { streams: streams, version: version };
};
var readTablesHeader = function (bytes, streams) {
    var _a;
    var tablesStream = streamByName(streams, ["#~", "#-"]);
    if (tablesStream === undefined)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("missing-stream", "metadata.tables", "Required metadata table stream #~ or #- is absent");
    var tableBytes = bytes.subarray(tablesStream.offset, tablesStream.offset + tablesStream.size);
    requireRange(tableBytes, tablesStream.offset, 0, 24, "metadata.tables-header");
    var heapSizes = (_a = tableBytes[6]) !== null && _a !== void 0 ? _a : 0;
    var heaps = {
        string: (heapSizes & 0x01) === 0 ? 2 : 4,
        guid: (heapSizes & 0x02) === 0 ? 2 : 4,
        blob: (heapSizes & 0x04) === 0 ? 2 : 4,
    };
    var valid = tableBytes.readBigUInt64LE(8);
    if ((valid & ~SUPPORTED_TABLE_MASK) !== 0n)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-tables", "metadata.valid-mask", "Metadata valid mask names unsupported tables outside the admitted ECMA-335 range", tablesStream.offset + 8);
    return { tableBytes: tableBytes, tablesOffset: tablesStream.offset, heaps: heaps, valid: valid };
};
var readRowCounts = function (tableBytes, tablesOffset, valid) {
    var rowCounts = Array(exports.METADATA_TABLE_NAMES.length).fill(0);
    var tableCursor = 24;
    for (var index = 0; index < exports.METADATA_TABLE_NAMES.length; index += 1) {
        if ((valid & (1n << BigInt(index))) === 0n)
            continue;
        requireRange(tableBytes, tablesOffset, tableCursor, 4, "metadata.table-row-count");
        var count = tableBytes.readUInt32LE(tableCursor);
        rowCounts[index] = count;
        tableCursor += 4;
    }
    return rowCounts;
};
var buildRowSizeContext = function (rowCounts, heaps) { return ({
    tableSize: function (index) { return tableSize(index, rowCounts); },
    codedSize: function (name) { return codedSize(name, rowCounts); },
    stringSize: heaps.string,
    guidSize: heaps.guid,
    blobSize: heaps.blob,
}); };
var buildMetadataTables = function (_a) {
    var _b, _c, _d;
    var tableBytes = _a.tableBytes, rowCounts = _a.rowCounts, heaps = _a.heaps, valid = _a.valid, tablesOffset = _a.tablesOffset;
    var tables = new Map();
    var context = buildRowSizeContext(rowCounts, heaps);
    var tableCursor = 24;
    for (var index = 0; index < exports.METADATA_TABLE_NAMES.length; index += 1) {
        if ((valid & (1n << BigInt(index))) === 0n)
            continue;
        tableCursor += 4;
    }
    // CLR readers honor an optional extra-data word after the row counts.
    // Its value is opaque; it is not a length or part of the first table row.
    if ((((_b = tableBytes[6]) !== null && _b !== void 0 ? _b : 0) & 0x40) !== 0) {
        if (tableCursor > tableBytes.length - 4)
            throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-metadata-root", "metadata.tables-extra-data", "Metadata tables extra-data word is truncated", tablesOffset + tableCursor);
        tableCursor += 4;
    }
    for (var index = 0; index < exports.METADATA_TABLE_NAMES.length; index += 1) {
        var count = (_c = rowCounts[index]) !== null && _c !== void 0 ? _c : 0;
        if ((valid & (1n << BigInt(index))) === 0n)
            continue;
        var sizeOfRow = (0, ManagedMetadataRowSizes_js_1.computeRowSize)(index, context);
        var byteLength = count * sizeOfRow;
        if (!Number.isSafeInteger(byteLength))
            throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-tables", "metadata.tables", "Metadata table byte size overflowed", tablesOffset + tableCursor);
        requireRange(tableBytes, tablesOffset, tableCursor, byteLength, "metadata.table-data");
        tables.set(index, {
            index: index,
            name: (_d = exports.METADATA_TABLE_NAMES[index]) !== null && _d !== void 0 ? _d : "Table".concat(String(index)),
            rowCount: count,
            rowSize: sizeOfRow,
            offset: tablesOffset + tableCursor,
        });
        tableCursor += byteLength;
    }
    return tables;
};
/** Parse ECMA-335 stream and table layout with checked byte extents. */
var readManagedMetadataLayout = function (artifact, rootOffset, size) {
    var _a;
    if (size < 20 || rootOffset < 0 || rootOffset > artifact.length - size)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-metadata-root", "metadata.root", "CLI metadata directory leaves the artifact byte range", rootOffset);
    var bytes = artifact.subarray(rootOffset, rootOffset + size);
    var budget = new ManagedDecodeBudget_js_1.ManagedDecodeBudget();
    var _b = readMetadataStreams(bytes, rootOffset, budget), streams = _b.streams, version = _b.version;
    var _c = readTablesHeader(artifact, streams), tableBytes = _c.tableBytes, tablesOffset = _c.tablesOffset, heaps = _c.heaps, valid = _c.valid;
    var rowCounts = readRowCounts(tableBytes, tablesOffset, valid);
    var tables = buildMetadataTables({
        tableBytes: tableBytes,
        rowCounts: rowCounts,
        heaps: heaps,
        valid: valid,
        tablesOffset: tablesOffset,
    });
    var layout = {
        rootOffset: rootOffset,
        size: size,
        version: version,
        streamNames: __spreadArray([], streams.keys(), true).sort(),
        strings: requireStream(streams, "#Strings"),
        guid: requireStream(streams, "#GUID"),
        blob: requireStream(streams, "#Blob"),
        userStrings: (_a = streams.get("#US")) !== null && _a !== void 0 ? _a : null,
        tables: tables,
        rowCounts: rowCounts,
        stringIndexSize: heaps.string,
        guidIndexSize: heaps.guid,
        blobIndexSize: heaps.blob,
        table: function (index) { return tables.get(index); },
        tableIndexSize: function (index) { return tableSize(index, rowCounts); },
        codedIndexSize: function (name) { return codedSize(name, rowCounts); },
    };
    (0, ManagedDecodeBudget_js_1.attachManagedDecodeBudget)(layout, budget);
    return layout;
};
exports.readManagedMetadataLayout = readManagedMetadataLayout;
/** Resolve a one-based metadata row to its exact file offset. */
var metadataRowOffset = function (layout, table, row) {
    var _a;
    var descriptor = layout.table(table);
    if (descriptor === undefined || row < 1 || row > descriptor.rowCount)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", "metadata.".concat((_a = exports.METADATA_TABLE_NAMES[table]) !== null && _a !== void 0 ? _a : String(table)), "Metadata row ".concat(String(row), " is outside its table"));
    return descriptor.offset + (row - 1) * descriptor.rowSize;
};
exports.metadataRowOffset = metadataRowOffset;
