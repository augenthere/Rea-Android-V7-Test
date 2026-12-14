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
exports.signature = exports.signatureGenericArity = exports.methodGenericArity = exports.specSignature = exports.readCompressed = exports.parseTypes = exports.typeRanges = exports.fullName = void 0;
var node_crypto_1 = require("node:crypto");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedTypeNesting_js_1 = require("./ManagedTypeNesting.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedMemberPointers_js_1 = require("./ManagedMemberPointers.js");
var rowRange = function (table, start, end) {
    var _a;
    var total = (_a = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _a !== void 0 ? _a : 0;
    if (start === null || end === null)
        return { first: null, last: null, count: 0 };
    var lastExclusive = Math.min(end, total + 1);
    if (start >= lastExclusive)
        return { first: null, last: null, count: 0 };
    return {
        first: start,
        last: lastExclusive - 1,
        count: lastExclusive - start,
    };
};
var fullName = function (namespace, name) {
    return namespace.length === 0 ? name : "".concat(namespace, ".").concat(name);
};
exports.fullName = fullName;
var readTypeRange = function (bytes, layout, row, issues, memberLists) {
    var _a, _b, _c, _d, _e;
    var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 2, row);
    cursor.readUInt32();
    var nameIndex = cursor.readIndex(layout.stringIndexSize);
    var namespaceIndex = cursor.readIndex(layout.stringIndexSize);
    var declaredName = (_a = (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
        return (0, exports.fullName)((0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, namespaceIndex, layout.strings.size), (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, nameIndex, layout.strings.size));
    }, issues)) !== null && _a !== void 0 ? _a : null;
    cursor.readIndex(layout.codedIndexSize("TypeDefOrRef"));
    var current = memberLists.entries[row - 1];
    return {
        token: (0, ManagedMetadataHeaps_js_1.metadataToken)(2, row),
        fullName: declaredName,
        fieldStart: (_b = current === null || current === void 0 ? void 0 : current.field.start.value) !== null && _b !== void 0 ? _b : null,
        fieldEnd: (_c = current === null || current === void 0 ? void 0 : current.field.end) !== null && _c !== void 0 ? _c : null,
        methodStart: (_d = current === null || current === void 0 ? void 0 : current.method.start.value) !== null && _d !== void 0 ? _d : null,
        methodEnd: (_e = current === null || current === void 0 ? void 0 : current.method.end) !== null && _e !== void 0 ? _e : null,
    };
};
var typeRanges = function (bytes, layout, issues, memberLists) {
    var _a;
    issues.push.apply(issues, memberLists.issues);
    var typeTable = layout.table(2);
    var ranges = [];
    for (var row = 1; row <= ((_a = typeTable === null || typeTable === void 0 ? void 0 : typeTable.rowCount) !== null && _a !== void 0 ? _a : 0); row += 1)
        ranges.push(readTypeRange(bytes, layout, row, issues, memberLists));
    return ranges;
};
exports.typeRanges = typeRanges;
/**
 * Enclosing TypeDef row of each nested TypeDef row, from the NestedClass
 * table. Nesting is complete only when every row was read and valid.
 */
