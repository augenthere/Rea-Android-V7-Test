"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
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
exports.parseCompletionManifest = exports.createCompletionLedgerArtifacts = exports.completionManifestSchema = exports.completionVerifierReportSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var stringPatterns_js_1 = require("./stringPatterns.js");
var evidenceCompletionLedger_js_1 = require("./evidenceCompletionLedger.js");
var digests_js_1 = require("./../domain/digests.js");
var digests_js_2 = require("./../domain/digests.js");
var identifierSchema = zod_1.z.string().regex(stringPatterns_js_1.IDENTIFIER_PATTERN);
var identitySchema = zod_1.z.strictObject({
    id: identifierSchema,
    version: zod_1.z.string().min(1),
});
var environmentSchema = zod_1.z.strictObject({
    platform: identifierSchema,
    architecture: identifierSchema,
    runtime: identifierSchema,
    runtime_version: zod_1.z.string().min(1),
});
var scenarioSchema = zod_1.z.strictObject({
    id: identifierSchema,
    version: zod_1.z.number().int().positive(),
});
var skillDigestSchema = zod_1.z.strictObject({
    skill_id: identifierSchema,
    sha256: digests_js_1.digestSchema,
});
var verifierRunSchema = zod_1.z
    .strictObject({
    run_id: zod_1.z.string().uuid(),
    verifier_pid: zod_1.z.number().int().positive(),
    parent_pid: zod_1.z.number().int().nonnegative(),
    process_lineage: zod_1.z.discriminatedUnion("status", [
        zod_1.z.strictObject({
            status: zod_1.z.literal("verified"),
            observed_at: zod_1.z.iso.datetime(),
            launcher_pid: zod_1.z.number().int().positive(),
            launcher_parent_pid: zod_1.z.number().int().nonnegative(),
            process_group_id: zod_1.z.number().int().positive(),
            descendants: zod_1.z.array(zod_1.z.strictObject({
                pid: zod_1.z.number().int().positive(),
                parent_pid: zod_1.z.number().int().nonnegative(),
                process_group_id: zod_1.z.number().int().positive(),
            })),
        }),
        zod_1.z.strictObject({
            status: zod_1.z.literal("unavailable"),
            observed_at: zod_1.z.iso.datetime(),
            launcher_pid: zod_1.z.number().int().positive(),
            launcher_parent_pid: zod_1.z.number().int().nonnegative(),
            process_group_id: zod_1.z.number().int().positive().nullable(),
            reason: zod_1.z.string().min(1),
        }),
    ]),
})
    .superRefine(function (run, context) {
    if (run.process_lineage.launcher_pid !== run.verifier_pid)
        context.addIssue({
            code: "custom",
            path: ["process_lineage", "launcher_pid"],
            message: "Lineage launcher PID must identify the verifier process",
        });
    if (run.process_lineage.launcher_parent_pid !== run.parent_pid)
        context.addIssue({
            code: "custom",
            path: ["process_lineage", "launcher_parent_pid"],
            message: "Lineage parent PID must identify the verifier parent",
        });
});
var reportClaimSchema = zod_1.z.strictObject({
    claim_id: identifierSchema,
    scenario: scenarioSchema,
    artifact_sha256s: zod_1.z.array(digests_js_1.digestSchema),
    provider: identitySchema,
    status: evidenceCompletionLedger_js_1.evidenceCompletionRecordSchema.shape.status,
    evidence_ids: evidenceCompletionLedger_js_1.evidenceCompletionRecordSchema.shape.evidence_ids,
});
var completionVerifierReportObjectSchema = zod_1.z.strictObject({
    verifier: identitySchema,
    verifier_run: verifierRunSchema,
    environment: environmentSchema,
    claims: zod_1.z.array(reportClaimSchema).min(1),
});
/** Strict output contract implemented by completion-aware verifiers. */
exports.completionVerifierReportSchema = completionVerifierReportObjectSchema.superRefine(function (report, context) {
    for (var _i = 0, _a = report.claims.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], claim = _b[1];
        if (claim.status === "pass" && claim.artifact_sha256s.length === 0)
            context.addIssue({
                code: "custom",
                path: ["claims", index, "artifact_sha256s"],
                message: "Passing claims must commit at least one artifact digest",
            });
    }
});
var manifestClaimSchema = reportClaimSchema.omit({
    status: true,
    evidence_ids: true,
});
var completionManifestObjectSchema = zod_1.z.strictObject({
    manifest_id: (0, digests_js_2.prefixedDigestSchema)("ecm"),
    verifier: identitySchema,
    environment: environmentSchema,
    skill_digests: zod_1.z.array(skillDigestSchema).min(1),
    claims: zod_1.z.array(manifestClaimSchema).min(1),
});
var compareIdentifiers = function (left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
};
var isSortedUnique = function (values) {
    return values.every(function (value, index) { var _a; return index === 0 || compareIdentifiers((_a = values[index - 1]) !== null && _a !== void 0 ? _a : "", value) < 0; });
};
var canonicalJson = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("RFC 8785 canonicalization rejected completion metadata");
    return serialized;
};
var computeManifestId = function (manifest) {
    return "ecm_".concat((0, node_crypto_1.createHash)("sha256").update(canonicalJson(manifest)).digest("hex"));
};
var manifestIssues = function (manifest, context) {
    if (!isSortedUnique(manifest.claims.map(function (_a) {
        var claim_id = _a.claim_id;
        return claim_id;
    })))
        context.addIssue({
            code: "custom",
            path: ["claims"],
            message: "Manifest claims must be sorted by unique claim ID",
        });
    if (!isSortedUnique(manifest.skill_digests.map(function (_a) {
        var skill_id = _a.skill_id;
        return skill_id;
    })))
        context.addIssue({
            code: "custom",
            path: ["skill_digests"],
            message: "Skill digests must be sorted by unique skill ID",
        });
    for (var _i = 0, _a = manifest.claims.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], claim = _b[1];
        if (!isSortedUnique(claim.artifact_sha256s))
            context.addIssue({
                code: "custom",
                path: ["claims", index, "artifact_sha256s"],
                message: "Artifact digests must be sorted and unique",
            });
    }
    var manifestId = manifest.manifest_id, projection = __rest(manifest, ["manifest_id"]);
    if (computeManifestId(projection) !== manifestId)
        context.addIssue({
            code: "custom",
            path: ["manifest_id"],
            message: "Completion manifest identifier does not match its content",
        });
};
/** Canonical immutable commitments for one verifier run. */
exports.completionManifestSchema = completionManifestObjectSchema.superRefine(manifestIssues);
var canonicalClaims = function (claims) {
    return claims
        .map(function (claim) { return (__assign(__assign({}, claim), { artifact_sha256s: __spreadArray([], claim.artifact_sha256s, true).sort(compareIdentifiers), evidence_ids: __spreadArray([], claim.evidence_ids, true).sort(compareIdentifiers) })); })
        .sort(function (left, right) { return compareIdentifiers(left.claim_id, right.claim_id); });
};
/** Generate canonical manifest and ledger artifacts from live verifier output. */
var createCompletionLedgerArtifacts = function (input, skillDigests) {
    var report = exports.completionVerifierReportSchema.parse(input);
    var claims = canonicalClaims(report.claims);
    if (!isSortedUnique(claims.map(function (_a) {
        var claim_id = _a.claim_id;
        return claim_id;
    })))
        throw new TypeError("Completion verifier claim IDs must be unique");
    for (var _i = 0, claims_1 = claims; _i < claims_1.length; _i++) {
        var claim = claims_1[_i];
        if (!isSortedUnique(claim.artifact_sha256s))
            throw new TypeError("Artifact digests must be unique per claim");
        if (!isSortedUnique(claim.evidence_ids))
            throw new TypeError("Evidence IDs must be unique per claim");
    }
    var skills = skillDigests
        .map(function (skill) { return skillDigestSchema.parse(skill); })
        .sort(function (left, right) { return compareIdentifiers(left.skill_id, right.skill_id); });
    if (!isSortedUnique(skills.map(function (_a) {
        var skill_id = _a.skill_id;
        return skill_id;
    })))
        throw new TypeError("Completion skill IDs must be unique");
    var projection = {
        verifier: report.verifier,
        environment: report.environment,
        skill_digests: skills,
        claims: claims.map(function (_a) {
            var _status = _a.status, _evidenceIds = _a.evidence_ids, claim = __rest(_a, ["status", "evidence_ids"]);
            return claim;
        }),
    };
    return {
        manifest: exports.completionManifestSchema.parse(__assign(__assign({}, projection), { manifest_id: computeManifestId(projection) })),
        ledger: (0, evidenceCompletionLedger_js_1.createEvidenceCompletionLedger)(claims.map(function (_a) {
            var claim_id = _a.claim_id, status = _a.status, evidence_ids = _a.evidence_ids;
            return ({
                claim_id: claim_id,
                status: status,
                evidence_ids: evidence_ids,
            });
        })),
    };
};
exports.createCompletionLedgerArtifacts = createCompletionLedgerArtifacts;
/** Parse generated completion commitments and reject manual tampering. */
var parseCompletionManifest = function (input) {
    return exports.completionManifestSchema.parse(input);
};
exports.parseCompletionManifest = parseCompletionManifest;
