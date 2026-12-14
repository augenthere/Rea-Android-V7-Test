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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _MethodTableIndex_instances, _MethodTableIndex_records, _MethodTableIndex_count, _MethodTableIndex_includedCount, _MethodTableIndex_ensureCapacity, _PeImage_instances, _PeImage_bytes, _PeImage_sizeOfHeaders, _PeImage_machine, _PeImage_overlays, _PeImage_budget, _PeImage_range, _PeImage_u16, _PeImage_u32, _PeImage_u64;
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseNativeAotPe = exports.nativeAotSnapshotOverCapacity = exports.DEFAULT_NATIVE_AOT_PARSER_LIMITS = exports.NATIVE_AOT_PROFILE_CONTRACT_REVISION = exports.NATIVE_AOT_MAX_WORKING_MEMORY_BYTES = exports.NATIVE_AOT_MAX_WORK_UNITS = exports.NATIVE_AOT_MAX_REPORT_BYTES = exports.NATIVE_AOT_MAX_SOURCE_BYTES = void 0;
var node_crypto_1 = require("node:crypto");
var RTR_SIGNATURE = 0x00525452;
var RTR_ROW_SIZE = 24;
var RTR_ROW_TYPE = 1;
var DEHYDRATED_DATA = 207;
var FROZEN_OBJECT_REGION = 206;
exports.NATIVE_AOT_MAX_SOURCE_BYTES = 128 * 1024 * 1024;
/** Bound one parser-produced JSON report independently of any transport. */
exports.NATIVE_AOT_MAX_REPORT_BYTES = 4 * 1024 * 1024;
exports.NATIVE_AOT_MAX_WORK_UNITS = 64 * 1024 * 1024;
exports.NATIVE_AOT_MAX_WORKING_MEMORY_BYTES = 64 * 1024 * 1024;
/** Version of the built-in read-only PE metadata interpretation in profiles. */
exports.NATIVE_AOT_PROFILE_CONTRACT_REVISION = "rtr-9.1-x64-pe-read-only-v3";
exports.DEFAULT_NATIVE_AOT_PARSER_LIMITS = {
    sourceBytes: exports.NATIVE_AOT_MAX_SOURCE_BYTES,
    workUnits: exports.NATIVE_AOT_MAX_WORK_UNITS,
    workingMemoryBytes: exports.NATIVE_AOT_MAX_WORKING_MEMORY_BYTES,
};
var NativeAotParserBudget = /** @class */ (function () {
    function NativeAotParserBudget(limits) {
        this.limits = limits;
        this.workUnits = 0;
        this.workingMemoryBytes = 0;
        this.workingMemoryBytesPeak = 0;
    }
    NativeAotParserBudget.prototype.consumeWork = function (bytes) {
        var _a;
        if (!Number.isSafeInteger(bytes) ||
            bytes < 0 ||
            bytes > this.limits.workUnits - this.workUnits) {
            (_a = this.truncationReason) !== null && _a !== void 0 ? _a : (this.truncationReason = "work-unit-budget");
            return false;
        }
        this.workUnits += bytes;
        return true;
    };
    NativeAotParserBudget.prototype.reserveWorkingMemory = function (bytes) {
        var _a;
        if (!Number.isSafeInteger(bytes) ||
            bytes < 0 ||
            bytes > this.limits.workingMemoryBytes - this.workingMemoryBytes) {
            (_a = this.truncationReason) !== null && _a !== void 0 ? _a : (this.truncationReason = "working-memory-budget");
            return false;
        }
        this.workingMemoryBytes += bytes;
        this.workingMemoryBytesPeak = Math.max(this.workingMemoryBytesPeak, this.workingMemoryBytes);
        return true;
    };
    NativeAotParserBudget.prototype.releaseWorkingMemory = function (bytes) {
        this.workingMemoryBytes = Math.max(0, this.workingMemoryBytes - bytes);
    };
    return NativeAotParserBudget;
}());
// Compatible PE loaders use raw size when VirtualSize is zero. Otherwise,
// RVA containment follows the declared VirtualSize, independent of file size.
var virtualExtent = function (section) {
    return section.virtualSize === 0 ? section.rawSize : section.virtualSize;
};
var fileBackedVirtualExtent = function (section) {
    return Math.min(virtualExtent(section), section.rawSize);
};
var METHOD_TABLE_RECORD_BYTES = 32;
var MethodTableIndex = /** @class */ (function () {
    function MethodTableIndex(budget) {
        _MethodTableIndex_instances.add(this);
        this.budget = budget;
        _MethodTableIndex_records.set(this, Buffer.alloc(0));
        _MethodTableIndex_count.set(this, 0);
        _MethodTableIndex_includedCount.set(this, 0);
    }
    Object.defineProperty(MethodTableIndex.prototype, "count", {
        get: function () {
            return __classPrivateFieldGet(this, _MethodTableIndex_count, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MethodTableIndex.prototype, "includedCount", {
        get: function () {
            return __classPrivateFieldGet(this, _MethodTableIndex_includedCount, "f");
        },
        enumerable: false,
        configurable: true
    });
    MethodTableIndex.prototype.append = function (table) {
        var _a;
        if (!__classPrivateFieldGet(this, _MethodTableIndex_instances, "m", _MethodTableIndex_ensureCapacity).call(this, __classPrivateFieldGet(this, _MethodTableIndex_count, "f") + 1))
            return false;
        var offset = __classPrivateFieldGet(this, _MethodTableIndex_count, "f") * METHOD_TABLE_RECORD_BYTES;
        __classPrivateFieldGet(this, _MethodTableIndex_records, "f").writeBigUInt64LE(table.address, offset);
        __classPrivateFieldGet(this, _MethodTableIndex_records, "f").writeUInt32LE(table.flags, offset + 8);
        __classPrivateFieldGet(this, _MethodTableIndex_records, "f").writeUInt32LE(table.baseSize, offset + 12);
        __classPrivateFieldGet(this, _MethodTableIndex_records, "f").writeBigUInt64LE(table.related, offset + 16);
        __classPrivateFieldGet(this, _MethodTableIndex_records, "f").writeUInt16LE(table.slotsCount, offset + 24);
        __classPrivateFieldGet(this, _MethodTableIndex_records, "f").writeUInt16LE(table.interfacesCount, offset + 26);
        __classPrivateFieldGet(this, _MethodTableIndex_records, "f").writeUInt8(0, offset + 28);
        __classPrivateFieldGet(this, _MethodTableIndex_records, "f").writeUInt8(0, offset + 29);
        __classPrivateFieldGet(this, _MethodTableIndex_records, "f").writeUInt16LE(0, offset + 30);
        __classPrivateFieldSet(this, _MethodTableIndex_count, (_a = __classPrivateFieldGet(this, _MethodTableIndex_count, "f"), _a++, _a), "f");
        return true;
    };
    MethodTableIndex.prototype.at = function (index) {
        if (!Number.isSafeInteger(index) || index < 0 || index >= __classPrivateFieldGet(this, _MethodTableIndex_count, "f"))
            return undefined;
        var offset = index * METHOD_TABLE_RECORD_BYTES;
        return {
            address: __classPrivateFieldGet(this, _MethodTableIndex_records, "f").readBigUInt64LE(offset),
            flags: __classPrivateFieldGet(this, _MethodTableIndex_records, "f").readUInt32LE(offset + 8),
            baseSize: __classPrivateFieldGet(this, _MethodTableIndex_records, "f").readUInt32LE(offset + 12),
            related: __classPrivateFieldGet(this, _MethodTableIndex_records, "f").readBigUInt64LE(offset + 16),
            slotsCount: __classPrivateFieldGet(this, _MethodTableIndex_records, "f").readUInt16LE(offset + 24),
            interfacesCount: __classPrivateFieldGet(this, _MethodTableIndex_records, "f").readUInt16LE(offset + 26),
        };
    };
    MethodTableIndex.prototype.isIncluded = function (index) {
        return (index >= 0 &&
            index < __classPrivateFieldGet(this, _MethodTableIndex_count, "f") &&
            __classPrivateFieldGet(this, _MethodTableIndex_records, "f").readUInt8(index * METHOD_TABLE_RECORD_BYTES + 28) !== 0);
    };
    MethodTableIndex.prototype.include = function (index) {
        var _a;
        if (!this.isIncluded(index)) {
            __classPrivateFieldGet(this, _MethodTableIndex_records, "f").writeUInt8(1, index * METHOD_TABLE_RECORD_BYTES + 28);
            __classPrivateFieldSet(this, _MethodTableIndex_includedCount, (_a = __classPrivateFieldGet(this, _MethodTableIndex_includedCount, "f"), _a++, _a), "f");
        }
    };
    MethodTableIndex.prototype.find = function (address, budget) {
        var low = 0;
        var high = __classPrivateFieldGet(this, _MethodTableIndex_count, "f");
        while (low < high) {
            if (!budget.consumeWork(8))
                return -1;
            var middle = low + ((high - low) >>> 1);
            var record = middle * METHOD_TABLE_RECORD_BYTES;
            var candidate = __classPrivateFieldGet(this, _MethodTableIndex_records, "f").readBigUInt64LE(record);
            if (candidate < address)
                low = middle + 1;
            else
                high = middle;
        }
        return low < __classPrivateFieldGet(this, _MethodTableIndex_count, "f") &&
            __classPrivateFieldGet(this, _MethodTableIndex_records, "f").readBigUInt64LE(low * METHOD_TABLE_RECORD_BYTES) === address
            ? low
            : -1;
    };
    MethodTableIndex.prototype.forEach = function (callback) {
        for (var index = 0; index < __classPrivateFieldGet(this, _MethodTableIndex_count, "f"); index++) {
            var table = this.at(index);
            if (table !== undefined)
                callback(table, index);
        }
    };
    MethodTableIndex.prototype.forEachIncluded = function (callback) {
        for (var index = 0; index < __classPrivateFieldGet(this, _MethodTableIndex_count, "f"); index++) {
            if (!this.isIncluded(index))
                continue;
            var table = this.at(index);
            if (table !== undefined)
                callback(table, index);
        }
    };
    return MethodTableIndex;
}());
_MethodTableIndex_records = new WeakMap(), _MethodTableIndex_count = new WeakMap(), _MethodTableIndex_includedCount = new WeakMap(), _MethodTableIndex_instances = new WeakSet(), _MethodTableIndex_ensureCapacity = function _MethodTableIndex_ensureCapacity(requiredRecords) {
    var requiredBytes = requiredRecords * METHOD_TABLE_RECORD_BYTES;
    if (requiredBytes <= __classPrivateFieldGet(this, _MethodTableIndex_records, "f").byteLength)
        return true;
    var capacityBytes = Math.min(this.budget.limits.workingMemoryBytes, Math.max(requiredBytes, __classPrivateFieldGet(this, _MethodTableIndex_records, "f").byteLength * 2 || 4096));
    if (capacityBytes < requiredBytes ||
        !this.budget.reserveWorkingMemory(capacityBytes))
        return false;
    var expanded = Buffer.allocUnsafe(capacityBytes);
    __classPrivateFieldGet(this, _MethodTableIndex_records, "f").copy(expanded, 0, 0, __classPrivateFieldGet(this, _MethodTableIndex_count, "f") * METHOD_TABLE_RECORD_BYTES);
    this.budget.releaseWorkingMemory(__classPrivateFieldGet(this, _MethodTableIndex_records, "f").byteLength);
    __classPrivateFieldSet(this, _MethodTableIndex_records, expanded, "f");
    return true;
};
var nativeAotSnapshotOverCapacity = function (sha256, sourceBytesAtLeast, maximumSummaryBytes, limits) {
    if (limits === void 0) { limits = exports.DEFAULT_NATIVE_AOT_PARSER_LIMITS; }
    return assertNativeAotReportFits({
        format: "dotnet-nativeaot",
        status: "partial",
        reason: "The captured PE exceeds the read-only NativeAOT snapshot byte budget.",
        analysis_artifact_sha256: sha256,
        analysis_mode: "read-only-derived-overlay",
        header_address: null,
        discovery: null,
        format_major: null,
        format_minor: null,
        method_tables: 0,
        types: [],
        frozen_strings: [],
        truncated: true,
        types_omitted: 0,
        frozen_strings_omitted: 0,
        output_budget_bytes: maximumSummaryBytes,
        derived_overlay: null,
        derived_memory: null,
        coverage: {
            pointer_candidates_examined: 0,
            scan_bytes_examined: 0,
            scan_bytes_omitted: 0,
            method_table_validation_items_examined: 0,
            work_units_examined: 0,
            method_tables_recovered: 0,
            frozen_string_candidates: 0,
            frozen_scan_bytes_examined: 0,
            frozen_scan_bytes_omitted: 0,
            frozen_string_data_bytes_examined: 0,
            source_bytes_examined: 0,
            work_budget_units: limits.workUnits,
            source_byte_budget_bytes: limits.sourceBytes,
            working_memory_budget_bytes: limits.workingMemoryBytes,
            working_memory_bytes_peak: 0,
            truncation_reason: "source-byte-budget",
            basis: "unsupported-layout",
        },
        diagnostics: [
            "The private snapshot was observed to contain at least ".concat(sourceBytesAtLeast, " bytes, above the ").concat(limits.sourceBytes, " byte NativeAOT source limit; no parser snapshot was admitted."),
        ],
        limitations: [
            "NativeAOT metadata was not inspected because the captured snapshot exceeded the local source-byte budget.",
            "The artifact digest identifies the selected target; no metadata facts are inferred from the omitted snapshot.",
            "No Ghidra database types, labels, functions, or bytes are created or changed.",
        ],
    }, maximumSummaryBytes);
};
exports.nativeAotSnapshotOverCapacity = nativeAotSnapshotOverCapacity;
var assertNativeAotReportFits = function (report, maximumBytes) {
    if (!Number.isSafeInteger(maximumBytes) ||
        maximumBytes < 0 ||
        Buffer.byteLength(JSON.stringify(report)) > maximumBytes)
        throw new Error("NativeAOT report-byte budget is too small for the minimum truthful report");
    return report;
};
var parsedSummary = function (summary, maximumBytes) { return ({
    summary: assertNativeAotReportFits(summary, maximumBytes),
    readTypeDetail: function () { return undefined; },
}); };
var PeImage = /** @class */ (function () {
    function PeImage(bytes) {
        var _this = this;
        _PeImage_instances.add(this);
        _PeImage_bytes.set(this, void 0);
        _PeImage_sizeOfHeaders.set(this, void 0);
        _PeImage_machine.set(this, void 0);
        _PeImage_overlays.set(this, []);
        _PeImage_budget.set(this, void 0);
        __classPrivateFieldSet(this, _PeImage_bytes, bytes, "f");
        if (bytes.length < 0x40 || bytes.toString("latin1", 0, 2) !== "MZ")
            throw new Error("Not a PE image");
        var peOffset = __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_u32).call(this, 0x3c);
        __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_range).call(this, peOffset, 24);
        if (bytes.toString("latin1", peOffset, peOffset + 4) !== "PE\0\0")
            throw new Error("Invalid PE signature");
        __classPrivateFieldSet(this, _PeImage_machine, __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_u16).call(this, peOffset + 4), "f");
        var count = __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_u16).call(this, peOffset + 6);
        // Microsoft documents a 96-section Windows image-loader limit. This
        // parser accepts executable PE images, not arbitrary COFF object files.
        if (count > 96)
            throw new Error("PE image exceeds the Windows 96-section limit");
        var optionalSize = __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_u16).call(this, peOffset + 20);
        var optional = peOffset + 24;
        __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_range).call(this, optional, optionalSize);
        var magic = __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_u16).call(this, optional);
        if (magic !== 0x20b || __classPrivateFieldGet(this, _PeImage_machine, "f") !== 0x8664)
            throw new Error("Only x64 PE32+ is supported");
        this.imageBase = __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_u64).call(this, optional + 24);
        this.sizeOfImage = __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_u32).call(this, optional + 56);
        __classPrivateFieldSet(this, _PeImage_sizeOfHeaders, __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_u32).call(this, optional + 60), "f");
        if (count < 1 || this.sizeOfImage === 0)
            throw new Error("Unsupported PE image extent");
        var sectionOffset = optional + optionalSize;
        __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_range).call(this, sectionOffset, count * 40);
        this.sections = Array.from({ length: count }, function (_, index) {
            var p = sectionOffset + index * 40;
            var name = bytes.toString("ascii", p, p + 8).replace(/\0.*$/u, "");
            return {
                name: name,
                virtualSize: __classPrivateFieldGet(_this, _PeImage_instances, "m", _PeImage_u32).call(_this, p + 8),
                rva: __classPrivateFieldGet(_this, _PeImage_instances, "m", _PeImage_u32).call(_this, p + 12),
                rawSize: __classPrivateFieldGet(_this, _PeImage_instances, "m", _PeImage_u32).call(_this, p + 16),
                rawOffset: __classPrivateFieldGet(_this, _PeImage_instances, "m", _PeImage_u32).call(_this, p + 20),
                characteristics: __classPrivateFieldGet(_this, _PeImage_instances, "m", _PeImage_u32).call(_this, p + 36),
            };
        });
        for (var _i = 0, _a = this.sections; _i < _a.length; _i++) {
            var section = _a[_i];
            __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_range).call(this, section.rawOffset, section.rawSize);
            if (section.rva + virtualExtent(section) > this.sizeOfImage)
                throw new Error("PE section exceeds the declared image extent");
        }
    }
    PeImage.prototype.addressForRva = function (rva) {
        return this.imageBase + BigInt(rva);
    };
    PeImage.prototype.setBudget = function (budget) {
        __classPrivateFieldSet(this, _PeImage_budget, budget, "f");
    };
    PeImage.prototype.hasImageRange = function (start, end) {
        return (end >= start &&
            start >= this.imageBase &&
            end - this.imageBase <= BigInt(this.sizeOfImage));
    };
    PeImage.prototype.read = function (address, size) {
        if (address < this.imageBase || !Number.isSafeInteger(size) || size < 0)
            return null;
        for (var _i = 0, _a = __classPrivateFieldGet(this, _PeImage_overlays, "f"); _i < _a.length; _i++) {
            var overlay = _a[_i];
            var offset = address - overlay.base;
            if (offset >= 0n && offset <= BigInt(overlay.sizeBytes - size)) {
                var start = Number(offset);
                return overlay.bytes.subarray(start, start + size);
            }
        }
        var rva = address - this.imageBase;
        if (rva > BigInt(Number.MAX_SAFE_INTEGER))
            return null;
        var relative = Number(rva);
        if (relative < __classPrivateFieldGet(this, _PeImage_sizeOfHeaders, "f") && relative <= __classPrivateFieldGet(this, _PeImage_bytes, "f").length - size)
            return __classPrivateFieldGet(this, _PeImage_bytes, "f").subarray(relative, relative + size);
        for (var _b = 0, _c = this.sections; _b < _c.length; _b++) {
            var section = _c[_b];
            if (__classPrivateFieldGet(this, _PeImage_budget, "f") !== undefined && !__classPrivateFieldGet(this, _PeImage_budget, "f").consumeWork(1))
                return null;
            var extent = virtualExtent(section);
            if (relative < section.rva || relative - section.rva > extent - size)
                continue;
            var delta = relative - section.rva;
            if (delta > section.rawSize - size)
                return null;
            var offset = section.rawOffset + delta;
            return __classPrivateFieldGet(this, _PeImage_bytes, "f").subarray(offset, offset + size);
        }
        return null;
    };
    // This checks executable section membership, not file-backed instruction bytes.
    PeImage.prototype.isExecutable = function (address) {
        if (address < this.imageBase)
            return false;
        var rva = address - this.imageBase;
        for (var _i = 0, _a = this.sections; _i < _a.length; _i++) {
            var section = _a[_i];
            if (__classPrivateFieldGet(this, _PeImage_budget, "f") !== undefined && !__classPrivateFieldGet(this, _PeImage_budget, "f").consumeWork(1))
                return false;
            if ((section.characteristics & 0x20000000) !== 0 &&
                rva >= BigInt(section.rva) &&
                rva < BigInt(section.rva + virtualExtent(section)))
                return true;
        }
        return false;
    };
    PeImage.prototype.addOverlay = function (overlay) {
        __classPrivateFieldGet(this, _PeImage_overlays, "f").push(overlay);
    };
    PeImage.prototype.virtualBytesRemaining = function (address) {
        if (address < this.imageBase)
            return 0;
        var rva = address - this.imageBase;
        var section;
        for (var _i = 0, _a = this.sections; _i < _a.length; _i++) {
            var candidate = _a[_i];
            if (__classPrivateFieldGet(this, _PeImage_budget, "f") !== undefined && !__classPrivateFieldGet(this, _PeImage_budget, "f").consumeWork(1))
                return 0;
            if (rva >= BigInt(candidate.rva) &&
                rva < BigInt(candidate.rva + virtualExtent(candidate))) {
                section = candidate;
                break;
            }
        }
        return section === undefined
            ? 0
            : section.rva + virtualExtent(section) - Number(rva);
    };
    return PeImage;
}());
_PeImage_bytes = new WeakMap(), _PeImage_sizeOfHeaders = new WeakMap(), _PeImage_machine = new WeakMap(), _PeImage_overlays = new WeakMap(), _PeImage_budget = new WeakMap(), _PeImage_instances = new WeakSet(), _PeImage_range = function _PeImage_range(offset, size) {
    if (!Number.isSafeInteger(offset) ||
        !Number.isSafeInteger(size) ||
        offset < 0 ||
        size < 0 ||
        offset > __classPrivateFieldGet(this, _PeImage_bytes, "f").length - size)
        throw new Error("PE field leaves the captured file");
}, _PeImage_u16 = function _PeImage_u16(offset) {
    __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_range).call(this, offset, 2);
    return __classPrivateFieldGet(this, _PeImage_bytes, "f").readUInt16LE(offset);
}, _PeImage_u32 = function _PeImage_u32(offset) {
    __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_range).call(this, offset, 4);
    return __classPrivateFieldGet(this, _PeImage_bytes, "f").readUInt32LE(offset);
}, _PeImage_u64 = function _PeImage_u64(offset) {
    __classPrivateFieldGet(this, _PeImage_instances, "m", _PeImage_range).call(this, offset, 8);
    return __classPrivateFieldGet(this, _PeImage_bytes, "f").readBigUInt64LE(offset);
};
var hex = function (value) { return "0x".concat(value.toString(16)); };
var readU64 = function (bytes, offset) {
    if (offset === void 0) { offset = 0; }
    return bytes === null || offset > bytes.length - 8
        ? null
        : bytes.readBigUInt64LE(offset);
};
var readU32 = function (bytes, offset) {
    if (offset === void 0) { offset = 0; }
    return bytes === null || offset > bytes.length - 4
        ? null
        : bytes.readUInt32LE(offset);
};
var notApplicable = function (sha, reason, basis) { return ({
    format: "dotnet-nativeaot",
    status: "not_applicable",
    reason: reason,
    analysis_artifact_sha256: sha,
    analysis_mode: "read-only-derived-overlay",
    header_address: null,
    discovery: null,
    format_major: null,
    format_minor: null,
    method_tables: 0,
    types: [],
    frozen_strings: [],
    derived_overlay: null,
    derived_memory: null,
    coverage: {
        pointer_candidates_examined: 0,
        method_tables_recovered: 0,
        frozen_string_candidates: 0,
        basis: basis,
    },
    diagnostics: [],
    limitations: [
        "This report is derived from the admitted file snapshot; it does not define or annotate Ghidra database types.",
    ],
}); };
var findDirectory = function (image, bytes, budget) {
    var found = null;
    var matches = 0;
    var scanBytesExamined = 0;
    var totalScanBytes = 0;
    var truncated = false;
    scan: for (var _i = 0, _a = image.sections; _i < _a.length; _i++) {
        var section = _a[_i];
        if ((section.characteristics & 0x40000000) === 0 ||
            (section.characteristics & 0x20000000) !== 0)
            continue;
        var begin = section.rawOffset;
        var end = begin + fileBackedVirtualExtent(section);
        var first = (begin + 7) & ~7;
        var candidateBytes = first <= end - 16 ? (Math.floor((end - 16 - first) / 8) + 1) * 8 : 0;
        totalScanBytes += candidateBytes;
        for (var offset = first; offset <= end - 16; offset += 8) {
            if (!budget.consumeWork(8)) {
                truncated = true;
                break scan;
            }
            scanBytesExamined += 8;
            if (bytes.readUInt32LE(offset) !== RTR_SIGNATURE)
                continue;
            if (!budget.consumeWork(16)) {
                truncated = true;
                break scan;
            }
            var count = bytes.readUInt16LE(offset + 12);
            if (bytes.readUInt8(offset + 14) !== RTR_ROW_SIZE ||
                bytes.readUInt8(offset + 15) !== RTR_ROW_TYPE ||
                count < 1 ||
                offset > end - (16 + count * RTR_ROW_SIZE))
                continue;
            var rows = [];
            var valid = true;
            var _loop_1 = function (row) {
                if (!budget.consumeWork(RTR_ROW_SIZE)) {
                    truncated = true;
                    return "break-scan";
                }
                var p = offset + 16 + row * RTR_ROW_SIZE;
                var type = bytes.readUInt32LE(p);
                var start = bytes.readBigUInt64LE(p + 8);
                var finish = bytes.readBigUInt64LE(p + 16);
                var isConsumedRange = type === FROZEN_OBJECT_REGION || type === DEHYDRATED_DATA;
                var isTypeManagerIndirection = type === 204;
                if (isConsumedRange &&
                    finish !== start &&
                    !image.hasImageRange(start, finish)) {
                    valid = false;
                    return "break";
                }
                if (isTypeManagerIndirection &&
                    start !== 0n &&
                    image.read(start, 8) === null) {
                    valid = false;
                    return "break";
                }
                if (isConsumedRange || isTypeManagerIndirection) {
                    if (rows.some(function (existing) { return existing.type === type; })) {
                        valid = false;
                        return "break";
                    }
                    rows.push({
                        type: type,
                        flags: bytes.readUInt32LE(p + 4),
                        start: start,
                        end: finish,
                    });
                }
            };
            for (var row = 0; row < count; row++) {
                var state_1 = _loop_1(row);
                if (state_1 === "break")
                    break;
                switch (state_1) {
                    case "break-scan": break scan;
                }
            }
            if (valid) {
                matches++;
                if (found === null)
                    found = {
                        address: image.addressForRva(section.rva + offset - begin),
                        major: bytes.readUInt16LE(offset + 4),
                        minor: bytes.readUInt16LE(offset + 6),
                        sections: rows,
                    };
            }
        }
    }
    return {
        directory: found,
        matches: matches,
        scanBytesExamined: scanBytesExamined,
        scanBytesOmitted: Math.max(0, totalScanBytes - scanBytesExamined),
        truncated: truncated,
    };
};
var parseMethodTable = function (image, address, remainingValidationItems) {
    var header = image.read(address, 16);
    if (header === null)
        return null;
    var flags = header.readUInt32LE(0), baseSize = header.readUInt32LE(4), related = header.readBigUInt64LE(8);
    var counts = image.read(address + 16n, 4);
    if (counts === null)
        return null;
    var slotsCount = counts.readUInt16LE(0), interfacesCount = counts.readUInt16LE(2);
    if (baseSize > 0x10000000 || (baseSize !== 0 && baseSize < 16))
        return null;
    var itemCount = slotsCount + interfacesCount;
    if (itemCount > remainingValidationItems)
        return null;
    var tableBytes = 24 + itemCount * 8;
    var table = image.read(address, tableBytes);
    if (table === null)
        return null;
    for (var slot = 0; slot < slotsCount; slot++) {
        var target = table.readBigUInt64LE(24 + slot * 8);
        if (target !== 0n && !image.isExecutable(target))
            return null;
    }
    for (var index = 0; index < interfacesCount; index++) {
        var iface = table.readBigUInt64LE(24 + (slotsCount + index) * 8);
        if (iface !== 0n && image.read(iface, 20) === null)
            return null;
    }
    return { address: address, flags: flags, baseSize: baseSize, related: related, slotsCount: slotsCount, interfacesCount: interfacesCount };
};
var readRelativePointer = function (image, address) {
    var raw = image.read(address, 4);
    return raw === null ? null : address + BigInt(raw.readInt32LE(0));
};
/** Exact UTF-8 length of JSON.stringify for a UTF-16 string without allocating it. */
var jsonUtf16StringBytes = function (bytes, codeUnits) {
    var total = 2;
    for (var index = 0; index < codeUnits; index++) {
        var value = bytes.readUInt16LE(index * 2);
        if (value === 0x22 || value === 0x5c)
            total += 2;
        else if (value < 0x20)
            total +=
                value === 8 ||
                    value === 9 ||
                    value === 10 ||
                    value === 12 ||
                    value === 13
                    ? 2
                    : 6;
        else if (value >= 0xd800 && value <= 0xdbff) {
            var next = index + 1 < codeUnits ? bytes.readUInt16LE((index + 1) * 2) : 0;
            if (next >= 0xdc00 && next <= 0xdfff) {
                total += 4;
                index++;
            }
            else
                total += 6;
        }
        else if (value >= 0xdc00 && value <= 0xdfff)
            total += 6;
        else if (value <= 0x7f)
            total++;
        else if (value <= 0x7ff)
            total += 2;
        else
            total += 3;
    }
    return total;
};
/** Versioned .NET 8 RTR9.1 hydration, adapted from Washi's MIT-licensed
 * `ghidra-nativeaot` at effeb734fc570c32650f88b159608979dc7b423e. The
 * MethodTable layout is cross-checked against the .NET Foundation MIT-licensed
 * MethodTable.h at runtime commit a3b2d40328be0be3f8dd43f0e5cc925b8827b044.
 * See licenses/nativeaot-parser-MIT.txt. Output is an isolated parser overlay;
 * input snapshot bytes stay immutable. */