var parseTypes = function (bytes, layout, ranges) {
    var _a;
    var typeTable = layout.table(2);
    var fields = (0, ManagedMemberPointers_js_1.memberListTable)(layout, 4);
    var methods = (0, ManagedMemberPointers_js_1.memberListTable)(layout, 6);
    var items = [];
    var issues = [];
    var nesting = (0, ManagedTypeNesting_js_1.readManagedTypeNesting)(bytes, layout, issues);
    var _loop_1 = function (row) {
        (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var _a, _b, _c, _d, _e;
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 2, row);
            var flags = cursor.readUInt32();
            var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), layout.strings.size);
            var namespace = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), layout.strings.size);
            var extendsOffset = cursor.offset;
            var extendsRaw = cursor.readIndex(layout.codedIndexSize("TypeDefOrRef"));
            var currentRange = (_a = ranges[row - 1]) !== null && _a !== void 0 ? _a : null;
            var fieldRange = rowRange(fields, (_b = currentRange === null || currentRange === void 0 ? void 0 : currentRange.fieldStart) !== null && _b !== void 0 ? _b : null, (_c = currentRange === null || currentRange === void 0 ? void 0 : currentRange.fieldEnd) !== null && _c !== void 0 ? _c : null);
            var methodRange = rowRange(methods, (_d = currentRange === null || currentRange === void 0 ? void 0 : currentRange.methodStart) !== null && _d !== void 0 ? _d : null, (_e = currentRange === null || currentRange === void 0 ? void 0 : currentRange.methodEnd) !== null && _e !== void 0 ? _e : null);
            var extendsReason = (0, ManagedMetadataHeaps_js_1.metadataCodedTokenInvalidReason)(extendsRaw, 2, [2, 1, 27], layout.rowCounts);
            if (extendsReason !== null)
                issues.push({
                    code: "invalid-row",
                    scope: "metadata.TypeDef:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(2, row)),
                    offset: extendsOffset,
                    detail: "TypeDef Extends coded index 0x".concat(extendsRaw.toString(16), " is invalid: ").concat(extendsReason),
                });
            var enclosingRow = nesting.enclosing.get(row);
            items.push({
                token: (0, ManagedMetadataHeaps_js_1.metadataToken)(2, row),
                row_offset: cursor.start,
                namespace: namespace,
                name: name,
                full_name: (0, exports.fullName)(namespace, name),
                flags: flags,
                extends_token: (0, ManagedMetadataHeaps_js_1.metadataCodedToken)(extendsRaw, 2, [2, 1, 27], layout.rowCounts),
                enclosing_type_token: enclosingRow === undefined ? null : (0, ManagedMetadataHeaps_js_1.metadataToken)(2, enclosingRow),
                name_sha256: null,
                field_list: {
                    first_row: fieldRange.first,
                    last_row: fieldRange.last,
                    count: fieldRange.count,
                },
                method_list: {
                    first_row: methodRange.first,
                    last_row: methodRange.last,
                    count: methodRange.count,
                },
            });
        }, issues);
    };
    for (var row = 1; row <= ((_a = typeTable === null || typeTable === void 0 ? void 0 : typeTable.rowCount) !== null && _a !== void 0 ? _a : 0); row += 1) {
        _loop_1(row);
    }
    return { types: items, issues: issues, nesting: nesting };
};
exports.parseTypes = parseTypes;
var readCompressed = function (bytes, offset) {
    var first = bytes[offset];
    if (first === undefined)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-blob", "signature", "truncated compressed integer", offset);
    if ((first & 0x80) === 0)
        return { value: first, next: offset + 1 };
    var second = bytes[offset + 1];
    if ((first & 0xc0) === 0x80 && second !== undefined)
        return { value: ((first & 0x3f) << 8) | second, next: offset + 2 };
    var b1 = bytes[offset + 1];
    var b2 = bytes[offset + 2];
    var b3 = bytes[offset + 3];
    if ((first & 0xe0) === 0xc0 &&
        b1 !== undefined &&
        b2 !== undefined &&
        b3 !== undefined)
        return {
            value: (first & 0x1f) * 16777216 + b1 * 65536 + b2 * 0x0100 + b3,
            next: offset + 4,
        };
    throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-blob", "signature", "reserved compressed integer", offset);
};
exports.readCompressed = readCompressed;
var ELEMENT_TYPES = new Map([
    [0x01, "void"],
    [0x02, "bool"],
    [0x03, "char"],
    [0x04, "i1"],
    [0x05, "u1"],
    [0x06, "i2"],
    [0x07, "u2"],
    [0x08, "i4"],
    [0x09, "u4"],
    [0x0a, "i8"],
    [0x0b, "u8"],
    [0x0c, "r4"],
    [0x0d, "r8"],
    [0x0e, "string"],
    [0x18, "native-int"],
    [0x19, "native-uint"],
    [0x1c, "object"],
]);
var readSignedCompressed = function (bytes, offset) {
    var encoded = (0, exports.readCompressed)(bytes, offset);
    var width = encoded.next - offset === 1 ? 7 : encoded.next - offset === 2 ? 14 : 29;
    var magnitude = Math.floor(encoded.value / 2);
    return {
        value: encoded.value % 2 === 0 ? magnitude : magnitude - Math.pow(2, (width - 1)),
        next: encoded.next,
    };
};
var malformedSignature = function (detail, offset) {
    throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-blob", "signature", detail, offset);
};
// MethodDefSig and MethodRefSig headers (ECMA-335 II.23.2.1-2) without
// HASTHIS and EXPLICITTHIS: DEFAULT, VARARG, or GENERIC, which implies DEFAULT.
var MEMBER_METHOD_HEADERS = new Set([0x00, 0x05, 0x10]);
// FNPTR also carries the unmanaged C, STDCALL, THISCALL, FASTCALL, and
// UNMANAGED conventions that compilers emit for unmanaged function pointers.
var FUNCTION_POINTER_CONVENTIONS = new Set([0, 1, 2, 3, 4, 5, 9]);
/**
 * Read a method signature's calling convention and counts. A header that is
 * not a method signature in its context (a MethodDef or MemberRef row, or an
 * FNPTR type), sets the reserved bit, or sets EXPLICITTHIS without HASTHIS is
 * malformed, so no caller consumes its counts. FIELD, LOCAL_SIG, PROPERTY,
 * and GENERICINST headers are never method signatures.
 */
