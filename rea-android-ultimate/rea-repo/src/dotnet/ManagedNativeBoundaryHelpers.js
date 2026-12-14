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
exports.buildNativeBoundaryInspection = exports.nativeBoundarySummary = exports.cliNative = exports.nativeImplementations = exports.parseImplMaps = exports.parseMethods = exports.parseFields = exports.parseModuleRefs = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var managedArtifact_js_1 = require("../domain/managed/managedArtifact.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedMetadataInventory_js_1 = require("./ManagedMetadataInventory.js");
var ManagedPeReader_js_1 = require("./ManagedPeReader.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var flagsHex = function (value) {
    return "0x".concat(value.toString(16).padStart(4, "0"));
};
var parseModuleRefs = function (bytes, layout, heapExtent, issues) {
    var _a;
    var refs = [];
    var table = layout.table(26);
    var _loop_1 = function (row) {
        (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 26, row);
            refs.push({
                token: (0, ManagedMetadataHeaps_js_1.metadataToken)(26, row),
                row_offset: cursor.start,
                name: (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent),
            });
        }, issues);
    };
    for (var row = 1; row <= ((_a = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _a !== void 0 ? _a : 0); row += 1) {
        _loop_1(row);
    }
    return refs;
};
exports.parseModuleRefs = parseModuleRefs;
var parseFields = function (bytes, layout, heapExtent, issues) {
    var _a;
    var fields = new Map();
    var table = layout.table(4);
    var _loop_2 = function (row) {
        (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 4, row);
            var flags = cursor.readUInt16();
            var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent);
            cursor.readIndex(layout.blobIndexSize);
            var token = (0, ManagedMetadataHeaps_js_1.metadataToken)(4, row);
            fields.set(token, {
                token: token,
                rowOffset: cursor.start,
                kind: "field",
                name: name,
                flags: flags,
                implFlags: null,
                rva: null,
            });
        }, issues);
    };
    for (var row = 1; row <= ((_a = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _a !== void 0 ? _a : 0); row += 1) {
        _loop_2(row);
    }
    return fields;
};
exports.parseFields = parseFields;
var parseMethods = function (bytes, layout, heapExtent, issues) {
    var _a;
    var methods = new Map();
    var table = layout.table(6);
    var _loop_3 = function (row) {
        (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 6, row);
            var rva = cursor.readUInt32();
            var implFlags = cursor.readUInt16();
            var flags = cursor.readUInt16();
            var name = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent);
            cursor.readIndex(layout.blobIndexSize);
            cursor.readIndex(layout.tableIndexSize(8));
            var token = (0, ManagedMetadataHeaps_js_1.metadataToken)(6, row);
            methods.set(token, {
                token: token,
                rowOffset: cursor.start,
                kind: "method",
                name: name,
                flags: flags,
                implFlags: implFlags,
                rva: rva,
            });
        }, issues);
    };
    for (var row = 1; row <= ((_a = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _a !== void 0 ? _a : 0); row += 1) {
        _loop_3(row);
    }
    return methods;
};
exports.parseMethods = parseMethods;
var parseImplMaps = function (_a) {
    var _b;
    var bytes = _a.bytes, layout = _a.layout, heapExtent = _a.heapExtent, modules = _a.modules, members = _a.members, issues = _a.issues;
    var moduleNames = new Map(modules.map(function (module) { return [module.token, module]; }));
    var imports = [];
    var table = layout.table(28);
    var _loop_4 = function (row) {
        (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var _a, _b, _c, _d, _e, _f;
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 28, row);
            var mappingFlags = cursor.readUInt16();
            var memberForwardedOffset = cursor.offset;
            var memberForwardedRaw = cursor.readIndex(layout.codedIndexSize("MemberForwarded"));
            var memberForwardedReason = (0, ManagedMetadataHeaps_js_1.metadataCodedTokenInvalidReason)(memberForwardedRaw, 1, [4, 6], layout.rowCounts);
            if (memberForwardedReason !== null || memberForwardedRaw === 0)
                issues.push({
                    code: "invalid-row",
                    scope: "metadata.ImplMap:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(28, row)),
                    offset: memberForwardedOffset,
                    detail: memberForwardedReason === null
                        ? "ImplMap MemberForwarded coded index 0x0 is null, but the column must reference a Field or MethodDef row"
                        : "ImplMap MemberForwarded coded index 0x".concat(memberForwardedRaw.toString(16), " is invalid: ").concat(memberForwardedReason),
                });
            var memberToken = (0, ManagedMetadataHeaps_js_1.metadataCodedToken)(memberForwardedRaw, 1, [4, 6], layout.rowCounts);
            var importName = (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, cursor.readIndex(layout.stringIndexSize), heapExtent);
            var importScopeOffset = cursor.offset;
            var importScopeRow = cursor.readIndex(layout.tableIndexSize(26));
            var moduleCount = (_b = (_a = layout.table(26)) === null || _a === void 0 ? void 0 : _a.rowCount) !== null && _b !== void 0 ? _b : 0;
            var validImportScope = importScopeRow > 0 && importScopeRow <= moduleCount;
            if (!validImportScope)
                issues.push({
                    code: "invalid-row",
                    scope: "metadata.ImplMap:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(28, row)),
                    offset: importScopeOffset,
                    detail: "ImplMap ImportScope row ".concat(String(importScopeRow), " must reference a ModuleRef row between 1 and ").concat(String(moduleCount)),
                });
            var importScopeToken = validImportScope
                ? (0, ManagedMetadataHeaps_js_1.metadataToken)(26, importScopeRow)
                : null;
            var member = memberToken === null ? undefined : members.get(memberToken);
            imports.push({
                token: (0, ManagedMetadataHeaps_js_1.metadataToken)(28, row),
                row_offset: cursor.start,
                mapping_flags: mappingFlags,
                mapping_flags_hex: flagsHex(mappingFlags),
                member_token: memberToken,
                member_kind: (_c = member === null || member === void 0 ? void 0 : member.kind) !== null && _c !== void 0 ? _c : "unknown",
                member_name: (_d = member === null || member === void 0 ? void 0 : member.name) !== null && _d !== void 0 ? _d : null,
                import_name: importName,
                import_scope_token: importScopeToken,
                import_scope_name: importScopeToken === null
                    ? null
                    : ((_f = (_e = moduleNames.get(importScopeToken)) === null || _e === void 0 ? void 0 : _e.name) !== null && _f !== void 0 ? _f : null),
                no_mangle: (mappingFlags & 0x0001) !== 0,
                char_set: charSet(mappingFlags),
                call_convention: callConvention(mappingFlags),
                supports_last_error: (mappingFlags & 0x0040) !== 0,
                best_fit: bestFit(mappingFlags),
                throw_on_unmappable_char: throwOnUnmappable(mappingFlags),
                verification: "managed-declaration-only",
            });
        }, issues);
    };
    for (var row = 1; row <= ((_b = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _b !== void 0 ? _b : 0); row += 1) {
        _loop_4(row);
    }
    return imports;
};
exports.parseImplMaps = parseImplMaps;
var charSet = function (flags) {
    switch (flags & 0x0006) {
        case 0x0000:
            return "not-specified";
        case 0x0002:
            return "ansi";
        case 0x0004:
            return "unicode";
        case 0x0006:
            return "auto";
        default:
            return "unknown";
    }
};
var callConvention = function (flags) {
    switch (flags & 0x0700) {
        case 0x0000:
            return "not-specified";
        case 0x0100:
            return "winapi";
        case 0x0200:
            return "cdecl";
        case 0x0300:
            return "stdcall";
        case 0x0400:
            return "thiscall";
        case 0x0500:
            return "fastcall";
        default:
            return "unknown";
    }
};
var bestFit = function (flags) {
    switch (flags & 0x0030) {
        case 0x0000:
            return "assembly-default";
        case 0x0010:
            return "enabled";
        case 0x0020:
            return "disabled";
        default:
            return "unknown";
    }
};
var throwOnUnmappable = function (flags) {
    switch (flags & 0x3000) {
        case 0x0000:
            return "assembly-default";
        case 0x1000:
            return "enabled";
        case 0x2000:
            return "disabled";
        default:
            return "unknown";
    }
};
var nativeImplementations = function (methods, pinvokeTokens) {
    var _a, _b;
    var implementations = [];
    for (var _i = 0, methods_1 = methods; _i < methods_1.length; _i++) {
        var method = methods_1[_i];
        if (method.kind !== "method")
            continue;
        var implFlags = (_a = method.implFlags) !== null && _a !== void 0 ? _a : 0;
        var codeType = codeTypeFor(implFlags);
        var managedKind = managedKindFor(implFlags);
        var pinvokeDeclared = pinvokeTokens.has(method.token) || (method.flags & 0x2000) !== 0;
        if (!pinvokeDeclared && codeType === "il" && managedKind === "managed")
            continue;
        implementations.push({
            token: method.token,
            row_offset: method.rowOffset,
            name: method.name,
            rva: (_b = method.rva) !== null && _b !== void 0 ? _b : 0,
            flags: method.flags,
            impl_flags: implFlags,
            code_type: codeType,
            managed_kind: managedKind,
            pinvoke_declared: pinvokeDeclared,
            boundary_kind: boundaryKind(pinvokeDeclared, codeType, managedKind),
            body_interpretation: codeType === "il" && managedKind === "managed" && !pinvokeDeclared
                ? "managed-cil"
                : method.rva === 0
                    ? "not-file-backed"
                    : "native-or-runtime",
        });
    }
    return implementations;
};
exports.nativeImplementations = nativeImplementations;
var codeTypeFor = function (implFlags) {
    switch (implFlags & 0x0003) {
        case 0x0000:
            return "il";
        case 0x0001:
            return "native";
        case 0x0002:
            return "optil";
        case 0x0003:
            return "runtime";
        default:
            return "unknown";
    }
};
var managedKindFor = function (implFlags) {
    switch (implFlags & 0x0004) {
        case 0x0000:
            return "managed";
        case 0x0004:
            return "unmanaged";
        default:
            return "unknown";
    }
};
var boundaryKind = function (pinvokeDeclared, codeType, managedKind) {
    if (pinvokeDeclared)
        return "pinvoke";
    if (codeType === "native")
        return "native-body";
    if (codeType === "runtime")
        return "runtime-provided";
    if (managedKind === "unmanaged")
        return "unmanaged-method";
    return "mixed-or-unknown";
};
var cliNative = function (cli) {
    if (cli === null)
        return null;
    return {
        il_only: (cli.flags & 1) !== 0,
        requires_32bit: (0, ManagedPeReader_js_1.managedCli32BitRequirement)(cli.flags) === "required",
        strong_name_signed: (cli.flags & 8) !== 0,
        native_entry_point: (cli.flags & 16) !== 0,
        ready_to_run_signature: cli.readyToRunSignature,
        managed_native_header_rva: cli.managedNativeHeader.rva,
        managed_native_header_size: cli.managedNativeHeader.size,
    };
};
exports.cliNative = cliNative;
/** Summarize declaration counts with the native facets of the CLI header. */
var nativeBoundarySummary = function (cli, counts) {
    var _a;
    return (__assign(__assign({}, counts), { ready_to_run: (_a = cli === null || cli === void 0 ? void 0 : cli.readyToRunSignature) !== null && _a !== void 0 ? _a : null, mixed_mode_or_native_header: cli === null
            ? null
            : (0, ManagedPeReader_js_1.managedCliIsMixedClrNative)(cli) ||
                cli.managedNativeHeader.rva !== 0 ||
                cli.managedNativeHeader.size !== 0 ||
                (cli.flags & 16) !== 0 }));
};
exports.nativeBoundarySummary = nativeBoundarySummary;
var buildNativeBoundaryInspection = function (_a) {
    var _b, _c;
    var target = _a.target, bytes = _a.bytes, pe = _a.pe, layout = _a.layout, inventory = _a.inventory, moduleRefs = _a.moduleRefs, imports = _a.imports, implementations = _a.implementations, issues = _a.issues;
    return managedArtifact_js_1.managedNativeBoundaryInspectionSchema.parse((0, ManagedDecodeBudget_js_1.admitManagedProjection)({
        artifact: {
            path: target.path,
            sha256: target.sha256,
            byte_length: bytes.length,
            format: "pe",
        },
        module: inventory.module,
        metadata: {
            status: issues.length === 0 ? "complete" : "partial",
            version: layout.version,
            table_row_counts: (0, ManagedMetadataInventory_js_1.managedTableRowCounts)(layout),
        },
        identity_scope: {
            token_identity: "build-local",
            requires_artifact_sha256: target.sha256,
            requires_mvid: (_c = (_b = inventory.module) === null || _b === void 0 ? void 0 : _b.mvid) !== null && _c !== void 0 ? _c : null,
        },
        cli_native: (0, exports.cliNative)(pe.cli),
        module_refs: moduleRefs,
        pinvoke_imports: imports,
        native_implementations: implementations,
        summary: (0, exports.nativeBoundarySummary)(pe.cli, {
            module_ref_count: moduleRefs.length,
            pinvoke_import_count: imports.length,
            native_implementation_count: implementations.length,
        }),
        coverage: {
            state: issues.length === 0 ? "complete" : "partial",
            issues: issues,
        },
        limitations: [
            "P/Invoke rows prove managed import declarations only; this inspection does not verify that a native library, export, thunk, or provider-qualified function exists.",
            "Managed metadata tokens are build-local coordinates and are only meaningful with the reported artifact SHA-256 and MVID.",
            "ReadyToRun, NativeAOT, C++/CLI, and IL2CPP native semantics require separately selected native-provider evidence; this tool does not translate managed tokens into native addresses.",
        ],
    }, (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout)));
};
exports.buildNativeBoundaryInspection = buildNativeBoundaryInspection;
