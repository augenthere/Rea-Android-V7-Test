"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.serializeEvidenceBundle = exports.validateResidualUnknownAddition = exports.authenticateParsedEvidenceBundle = exports.parseImmutableEvidenceBundle = exports.parseEvidenceBundle = exports.describeValidationFailure = exports.describeEvidenceBundleFailure = exports.evidenceBundleForTarget = exports.createEvidenceBundle = exports.createImmutableEvidenceBundle = exports.DuplicateEvidenceRecordError = exports.NonCanonicalEvidenceBundleError = exports.evidenceBundleSchema = void 0;
var zod_1 = require("zod");
var canonicalize_1 = require("canonicalize");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var evidence_js_1 = require("./evidence.js");
var residualUnknown_js_1 = require("./residualUnknown.js");
var immutableJson_js_1 = require("./immutableJson.js");
var _a = evidence_js_1.evidenceSchema.shape.subject.unwrap().options, detectedSubjectSchema = _a[0], rawSubjectSchema = _a[1];
var manifestFields = {
    digest: true,
    format: true,
    architecture: true,
};
var artifactManifestSchema = zod_1.z.discriminatedUnion("format", [
    detectedSubjectSchema.pick(manifestFields),
    rawSubjectSchema.pick(manifestFields),
]);
var providerManifestSchema = evidence_js_1.providerSchema;
var environmentManifestSchema = evidence_js_1.evidenceSchema.shape.environment.unwrap();
var scenarioManifestSchema = zod_1.z.strictObject({
    evidence_id: evidence_js_1.evidenceSchema.shape.evidence_id,
    operation: zod_1.z.string().min(1),
    authority: zod_1.z.literal("controlled-replay"),
});
var captureManifestSchema = zod_1.z.strictObject({
    evidence_id: evidence_js_1.evidenceSchema.shape.evidence_id,
    predicate_type: zod_1.z.string().min(1),
});
exports.evidenceBundleSchema = zod_1.z.strictObject({
    artifacts: zod_1.z.array(artifactManifestSchema),
    providers: zod_1.z.array(providerManifestSchema),
    environments: zod_1.z.array(environmentManifestSchema),
    scenarios: zod_1.z.array(scenarioManifestSchema),
    captures: zod_1.z.array(captureManifestSchema),
    unknowns: zod_1.z.array(residualUnknown_js_1.residualUnknownSchema),
    records: zod_1.z.array(evidence_js_1.evidenceSchema),
});
var immutableBundles = new WeakMap();
/** Caller input has valid shape but is not in authenticated canonical form. */
var NonCanonicalEvidenceBundleError = /** @class */ (function (_super) {
    __extends(NonCanonicalEvidenceBundleError, _super);
    function NonCanonicalEvidenceBundleError() {
        var _this = _super.call(this, "Evidence bundle manifests are not canonical") || this;
        _this.name = "NonCanonicalEvidenceBundleError";
        return _this;
    }
    return NonCanonicalEvidenceBundleError;
}(TypeError));
exports.NonCanonicalEvidenceBundleError = NonCanonicalEvidenceBundleError;
/** Caller input lists the same Evidence record more than once. */
var DuplicateEvidenceRecordError = /** @class */ (function (_super) {
    __extends(DuplicateEvidenceRecordError, _super);
    function DuplicateEvidenceRecordError() {
        var _this = _super.call(this, "Evidence bundle contains duplicate record IDs") || this;
        _this.name = "DuplicateEvidenceRecordError";
        return _this;
    }
    return DuplicateEvidenceRecordError;
}(TypeError));
exports.DuplicateEvidenceRecordError = DuplicateEvidenceRecordError;
/** Build and authenticate a sealed bundle while reusing immutable Evidence records. */
var createImmutableEvidenceBundle = function (records, unknowns) {
    if (unknowns === void 0) { unknowns = []; }
    var checkedRecords = records.map(evidence_js_1.immutableEvidence);
    if (new Set(checkedRecords.map(function (_a) {
        var evidence_id = _a.evidence_id;
        return evidence_id;
    })).size !==
        checkedRecords.length)
        throw new DuplicateEvidenceRecordError();
    var checkedUnknowns = unknowns.map(function (unknown) {
        return residualUnknown_js_1.residualUnknownSchema.parse(unknown);
    });
    validateUnknownGraph(checkedUnknowns, checkedRecords);
    var bundle = (0, immutableJson_js_1.freezeJsonSnapshot)((0, exports.createEvidenceBundle)(checkedRecords, checkedUnknowns));
    immutableBundles.set(bundle, bundle);
    return bundle;
};
exports.createImmutableEvidenceBundle = createImmutableEvidenceBundle;
/** Project records into a deterministic bundle whose order has no semantics. */
var createEvidenceBundle = function (records, unknowns) {
    if (unknowns === void 0) { unknowns = []; }
    var sortedRecords = __spreadArray([], records, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.evidence_id, right.evidence_id);
    });
    return {
        artifacts: uniqueSorted(sortedRecords.flatMap(function (_a) {
            var subject = _a.subject;
            return subject === null
                ? []
                : [
                    artifactManifestSchema.parse({
                        digest: subject.digest,
                        format: subject.format,
                        architecture: subject.architecture,
                    }),
                ];
        })),
        providers: uniqueSorted(sortedRecords.map(function (_a) {
            var provider = _a.provider;
            return provider;
        })),
        environments: uniqueSorted(sortedRecords.flatMap(function (_a) {
            var environment = _a.environment;
            return environment === null ? [] : [environment];
        })),
        scenarios: sortedRecords.flatMap(function (evidence) {
            return evidence.authority === "controlled-replay"
                ? [
                    {
                        evidence_id: evidence.evidence_id,
                        operation: evidence.operation,
                        authority: evidence.authority,
                    },
                ]
                : [];
        }),
        captures: sortedRecords.flatMap(function (evidence) {
            return evidence.predicate_type === "rea.process-capture"
                ? [
                    {
                        evidence_id: evidence.evidence_id,
                        predicate_type: evidence.predicate_type,
                    },
                ]
                : [];
        }),
        unknowns: __spreadArray([], unknowns, true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.unknown_id, right.unknown_id) ||
                left.revision - right.revision;
        }),
        records: sortedRecords,
    };
};
exports.createEvidenceBundle = createEvidenceBundle;
/** Retain target records and eligible complete unknown histories with their mutation evidence. */
var evidenceBundleForTarget = function (bundle, sha256) {
    var _a, _b, _c;
    var recordsById = new Map(bundle.records.map(function (record) { return [record.evidence_id, record]; }));
    var histories = new Map();
    for (var _i = 0, _d = bundle.unknowns; _i < _d.length; _i++) {
        var unknown = _d[_i];
        var history_1 = (_a = histories.get(unknown.unknown_id)) !== null && _a !== void 0 ? _a : [];
        history_1.push(unknown);
        histories.set(unknown.unknown_id, history_1);
    }
    var retained = new Set();
    var dependents = new Map();
    var relationships = new Map();
    for (var _e = 0, histories_1 = histories; _e < histories_1.length; _e++) {
        var _f = histories_1[_e], id = _f[0], history_2 = _f[1];
        var eligible = history_2.every(function (unknown) {
            if (unknown.scope_digest !== sha256)
                return false;
            var mutationEvidenceIds = new Set(unknown.mutation_evidence_ids);
            return referencedEvidenceIds(unknown).every(function (evidenceId) {
                var _a;
                var record = recordsById.get(evidenceId);
                // Mutation subjects record the target active at the time of an edit,
                // which need not be the question's immutable investigation scope.
                return (((_a = record === null || record === void 0 ? void 0 : record.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256) === sha256 ||
                    (mutationEvidenceIds.has(evidenceId) &&
                        (record === null || record === void 0 ? void 0 : record.predicate_type) === "rea.residual-unknown-mutation"));
            });
        });
        if (!eligible)
            continue;
        retained.add(id);
        var relatedIds = new Set(history_2.flatMap(function (unknown) {
            return unknown.relationships.map(function (_a) {
                var unknown_id = _a.unknown_id;
                return unknown_id;
            });
        }));
        relationships.set(id, relatedIds);
        for (var _g = 0, relatedIds_1 = relatedIds; _g < relatedIds_1.length; _g++) {
            var relatedId = relatedIds_1[_g];
            var references = (_b = dependents.get(relatedId)) !== null && _b !== void 0 ? _b : new Set();
            references.add(id);
            dependents.set(relatedId, references);
        }
    }
    var pending = [];
    for (var _h = 0, relationships_1 = relationships; _h < relationships_1.length; _h++) {
        var _j = relationships_1[_h], id = _j[0], relatedIds = _j[1];
        if (__spreadArray([], relatedIds, true).some(function (relatedId) { return !retained.has(relatedId); }))
            pending.push(id);
    }
    for (var index = 0; index < pending.length; index += 1) {
        var id = pending[index];
        if (id === undefined || !retained.delete(id))
            continue;
        for (var _k = 0, _l = (_c = dependents.get(id)) !== null && _c !== void 0 ? _c : []; _k < _l.length; _k++) {
            var dependent = _l[_k];
            pending.push(dependent);
        }
    }
    var unknowns = bundle.unknowns.filter(function (unknown) {
        return retained.has(unknown.unknown_id);
    });
    var mutationIds = new Set(unknowns.flatMap(function (_a) {
        var ids = _a.mutation_evidence_ids;
        return ids;
    }));
    return (0, exports.createEvidenceBundle)(bundle.records.filter(function (record) {
        var _a;
        return ((_a = record.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256) === sha256 ||
            mutationIds.has(record.evidence_id);
    }), unknowns);
};
exports.evidenceBundleForTarget = evidenceBundleForTarget;
var referencedEvidenceIds = function (unknown) {
    var _a, _b;
    return __spreadArray(__spreadArray(__spreadArray(__spreadArray([], unknown.supporting_evidence_ids, true), unknown.contradicting_evidence_ids, true), unknown.mutation_evidence_ids, true), ((_b = (_a = unknown.resolution) === null || _a === void 0 ? void 0 : _a.evidence_ids) !== null && _b !== void 0 ? _b : []), true);
};
var describeEvidenceBundleFailure = function (input, cause) {
    try {
        var record = (0, evidence_js_1.parseEvidence)(input);
        return {
            kind: "single-record",
            message: "Expected an Evidence bundle with records and manifest arrays, but this JSON is one Evidence record (".concat(record.evidence_id, "). Export a session bundle with the MCP export_evidence_bundle tool and supply that file."),
        };
    }
    catch (_a) {
        return {
            kind: "invalid-bundle",
            message: cause instanceof zod_1.z.ZodError
                ? "Evidence bundle does not match the bundle schema ".concat((0, exports.describeValidationFailure)(cause), ". Supply an unmodified bundle written by export_evidence_bundle or rea evidence-export.")
                : "Evidence bundle validation failed: ".concat((0, exports.describeValidationFailure)(cause), ". Recreate or re-export the bundle, then try again."),
        };
    }
};
exports.describeEvidenceBundleFailure = describeEvidenceBundleFailure;
/** Locate the first schema issue, or keep a thrown constraint message. */
var describeValidationFailure = function (cause) {
    var _a;
    if (!(cause instanceof zod_1.z.ZodError))
        return cause instanceof Error ? cause.message : String(cause);
    var _b = cause.issues, first = _b[0], rest = _b.slice(1);
    var location = first === undefined || first.path.length === 0
        ? "the document root"
        : first.path.map(String).join(".");
    return "at ".concat(location, ": ").concat((_a = first === null || first === void 0 ? void 0 : first.message) !== null && _a !== void 0 ? _a : "invalid value").concat(rest.length === 0 ? "" : " (".concat(String(rest.length), " more issues)"));
};
exports.describeValidationFailure = describeValidationFailure;
/** Parse records, verify semantic IDs, and reject inconsistent manifests. */
var parseEvidenceBundle = function (input) {
    return parseBundle(input, false);
};
exports.parseEvidenceBundle = parseEvidenceBundle;
/** Authenticate and seal file-owned payloads once for downstream zero-copy reuse. */
var parseImmutableEvidenceBundle = function (input) {
    return parseBundle(input, true);
};
exports.parseImmutableEvidenceBundle = parseImmutableEvidenceBundle;
var parseBundle = function (input, seal) {
    if (typeof input === "object" && input !== null) {
        var owned = immutableBundles.get(input);
        if (owned !== undefined)
            return owned;
    }
    return authenticateBundle(exports.evidenceBundleSchema.parse(input), seal);
};
/** Authenticate evidence and bundle invariants after the bundle shape is parsed. */
var authenticateParsedEvidenceBundle = function (parsed) { return authenticateBundle(parsed, false); };
exports.authenticateParsedEvidenceBundle = authenticateParsedEvidenceBundle;
var authenticateBundle = function (parsed, seal) {
    var recordIds = parsed.records.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    });
    if (new Set(recordIds).size !== recordIds.length)
        throw new DuplicateEvidenceRecordError();
    validateUnknownGraph(parsed.unknowns, parsed.records);
    var canonical = (0, exports.createEvidenceBundle)(parsed.records.map(function (record, index) {
        try {
            if (!seal)
                return (0, evidence_js_1.parseEvidence)(record);
            // Schema parsing gave this boundary exclusive ownership. Register only
            // validated payloads before authenticating the complete record envelope.
            record.normalized_result = (0, immutableJson_js_1.freezeJsonSnapshot)(record.normalized_result);
            record.raw_result = (0, immutableJson_js_1.freezeJsonSnapshot)(record.raw_result);
            return (0, evidence_js_1.immutableEvidence)(record);
        }
        catch (cause) {
            if (cause instanceof zod_1.z.ZodError)
                throw new zod_1.z.ZodError(cause.issues.map(function (issue) { return (__assign(__assign({}, issue), { path: __spreadArray(["records", index], issue.path, true) })); }));
            throw cause;
        }
    }), parsed.unknowns);
    if (JSON.stringify(parsed) !== JSON.stringify(canonical))
        throw new NonCanonicalEvidenceBundleError();
    if (seal) {
        (0, immutableJson_js_1.freezeJsonSnapshot)(canonical);
        immutableBundles.set(canonical, canonical);
    }
    return canonical;
};
var validateUnknownGraph = function (unknowns, records) {
    var _a, _b, _c, _d, _e;
    var evidenceById = new Map(records.map(function (record) { return [record.evidence_id, record]; }));
    var histories = new Map();
    for (var _i = 0, unknowns_1 = unknowns; _i < unknowns_1.length; _i++) {
        var unknown = unknowns_1[_i];
        var history_3 = (_a = histories.get(unknown.unknown_id)) !== null && _a !== void 0 ? _a : [];
        history_3.push(unknown);
        histories.set(unknown.unknown_id, history_3);
    }
    var unknownById = new Map();
    for (var _f = 0, histories_2 = histories; _f < histories_2.length; _f++) {
        var _g = histories_2[_f], id = _g[0], unordered = _g[1];
        var history_4 = __spreadArray([], unordered, true).sort(function (left, right) { return left.revision - right.revision; });
        for (var _h = 0, _j = history_4.entries(); _h < _j.length; _h++) {
            var _k = _j[_h], index = _k[0], revision = _k[1];
            if (revision.revision !== index + 1)
                throw new TypeError("Residual unknown ".concat(id, " revision history has a gap"));
            if (index > 0 &&
                revision.previous_revision_digest !==
                    ((_b = history_4[index - 1]) === null || _b === void 0 ? void 0 : _b.revision_digest))
                throw new TypeError("Residual unknown ".concat(id, " revision chain is broken"));
        }
        var head = history_4.at(-1);
        if (head === undefined)
            throw new TypeError("Residual unknown revision history is empty");
        unknownById.set(id, head);
    }
    for (var _l = 0, unknowns_2 = unknowns; _l < unknowns_2.length; _l++) {
        var unknown = unknowns_2[_l];
        var referencedEvidence = __spreadArray(__spreadArray(__spreadArray(__spreadArray([], unknown.supporting_evidence_ids, true), unknown.contradicting_evidence_ids, true), unknown.mutation_evidence_ids, true), ((_d = (_c = unknown.resolution) === null || _c === void 0 ? void 0 : _c.evidence_ids) !== null && _d !== void 0 ? _d : []), true);
        for (var _m = 0, referencedEvidence_1 = referencedEvidence; _m < referencedEvidence_1.length; _m++) {
            var evidenceId = referencedEvidence_1[_m];
            if (!evidenceById.has(evidenceId))
                throw new TypeError("Residual unknown references missing evidence ".concat(evidenceId));
        }
        for (var _o = 0, _p = unknown.relationships; _o < _p.length; _o++) {
            var relationship = _p[_o];
            if (!unknownById.has(relationship.unknown_id))
                throw new TypeError("Residual unknown references missing unknown ".concat(relationship.unknown_id));
        }
        if (((_e = unknown.resolution) === null || _e === void 0 ? void 0 : _e.disposition) === "verified")
            validateVerifiedResolution(unknown, evidenceById);
    }
    rejectDependencyCycles(unknownById);
};
var validateVerifiedResolution = function (unknown, evidenceById) {
    var _a;
    if (unknown.contradicting_evidence_ids.length > 0)
        throw new TypeError("Residual unknown ".concat(unknown.unknown_id, " retains contradicting evidence"));
    var qualifies = (_a = unknown.resolution) === null || _a === void 0 ? void 0 : _a.evidence_ids.some(function (evidenceId) {
        var evidence = evidenceById.get(evidenceId);
        return (unknown.supporting_evidence_ids.includes(evidenceId) &&
            evidence !== undefined &&
            evidence.predicate_type !== "rea.residual-unknown-mutation" &&
            evidenceQualifies(unknown, evidence));
    });
    if (qualifies !== true)
        throw new TypeError("Residual unknown ".concat(unknown.unknown_id, " has no qualifying resolution evidence"));
};
/**
 * Validate one new residual-unknown revision against an already valid ledger.
 * This keeps ordinary mutations proportional to the affected revision while
 * full bundle imports continue to validate the complete graph.
 */