var readMethodSignatureHeader = function (blob, offset, context) {
    var first = blob[offset];
    if (first === undefined)
        return malformedSignature("truncated method signature", offset);
    var allowed = context === "member"
        ? MEMBER_METHOD_HEADERS.has(first & 0x9f)
        : (first & 0x80) === 0 && FUNCTION_POINTER_CONVENTIONS.has(first & 0x0f);
    if (!allowed || ((first & 0x40) !== 0 && (first & 0x20) === 0))
        return malformedSignature("calling convention 0x".concat(first.toString(16), " does not head a ").concat(context, " method signature"), offset);
    var next = offset + 1;
    var genericParameterCount = null;
    if ((first & 0x10) !== 0) {
        var generic = (0, exports.readCompressed)(blob, next);
        genericParameterCount = generic.value;
        next = generic.next;
    }
    var parameterCount = (0, exports.readCompressed)(blob, next);
    return {
        first: first,
        genericParameterCount: genericParameterCount,
        parameterCount: parameterCount.value,
        next: parameterCount.next,
    };
};
var MAX_ARRAY_RANK = 32;
var arrayShape = function (blob, offset) {
    var rank = (0, exports.readCompressed)(blob, offset);
    if (rank.value === 0)
        return malformedSignature("array rank is zero", offset);
    // ECMA-335 leaves rank unbounded, but the CLR loads at most 32 dimensions;
    // larger ranks would expand a few bytes into an unbounded rendering.
    if (rank.value > MAX_ARRAY_RANK)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("unsupported-signature", "signature", "array rank ".concat(String(rank.value), " exceeds the ").concat(String(MAX_ARRAY_RANK), " dimensions the CLR supports"), offset);
    var sizeCount = (0, exports.readCompressed)(blob, rank.next);
    if (sizeCount.value > rank.value)
        return malformedSignature("array has more sizes than dimensions", offset);
    var sizes = [];
    var next = sizeCount.next;
    for (var index = 0; index < sizeCount.value; index += 1) {
        var size = (0, exports.readCompressed)(blob, next);
        sizes.push(size.value);
        next = size.next;
    }
    var boundCount = (0, exports.readCompressed)(blob, next);
    if (boundCount.value > rank.value)
        return malformedSignature("array has more lower bounds than dimensions", offset);
    var lowerBounds = [];
    next = boundCount.next;
    for (var index = 0; index < boundCount.value; index += 1) {
        var bound = readSignedCompressed(blob, next);
        lowerBounds.push(bound.value);
        next = bound.next;
    }
    var dimensions = Array.from({ length: rank.value }, function (_, index) {
        var size = sizes[index];
        var lower = lowerBounds[index];
        if (lower !== undefined)
            return size === undefined
                ? "".concat(String(lower), "...")
                : "".concat(String(lower), "...").concat(String(lower + size - 1));
        if (size !== undefined)
            return String(size);
        // ILAsm spelling: a bare rank-1 `[]` is reserved for SZARRAY.
        return rank.value === 1 ? "..." : "";
    });
    return { value: "[".concat(dimensions.join(","), "]"), next: next };
};
// Custom modifiers do not change the position they precede.
var currentPosition = function (stack, base) {
    var frame = stack.findLast(function (_a) {
        var kind = _a.kind;
        return kind !== "modifiers";
    });
    if (frame === undefined)
        return base;
    if (frame.kind === "suffix")
        return frame.suffix === "*" ? "pointee" : "type";
    if (frame.kind === "list" && frame.signatureItems)
        return frame.items.length === 0 ? "return" : "parameter";
    return "type";
};
// VOID is a RetType or a pointee; TYPEDBYREF is a RetType or Param; BYREF
// prefixes a RetType, Param, or (since ref fields) a field type.
var POSITION_ELEMENTS = new Map([
    [0x01, ["return", "pointee"]],
    [0x16, ["return", "parameter"]],
    [0x10, ["return", "parameter", "field"]],
]);
/** Decode a type operand once; spec callers also validate its metadata coordinate. */
var readTypeOperand = function (blob, offset, layout, tables) {
    if (tables === void 0) { tables = [2, 1, 27]; }
    var token = (0, exports.readCompressed)(blob, offset);
    if (layout !== undefined) {
        var reason = token.value === 0
            ? "type operand is null"
            : (0, ManagedMetadataHeaps_js_1.metadataCodedTokenInvalidReason)(token.value, 2, tables, layout.rowCounts);
        if (reason !== null)
            throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", "signature", "TypeDefOrRefOrSpec operand 0x".concat(token.value.toString(16), " is invalid: ").concat(reason), offset);
    }
    return token;
};
var readTypeSignature = function (blob, offset, base, _a) {
    var _b = _a === void 0 ? {} : _a, layout = _b.layout, operands = _b.operands;
    var stack = [];
    var cursor = offset;
    var _loop_2 = function () {
        var value = void 0;
        var kind = blob[cursor];
        if (kind === undefined)
            return { value: malformedSignature("truncated type signature", cursor) };
        var positions = POSITION_ELEMENTS.get(kind);
        if (positions !== undefined &&
            !positions.includes(currentPosition(stack, base)))
            return { value: malformedSignature("element type 0x".concat(kind.toString(16), " is not valid in a ").concat(currentPosition(stack, base), " position"), cursor) };
        var named = ELEMENT_TYPES.get(kind);
        if (named !== undefined) {
            value = named;
            cursor += 1;
        }
        else if (kind === 0x0f || kind === 0x10 || kind === 0x1d) {
            var suffix = kind === 0x0f ? "*" : kind === 0x10 ? "&" : "[]";
            stack.push({ kind: "suffix", suffix: suffix });
            cursor += 1;
        }
        else if (kind === 0x1f || kind === 0x20) {
            var token = readTypeOperand(blob, cursor + 1, layout);
            operands === null || operands === void 0 ? void 0 : operands.push(__assign({ offset: cursor + 1 }, token));
            var modifier = "".concat(kind === 0x1f ? "modreq" : "modopt", ":").concat(String(token.value));
            // A modifier frame on top was pushed by the directly preceding byte;
            // keep an adjacent run together and in source order.
            var top_1 = stack.at(-1);
            if ((top_1 === null || top_1 === void 0 ? void 0 : top_1.kind) === "modifiers")
                top_1.modifiers.push(modifier);
            else
                stack.push({ kind: "modifiers", modifiers: [modifier] });
            cursor = token.next;
        }
        else if (kind === 0x11 || kind === 0x12) {
            var token = readTypeOperand(blob, cursor + 1, layout);
            operands === null || operands === void 0 ? void 0 : operands.push(__assign({ offset: cursor + 1 }, token));
            value = "".concat(kind === 0x11 ? "valuetype" : "class", ":").concat(String(token.value));
            cursor = token.next;
        }
        else if (kind === 0x1e || kind === 0x13) {
            var variable = (0, exports.readCompressed)(blob, cursor + 1);
            value = "".concat(kind === 0x1e ? "mvar" : "var", ":").concat(String(variable.value));
            cursor = variable.next;
        }
        else if (kind === 0x16) {
            value = "typedbyref";
            cursor += 1;
        }
        else if (kind === 0x14) {
            stack.push({ kind: "array" });
            cursor += 1;
        }
        else if (kind === 0x15) {
            var generic = blob[cursor + 1];
            if (generic !== 0x11 && generic !== 0x12)
                return { value: malformedSignature("generic instantiation does not name a class or value type", cursor + 1) };
            var token = readTypeOperand(blob, cursor + 2, layout, [2, 1]);
            operands === null || operands === void 0 ? void 0 : operands.push(__assign({ offset: cursor + 2 }, token));
            var argumentCount = (0, exports.readCompressed)(blob, token.next);
            if (argumentCount.value === 0)
                return { value: malformedSignature("generic instantiation has no type arguments", token.next) };
            var head_1 = "".concat(generic === 0x11 ? "valuetype" : "class", ":").concat(String(token.value));
            stack.push({
                kind: "list",
                remaining: argumentCount.value,
                items: [],
                signatureItems: false,
                render: function (items) { return "".concat(head_1, "<").concat(items.join(","), ">"); },
            });
            cursor = argumentCount.next;
        }
        else if (kind === 0x1b) {
            var header = readMethodSignatureHeader(blob, cursor + 1, "function-pointer");
            var convention = callingConvention(header.first);
            var head_2 = header.genericParameterCount === null
                ? convention
                : "".concat(convention, ";").concat(String(header.genericParameterCount));
            stack.push({
                kind: "list",
                remaining: header.parameterCount + 1,
                items: [],
                signatureItems: true,
                render: function (_a) {
                    var returnType = _a[0], parameters = _a.slice(1);
                    return "fnptr[".concat(head_2, "](").concat(parameters.join(","), ")->").concat(returnType !== null && returnType !== void 0 ? returnType : "");
                },
            });
            cursor = header.next;
        }
        else {
            throw (0, ManagedReaderFailure_js_1.managedFailure)("unsupported-signature", "signature", "unsupported element type 0x".concat(kind.toString(16)), cursor);
        }
        while (value !== undefined) {
            var top_2 = stack.pop();
            if (top_2 === undefined)
                return { value: { value: value, next: cursor } };
            if (top_2.kind === "suffix")
                value += top_2.suffix;
            else if (top_2.kind === "modifiers")
                value = "".concat(value, " ").concat(top_2.modifiers.join(" "));
            else if (top_2.kind === "array") {
                var shape = arrayShape(blob, cursor);
                value += shape.value;
                cursor = shape.next;
            }
            else {
                top_2.items.push(value);
                top_2.remaining -= 1;
                if (top_2.remaining === 0)
                    value = top_2.render(top_2.items);
                else {
                    value = undefined;
                    stack.push(top_2);
                }
            }
        }
    };
    for (;;) {
        var state_1 = _loop_2();
        if (typeof state_1 === "object")
            return state_1.value;
    }
};
var CALLING_CONVENTION_NAMES = new Map([
    [0, "default"],
    [1, "c"],
    [2, "stdcall"],
    [3, "thiscall"],
    [4, "fastcall"],
    [5, "vararg"],
    [6, "field"],
    [9, "unmanaged"],
]);
var callingConvention = function (value) {
    var _a;
    var base = value & 0x0f;
    var flags = [
        (value & 0x20) === 0 ? null : "has-this",
        (value & 0x40) === 0 ? null : "explicit-this",
        (value & 0x10) === 0 ? null : "generic",
    ].filter(function (flag) { return flag !== null; });
    var name = (_a = CALLING_CONVENTION_NAMES.get(base)) !== null && _a !== void 0 ? _a : "unknown:".concat(String(base));
    return flags.length === 0 ? name : "".concat(name, " ").concat(flags.join(" "));
};
/**
 * Decode a whole TypeSpec blob, or a MethodSpec instantiation (GENERICINST,
 * argument count, Types), with the member-signature grammar and return the
 * rendered types. A malformed or unsupported blob throws invalid-blob or
 * unsupported-signature under the owning row, so coverage records it.
 */
