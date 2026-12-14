"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.methodBody = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedMemberInstructionDecoder_js_1 = require("./ManagedMemberInstructionDecoder.js");
var ManagedExceptionRegionValidation_js_1 = require("./ManagedExceptionRegionValidation.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var bodyStatus = function (decodedIssue, truncatedInstructions, exceptionRegions) {
    if (decodedIssue !== null || (exceptionRegions === null || exceptionRegions === void 0 ? void 0 : exceptionRegions.status) === "malformed")
        return "malformed";
    if (truncatedInstructions > 0)
        return "partial";
    return "present";
};
var readMethodBodyHeader = function (bytes, offset) {
    var first = bytes.readUInt8(offset);
    if ((first & 3) === 2)
        return {
            format: "tiny",
            size: 1,
            flags: 0,
            maxStack: 8,
            ilSize: first >> 2,
            localSig: 0,
        };
    if ((first & 3) !== 3)
        throw new RangeError("Unsupported method body header");
    if (offset > bytes.length - 12)
        throw new RangeError("Fat method body header leaves artifact");
    var flagsAndSize = bytes.readUInt16LE(offset);
    var headerDwords = flagsAndSize >>> 12;
    if (headerDwords < 3)
        throw new RangeError("Fat method body header is smaller than 12 bytes");
    var size = headerDwords * 4;
    if (offset > bytes.length - size)
        throw new RangeError("Method body header leaves artifact");
    return {
        format: "fat",
        size: size,
        flags: flagsAndSize & 0x0fff,
        maxStack: bytes.readUInt16LE(offset + 2),
        ilSize: bytes.readUInt32LE(offset + 4),
        localSig: bytes.readUInt32LE(offset + 8),
    };
};
/** Decode admitted managed CIL, retaining unavailable implementation metadata as partial. */
var methodBody = function (bytes, pe, rva, implementation, budget) {
    var _a, _b, _c, _d;
    if (implementation === void 0) { implementation = {
        implFlags: 0,
        flags: 0,
    }; }
    // Without CIL there is nothing left unscanned.
    if (rva === 0)
        return { body: emptyMethodBody(rva, "absent", null), scanned: true };
    var native = (implementation.implFlags & 7) !== 0 ||
        (implementation.flags & 0x2000) !== 0;
    if (native) {
        var issue = "CIL decoding is unavailable for native, runtime, unmanaged, or P/Invoke implementations";
        return { body: emptyMethodBody(rva, "partial", issue), scanned: true };
    }
    try {
        var offset = pe.rvaToOffset(rva, 1, "method.body");
        var methodExtent = pe.rvaAvailableBytes(rva, "method.body");
        var header = readMethodBodyHeader(bytes, offset);
        if (header.size > methodExtent ||
            header.ilSize > methodExtent - header.size)
            throw new RangeError("Method body leaves file-backed PE section data");
        var ilOffset_1 = offset + header.size;
        if (ilOffset_1 > bytes.length - header.ilSize)
            throw new RangeError("Method IL bytes leave artifact");
        var il = bytes.subarray(ilOffset_1, ilOffset_1 + header.ilSize);
        // Bound the actual instruction records before allocating them. One raw
        // byte is only an upper bound on count; wide operands do not create a
        // separate instruction for every byte. Retained output is charged below.
        var decoded = (0, ManagedMemberInstructionDecoder_js_1.decodeInstructions)(il, budget === undefined
            ? undefined
            : function (start) { return budget.admitTransient(256, ilOffset_1 + start); });
        var opcodeCounts = {};
        for (var _i = 0, _e = decoded.parsed; _i < _e.length; _i++) {
            var instruction = _e[_i];
            opcodeCounts[instruction.opcode] =
                ((_a = opcodeCounts[instruction.opcode]) !== null && _a !== void 0 ? _a : 0) + 1;
        }
        var anchors = decoded.parsed
            .filter(function (instruction) { return instruction.operandKind !== "none"; })
            .map(function (instruction) { return ({
            il_offset: instruction.offset,
            opcode: instruction.opcode,
            operand_kind: instruction.operandKind,
            operand: instruction.operand,
        }); });
        var normalized = Buffer.from(JSON.stringify(decoded.parsed.map(function (_a) {
            var opcode = _a.opcode, operandKind = _a.operandKind, operand = _a.operand;
            return [
                opcode,
                operandKind,
                operand,
            ];
        })), "utf8");
        var methodEnd = ilOffset_1 + header.ilSize;
        var sectionOffset = Math.ceil(methodEnd / 4) * 4;
        var exceptionRegions = header.format === "fat" && (header.flags & 8) !== 0
            ? (0, ManagedExceptionRegionValidation_js_1.validateExceptionRegionRanges)((0, ManagedMemberInstructionDecoder_js_1.parseExceptionRegions)(bytes, sectionOffset, offset + methodExtent, budget), header.ilSize, decoded.instructionStarts)
            : null;
        var status_1 = bodyStatus(decoded.issue, decoded.truncated, exceptionRegions);
        var body = {
            status: status_1,
            header_format: header.format,
            rva: rva,
            file_offset: offset,
            max_stack: header.maxStack,
            init_locals: (header.flags & 0x10) !== 0,
            local_var_sig_token: header.localSig === 0
                ? null
                : "0x".concat(header.localSig.toString(16).padStart(8, "0")),
            il_size: header.ilSize,
            il_sha256: (0, ManagedMetadataHeaps_js_1.sha256Bytes)(il),
            normalized_il_sha256: status_1 === "present" ? (0, ManagedMetadataHeaps_js_1.sha256Bytes)(normalized) : null,
            instruction_count: decoded.count,
            decoded_instruction_count: decoded.parsed.length,
            truncated_instructions: decoded.truncated,
            opcode_counts: opcodeCounts,
            anchors: anchors,
            exception_regions: (_b = exceptionRegions === null || exceptionRegions === void 0 ? void 0 : exceptionRegions.regions) !== null && _b !== void 0 ? _b : [],
            issue: (_d = (_c = decoded.issue) !== null && _c !== void 0 ? _c : ((exceptionRegions === null || exceptionRegions === void 0 ? void 0 : exceptionRegions.status) === "malformed"
                ? exceptionRegions.issue
                : null)) !== null && _d !== void 0 ? _d : (decoded.truncated > 0
                ? "Instruction decoding stopped before the end of the method body"
                : null),
        };
        return {
            body: budget === undefined ? body : (0, ManagedDecodeBudget_js_1.admitManagedProjection)(body, budget),
            scanned: decoded.issue === null && decoded.truncated === 0,
        };
    }
    catch (cause) {
        if (cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure &&
            cause.issue.code === "resource-limit")
            throw cause;
        if (!(cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure) &&
            !(cause instanceof RangeError))
            throw cause;
        return {
            body: emptyMethodBody(rva, "malformed", cause instanceof Error ? cause.message : "Method body parse failed"),
            scanned: false,
        };
    }
    finally {
        // IL and exception-section bookkeeping coexist until the body is built.
        budget === null || budget === void 0 ? void 0 : budget.releaseTransient();
    }
};
exports.methodBody = methodBody;
var emptyMethodBody = function (rva, status, issue) { return ({
    status: status,
    header_format: status === "absent" ? "none" : "unknown",
    rva: rva,
    file_offset: null,
    max_stack: null,
    init_locals: null,
    local_var_sig_token: null,
    il_size: 0,
    il_sha256: null,
    normalized_il_sha256: null,
    instruction_count: 0,
    decoded_instruction_count: 0,
    truncated_instructions: 0,
    opcode_counts: {},
    anchors: [],
    exception_regions: [],
    issue: issue,
}); };
