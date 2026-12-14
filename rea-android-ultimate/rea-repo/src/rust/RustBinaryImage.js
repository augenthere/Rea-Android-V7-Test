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
Object.defineProperty(exports, "__esModule", { value: true });
exports.readRustBinaryImage = void 0;
var GoBinaryContainer_js_1 = require("../go/GoBinaryContainer.js");
var GoBinaryImage_js_1 = require("../go/GoBinaryImage.js");
var RustAuditableReader_js_1 = require("./RustAuditableReader.js");
var RUSTC_PREFIX = Buffer.from("/rustc/");
var HASH_BYTES = 40;
/** One toolchain normally leaves one hash; a small cap bounds retained output. */
var MAX_RUSTC_HASHES = 64;
/** Read dependency metadata from container sections without executing the image. */
var readRustBinaryImage = function (bytes) {
    var container = readContainer(bytes);
    var dependency = dependencySection(container.format, container.sections);
    return {
        format: container.format,
        architecture: container.architecture,
        bits: container.bits,
        byte_order: container.byte_order,
        auditable_metadata: dependency === null
            ? null
            : readDependency(bytes, container.format, dependency),
        rustc_commit: rustcCommit(bytes, container.sections),
    };
};
exports.readRustBinaryImage = readRustBinaryImage;
var readContainer = function (bytes) {
    try {
        return (0, GoBinaryImage_js_1.readGoBinaryContainer)(bytes);
    }
    catch (cause) {
        if (cause instanceof GoBinaryContainer_js_1.GoBinaryFormatFailure)
            throw new RustAuditableReader_js_1.RustAuditableFormatFailure(cause.kind, cause.message, {
                cause: cause,
            });
        if (cause instanceof GoBinaryContainer_js_1.GoBinaryResourceFailure)
            throw new RustAuditableReader_js_1.RustAuditableResourceFailure({
                resource: "memory",
                reported_limits: { maximum_bytes: cause.maximum_bytes },
            }, cause.message, {
                cause: cause,
            });
        throw cause;
    }
};
var dependencySection = function (format, sections) {
    var expected = format === "macho" ? "__DATA,.dep-v0" : ".dep-v0";
    var matches = sections.filter(function (section) { return section.name === expected; });
    if (matches.length > 1)
        throw new RustAuditableReader_js_1.RustAuditableFormatFailure("malformed", "Image contains more than one dependency section");
    var section = matches[0];
    if (section === undefined)
        return null;
    if (section.compressed)
        throw new RustAuditableReader_js_1.RustAuditableFormatFailure("unsupported", "Compressed dependency sections are unsupported");
    if (!section.file_backed)
        throw new RustAuditableReader_js_1.RustAuditableFormatFailure("malformed", "Dependency section is not file-backed");
    return section;
};
var readDependency = function (bytes, format, section) {
    return (0, RustAuditableReader_js_1.readAuditableSection)(format === "macho" ? "__DATA,.dep-v0" : ".dep-v0", section.offset, bytes.subarray(section.offset, section.offset + section.size));
};
var rustcCommit = function (bytes, sections) {
    var hashes = [];
    var seen = new Set();
    // Overlapping declared sections are scanned once, so total work stays
    // bounded by the file size however many sections reference a range.
    for (var _i = 0, _a = mergedReadOnlyRanges(sections); _i < _a.length; _i++) {
        var range = _a[_i];
        collectHashes(bytes, range, seen, hashes);
    }
    return hashes.length === 0 ? null : { evidence_kind: "inferred", hashes: hashes };
};
var mergedReadOnlyRanges = function (sections) {
    var ranges = sections
        .filter(function (section) { return section.read_only && section.size > 0; })
        .map(function (section) { return ({
        offset: section.offset,
        end: section.offset + section.size,
    }); })
        .sort(function (left, right) { return left.offset - right.offset; });
    var merged = [];
    for (var _i = 0, ranges_1 = ranges; _i < ranges_1.length; _i++) {
        var range = ranges_1[_i];
        var last = merged.at(-1);
        if (last !== undefined && range.offset <= last.end)
            last.end = Math.max(last.end, range.end);
        else
            merged.push(__assign({}, range));
    }
    return merged;
};
var collectHashes = function (bytes, range, seen, hashes) {
    var region = bytes.subarray(range.offset, range.end);
    var cursor = 0;
    while (cursor < region.length) {
        var at = region.indexOf(RUSTC_PREFIX, cursor);
        if (at < 0)
            return;
        var start = at + RUSTC_PREFIX.length;
        var hash = hashAt(region, start);
        if (hash !== null && !seen.has(hash)) {
            if (seen.size >= MAX_RUSTC_HASHES)
                throw new RustAuditableReader_js_1.RustAuditableResourceFailure({
                    resource: "capacity",
                    reported_limits: { maximum_rustc_hashes: MAX_RUSTC_HASHES },
                }, "Read-only data contains more than ".concat(MAX_RUSTC_HASHES, " distinct rustc commit paths."));
            seen.add(hash);
            hashes.push({ hash: hash, file_offset: range.offset + at });
        }
        cursor = at + 1;
    }
};
var hashAt = function (region, start) {
    var _a;
    var end = start + HASH_BYTES;
    if (end >= region.length || region[end] !== 0x2f)
        return null;
    for (var index = start; index < end; index += 1) {
        var byte = (_a = region[index]) !== null && _a !== void 0 ? _a : 0;
        var hex = (byte >= 0x30 && byte <= 0x39) || (byte >= 0x61 && byte <= 0x66);
        if (!hex)
            return null;
    }
    return region.toString("latin1", start, end);
};