var specSignature = function (layout, blob, owner) {
    var budget = (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout);
    // Rendering is transient, so charge it as member signatures are charged.
    budget.admitTransient(blob.length * 256, owner.offset);
    try {
        var cursor = 0;
        var count = 1;
        if (owner.form === "instantiation") {
            if (blob[0] !== 0x0a)
                malformedSignature("MethodSpec instantiation is not GENERICINST", 0);
            var header = (0, exports.readCompressed)(blob, 1);
            if (header.value === 0)
                malformedSignature("MethodSpec instantiation has no type arguments", 1);
            count = header.value;
            cursor = header.next;
        }
        var types = [];
        // Each Type consumes at least one byte, so a false count fails on truncation.
        for (var index = 0; index < count; index += 1) {
            var type = readTypeSignature(blob, cursor, "type", { layout: layout });
            types.push(type.value);
            cursor = type.next;
        }
        if (cursor !== blob.length)
            malformedSignature("Trailing signature data", cursor);
        return types;
    }
    catch (cause) {
        if (!(cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure) ||
            (cause.issue.code !== "invalid-blob" &&
                cause.issue.code !== "invalid-row" &&
                cause.issue.code !== "unsupported-signature"))
            throw cause;
        throw (0, ManagedReaderFailure_js_1.managedFailure)(cause.issue.code, owner.scope, cause.issue.detail, owner.offset);
    }
    finally {
        budget.releaseTransient();
    }
};
exports.specSignature = specSignature;
/**
 * Decode a field or member method signature. A malformed or unsupported blob
 * decodes as kind `unknown` with its reason.
 */
