"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KUNA_VERSION_PROBE_REMEDIATION = exports.KUNA_UNSUPPORTED_HOST_REMEDIATION = exports.KUNA_COMMAND_REMEDIATION = exports.KUNA_PROVIDER_ID = exports.KUNA_VERIFIED_VERSION = void 0;
/** Kuna release whose CLI and project layout REA verified; others report as unverified. */
exports.KUNA_VERIFIED_VERSION = "1.833";
/** Stable provider ID shared by readiness, doctor and Evidence. */
exports.KUNA_PROVIDER_ID = "kuna";
/** Remediation when `REA_KUNA_COMMAND` is missing or not an absolute path. */
exports.KUNA_COMMAND_REMEDIATION = "Set REA_KUNA_COMMAND to the absolute path of a caller-supplied kuna executable (verified with ".concat(exports.KUNA_VERIFIED_VERSION, "). REA does not download, install or update Kuna.");
/** Remediation when the host cannot supervise a Kuna process tree. */
exports.KUNA_UNSUPPORTED_HOST_REMEDIATION = "Use Linux or macOS for the Kuna provider. Windows process-tree ownership for Kuna is not verified.";
/** Remediation when `kuna --version` cannot establish the installed release. */
exports.KUNA_VERSION_PROBE_REMEDIATION = "Run the selected executable with --version: it must exit promptly and print `kuna <major>.<minor>`.";
