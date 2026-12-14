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
exports.serializeAnalysisSnapshot = exports.immutableAnalysisSnapshot = exports.parseAnalysisSnapshot = exports.createAnalysisSnapshotEntry = exports.analysisQueryId = exports.createAnalysisSnapshotWorkflowEntry = exports.snapshotEvidenceForQuery = exports.snapshotMatchesBinding = exports.snapshotMatchesProfile = exports.snapshotMatchesTarget = exports.snapshotBinding = exports.snapshotTarget = exports.parsePreparedAnalysisSnapshot = exports.prepareSnapshotEntry = exports.analysisSnapshotSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var localPath_js_1 = require("./localPath.js");
var analysisProfile_js_1 = require("./analysisProfile.js");
var binaryTargetTypes_js_1 = require("./binaryTargetTypes.js");
var evidenceBundle_js_1 = require("./evidenceBundle.js");
var evidence_js_1 = require("./evidence.js");
var jsonValue_js_1 = require("./jsonValue.js");
var digests_js_1 = require("./../domain/digests.js");
var digests_js_2 = require("./../domain/digests.js");
var canonicalJsonDigestSteps_js_1 = require("./canonicalJsonDigestSteps.js");
var immutableJson_js_1 = require("./immutableJson.js");
var rawBinary_js_1 = require("./rawBinary.js");
var relationshipCoverage_js_1 = require("./relationshipCoverage.js");
var architectureSchema = zod_1.z.enum(binaryTargetTypes_js_1.BINARY_ARCHITECTURES);
var formatSchema = zod_1.z.enum([
    "analysis-database",
    "mach-o",
    "mach-o-universal",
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
]);
var kindSchema = zod_1.z.enum(["executable", "database", "archive", "artifact"]);
var subjectBaseSchema = zod_1.z.object({
    path: localPath_js_1.localPathStringSchema,
    sha256: digests_js_1.digestSchema,
});
var subjectFormatSchema = zod_1.z.enum(__spreadArray(__spreadArray([], formatSchema.options, true), [
    "hopper",
    "directory",
    "file",
    "unknown",
    "javascript-bundle",
    "entitlements",
], false));
// Snapshot entries retain the same raw-only architecture boundary as targets.
var subjectSchema = zod_1.z.discriminatedUnion("format", [
    subjectBaseSchema.extend({
        format: subjectFormatSchema.exclude(["raw-binary"]),
        architecture: architectureSchema
            .exclude(__spreadArray([], binaryTargetTypes_js_1.RAW_ONLY_ARCHITECTURES, true))
            .nullable(),
    }),
    subjectBaseSchema.extend({
        format: zod_1.z.literal("raw-binary"),
        architecture: architectureSchema.nullable(),
    }),
]);
var targetIdentitySchema = zod_1.z.object({
    sha256: digests_js_1.digestSchema,
    kind: kindSchema,
    architecture: architectureSchema.nullable(),
});
var targetSchema = zod_1.z.discriminatedUnion("format", [
    targetIdentitySchema.extend({
        format: zod_1.z.enum(formatSchema.options.filter(function (format) { return format !== "raw-binary"; })),
        architecture: architectureSchema
            .exclude(__spreadArray([], binaryTargetTypes_js_1.RAW_ONLY_ARCHITECTURES, true))
            .nullable(),
    }),
    targetIdentitySchema.extend({
        format: zod_1.z.literal("raw-binary"),
        kind: zod_1.z.literal("executable"),
        architecture: rawBinary_js_1.binaryArchitectureSchema,
        entry_point: rawBinary_js_1.rawBinaryEntryPointSchema,
    }),
]);
var bindingSchema = zod_1.z
    .object({
    provider: analysisProfile_js_1.committedProviderSchema,
    analysis_profile: analysisProfile_js_1.analysisProfileSchema,
})
    .superRefine(function (binding, context) {
    if (binding.provider.id !== binding.analysis_profile.provider.id ||
        binding.provider.name !== binding.analysis_profile.provider.name ||
        binding.provider.version !== binding.analysis_profile.provider.version)
        context.addIssue({
            code: "custom",
            path: ["provider"],
            message: "Snapshot binding provider does not match analysis profile",
        });
});
var entrySchema = zod_1.z.object({
    query_id: (0, digests_js_2.prefixedDigestSchema)("query"),
    operation: zod_1.z.string().min(1),
    parameters: jsonValue_js_1.jsonObjectSchema,
    execution: zod_1.z.object({
        result: jsonValue_js_1.jsonValueSchema,
        raw_result: jsonValue_js_1.jsonValueSchema.nullable(),
        provider: analysisProfile_js_1.committedProviderSchema,
        limitations: zod_1.z.array(zod_1.z.string()),
        relationship_coverage: relationshipCoverage_js_1.relationshipCoverageSchema.nullable(),
        locations: zod_1.z.array(evidence_js_1.evidenceLocationSchema),
        subject: subjectSchema.nullable(),
    }),
});
var workflowEntrySchema = zod_1.z.object({
    query_id: (0, digests_js_2.prefixedDigestSchema)("query"),
    operation: zod_1.z.string().min(1),
    parameters: jsonValue_js_1.jsonObjectSchema,
    execution: zod_1.z.object({
        result: jsonValue_js_1.jsonValueSchema,
        raw_result: jsonValue_js_1.jsonValueSchema.nullable(),
        provider: analysisProfile_js_1.committedProviderSchema,
        analysis_profile: analysisProfile_js_1.analysisProfileSchema,
        limitations: zod_1.z.array(zod_1.z.string()),
        relationship_coverage: relationshipCoverage_js_1.relationshipCoverageSchema.nullable(),
        locations: zod_1.z.array(evidence_js_1.evidenceLocationSchema),
        subject: subjectSchema.nullable(),
    }),
});
/** Provider- and profile-exact cache of successful immutable analysis calls. */
exports.analysisSnapshotSchema = zod_1.z.object({
    target: targetSchema,
    binding: bindingSchema,
    entries: zod_1.z.array(entrySchema),
    workflow_entries: zod_1.z.array(workflowEntrySchema),
    evidence_bundle: evidenceBundle_js_1.evidenceBundleSchema,
});
// These handles only represent entries parsed in this realm. File readers can
// release their payloads while retaining an authenticated comparison operand.
var preparedEntryBrand = Symbol("prepared-snapshot-entry");
var preparedEntries = new WeakMap();
/** Capture a cache entry without retaining a second copy of its full payload. */
var prepareSnapshotEntry = function (input, kind) {
    var _a;
    var handle = Object.freeze((_a = {},
        _a[preparedEntryBrand] = true,
        _a));
    if (kind === "provider") {
        var entry = entrySchema.parse(input);
        var _b = entry.execution, result = _b.result, raw_result = _b.raw_result, execution = __rest(_b, ["result", "raw_result"]);
        preparedEntries.set(handle, {
            kind: kind,
            entry: __assign(__assign({}, entry), { execution: execution }),
            digest: snapshotContentDigest(result, raw_result, execution),
        });
    }
    else {
        var entry = workflowEntrySchema.parse(input);
        var _c = entry.execution, result = _c.result, raw_result = _c.raw_result, execution = __rest(_c, ["result", "raw_result"]);
        preparedEntries.set(handle, {
            kind: kind,
            entry: __assign(__assign({}, entry), { execution: execution }),
            digest: snapshotContentDigest(result, raw_result, execution),
        });
    }
    return handle;
};
exports.prepareSnapshotEntry = prepareSnapshotEntry;
var snapshotFileHeaderSchema = zod_1.z.object({
    target: targetSchema,
    binding: bindingSchema,
    evidence_bundle: zod_1.z.unknown(),
});
/** Reconstruct file entries only from fully authenticated matching Evidence. */
var parsePreparedAnalysisSnapshot = function (input, entries, workflowEntries) {
    var header = snapshotFileHeaderSchema.parse(input);
    var bundle = (0, evidenceBundle_js_1.parseImmutableEvidenceBundle)(header.evidence_bundle);
    var providerRows = entries.map(function (handle) {
        var row = preparedEntries.get(handle);
        if ((row === null || row === void 0 ? void 0 : row.kind) !== "provider")
            throw new TypeError("Analysis snapshot entry was not parsed in this realm");
        return row;
    });
    var workflowRows = workflowEntries.map(function (handle) {
        var row = preparedEntries.get(handle);
        if ((row === null || row === void 0 ? void 0 : row.kind) !== "workflow")
            throw new TypeError("Analysis snapshot workflow entry was not parsed in this realm");
        return row;
    });
    var restored = sealSnapshot(restoreSnapshot(header, bundle, providerRows, workflowRows));
    for (var _i = 0, _a = __spreadArray(__spreadArray([], entries, true), workflowEntries, true); _i < _a.length; _i++) {
        var handle = _a[_i];
        preparedEntries.delete(handle);
    }
    return restored;
};
exports.parsePreparedAnalysisSnapshot = parsePreparedAnalysisSnapshot;
var contentDigest = function (value) {
    var steps = (0, canonicalJsonDigestSteps_js_1.canonicalJsonDigestSteps)(value);
    var step = steps.next();
    while (!step.done)
        step = steps.next();
    return step.value;
};
var snapshotContentDigest = function (result, rawResult, execution) {
    var metadata = jsonValue_js_1.jsonObjectSchema.parse({
        limitations: execution.limitations,
        locations: execution.locations,
        subject: execution.subject === null
            ? null
            : {
                local_path: execution.subject.path,
                sha256: execution.subject.sha256,
                format: execution.subject.format,
                architecture: execution.subject.architecture,
            },
        relationship_coverage: execution.relationship_coverage,
    });
    return contentDigest(__assign(__assign({}, metadata), { normalized_result: result, raw_result: rawResult }));
};
var evidenceContentDigest = function (evidence) {
    return contentDigest(__assign(__assign({}, jsonValue_js_1.jsonObjectSchema.parse(evidenceContentMetadata(evidence))), { normalized_result: evidence.normalized_result, raw_result: evidence.raw_result }));
};
var canonicalJson = function (value) {
    var json = jsonValue_js_1.jsonValueSchema.parse(value);
    var encoded = (0, canonicalize_1.default)(json);
    if (encoded === undefined)
        throw new TypeError("RFC 8785 canonicalization rejected snapshot data");
    return encoded;
};
/** Project a binary into the path-free identity used for cache invalidation. */
var snapshotTarget = function (target) {
    var _a;
    return target.format === "raw-binary"
        ? {
            sha256: target.sha256,
            kind: target.kind,
            architecture: target.architecture,
            format: target.format,
            entry_point: target.entryPoint,
        }
        : {
            sha256: target.sha256,
            kind: target.kind,
            architecture: (_a = target.architecture) !== null && _a !== void 0 ? _a : null,
            format: target.format,
        };
};
exports.snapshotTarget = snapshotTarget;
/** Build the immutable provider/profile binding used by a cached snapshot. */
var snapshotBinding = function (profile) {
    return bindingSchema.parse({
        provider: profile.provider,
        analysis_profile: profile,
    });
};
exports.snapshotBinding = snapshotBinding;
/** Compare an open binary with the immutable target identity in a snapshot. */
var snapshotMatchesTarget = function (snapshot, target) {
    var _a;
    return snapshot.sha256 === target.sha256 &&
        snapshot.kind === target.kind &&
        snapshot.format === target.format &&
        snapshot.architecture === ((_a = target.architecture) !== null && _a !== void 0 ? _a : null) &&
        (snapshot.format !== "raw-binary" ||
            (target.format === "raw-binary" &&
                snapshot.entry_point === target.entryPoint));
};
exports.snapshotMatchesTarget = snapshotMatchesTarget;
/** Compare a snapshot binding with the selected concrete analysis profile. */
var snapshotMatchesProfile = function (binding, profile) {
    return binding.provider.id === profile.provider.id &&
        binding.provider.name === profile.provider.name &&
        binding.provider.version === profile.provider.version &&
        (0, analysisProfile_js_1.analysisProfilesEqual)(binding.analysis_profile, profile);
};
exports.snapshotMatchesProfile = snapshotMatchesProfile;
/** Require an exact target and selected provider/profile cache partition. */
var snapshotMatchesBinding = function (snapshot, target, profile) {
    return (0, exports.snapshotMatchesTarget)(snapshot.target, target) &&
        (0, exports.snapshotMatchesProfile)(snapshot.binding, profile);
};
exports.snapshotMatchesBinding = snapshotMatchesBinding;
/** Find exact persisted CLI Evidence without starting an analysis provider. */
var snapshotEvidenceForQuery = function (snapshot, query) {
    var target = query.target, bindingProfile = query.bindingProfile, operation = query.operation, parameters = query.parameters, provider = query.provider, evidenceProfile = query.evidenceProfile;
    if (!(0, exports.snapshotMatchesBinding)(snapshot, target, bindingProfile))
        return undefined;
    var encodedParameters = canonicalJson(parameters);
    var queryId = (0, exports.analysisQueryId)(snapshot.target, snapshot.binding, operation, parameters);
    var entry = snapshot.entries.find(function (candidate) { return candidate.query_id === queryId; });
    var workflowEntry = snapshot.workflow_entries.find(function (candidate) { return candidate.query_id === queryId; });
    if (entry === undefined && workflowEntry === undefined)
        return undefined;
    var evidence = snapshot.evidence_bundle.records.find(function (record) {
        var _a;
        return ((_a = record.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256) === target.sha256 &&
            record.operation === operation &&
            record.provider.id === provider.id &&
            record.provider.name === provider.name &&
            record.provider.version === provider.version &&
            record.analysis_profile !== null &&
            (0, analysisProfile_js_1.analysisProfilesEqual)(record.analysis_profile, evidenceProfile) &&
            canonicalJson(record.parameters) === encodedParameters &&
            ((entry !== undefined && evidenceMatchesEntry(record, entry, snapshot)) ||
                (workflowEntry !== undefined &&
                    evidenceMatchesWorkflowEntry(record, workflowEntry, snapshot)));
    });
    return evidence === undefined
        ? undefined
        : (0, evidence_js_1.rebindEvidenceToTargetPath)(evidence, target);
};
exports.snapshotEvidenceForQuery = snapshotEvidenceForQuery;
/** Create one exact replay record for a derived application workflow result. */
var createAnalysisSnapshotWorkflowEntry = function (input) {
    var _a, _b;
    var target = input.target, binding = input.binding, operation = input.operation, parameters = input.parameters, execution = input.execution;
    if (execution.provider.id !== execution.analysisProfile.provider.id ||
        execution.provider.name !== execution.analysisProfile.provider.name ||
        execution.provider.version !== execution.analysisProfile.provider.version)
        throw new TypeError("Workflow snapshot execution provider does not match its profile");
    return {
        query_id: (0, exports.analysisQueryId)(target, binding, operation, parameters),
        operation: operation,
        parameters: jsonValue_js_1.jsonObjectSchema.parse(parameters),
        execution: {
            result: execution.result,
            raw_result: execution.rawResult,
            provider: execution.analysisProfile.provider,
            analysis_profile: execution.analysisProfile,
            limitations: __spreadArray([], execution.limitations, true),
            relationship_coverage: (_a = execution.relationshipCoverage) !== null && _a !== void 0 ? _a : null,
            locations: __spreadArray([], execution.locations, true),
            subject: execution.subject === null
                ? null
                : subjectSchema.parse(__assign(__assign({}, execution.subject), { architecture: (_b = execution.subject.architecture) !== null && _b !== void 0 ? _b : null })),
        },
    };
};
exports.createAnalysisSnapshotWorkflowEntry = createAnalysisSnapshotWorkflowEntry;
var evidenceMatchesEntry = function (evidence, entry, snapshot) {
    return isCorrespondingEvidence(evidence, snapshot) &&
        (0, unicodeCodePointOrder_js_1.compositeKey)([
            evidenceQueryKey(evidence),
            evidenceContentDigest(evidence),
        ]) === entryEvidenceKey(entry, snapshot.binding);
};
/** Compute the stable lookup key for one provider/profile-specific query. */
var analysisQueryId = function (target, binding, operation, parameters) {
    return "query_".concat((0, node_crypto_1.createHash)("sha256")
        .update(canonicalJson({ target: target, binding: binding, operation: operation, parameters: parameters }))
        .digest("hex"));
};
exports.analysisQueryId = analysisQueryId;
/** Create one serializable snapshot entry from a successful provider call. */
var createAnalysisSnapshotEntry = function (input) {
    var _a, _b;
    var target = input.target, binding = input.binding, operation = input.operation, parameters = input.parameters, execution = input.execution;
    if (execution.analysisProfile === undefined ||
        !(0, exports.snapshotMatchesProfile)(binding, execution.analysisProfile) ||
        execution.provider.id !== binding.provider.id ||
        execution.provider.name !== binding.provider.name ||
        execution.provider.version !== binding.provider.version)
        throw new TypeError("Snapshot execution does not match its provider/profile binding");
    return {
        query_id: (0, exports.analysisQueryId)(target, binding, operation, parameters),
        operation: operation,
        parameters: jsonValue_js_1.jsonObjectSchema.parse(parameters),
        execution: {
            result: execution.result,
            raw_result: execution.rawResult,
            provider: binding.provider,
            limitations: __spreadArray([], execution.limitations, true),
            relationship_coverage: (_a = execution.relationshipCoverage) !== null && _a !== void 0 ? _a : null,
            locations: __spreadArray([], execution.locations, true),
            subject: execution.subject === null
                ? null
                : subjectSchema.parse(__assign(__assign({}, execution.subject), { architecture: (_b = execution.subject.architecture) !== null && _b !== void 0 ? _b : null })),
        },
    };
};
exports.createAnalysisSnapshotEntry = createAnalysisSnapshotEntry;
var validatedSnapshots = new WeakMap();
/** Parse a provider/profile-exact snapshot and verify its entries and evidence. */
var parseAnalysisSnapshot = function (input) {
    if (typeof input === "object" && input !== null) {
        var owned = validatedSnapshots.get(input);
        if (owned !== undefined)
            return owned;
    }
    var parsed = exports.analysisSnapshotSchema.parse(input);
    restoreSnapshot(parsed, (0, evidenceBundle_js_1.parseEvidenceBundle)(parsed.evidence_bundle), parsed.entries.map(function (entry) { return ({
        kind: "provider",
        entry: entry,
        digest: snapshotContentDigest(entry.execution.result, entry.execution.raw_result, entry.execution),
    }); }), parsed.workflow_entries.map(function (entry) { return ({
        kind: "workflow",
        entry: entry,
        digest: snapshotContentDigest(entry.execution.result, entry.execution.raw_result, entry.execution),
    }); }));
    return parsed;
};
exports.parseAnalysisSnapshot = parseAnalysisSnapshot;
/** Own an authenticated immutable cache while preserving mutable caller exports. */
var immutableAnalysisSnapshot = function (input) {
    return sealSnapshot((0, exports.parseAnalysisSnapshot)(input));
};
exports.immutableAnalysisSnapshot = immutableAnalysisSnapshot;
var sealSnapshot = function (snapshot) {
    for (var _i = 0, _a = __spreadArray(__spreadArray([], snapshot.entries, true), snapshot.workflow_entries, true); _i < _a.length; _i++) {
        var entry = _a[_i];
        (0, immutableJson_js_1.freezeJsonSnapshot)(entry.execution.result);
        (0, immutableJson_js_1.freezeJsonSnapshot)(entry.execution.raw_result);
    }
    (0, immutableJson_js_1.freezeJsonSnapshot)(snapshot);
    validatedSnapshots.set(snapshot, snapshot);
    return snapshot;
};
var restoreSnapshot = function (header, bundle, providerRows, workflowRows) {
    var _a;
    var scopedEvidence = (0, evidenceBundle_js_1.evidenceBundleForTarget)(bundle, header.target.sha256);
    if (scopedEvidence.records.length !== bundle.records.length ||
        scopedEvidence.unknowns.length !== bundle.unknowns.length)
        throw new TypeError("Analysis snapshot evidence contains records for another target");
    if (!hasCanonicalQueryOrder(providerRows.map(function (_a) {
        var entry = _a.entry;
        return entry;
    })))
        throw new TypeError("Analysis snapshot entries are not canonical");
    if (!hasCanonicalQueryOrder(workflowRows.map(function (_a) {
        var entry = _a.entry;
        return entry;
    })))
        throw new TypeError("Analysis snapshot workflow entries are not canonical");
    var ids = new Set();
    var corresponding = new Set();
    var matching = new Map();
    for (var _i = 0, _b = bundle.records; _i < _b.length; _i++) {
        var evidence = _b[_i];
        if (evidence.predicate_type !== "rea.analysis" ||
            evidence.authority !== "shipped-artifact" ||
            ((_a = evidence.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256) !== header.target.sha256 ||
            evidence.analysis_profile === null ||
            (evidence.confidence !== "observed" && evidence.confidence !== "derived"))
            continue;
        if (evidence.confidence === "observed" &&
            !isCorrespondingEvidence(evidence, header))
            continue;
        var query = (0, unicodeCodePointOrder_js_1.compositeKey)([
            evidence.confidence,
            evidenceQueryKey(evidence),
        ]);
        corresponding.add(query);
        matching.set((0, unicodeCodePointOrder_js_1.compositeKey)([query, evidenceContentDigest(evidence)]), evidence);
    }
    var find = function (query, digest, label, operation) {
        var evidence = matching.get((0, unicodeCodePointOrder_js_1.compositeKey)([query, digest]));
        if (evidence !== undefined)
            return evidence;
        throw new TypeError(corresponding.has(query)
            ? "Analysis snapshot ".concat(label, " ").concat(operation, " differs from its Evidence record")
            : "Analysis snapshot ".concat(label, " ").concat(operation, " has no profile-bound Evidence record"));
    };
    var checkId = function (entry, workflow) {
        var expected = (0, exports.analysisQueryId)(header.target, header.binding, entry.operation, entry.parameters);
        if (entry.query_id !== expected)
            throw new TypeError(workflow
                ? "Analysis snapshot workflow query identifier does not match"
                : "Analysis snapshot query identifier does not match");
        if (ids.has(entry.query_id))
            throw new TypeError("Analysis snapshot contains duplicate queries");
        ids.add(entry.query_id);
    };
    var entries = providerRows.map(function (_a) {
        var entry = _a.entry, digest = _a.digest;
        if (entry.execution.provider.id !== header.binding.provider.id ||
            entry.execution.provider.name !== header.binding.provider.name ||
            entry.execution.provider.version !== header.binding.provider.version)
            throw new TypeError("Analysis snapshot entry provider does not match");
        checkId(entry, false);
        var evidence = find((0, unicodeCodePointOrder_js_1.compositeKey)(["observed", entryQueryKey(entry, header.binding)]), digest, "entry", entry.operation);
        return __assign(__assign({}, entry), { execution: __assign(__assign({}, entry.execution), { result: evidence.normalized_result, raw_result: evidence.raw_result }) });
    });
    var workflow_entries = workflowRows.map(function (_a) {
        var entry = _a.entry, digest = _a.digest;
        var provider = entry.execution.analysis_profile.provider;
        if (entry.execution.provider.id !== provider.id ||
            entry.execution.provider.name !== provider.name ||
            entry.execution.provider.version !== provider.version)
            throw new TypeError("Analysis snapshot workflow entry provider does not match its profile");
        checkId(entry, true);
        var evidence = find((0, unicodeCodePointOrder_js_1.compositeKey)(["derived", workflowEntryQueryKey(entry)]), digest, "workflow entry", entry.operation);
        return __assign(__assign({}, entry), { execution: __assign(__assign({}, entry.execution), { result: evidence.normalized_result, raw_result: evidence.raw_result }) });
    });
    return {
        target: header.target,
        binding: header.binding,
        entries: entries,
        workflow_entries: workflow_entries,
        evidence_bundle: bundle,
    };
};
var hasCanonicalQueryOrder = function (entries) {
    var previous;
    for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
        var queryId = entries_1[_i].query_id;
        if (previous !== undefined &&
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(previous, queryId) > 0)
            return false;
        previous = queryId;
    }
    return true;
};
var isCorrespondingEvidence = function (evidence, snapshot) {
    var _a;
    return evidence.predicate_type === "rea.analysis" &&
        evidence.confidence === "observed" &&
        evidence.authority === "shipped-artifact" &&
        ((_a = evidence.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256) === snapshot.target.sha256 &&
        evidence.analysis_profile !== null &&
        (0, analysisProfile_js_1.analysisProfilesEqual)(evidence.analysis_profile, snapshot.binding.analysis_profile);
};
var evidenceQueryKey = function (evidence) {
    return contentDigest({
        operation: evidence.operation,
        parameters: evidence.parameters,
        provider: evidence.provider,
        analysis_profile: evidence.analysis_profile,
    });
};
var entryQueryKey = function (entry, binding) {
    return contentDigest({
        operation: entry.operation,
        parameters: entry.parameters,
        provider: entry.execution.provider,
        analysis_profile: binding.analysis_profile,
    });
};
var entryEvidenceKey = function (entry, binding) {
    return (0, unicodeCodePointOrder_js_1.compositeKey)([
        entryQueryKey(entry, binding),
        snapshotContentDigest(entry.execution.result, entry.execution.raw_result, entry.execution),
    ]);
};
var workflowEntryQueryKey = function (entry) {
    return contentDigest({
        operation: entry.operation,
        parameters: entry.parameters,
        provider: entry.execution.provider,
        analysis_profile: entry.execution.analysis_profile,
    });
};
var workflowEntryEvidenceKey = function (entry) {
    return (0, unicodeCodePointOrder_js_1.compositeKey)([
        workflowEntryQueryKey(entry),
        snapshotContentDigest(entry.execution.result, entry.execution.raw_result, entry.execution),
    ]);
};
var isWorkflowEvidence = function (evidence, snapshot, entry) {
    var _a;
    return evidence.predicate_type === "rea.analysis" &&
        evidence.confidence === "derived" &&
        evidence.authority === "shipped-artifact" &&
        ((_a = evidence.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256) === snapshot.target.sha256 &&
        evidence.analysis_profile !== null &&
        (0, analysisProfile_js_1.analysisProfilesEqual)(evidence.analysis_profile, entry.execution.analysis_profile) &&
        evidence.provider.id === entry.execution.provider.id &&
        evidence.provider.name === entry.execution.provider.name &&
        evidence.provider.version === entry.execution.provider.version;
};
var evidenceMatchesWorkflowEntry = function (evidence, entry, snapshot) {
    return isWorkflowEvidence(evidence, snapshot, entry) &&
        (0, unicodeCodePointOrder_js_1.compositeKey)([
            evidenceQueryKey(evidence),
            evidenceContentDigest(evidence),
        ]) === workflowEntryEvidenceKey(entry);
};
var evidenceContentMetadata = function (evidence) {
    return {
        limitations: evidence.limitations,
        relationship_coverage: evidence.relationship_coverage,
        locations: evidence.locations,
        subject: evidence.subject === null
            ? null
            : {
                local_path: evidence.subject.local_path,
                sha256: evidence.subject.digest.sha256,
                format: evidence.subject.format,
                architecture: evidence.subject.architecture,
            },
    };
};
/** Serialize a validated snapshot with byte-stable canonical entry ordering. */
var serializeAnalysisSnapshot = function (snapshot) {
    return "".concat(canonicalJson((0, exports.parseAnalysisSnapshot)(snapshot)), "\n");
};
exports.serializeAnalysisSnapshot = serializeAnalysisSnapshot;
