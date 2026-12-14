"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.err = exports.ok = void 0;
/** Construct a successful result. */
var ok = function (value) { return ({ ok: true, value: value }); };
exports.ok = ok;
/** Construct a failed result. */
var err = function (error) { return ({ ok: false, error: error }); };
exports.err = err;