var decodeSignature = function (blob, operands) {
    var _a;
    if (operands === void 0) { operands = []; }
    try {
        if (blob.length === 0)
            throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-blob", "signature", "empty signature", 0);
        var first = (_a = blob[0]) !== null && _a !== void 0 ? _a : 0;
        // FieldSig (II.23.2.4) is exactly FIELD; a flagged FIELD header is not a
        // method header either, so it is malformed below.
        if (first === 0x06) {
            var fieldType = readTypeSignature(blob, 1, "field", { operands: operands });
            return {
                kind: "field",
                parse_status: fieldType.next === blob.length ? "decoded" : "partial",
                calling_convention: callingConvention(first),
                generic_parameter_count: null,
                parameter_count: null,
                return_type: null,
                parameter_types: [],
                field_type: fieldType.value,
                issue: fieldType.next === blob.length ? null : "Trailing signature data",
            };
        }
        var header = readMethodSignatureHeader(blob, 0, "member");
        var returnType = readTypeSignature(blob, header.next, "return", {
            operands: operands,
        });
        var offset = returnType.next;
        var parameters = [];
        for (var index = 0; index < header.parameterCount; index += 1) {
            var parameter = readTypeSignature(blob, offset, "parameter", {
                operands: operands,
            });
            parameters.push(parameter.value);
            offset = parameter.next;
        }
        return {
            kind: "method",
            parse_status: offset === blob.length ? "decoded" : "partial",
            calling_convention: callingConvention(first),
            generic_parameter_count: header.genericParameterCount,
            parameter_count: header.parameterCount,
            return_type: returnType.value,
            parameter_types: parameters,
            field_type: null,
            issue: offset === blob.length ? null : "Trailing signature data",
        };
    }
    catch (cause) {
        if (!(cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure))
            throw cause;
        if (cause.issue.code !== "invalid-blob" &&
            cause.issue.code !== "unsupported-signature")
            throw cause;
        return {
            kind: "unknown",
            parse_status: cause.issue.code === "unsupported-signature"
                ? "unsupported"
                : "malformed",
            calling_convention: null,
            generic_parameter_count: null,
            parameter_count: null,
            return_type: null,
            parameter_types: [],
            field_type: null,
            issue: cause.issue.detail,
        };
    }
};
/**
 * Generic parameter count of a method signature that decodes completely, 0
 * when it is not generic, or null when the blob is not a decodable method
 * signature. The rendered decode is transient.
 */
