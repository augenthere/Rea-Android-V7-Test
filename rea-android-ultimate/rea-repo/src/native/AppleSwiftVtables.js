"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeSwiftClassVtables = void 0;
var AppleDispatchDecodeFacts_js_1 = require("./AppleDispatchDecodeFacts.js");
/** Decode non-generic, non-resilient Swift class vtable descriptors without instantiating metadata. */
var decodeSwiftClassVtables = function (input) {
    var read = input.readers, result = input.result;
    var failures = [];
    var issues = [];
    var examined = 0;
    var decoded = 0;
    for (var _i = 0, _a = input.entries; _i < _a.length; _i++) {
        var field = _a[_i];
        if (!read.admit()) {
            failures.push("max_records_reached");
            issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("swift_class_vtable_descriptors", "record_budget_exhausted", "max_records_reached", "0x".concat(field.toString(16))));
            break;
        }
        examined++;
        try {
            var descriptor = read.relative(field);
            var flags = read.u32(descriptor);
            if ((flags & 31) !== 16)
                continue;
            var specific = flags >>> 16;
            if ((flags & 0x80) !== 0 || (specific & 0x2000) !== 0)
                throw new TypeError("Generic class or resilient superclass metadata is unsupported");
            if ((specific & 0x8000) === 0)
                continue;
            var initialization = specific & 3;
            if (initialization === 3)
                throw new TypeError("Unknown metadata initialization kind");
            var header = descriptor +
                44n +
                BigInt(initialization === 1 ? 12 : initialization === 2 ? 4 : 0);
            var tableOffset = read.u32(header);
            var count = read.u32(header + 4n);
            var positiveWords = read.u32(descriptor + 28n);
            if (count > 20000 || tableOffset + count > positiveWords)
                throw new RangeError("Swift vtable count or offset exceeds declared metadata bounds");
            var owner = read.string(read.relative(descriptor + 8n));
            if (owner.length === 0)
                throw new RangeError("Swift class vtable descriptor class name is empty");
            for (var index = 0; index < count; index++) {
                var entry = header + 8n + BigInt(index * 8);
                if (!read.admit()) {
                    failures.push("max_records_reached");
                    issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("swift_class_vtable_descriptors", "record_budget_exhausted", "max_records_reached", "0x".concat(entry.toString(16))));
                    break;
                }
                var methodFlags = read.u32(entry);
                // Async slots reference async descriptors; coroutine and future kinds need separate decoders.
                var synchronous = (methodFlags & 0x40) === 0 && (methodFlags & 15) <= 3;
                var implementation = read.relative(entry + 4n);
                var resolved = synchronous && read.executable(implementation);
                result.swift_dispatch_slots.push({
                    owner: owner,
                    table_kind: "class_vtable",
                    slot_index: tableOffset + index,
                    requirement: null,
                    implementation: null,
                    implementation_address: resolved
                        ? "0x".concat(implementation.toString(16))
                        : null,
                    thunk_address: null,
                    location: read.location(entry),
                    decode: resolved
                        ? { status: "decoded", reason: null }
                        : {
                            status: "partial",
                            reason: "Async, coroutine, external or unmapped vtable implementation is unresolved",
                        },
                    evidence: read.evidence(entry, "Swift class vtable method descriptor; slot index is a metadata word offset, not a source method ordinal"),
                });
                if (resolved)
                    decoded++;
                else
                    issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("swift_class_vtable_descriptors", "vtable_implementation_unresolved", "Async, coroutine, external or unmapped vtable implementation is unresolved", "0x".concat(entry.toString(16))));
            }
            if ((specific & 0x4000) !== 0) {
                failures.push("".concat(owner, ": inherited override descriptors are unsupported"));
                issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("swift_class_vtable_descriptors", "inherited_override_descriptors_unsupported", "Inherited override descriptors are unsupported", "0x".concat(descriptor.toString(16))));
            }
        }
        catch (cause) {
            var message = cause instanceof Error ? cause.message : String(cause);
            failures.push("0x".concat(field.toString(16), ": ").concat(message));
            issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("swift_class_vtable_descriptors", "vtable_decode_failed", message, "0x".concat(field.toString(16))));
        }
    }
    return {
        facet: "swift_class_vtable_descriptors",
        examined: examined,
        decoded: decoded,
        exhaustive: issues.length === 0,
        issues: issues,
    };
};
exports.decodeSwiftClassVtables = decodeSwiftClassVtables;
