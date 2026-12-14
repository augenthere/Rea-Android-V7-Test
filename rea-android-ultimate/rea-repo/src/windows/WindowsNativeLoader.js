"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireWindowsNativeAuthority = exports.systemWindowsNativeAuthority = exports.loadWindowsNativeAuthority = exports.windowsNativeManifestSchema = exports.windowsFileIdentitySchema = exports.windowsHandleSchema = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var node_module_1 = require("node:module");
var node_url_1 = require("node:url");
var zod_1 = require("zod");
var generatedPackageMetadata_js_1 = require("../generatedPackageMetadata.js");
/** A native resource remains opaque until the addon validates its object tag. */
exports.windowsHandleSchema = zod_1.z.custom(function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
});
/** Observed identity of an opened local NTFS object. */
exports.windowsFileIdentitySchema = zod_1.z.strictObject({
    requestedPath: zod_1.z.string(),
    finalPath: zod_1.z.string(),
    filesystem: zod_1.z.literal("NTFS"),
    volumeSerial: zod_1.z.string().regex(/^[a-f0-9]{16}$/u),
    fileId: zod_1.z.string().regex(/^[a-f0-9]{32}$/u),
    size: zod_1.z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
    directory: zod_1.z.boolean(),
});
/** Metadata bound to one packaged Windows x64 Node-API artifact. */
exports.windowsNativeManifestSchema = zod_1.z.strictObject({
    packageVersion: zod_1.z.string(),
    platform: zod_1.z.literal("win32"),
    architecture: zod_1.z.literal("x64"),
    abiVersion: zod_1.z.literal(1),
    nodeApiVersion: zod_1.z.literal(8),
    artifact: zod_1.z.literal("rea-windows-x64.node"),
    artifactSha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
});
var inspectionSchema = zod_1.z.strictObject({
    abiVersion: zod_1.z.literal(1),
    nodeApiVersion: zod_1.z.literal(8),
    architecture: zod_1.z.literal("x64"),
    filesystem: exports.windowsFileIdentitySchema,
    privateDacl: zod_1.z.literal(true),
    privateBridgeDescriptorAccess: zod_1.z.literal(true),
    atomicJobAssignment: zod_1.z.literal(true),
    killOnOwnerClose: zod_1.z.literal(true),
    protocolStdin: zod_1.z.boolean().optional(),
    /** Absent from artifacts built before owned Job Object commit limits. */
    jobMemoryLimit: zod_1.z.literal(true).optional(),
});
var bindingSchema = zod_1.z.strictObject({
    call: zod_1.z.custom(function (value) { return typeof value === "function"; }),
});
var missingWindowsNativeFileReason = function (file) {
    return "Missing packaged Windows native file native/windows/build/".concat(file, " (ENOENT). Restore both native/windows/build/manifest.json and native/windows/build/rea-windows-x64.node from the rea-agents@").concat(generatedPackageMetadata_js_1.PACKAGE_METADATA.version, " tarball or build them with native/windows/README.md; no native artifact was loaded.");
};
var readPackagedWindowsNativeFile = function (file, read) {
    try {
        return read();
    }
    catch (cause) {
        if (typeof cause === "object" &&
            cause !== null &&
            "code" in cause &&
            cause.code === "ENOENT")
            throw new Error(missingWindowsNativeFileReason(file), { cause: cause });
        throw cause;
    }
};
/** Validate compatibility and artifact identity before invoking the native addon. */
var loadWindowsNativeAuthority = function (host) {
    if (host.platform !== "win32" || host.architecture !== "x64")
        return {
            available: false,
            failureStage: "host",
            reason: "REA Windows native controls require a Windows x64 host.",
        };
    var nodeApiVersion = Number(host.nodeApiVersion);
    if (!Number.isSafeInteger(nodeApiVersion) || nodeApiVersion < 8)
        return {
            available: false,
            failureStage: "host",
            reason: "REA Windows native controls require Node-API 8 or newer.",
        };
    try {
        var manifest = exports.windowsNativeManifestSchema.parse(readPackagedWindowsNativeFile("manifest.json", function () { return host.readManifest(); }));
        if (manifest.packageVersion !== host.packageVersion)
            throw new Error("Windows native artifact belongs to another REA version");
        var artifact = readPackagedWindowsNativeFile("rea-windows-x64.node", function () {
            return host.readArtifact();
        });
        if ((0, node_crypto_1.createHash)("sha256").update(artifact).digest("hex") !==
            manifest.artifactSha256)
            throw new Error("Windows native artifact SHA-256 does not match package metadata");
        assertWindowsX64Artifact(artifact);
        var binding = bindingSchema.parse(host.loadArtifact());
        var observed = void 0;
        try {
            observed = binding.call("inspect", []);
        }
        catch (cause) {
            return {
                available: false,
                failureStage: "self-test",
                retryable: true,
                reason: "REA Windows native self-test failed: ".concat(cause instanceof Error ? cause.message : String(cause)),
            };
        }
        var parsed = inspectionSchema.safeParse(observed);
        if (!parsed.success)
            return {
                available: false,
                failureStage: "inspection",
                reason: "REA Windows native inspection is invalid: ".concat(parsed.error.message),
            };
        var inspection = parsed.data;
        return { available: true, authority: { call: binding.call, inspection: inspection } };
    }
    catch (cause) {
        return {
            available: false,
            failureStage: "artifact",
            reason: "REA Windows native controls are unavailable: ".concat(cause instanceof Error ? cause.message : String(cause)),
        };
    }
};
exports.loadWindowsNativeAuthority = loadWindowsNativeAuthority;
var assertWindowsX64Artifact = function (bytes) {
    if (bytes.length < 64 || bytes.toString("latin1", 0, 2) !== "MZ")
        throw new Error("Windows native artifact is not a PE image");
    var offset = bytes.readUInt32LE(0x3c);
    if (offset > bytes.length - 26 ||
        bytes.toString("latin1", offset, offset + 4) !== "PE\0\0" ||
        bytes.readUInt16LE(offset + 4) !== 0x8664 ||
        bytes.readUInt16LE(offset + 24) !== 0x20b)
        throw new Error("Windows native artifact is not a Windows x64 PE32+ image");
};
var cached;
/** Cache stable admission; let a later query retry failed owned inspection. */
var systemWindowsNativeAuthority = function () {
    if ((cached === null || cached === void 0 ? void 0 : cached.available) === false && cached.retryable === true)
        cached = undefined;
    cached !== null && cached !== void 0 ? cached : (cached = (0, exports.loadWindowsNativeAuthority)({
        platform: process.platform,
        architecture: process.arch,
        nodeApiVersion: process.versions.napi,
        packageVersion: generatedPackageMetadata_js_1.PACKAGE_METADATA.version,
        readManifest: function () {
            var encoded = (0, node_fs_1.readFileSync)(new URL("../../native/windows/build/manifest.json", import.meta.url), "utf8");
            var value = JSON.parse(encoded);
            return value;
        },
        readArtifact: function () {
            return (0, node_fs_1.readFileSync)(new URL("../../native/windows/build/rea-windows-x64.node", import.meta.url));
        },
        loadArtifact: function () {
            var value = (0, node_module_1.createRequire)(import.meta.url)((0, node_url_1.fileURLToPath)(new URL("../../native/windows/build/rea-windows-x64.node", import.meta.url)));
            return value;
        },
    }));
    return cached;
};
exports.systemWindowsNativeAuthority = systemWindowsNativeAuthority;
/** Require the verified backend when an operation depends on native authority. */
var requireWindowsNativeAuthority = function () {
    var loaded = (0, exports.systemWindowsNativeAuthority)();
    if (!loaded.available)
        throw new Error(loaded.reason);
    return loaded.authority;
};
exports.requireWindowsNativeAuthority = requireWindowsNativeAuthority;
