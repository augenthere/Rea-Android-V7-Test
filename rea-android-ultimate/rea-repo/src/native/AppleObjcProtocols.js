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
exports.createObjcProtocolReader = void 0;
/** Read protocol lists and absolute protocol method declarations with cycle-safe identities. */
var createObjcProtocolReader = function (input) {
    var read = input.readers, result = input.result, failures = input.failures;
    var visited = new Set();
    var name = function (address) { return read.string(read.pointer(address + 8n)); };
    var list = function (address) {
        if (address === 0n)
            return [];
        // `count` is plain uintptr_t data, not a pointer fixup.
        var count = read.u64(address);
        if (count > 20000n)
            throw new RangeError("Protocol list exceeds 20000 entries");
        var names = [];
        for (var index = 0n; index < count; index++) {
            if (!read.admit())
                break;
            var protocol = read.pointer(address + 8n + index * 8n);
            names.push(name(protocol));
            record(protocol);
        }
        return names;
    };
    var methods = function (address, required, instance, 
    /** Entries skipped for an empty selector, reported by the declaring protocol. */
    emptySelectors) {
        var output = [];
        if (address === 0n)
            return output;
        var flags = read.u32(address), count = read.u32(address + 4n);
        var relative = (flags & 0x80000000) !== 0;
        var stride = flags & 0xfffc;
        if (stride !== (relative ? 12 : 24))
            throw new TypeError("Unsupported Objective-C protocol method entry size");
        for (var index = 0; index < count; index++) {
            if (!read.admit())
                break;
            var entry = address + 8n + BigInt(index * stride);
            var selector = relative
                ? entry + BigInt(read.i32(entry))
                : read.pointer(entry);
            if (relative && (flags & 0x40000000) === 0)
                selector = read.pointer(selector);
            // One empty selector is reported on its own, so the protocol and its
            // other method declarations keep their decoded records.
            var selectorName = read.string(selector);
            if (selectorName.length === 0) {
                emptySelectors.push("".concat(required ? "required" : "optional", " ").concat(instance ? "instance" : "class", " method ").concat(String(index), " at 0x").concat(entry.toString(16), " has an empty selector"));
                continue;
            }
            output.push({
                selector: selectorName,
                method_type: instance ? "instance" : "class",
                address: null,
                is_required: required,
                is_optional: !required,
            });
        }
        return output;
    };
    var record = function (address) {
        if (address === 0n || visited.has(address) || !read.admit())
            return;
        visited.add(address);
        try {
            if (read.u32(address + 64n) < 72)
                throw new RangeError("Truncated Objective-C protocol declaration");
            var protocolName = name(address);
            // Adopted protocols are independent declarations; decode them before
            // rejecting a parent whose own name is empty.
            var adopted = list(read.pointer(address + 16n));
            if (protocolName.length === 0)
                throw new TypeError("Objective-C protocol has an empty name");
            var skipped = [];
            var required = __spreadArray(__spreadArray([], methods(read.pointer(address + 24n), true, true, skipped), true), methods(read.pointer(address + 32n), true, false, skipped), true);
            var optional = __spreadArray(__spreadArray([], methods(read.pointer(address + 40n), false, true, skipped), true), methods(read.pointer(address + 48n), false, false, skipped), true);
            for (var _i = 0, skipped_1 = skipped; _i < skipped_1.length; _i++) {
                var message = skipped_1[_i];
                failures.push("Protocol 0x".concat(address.toString(16), ": Objective-C protocol ").concat(protocolName, " ").concat(message));
            }
            result.objc_protocols.push({
                name: protocolName,
                methods: required,
                optional_methods: optional,
                properties: [],
            });
            result.objc_protocol_records.push({
                name: protocolName,
                adopted_protocols: adopted,
                methods: required,
                optional_methods: optional,
                location: read.location(address),
                decode: skipped.length === 0
                    ? { status: "decoded", reason: null }
                    : { status: "partial", reason: "protocol_method_selector_empty" },
                evidence: read.evidence(address, "Objective-C protocol declaration and encoded method lists; IMP fields are not handler targets"),
            });
        }
        catch (cause) {
            failures.push("Protocol 0x".concat(address.toString(16), ": ").concat(cause instanceof Error ? cause.message : String(cause)));
        }
    };
    return { list: list, record: record };
};
exports.createObjcProtocolReader = createObjcProtocolReader;
