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
exports.describeElectronFuseFindings = exports.electronFuseName = exports.electronFuseState = exports.inspectElectronFusesInputSchema = exports.electronFuseReportSchema = exports.electronFuseImplicationSchema = exports.electronFuseSchema = exports.ELECTRON_FUSE_V1_NAMES = exports.ELECTRON_FUSE_STATE_BYTES = exports.ELECTRON_FUSE_SENTINEL = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("../digests.js");
var localPath_js_1 = require("../localPath.js");
/** ASCII sentinel that introduces an Electron fuse wire in an Electron binary. */
exports.ELECTRON_FUSE_SENTINEL = "dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX";
/** Wire bytes from the Electron fuse wire: disabled, enabled, and removed. */
exports.ELECTRON_FUSE_STATE_BYTES = {
    disabled: 0x30,
    enabled: 0x31,
    removed: 0x72,
};
/**
 * FuseV1 index order. An index past this table, or any index on another wire
 * version, keeps a null name and its raw byte.
 */
exports.ELECTRON_FUSE_V1_NAMES = [
    "RunAsNode",
    "EnableCookieEncryption",
    "EnableNodeOptionsEnvironmentVariable",
    "EnableNodeCliInspectArguments",
    "EnableEmbeddedAsarIntegrityValidation",
    "OnlyLoadAppFromAsar",
    "LoadBrowserProcessSpecificV8Snapshot",
    "GrantFileProtocolExtraPrivileges",
    "WasmTrapHandlers",
];
var FUSE_IMPLICATIONS = [
    {
        subject: "node_cli_inspect_arguments",
        fuseIndex: 3,
        enabled: "honored",
        inactive: "not_honored",
    },
    {
        subject: "electron_run_as_node",
        fuseIndex: 0,
        enabled: "honored",
        inactive: "not_honored",
    },
    {
        subject: "embedded_asar_integrity_validation",
        fuseIndex: 4,
        enabled: "enforced",
        inactive: "not_enforced",
    },
    {
        subject: "only_load_app_from_asar",
        fuseIndex: 5,
        enabled: "restricted_to_app_asar",
        inactive: "not_restricted_to_app_asar",
    },
];
var OTHER_MEANS_LIMITATION = "Fuse state does not prove the application enables Inspector through other means, such as app.commandLine or a remote-debugging switch in application code.";
var MISSING_SENTINEL_LIMITATION = "A missing sentinel means fuse state is unknown, not that every fuse is disabled.";
var byteSchema = zod_1.z.number().int().min(0).max(255);
var fuseStateSchema = zod_1.z.enum(["enabled", "disabled", "removed", "unknown"]);
/** One fuse byte, with a version-1 name when the pinned table covers its index. */
exports.electronFuseSchema = zod_1.z.strictObject({
    index: zod_1.z.number().int().nonnegative(),
    name: zod_1.z.string().min(1).nullable(),
    state: fuseStateSchema,
    raw_byte: byteSchema,
});
var electronFuseSentinelSchema = zod_1.z.strictObject({
    sentinel_offset: zod_1.z.number().int().nonnegative(),
    wire_version: byteSchema.nullable(),
    declared_length: byteSchema.nullable(),
    fuses: zod_1.z.array(exports.electronFuseSchema),
    complete: zod_1.z.boolean(),
});
var electronFuseSliceSchema = zod_1.z.strictObject({
    index: zod_1.z.number().int().nonnegative(),
    file_offset: zod_1.z.number().int().nonnegative(),
    size: zod_1.z.number().int().nonnegative(),
    architecture: zod_1.z.string().min(1).nullable(),
    sentinel_count: zod_1.z.number().int().nonnegative(),
    sentinels: zod_1.z.array(electronFuseSentinelSchema),
});
var implicationLocation = {
    relationship: zod_1.z.literal("derivation"),
    slice_index: zod_1.z.number().int().nonnegative(),
    sentinel_offset: zod_1.z.number().int().nonnegative(),
};
/** Derived runtime meaning of one observed fuse byte. The fuse bytes stay observed. */
exports.electronFuseImplicationSchema = zod_1.z.discriminatedUnion("subject", [
    zod_1.z.strictObject(__assign(__assign({}, implicationLocation), { subject: zod_1.z.literal("node_cli_inspect_arguments"), fuse_index: zod_1.z.literal(3), outcome: zod_1.z.enum(["honored", "not_honored", "unknown"]) })),
    zod_1.z.strictObject(__assign(__assign({}, implicationLocation), { subject: zod_1.z.literal("electron_run_as_node"), fuse_index: zod_1.z.literal(0), outcome: zod_1.z.enum(["honored", "not_honored", "unknown"]) })),
    zod_1.z.strictObject(__assign(__assign({}, implicationLocation), { subject: zod_1.z.literal("embedded_asar_integrity_validation"), fuse_index: zod_1.z.literal(4), outcome: zod_1.z.enum(["enforced", "not_enforced", "unknown"]) })),
    zod_1.z.strictObject(__assign(__assign({}, implicationLocation), { subject: zod_1.z.literal("only_load_app_from_asar"), fuse_index: zod_1.z.literal(5), outcome: zod_1.z.enum([
            "restricted_to_app_asar",
            "not_restricted_to_app_asar",
            "unknown",
        ]) })),
]);
/** Inline fuse observation for one selected app bundle or Electron executable. */
exports.electronFuseReportSchema = zod_1.z
    .strictObject({
    artifact: zod_1.z
        .strictObject({
        selected_path: localPath_js_1.localPathStringSchema,
        resolved_path: localPath_js_1.localPathStringSchema,
        sha256: digests_js_1.digestSchema,
        bytes: zod_1.z.number().int().nonnegative(),
        format: zod_1.z.enum(["mach-o", "mach-o-universal", "pe", "elf"]),
    })
        .describe("Caller-selected path, resolved regular file, and the container that was read"),
    slices: zod_1.z
        .array(electronFuseSliceSchema)
        .describe("One entry per universal Mach-O slice, or a single entry for a thin Mach-O, PE, or ELF file. Sentinel offsets are file-absolute."),
    runtime_implications: zod_1.z
        .array(exports.electronFuseImplicationSchema)
        .describe("Derivations from version-1 fuse bytes. Each entry names the fuse index it came from."),
    limitations: zod_1.z.array(zod_1.z.string().min(1)),
})
    .superRefine(function (report, context) {
    validateReportBounds(report, context);
});
exports.inspectElectronFusesInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute filesystem path to a macOS .app bundle, Electron Framework binary, Windows PE executable, or Linux ELF executable"),
});
/** Decode one fuse wire byte. Any other value stays unknown and keeps the raw byte. */
var electronFuseState = function (byte) {
    if (byte === exports.ELECTRON_FUSE_STATE_BYTES.disabled)
        return "disabled";
    if (byte === exports.ELECTRON_FUSE_STATE_BYTES.enabled)
        return "enabled";
    if (byte === exports.ELECTRON_FUSE_STATE_BYTES.removed)
        return "removed";
    return "unknown";
};
exports.electronFuseState = electronFuseState;
/** Pinned version-1 name, or null when this wire version or index has no table entry. */
var electronFuseName = function (wireVersion, index) { var _a; return wireVersion === 1 ? ((_a = exports.ELECTRON_FUSE_V1_NAMES[index]) !== null && _a !== void 0 ? _a : null) : null; };
exports.electronFuseName = electronFuseName;
/**
 * Attach derivations and reading limitations without choosing among multiple
 * sentinels. Embedded ASAR integrity is compiled only for Mach-O and PE, so an
 * ELF byte stays observed and its enforcement outcome stays unknown.
 */
