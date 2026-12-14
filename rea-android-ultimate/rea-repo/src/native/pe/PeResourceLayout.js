"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readPeResourceLayout = exports.requirePeRange = exports.peFailure = void 0;
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var peFailure = function (message) {
    throw new ArtifactReader_js_1.ArtifactReaderFailure("format", message);
};
exports.peFailure = peFailure;
var requirePeRange = function (bytes, offset, length) {
    if (!Number.isSafeInteger(offset) ||
        !Number.isSafeInteger(length) ||
        offset < 0 ||
        length < 0 ||
        offset > bytes.length - length)
        (0, exports.peFailure)("PE range ".concat(String(offset), " + ").concat(String(length), " leaves the artifact."));
};
exports.requirePeRange = requirePeRange;
// RVA ownership follows the declared virtual extent. Raw size describes
// initialized file bytes and can include file-alignment padding; loaders may
// map page-rounded tails, but those bytes are outside the declared section.
var virtualExtent = function (section) {
    return section.virtualSize === 0 ? section.size : section.virtualSize;
};
// Intersection normalized with those ownership rules: a section without
// virtual extent owns no byte and never conflicts, while an empty resource
// owns exactly its start point, so a positive-extent section starting there
// conflicts with header-backed ownership of the same RVA.
var intersectsResource = function (section, rva, size) {
    var extent = virtualExtent(section);
    return (extent > 0 &&
        section.rva < rva + Math.max(size, 1) &&
        rva < section.rva + extent);
};
/** Header admission and unambiguous file-backed RVA mapping, independent of section names. */
var readPeResourceLayout = function (bytes) {
    (0, exports.requirePeRange)(bytes, 0, 64);
    if (bytes.readUInt16LE(0) !== 0x5a4d)
        (0, exports.peFailure)("Expected an MZ PE image.");
    var pe = bytes.readUInt32LE(60);
    (0, exports.requirePeRange)(bytes, pe, 24);
    if (bytes.readUInt32LE(pe) !== 0x4550)
        (0, exports.peFailure)("Expected a PE signature.");
    var sectionCount = bytes.readUInt16LE(pe + 6);
    var optionalSize = bytes.readUInt16LE(pe + 20);
    var optional = pe + 24;
    (0, exports.requirePeRange)(bytes, optional, optionalSize);
    if (optionalSize < 64)
        (0, exports.peFailure)("Truncated PE optional header.");
    var magic = bytes.readUInt16LE(optional);
    if (magic !== 0x10b && magic !== 0x20b)
        (0, exports.peFailure)("Unsupported PE optional header magic.");
    var countAt = magic === 0x10b ? 92 : 108;
    var directoriesAt = countAt + 4;
    if (optionalSize < directoriesAt)
        (0, exports.peFailure)("Truncated PE data directory count.");
    var directoryCount = bytes.readUInt32LE(optional + countAt);
    if (directoryCount > Math.floor((optionalSize - directoriesAt) / 8))
        (0, exports.peFailure)("PE directory count exceeds its optional header.");
    var headerSize = bytes.readUInt32LE(optional + 60);
    var table = optional + optionalSize;
    (0, exports.requirePeRange)(bytes, table, sectionCount * 40);
    if (headerSize < table + sectionCount * 40 || headerSize > bytes.length)
        (0, exports.peFailure)("Invalid PE SizeOfHeaders.");
    var sections = [];
    for (var index = 0; index < sectionCount; index++) {
        var at = table + index * 40;
        var section = {
            rva: bytes.readUInt32LE(at + 12),
            virtualSize: bytes.readUInt32LE(at + 8),
            offset: bytes.readUInt32LE(at + 20),
            size: bytes.readUInt32LE(at + 16),
        };
        if (section.rva + virtualExtent(section) > 0x100000000)
            (0, exports.peFailure)("PE section RVA range overflows.");
        if (section.size > 0) {
            (0, exports.requirePeRange)(bytes, section.offset, section.size);
            if (section.offset < headerSize)
                (0, exports.peFailure)("PE section raw bytes overlap headers.");
        }
        sections.push(section);
    }
    var backed = sections
        .filter(function (_a) {
        var size = _a.size;
        return size > 0;
    })
        .sort(function (left, right) { return left.offset - right.offset; });
    for (var index = 1; index < backed.length; index++) {
        var previous = backed[index - 1];
        var current = backed[index];
        if (previous !== undefined &&
            current !== undefined &&
            current.offset < previous.offset + previous.size)
            (0, exports.peFailure)("PE sections have overlapping raw file ranges.");
    }
    var map = function (rva, size) {
        if (rva + size > 0x100000000)
            (0, exports.peFailure)("Resource RVA range overflows.");
        var containing = sections.filter(function (section) {
            return rva >= section.rva && rva - section.rva < virtualExtent(section);
        });
        // An empty interval reads no bytes, so the Windows resource loader also
        // resolves it exactly at a section's virtual end. A section starting at
        // that RVA still owns it.
        var candidates = size === 0 && containing.length === 0
            ? sections.filter(function (section) {
                return virtualExtent(section) > 0 &&
                    rva - section.rva === virtualExtent(section);
            })
            : containing;
        if (rva < headerSize) {
            if (sections.some(function (section) { return intersectsResource(section, rva, size); }) ||
                size > headerSize - rva)
                (0, exports.peFailure)("Ambiguous resource header RVA mapping.");
            (0, exports.requirePeRange)(bytes, rva, size);
            return rva;
        }
        if (candidates.length !== 1)
            (0, exports.peFailure)("Resource RVA has missing or overlapping section mappings.");
        var section = candidates[0];
        if (section === undefined)
            return (0, exports.peFailure)("Missing resource section.");
        var within = rva - section.rva;
        if (size > virtualExtent(section) - within)
            (0, exports.peFailure)("Resource range leaves its section's virtual size.");
        if (within > section.size || size > section.size - within)
            (0, exports.peFailure)("Resource range is not entirely file-backed in one section.");
        // A second section with virtual extent inside the requested interval is
        // ambiguous too; a zero-extent section owns no byte there.
        if (sections.some(function (other) { return other !== section && intersectsResource(other, rva, size); }))
            (0, exports.peFailure)("Resource interval intersects overlapping virtual sections.");
        var offset = section.offset + within;
        (0, exports.requirePeRange)(bytes, offset, size);
        return offset;
    };
    var directoryAt = optional + directoriesAt + 16;
    var rva = directoryCount > 2 ? bytes.readUInt32LE(directoryAt) : 0;
    var size = directoryCount > 2 ? bytes.readUInt32LE(directoryAt + 4) : 0;
    if ((rva === 0) !== (size === 0))
        (0, exports.peFailure)("Inconsistent PE resource directory RVA/size.");
    return {
        format: magic === 0x10b ? "pe32" : "pe32-plus",
        machine: bytes.readUInt16LE(pe + 4),
        directoryAt: directoryAt,
        rva: rva,
        size: size,
        map: map,
    };
};
exports.readPeResourceLayout = readPeResourceLayout;
