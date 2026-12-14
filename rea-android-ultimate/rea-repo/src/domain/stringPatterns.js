"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CANONICAL_BASE64_PATTERN = exports.STABLE_IDENTIFIER_PATTERN = exports.IDENTIFIER_PATTERN = void 0;
/** Portable ASCII identifier starting with a letter. */
exports.IDENTIFIER_PATTERN = /^[A-Za-z][A-Za-z0-9._\x2d]*$/u;
/** Stable evidence identifier, also admitting namespace and path separators. */
exports.STABLE_IDENTIFIER_PATTERN = /^[A-Za-z][A-Za-z0-9._:\x2f\x2d]*$/u;
/** Canonical padded base64, including zero pad bits and the empty encoding. */
exports.CANONICAL_BASE64_PATTERN = /^(?:[A-Za-z0-9+\x2f]{4})*(?:[A-Za-z0-9+\x2f][AQgw]==|[A-Za-z0-9+\x2f]{2}[AEIMQUYcgkosw048]=)?$/;