var validateResidualUnknownAddition = function (unknown, evidenceById, currentHeads) {
    var _a;
    var current = currentHeads.get(unknown.unknown_id);
    if (current === undefined
        ? unknown.revision !== 1 || unknown.previous_revision_digest !== null
        : unknown.revision !== current.revision + 1 ||
            unknown.previous_revision_digest !== current.revision_digest)
        throw new TypeError("Residual unknown ".concat(unknown.unknown_id, " revision chain is broken"));
    for (var _i = 0, _b = referencedEvidenceIds(unknown); _i < _b.length; _i++) {
        var evidenceId = _b[_i];
        if (!evidenceById.has(evidenceId))
            throw new TypeError("Residual unknown references missing evidence ".concat(evidenceId));
    }
    for (var _c = 0, _d = unknown.relationships; _c < _d.length; _c++) {
        var relationship = _d[_c];
        if (relationship.unknown_id !== unknown.unknown_id &&
            !currentHeads.has(relationship.unknown_id))
            throw new TypeError("Residual unknown references missing unknown ".concat(relationship.unknown_id));
    }
    if (((_a = unknown.resolution) === null || _a === void 0 ? void 0 : _a.disposition) === "verified")
        validateVerifiedResolution(unknown, evidenceById);
    // In a valid graph, no existing node can point to an absent ID. Since the
    // schema rejects self-relations, a new node's outgoing edges cannot close a
    // cycle; keep graph traversal for revisions of existing nodes only.
    if (current !== undefined) {
        var dependencies = unknown.relationships
            .filter(function (relationship) { return relationship.type === "depends-on"; })
            .map(function (_a) {
            var unknown_id = _a.unknown_id;
            return unknown_id;
        });
        if (dependencies.length > 0 &&
            reachesUnknown(dependencies, unknown.unknown_id, currentHeads, unknown))
            throw new TypeError("Residual unknown dependency graph contains a cycle");
    }
};
exports.validateResidualUnknownAddition = validateResidualUnknownAddition;
var reachesUnknown = function (starts, goal, currentHeads, candidate) {
    var pending = __spreadArray([], starts, true);
    var visited = new Set();
    while (pending.length > 0) {
        var id = pending.pop();
        if (id === undefined)
            break;
        if (id === goal)
            return true;
        if (visited.has(id))
            continue;
        visited.add(id);
        var unknown = id === candidate.unknown_id ? candidate : currentHeads.get(id);
        if (unknown === undefined)
            continue;
        for (var _i = 0, _a = unknown.relationships; _i < _a.length; _i++) {
            var relationship = _a[_i];
            if (relationship.type === "depends-on")
                pending.push(relationship.unknown_id);
        }
    }
    return false;
};
var evidenceQualifies = function (unknown, evidence) {
    if (unknown.required_authority !== null &&
        evidence.authority !== unknown.required_authority)
        return false;
    var confidenceRank = { inferred: 1, derived: 2, observed: 3 };
    if (confidenceRank[evidence.confidence] <
        confidenceRank[unknown.required_confidence])
        return false;
    var requirement = unknown.required_environment;
    if (requirement === null)
        return true;
    if (evidence.environment === null)
        return false;
    return ((requirement.id === null || requirement.id === evidence.environment.id) &&
        (requirement.platform === null ||
            requirement.platform === evidence.environment.platform) &&
        (requirement.architecture === null ||
            requirement.architecture === evidence.environment.architecture) &&
        (requirement.isolation === null ||
            requirement.isolation === evidence.environment.isolation));
};
var rejectDependencyCycles = function (unknownById) {
    var visited = new Set();
    var active = new Set();
    var pending = [];
    for (var _i = 0, _a = unknownById.keys(); _i < _a.length; _i++) {
        var root = _a[_i];
        if (visited.has(root))
            continue;
        var rootUnknown = unknownById.get(root);
        if (rootUnknown === undefined)
            throw new TypeError("Residual unknown dependency graph is inconsistent");
        active.add(root);
        pending.push({
            id: root,
            relationships: rootUnknown.relationships,
            nextRelationship: 0,
        });
        while (pending.length > 0) {
            var frame = pending[pending.length - 1];
            if (frame === undefined)
                break;
            var descended = false;
            while (frame.nextRelationship < frame.relationships.length) {
                var relationship = frame.relationships[frame.nextRelationship];
                frame.nextRelationship += 1;
                if ((relationship === null || relationship === void 0 ? void 0 : relationship.type) !== "depends-on")
                    continue;
                var dependency = relationship.unknown_id;
                if (active.has(dependency))
                    throw new TypeError("Residual unknown dependency graph contains a cycle");
                if (visited.has(dependency))
                    continue;
                var unknown = unknownById.get(dependency);
                if (unknown === undefined)
                    throw new TypeError("Residual unknown dependency graph is inconsistent");
                active.add(dependency);
                pending.push({
                    id: dependency,
                    relationships: unknown.relationships,
                    nextRelationship: 0,
                });
                descended = true;
                break;
            }
            if (descended)
                continue;
            pending.pop();
            active.delete(frame.id);
            visited.add(frame.id);
        }
    }
};
/** Encode a validated bundle as byte-stable RFC 8785 canonical JSON. */
var serializeEvidenceBundle = function (bundle) {
    var serialized = (0, canonicalize_1.default)((0, exports.parseEvidenceBundle)(bundle));
    if (serialized === undefined)
        throw new TypeError("Evidence bundle canonicalization failed");
    return serialized;
};
exports.serializeEvidenceBundle = serializeEvidenceBundle;
var uniqueSorted = function (values) {
    var unique = new Map();
    for (var _i = 0, values_1 = values; _i < values_1.length; _i++) {
        var value = values_1[_i];
        unique.set(JSON.stringify(value), value);
    }
    return __spreadArray([], unique.entries(), true).sort(function (_a, _b) {
        var left = _a[0];
        var right = _b[0];
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
    })
        .map(function (_a) {
        var value = _a[1];
        return value;
    });
};
