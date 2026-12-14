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
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEvidence = exports.isImmutableEvidence = exports.rebindEvidenceToTargetPath = exports.immutableEvidence = exports.parseEvidence = exports.rebindEvidenceSubjectTargetPath = exports.evidenceSchema = exports.validateAnalysisProfileProvider = exports.evidenceLocationSchema = exports.providerSchema = void 0;
exports.createImmutableEvidenceSteps = createImmutableEvidenceSteps;
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var canonicalDigest_js_1 = require("./canonicalDigest.js");
var canonicalJsonDigestSteps_js_1 = require("./canonicalJsonDigestSteps.js");
var localPath_js_1 = require("./localPath.js");
var analysisProfile_js_1 = require("./analysisProfile.js");
var binaryTargetTypes_js_1 = require("./binaryTargetTypes.js");
var jsonValue_js_1 = require("./jsonValue.js");
var immutableJson_js_1 = require("./immutableJson.js");
var digests_js_1 = require("./../domain/digests.js");
var digests_js_2 = require("./../domain/digests.js");
var relationshipCoverage_js_1 = require("./relationshipCoverage.js");
/** Provider identity schema shared by evidence-bearing persistence formats. */
exports.providerSchema = zod_1.z.strictObject({
    id: zod_1.z.string().min(1),
    name: zod_1.z.string().min(1),
    version: zod_1.z.string().nullable(),
});
var subjectFormatSchema = zod_1.z.enum([
    "hopper",
    "analysis-database",
    "mach-o",
    "elf",
    "pe",
    "dos-mz",
    "dos-com",
    "raw-binary",
    "zip",
    "ipa",
    "apk",
    "msix",
    "appx",
    "hap",
    "hsp",
    "app-pack",
    "asar",
    "dmg",
    "pkg",
    "plist",
    "javascript",
    "source-map",
    "directory",
    "file",
    "unknown",
    "mach-o-universal",
    "javascript-bundle",
    "entitlements",
]);
var subjectBaseSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    digest: zod_1.z.strictObject({ sha256: digests_js_1.digestSchema }),
    local_path: localPath_js_1.nulFreeStringSchema,
});
// The format owns the architecture claim, including nested Evidence subjects.
var subjectSchema = zod_1.z.discriminatedUnion("format", [
    subjectBaseSchema.extend({
        format: subjectFormatSchema.exclude(["raw-binary"]),
        architecture: zod_1.z
            .enum(binaryTargetTypes_js_1.BINARY_ARCHITECTURES)
            .exclude(__spreadArray([], binaryTargetTypes_js_1.RAW_ONLY_ARCHITECTURES, true))
            .nullable(),
    }),
    subjectBaseSchema.extend({
        format: zod_1.z.literal("raw-binary"),
        architecture: zod_1.z.enum(binaryTargetTypes_js_1.BINARY_ARCHITECTURES).nullable(),
    }),
]);
/** Source location attached to an evidence observation. */
/** Source-location schema shared by evidence-bearing persistence formats. */
exports.evidenceLocationSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({ kind: zod_1.z.literal("address"), address: zod_1.z.string().min(1) }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("address-range"),
        start: zod_1.z.string().min(1),
        end: zod_1.z.string().min(1),
    }),
    zod_1.z.strictObject({ kind: zod_1.z.literal("artifact-path"), path: zod_1.z.string().min(1) }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("file-offset"),
        offset: zod_1.z.number().int().min(0),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("file-offset-range"),
        start: zod_1.z.number().int().min(0),
        end: zod_1.z.number().int().min(0),
    }),
]);
var evidenceAuthoritySchema = zod_1.z.enum([
    "shipped-artifact",
    "controlled-replay",
    "historical-reference",
    "external-service",
    "analyst-inference",
]);
var executionEnvironmentSchema = zod_1.z.strictObject({
    id: zod_1.z.string().min(1),
    platform: zod_1.z.string().min(1),
    architecture: zod_1.z.string().min(1),
    isolation: zod_1.z.enum(["none", "process", "container", "virtual-machine"]),
});
var evidenceBaseSchema = zod_1.z
    .object({
    evidence_id: (0, digests_js_2.prefixedDigestSchema)("ev"),
    subject: subjectSchema.nullable(),
    provider: exports.providerSchema,
    analysis_profile: analysisProfile_js_1.analysisProfileSchema.nullable(),
    predicate_type: zod_1.z.string().min(1),
    operation: zod_1.z.string().min(1),
    parameters: jsonValue_js_1.jsonObjectSchema,
    raw_result: jsonValue_js_1.jsonValueSchema.nullable(),
    normalized_result: jsonValue_js_1.jsonValueSchema,
    confidence: zod_1.z.enum(["observed", "derived", "inferred"]),
    authority: evidenceAuthoritySchema,
    environment: executionEnvironmentSchema.nullable(),
    limitations: zod_1.z.array(zod_1.z.string()),
    relationship_coverage: relationshipCoverage_js_1.relationshipCoverageSchema.nullable(),
    locations: zod_1.z.array(exports.evidenceLocationSchema),
    evidence_links: zod_1.z.array((0, digests_js_2.prefixedDigestSchema)("ev")),
})
    .strict();
