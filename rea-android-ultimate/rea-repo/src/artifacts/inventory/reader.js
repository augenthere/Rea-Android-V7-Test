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
exports.inventoryCoverage = exports.createReader = void 0;
var AsarArtifactReader_js_1 = require("../AsarArtifactReader.js");
var DirectoryArtifactReader_js_1 = require("../DirectoryArtifactReader.js");
var MachOSliceArtifactReader_js_1 = require("../MachOSliceArtifactReader.js");
var NativeDmgArtifactReader_js_1 = require("../NativeDmgArtifactReader.js");
var ZipArtifactReader_js_1 = require("../ZipArtifactReader.js");
var zipPackageFormat_js_1 = require("../../domain/zipPackageFormat.js");
var createReader = function (path, format, environment, rootSource) {
    if ((0, zipPackageFormat_js_1.isZipPackageFormat)(format))
        return new ZipArtifactReader_js_1.ZipArtifactReader(path, format, undefined, rootSource);
    switch (format) {
        case "directory":
            return new DirectoryArtifactReader_js_1.DirectoryArtifactReader(path);
        case "asar":
            return new AsarArtifactReader_js_1.AsarArtifactReader(path);
        case "mach-o-universal":
            return process.platform === "darwin"
                ? new MachOSliceArtifactReader_js_1.MachOSliceArtifactReader(path, environment, undefined, rootSource)
                : undefined;
        case "dmg":
            if (process.platform !== "darwin")
                return undefined;
            return new NativeDmgArtifactReader_js_1.NativeDmgArtifactReader(path, environment);
        default:
            return undefined;
    }
};
exports.createReader = createReader;
/** Decide traversal scope and availability once, independently of diagnostic wording. */
var inventoryCoverage = function (format, reader, traversal) {
    if (reader !== undefined)
        return {
            coverage: { scope: "container-entries", status: traversal.status },
            limitations: __spreadArray(__spreadArray([], ((0, zipPackageFormat_js_1.isZipPackageFormat)(reader.format)
                ? [zipPackageFormat_js_1.ZIP_NON_ENTRY_LIMITATION]
                : []), true), traversal.limitations, true),
        };
    // dmg and pkg reach here only after classifyRootFormat matched their bytes.
    if (format === "dmg" || format === "pkg")
        return {
            coverage: { scope: "container-entries", status: "unknown" },
            limitations: [
                "".concat(format.toUpperCase(), " root hash is observed; child inventory requires a native macOS adapter."),
            ],
        };
    if (format === "mach-o-universal")
        return {
            coverage: { scope: "container-entries", status: "unknown" },
            limitations: [
                "Universal Mach-O slices require the native macOS lipo adapter.",
            ],
        };
    if ((0, zipPackageFormat_js_1.isZipPackageFormat)(format) || format === "directory" || format === "asar")
        return {
            coverage: { scope: "container-entries", status: "unknown" },
            limitations: ["".concat(format, " child inventory reader is unavailable.")],
        };
    return {
        coverage: { scope: "root", status: "complete" },
        limitations: ["Artifact has no child container entries."],
    };
};
exports.inventoryCoverage = inventoryCoverage;
