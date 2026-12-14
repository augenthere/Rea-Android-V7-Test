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
exports.inspectManagedMembersBytes = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var managedArtifact_js_1 = require("../domain/managed/managedArtifact.js");
var ManagedPeReader_js_1 = require("./ManagedPeReader.js");
var ManagedMetadataInventory_js_1 = require("./ManagedMetadataInventory.js");
var ManagedMetadataLayout_js_1 = require("./ManagedMetadataLayout.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var ManagedMemberInspectorCore_js_1 = require("./ManagedMemberInspectorCore.js");
var ManagedMethodSpecs_js_1 = require("./ManagedMethodSpecs.js");
var ManagedTypeNameDigests_js_1 = require("./ManagedTypeNameDigests.js");
var ManagedTypeNames_js_1 = require("./ManagedTypeNames.js");
var ManagedTypeReferences_js_1 = require("./ManagedTypeReferences.js");
var ManagedUserStrings_js_1 = require("./ManagedUserStrings.js");
var ManagedTypeMemberLists_js_1 = require("./ManagedTypeMemberLists.js");
var ManagedMemberRows_js_1 = require("./ManagedMemberRows.js");
var unavailable = function (target, bytes, issue, typeNames) {
    return managedArtifact_js_1.managedMemberInspectionSchema.parse((0, ManagedDecodeBudget_js_1.admitManagedProjection)({
        artifact: {
            path: target.path,
            sha256: target.sha256,
            byte_length: bytes.length,
            format: "pe",
        },
        module: null,
        metadata: {
            status: issue === null
                ? "absent"
                : issue.code === "resource-limit"
                    ? "partial"
                    : "malformed",
            version: null,
            table_row_counts: {},
        },
        identity_scope: {
            token_identity: "build-local",
            requires_artifact_sha256: target.sha256,
            requires_mvid: null,
        },
        types: [],
        signature_resolution: "type-names-v1",
        nesting_read: false,
        exported_types: null,
        user_strings: null,
        fields: [],
        methods: [],
        member_refs: [],
        call_edges: [],
        field_accesses: [],
        // Nothing was examined, so no requested name is known to be unmatched.
        selection: typeNames === undefined
            ? null
            : { type_names: __spreadArray([], typeNames, true), unmatched_type_names: [] },
        coverage: {
            state: "unavailable",
            issues: issue === null ? [] : [issue],
        },
        limitations: [
            issue === null
                ? "The PE has no admitted CLI metadata; managed member inspection is unavailable."
                : "The CLI metadata could not be admitted; managed member inspection is unavailable.",
        ],
    }));
};
var readMemberInventory = function (bytes, pe, issues) {
    var cli = pe.cli;
    if (cli === null)
        throw new TypeError("Managed inventory requires CLI metadata");
    var rootOffset = pe.rvaToOffset(cli.metadata.rva, cli.metadata.size, "cli.metadata");
    var layout = (0, ManagedMetadataLayout_js_1.readManagedMetadataLayout)(bytes, rootOffset, cli.metadata.size);
    var memberLists = (0, ManagedTypeMemberLists_js_1.readTypeMemberListFacts)(bytes, layout);
    var inventory = (0, ManagedMetadataInventory_js_1.readManagedMetadataInventory)(bytes, layout, (0, ManagedMetadataInventory_js_1.readManagedResourceDirectory)(pe, issues), memberLists);
    return { layout: layout, inventory: inventory, memberLists: memberLists };
};
var selectTypes = function (ranges, typeNames) {
    if (typeNames === undefined)
        return { tokens: null, selection: null, unreadableNames: 0 };
    var requested = new Set(typeNames);
    var tokens = new Set();
    var matched = new Set();
    for (var _i = 0, ranges_1 = ranges; _i < ranges_1.length; _i++) {
        var range = ranges_1[_i];
        if (range.fullName === null || !requested.has(range.fullName))
            continue;
        tokens.add(range.token);
        matched.add(range.fullName);
    }
    return {
        tokens: tokens,
        unreadableNames: ranges.filter(function (_a) {
            var fullName = _a.fullName;
            return fullName === null;
        }).length,
        selection: {
            type_names: __spreadArray([], typeNames, true),
            unmatched_type_names: typeNames.filter(function (name) { return !matched.has(name); }),
        },
    };
};
/**
 * Inspect metadata members and method bodies without loading target code.
 * Selected type names restrict full decoding to members of those exact types.
 * A caller that never reads literals, such as member comparison, can skip
 * user strings; they are then reported as not examined.
 */
var inspectManagedMembersBytes = function (bytes, target, _a) {
    var _b, _c;
    var _d = _a === void 0 ? {} : _a, typeNames = _d.typeNames, _e = _d.methodOffset, methodOffset = _e === void 0 ? 0 : _e, _f = _d.methodLimit, methodLimit = _f === void 0 ? Number.MAX_SAFE_INTEGER : _f, _g = _d.userStrings, readUserStrings = _g === void 0 ? true : _g;
    if (!Number.isSafeInteger(methodOffset) ||
        methodOffset < 0 ||
        !Number.isSafeInteger(methodLimit) ||
        methodLimit < 0)
        throw new RangeError("methodOffset and methodLimit must be non-negative safe integers");
    var pe = (0, ManagedPeReader_js_1.readManagedPeLayout)(bytes);
    if (pe.cli === null)
        return unavailable(target, bytes, pe.cliIssue, typeNames);
    var issues = [];
    try {
        var _h = readMemberInventory(bytes, pe, issues), layout_1 = _h.layout, inventory = _h.inventory, memberLists = _h.memberLists;
        (0, ManagedReaderFailure_js_1.appendManagedParseIssues)(issues, inventory.issues);
        var ranges = (0, ManagedMemberInspectorCore_js_1.typeRanges)(bytes, layout_1, issues, memberLists);
        var _j = selectTypes(ranges, typeNames), selected_1 = _j.tokens, selection = _j.selection, unreadableNames = _j.unreadableNames;
        var parsedTypes = (0, ManagedMemberInspectorCore_js_1.parseTypes)(bytes, layout_1, ranges);
        (0, ManagedReaderFailure_js_1.appendManagedParseIssues)(issues, parsedTypes.issues);
        var exportedTypes = (0, ManagedMemberRows_js_1.parseExportedTypes)(bytes, layout_1);
        (0, ManagedReaderFailure_js_1.appendManagedParseIssues)(issues, exportedTypes.issues);
        var typeReferences = (0, ManagedTypeReferences_js_1.managedTypeReferences)(bytes, layout_1, issues);
        var signatureTypeName_1 = (0, ManagedTypeNameDigests_js_1.managedTypeNameDigests)(layout_1, issues, parsedTypes, typeReferences);
        var fields = (0, ManagedMemberRows_js_1.parseFields)(bytes, layout_1, ranges, memberLists, {
            signatureTypeName: signatureTypeName_1,
            selected: selected_1,
        });
        var memberRefs = (0, ManagedMemberRows_js_1.parseMemberRefs)(bytes, layout_1, (0, ManagedTypeNames_js_1.typeNameLookup)(bytes, layout_1, ranges, issues, typeReferences), signatureTypeName_1);
        (0, ManagedReaderFailure_js_1.appendManagedParseIssues)(issues, memberRefs.issues);
        var methods = (0, ManagedMemberRows_js_1.parseMethods)({
            bytes: bytes,
            layout: layout_1,
            pe: pe,
            ranges: ranges,
            signatureTypeName: signatureTypeName_1,
            memberLists: memberLists,
            selected: selected_1,
            methodOffset: methodOffset,
            methodLimit: methodLimit,
        });
        (0, ManagedReaderFailure_js_1.appendManagedParseIssues)(issues, fields.issues, methods.issues);
        // #US literals sit beside the member inventory and carry their own
        // coverage, so their issues never make member facts partial.
        var userStrings = readUserStrings
            ? (0, ManagedUserStrings_js_1.parseUserStrings)(bytes, layout_1, __assign(__assign({}, methods), { unreadableSelectedTypes: unreadableNames }))
            : null;
        var targets = (0, ManagedMethodSpecs_js_1.edgeTargets)(bytes, layout_1, methods.methods, [
            fields.core,
            memberRefs.core,
            methods.core,
        ]);
        (0, ManagedReaderFailure_js_1.appendManagedParseIssues)(issues, targets.issues);
        var incompleteMembers = __spreadArray(__spreadArray(__spreadArray([], fields.fields, true), memberRefs.refs, true), methods.methods, true).some(function (member) { return member.signature.parse_status !== "decoded"; }) ||
            methods.methods.some(function (method) {
                return method.body.status === "partial" ||
                    method.body.status === "malformed";
            });
        var related = (0, ManagedMemberRows_js_1.edges)(methods.methods, targets.members, (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout_1));
        var types = parsedTypes.types
            .filter(function (type) { return selected_1 === null || selected_1.has(type.token); })
            .map(function (type) {
            var _a, _b;
            (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout_1).reserve(512, type.row_offset);
            return __assign(__assign({}, type), { name_sha256: (_b = (_a = signatureTypeName_1(Number.parseInt(type.token.slice(4), 16) * 4)) === null || _a === void 0 ? void 0 : _a.toString("hex")) !== null && _b !== void 0 ? _b : null });
        });
        var unnamedTypes = types.reduce(function (count, type) { return count + Number(type.name_sha256 === null); }, 0);
        var coverageIssues = (0, ManagedReaderFailure_js_1.uniqueManagedParseIssues)(issues);
        return managedArtifact_js_1.managedMemberInspectionSchema.parse((0, ManagedDecodeBudget_js_1.admitManagedProjection)({
            artifact: {
                path: target.path,
                sha256: target.sha256,
                byte_length: bytes.length,
                format: "pe",
            },
            module: inventory.module,
            metadata: {
                status: issues.length === 0 ? "complete" : "partial",
                version: layout_1.version,
                table_row_counts: (0, ManagedMetadataInventory_js_1.managedTableRowCounts)(layout_1),
            },
            identity_scope: {
                token_identity: "build-local",
                requires_artifact_sha256: target.sha256,
                requires_mvid: (_c = (_b = inventory.module) === null || _b === void 0 ? void 0 : _b.mvid) !== null && _c !== void 0 ? _c : null,
            },
            types: types,
            signature_resolution: "type-names-v1",
            nesting_read: parsedTypes.nesting.complete,
            exported_types: exportedTypes.exportedTypes,
            fields: fields.fields,
            methods: methods.methods,
            member_refs: memberRefs.refs,
            call_edges: related.callEdges,
            field_accesses: related.fieldAccesses,
            user_strings: userStrings,
            selection: selection,
            coverage: {
                state: issues.length === 0 && !incompleteMembers
                    ? "complete"
                    : "partial",
                issues: coverageIssues,
            },
            limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray([], (unnamedTypes === 0
                ? []
                : [
                    "".concat(String(unnamedTypes), " returned TypeDef name identity(s) remain unresolved; incomplete, missing, contradictory, cyclic or over-deep enclosing facts cannot be repaired by bare display names."),
                ]), true), [
                "Metadata tokens are build-local coordinates and are only meaningful with the reported artifact SHA-256 and MVID.",
                "CIL instruction anchors are decoded from file-backed method bodies only; no target assembly is loaded or executed.",
                "Exported types are reported from ExportedType rows as declared; forwarded types are not resolved in their implementing assemblies.",
                "User strings are the #US literals loaded by ldstr in the inspected method bodies, with their own coverage; instruction anchors and normalized CIL digests keep their build-local tokens.",
                "Member signatures decode ECMA-335 primitive, class, valuetype, generic instantiation, generic variable, pointer, byref, single-dimension and general array, function pointer, custom modifier, and typed reference forms; class and valuetype operands keep their encoded TypeDefOrRefOrSpec values, and unsupported forms such as vararg sentinels retain raw signature hashes."
            ], false), (selection === null
                ? []
                : [
                    "Types, fields, methods, call edges, field accesses, and user strings cover only the selected declaring types; coverage describes that selection. Edge targets outside it keep their names but are not described.",
                ]), true), (unreadableNames === 0
                ? []
                : [
                    "".concat(String(unreadableNames), " TypeDef name(s) could not be read; a name in selection.unmatched_type_names may belong to one of them, so its absence is not observed."),
                ]), true),
        }, (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout_1)));
    }
    catch (cause) {
        if (cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure)
            return unavailable(target, bytes, cause.issue, typeNames);
        throw cause;
    }
};
exports.inspectManagedMembersBytes = inspectManagedMembersBytes;