/** Require a reported analysis profile to identify the observation provider. */
var validateAnalysisProfileProvider = function (evidence, context) {
    var profile = evidence.analysis_profile;
    if (profile !== null &&
        (profile.provider.id !== evidence.provider.id ||
            profile.provider.name !== evidence.provider.name ||
            profile.provider.version !== evidence.provider.version))
        context.addIssue({
            code: "custom",
            path: ["analysis_profile", "provider"],
            message: "Analysis profile provider does not match Evidence provider",
        });
};
exports.validateAnalysisProfileProvider = validateAnalysisProfileProvider;
/** Strict, provider-neutral record for one successful public observation. */
exports.evidenceSchema = evidenceBaseSchema.superRefine(exports.validateAnalysisProfileProvider);
var authenticatedEvidenceSchema = exports.evidenceSchema.superRefine(function (evidence, context) {
    var evidenceId = evidence.evidence_id, withoutId = __rest(evidence, ["evidence_id"]);
    if (computeEvidenceId(withoutId) !== evidenceId)
        context.addIssue({
            code: "custom",
            path: ["evidence_id"],
            message: "Evidence semantic identifier does not match its record",
        });
});
var immutableEvidenceSnapshots = new WeakMap();
var immutableResultSchema = zod_1.z
    .custom(immutableJson_js_1.isImmutableJsonSnapshot)
    .superRefine(function (value, context) {
    var issue = (0, jsonValue_js_1.jsonValueValidationIssue)(value);
    if (issue !== undefined)
        context.addIssue({ code: "custom", message: issue });
});
/** Rebind a matching immutable artifact subject to the caller's selected path. */
var rebindEvidenceSubjectTargetPath = function (subject, target) {
    var _a, _b;
    return subject.sha256 === target.sha256 &&
        subject.format === target.format &&
        ((_a = subject.architecture) !== null && _a !== void 0 ? _a : null) === ((_b = target.architecture) !== null && _b !== void 0 ? _b : null)
        ? __assign(__assign({}, subject), { path: target.path }) : subject;
};
exports.rebindEvidenceSubjectTargetPath = rebindEvidenceSubjectTargetPath;
var semanticProjection = function (evidence) { return ({
    subject: evidence.subject === null
        ? null
        : {
            digest: evidence.subject.digest,
            format: evidence.subject.format,
            architecture: evidence.subject.architecture,
        },
    provider: evidence.provider,
    analysis_profile: evidence.analysis_profile,
    predicate_type: evidence.predicate_type,
    operation: evidence.operation,
    parameters: evidence.parameters,
    raw_result: evidence.raw_result,
    normalized_result: evidence.normalized_result,
    confidence: evidence.confidence,
    authority: evidence.authority,
    environment: evidence.environment,
    limitations: evidence.limitations,
    relationship_coverage: evidence.relationship_coverage,
    locations: evidence.locations,
    evidence_links: evidence.evidence_links,
}); };
/** Hash semantic content, including raw results and excluding display-subject fields. */
var computeEvidenceId = function (evidence) {
    return "ev_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semanticProjection(evidence), "Evidence"));
};
/** Parse evidence and reject a syntactically valid but tampered semantic ID. */
var parseEvidence = function (input) {
    var immutable = typeof input === "object" && input !== null
        ? immutableEvidenceSnapshots.get(input)
        : undefined;
    if (immutable !== undefined)
        return immutable;
    return authenticatedEvidenceSchema.parse(input);
};
exports.parseEvidence = parseEvidence;
/** Authenticate and seal a ledger-owned snapshot; external mutable values are copied first. */
var immutableEvidence = function (input) {
    return rememberImmutableEvidence((0, exports.parseEvidence)(input));
};
exports.immutableEvidence = immutableEvidence;
/** Rebind display path metadata when an authenticated record names this target. */
var rebindEvidenceToTargetPath = function (evidence, target) {
    var subject = evidence.subject;
    if (subject === null)
        return evidence;
    var rebound = (0, exports.rebindEvidenceSubjectTargetPath)(__assign({ path: subject.local_path, sha256: subject.digest.sha256, format: subject.format }, (subject.architecture === null
        ? {}
        : { architecture: subject.architecture })), target);
    if (rebound.path === subject.local_path)
        return evidence;
    var reboundSubject = subjectSchema.parse(__assign(__assign({}, subject), { name: (0, node_path_1.basename)(target.path) || "artifact", local_path: target.path }));
    var reboundEvidence = __assign(__assign({}, evidence), { subject: reboundSubject });
    if (!(0, exports.isImmutableEvidence)(evidence))
        return (0, exports.immutableEvidence)(reboundEvidence);
    // The original authenticated Evidence owns immutable payloads. Only the
    // small display subject and envelope are new, so preserve those payloads
    // without reparsing a potentially large analysis result.
    Object.freeze(reboundSubject.digest);
    Object.freeze(reboundSubject);
    Object.freeze(reboundEvidence);
    immutableEvidenceSnapshots.set(reboundEvidence, reboundEvidence);
    return reboundEvidence;
};
exports.rebindEvidenceToTargetPath = rebindEvidenceToTargetPath;
/** Recognize authenticated Evidence whose complete reachable JSON data is immutable. */
var isImmutableEvidence = function (evidence) {
    return immutableEvidenceSnapshots.has(evidence);
};
exports.isImmutableEvidence = isImmutableEvidence;
var rememberImmutableEvidence = function (evidence) {
    (0, immutableJson_js_1.freezeJsonSnapshot)(evidence);
    immutableEvidenceSnapshots.set(evidence, evidence);
    return evidence;
};
/** Build deterministic Evidence from an immutable artifact subject. */
var createEvidence = function (target, provider, observation) {
    var _a = normalizeEvidenceObservation(target, provider, observation), normalized = _a.normalized, sharedResult = _a.sharedResult;
    var evidence = __assign(__assign({}, normalized), { evidence_id: computeEvidenceId(normalized) });
    return sharedResult ? rememberImmutableEvidence(evidence) : evidence;
};
exports.createEvidence = createEvidence;
/** Create Evidence from owned immutable JSON while exposing cooperative computation steps. */
function createImmutableEvidenceSteps(target, provider, observation) {
    var normalized, digest;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!(0, immutableJson_js_1.isImmutableJsonSnapshot)(observation.result))
                    throw new TypeError("Cooperative Evidence requires an authenticated immutable result");
                // The envelope parser below retains its usual diagnostics, using the completed
                // immutable validation rather than traversing the payload synchronously again.
                return [5 /*yield**/, __values((0, jsonValue_js_1.jsonValueValidationSteps)(observation.result))];
            case 1:
                // The envelope parser below retains its usual diagnostics, using the completed
                // immutable validation rather than traversing the payload synchronously again.
                _a.sent();
                normalized = normalizeEvidenceObservation(target, provider, observation).normalized;
                return [5 /*yield**/, __values((0, canonicalJsonDigestSteps_js_1.canonicalJsonDigestSteps)(semanticProjection(normalized)))];
            case 2:
                digest = _a.sent();
                return [2 /*return*/, rememberImmutableEvidence(__assign(__assign({}, normalized), { evidence_id: "ev_".concat(digest) }))];
        }
    });
}
var normalizeEvidenceObservation = function (target, provider, observation) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
    var subject = target === undefined
        ? null
        : {
            name: (0, node_path_1.basename)(target.path) || "artifact",
            digest: { sha256: target.sha256 },
            format: target.format,
            architecture: (_a = target.architecture) !== null && _a !== void 0 ? _a : null,
            local_path: target.path,
        };
    var semantic = __assign(__assign({ subject: subject === null
            ? null
            : {
                digest: subject.digest,
                format: subject.format,
                architecture: subject.architecture,
            }, provider: {
            id: provider.id,
            name: provider.name,
            version: provider.version,
        }, analysis_profile: (_b = observation.analysisProfile) !== null && _b !== void 0 ? _b : null, predicate_type: (_c = observation.predicateType) !== null && _c !== void 0 ? _c : "rea.analysis", operation: observation.operation, parameters: observation.parameters, raw_result: (_d = observation.rawResult) !== null && _d !== void 0 ? _d : null, normalized_result: observation.result, confidence: (_e = observation.confidence) !== null && _e !== void 0 ? _e : "observed", authority: (_f = observation.authority) !== null && _f !== void 0 ? _f : "shipped-artifact", environment: (_g = observation.environment) !== null && _g !== void 0 ? _g : null, limitations: __spreadArray(__spreadArray([], (target === undefined
            ? [
                (_h = observation.subjectUnavailableReason) !== null && _h !== void 0 ? _h : "Artifact identity is unavailable for this observation.",
            ]
            : []), true), ((_j = observation.limitations) !== null && _j !== void 0 ? _j : []), true) }, (observation.relationshipCoverage === undefined
        ? { relationship_coverage: null }
        : { relationship_coverage: observation.relationshipCoverage })), { locations: __spreadArray([], ((_k = observation.locations) !== null && _k !== void 0 ? _k : []), true), evidence_links: __spreadArray([], ((_l = observation.evidenceLinks) !== null && _l !== void 0 ? _l : []), true) });
    var sharedResult = typeof observation.result === "object" &&
        observation.result !== null &&
        (0, immutableJson_js_1.isImmutableJsonSnapshot)(observation.result);
    var selectedSchema = sharedResult
        ? exports.evidenceSchema.safeExtend({ normalized_result: immutableResultSchema })
        : exports.evidenceSchema;
    var normalized = selectedSchema.parse(__assign(__assign({}, semantic), { evidence_id: "ev_".concat("0".repeat(64)), subject: subject }));
    // The envelope has already been parsed into an independent snapshot. Only
    // its derived identifier changes here; parsing again clones the full payload
    // and recomputes the same digest while the previous snapshot is still live.
    return { normalized: normalized, sharedResult: sharedResult };
};
