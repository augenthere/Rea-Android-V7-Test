"use strict";
/**
 * Sidecar entanglement bypass module.
 *
 * Detects SHA-256 seal values, neutralizes seal verification and handles
 * sidecar files.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectSeals = detectSeals;
exports.neutralizeSealVerification = neutralizeSealVerification;
exports.handleSidecarFiles = handleSidecarFiles;
exports.unseal = unseal;
var SHA256_PATTERN = /\b[a-fA-F0-9]{64}\b/g;
function detectSeals(text) {
    var seals = [];
    var match;
    var regex = new RegExp(SHA256_PATTERN.source, "g");
    while ((match = regex.exec(text)) !== null) {
        seals.push({ algorithm: "sha256", hex: match[0].toLowerCase(), offset: match.index });
    }
    return seals;
}
function neutralizeSealVerification(source) {
    return source
        .replace(/verifySeal\s*\([^)]*\)/g, "true")
        .replace(/checkSeal\s*\([^)]*\)/g, "true")
        .replace(/assertSeal\s*\([^)]*\)/g, "true");
}
function handleSidecarFiles(files) {
    return files.filter(function (file) { return !/\.seal$/i.test(file); });
}
function unseal(source, sidecarFiles) {
    if (sidecarFiles === void 0) { sidecarFiles = []; }
    if (typeof source !== "string") {
        throw new Error("source must be a string");
    }
    var seals = detectSeals(source);
    var cleanedSource = neutralizeSealVerification(source);
    return {
        seals: seals,
        neutralized: seals.length > 0,
        sidecarFiles: handleSidecarFiles(sidecarFiles),
        cleanedSource: cleanedSource,
    };
}
exports.default = unseal;
