"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.attestGhidraRawBinaryLoadImage = exports.attestGhidraDosComLoadImage = exports.attestGhidraDosLoadImage = void 0;
var node_crypto_1 = require("node:crypto");
var nativeLoadImage_js_1 = require("../domain/native/nativeLoadImage.js");
var dosMz_js_1 = require("../domain/dosMz.js");
var dosCom_js_1 = require("../domain/dosCom.js");
var result_js_1 = require("../domain/result.js");
var GhidraRawBinaryLanguage_js_1 = require("./GhidraRawBinaryLanguage.js");
var sha256 = function (bytes) {
    return (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
};
var address = function (offset) { return "0x".concat(offset.toString(16)); };
var limitations = [
    "Verification covers original/modified FileBytes, every initialized target-backed header/module mapping, relocation records and the external entry point. Mapping ends are inclusive.",
    "Appended overlay bytes are identified by file extent and included in FileBytes identity; they must not be mapped as initialized header/module memory. Uninitialized allocations are reported but their contents and DOS runtime behavior are not verified.",
    "The fixed load segment 0x1000 describes Ghidra's analysis image, not a running DOS process. Verified import does not establish original source ownership or recovered program behavior.",
    "A mismatching memory digest identifies the reported source range; it does not locate the first differing byte inside that range.",
];
/** Verify measured MZ import state against the session's immutable snapshot. */
var attestGhidraDosLoadImage = function (bytes, targetSha256, observations) {
    var _a, _b, _c;
    if (sha256(bytes) !== targetSha256)
        return (0, result_js_1.err)("Ghidra load-image snapshot digest does not match the admitted target");
    var parsed = (0, dosMz_js_1.parseDosMzHeader)(bytes);
    if (!parsed.ok)
        return parsed;
    var header = parsed.value;
    var loadSegment = 0x1000;
    var modified = Buffer.from(bytes);
    var expectedRelocations = [];
    for (var index = 0; index < header.relocationCount; index += 1) {
        var table = header.relocationTableOffset + index * 4;
        var offset = bytes.readUInt16LE(table);
        var segment = bytes.readUInt16LE(table + 2);
        var fileOffset = header.headerBytes + segment * 16 + offset;
        var original = modified
            .subarray(fileOffset, fileOffset + 2)
            .toString("hex");
        var relocated = (modified.readUInt16LE(fileOffset) + loadSegment) & 0xffff;
        modified.writeUInt16LE(relocated, fileOffset);
        expectedRelocations.push({
            address: address(loadSegment * 16 + segment * 16 + offset),
            segment: (loadSegment + segment) & 0xffff,
            offset: offset,
            status: "APPLIED",
            type: 0,
            values: [segment, offset, relocated],
            original_bytes_hex: original,
            memory_bytes_hex: modified
                .subarray(fileOffset, fileOffset + 2)
                .toString("hex"),
        });
    }
    var checks = [];
    var check = function (name, expected, observed, fileOffset, location) {
        if (fileOffset === void 0) { fileOffset = null; }
        if (location === void 0) { location = null; }
        checks.push({
            name: name,
            matched: JSON.stringify(expected) === JSON.stringify(observed),
            expected: expected,
            observed: observed,
            file_offset: fileOffset,
            address: location,
        });
    };
    check("executable_format", "Old-style DOS Executable (MZ)", observations.executable_format);
    check("language_id", "x86:LE:16:Real Mode", observations.language_id);
    check("compiler_spec_id", "default", observations.compiler_spec_id);
    check("image_base", "0x0", observations.image_base);
    check("default_address_space", "ram", observations.default_address_space);
    check("source_file_count", 1, observations.source_files.length);
    var source = observations.source_files[0];
    check("source_file_size", bytes.length, (_a = source === null || source === void 0 ? void 0 : source.size) !== null && _a !== void 0 ? _a : null);
    check("original_file_sha256", targetSha256, (_b = source === null || source === void 0 ? void 0 : source.original_sha256) !== null && _b !== void 0 ? _b : null);
    check("modified_file_sha256", sha256(modified), (_c = source === null || source === void 0 ? void 0 : source.modified_sha256) !== null && _c !== void 0 ? _c : null);
    var entryAddress = address(((loadSegment + header.entrySegment) & 0xffff) * 16 + header.entryOffset);
    check("entry_points", [entryAddress], __spreadArray([], observations.entry_points, true).sort());
    // A multiset preserves duplicate relocations and aliases; iteration order is not semantic.
    var rows = function (values) {
        return values
            .map(function (_a) {
            var _segment = _a.segment, _offset = _a.offset, value = __rest(_a, ["segment", "offset"]);
            return JSON.stringify(value);
        })
            .sort();
    };
    check("relocation_address_aliases", [], observations.relocations.filter(function (row) {
        return row.segment === null ||
            row.offset === null ||
            address(row.segment * 16 + row.offset) !== row.address;
    }));
    check("relocation_records", rows(expectedRelocations), rows(observations.relocations));
    checkMappings(header, loadSegment * 16, bytes, modified, observations, check);
    return (0, result_js_1.ok)(nativeLoadImage_js_1.nativeLoadImageSchema.parse({
        status: checks.every(function (item) { return item.matched; }) ? "verified" : "mismatch",
        format: "dos-mz",
        target_sha256: targetSha256,
        load_segment: loadSegment,
        header_bytes: header.headerBytes,
        module_bytes: header.moduleBytes,
        overlay_bytes: header.overlayBytes,
        entry: {
            relative_segment: header.entrySegment,
            offset: header.entryOffset,
            linear_address: entryAddress,
        },
        observations: observations,
        checks: checks,
        limitations: limitations,
    }));
};
exports.attestGhidraDosLoadImage = attestGhidraDosLoadImage;
var checkMappings = function (header, loadBase, bytes, modified, observations, check) {
    var backed = observations.mappings.filter(function (mapping) { return mapping.source_file_index !== null; });
    var sorted = __spreadArray([], backed, true).sort(function (left, right) { var _a, _b; return ((_a = left.file_offset) !== null && _a !== void 0 ? _a : -1) - ((_b = right.file_offset) !== null && _b !== void 0 ? _b : -1); });
    var covered = 0;
    for (var index = 0; index < sorted.length; index += 1) {
        var mapping = sorted[index];
        if (mapping === undefined)
            continue;
        var start = mapping.file_offset;
        var end = start === null ? null : start + mapping.length;
        var headerMapping = start !== null && end !== null && start >= 0 && end <= header.headerBytes;
        var moduleMapping = start !== null &&
            end !== null &&
            start >= header.headerBytes &&
            end <= header.imageBytes;
        var at = "mapping[".concat(index, "]");
        check("".concat(at, ".source_file_index"), 0, mapping.source_file_index, start, mapping.start);
        check("".concat(at, ".file_coverage_start"), covered, start, start, mapping.start);
        check("".concat(at, ".partition"), true, headerMapping || moduleMapping, start, mapping.start);
        check("".concat(at, ".initialized"), true, mapping.initialized, start, mapping.start);
        check("".concat(at, ".loaded"), moduleMapping, mapping.loaded, start, mapping.start);
        check("".concat(at, ".overlay"), headerMapping, mapping.overlay, start, mapping.start);
        check("".concat(at, ".address_space"), headerMapping ? "HEADER" : observations.default_address_space, mapping.address_space, start, mapping.start);
        var expectedStart = start === null
            ? null
            : headerMapping
                ? "HEADER:".concat(address(start))
                : address(loadBase + start - header.headerBytes);
        var expectedEnd = start === null
            ? null
            : headerMapping
                ? "HEADER:".concat(address(start + mapping.length - 1))
                : address(loadBase + start - header.headerBytes + mapping.length - 1);
        check("".concat(at, ".start"), expectedStart, mapping.start, start, mapping.start);
        check("".concat(at, ".end"), expectedEnd, mapping.end, start, mapping.end);
        check("".concat(at, ".memory_sha256"), start !== null && end !== null && end <= bytes.length
            ? sha256(modified.subarray(start, end))
            : null, mapping.sha256, start, mapping.start);
        covered = end !== null && end !== void 0 ? end : covered;
    }
    check("initialized_file_coverage_end", header.imageBytes, covered);
    check("initialized_unbacked_mappings", [], observations.mappings.filter(function (mapping) { return mapping.initialized && mapping.source_file_index === null; }));
};
/** Verify the explicit DOS COM interpretation against measured bytes and context. */
var attestGhidraDosComLoadImage = function (bytes, targetSha256, observations) {
    var _a, _b, _c;
    if (sha256(bytes) !== targetSha256)
        return (0, result_js_1.err)("Ghidra COM snapshot digest does not match the admitted target");
    var length = (0, dosCom_js_1.validateDosComLength)(bytes.length);
    if (!length.ok)
        return length;
    var checks = [];
    var check = function (name, expected, observed, fileOffset, location) {
        if (fileOffset === void 0) { fileOffset = null; }
        if (location === void 0) { location = null; }
        checks.push({
            name: name,
            matched: JSON.stringify(expected) === JSON.stringify(observed),
            expected: expected,
            observed: observed,
            file_offset: fileOffset,
            address: location,
        });
    };
    var source = observations.source_files[0];
    check("executable_format", "Raw Binary", observations.executable_format);
    check("language_id", "x86:LE:16:Real Mode", observations.language_id);
    check("compiler_spec_id", "default", observations.compiler_spec_id);
    check("image_base", "0x0", observations.image_base);
    check("default_address_space", "ram", observations.default_address_space);
    check("source_file_count", 1, observations.source_files.length);
    check("source_file_size", bytes.length, (_a = source === null || source === void 0 ? void 0 : source.size) !== null && _a !== void 0 ? _a : null);
    check("original_file_sha256", targetSha256, (_b = source === null || source === void 0 ? void 0 : source.original_sha256) !== null && _b !== void 0 ? _b : null);
    check("modified_file_sha256", targetSha256, (_c = source === null || source === void 0 ? void 0 : source.modified_sha256) !== null && _c !== void 0 ? _c : null);
    check("entry_points", ["0x10100"], __spreadArray([], observations.entry_points, true).sort());
    check("entry_context", [
        {
            address: "0x10100",
            registers: ["CS", "DS", "ES", "SS"].map(function (name) { return ({
                name: name,
                value_hex: "0x1000",
            }); }),
        },
    ], observations.entry_context);
    check("relocation_records", [], observations.relocations);
    checkMappings({ headerBytes: 0, imageBytes: bytes.length }, 0x10100, bytes, bytes, observations, check);
    return (0, result_js_1.ok)(nativeLoadImage_js_1.nativeLoadImageSchema.parse({
        status: checks.every(function (item) { return item.matched; }) ? "verified" : "mismatch",
        format: "dos-com",
        target_sha256: targetSha256,
        load_segment: 0x1000,
        header_bytes: 0,
        module_bytes: bytes.length,
        overlay_bytes: 0,
        entry: { relative_segment: 0, offset: 0x100, linear_address: "0x10100" },
        observations: observations,
        checks: checks,
        limitations: [
            "DOS COM is a headerless interpretation explicitly selected by the caller, not format identification from file bytes.",
            "Verification covers complete original/modified source identity, mapped file bytes, entry and measured CS/DS/ES/SS entry context. Context 0x1000 is imposed for analysis; it is not an observed running process.",
            "The PSP, initial stack contents/registers, DOS interrupts, PC-98 devices and runtime behavior are not modeled or verified. No original executable bytes are changed.",
            "Mapping ends are inclusive; a mismatching digest identifies its source range, not the first differing byte.",
        ],
    }));
};
exports.attestGhidraDosComLoadImage = attestGhidraDosComLoadImage;
var hexAddress = function (value) { return "0x".concat(value.toString(16)); };
/** Verify a caller-supplied raw-binary mapping against measured Ghidra import facts. */
var attestGhidraRawBinaryLoadImage = function (snapshot, target, observations) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u;
    if (snapshot.sha256 !== target.sha256)
        return (0, result_js_1.err)("Ghidra raw-binary snapshot digest does not match the admitted target");
    var language = (0, GhidraRawBinaryLanguage_js_1.ghidraRawBinaryLanguage)(target.architecture);
    var base = BigInt(target.entryPoint);
    var last = hexAddress(base + BigInt(snapshot.bytes) - 1n);
    var checks = [];
    var check = function (name, expected, observed, fileOffset, location) {
        if (fileOffset === void 0) { fileOffset = null; }
        if (location === void 0) { location = null; }
        checks.push({
            name: name,
            matched: JSON.stringify(expected) === JSON.stringify(observed),
            expected: expected,
            observed: observed,
            file_offset: fileOffset,
            address: location,
        });
    };
    var source = observations.source_files[0];
    var fileMappings = observations.mappings.filter(function (item) { return item.source_file_index !== null; });
    var mapping = fileMappings[0];
    check("executable_format", "Raw Binary", observations.executable_format);
    check("language_id", language.languageId, observations.language_id);
    check("compiler_spec_id", language.compilerSpecId, observations.compiler_spec_id);
    // BinaryLoader's block base is independent of the Program image base.
    check("image_base", "0x0", observations.image_base);
    check("default_address_space", language.defaultAddressSpace, observations.default_address_space);
    check("source_file_count", 1, observations.source_files.length);
    check("source_file_size", snapshot.bytes, (_a = source === null || source === void 0 ? void 0 : source.size) !== null && _a !== void 0 ? _a : null);
    check("original_file_sha256", target.sha256, (_b = source === null || source === void 0 ? void 0 : source.original_sha256) !== null && _b !== void 0 ? _b : null);
    check("modified_file_sha256", target.sha256, (_c = source === null || source === void 0 ? void 0 : source.modified_sha256) !== null && _c !== void 0 ? _c : null);
    // Language-defined uninitialized zero page/stack blocks are observations, not file bytes.
    check("mapping_count", 1, fileMappings.length);
    check("initialized_unbacked_mappings", 0, observations.mappings.filter(function (item) { return item.initialized && item.source_file_index === null; }).length);
    check("mapping.source_file_index", 0, (_d = mapping === null || mapping === void 0 ? void 0 : mapping.source_file_index) !== null && _d !== void 0 ? _d : null);
    // Matching bytes alone do not establish the admitted default-space load.
    check("mapping.initialized", true, (_e = mapping === null || mapping === void 0 ? void 0 : mapping.initialized) !== null && _e !== void 0 ? _e : null);
    check("mapping.loaded", true, (_f = mapping === null || mapping === void 0 ? void 0 : mapping.loaded) !== null && _f !== void 0 ? _f : null);
    check("mapping.overlay", false, (_g = mapping === null || mapping === void 0 ? void 0 : mapping.overlay) !== null && _g !== void 0 ? _g : null);
    check("mapping.address_space", observations.default_address_space, (_h = mapping === null || mapping === void 0 ? void 0 : mapping.address_space) !== null && _h !== void 0 ? _h : null);
    check("mapping.file_offset", 0, (_j = mapping === null || mapping === void 0 ? void 0 : mapping.file_offset) !== null && _j !== void 0 ? _j : null, 0, (_k = mapping === null || mapping === void 0 ? void 0 : mapping.start) !== null && _k !== void 0 ? _k : null);
    check("mapping.start", target.entryPoint, (_l = mapping === null || mapping === void 0 ? void 0 : mapping.start) !== null && _l !== void 0 ? _l : null, 0, (_m = mapping === null || mapping === void 0 ? void 0 : mapping.start) !== null && _m !== void 0 ? _m : null);
    check("mapping.end", last, (_o = mapping === null || mapping === void 0 ? void 0 : mapping.end) !== null && _o !== void 0 ? _o : null, 0, (_p = mapping === null || mapping === void 0 ? void 0 : mapping.end) !== null && _p !== void 0 ? _p : null);
    check("mapping.length", snapshot.bytes, (_q = mapping === null || mapping === void 0 ? void 0 : mapping.length) !== null && _q !== void 0 ? _q : null, 0, (_r = mapping === null || mapping === void 0 ? void 0 : mapping.start) !== null && _r !== void 0 ? _r : null);
    check("mapping.sha256", snapshot.sha256, (_s = mapping === null || mapping === void 0 ? void 0 : mapping.sha256) !== null && _s !== void 0 ? _s : null, 0, (_t = mapping === null || mapping === void 0 ? void 0 : mapping.start) !== null && _t !== void 0 ? _t : null);
    check("entry_point", target.entryPoint, (_u = observations.entry_points.find(function (entry) { return entry === target.entryPoint; })) !== null && _u !== void 0 ? _u : null);
    check("relocation_records", [], observations.relocations);
    return (0, result_js_1.ok)(nativeLoadImage_js_1.nativeLoadImageSchema.parse({
        status: checks.every(function (item) { return item.matched; }) ? "verified" : "mismatch",
        format: "raw-binary",
        target_sha256: target.sha256,
        architecture: target.architecture,
        language_id: language.languageId,
        compiler_spec_id: language.compilerSpecId,
        base_address: target.entryPoint,
        file_bytes: snapshot.bytes,
        entry: { address: target.entryPoint, file_offset: 0 },
        observations: observations,
        checks: checks,
        limitations: [
            "Raw binary is a headerless interpretation explicitly selected by the caller, not format identification from file bytes.",
            "Verification covers complete original/modified source identity, initialized and loaded non-overlay file bytes in the default address space, the caller-supplied entry, and the bound Ghidra language with its fixed byte order. File offset 0 is mapped at the entry address.",
            "Ghidra may report additional language-defined external entries outside the mapped image. They are preserved as observations; verification requires the caller-supplied entry and does not attest other entries.",
            "Language-defined uninitialized memory, such as 6502 zero page and stack, is preserved as observations but is not attested as file-backed bytes.",
            "Reset vectors, memory-mapped I/O, alternate-endian and Thumb-only variants, and runtime boot behavior are not modeled or verified. No original executable bytes are changed.",
            "Mapping ends are inclusive; a mismatching digest identifies its source range, not the first differing byte.",
        ],
    }));
};
exports.attestGhidraRawBinaryLoadImage = attestGhidraRawBinaryLoadImage;
