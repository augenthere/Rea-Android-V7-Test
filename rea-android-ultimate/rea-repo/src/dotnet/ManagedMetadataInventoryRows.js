"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readResource = exports.readCustomAttribute = exports.readAssemblyReference = exports.readAssembly = exports.readModule = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedMemberOwnership_js_1 = require("./ManagedMemberOwnership.js");
var ManagedMetadataLayout_js_1 = require("./ManagedMetadataLayout.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var HAS_CUSTOM_ATTRIBUTE_TABLES = [
    6, 4, 1, 2, 8, 9, 10, 0, 14, 23, 20, 17, 26, 27, 32, 35, 38, 39, 40, 42, 44,
    43,
];
var CUSTOM_ATTRIBUTE_TYPE_TABLES = [undefined, undefined, 6, 10];
var publicKeyIdentity = function (bytes, kind, layout) { return ({
    kind: bytes.length === 0 ? "none" : kind,
    byte_length: bytes.length,
    sha256: bytes.length === 0
        ? null
        : (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).digest(bytes, "sha256"),
    token: bytes.length === 0
        ? null
        : kind === "public-key"
            ? Buffer.from((0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).digest(bytes, "sha1"), "hex")
                .subarray(-8)
                .reverse()
                .toString("hex")
            : bytes.length === 8
                ? bytes.toString("hex")
                : null,
}); };
var readModule = function (bytes, layout, heapExtent) {
    var table = layout.table(0);
    if (table === undefined || table.rowCount === 0)
        return null;
    var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 0, 1);
    var generation = cursor.readUInt16();
    var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent);
    var mvid = (0, ManagedMetadataHeaps_js_1.readMetadataGuid)(bytes, layout, cursor.readIndex(layout.guidIndexSize));
    var encId = (0, ManagedMetadataHeaps_js_1.readMetadataGuid)(bytes, layout, cursor.readIndex(layout.guidIndexSize));
    var encBaseId = (0, ManagedMetadataHeaps_js_1.readMetadataGuid)(bytes, layout, cursor.readIndex(layout.guidIndexSize));
    return {
        name: name,
        generation: generation,
        mvid: mvid,
        enc_id: encId,
        enc_base_id: encBaseId,
        token: (0, ManagedMetadataHeaps_js_1.metadataToken)(0, 1),
        row_offset: table.offset,
    };
};
exports.readModule = readModule;
var readAssembly = function (bytes, layout, heapExtent) {
    var table = layout.table(32);
    if (table === undefined || table.rowCount === 0)
        return null;
    var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 32, 1);
    var hashAlgorithm = cursor.readUInt32();
    var version = [
        cursor.readUInt16(),
        cursor.readUInt16(),
        cursor.readUInt16(),
        cursor.readUInt16(),
    ].join(".");
    var flags = cursor.readUInt32();
    var key = (0, ManagedMetadataHeaps_js_1.readMetadataBlob)(bytes, layout, cursor.readIndex(layout.blobIndexSize), heapExtent);
    var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent);
    var culture = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent);
    return {
        name: name,
        version: version,
        culture: culture.length === 0 ? null : culture,
        flags: flags,
        hash_algorithm: hashAlgorithm,
        public_key: publicKeyIdentity(key, (flags & 1) === 0 ? "public-key-token" : "public-key", layout),
        token: (0, ManagedMetadataHeaps_js_1.metadataToken)(32, 1),
        row_offset: table.offset,
    };
};
exports.readAssembly = readAssembly;
var readAssemblyReference = function (bytes, layout, row, heapExtent) {
    var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 35, row);
    var version = [
        cursor.readUInt16(),
        cursor.readUInt16(),
        cursor.readUInt16(),
        cursor.readUInt16(),
    ].join(".");
    var flags = cursor.readUInt32();
    var keyOrToken = (0, ManagedMetadataHeaps_js_1.readMetadataBlob)(bytes, layout, cursor.readIndex(layout.blobIndexSize), heapExtent);
    var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent);
    var culture = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent);
    var hashValue = (0, ManagedMetadataHeaps_js_1.readMetadataBlob)(bytes, layout, cursor.readIndex(layout.blobIndexSize), heapExtent);
    return {
        name: name,
        version: version,
        culture: culture.length === 0 ? null : culture,
        flags: flags,
        public_key_or_token: publicKeyIdentity(keyOrToken, (flags & 1) === 0 ? "public-key-token" : "public-key", layout),
        hash_value_sha256: hashValue.length === 0
            ? null
            : (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).digest(hashValue, "sha256"),
        hash_value_length: hashValue.length,
        token: (0, ManagedMetadataHeaps_js_1.metadataToken)(35, row),
        row_offset: (0, ManagedMetadataLayout_js_1.metadataRowOffset)(layout, 35, row),
    };
};
exports.readAssemblyReference = readAssemblyReference;
var readTypeName = function (_a) {
    var bytes = _a.bytes, layout = _a.layout, table = _a.table, row = _a.row, heapExtent = _a.heapExtent;
    var descriptor = layout.table(table);
    if (descriptor === undefined || row < 1 || row > descriptor.rowCount)
        return null;
    var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, table, row);
    if (table === 1)
        cursor.readIndex(layout.codedIndexSize("ResolutionScope"));
    else
        cursor.readUInt32();
    var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent);
    var namespace = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent);
    return namespace.length === 0 ? name : "".concat(namespace, ".").concat(name);
};
var declaringTypeForMethod = function (bytes, layout, methodRow, heapExtent, memberLists) {
    var owner = (0, ManagedMemberOwnership_js_1.memberDeclaringTypeRowLookup)(bytes, layout, 6, memberLists)(methodRow);
    if (owner === 0)
        return null;
    return readTypeName({ bytes: bytes, layout: layout, table: 2, row: owner, heapExtent: heapExtent });
};
var attributeTypeName = function (bytes, layout, rawType, heapExtent, memberLists) {
    var tag = rawType & 7;
    var row = Math.floor(rawType / 8);
    if (row === 0)
        return null;
    if (tag === 2)
        return declaringTypeForMethod(bytes, layout, row, heapExtent, memberLists);
    if (tag !== 3)
        return null;
    var memberRefs = layout.table(10);
    if (memberRefs === undefined || row > memberRefs.rowCount)
        return null;
    var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 10, row);
    var parent = cursor.readIndex(layout.codedIndexSize("MemberRefParent"));
    var parentTag = parent & 7;
    var parentRow = Math.floor(parent / 8);
    if (parentTag === 0)
        return readTypeName({
            bytes: bytes,
            layout: layout,
            table: 2,
            row: parentRow,
            heapExtent: heapExtent,
        });
    if (parentTag === 1)
        return readTypeName({
            bytes: bytes,
            layout: layout,
            table: 1,
            row: parentRow,
            heapExtent: heapExtent,
        });
    if (parentTag === 3)
        return declaringTypeForMethod(bytes, layout, parentRow, heapExtent, memberLists);
    return null;
};
var decodeCompressedLength = function (blob, offset) {
    var _a, _b, _c, _d;
    var first = blob[offset];
    if (first === undefined)
        return undefined;
    if ((first & 0x80) === 0)
        return { length: first, prefix: 1 };
    if ((first & 0xc0) === 0x80 && blob[offset + 1] !== undefined)
        return {
            length: ((first & 0x3f) << 8) | ((_a = blob[offset + 1]) !== null && _a !== void 0 ? _a : 0),
            prefix: 2,
        };
    if ((first & 0xe0) === 0xc0 &&
        blob[offset + 1] !== undefined &&
        blob[offset + 2] !== undefined &&
        blob[offset + 3] !== undefined)
        return {
            length: (first & 0x1f) * 16777216 +
                ((_b = blob[offset + 1]) !== null && _b !== void 0 ? _b : 0) * 65536 +
                ((_c = blob[offset + 2]) !== null && _c !== void 0 ? _c : 0) * 0x0100 +
                ((_d = blob[offset + 3]) !== null && _d !== void 0 ? _d : 0),
            prefix: 4,
        };
    return undefined;
};
var decodeFixedString = function (blob, layout) {
    if (blob.length < 3 || blob.readUInt16LE(0) !== 1 || blob[2] === 0xff)
        return null;
    var length = decodeCompressedLength(blob, 2);
    if (length === undefined)
        return null;
    var start = 2 + length.prefix;
    if (start > blob.length - length.length)
        return null;
    (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserveString(length.length, layout.blob.offset);
    try {
        return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(blob.subarray(start, start + length.length));
    }
    catch (cause) {
        // Invalid UTF-8 blobs decode as null.
        void cause;
        return null;
    }
};
var readCustomAttribute = function (bytes, layout, row, heapExtent, issues, memberLists) {
    var _a;
    var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 12, row);
    var parentRaw = cursor.readIndex(layout.codedIndexSize("HasCustomAttribute"));
    var typeOffset = cursor.offset;
    var typeRaw = cursor.readIndex(layout.codedIndexSize("CustomAttributeType"));
    var value = (0, ManagedMetadataHeaps_js_1.readMetadataBlob)(bytes, layout, cursor.readIndex(layout.blobIndexSize), heapExtent);
    var parent = (0, ManagedMetadataHeaps_js_1.metadataCodedToken)(parentRaw, 5, HAS_CUSTOM_ATTRIBUTE_TABLES, layout.rowCounts);
    if (parent === null) {
        var parentReason = (0, ManagedMetadataHeaps_js_1.metadataCodedTokenInvalidReason)(parentRaw, 5, HAS_CUSTOM_ATTRIBUTE_TABLES, layout.rowCounts);
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", "metadata.CustomAttribute:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(12, row)), "CustomAttribute parent coded index 0x".concat(parentRaw.toString(16), " is invalid").concat(parentReason === null ? " because the required parent is null" : ": ".concat(parentReason)), cursor.start);
    }
    var constructor = (0, ManagedMetadataHeaps_js_1.metadataCodedToken)(typeRaw, 3, CUSTOM_ATTRIBUTE_TYPE_TABLES, layout.rowCounts);
    if (constructor === null) {
        var typeReason = (0, ManagedMetadataHeaps_js_1.metadataCodedTokenInvalidReason)(typeRaw, 3, CUSTOM_ATTRIBUTE_TYPE_TABLES, layout.rowCounts);
        issues.push({
            code: "invalid-row",
            scope: "metadata.CustomAttribute:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(12, row)),
            offset: typeOffset,
            detail: typeReason === null
                ? "CustomAttribute constructor coded index 0x0 is null, but Type must reference a MethodDef or MemberRef row"
                : "CustomAttribute constructor coded index 0x".concat(typeRaw.toString(16), " is invalid: ").concat(typeReason),
        });
    }
    var typeName = null;
    if (constructor !== null)
        typeName =
            (_a = (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
                return attributeTypeName(bytes, layout, typeRaw, heapExtent, memberLists);
            }, issues)) !== null && _a !== void 0 ? _a : null;
    return {
        parent_token: parent,
        constructor_token: constructor,
        type_name: typeName,
        value_length: value.length,
        value_sha256: (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).digest(value, "sha256"),
        decoded_fixed_string: typeName === "System.Runtime.Versioning.TargetFrameworkAttribute"
            ? decodeFixedString(value, layout)
            : null,
        token: (0, ManagedMetadataHeaps_js_1.metadataToken)(12, row),
        row_offset: cursor.start,
    };
};
exports.readCustomAttribute = readCustomAttribute;
var readResource = function (_a) {
    var _b;
    var bytes = _a.bytes, layout = _a.layout, row = _a.row, directory = _a.directory, issues = _a.issues;
    var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 40, row);
    var declaredOffset = cursor.readUInt32();
    var flags = cursor.readUInt32();
    var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), Math.max(layout.strings.size, layout.blob.size));
    var implementationOffset = cursor.offset;
    var implementationRaw = cursor.readIndex(layout.codedIndexSize("Implementation"));
    var implementationToken = (0, ManagedMetadataHeaps_js_1.metadataCodedToken)(implementationRaw, 2, [38, 35, 39], layout.rowCounts);
    var implementationReason = (0, ManagedMetadataHeaps_js_1.metadataCodedTokenInvalidReason)(implementationRaw, 2, [38, 35, 39], layout.rowCounts);
    if (implementationReason !== null)
        issues.push({
            code: "invalid-row",
            scope: "metadata.ManifestResource:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(40, row)),
            offset: implementationOffset,
            detail: "ManifestResource implementation coded index 0x".concat(implementationRaw.toString(16), " is invalid: ").concat(implementationReason),
        });
    var dataLength = null;
    var dataSha256 = null;
    if (implementationRaw === 0) {
        if (directory === null || declaredOffset > directory.size - 4) {
            issues.push({
                code: "invalid-resource",
                scope: "metadata.ManifestResource:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(40, row)),
                offset: (_b = directory === null || directory === void 0 ? void 0 : directory.offset) !== null && _b !== void 0 ? _b : null,
                detail: "Embedded resource offset leaves the CLI resources directory",
            });
        }
        else {
            var start = directory.offset + declaredOffset;
            dataLength = bytes.readUInt32LE(start);
            if (dataLength > directory.size - declaredOffset - 4) {
                issues.push({
                    code: "invalid-resource",
                    scope: "metadata.ManifestResource:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(40, row)),
                    offset: start,
                    detail: "Embedded resource length leaves the CLI resources directory",
                });
            }
            else {
                dataSha256 = (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).digest(bytes.subarray(start + 4, start + 4 + dataLength), "sha256");
            }
        }
    }
    return {
        name: name,
        flags: flags,
        visibility: (flags & 7) === 1 ? "public" : (flags & 7) === 2 ? "private" : "unknown",
        implementation_token: implementationToken,
        embedded: implementationRaw === 0,
        declared_offset: declaredOffset,
        data_length: dataLength,
        data_sha256: dataSha256,
        token: (0, ManagedMetadataHeaps_js_1.metadataToken)(40, row),
        row_offset: cursor.start,
    };
};
exports.readResource = readResource;
