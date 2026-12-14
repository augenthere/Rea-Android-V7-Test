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
exports.decodeObjcDispatchFacets = void 0;
var result_js_1 = require("../domain/result.js");
var AppleObjcCategories_js_1 = require("./AppleObjcCategories.js");
var AppleObjcProperties_js_1 = require("./AppleObjcProperties.js");
var AppleObjcProtocols_js_1 = require("./AppleObjcProtocols.js");
var hex = function (value) { return "0x".concat(value.toString(16)); };
var decoded = { status: "decoded", reason: null };
/** Admit the local class identity once for classes, superclasses and categories. */
var readLocalClass = function (read, address) {
    var ro = read.pointer(address + 32n) & ~7n;
    var name = read.string(read.pointer(ro + 24n));
    if (name.length === 0)
        throw new TypeError("Objective-C class at ".concat(hex(address), " has an empty name"));
    return { ro: ro, name: name };
};
/**
 * Resolve a class's superclass: a bind to `_OBJC_CLASS_$_Name` names a class
 * in another image; otherwise the pointer is a class_t in this image.
 */
var resolveSuperclass = function (read, address, className, failures) {
    var external = (0, AppleObjcCategories_js_1.boundClassName)(read, address + 8n);
    if (external !== undefined)
        return { name: external, address: null };
    var superclass = read.pointer(address + 8n);
    if (superclass === 0n)
        return { name: null, address: null };
    try {
        return {
            name: readLocalClass(read, superclass).name,
            address: hex(superclass),
        };
    }
    catch (cause) {
        failures.push("Superclass pointer ".concat(hex(superclass), " of ").concat(className, " could not be decoded: ").concat(cause instanceof Error ? cause.message : String(cause)));
        return { name: null, address: hex(superclass) };
    }
};
/** Decode Objective-C protocol lists, classlists, methods, and ivars into `result`. */
var decodeObjcDispatchFacets = function (input) {
    var bytes = input.bytes, sections = input.sections, segments = input.segments, read = input.readers, budget = input.budget, maxListSlots = input.maxListSlots, result = input.result;
    var failures = [];
    var categoryIssues = [];
    var examined = 0;
    var methods = function (list, className, methodType, category) {
        var _a;
        var selectors = [];
        if (list === 0n)
            return selectors;
        var flags = read.u32(list), count = read.u32(list + 4n), relative = (flags & 0x80000000) !== 0;
        var stride = flags & 0xfffc;
        if (stride !== (relative ? 12 : 24))
            throw new TypeError("Unsupported method stride/flags at ".concat(hex(list)));
        var _loop_1 = function (index) {
            if (!budget.admit())
                return "break";
            var entry = list + 8n + BigInt(index * stride);
            var rel = function (field) {
                var displacement = bytes.readInt32LE(read.offset(field, 4));
                var target = field + BigInt(displacement);
                var fileOffset = null;
                try {
                    fileOffset = read.offset(target);
                }
                catch (cause) {
                    // best-effort cleanup: serialized target remains unresolved.
                    void cause;
                }
                if (budget.admit())
                    result.relative_pointers.push({
                        field: read.location(field),
                        target: { address: hex(target), file_offset: fileOffset },
                        displacement: displacement,
                        indirectable: false,
                        indirect: false,
                        decode: fileOffset === null
                            ? { status: "partial", reason: "relative_target_unmapped" }
                            : decoded,
                        evidence: read.evidence(field, "Signed-relative Objective-C method-list pointer"),
                    });
                return target;
            };
            var selectorAddress = relative ? rel(entry) : read.pointer(entry);
            if (relative && (flags & 0x40000000) === 0)
                selectorAddress = read.pointer(selectorAddress);
            var implementation = relative
                ? rel(entry + 8n)
                : read.pointer(entry + 16n);
            var implementationLocation = null;
            try {
                if (!segments.some(function (segment) {
                    return segment.executable &&
                        implementation >= segment.address &&
                        implementation < segment.address + segment.size;
                }))
                    throw new RangeError("Method implementation is not in an executable segment");
                implementationLocation = read.location(implementation);
            }
            catch (cause) {
                // best-effort cleanup: external/chained pointers remain unresolved.
                void cause;
            }
            var selector = read.string(selectorAddress);
            if (selector.length === 0)
                throw new TypeError("Objective-C method has an empty selector");
            selectors.push(selector);
            result.objc_dispatch_implementations.push(__assign(__assign({ class_name: className, selector: selector, method_type: methodType }, (category === undefined ? {} : { category: category })), { implementation_address: (_a = implementationLocation === null || implementationLocation === void 0 ? void 0 : implementationLocation.address) !== null && _a !== void 0 ? _a : null, location: read.location(entry), decode: implementationLocation === null
                    ? {
                        status: "partial",
                        reason: "implementation_pointer_unmapped_or_encoded",
                    }
                    : decoded, evidence: read.evidence(entry, relative
                    ? "Encoded relative Objective-C method entry"
                    : "Encoded absolute Objective-C method entry") }));
        };
        for (var index = 0; index < count; index++) {
            var state_1 = _loop_1(index);
            if (state_1 === "break")
                break;
        }
        return selectors;
    };
    var protocolReader = (0, AppleObjcProtocols_js_1.createObjcProtocolReader)({
        readers: {
            u32: read.u32,
            pointer: read.pointer,
            string: read.string,
            location: read.location,
            evidence: read.evidence,
            admit: function () { return budget.admit(); },
            i32: read.i32,
            u64: read.u64,
        },
        result: result,
        failures: failures,
    });
    // Each list scan has its own slot bound: zero and duplicate pointers do
    // not produce records, but still consume pointer-reading work. The bound
    // is per list so one list's slots cannot starve the other list's scan.
    // Record decoders retain their existing admission ownership.
    var objcListScanTruncated = false;
    var objcClassListScanTruncated = false;
    var createListSlotReader = function () {
        var listSlotsExamined = 0;
        return function (field) {
            if (listSlotsExamined >= maxListSlots) {
                objcListScanTruncated = true;
                return (0, result_js_1.err)("exhausted");
            }
            listSlotsExamined++;
            try {
                return (0, result_js_1.ok)(read.pointer(field));
            }
            catch (cause) {
                var admitted = budget.admit();
                failures.push("".concat(hex(field), ": ").concat(cause instanceof Error ? cause.message : String(cause)));
                return (0, result_js_1.err)(admitted ? "unmapped" : "exhausted");
            }
        };
    };
    var readProtocolListSlot = createListSlotReader();
    var readClassListSlot = createListSlotReader();
    for (var _i = 0, _a = sections.filter(function (_a) {
        var name = _a.name;
        return name === "__objc_protolist";
    }); _i < _a.length; _i++) {
        var section = _a[_i];
        if (section.size % 8 !== 0)
            throw new RangeError("Misaligned Objective-C protocol list");
        for (var index = 0; index < section.size / 8; index++) {
            if (budget.isFull()) {
                budget.markTruncated();
                break;
            }
            var field = section.address + BigInt(index * 8);
            var pointer = readProtocolListSlot(field);
            if (!pointer.ok) {
                if (pointer.error === "exhausted")
                    break;
                continue;
            }
            try {
                protocolReader.record(pointer.value);
            }
            catch (cause) {
                // record() admits the slot itself before decoding, so admitting
                // again here would count one protocol twice.
                failures.push("".concat(hex(field), ": ").concat(cause instanceof Error ? cause.message : String(cause)));
            }
        }
    }
    var visited = new Set();
    var readClass = function (address, meta) {
        if (meta === void 0) { meta = false; }
        if (address === 0n || visited.has(hex(address)) || !budget.admit())
            return;
        visited.add(hex(address));
        var _a = readLocalClass(read, address), ro = _a.ro, name = _a.name;
        var root = (read.u32(ro) & 2) !== 0;
        var superclass = resolveSuperclass(read, address, name, failures);
        if (superclass.name === null && superclass.address === null && !root)
            failures.push("Superclass of ".concat(name, " requires external binding resolution"));
        var ivarList = read.pointer(ro + 48n);
        var ivarCount = meta ? null : 0;
        if (ivarList !== 0n && !meta) {
            var stride = read.u32(ivarList), count = read.u32(ivarList + 4n);
            if (stride !== 32)
                throw new TypeError("Unsupported Objective-C ivar entry size");
            ivarCount = count;
            for (var index = 0; index < count; index++) {
                if (!budget.admit())
                    break;
                var entry = ivarList + 8n + BigInt(index * stride);
                var encodedOffset = read.pointer(entry);
                var value = null;
                try {
                    value = read.u32(encodedOffset);
                }
                catch (cause) {
                    // Unresolved offsets are recorded; the cause adds no identity.
                    void cause;
                    failures.push("Unresolved ivar offset pointer ".concat(hex(encodedOffset)));
                }
                var ivarName = read.string(read.pointer(entry + 8n));
                if (ivarName.length === 0)
                    throw new TypeError("Objective-C ivar has an empty name");
                var alignment = read.u32(entry + 24n);
                result.objc_ivars.push({
                    class_name: name,
                    name: ivarName,
                    type_encoding: read.string(read.pointer(entry + 16n)),
                    offset: value,
                    size: read.u32(entry + 28n),
                    // objc4 ivar_t::alignment(): ~0 means word alignment (8 for 32-byte entries).
                    alignment: alignment === 0xffffffff
                        ? 8
                        : alignment < 31
                            ? Math.pow(2, alignment)
                            : null,
                    location: read.location(entry),
                    decode: value === null
                        ? { status: "partial", reason: "ivar_offset_pointer_unresolved" }
                        : decoded,
                    evidence: read.evidence(entry, "Objective-C ivar entry and encoded offset storage"),
                });
            }
        }
        methods(read.pointer(ro + 32n), name, meta ? "class" : "instance");
        result.objc_classes.push({
            name: name,
            super_class: superclass.name,
            is_meta_class: meta,
            is_root_class: root,
            methods: result.objc_dispatch_implementations
                .filter(function (item) {
                return item.class_name === name &&
                    item.method_type === (meta ? "class" : "instance");
            })
                .map(function (item) { return ({
                selector: item.selector,
                method_type: item.method_type,
                address: item.implementation_address !== null &&
                    BigInt(item.implementation_address) <=
                        BigInt(Number.MAX_SAFE_INTEGER)
                    ? Number(BigInt(item.implementation_address))
                    : null,
                is_required: null,
                is_optional: null,
            }); }),
            properties: (0, AppleObjcProperties_js_1.readObjcPropertiesOf)(read, read.pointer(ro + 64n), {
                owner: name,
                admit: function () { return budget.admit(); },
                issues: categoryIssues,
                location: hex(read.pointer(ro + 64n)),
            }),
            protocols: protocolReader.list(read.pointer(ro + 40n)),
            ivar_count: ivarCount,
            instance_size: read.u32(ro + 8n),
            location: read.location(address),
            superclass_address: superclass.address,
            metaclass_address: meta ? null : hex(read.pointer(address)),
            decode: superclass.name === null && !root
                ? { status: "partial", reason: "superclass_binding_unresolved" }
                : decoded,
            evidence: read.evidence(address, "Objective-C class and class_ro_t records"),
        });
        if (!meta) {
            try {
                readClass(read.pointer(address), true);
            }
            catch (cause) {
                failures.push("Metaclass of ".concat(name, ": ").concat(cause instanceof Error ? cause.message : String(cause)));
            }
        }
    };
    for (var _b = 0, _c = sections.filter(function (_a) {
        var name = _a.name;
        return name === "__objc_classlist";
    }); _b < _c.length; _b++) {
        var section = _c[_b];
        if (section.size % 8 !== 0)
            throw new RangeError("Misaligned Objective-C class-list size");
        for (var index = 0; index < section.size / 8; index++) {
            if (budget.isFull()) {
                budget.markTruncated();
                break;
            }
            var field = section.address + BigInt(index * 8);
            var pointer = readClassListSlot(field);
            if (pointer.ok || pointer.error === "unmapped")
                examined++;
            if (!pointer.ok) {
                if (pointer.error === "exhausted") {
                    objcClassListScanTruncated = true;
                    break;
                }
                continue;
            }
            try {
                readClass(pointer.value);
            }
            catch (cause) {
                // The slot was already admitted inside readClass before anything
                // could throw (its admit runs before the first pointer read), so
                // admitting again here would count one class twice: at the budget
                // boundary it would break before appending the failure reason, and
                // with larger limits malformed classes would starve valid ones.
                failures.push("".concat(hex(field), ": ").concat(cause instanceof Error ? cause.message : String(cause)));
            }
        }
    }
    var categoriesExamined = (0, AppleObjcCategories_js_1.decodeObjcCategories)({
        sections: sections,
        read: read,
        result: result,
        issues: categoryIssues,
        admit: function () { return budget.admit(); },
        methods: methods,
        protocols: function (list) { return protocolReader.list(list); },
        localClassName: function (address) { return readLocalClass(read, address).name; },
    });
    return {
        failures: failures,
        categoryIssues: categoryIssues,
        examined: examined,
        categoriesExamined: categoriesExamined,
        objcListScanTruncated: objcListScanTruncated,
        objcClassListScanTruncated: objcClassListScanTruncated,
    };
};
exports.decodeObjcDispatchFacets = decodeObjcDispatchFacets;