var hydrate = function (image, dehydrated, budget) {
    var _a;
    var length = dehydrated.end - dehydrated.start;
    if (length < 5n ||
        length > BigInt(image.virtualBytesRemaining(dehydrated.start)))
        throw new Error("DEHYDRATED_DATA length is outside its mapped section");
    var first = image.read(dehydrated.start, Number(length));
    if (first === null)
        throw new Error("DEHYDRATED_DATA leaves captured PE sections");
    var base = readRelativePointer(image, dehydrated.start);
    if (base === null)
        throw new Error("DEHYDRATED_DATA has no hydration base pointer");
    var outputLimit = Math.min(image.virtualBytesRemaining(base), budget.limits.workUnits - budget.workUnits, budget.limits.workingMemoryBytes - budget.workingMemoryBytes);
    if (outputLimit === 0)
        throw new Error("DEHYDRATED_DATA hydration base is outside mapped PE sections");
    var output = Buffer.alloc(Math.min(outputLimit, 64 * 1024));
    if (!budget.reserveWorkingMemory(output.byteLength))
        throw new Error("NativeAOT working-memory budget is exhausted");
    var outputLength = 0;
    var cursor = 4;
    var ensureOutput = function (length) {
        if (!Number.isSafeInteger(length) ||
            length < 0 ||
            length > outputLimit - outputLength) {
            if (length > budget.limits.workUnits - budget.workUnits)
                throw new Error("NativeAOT parser work budget is exhausted");
            throw new Error("Hydrated metadata exceeds its mapped PE section");
        }
        var start = outputLength;
        var required = start + length;
        if (required > output.length) {
            var capacity = Math.min(outputLimit, Math.max(required, Math.min(outputLimit, output.length * 2 || 64 * 1024)));
            if (!budget.reserveWorkingMemory(capacity))
                throw new Error("NativeAOT working-memory budget is exhausted");
            var expanded = Buffer.allocUnsafe(capacity);
            output.copy(expanded, 0, 0, outputLength);
            budget.releaseWorkingMemory(output.byteLength);
            output = expanded;
        }
        outputLength = required;
        return start;
    };
    var append = function (chunk) {
        if (!budget.consumeWork(chunk.length))
            throw new Error("NativeAOT parser work budget is exhausted");
        chunk.copy(output, ensureOutput(chunk.length));
    };
    var appendZero = function (length) {
        if (!budget.consumeWork(length))
            throw new Error("NativeAOT parser work budget is exhausted");
        var start = ensureOutput(length);
        output.fill(0, start, outputLength);
    };
    var appendRel = function (target) {
        if (!budget.consumeWork(4))
            throw new Error("NativeAOT parser work budget is exhausted");
        var delta = target - (base + BigInt(outputLength));
        if (delta < -0x80000000n || delta > 0x7fffffffn)
            throw new Error("Hydrated relative pointer does not fit int32");
        var offset = ensureOutput(4);
        output.writeInt32LE(Number(delta), offset);
    };
    var appendPtr = function (target) {
        if (!budget.consumeWork(8))
            throw new Error("NativeAOT parser work budget is exhausted");
        var offset = ensureOutput(8);
        output.writeBigUInt64LE(target, offset);
    };
    var readFixup = function (index) {
        var fixupLocation = dehydrated.end + BigInt(index * 4);
        var target = readRelativePointer(image, fixupLocation);
        if (target === null)
            throw new Error("DEHYDRATED_DATA fixup leaves captured PE sections");
        return target;
    };
    try {
        while (cursor < first.length) {
            if (!budget.consumeWork(1))
                throw new Error("NativeAOT parser work budget is exhausted");
            var encoded = first[cursor];
            if (encoded === undefined)
                break;
            cursor++;
            var command = encoded & 7;
            var payload = encoded >>> 3;
            var extraBytes = payload - 28;
            if (extraBytes > 0) {
                if (extraBytes > 3 || cursor > first.length - extraBytes)
                    throw new Error("Invalid DEHYDRATED_DATA payload encoding");
                payload = 0;
                for (var i = 0; i < extraBytes; i++)
                    payload += ((_a = first[cursor++]) !== null && _a !== void 0 ? _a : 0) * Math.pow(2, (8 * i));
                payload += 28;
            }
            switch (command) {
                case 0: {
                    if (cursor > first.length - payload)
                        throw new Error("DEHYDRATED_DATA COPY leaves its section");
                    append(first.subarray(cursor, cursor + payload));
                    cursor += payload;
                    break;
                }
                case 1:
                    appendZero(payload);
                    break;
                case 2:
                    appendRel(readFixup(payload));
                    break;
                case 3:
                    appendPtr(readFixup(payload));
                    break;
                case 4:
                    if (!budget.consumeWork(payload * 4))
                        throw new Error("NativeAOT parser work budget is exhausted");
                    if (payload > Math.floor((first.length - cursor) / 4) ||
                        payload > Math.floor((outputLimit - outputLength) / 4))
                        throw new Error("Inline relative fixups leave DEHYDRATED_DATA");
                    for (var i = 0; i < payload; i++) {
                        var target = readRelativePointer(image, dehydrated.start + BigInt(cursor));
                        if (target === null)
                            throw new Error("Invalid inline relative pointer");
                        cursor += 4;
                        appendRel(target);
                    }
                    break;
                case 5:
                    if (!budget.consumeWork(payload * 4))
                        throw new Error("NativeAOT parser work budget is exhausted");
                    if (payload > Math.floor((first.length - cursor) / 4) ||
                        payload > Math.floor((outputLimit - outputLength) / 8))
                        throw new Error("Inline pointer fixups leave DEHYDRATED_DATA");
                    for (var i = 0; i < payload; i++) {
                        var target = readRelativePointer(image, dehydrated.start + BigInt(cursor));
                        if (target === null)
                            throw new Error("Invalid inline pointer");
                        cursor += 4;
                        appendPtr(target);
                    }
                    break;
                default:
                    throw new Error("Unsupported DEHYDRATED_DATA command ".concat(command));
            }
        }
    }
    catch (cause) {
        budget.releaseWorkingMemory(output.byteLength);
        throw cause;
    }
    var hydrated = output.subarray(0, outputLength);
    var sha256 = (0, node_crypto_1.createHash)("sha256").update(hydrated).digest("hex");
    image.addOverlay({ base: base, sizeBytes: outputLength, sha256: sha256, bytes: hydrated });
    return { base: base, sizeBytes: outputLength, sha256: sha256 };
};
var discoverTables = function (image, hydrated, budget) {
    var ranges = [];
    for (var _i = 0, _a = image.sections; _i < _a.length; _i++) {
        var section = _a[_i];
        if ((section.characteristics & 0x40000000) === 0 ||
            (section.characteristics & 0x20000000) !== 0)
            continue;
        var extent = fileBackedVirtualExtent(section);
        if (extent > 0) {
            ranges.push({
                start: image.addressForRva(section.rva),
                end: image.addressForRva(section.rva + extent),
            });
        }
    }
    if (hydrated !== null) {
        var section = image.sections.find(function (candidate) {
            return (candidate.characteristics & 0x40000000) !== 0 &&
                (candidate.characteristics & 0x20000000) === 0 &&
                hydrated.base >= image.addressForRva(candidate.rva) &&
                hydrated.base + BigInt(hydrated.sizeBytes) <=
                    image.addressForRva(candidate.rva + virtualExtent(candidate));
        });
        if (section !== undefined)
            ranges.push({
                start: hydrated.base,
                end: hydrated.base + BigInt(hydrated.sizeBytes),
            });
    }
    ranges.sort(function (left, right) { return (left.start < right.start ? -1 : 1); });
    var merged = [];
    for (var _b = 0, ranges_1 = ranges; _b < ranges_1.length; _b++) {
        var range = ranges_1[_b];
        var previous = merged.at(-1);
        if (previous !== undefined && range.start <= previous.end) {
            if (range.end > previous.end)
                previous.end = range.end;
        }
        else {
            merged.push(__assign({}, range));
        }
    }
    var totalScanBytes = merged.reduce(function (total, range) { return total + Number(range.end - range.start); }, 0);
    var pointerCount = 0, pointerSlotsExamined = 0, scanBytesExamined = 0, validationItems = 0, workBytesExamined = 0, truncated = false;
    var candidates = new MethodTableIndex(budget);
    scan: for (var _c = 0, merged_1 = merged; _c < merged_1.length; _c++) {
        var range = merged_1[_c];
        var address = (range.start + 7n) & ~7n;
        while (address + 8n <= range.end) {
            if (!budget.consumeWork(8)) {
                truncated = true;
                break scan;
            }
            var value = readU64(image.read(address, 8));
            pointerSlotsExamined++;
            scanBytesExamined += 8;
            workBytesExamined += 8;
            if (value !== null && value !== 0n)
                pointerCount++;
            var candidateAddress = address - 8n;
            var header = candidateAddress >= image.imageBase
                ? image.read(candidateAddress, 24)
                : null;
            if (header !== null) {
                var flags = header.readUInt32LE(0);
                var elementType = (flags & 0x7c000000) >>> 26;
                var baseSize = header.readUInt32LE(4);
                var related = header.readBigUInt64LE(8);
                var plausibleHeader = (elementType === 0x14 || elementType === 0x15) &&
                    baseSize >= 16 &&
                    baseSize <= 0x10000000 &&
                    (related === 0n || image.read(related, 24) !== null);
                if (!plausibleHeader) {
                    address += 8n;
                    continue;
                }
                var counts = image.read(candidateAddress + 16n, 4);
                if (counts === null) {
                    address += 8n;
                    continue;
                }
                var itemCount = counts.readUInt16LE(0) + counts.readUInt16LE(2);
                if (!budget.consumeWork(itemCount * 8)) {
                    truncated = true;
                    break scan;
                }
                validationItems += itemCount;
                workBytesExamined += itemCount * 8;
                var candidate = parseMethodTable(image, candidateAddress, itemCount);
                if (candidate !== null) {
                    if (!candidates.append(candidate)) {
                        truncated = true;
                        break scan;
                    }
                }
            }
            address += 8n;
        }
    }
    var objectRoot = -1;
    var objectCount = 0;
    candidates.forEach(function (candidate, index) {
        if (candidate.flags !== 0x50000000 ||
            candidate.baseSize !== 0x18 ||
            candidate.related !== 0n ||
            candidate.slotsCount !== 3 ||
            candidate.interfacesCount !== 0)
            return;
        if (!budget.consumeWork(32)) {
            truncated = true;
            return;
        }
        var vtable = image.read(candidate.address + 24n, 32);
        if (vtable !== null &&
            image.isExecutable(vtable.readBigUInt64LE(0)) &&
            image.isExecutable(vtable.readBigUInt64LE(8)) &&
            image.isExecutable(vtable.readBigUInt64LE(16)) &&
            !image.isExecutable(vtable.readBigUInt64LE(24))) {
            objectRoot = index;
            objectCount++;
        }
    });
    if (objectCount !== 1 || objectRoot < 0 || truncated)
        return {
            tables: candidates,
            pointerCount: pointerCount,
            pointerSlotsExamined: pointerSlotsExamined,
            scanBytesExamined: scanBytesExamined,
            scanBytesOmitted: Math.max(0, totalScanBytes - scanBytesExamined),
            methodTableValidationItemsExamined: validationItems,
            workBytesExamined: workBytesExamined,
            truncated: truncated,
        };
    candidates.include(objectRoot);
    var changed = true;
    while (changed && !truncated) {
        changed = false;
        candidates.forEach(function (base, baseIndex) {
            if (truncated || !candidates.isIncluded(baseIndex))
                return;
            for (var candidateIndex = 0; candidateIndex < candidates.count; candidateIndex++) {
                if (!budget.consumeWork(8)) {
                    truncated = true;
                    return;
                }
                var candidate = candidates.at(candidateIndex);
                if (candidate !== undefined &&
                    candidate.related === base.address &&
                    !candidates.isIncluded(candidateIndex)) {
                    candidates.include(candidateIndex);
                    changed = true;
                }
            }
            for (var index = 0; index < base.interfacesCount; index++) {
                if (!budget.consumeWork(8)) {
                    truncated = true;
                    return;
                }
                var ifaceAddress = readU64(image.read(base.address + 24n + BigInt((base.slotsCount + index) * 8), 8));
                if (ifaceAddress === null)
                    continue;
                var interfaceIndex = candidates.find(ifaceAddress, budget);
                if (budget.truncationReason !== undefined) {
                    truncated = true;
                    return;
                }
                if (interfaceIndex >= 0 && !candidates.isIncluded(interfaceIndex)) {
                    candidates.include(interfaceIndex);
                    changed = true;
                }
            }
        });
    }
    return {
        tables: candidates,
        pointerCount: pointerCount,
        pointerSlotsExamined: pointerSlotsExamined,
        scanBytesExamined: scanBytesExamined,
        scanBytesOmitted: Math.max(0, totalScanBytes - scanBytesExamined),
        methodTableValidationItemsExamined: validationItems,
        workBytesExamined: workBytesExamined,
        truncated: truncated,
    };
};
/** Parse only the captured x64 PE snapshot. No file reads or Ghidra database writes occur here. */
var parseNativeAotPe = function (bytes, expectedSha256, maximumSummaryBytes, loadedImageBase, limits) {
    var _a;
    if (limits === void 0) { limits = exports.DEFAULT_NATIVE_AOT_PARSER_LIMITS; }
    if (!Number.isSafeInteger(maximumSummaryBytes) || maximumSummaryBytes < 0)
        throw new Error("NativeAOT summary budget must be a non-negative safe integer");
    for (var _i = 0, _b = Object.values(limits); _i < _b.length; _i++) {
        var limit = _b[_i];
        if (!Number.isSafeInteger(limit) || limit < 0)
            throw new Error("NativeAOT parser limits must be non-negative safe integers");
    }
    if (bytes.byteLength > limits.sourceBytes)
        return parsedSummary((0, exports.nativeAotSnapshotOverCapacity)(expectedSha256, bytes.byteLength, maximumSummaryBytes, limits), maximumSummaryBytes);
    var sha256 = (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
    if (sha256 !== expectedSha256)
        throw new Error("NativeAOT snapshot digest does not match the admitted artifact identity");
    var image;
    try {
        image = new PeImage(bytes);
    }
    catch (cause) {
        return parsedSummary(notApplicable(sha256, cause instanceof Error ? cause.message : "Unsupported PE image", "unsupported-layout"), maximumSummaryBytes);
    }
    if (loadedImageBase !== undefined &&
        BigInt(loadedImageBase) !== image.imageBase)
        return parsedSummary(notApplicable(sha256, "Ghidra loaded the PE at a base different from its preferred image base; relocation-aware metadata mapping is not implemented.", "unsupported-layout"), maximumSummaryBytes);
    var budget = new NativeAotParserBudget(limits);
    image.setBudget(budget);
    var directorySearch = findDirectory(image, bytes, budget);
    if (directorySearch.truncated)
        return parsedSummary(__assign(__assign({}, notApplicable(sha256, "RTR signature scanning reached the NativeAOT parser work budget; a unique ReadyToRun directory was not established.", "no-rtr-header")), { status: "partial", truncated: true, output_budget_bytes: maximumSummaryBytes, coverage: __assign(__assign({ pointer_candidates_examined: 0, pointer_slots_examined: 0, scan_bytes_examined: directorySearch.scanBytesExamined, scan_bytes_omitted: directorySearch.scanBytesOmitted, rtr_signature_scan_bytes_examined: directorySearch.scanBytesExamined, rtr_signature_scan_bytes_omitted: directorySearch.scanBytesOmitted, method_tables_recovered: 0, frozen_string_candidates: 0, work_units_examined: budget.workUnits, work_budget_units: budget.limits.workUnits, source_byte_budget_bytes: budget.limits.sourceBytes, working_memory_budget_bytes: budget.limits.workingMemoryBytes, working_memory_bytes_peak: budget.workingMemoryBytesPeak }, (budget.truncationReason === undefined
                ? {}
                : { truncation_reason: budget.truncationReason })), { basis: "no-rtr-header" }), diagnostics: [
                "No metadata hydration was attempted because signature coverage was incomplete.",
            ] }), maximumSummaryBytes);
    if (directorySearch.directory === null && directorySearch.matches === 0)
        return parsedSummary(notApplicable(sha256, "No supported ReadyToRun directory signature was found in initialized non-executable PE sections.", "no-rtr-header"), maximumSummaryBytes);
    if (directorySearch.matches !== 1 || directorySearch.directory === null)
        return parsedSummary(notApplicable(sha256, "Multiple plausible ReadyToRun directories were found; metadata identity is ambiguous.", "unsupported-layout"), maximumSummaryBytes);
    var directory = directorySearch.directory;
    if (directory.major !== 9 || directory.minor !== 1)
        return parsedSummary(__assign(__assign({}, notApplicable(sha256, "RTR ".concat(directory.major, ".").concat(directory.minor, " is detected but this parser supports only the .NET 8 RTR 9.1 method-table layout."), "unsupported-layout")), { status: "partial", header_address: hex(directory.address), discovery: "signature-heuristic", format_major: directory.major, format_minor: directory.minor }), maximumSummaryBytes);
    var dehydrated = directory.sections.filter(function (section) { return section.type === DEHYDRATED_DATA; });
    if (dehydrated.length !== 1)
        return parsedSummary(__assign(__assign({}, notApplicable(sha256, "RTR 9.1 directory does not contain exactly one DEHYDRATED_DATA section; metadata recovery is incomplete.", "unsupported-layout")), { status: "partial", header_address: hex(directory.address), discovery: "signature-heuristic", format_major: directory.major, format_minor: directory.minor }), maximumSummaryBytes);
    var overlay = null;
    var hydrationError = null;
    try {
        overlay = hydrate(image, dehydrated[0], budget);
    }
    catch (cause) {
        hydrationError =
            cause instanceof Error
                ? cause.message
                : "DEHYDRATED_DATA could not be hydrated";
    }
    var discovered = discoverTables(image, overlay, budget);
    var frozen = directory.sections.find(function (section) { return section.type === FROZEN_OBJECT_REGION; });
    var isRecoveredStringTable = function (address) {
        var index = discovered.tables.find(address, budget);
        if (budget.truncationReason !== undefined ||
            index < 0 ||
            !discovered.tables.isIncluded(index))
            return false;
        var table = discovered.tables.at(index);
        if (table === undefined ||
            (table.flags & 0x7c000000) >>> 26 !== 0x14 ||
            table.baseSize !== 0x16 ||
            table.related === 0n)
            return false;
        var related = discovered.tables.find(table.related, budget);
        if (budget.truncationReason !== undefined)
            return false;
        return related >= 0 && discovered.tables.isIncluded(related);
    };
    var types = [];
    var frozenStrings = [];
    var frozenCandidates = 0;
    var frozenStringsOmitted = 0;
    var frozenScanBytesExamined = 0;
    var frozenStringDataBytesExamined = 0;
    var frozenScanTruncated = false;
    var frozenFirstCandidate = frozen === undefined ? 0n : (frozen.start + 7n) & ~7n;
    var frozenCandidateBound = frozen === undefined || frozen.end < frozenFirstCandidate + 14n
        ? 0
        : Number((frozen.end - 14n - frozenFirstCandidate) / 8n + 1n);
    var recoveryReason = discovered.truncated && discovered.tables.includedCount === 0
        ? "RTR 9.1 was found, but method-table discovery reached its resource budget before determining whether a unique System.Object root exists."
        : discovered.tables.includedCount === 0
            ? "RTR 9.1 was found, but no unique System.Object method-table root could be recovered from the fully examined image pointers."
            : hydrationError;
    var reportLimitations = __spreadArray([
        "Only x64 PE32+ with RTR 9.1 is supported.",
        "No Ghidra database types, labels, functions, or bytes are created or changed.",
        "Names are address identities; original managed type names are unavailable.",
        "Metadata rows omitted to fit the NativeAOT report-byte budget are counted explicitly.",
        "Parser work, parser-owned typed buffers, NativeAOT report JSON, and MCP delivery have separate byte budgets; incomplete scans report examined and unexamined coverage."
    ], (frozen === undefined
        ? ["The RTR directory has no FROZEN_OBJECT_REGION section."]
        : []), true);
    var budgetSkeleton = {
        format: "dotnet-nativeaot",
        status: "complete",
        reason: recoveryReason,
        analysis_artifact_sha256: sha256,
        analysis_mode: "read-only-derived-overlay",
        header_address: hex(directory.address),
        discovery: "signature-heuristic",
        format_major: directory.major,
        format_minor: directory.minor,
        method_tables: discovered.tables.includedCount,
        types: [],
        frozen_strings: [],
        truncated: true,
        types_omitted: discovered.tables.includedCount,
        frozen_strings_omitted: frozenCandidateBound,
        output_budget_bytes: maximumSummaryBytes,
        derived_overlay: overlay === null
            ? null
            : {
                address: hex(overlay.base),
                size_bytes: overlay.sizeBytes,
                sha256: overlay.sha256,
            },
        derived_memory: null,
        coverage: {
            pointer_candidates_examined: discovered.pointerCount,
            pointer_slots_examined: discovered.pointerSlotsExamined,
            scan_bytes_examined: discovered.scanBytesExamined,
            scan_bytes_omitted: discovered.scanBytesOmitted,
            rtr_signature_scan_bytes_examined: directorySearch.scanBytesExamined,
            rtr_signature_scan_bytes_omitted: directorySearch.scanBytesOmitted,
            method_table_validation_items_examined: discovered.methodTableValidationItemsExamined,
            // Reserve the largest numeric encodings used by the eventual coverage
            // fields so the summary budget remains valid after frozen-region work.
            work_units_examined: budget.limits.workUnits,
            work_budget_units: budget.limits.workUnits,
            source_byte_budget_bytes: budget.limits.sourceBytes,
            working_memory_budget_bytes: budget.limits.workingMemoryBytes,
            working_memory_bytes_peak: budget.limits.workingMemoryBytes,
            truncation_reason: "response-budget",
            method_tables_recovered: discovered.tables.includedCount,
            frozen_string_candidates: 0,
            frozen_scan_bytes_examined: frozenCandidateBound * 8,
            frozen_string_data_bytes_examined: frozen === undefined ? 0 : Number(frozen.end - frozen.start),
            frozen_scan_bytes_omitted: frozenCandidateBound * 8,
            basis: overlay === null
                ? "raw-image-pointer-scan"
                : "raw-image-and-rehydrated-pointer-scan",
        },
        diagnostics: hydrationError === null
            ? []
            : ["Read-only hydration stopped: ".concat(hydrationError)],
        limitations: reportLimitations,
    };
    var remainingSummaryBytes = maximumSummaryBytes - Buffer.byteLength(JSON.stringify(budgetSkeleton));
    if (remainingSummaryBytes < 0)
        throw new Error("NativeAOT metadata summary exceeds its report-byte budget");
    var typesOmitted = 0;
    discovered.tables.forEachIncluded(function (table) {
        var row = { address: hex(table.address), type: null };
        var rowBytes = Buffer.byteLength(JSON.stringify(row)) + (types.length > 0 ? 1 : 0);
        if (rowBytes > remainingSummaryBytes) {
            typesOmitted++;
            return;
        }
        types.push(row);
        remainingSummaryBytes -= rowBytes;
    });
    if (frozen !== undefined) {
        var address = frozenFirstCandidate;
        while (address + 14n <= frozen.end) {
            if (!budget.consumeWork(8)) {
                frozenScanTruncated = true;
                break;
            }
            frozenScanBytesExamined += 8;
            var table = readU64(image.read(address, 8));
            if (table === null || !isRecoveredStringTable(table)) {
                address += 8n;
                continue;
            }
            frozenCandidates++;
            var length_1 = readU32(image.read(address + 8n, 4));
            if (length_1 === null || address + 14n + BigInt(length_1) * 2n > frozen.end) {
                address += 8n;
                continue;
            }
            var stringBytes = length_1 * 2 + 2;
            if (!budget.consumeWork(stringBytes)) {
                frozenScanTruncated = true;
                break;
            }
            frozenStringDataBytesExamined += stringBytes;
            // NativeAOT's System.String layout is the object header, 32-bit length,
            // UTF-16 payload, then the terminating code unit. The payload starts at
            // +12, not +16 (the latter silently shifts every decoded string by two
            // characters and includes adjacent object padding).
            var raw = image.read(address + 12n, stringBytes);
            if (raw === null || raw.readUInt16LE(length_1 * 2) !== 0) {
                address += 8n;
                continue;
            }
            if (!budget.consumeWork(stringBytes)) {
                frozenScanTruncated = true;
                break;
            }
            var rowPrefixBytes = Buffer.byteLength(JSON.stringify({ address: hex(address), value: "" }));
            var rowBytes = rowPrefixBytes -
                2 +
                jsonUtf16StringBytes(raw, length_1) +
                (frozenStrings.length > 0 ? 1 : 0);
            if (rowBytes > remainingSummaryBytes) {
                frozenStringsOmitted++;
                address += 8n;
                continue;
            }
            var row = {
                address: hex(address),
                value: raw.toString("utf16le", 0, length_1 * 2),
            };
            frozenStrings.push(row);
            remainingSummaryBytes -= rowBytes;
            address += 8n;
        }
    }
    var truncated = discovered.truncated ||
        frozenScanTruncated ||
        typesOmitted > 0 ||
        frozenStringsOmitted > 0;
    var truncationReason = (_a = budget.truncationReason) !== null && _a !== void 0 ? _a : (typesOmitted > 0 || frozenStringsOmitted > 0
        ? "response-budget"
        : undefined);
    var summary = {
        format: "dotnet-nativeaot",
        status: truncated ||
            hydrationError !== null ||
            discovered.tables.includedCount === 0
            ? "partial"
            : "complete",
        reason: recoveryReason,
        analysis_artifact_sha256: sha256,
        analysis_mode: "read-only-derived-overlay",
        header_address: hex(directory.address),
        discovery: "signature-heuristic",
        format_major: directory.major,
        format_minor: directory.minor,
        method_tables: discovered.tables.includedCount,
        types: types,
        frozen_strings: frozenStrings,
        truncated: truncated,
        types_omitted: typesOmitted,
        frozen_strings_omitted: frozenStringsOmitted,
        output_budget_bytes: maximumSummaryBytes,
        derived_overlay: overlay === null
            ? null
            : {
                address: hex(overlay.base),
                size_bytes: overlay.sizeBytes,
                sha256: overlay.sha256,
            },
        derived_memory: null,
        coverage: __assign(__assign({ pointer_candidates_examined: discovered.pointerCount, pointer_slots_examined: discovered.pointerSlotsExamined, scan_bytes_examined: discovered.scanBytesExamined, scan_bytes_omitted: discovered.scanBytesOmitted, rtr_signature_scan_bytes_examined: directorySearch.scanBytesExamined, rtr_signature_scan_bytes_omitted: directorySearch.scanBytesOmitted, method_table_validation_items_examined: discovered.methodTableValidationItemsExamined, work_units_examined: budget.workUnits, work_budget_units: budget.limits.workUnits, source_byte_budget_bytes: budget.limits.sourceBytes, working_memory_budget_bytes: budget.limits.workingMemoryBytes, working_memory_bytes_peak: budget.workingMemoryBytesPeak }, (budget.truncationReason === undefined
            ? truncationReason === undefined
                ? {}
                : { truncation_reason: truncationReason }
            : { truncation_reason: budget.truncationReason })), { method_tables_recovered: discovered.tables.includedCount, frozen_string_candidates: frozenCandidates, frozen_scan_bytes_examined: frozenScanBytesExamined, frozen_string_data_bytes_examined: frozenStringDataBytesExamined, frozen_scan_bytes_omitted: Math.max(0, frozenCandidateBound * 8 - frozenScanBytesExamined), basis: overlay === null
                ? "raw-image-pointer-scan"
                : "raw-image-and-rehydrated-pointer-scan" }),
        diagnostics: hydrationError === null
            ? []
            : ["Read-only hydration stopped: ".concat(hydrationError)],
        limitations: reportLimitations,
    };
    if (Buffer.byteLength(JSON.stringify(summary)) > maximumSummaryBytes)
        throw new Error("NativeAOT metadata summary exceeded its report-byte budget after serialization");
    var readTypeDetail = function (address, maximumBytes) {
        if (!Number.isSafeInteger(maximumBytes) || maximumBytes < 0)
            return undefined;
        if (!/^0x[0-9a-f]+$/iu.test(address))
            return undefined;
        var tableAddress;
        try {
            tableAddress = BigInt(address);
        }
        catch (_a) {
            return undefined;
        }
        var detailBudget = new NativeAotParserBudget(limits);
        var tableIndex = discovered.tables.find(tableAddress, detailBudget);
        if (tableIndex < 0 || !discovered.tables.isIncluded(tableIndex))
            return undefined;
        var table = discovered.tables.at(tableIndex);
        if (table === undefined)
            return undefined;
        var metadata = {
            source: "read-only-derived-overlay",
            format: "dotnet-nativeaot",
            status: "complete",
            header_address: hex(directory.address),
            format_major: directory.major,
            format_minor: directory.minor,
            method_table_address: hex(table.address),
            name_origin: "generated",
            original_name: null,
            base_size_bytes: table.baseSize,
            related_type: table.related === 0n
                ? null
                : { address: hex(table.related), type: null },
            interfaces: [],
            virtual_slots: [],
            derived_memory: null,
            truncated: true,
            virtual_slots_omitted: table.slotsCount,
            interfaces_omitted: table.interfacesCount,
            output_budget_bytes: maximumBytes,
            diagnostics: [],
            limitations: [
                "Address-derived MethodTable identity; no original managed type name is available.",
                "This result is parser-derived and does not claim that Ghidra defined a database DataType.",
                "Slot and interface details are generated only for the requested address and bounded by the NativeAOT report-byte budget.",
            ],
        };
        var remaining = maximumBytes - Buffer.byteLength(JSON.stringify(metadata));
        if (remaining < 0) {
            metadata.diagnostics.push("The NativeAOT detail report budget is too small for the requested MethodTable summary.");
            metadata.truncated = true;
            metadata.status = "partial";
            return Buffer.byteLength(JSON.stringify(metadata)) <= maximumBytes
                ? metadata
                : undefined;
        }
        var maxInterfaceRowBytes = Buffer.byteLength(JSON.stringify({ address: "0x".concat("f".repeat(16)), type: null }));
        var interfacesOmitted = 0;
        for (var index = 0; index < table.interfacesCount; index++) {
            if (remaining < maxInterfaceRowBytes) {
                interfacesOmitted += table.interfacesCount - index;
                break;
            }
            if (!detailBudget.consumeWork(8)) {
                interfacesOmitted += table.interfacesCount - index;
                break;
            }
            var row = {
                address: hex(table.address),
                type: null,
            };
            var value = readU64(image.read(table.address + 24n + BigInt((table.slotsCount + index) * 8), 8));
            if (value === null) {
                interfacesOmitted += table.interfacesCount - index;
                break;
            }
            row.address = hex(value);
            var rowBytes = Buffer.byteLength(JSON.stringify(row)) +
                (metadata.interfaces.length > 0 ? 1 : 0);
            if (rowBytes > remaining) {
                interfacesOmitted++;
                continue;
            }
            metadata.interfaces.push(row);
            remaining -= rowBytes;
        }
        var maxVirtualSlotRowBytes = Buffer.byteLength(JSON.stringify({
            slot: 65535,
            slot_address: "0x".concat("f".repeat(16)),
            target_address: "0x".concat("f".repeat(16)),
            procedure_name: null,
            basis: "method-table-pointer",
        }));
        var slotsOmitted = 0;
        for (var slot = 0; slot < table.slotsCount; slot++) {
            if (remaining < maxVirtualSlotRowBytes) {
                slotsOmitted += table.slotsCount - slot;
                break;
            }
            if (!detailBudget.consumeWork(8)) {
                slotsOmitted += table.slotsCount - slot;
                break;
            }
            var value = readU64(image.read(table.address + 24n + BigInt(slot * 8), 8));
            if (value === null) {
                slotsOmitted += table.slotsCount - slot;
                break;
            }
            var row = {
                slot: slot,
                slot_address: hex(table.address + 24n + BigInt(slot * 8)),
                target_address: value === 0n ? null : hex(value),
                procedure_name: null,
                basis: "method-table-pointer",
            };
            var rowBytes = Buffer.byteLength(JSON.stringify(row)) +
                (metadata.virtual_slots.length > 0 ? 1 : 0);
            if (rowBytes > remaining) {
                slotsOmitted++;
                continue;
            }
            metadata.virtual_slots.push(row);
            remaining -= rowBytes;
        }
        var tableBytes = 24 + (table.slotsCount + table.interfacesCount) * 8;
        // The descriptor size is independent of the source table size. Admit the
        // output representation first, then bound source hashing by parser work.
        var descriptor = {
            address: hex(table.address),
            size_bytes: tableBytes,
            sha256: "0".repeat(64),
            file_offset: null,
        };
        var withDescriptor = __assign(__assign({}, metadata), { derived_memory: descriptor });
        var descriptorBytes = Buffer.byteLength(JSON.stringify(withDescriptor)) -
            Buffer.byteLength(JSON.stringify(metadata));
        if (descriptorBytes <= remaining && detailBudget.consumeWork(tableBytes)) {
            var raw = image.read(table.address, tableBytes);
            if (raw !== null) {
                metadata.derived_memory = __assign(__assign({}, descriptor), { sha256: (0, node_crypto_1.createHash)("sha256").update(raw).digest("hex") });
                remaining -= descriptorBytes;
            }
        }
        if (detailBudget.truncationReason !== undefined)
            metadata.diagnostics.push("MethodTable memory hashing stopped at the parser work budget.");
        metadata.interfaces_omitted = interfacesOmitted;
        metadata.virtual_slots_omitted = slotsOmitted;
        metadata.truncated =
            discovered.truncated ||
                hydrationError !== null ||
                detailBudget.truncationReason !== undefined ||
                interfacesOmitted > 0 ||
                slotsOmitted > 0 ||
                metadata.derived_memory === null;
        if (metadata.truncated)
            metadata.status = "partial";
        if (Buffer.byteLength(JSON.stringify(metadata)) > maximumBytes) {
            metadata.derived_memory = null;
            metadata.interfaces_omitted += metadata.interfaces.length;
            metadata.interfaces.length = 0;
            metadata.virtual_slots_omitted += metadata.virtual_slots.length;
            metadata.virtual_slots.length = 0;
            metadata.diagnostics.push("MethodTable detail rows were omitted because the final serialized report exceeded its byte budget.");
            metadata.truncated = true;
            metadata.status = "partial";
            if (Buffer.byteLength(JSON.stringify(metadata)) > maximumBytes)
                return undefined;
        }
        return metadata;
    };
    return { summary: summary, readTypeDetail: readTypeDetail };
};
exports.parseNativeAotPe = parseNativeAotPe;
