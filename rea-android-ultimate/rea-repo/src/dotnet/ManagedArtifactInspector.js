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
exports.inspectManagedArtifactBytes = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var managedArtifact_js_1 = require("../domain/managed/managedArtifact.js");
var ManagedPeReader_js_1 = require("./ManagedPeReader.js");
var ManagedMetadataInventory_js_1 = require("./ManagedMetadataInventory.js");
var ManagedMetadataLayout_js_1 = require("./ManagedMetadataLayout.js");
var ManagedTypeMemberLists_js_1 = require("./ManagedTypeMemberLists.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var flagNames = function (flags) {
    var names = [];
    for (var _i = 0, _a = [
        [1, "il-only"],
        [2, "32-bit-required"],
        [4, "il-library"],
        [8, "strong-name-signed"],
        [16, "native-entry-point"],
        [65536, "track-debug-data"],
        [131072, "32-bit-preferred"],
    ]; _i < _a.length; _i++) {
        var _b = _a[_i], mask = _b[0], name_1 = _b[1];
        if ((flags & mask) !== 0)
            names.push(name_1);
    }
    return names;
};
var cliProjection = function (cli) { return ({
    header_offset: cli.headerOffset,
    header_size: cli.headerSize,
    runtime_version: "".concat(String(cli.runtimeMajor), ".").concat(String(cli.runtimeMinor)),
    flags: cli.flags,
    flag_names: flagNames(cli.flags),
    entry_point: cli.entryPoint === 0
        ? { kind: "none", value: null }
        : (cli.flags & 0x10) !== 0
            ? {
                kind: "native-rva",
                value: "0x".concat(cli.entryPoint.toString(16)),
            }
            : {
                kind: "metadata-token",
                value: "0x".concat(cli.entryPoint.toString(16).padStart(8, "0")),
            },
    metadata_rva: cli.metadata.rva,
    metadata_size: cli.metadata.size,
    resources_rva: cli.resources.rva,
    resources_size: cli.resources.size,
    strong_name_rva: cli.strongName.rva,
    strong_name_size: cli.strongName.size,
    managed_native_header_rva: cli.managedNativeHeader.rva,
    managed_native_header_size: cli.managedNativeHeader.size,
    ready_to_run_signature: cli.readyToRunSignature,
}); };
var peProjection = function (layout) { return ({
    machine: layout.machine,
    machine_hex: "0x".concat(layout.machine.toString(16).padStart(4, "0")),
    architecture: layout.architecture,
    optional_header: layout.optionalHeader,
    section_count: layout.sectionCount,
    characteristics: layout.characteristics,
    cli: layout.cli === null ? null : cliProjection(layout.cli),
}); };
var base = function (target, bytes, layout) { return ({
    artifact: {
        path: target.path,
        sha256: target.sha256,
        byte_length: bytes.length,
        format: "pe",
    },
    pe: peProjection(layout),
}); };
var unavailableResult = function (target, bytes, layout) {
    var _a, _b;
    var malformed = layout.cliDirectoryState !== "absent";
    var issues = layout.cliIssue === null ? [] : [layout.cliIssue];
    var limitations = malformed
        ? [
            "The PE declares a CLI directory, but its CLI header could not be admitted.",
        ]
        : [
            "The PE has no CLI data directory; managed metadata and CIL are unavailable.",
        ];
    return managedArtifact_js_1.managedArtifactInspectionSchema.parse((0, ManagedDecodeBudget_js_1.admitManagedProjection)(__assign(__assign({}, base(target, bytes, layout)), { classification: {
            status: malformed ? "malformed" : "not-managed",
            container: "pe",
            runtime_family: "unknown",
            implementation: malformed ? "unknown" : "not-managed",
            managed_architecture: "unknown",
            evidence: [
                {
                    code: malformed
                        ? "cli-directory-malformed"
                        : "cli-directory-absent",
                    detail: limitations[0],
                    file_offset: (_b = (_a = layout.cliIssue) === null || _a === void 0 ? void 0 : _a.offset) !== null && _b !== void 0 ? _b : null,
                },
            ],
        }, metadata: {
            status: malformed ? "malformed" : "absent",
            version: null,
            stream_names: [],
            table_row_counts: {},
        }, module: null, assembly: null, target_frameworks: [], references: [], resources: [], attributes: [], coverage: {
            state: malformed ? "partial" : "unavailable",
            issues: issues,
        }, limitations: limitations })));
};
var runtimeFamilyFromCliHeader = function (cli) {
    return (cli === null || cli === void 0 ? void 0 : cli.readyToRunSignature) === true
        ? "modern-dotnet"
        : cli !== null && (0, ManagedPeReader_js_1.managedCliIsMixedClrNative)(cli)
            ? "mixed-clr-native"
            : "unknown";
};
var runtimeFamilyFor = function (cli, inventory, metadata, layout) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    var evidence = [
        {
            code: "cli-header-observed",
            detail: "A file-backed PE CLI header and metadata root were admitted.",
            file_offset: cli.headerOffset,
        },
    ];
    var frameworks = inventory.targetFrameworks;
    var hasUnity = inventory.referenceNames.some(function (name) { return name === "UnityEngine" || name.startsWith("UnityEngine."); });
    var runtimeFamily = "unknown";
    if (runtimeFamilyFromCliHeader(cli) === "mixed-clr-native") {
        runtimeFamily = "mixed-clr-native";
        evidence.push({
            code: "cli-il-only-clear",
            detail: "COMIMAGE_FLAGS_ILONLY is clear, so managed and native analysis must remain composed.",
            file_offset: cli.headerOffset + 16,
        });
    }
    else if (hasUnity) {
        runtimeFamily = "unity-mono";
        evidence.push({
            code: "unity-reference-observed",
            detail: "The admitted AssemblyRef table contains a UnityEngine reference.",
            file_offset: (_b = (_a = metadata.table(35)) === null || _a === void 0 ? void 0 : _a.offset) !== null && _b !== void 0 ? _b : null,
        });
    }
    else if (frameworks.some(function (value) { return value.startsWith(".NETFramework,"); })) {
        runtimeFamily = "dotnet-framework";
        evidence.push({
            code: "target-framework-observed",
            detail: "An assembly-level TargetFrameworkAttribute names .NET Framework.",
            file_offset: (_d = (_c = metadata.table(12)) === null || _c === void 0 ? void 0 : _c.offset) !== null && _d !== void 0 ? _d : null,
        });
    }
    else if (frameworks.some(function (value) { return value.startsWith(".NETCoreApp,"); }) ||
        cli.readyToRunSignature) {
        runtimeFamily = "modern-dotnet";
        evidence.push({
            code: cli.readyToRunSignature
                ? "ready-to-run-signature-observed"
                : "target-framework-observed",
            detail: cli.readyToRunSignature
                ? "The managed native header has the ReadyToRun signature."
                : "An assembly-level TargetFrameworkAttribute names modern .NET.",
            file_offset: cli.readyToRunSignature
                ? layout.rvaToOffset(cli.managedNativeHeader.rva, 4, "cli.managed-native-header")
                : ((_f = (_e = metadata.table(12)) === null || _e === void 0 ? void 0 : _e.offset) !== null && _f !== void 0 ? _f : null),
        });
    }
    else if (frameworks.some(function (value) { return value.startsWith(".NETStandard,"); })) {
        evidence.push({
            code: "target-framework-observed",
            detail: "An assembly-level TargetFrameworkAttribute names .NET Standard, an API specification that does not identify a runtime family.",
            file_offset: (_h = (_g = metadata.table(12)) === null || _g === void 0 ? void 0 : _g.offset) !== null && _h !== void 0 ? _h : null,
        });
    }
    return { runtime_family: runtimeFamily, evidence: evidence };
};
var implementationFor = function (cli, metadata) {
    var _a;
    if (cli.readyToRunSignature)
        return "cil-and-ready-to-run";
    if ((cli.flags & 1) === 0)
        return "cpp-cli-mixed";
    return ((_a = metadata.rowCounts[6]) !== null && _a !== void 0 ? _a : 0) === 0 ? "metadata-only" : "cil";
};
var managedArchitectureFor = function (layout, cli) {
    if (layout.architecture !== "x86" || (cli.flags & 1) === 0)
        return layout.architecture;
    var requirement = (0, ManagedPeReader_js_1.managedCli32BitRequirement)(cli.flags);
    if (requirement === "required")
        return "x86";
    return requirement === "preferred" ? "anycpu-prefer-32" : "anycpu";
};
var runtimeClassification = function (_a) {
    var layout = _a.layout, metadata = _a.metadata, inventory = _a.inventory;
    var cli = layout.cli;
    if (cli === null)
        throw new TypeError("Managed classification requires CLI");
    var _b = runtimeFamilyFor(cli, inventory, metadata, layout), runtimeFamily = _b.runtime_family, evidence = _b.evidence;
    var implementation = implementationFor(cli, metadata);
    var managedArchitecture = managedArchitectureFor(layout, cli);
    evidence.push({
        code: "managed-architecture-derived",
        detail: "Managed architecture ".concat(managedArchitecture, " is derived from PE machine and CLI flags."),
        file_offset: cli.headerOffset + 16,
    });
    return {
        runtime_family: runtimeFamily,
        implementation: implementation,
        managed_architecture: managedArchitecture,
        evidence: evidence,
    };
};
var partialMetadataResult = function (_a) {
    var target = _a.target, bytes = _a.bytes, layout = _a.layout, issue = _a.issue;
    return (__assign(__assign({}, base(target, bytes, layout)), { classification: {
            status: issue.code === "resource-limit" ? "managed" : "malformed",
            container: "pe",
            runtime_family: runtimeFamilyFromCliHeader(layout.cli),
            implementation: "unknown",
            managed_architecture: "unknown",
            evidence: [
                {
                    code: "metadata-not-admitted",
                    detail: issue.detail,
                    file_offset: issue.offset,
                },
            ],
        }, metadata: {
            status: issue.code === "resource-limit" ? "partial" : "malformed",
            version: null,
            stream_names: [],
            table_row_counts: {},
        }, module: null, assembly: null, target_frameworks: [], references: [], resources: [], attributes: [], coverage: { state: "partial", issues: [issue] }, limitations: [
            issue.code === "resource-limit"
                ? "CLI metadata inspection stopped at its representation budget; omitted facts are unknown."
                : "CLI metadata could not be read because the PE/CLI structure is malformed or unsupported.",
        ] }));
};
/** Inspect PE/CLI identity directly from local bytes without CLR loading. */
var inspectManagedArtifactBytes = function (bytes, target) {
    var layout = (0, ManagedPeReader_js_1.readManagedPeLayout)(bytes);
    if (layout.cli === null)
        return unavailableResult(target, bytes, layout);
    var cli = layout.cli;
    var metadata;
    try {
        var metadataOffset = layout.rvaToOffset(cli.metadata.rva, cli.metadata.size, "cli.metadata");
        metadata = (0, ManagedMetadataLayout_js_1.readManagedMetadataLayout)(bytes, metadataOffset, cli.metadata.size);
    }
    catch (cause) {
        if (!(cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure))
            throw cause;
        return managedArtifact_js_1.managedArtifactInspectionSchema.parse((0, ManagedDecodeBudget_js_1.admitManagedProjection)(partialMetadataResult({
            target: target,
            bytes: bytes,
            layout: layout,
            issue: cause.issue,
        })));
    }
    var resourceIssues = [];
    var resourceDirectory = (0, ManagedMetadataInventory_js_1.readManagedResourceDirectory)(layout, resourceIssues);
    try {
        var memberLists = (0, ManagedTypeMemberLists_js_1.readTypeMemberListFacts)(bytes, metadata);
        var inventory = (0, ManagedMetadataInventory_js_1.readManagedMetadataInventory)(bytes, metadata, resourceDirectory, memberLists);
        var issues = __spreadArray(__spreadArray([], resourceIssues, true), inventory.issues, true);
        var limitations = __spreadArray(__spreadArray([], (issues.length === 0
            ? []
            : [
                "At least one metadata or resource item could not be read; coverage is partial.",
            ]), true), [
            "Static inspection did not load the assembly, resolve dependencies through a CLR, decompile C#, or execute target code.",
        ], false);
        return managedArtifact_js_1.managedArtifactInspectionSchema.parse((0, ManagedDecodeBudget_js_1.admitManagedProjection)(__assign(__assign({}, base(target, bytes, layout)), { classification: __assign({ status: "managed", container: "pe" }, runtimeClassification({ layout: layout, metadata: metadata, inventory: inventory })), metadata: {
                status: issues.length === 0 ? "complete" : "partial",
                version: metadata.version,
                stream_names: metadata.streamNames,
                table_row_counts: (0, ManagedMetadataInventory_js_1.managedTableRowCounts)(metadata),
            }, module: inventory.module, assembly: inventory.assembly, target_frameworks: inventory.targetFrameworks, references: inventory.references, resources: inventory.resources, attributes: inventory.attributes, coverage: {
                state: issues.length === 0 ? "complete" : "partial",
                issues: issues,
            }, limitations: limitations }), (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(metadata)));
    }
    catch (cause) {
        if (!(cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure))
            throw cause;
        return managedArtifact_js_1.managedArtifactInspectionSchema.parse((0, ManagedDecodeBudget_js_1.admitManagedProjection)(partialMetadataResult({ target: target, bytes: bytes, layout: layout, issue: cause.issue })));
    }
};
exports.inspectManagedArtifactBytes = inspectManagedArtifactBytes;
