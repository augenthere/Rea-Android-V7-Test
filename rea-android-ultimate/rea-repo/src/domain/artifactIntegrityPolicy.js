"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.artifactIntegrityPolicySchema = void 0;
var zod_1 = require("zod");
/**
 * Caller choice for declared-versus-observed artifact integrity mismatches.
 *
 * `fail` rejects the operation; `record-and-continue` keeps the observed bytes
 * as explicitly untrusted Evidence and reports each contradiction.
 */
exports.artifactIntegrityPolicySchema = zod_1.z
    .enum(["fail", "record-and-continue"])
    .default("fail");
