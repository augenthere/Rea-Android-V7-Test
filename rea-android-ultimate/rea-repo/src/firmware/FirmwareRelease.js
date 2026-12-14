"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FIRMWARE_LIMITS = exports.UNBLOB_PROVIDER_IDENTITY = exports.BINWALK_PROVIDER_IDENTITY = exports.FIRMWARE_RELEASES = void 0;
/** Audited upstream sources; installed tool bytes are fingerprinted separately. */
exports.FIRMWARE_RELEASES = {
    binwalk: {
        version: "3.1.0",
        revision: "4fdab3d464d97b68e0af9088df3f9e2e1545b21c",
        repository: "https://github.com/ReFirmLabs/binwalk",
    },
    unblob: {
        version: "26.6.4",
        revision: "1fcc7a0a584a70a96c31f5a276c20944d199a089",
        repository: "https://github.com/onekey-sec/unblob",
    },
};
/** Catalog identity for the verified Binwalk release. Evidence replaces version with the observed banner. */
exports.BINWALK_PROVIDER_IDENTITY = {
    id: "binwalk",
    name: "Binwalk",
    version: exports.FIRMWARE_RELEASES.binwalk.version,
};
/** Catalog identity for explicit firmware extraction. */
exports.UNBLOB_PROVIDER_IDENTITY = {
    id: "unblob",
    name: "Unblob",
    version: exports.FIRMWARE_RELEASES.unblob.version,
};
/** Resource policy for this Linux integration, not a claim of aggregate containment. */
exports.FIRMWARE_LIMITS = {
    inputBytes: 128 * 1024 * 1024,
    reportBytes: 8 * 1024 * 1024,
    diagnosticBytes: 8 * 1024 * 1024,
    addressSpaceBytes: 1024 * 1024 * 1024,
    timeoutMs: 120000,
};
