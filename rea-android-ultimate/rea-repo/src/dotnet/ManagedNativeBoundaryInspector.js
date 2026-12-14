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
exports.inspectManagedNativeBoundariesBytes = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var managedArtifact_js_1 = require("../domain/managed/managedArtifact.js");
var ManagedMetadataInventory_js_1 = require("./ManagedMetadataInventory.js");
var ManagedMetadataLayout_js_1 = require("./ManagedMetadataLayout.js");
var ManagedTypeMemberLists_js_1 = require("./ManagedTypeMemberLists.js");
var ManagedPeReader_js_1 = require("./ManagedPeReader.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var ManagedNativeBoundaryHelpers_js_1 = require("./ManagedNativeBoundaryHelpers.js");
/**
 * Report a PE whose CLI metadata is absent or cannot be admitted. `cli`
 * holds the CLI header when the header itself was admitted; otherwise
 * the header is absent (`not-managed`) or unreadable (`malformed`).
 */
var emptyInspection = function (target, bytes, classification, _a) {
    var _b = _a === void 0 ? {} : _a, _c = _b.cli, cli = _c === void 0 ? null : _c, _d = _b.issues, issues = _d === void 0 ? [] : _d;
    return managedArtifact_js_1.managedNativeBoundaryInspectionSchema.parse((0, ManagedDecodeBudget_js_1.admitManagedProjection)({
        artifact: {
            path: target.path,
            sha256: target.sha256,
            byte_length: bytes.length,
            format: "pe",
        },
        module: null,
        metadata: {
            status: issues.some(function (issue) { return issue.code === "resource-limit"; })
                ? "partial"
                : classification === "malformed"
                    ? "malformed"
                    : "absent",
            version: null,
            table_row_counts: {},
        },
        identity_scope: {
            token_identity: "build-local",
            requires_artifact_sha256: target.sha256,
            requires_mvid: null,
        },
        cli_native: (0, ManagedNativeBoundaryHelpers_js_1.cliNative)(cli),
        module_refs: [],
        pinvoke_imports: [],
        native_implementations: [],
        summary: (0, ManagedNativeBoundaryHelpers_js_1.nativeBoundarySummary)(cli, {
            module_ref_count: 0,
            pinvoke_import_count: 0,
            native_implementation_count: 0,
        }),
        coverage: { state: "unavailable", issues: issues },
        limitations: [
            "No CLI metadata was admitted; native boundary declarations are unavailable.",
            "Static inspection does not load or execute target code, so native export resolution is not performed.",
        ],
    }));
};
var readBoundaryInventory = function (bytes, pe, cli, issues) {
    var metadataOffset = pe.rvaToOffset(cli.metadata.rva, cli.metadata.size, "cli.metadata");
    var layout = (0, ManagedMetadataLayout_js_1.readManagedMetadataLayout)(bytes, metadataOffset, cli.metadata.size);
    var memberLists = (0, ManagedTypeMemberLists_js_1.readTypeMemberListFacts)(bytes, layout);
    var inventory = (0, ManagedMetadataInventory_js_1.readManagedMetadataInventory)(bytes, layout, (0, ManagedMetadataInventory_js_1.readManagedResourceDirectory)(pe, issues), memberLists);
    return { layout: layout, inventory: inventory };
};
/** Inspect managed/native boundary declarations from PE metadata without execution. */
var inspectManagedNativeBoundariesBytes = function (bytes, target) {
    var _a;
    // An unmappable PE layout is invalid input for every managed operation.
    var pe = (0, ManagedPeReader_js_1.readManagedPeLayout)(bytes);
    if (pe.cli === null)
        return emptyInspection(target, bytes, pe.cliDirectoryState !== "absent" ? "malformed" : "not-managed", { issues: pe.cliIssue === null ? [] : [pe.cliIssue] });
    var issues = [];
    var layout;
    var inventory;
    try {
        (_a = readBoundaryInventory(bytes, pe, pe.cli, issues), layout = _a.layout, inventory = _a.inventory);
    }
    catch (cause) {
        if (!(cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure))
            throw cause;
        return emptyInspection(target, bytes, "malformed", {
            cli: pe.cli,
            issues: [cause.issue],
        });
    }
    try {
        var heapExtent = Math.max(layout.strings.size, layout.blob.size);
        issues.push.apply(issues, inventory.issues);
        var moduleRefs = (0, ManagedNativeBoundaryHelpers_js_1.parseModuleRefs)(bytes, layout, heapExtent, issues);
        var members = new Map(__spreadArray(__spreadArray([], (0, ManagedNativeBoundaryHelpers_js_1.parseFields)(bytes, layout, heapExtent, issues), true), (0, ManagedNativeBoundaryHelpers_js_1.parseMethods)(bytes, layout, heapExtent, issues), true));
        var imports = (0, ManagedNativeBoundaryHelpers_js_1.parseImplMaps)({
            bytes: bytes,
            layout: layout,
            heapExtent: heapExtent,
            modules: moduleRefs,
            members: members,
            issues: issues,
        });
        var pinvokeTokens = new Set(imports
            .map(function (_a) {
            var member_token = _a.member_token;
            return member_token;
        })
            .filter(function (token) { return token !== null; }));
        var implementations = (0, ManagedNativeBoundaryHelpers_js_1.nativeImplementations)(members.values(), pinvokeTokens);
        return (0, ManagedNativeBoundaryHelpers_js_1.buildNativeBoundaryInspection)({
            target: target,
            bytes: bytes,
            pe: pe,
            layout: layout,
            inventory: inventory,
            moduleRefs: moduleRefs,
            imports: imports,
            implementations: implementations,
            issues: issues,
        });
    }
    catch (cause) {
        if (!(cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure))
            throw cause;
        return emptyInspection(target, bytes, "malformed", {
            cli: pe.cli,
            issues: __spreadArray(__spreadArray([], issues, true), [cause.issue], false),
        });
    }
};
exports.inspectManagedNativeBoundariesBytes = inspectManagedNativeBoundariesBytes;
