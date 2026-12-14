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
exports.edgeTargets = void 0;
var ManagedMemberInspectorCore_js_1 = require("./ManagedMemberInspectorCore.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
/**
 * Index fields, member references, and methods by token, then name each
 * MethodSpec an inspected body calls after the generic method it instantiates,
 * so every edge target resolves through one lookup.
 */
var edgeTargets = function (bytes, layout, methods, cores) {
    var members = new Map(cores.flatMap(function (core) { return __spreadArray([], core, true); }));
    var issues = [];
    var seen = new Set();
    // Generic arity by method token, so instantiations of one method decode it once.
    var arities = new Map();
    for (var _i = 0, methods_1 = methods; _i < methods_1.length; _i++) {
        var method = methods_1[_i];
        var _loop_1 = function (operand) {
            if ((operand === null || operand === void 0 ? void 0 : operand.startsWith("0x2b")) !== true || seen.has(operand))
                return "continue";
            seen.add(operand);
            (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
                return readMethodSpec({ bytes: bytes, layout: layout, members: members, issues: issues, arities: arities }, operand);
            }, issues);
        };
        for (var _a = 0, _b = method.body.anchors; _a < _b.length; _a++) {
            var operand = _b[_a].operand;
            _loop_1(operand);
        }
    }
    return { members: members, issues: issues };
};
exports.edgeTargets = edgeTargets;
/**
 * Map one MethodSpec to its generic method, then check its instantiation
 * decodes and matches that method's generic arity. A readable Method column
 * keeps its name when the rest is malformed; the failure makes coverage partial.
 */
var readMethodSpec = function (_a, token) {
    var _b;
    var bytes = _a.bytes, layout = _a.layout, members = _a.members, issues = _a.issues, arities = _a.arities;
    var scope = "metadata.MethodSpec:".concat(token);
    var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 0x2b, Number.parseInt(token.slice(4), 16));
    var methodRaw = cursor.readIndex(layout.codedIndexSize("MethodDefOrRef"));
    var instantiation = cursor.readIndex(layout.blobIndexSize);
    var methodReason = (0, ManagedMetadataHeaps_js_1.metadataCodedTokenInvalidReason)(methodRaw, 1, [6, 10], layout.rowCounts);
    if (methodReason !== null || methodRaw === 0)
        issues.push({
            code: "invalid-row",
            scope: scope,
            offset: cursor.start,
            detail: methodReason === null
                ? "MethodSpec method coded index 0x0 is null, but the Method column must reference a row"
                : "MethodSpec method coded index 0x".concat(methodRaw.toString(16), " is invalid: ").concat(methodReason),
        });
    var generic = (0, ManagedMetadataHeaps_js_1.metadataCodedToken)(methodRaw, 1, [6, 10], layout.rowCounts);
    var target = generic === null ? undefined : members.get(generic);
    // A MethodSpec instantiates a method, so a field target never lends it a
    // name, even to a field operand.
    if (target !== undefined && target.kind !== "field")
        members.set(token, __assign(__assign({}, target), { token: token }));
    var types = (0, ManagedMemberInspectorCore_js_1.specSignature)(layout, (0, ManagedMetadataHeaps_js_1.readMetadataBlob)(bytes, layout, instantiation, layout.blob.size), { form: "instantiation", scope: scope, offset: cursor.start });
    if (generic === null)
        return;
    // Prefer the arity the target's owner decoded; read the raw signature only
    // for a target nothing decoded, such as a MethodDef outside the selection.
    if ((target === null || target === void 0 ? void 0 : target.genericArity) === undefined && !arities.has(generic))
        arities.set(generic, (0, ManagedMemberInspectorCore_js_1.methodGenericArity)(layout, methodSignatureBlob(bytes, layout, generic)));
    var arity = (target === null || target === void 0 ? void 0 : target.genericArity) === undefined
        ? ((_b = arities.get(generic)) !== null && _b !== void 0 ? _b : null)
        : target.genericArity;
    if (arity !== types.length)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", scope, arity === null
            ? "MethodSpec method does not have a decodable method signature"
            : "MethodSpec supplies ".concat(String(types.length), " type argument(s), but its method declares ").concat(String(arity), " generic parameter(s)"), cursor.start);
};
/** The Signature column of a MethodDef or MemberRef row. */
var methodSignatureBlob = function (bytes, layout, token) {
    var table = Number.parseInt(token.slice(2, 4), 16);
    var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, table, Number.parseInt(token.slice(4), 16));
    if (table === 6) {
        cursor.readUInt32();
        cursor.readUInt16();
        cursor.readUInt16();
    }
    else
        cursor.readIndex(layout.codedIndexSize("MemberRefParent"));
    cursor.readIndex(layout.stringIndexSize);
    return (0, ManagedMetadataHeaps_js_1.readMetadataBlob)(bytes, layout, cursor.readIndex(layout.blobIndexSize), layout.blob.size);
};
