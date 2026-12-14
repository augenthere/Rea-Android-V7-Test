"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeSwiftDispatchFacets = exports.createSwiftRelativeReader = void 0;
var AppleDispatchDecodeFacts_js_1 = require("./AppleDispatchDecodeFacts.js");
var hex = function (value) { return "0x".concat(value.toString(16)); };
var decoded = { status: "decoded", reason: null };
/** Create a Swift ABI signed-relative pointer decoder that records relative_pointers. */
var createSwiftRelativeReader = function (input) {
    var bytes = input.bytes, read = input.readers, budget = input.budget, result = input.result;
    return function (field, indirectable) {
        if (indirectable === void 0) { indirectable = false; }
        var displacement = bytes.readInt32LE(read.offset(field, 4));
        var indirect = indirectable && (displacement & 1) !== 0;
        var target = displacement === 0
            ? 0n
            : field + BigInt(indirectable ? displacement & ~1 : displacement);
        var fileOffset = null;
        var reason = null;
        try {
            if (indirect && target !== 0n)
                target = read.pointer(target);
            if (target !== 0n)
                fileOffset = read.offset(target);
        }
        catch (cause) {
            reason = cause instanceof Error ? cause.message : String(cause);
        }
        if (budget.admit())
            result.relative_pointers.push({
                field: read.location(field),
                target: {
                    address: target === 0n ? null : hex(target),
                    file_offset: fileOffset,
                },
                displacement: displacement,
                indirectable: indirectable,
                indirect: indirect,
                decode: reason === null ? decoded : { status: "partial", reason: reason },
                evidence: read.evidence(field, "Swift ABI signed-relative metadata pointer"),
            });
        if (reason !== null)
            throw new RangeError(reason);
        return target;
    };
};
exports.createSwiftRelativeReader = createSwiftRelativeReader;
/** Decode `__swift5_proto` conformances and static witness slots into `result`. */
var decodeSwiftDispatchFacets = function (input) {
    var sections = input.sections, segments = input.segments, read = input.readers, relative = input.relative, budget = input.budget, result = input.result;
    var swiftFailures = [];
    var issues = [];
    var swiftExamined = 0;
    var decodedRecords = 0;
    for (var _i = 0, _a = sections.filter(function (_a) {
        var name = _a.name;
        return name === "__swift5_proto";
    }); _i < _a.length; _i++) {
        var section = _a[_i];
        if (section.size % 4 !== 0)
            throw new RangeError("Misaligned Swift conformance section");
        for (var index = 0; index < section.size / 4; index++) {
            if (!budget.admit())
                break;
            swiftExamined++;
            var field = section.address + BigInt(index * 4);
            try {
                var descriptor = relative(field);
                var flags = read.u32(descriptor + 12n);
                var protocol = relative(descriptor, true);
                if ((read.u32(protocol) & 31) !== 3)
                    throw new TypeError("Unsupported Swift protocol descriptor kind");
                var protocolName = read.string(relative(protocol + 8n));
                var typeKind = (flags >>> 3) & 7;
                if (typeKind !== 0 && typeKind !== 1)
                    throw new TypeError("Unsupported Swift conformance type-reference kind");
                var type = relative(descriptor + 4n);
                if (typeKind === 1)
                    type = read.pointer(type);
                if (![16, 17, 18].includes(read.u32(type) & 31))
                    throw new TypeError("Unsupported Swift type descriptor kind");
                var typeName = read.string(relative(type + 8n));
                var witness = relative(descriptor + 8n);
                var staticWitness = witness !== 0n &&
                    (flags & ~0x38) === 0 &&
                    (read.u32(type) & 0x80) === 0;
                var witnessReason = staticWitness
                    ? null
                    : "Conditional, generic, resilient or missing static witness table is not decoded";
                if (staticWitness && read.pointer(witness) !== descriptor)
                    witnessReason =
                        "Witness-table conformance header is unresolved or encoded";
                var conformanceDecode = witnessReason === null
                    ? { status: "decoded", reason: null }
                    : { status: "partial", reason: witnessReason };
                result.swift_conformances.push({
                    type_name: typeName,
                    protocol_name: protocolName,
                    module: null,
                    witness_table: witness === 0n
                        ? { address: null, file_offset: null }
                        : read.location(witness),
                    location: read.location(descriptor),
                    decode: conformanceDecode,
                    evidence: read.evidence(descriptor, "Swift protocol conformance descriptor and directly encoded type/protocol names"),
                });
                if (conformanceDecode.status === "decoded")
                    decodedRecords++;
                if (witnessReason !== null) {
                    swiftFailures.push("".concat(typeName, ": ").concat(witnessReason));
                    issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("swift_conformances_static_witness_slots", "conformance_decode_partial", witnessReason, hex(descriptor)));
                    continue;
                }
                var count = read.u32(protocol + 16n);
                var signatureCount = read.u32(protocol + 12n);
                if (count > 20000 || signatureCount > 20000)
                    throw new RangeError("Swift witness requirement count exceeds 20000");
                var _loop_1 = function (slot) {
                    if (!budget.admit())
                        return "break";
                    var entry = witness + BigInt((slot + 1) * 8);
                    var implementation = read.pointer(entry);
                    var requirementFlags = read.u32(protocol + 24n + BigInt(signatureCount * 12 + slot * 8));
                    var kind = requirementFlags & 15;
                    var synchronousFunction = kind >= 1 && kind <= 4 && (requirementFlags & 0x20) === 0;
                    var executable = synchronousFunction &&
                        segments.some(function (segment) {
                            return segment.executable &&
                                implementation >= segment.address &&
                                implementation < segment.address + segment.size;
                        });
                    var slotDecode = executable
                        ? { status: "decoded", reason: null }
                        : {
                            status: "partial",
                            reason: "Witness slot is non-function, async, nil, external, authenticated or encoded; implementation target is unresolved",
                        };
                    result.swift_dispatch_slots.push({
                        owner: "".concat(typeName, ": ").concat(protocolName),
                        table_kind: "witness_table",
                        slot_index: slot + 1,
                        requirement: null,
                        implementation: null,
                        implementation_address: executable ? hex(implementation) : null,
                        thunk_address: null,
                        location: read.location(entry),
                        decode: slotDecode,
                        evidence: read.evidence(entry, "Static Swift witness slot, indexed after the conformance-descriptor header"),
                    });
                    if (slotDecode.status !== "decoded")
                        issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("swift_conformances_static_witness_slots", "witness_slot_unresolved", slotDecode.reason, hex(entry)));
                };
                for (var slot = 0; slot < count; slot++) {
                    var state_1 = _loop_1(slot);
                    if (state_1 === "break")
                        break;
                }
            }
            catch (cause) {
                var message = cause instanceof Error ? cause.message : String(cause);
                swiftFailures.push("".concat(hex(field), ": ").concat(message));
                issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("swift_conformances_static_witness_slots", "conformance_decode_failed", message, hex(field)));
            }
        }
    }
    return {
        facet: "swift_conformances_static_witness_slots",
        examined: swiftExamined,
        decoded: decodedRecords,
        exhaustive: !budget.truncated && issues.length === 0,
        issues: issues,
    };
};
exports.decodeSwiftDispatchFacets = decodeSwiftDispatchFacets;
