"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evidenceInputSchema = exports.retainedEvidenceReferenceSchema = void 0;
var zod_1 = require("zod");
var evidence_js_1 = require("../domain/evidence.js");
var digests_js_1 = require("../domain/digests.js");
/** Exact reference to Evidence already retained by the current session. */
exports.retainedEvidenceReferenceSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("retained-evidence"),
    evidence_id: (0, digests_js_1.prefixedDigestSchema)("ev"),
});
/** Portable inline Evidence or an exact, session-scoped reference. */
exports.evidenceInputSchema = zod_1.z.union([
    evidence_js_1.evidenceSchema,
    exports.retainedEvidenceReferenceSchema,
]);
