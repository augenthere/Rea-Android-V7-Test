"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.inspectAppleDispatchMetadata = exports.decodeAppleDispatchMetadata = void 0;
var node_crypto_1 = require("node:crypto");
var objcSwiftMetadata_js_1 = require("../domain/native/objcSwiftMetadata.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var BoundedFileBytes_js_1 = require("../process/BoundedFileBytes.js");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var AppleDispatchCoverage_js_1 = require("./AppleDispatchCoverage.js");
var AppleMachoFixups_js_1 = require("./AppleMachoFixups.js");
var AppleMachoSelection_js_1 = require("./AppleMachoSelection.js");
var AppleObjcDispatchFacets_js_1 = require("./AppleObjcDispatchFacets.js");
var AppleSwiftDispatchFacets_js_1 = require("./AppleSwiftDispatchFacets.js");
var AppleSwiftVtables_js_1 = require("./AppleSwiftVtables.js");
/** Decode validated little-endian 64-bit Apple Objective-C metadata without loading target code. */
var decodeAppleDispatchMetadata = function (bytes, maxRecords, provenance, architecture) {
    if (architecture === void 0) { architecture = "arm64"; }
    var layout = (0, AppleMachoSelection_js_1.parseMachoLayout)(bytes, architecture);
    var segments = layout.segments, sections = layout.sections, offset = layout.offset;
    var fixups = (0, AppleMachoFixups_js_1.parsePointerFixups)(bytes, layout.fixups, segments, layout.baseAddress);
    var u32 = function (address) { return bytes.readUInt32LE(offset(address, 4)); };
    var decodePointer = function (address) {
        return fixups.decode(address, bytes.readBigUInt64LE(offset(address, 8)));
    };
    /** Rebased target of a pointer; a bind to another image reads as 0. */
    var pointer = function (address) {
        var decodedPointer = decodePointer(address);
        return decodedPointer.kind === "rebase" ? decodedPointer.target : 0n;
    };
    var bound = function (address) {
        var decodedPointer = decodePointer(address);
        return decodedPointer.kind === "bind" ? decodedPointer : undefined;
    };
    var location = function (address) { return ({
        address: "0x".concat(address.toString(16)),
        file_offset: offset(address),
    }); };
    var evidence = function (address, description) { return [
        {
            kind: "binary_metadata",
            description: description,
            location: location(address),
            artifact_path: provenance.path,
            artifact_sha256: provenance.sha256,
        },
    ]; };
    var string = function (address) {
        var start = offset(address);
        var end = start;
        while (end < bytes.length && end - start < 4096 && bytes[end] !== 0)
            end++;
        if (end === bytes.length || end - start >= 4096)
            throw new RangeError("Unterminated or oversized metadata string");
        offset(address, end - start + 1);
        return new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(start, end));
    };
    var result = objcSwiftMetadata_js_1.objcSwiftMetadataSchema.parse({ db_save_result: null });
    var records = 0;
    var budget = {
        truncated: false,
        isFull: function () { return records >= maxRecords; },
        markTruncated: function () {
            budget.truncated = true;
        },
        admit: function () {
            if (records >= maxRecords) {
                budget.truncated = true;
                return false;
            }
            records++;
            return true;
        },
    };
    var readers = {
        u32: u32,
        i32: function (address) { return bytes.readInt32LE(offset(address, 4)); },
        u64: function (address) { return bytes.readBigUInt64LE(offset(address, 8)); },
        pointer: pointer,
        bound: bound,
        string: string,
        location: location,
        evidence: evidence,
        offset: offset,
    };
    var _a = (0, AppleObjcDispatchFacets_js_1.decodeObjcDispatchFacets)({
        bytes: bytes,
        sections: sections,
        segments: segments,
        readers: readers,
        budget: budget,
        maxListSlots: maxRecords,
        result: result,
    }), failures = _a.failures, categoryIssues = _a.categoryIssues, examined = _a.examined, categoriesExamined = _a.categoriesExamined, objcListScanTruncated = _a.objcListScanTruncated, objcClassListScanTruncated = _a.objcClassListScanTruncated;
    var swiftRelative = (0, AppleSwiftDispatchFacets_js_1.createSwiftRelativeReader)({
        bytes: bytes,
        readers: readers,
        budget: budget,
        result: result,
    });
    var swift = (0, AppleSwiftDispatchFacets_js_1.decodeSwiftDispatchFacets)({
        sections: sections,
        segments: segments,
        readers: readers,
        relative: swiftRelative,
        budget: budget,
        result: result,
    });
    var typeEntries = [];
    for (var _i = 0, _b = sections.filter(function (_a) {
        var name = _a.name;
        return name === "__swift5_types";
    }); _i < _b.length; _i++) {
        var section = _b[_i];
        if (section.size % 4 !== 0)
            throw new RangeError("Misaligned Swift type section");
        for (var index = 0; index < section.size / 4 && index < maxRecords; index++)
            typeEntries.push(section.address + BigInt(index * 4));
        if (section.size / 4 > maxRecords)
            budget.truncated = true;
    }
    var vtables = (0, AppleSwiftVtables_js_1.decodeSwiftClassVtables)({
        entries: typeEntries,
        result: result,
        readers: {
            u32: u32,
            relative: swiftRelative,
            string: string,
            location: location,
            evidence: evidence,
            admit: function () { return budget.admit(); },
            executable: function (address) {
                return segments.some(function (segment) {
                    return segment.executable &&
                        address >= segment.address &&
                        address < segment.address + segment.size;
                });
            },
        },
    });
    (0, AppleDispatchCoverage_js_1.pushDispatchCoverage)({
        result: result,
        failures: failures,
        categoryIssues: categoryIssues,
        examined: examined,
        categoriesExamined: categoriesExamined,
        objcListScanTruncated: objcListScanTruncated,
        objcClassListScanTruncated: objcClassListScanTruncated,
        truncated: budget.truncated,
        fixups: fixups,
        vtables: vtables,
        swift: swift,
    });
    return objcSwiftMetadata_js_1.objcSwiftMetadataSchema.parse(result);
};
exports.decodeAppleDispatchMetadata = decodeAppleDispatchMetadata;
/** Read digest-verified target bytes under a 64 MiB static metadata budget. */
var inspectAppleDispatchMetadata = function (target, maxRecords, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var maximumBytes, capacityError, handle, before, bytes, digest;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (target.kind !== "executable" || !(0, binaryTargetTypes_js_1.isMachOFormat)(target.format))
                    throw new TypeError("Apple dispatch metadata requires a Mach-O target");
                maximumBytes = 64 * 1024 * 1024;
                capacityError = function () {
                    return new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_native_dispatch_metadata", "memory", "Apple static metadata input exceeds its 64 MiB snapshot budget", { input_bytes: maximumBytes });
                };
                return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(target.path, {
                        symlinks: "reject",
                        signal: signal,
                    })];
            case 1:
                handle = _a.sent();
                _a.label = 2;
            case 2:
                _a.trys.push([2, , 5, 7]);
                return [4 /*yield*/, handle.stat()];
            case 3:
                before = _a.sent();
                if (before.size > maximumBytes)
                    throw capacityError();
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError("inspect_native_dispatch_metadata");
                return [4 /*yield*/, (0, BoundedFileBytes_js_1.readBoundedFileBytes)(handle, maximumBytes, signal)];
            case 4:
                bytes = _a.sent();
                if (bytes === undefined)
                    throw capacityError();
                digest = (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
                if (digest !== target.sha256)
                    throw new evidenceErrors_js_1.EvidenceIntegrityError("Apple metadata target digest changed after session binding");
                return [2 /*return*/, objcSwiftMetadata_js_1.nativeDispatchMetadataResultSchema.parse({
                        target_sha256: target.sha256,
                        provider: {
                            id: "native-macos",
                            name: "macOS native inspection utilities",
                            version: "apple-metadata-reader-1",
                        },
                        analysis_profile_digest: null,
                        result: (0, exports.decodeAppleDispatchMetadata)(bytes, maxRecords, { path: target.path, sha256: digest }, target.architecture),
                    })];
            case 5: return [4 /*yield*/, handle.close()];
            case 6:
                _a.sent();
                return [7 /*endfinally*/];
            case 7: return [2 /*return*/];
        }
    });
}); };
exports.inspectAppleDispatchMetadata = inspectAppleDispatchMetadata;
