"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZIP_NON_ENTRY_LIMITATION = exports.zipPackageFormatForPath = exports.hasZipSignature = exports.isZipPackageFormat = exports.ZIP_PACKAGE_FORMATS = void 0;
/** ZIP-backed application package families that share the hardened archive reader. */
exports.ZIP_PACKAGE_FORMATS = [
    "zip",
    "ipa",
    "apk",
    "msix",
    "appx",
    "hap",
    "hsp",
    "app-pack",
];
/** All ZIP package families share archive ownership and inventory coverage. */
var isZipPackageFormat = function (format) {
    return exports.ZIP_PACKAGE_FORMATS.some(function (candidate) { return candidate === format; });
};
exports.isZipPackageFormat = isZipPackageFormat;
/** Recognize local-header, empty-archive, or split-archive ZIP signatures, not archive validity. */
var hasZipSignature = function (bytes) {
    return bytes.length >= 4 &&
        bytes[0] === 0x50 &&
        bytes[1] === 0x4b &&
        ((bytes[2] === 0x03 && bytes[3] === 0x04) ||
            (bytes[2] === 0x05 && bytes[3] === 0x06) ||
            (bytes[2] === 0x07 && bytes[3] === 0x08));
};
exports.hasZipSignature = hasZipSignature;
/**
 * Classify a ZIP-backed package by its complete lower-cased path suffix.
 *
 * This is deliberately extension-only. Callers must separately verify ZIP
 * magic before trusting the classification for a root input. HarmonyOS `.har`
 * is intentionally absent: the suffix also names HTTP Archive JSON, so a
 * Harmony shared archive is only established from verified ZIP bytes. The
 * HarmonyOS App Pack suffix `.app` is also absent here: it applies only to
 * root inputs (see `classifyAndHashRoot`), because a nested ZIP entry ending
 * in `.app` inside another package, such as an IPA, is not an App Pack.
 */
var zipPackageFormatForPath = function (path) {
    var lower = path.toLowerCase();
    if (lower.endsWith(".zip"))
        return "zip";
    if (lower.endsWith(".ipa"))
        return "ipa";
    // An Android App Bundle is a ZIP archive, not a standalone APK.
    if (lower.endsWith(".apk"))
        return "apk";
    if (lower.endsWith(".msix") || lower.endsWith(".msixbundle"))
        return "msix";
    if (lower.endsWith(".appx") || lower.endsWith(".appxbundle"))
        return "appx";
    if (lower.endsWith(".hap"))
        return "hap";
    if (lower.endsWith(".hsp"))
        return "hsp";
    return undefined;
};
exports.zipPackageFormatForPath = zipPackageFormatForPath;
/** Inventory lists entries, not all bytes surrounding the central directory. */
exports.ZIP_NON_ENTRY_LIMITATION = "ZIP inventory lists central-directory entries only. Non-entry bytes, including an APK Signing Block before the central directory or a ZIP comment after it, are not occurrences.";
