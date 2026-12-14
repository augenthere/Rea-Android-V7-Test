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
exports.edges = exports.parseMethods = exports.parseMemberRefs = exports.parseExportedTypes = exports.parseFields = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedMemberInspectorCore_js_1 = require("./ManagedMemberInspectorCore.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var ManagedMethodBodyReader_js_1 = require("./ManagedMethodBodyReader.js");
var ManagedMemberOwnership_js_1 = require("./ManagedMemberOwnership.js");
var isSelected = function (selected, declared) {
    return selected === null || (declared !== undefined && selected.has(declared.token));
};
var parseFields = function (bytes, layout, ranges, memberLists, _a) {
    var _b;
    var signatureTypeName = _a.signatureTypeName, _c = _a.selected, selected = _c === void 0 ? null : _c;
    var fields = [];
    var core = new Map();
    var issues = [];
    var table = layout.table(4);
    var ownerRow = (0, ManagedReaderFailure_js_1.readManagedValue)(function () { return (0, ManagedMemberOwnership_js_1.memberDeclaringTypeRowLookup)(bytes, layout, 4, memberLists); }, issues);
    var _loop_1 = function (row) {
        (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var _a, _b, _c, _d;
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 4, row);
            var flags = cursor.readUInt16();
            var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), layout.strings.size);
            var owner = ownerRow === undefined
                ? 0
                : ((_a = (0, ManagedReaderFailure_js_1.readManagedValue)(function () { return ownerRow(row); }, issues)) !== null && _a !== void 0 ? _a : 0);
            var declared = ranges[owner - 1];
            var token = (0, ManagedMetadataHeaps_js_1.metadataToken)(4, row);
            core.set(token, {
                token: token,
                name: name,
                declaringType: (_b = declared === null || declared === void 0 ? void 0 : declared.fullName) !== null && _b !== void 0 ? _b : null,
                kind: "field",
            });
            if (!isSelected(selected, declared))
                return;
            var sig = (0, ManagedMetadataHeaps_js_1.readMetadataBlob)(bytes, layout, cursor.readIndex(layout.blobIndexSize), layout.blob.size);
            fields.push({
                token: token,
                row_offset: cursor.start,
                declaring_type_token: (_c = declared === null || declared === void 0 ? void 0 : declared.token) !== null && _c !== void 0 ? _c : null,
                declaring_type: (_d = declared === null || declared === void 0 ? void 0 : declared.fullName) !== null && _d !== void 0 ? _d : null,
                name: name,
                flags: flags,
                signature: budgetedSignature(sig, layout, signatureTypeName),
            });
        }, issues);
    };
    for (var row = 1; row <= ((_b = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _b !== void 0 ? _b : 0); row += 1) {
        _loop_1(row);
    }
    return { fields: fields, core: core, issues: issues };
};
exports.parseFields = parseFields;
var TYPE_FORWARDER_FLAG = 2097152;
/** Read ExportedType rows, including type forwarders, as declared. */
var parseExportedTypes = function (bytes, layout) {
    var _a;
    var exportedTypes = [];
    var issues = [];
    var table = layout.table(39);
    var _loop_2 = function (row) {
        (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 39, row);
            var flags = cursor.readUInt32();
            var typeDefId = cursor.readUInt32();
            var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), layout.strings.size);
            var namespace = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), layout.strings.size);
            var implementationOffset = cursor.offset;
            var implementationRaw = cursor.readIndex(layout.codedIndexSize("Implementation"));
            var token = (0, ManagedMetadataHeaps_js_1.metadataToken)(39, row);
            var implementationReason = (0, ManagedMetadataHeaps_js_1.metadataCodedTokenInvalidReason)(implementationRaw, 2, [38, 35, 39], layout.rowCounts);
            if (implementationReason !== null || implementationRaw === 0)
                issues.push({
                    code: "invalid-row",
                    scope: "metadata.ExportedType:".concat(token),
                    offset: implementationOffset,
                    detail: implementationReason === null
                        ? "ExportedType implementation coded index 0x0 is null, but the Implementation column must reference a row"
                        : "ExportedType implementation coded index 0x".concat(implementationRaw.toString(16), " is invalid: ").concat(implementationReason),
                });
            exportedTypes.push({
                token: token,
                row_offset: cursor.start,
                namespace: namespace,
                name: name,
                flags: flags,
                forwarder: (flags & TYPE_FORWARDER_FLAG) !== 0,
                type_def_id: typeDefId,
                implementation_token: (0, ManagedMetadataHeaps_js_1.metadataCodedToken)(implementationRaw, 2, [38, 35, 39], layout.rowCounts),
            });
        }, issues);
    };
    for (var row = 1; row <= ((_a = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _a !== void 0 ? _a : 0); row += 1) {
        _loop_2(row);
    }
    return { exportedTypes: exportedTypes, issues: issues };
};
exports.parseExportedTypes = parseExportedTypes;
var parseMemberRefs = function (bytes, layout, typeName, signatureTypeName) {
    var _a;
    var refs = [];
    var core = new Map();
    var issues = [];
    var table = layout.table(10);
    var _loop_3 = function (row) {
        (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 10, row);
            var parentRaw = cursor.readIndex(layout.codedIndexSize("MemberRefParent"));
            var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), layout.strings.size);
            var sig = (0, ManagedMetadataHeaps_js_1.readMetadataBlob)(bytes, layout, cursor.readIndex(layout.blobIndexSize), layout.blob.size);
            var token = (0, ManagedMetadataHeaps_js_1.metadataToken)(10, row);
            var parentReason = (0, ManagedMetadataHeaps_js_1.metadataCodedTokenInvalidReason)(parentRaw, 3, [2, 1, 26, 6, 27], layout.rowCounts);
            if (parentReason !== null || parentRaw === 0)
                issues.push({
                    code: "invalid-row",
                    scope: "metadata.MemberRef:".concat(token),
                    offset: cursor.start,
                    detail: parentReason === null
                        ? "MemberRef parent coded index 0x0 is null, but the Class column must reference a row"
                        : "MemberRef parent coded index 0x".concat(parentRaw.toString(16), " is invalid: ").concat(parentReason),
                });
            var parentToken = (0, ManagedMetadataHeaps_js_1.metadataCodedToken)(parentRaw, 3, [2, 1, 26, 6, 27], layout.rowCounts);
            var parentName = typeName(parentToken);
            var decoded = budgetedSignature(sig, layout, signatureTypeName);
            refs.push({
                token: token,
                row_offset: cursor.start,
                parent_token: parentToken,
                parent_name: parentName,
                name: name,
                signature: decoded,
            });
            core.set(token, {
                token: token,
                name: name,
                declaringType: parentName,
                kind: decoded.kind,
                genericArity: (0, ManagedMemberInspectorCore_js_1.signatureGenericArity)(decoded),
            });
        }, issues);
    };
    for (var row = 1; row <= ((_a = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _a !== void 0 ? _a : 0); row += 1) {
        _loop_3(row);
    }
    return { refs: refs, core: core, issues: issues };
};
exports.parseMemberRefs = parseMemberRefs;
var parseMethods = function (_a) {
    var _b;
    var bytes = _a.bytes, layout = _a.layout, pe = _a.pe, ranges = _a.ranges, signatureTypeName = _a.signatureTypeName, memberLists = _a.memberLists, _c = _a.selected, selected = _c === void 0 ? null : _c, _d = _a.methodOffset, methodOffset = _d === void 0 ? 0 : _d, _e = _a.methodLimit, methodLimit = _e === void 0 ? Number.MAX_SAFE_INTEGER : _e;
    var methods = [];
    var core = new Map();
    var issues = [];
    var unscannedMethods = 0;
    var table = layout.table(6);
    var ownerRow = (0, ManagedReaderFailure_js_1.readManagedValue)(function () { return (0, ManagedMemberOwnership_js_1.memberDeclaringTypeRowLookup)(bytes, layout, 6, memberLists); }, issues);
    var _loop_4 = function (row) {
        // The owner is read first: a row that produced no method hides a selected
        // body only when its owner is selected, unknown, or unreadably named.
        var owner = ownerRow === undefined
            ? undefined
            : (0, ManagedReaderFailure_js_1.readManagedValue)(function () { return ownerRow(row); }, issues);
        var declared = owner === undefined ? undefined : ranges[owner - 1];
        var inPage = row > methodOffset && row - methodOffset <= methodLimit;
        var mayBeSelected = inPage &&
            (selected === null ||
                owner === undefined ||
                isSelected(selected, declared) ||
                // A type whose name is unreadable may be one the caller requested.
                (declared === null || declared === void 0 ? void 0 : declared.fullName) === null);
        var produced = methods.length;
        (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var _a, _b, _c;
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 6, row);
            var rva = cursor.readUInt32();
            var implFlags = cursor.readUInt16();
            var flags = cursor.readUInt16();
            var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), layout.strings.size);
            var token = (0, ManagedMetadataHeaps_js_1.metadataToken)(6, row);
            var member = {
                token: token,
                name: name,
                declaringType: (_a = declared === null || declared === void 0 ? void 0 : declared.fullName) !== null && _a !== void 0 ? _a : null,
                kind: "method",
            };
            core.set(token, member);
            if (!inPage)
                return;
            if (!isSelected(selected, declared))
                return;
            var sig = (0, ManagedMetadataHeaps_js_1.readMetadataBlob)(bytes, layout, cursor.readIndex(layout.blobIndexSize), layout.blob.size);
            cursor.readIndex(layout.tableIndexSize(8));
            var decoded = budgetedSignature(sig, layout, signatureTypeName);
            core.set(token, __assign(__assign({}, member), { genericArity: (0, ManagedMemberInspectorCore_js_1.signatureGenericArity)(decoded) }));
            var read = (0, ManagedMethodBodyReader_js_1.methodBody)(bytes, pe, rva, { implFlags: implFlags, flags: flags }, (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout));
            if (!read.scanned)
                unscannedMethods += 1;
            methods.push({
                token: token,
                row_offset: cursor.start,
                declaring_type_token: (_b = declared === null || declared === void 0 ? void 0 : declared.token) !== null && _b !== void 0 ? _b : null,
                declaring_type: (_c = declared === null || declared === void 0 ? void 0 : declared.fullName) !== null && _c !== void 0 ? _c : null,
                name: name,
                rva: rva,
                impl_flags: implFlags,
                flags: flags,
                signature: decoded,
                body: read.body,
            });
        }, issues);
        if (mayBeSelected && methods.length === produced)
            unscannedMethods += 1;
    };
    for (var row = 1; row <= ((_b = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _b !== void 0 ? _b : 0); row += 1) {
        _loop_4(row);
    }
    return { methods: methods, core: core, issues: issues, unscannedMethods: unscannedMethods };
};
exports.parseMethods = parseMethods;
/**
 * Member kinds each operand kind may name. A MemberRef whose signature does
 * not decode keeps its name on calls, as before, but is never named a field.
 */