var methodGenericArity = function (layout, blob) {
    var budget = (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout);
    budget.admitTransient(blob.length * 256, layout.blob.offset);
    try {
        return (0, exports.signatureGenericArity)(decodeSignature(blob));
    }
    finally {
        budget.releaseTransient();
    }
};
exports.methodGenericArity = methodGenericArity;
/**
 * Generic parameter count of a completely decoded method signature, 0 when it
 * is not generic, or null for any other signature.
 */
var signatureGenericArity = function (decoded) {
    var _a;
    return decoded.kind === "method" && decoded.parse_status === "decoded"
        ? ((_a = decoded.generic_parameter_count) !== null && _a !== void 0 ? _a : 0)
        : null;
};
exports.signatureGenericArity = signatureGenericArity;
/**
 * Each type operand is replaced by 0xff, which never starts a compressed
 * coded index, then the 32-byte name digest; a blob without type operands
 * keeps its raw digest. So no decodable signature's resolved preimage is
 * another's, but an undecodable blob can hold one, and its raw digest then
 * equals that resolved digest. Comparison keys the two kinds apart.
 */
var OPERAND_MARKER = Buffer.from([0xff]);
/**
 * Digest the blob with each type operand replaced by its type's name digest,
 * so the value does not depend on build-local row numbers.
 */
var resolvedSha256 = function (blob, operands, typeName) {
    var hash = (0, node_crypto_1.createHash)("sha256");
    var copied = 0;
    for (var _i = 0, operands_1 = operands; _i < operands_1.length; _i++) {
        var operand = operands_1[_i];
        var name_1 = typeName(operand.value);
        if (name_1 === null)
            return null;
        hash.update(blob.subarray(copied, operand.offset));
        hash.update(OPERAND_MARKER);
        hash.update(name_1);
        copied = operand.next;
    }
    hash.update(blob.subarray(copied));
    return hash.digest("hex");
};
var signature = function (blob, rawSha256, typeName) {
    if (typeName === void 0) { typeName = function () { return null; }; }
    var operands = [];
    var decoded = decodeSignature(blob, operands);
    return __assign({ raw_length: blob.length, raw_sha256: rawSha256 !== null && rawSha256 !== void 0 ? rawSha256 : (0, ManagedMetadataHeaps_js_1.sha256Bytes)(blob), resolved_sha256: decoded.kind === "unknown"
            ? null
            : resolvedSha256(blob, operands, typeName) }, decoded);
};
exports.signature = signature;