var describeElectronFuseFindings = function (slices, container) {
    var runtime_implications = [];
    var limitations = [OTHER_MEANS_LIMITATION, MISSING_SENTINEL_LIMITATION];
    for (var _i = 0, slices_1 = slices; _i < slices_1.length; _i++) {
        var slice = slices_1[_i];
        if (slice.sentinel_count === 0)
            limitations.push("Slice ".concat(slice.index, " at file offset ").concat(slice.file_offset, " contains no Electron fuse sentinel; fuse state for that slice is unknown, not disabled."));
        else if (slice.sentinel_count > 1)
            limitations.push("Slice ".concat(slice.index, " at file offset ").concat(slice.file_offset, " contains ").concat(slice.sentinel_count, " Electron fuse sentinels; every sentinel is reported and none is selected."));
        for (var _a = 0, _b = slice.sentinels; _a < _b.length; _a++) {
            var sentinel = _b[_a];
            describeSentinel(slice.index, sentinel, container, runtime_implications, limitations);
        }
    }
    return { runtime_implications: runtime_implications, limitations: limitations };
};
exports.describeElectronFuseFindings = describeElectronFuseFindings;
/** Electron compiles this validation for macOS (Mach-O) and Windows (PE) only. */
var embeddedAsarIntegrityApplies = function (container) {
    return container === "mach-o" ||
        container === "mach-o-universal" ||
        container === "pe";
};
var describeSentinel = function (sliceIndex, sentinel, container, implications, limitations) {
    if (!sentinel.complete)
        limitations.push("Electron fuse wire at file offset ".concat(sentinel.sentinel_offset, " is truncated; fuse bytes past the slice stay unknown."));
    if (sentinel.wire_version === null)
        return;
    if (sentinel.wire_version !== 1) {
        limitations.push("Electron fuse wire at file offset ".concat(sentinel.sentinel_offset, " uses wire version ").concat(sentinel.wire_version, "; version 1 is the only pinned name table, so runtime implications for this wire are unknown."));
        return;
    }
    var _loop_1 = function (spec) {
        var fuse = sentinel.fuses.find(function (item) { return item.index === spec.fuseIndex; });
        if (fuse === undefined) {
            limitations.push("Electron fuse wire at file offset ".concat(sentinel.sentinel_offset, " does not include fuse index ").concat(spec.fuseIndex, "; that runtime implication is unknown."));
            return "continue";
        }
        var applicabilityUnknown = spec.subject === "embedded_asar_integrity_validation" &&
            !embeddedAsarIntegrityApplies(container);
        if (applicabilityUnknown)
            limitations.push("Electron compiles embedded ASAR integrity validation only on macOS and Windows; the observed fuse byte at file offset ".concat(sentinel.sentinel_offset, " does not establish enforcement."));
        implications.push(implicationFor(spec, applicabilityUnknown ? "unknown" : fuse.state, {
            slice_index: sliceIndex,
            sentinel_offset: sentinel.sentinel_offset,
        }));
    };
    for (var _i = 0, FUSE_IMPLICATIONS_1 = FUSE_IMPLICATIONS; _i < FUSE_IMPLICATIONS_1.length; _i++) {
        var spec = FUSE_IMPLICATIONS_1[_i];
        _loop_1(spec);
    }
};
var implicationFor = function (spec, state, location) {
    var outcome = state === "enabled"
        ? spec.enabled
        : state === "unknown"
            ? "unknown"
            : spec.inactive;
    return __assign({ relationship: "derivation", subject: spec.subject, fuse_index: spec.fuseIndex, outcome: outcome }, location);
};
var validateReportBounds = function (report, context) {
    var size = report.artifact.bytes;
    for (var _i = 0, _a = report.slices.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], sliceIndex = _b[0], slice = _b[1];
        if (slice.index !== sliceIndex)
            context.addIssue({
                code: "custom",
                path: ["slices", sliceIndex, "index"],
                message: "Slice index does not match its position in the report.",
            });
        if (slice.sentinel_count !== slice.sentinels.length)
            context.addIssue({
                code: "custom",
                path: ["slices", sliceIndex, "sentinel_count"],
                message: "Sentinel count does not match the reported sentinels.",
            });
        if (slice.file_offset > size || slice.size > size - slice.file_offset)
            context.addIssue({
                code: "custom",
                path: ["slices", sliceIndex],
                message: "Slice range extends outside the selected artifact.",
            });
        for (var _c = 0, _d = slice.sentinels.entries(); _c < _d.length; _c++) {
            var _e = _d[_c], sentinelIndex = _e[0], sentinel = _e[1];
            validateSentinel(slice, sentinel, sliceIndex, sentinelIndex, context);
        }
    }
    var expected = new Set((0, exports.describeElectronFuseFindings)(report.slices, report.artifact.format).runtime_implications.map(implicationKey));
    var _loop_2 = function (index, implication) {
        if (!expected.has(implicationKey(implication)))
            context.addIssue({
                code: "custom",
                path: ["runtime_implications", index],
                message: "Runtime implication is not supported by the reported fuse bytes and applicability.",
            });
        var slice = report.slices[implication.slice_index];
        if ((slice === null || slice === void 0 ? void 0 : slice.sentinels.some(function (sentinel) { return sentinel.sentinel_offset === implication.sentinel_offset; })) !== true)
            context.addIssue({
                code: "custom",
                path: ["runtime_implications", index],
                message: "Runtime implication does not reference a reported sentinel.",
            });
    };
    for (var _f = 0, _g = report.runtime_implications.entries(); _f < _g.length; _f++) {
        var _h = _g[_f], index = _h[0], implication = _h[1];
        _loop_2(index, implication);
    }
};
var implicationKey = function (fact) {
    return JSON.stringify([
        fact.slice_index,
        fact.sentinel_offset,
        fact.subject,
        fact.fuse_index,
        fact.outcome,
    ]);
};
var validateSentinel = function (slice, sentinel, sliceIndex, sentinelIndex, context) {
    var sentinelEnd = sentinel.sentinel_offset + exports.ELECTRON_FUSE_SENTINEL.length;
    var wireEnd = sentinelEnd +
        (sentinel.wire_version === null ? 0 : 1) +
        (sentinel.declared_length === null ? 0 : 1) +
        sentinel.fuses.length;
    if (wireEnd > slice.file_offset + slice.size)
        context.addIssue({
            code: "custom",
            path: ["slices", sliceIndex, "sentinels", sentinelIndex],
            message: "Reported wire header or fuse bytes extend outside the slice.",
        });
    if (sentinel.sentinel_offset < slice.file_offset ||
        sentinelEnd > slice.file_offset + slice.size)
        context.addIssue({
            code: "custom",
            path: [
                "slices",
                sliceIndex,
                "sentinels",
                sentinelIndex,
                "sentinel_offset",
            ],
            message: "Sentinel is outside its slice.",
        });
    if (sentinel.wire_version === null && sentinel.declared_length !== null)
        context.addIssue({
            code: "custom",
            path: [
                "slices",
                sliceIndex,
                "sentinels",
                sentinelIndex,
                "declared_length",
            ],
            message: "A wire without a version byte cannot declare a fuse count.",
        });
    if (sentinel.complete &&
        (sentinel.declared_length === null ||
            sentinel.fuses.length !== sentinel.declared_length))
        context.addIssue({
            code: "custom",
            path: ["slices", sliceIndex, "sentinels", sentinelIndex, "complete"],
            message: "A complete wire must contain every declared fuse byte.",
        });
    if (!sentinel.complete &&
        sentinel.declared_length !== null &&
        sentinel.fuses.length >= sentinel.declared_length)
        context.addIssue({
            code: "custom",
            path: ["slices", sliceIndex, "sentinels", sentinelIndex, "complete"],
            message: "An incomplete wire must omit at least one declared fuse byte.",
        });
    for (var _i = 0, _a = sentinel.fuses.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], fuseIndex = _b[0], fuse = _b[1];
        if (fuse.index !== fuseIndex)
            context.addIssue({
                code: "custom",
                path: [
                    "slices",
                    sliceIndex,
                    "sentinels",
                    sentinelIndex,
                    "fuses",
                    fuseIndex,
                    "index",
                ],
                message: "Fuse index does not match its wire position.",
            });
        if (fuse.state !== (0, exports.electronFuseState)(fuse.raw_byte))
            context.addIssue({
                code: "custom",
                path: [
                    "slices",
                    sliceIndex,
                    "sentinels",
                    sentinelIndex,
                    "fuses",
                    fuseIndex,
                    "state",
                ],
                message: "Fuse state does not match its raw byte.",
            });
        if (sentinel.wire_version !== null &&
            fuse.name !== (0, exports.electronFuseName)(sentinel.wire_version, fuse.index))
            context.addIssue({
                code: "custom",
                path: [
                    "slices",
                    sliceIndex,
                    "sentinels",
                    sentinelIndex,
                    "fuses",
                    fuseIndex,
                    "name",
                ],
                message: "Fuse name does not match the pinned version-1 table.",
            });
    }
};