var NAMEABLE_KINDS = new Map([
    ["method", new Set(["method", "unknown"])],
    ["field", new Set(["field"])],
]);
var targetKind = function (token) {
    return token.startsWith("0x06")
        ? "method-def"
        : token.startsWith("0x0a")
            ? "member-ref"
            : token.startsWith("0x2b")
                ? "method-spec"
                : "unknown";
};
/** The member an operand names, if the operand kind can name that member's kind. */
var namedTarget = function (members, operandKind, operand) {
    var _a;
    var member = members.get(operand);
    return member !== undefined &&
        ((_a = NAMEABLE_KINDS.get(operandKind)) === null || _a === void 0 ? void 0 : _a.has(member.kind)) === true
        ? member
        : undefined;
};
var edges = function (methods, members, budget) {
    var _a, _b, _c, _d;
    var callEdges = [];
    var fieldAccesses = [];
    for (var _i = 0, methods_1 = methods; _i < methods_1.length; _i++) {
        var method = methods_1[_i];
        var derives = method.body.anchors.some(function (anchor) {
            return anchor.opcode !== "ldtoken" &&
                anchor.operand !== null &&
                (anchor.operand_kind === "method" || anchor.operand_kind === "field");
        });
        if (derives)
            budget.admitTransient(callerNameBytes(method), null);
        // Built once per method, only after its exact size was admitted.
        var caller = derives ? callerName(method) : method.name;
        for (var _e = 0, _f = method.body.anchors; _e < _f.length; _e++) {
            var anchor = _f[_e];
            if (anchor.opcode === "ldtoken")
                continue;
            var operand = anchor.operand;
            if (operand === null)
                continue;
            var target = namedTarget(members, anchor.operand_kind, operand);
            if (anchor.operand_kind === "method") {
                // Each derived record is admitted before the graph grows further.
                callEdges.push((0, ManagedDecodeBudget_js_1.admitManagedProjection)({
                    caller_token: method.token,
                    caller: caller,
                    opcode: anchor.opcode,
                    target_token: operand,
                    target_kind: targetKind(operand),
                    target_name: (_a = target === null || target === void 0 ? void 0 : target.name) !== null && _a !== void 0 ? _a : null,
                    target_declaring_type: (_b = target === null || target === void 0 ? void 0 : target.declaringType) !== null && _b !== void 0 ? _b : null,
                }, budget));
            }
            if (anchor.operand_kind === "field") {
                fieldAccesses.push((0, ManagedDecodeBudget_js_1.admitManagedProjection)({
                    method_token: method.token,
                    method: caller,
                    opcode: anchor.opcode,
                    field_token: operand,
                    field_name: (_c = target === null || target === void 0 ? void 0 : target.name) !== null && _c !== void 0 ? _c : null,
                    field_declaring_type: (_d = target === null || target === void 0 ? void 0 : target.declaringType) !== null && _d !== void 0 ? _d : null,
                }, budget));
            }
        }
        // Every record now reserves the name it carries.
        if (derives)
            budget.releaseTransient();
    }
    return { callEdges: callEdges, fieldAccesses: fieldAccesses };
};
exports.edges = edges;
var callerName = function (method) {
    return method.declaring_type === null
        ? method.name
        : "".concat(method.declaring_type, ".").concat(method.name);
};
/** JSON bytes of `callerName`, from its parts: the joining dot adds one byte. */
var callerNameBytes = function (method) {
    return method.declaring_type === null
        ? (0, ManagedDecodeBudget_js_1.managedJsonStringBytes)(method.name)
        : (0, ManagedDecodeBudget_js_1.managedJsonStringBytes)(method.declaring_type) +
            (0, ManagedDecodeBudget_js_1.managedJsonStringBytes)(method.name) -
            1;
};
var budgetedSignature = function (bytes, layout, signatureTypeName) {
    var budget = (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout);
    budget.admitTransient(bytes.length * 256, layout.blob.offset);
    try {
        return (0, ManagedDecodeBudget_js_1.admitManagedProjection)((0, ManagedMemberInspectorCore_js_1.signature)(bytes, budget.digest(bytes, "sha256"), signatureTypeName), budget);
    }
    finally {
        budget.releaseTransient();
    }
};
