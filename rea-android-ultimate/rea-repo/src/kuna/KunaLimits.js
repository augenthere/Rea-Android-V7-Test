"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KUNA_STRING_MIN_LENGTH = exports.KUNA_DIAGNOSTIC_BYTES = exports.KUNA_FUNCTION_TEXT_BYTES = void 0;
/** Shared buffered-text capacity for a subprocess answer or one cached source facet. */
exports.KUNA_FUNCTION_TEXT_BYTES = 16 * 1024 * 1024;
/** Kuna's notes and summary lines for one run; those of a large image stay far below this. */
exports.KUNA_DIAGNOSTIC_BYTES = 8 * 1024 * 1024;
exports.KUNA_STRING_MIN_LENGTH = 5;
