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
exports.compareBundles = exports.bundleComparisonResultSchema = exports.bundleComparisonInputSchema = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var evidenceBundle_js_1 = require("./evidenceBundle.js");
var digests_js_1 = require("./../domain/digests.js");
var digests_js_2 = require("./../domain/digests.js");
var comparisonStatus_js_1 = require("./comparisonStatus.js");
var localPath_js_1 = require("./localPath.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var classificationSchema = zod_1.z.enum([
    "added",
    "removed",
    "changed",
    "unknown",
    "history_advanced",
    "history_diverged",
]);
/** Strict input for canonical Evidence bundle comparison. */
exports.bundleComparisonInputSchema = zod_1.z.strictObject({
    left_bundle_path: localPath_js_1.localPathStringSchema,
    right_bundle_path: localPath_js_1.localPathStringSchema,
    record_pairs: zod_1.z
        .array(zod_1.z.object({
        left_evidence_id: evidenceIdSchema,
        right_evidence_id: evidenceIdSchema,
    }))
        .default([]),
});
var bundleChangeSchema = zod_1.z.object({
    entity: zod_1.z.enum(["evidence", "residual_unknown"]),
    key: zod_1.z.string().min(1),
    classification: classificationSchema,
    conclusion_kind: zod_1.z.enum([
        "observed_change",
        "contradiction",
        "unresolved_branch",
    ]),
    left_evidence_ids: zod_1.z.array(evidenceIdSchema),
    right_evidence_ids: zod_1.z.array(evidenceIdSchema),
    left_digest: digests_js_1.digestSchema.nullable(),
    right_digest: digests_js_1.digestSchema.nullable(),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Deterministic classified delta between two canonical Evidence bundles. */
exports.bundleComparisonResultSchema = zod_1.z.object({
    status: comparisonStatus_js_1.comparisonStatusSchema,
    left_bundle_sha256: digests_js_1.digestSchema,
    right_bundle_sha256: digests_js_1.digestSchema,
    summary: zod_1.z.object({
        records_unchanged: zod_1.z.number().int().min(0),
        records_added: zod_1.z.number().int().min(0),
        records_removed: zod_1.z.number().int().min(0),
        records_changed: zod_1.z.number().int().min(0),
        unknowns_unchanged: zod_1.z.number().int().min(0),
        unknowns_added: zod_1.z.number().int().min(0),
        unknowns_removed: zod_1.z.number().int().min(0),
        unknowns_advanced: zod_1.z.number().int().min(0),
        unknowns_diverged: zod_1.z.number().int().min(0),
        unresolved: zod_1.z.number().int().min(0),
    }),
    changes: zod_1.z.array(bundleChangeSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Compare canonical bundle membership and only explicitly paired observations. */
var compareBundles = function (leftInput, rightInput, recordPairs) {
    if (recordPairs === void 0) { recordPairs = []; }
    var left = (0, evidenceBundle_js_1.parseEvidenceBundle)(leftInput);
    var right = (0, evidenceBundle_js_1.parseEvidenceBundle)(rightInput);
    var leftDigest = bundleDigest(left);
    var rightDigest = bundleDigest(right);
    var recordResult = compareRecords(left, right, recordPairs);
    var unknownResult = compareUnknowns(left, right);
    var changes = __spreadArray(__spreadArray([], recordResult.changes, true), unknownResult.changes, true).sort(compareChanges);
    var unresolved = changes.filter(function (_a) {
        var kind = _a.conclusion_kind;
        return kind !== "observed_change";
    }).length;
    return exports.bundleComparisonResultSchema.parse({
        status: unresolved > 0 ? "unknown" : changes.length > 0 ? "changed" : "unchanged",
        left_bundle_sha256: leftDigest,
        right_bundle_sha256: rightDigest,
        summary: __assign(__assign(__assign({}, recordResult.summary), unknownResult.summary), { unresolved: unresolved }),
        changes: changes,
        limitations: changes.some(function (_a) {
            var limitations = _a.limitations;
            return limitations.length > 0;
        })
            ? [
                "EvidenceBundle has no inventory completeness marker; one-sided membership remains unknown.",
            ]
            : [],
    });
};
exports.compareBundles = compareBundles;
var compareRecords = function (left, right, pairs) {
    var leftIds = new Set(left.records.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    }));
    var rightIds = new Set(right.records.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    }));
    var pairedLeft = new Set();
    var pairedRight = new Set();
    var changes = [];
    var changed = 0;
    for (var _i = 0, pairs_1 = pairs; _i < pairs_1.length; _i++) {
        var pair = pairs_1[_i];
        if (!leftIds.has(pair.left_evidence_id))
            throw new TypeError("Explicit pair references missing left evidence ".concat(pair.left_evidence_id));
        if (!rightIds.has(pair.right_evidence_id))
            throw new TypeError("Explicit pair references missing right evidence ".concat(pair.right_evidence_id));
        if (pairedLeft.has(pair.left_evidence_id) ||
            pairedRight.has(pair.right_evidence_id))
            throw new TypeError("Explicit evidence pairs must be one-to-one");
        pairedLeft.add(pair.left_evidence_id);
        pairedRight.add(pair.right_evidence_id);
        if (pair.left_evidence_id === pair.right_evidence_id)
            continue;
        changed += 1;
        changes.push({
            entity: "evidence",
            key: "pair:".concat(pair.left_evidence_id, ":").concat(pair.right_evidence_id),
            classification: "changed",
            conclusion_kind: "observed_change",
            left_evidence_ids: [pair.left_evidence_id],
            right_evidence_ids: [pair.right_evidence_id],
            left_digest: pair.left_evidence_id.slice(3),
            right_digest: pair.right_evidence_id.slice(3),
            limitations: [],
        });
    }
    var common = __spreadArray([], leftIds, true).filter(function (id) { return rightIds.has(id) && !pairedLeft.has(id) && !pairedRight.has(id); });
    var removed = __spreadArray([], leftIds, true).filter(function (id) { return !pairedLeft.has(id) && (!rightIds.has(id) || pairedRight.has(id)); });
    var added = __spreadArray([], rightIds, true).filter(function (id) { return !pairedRight.has(id) && (!leftIds.has(id) || pairedLeft.has(id)); });
    for (var _a = 0, _b = [
        [removed, "left"],
        [added, "right"],
    ]; _a < _b.length; _a++) {
        var _c = _b[_a], ids = _c[0], side = _c[1];
        for (var _d = 0, ids_1 = ids; _d < ids_1.length; _d++) {
            var id = ids_1[_d];
            changes.push({
                entity: "evidence",
                key: id,
                classification: "unknown",
                conclusion_kind: "unresolved_branch",
                left_evidence_ids: side === "left" ? [id] : [],
                right_evidence_ids: side === "right" ? [id] : [],
                left_digest: side === "left" ? id.slice(3) : null,
                right_digest: side === "right" ? id.slice(3) : null,
                limitations: [
                    "EvidenceBundle has no inventory completeness marker; one-sided membership may reflect incomplete capture.",
                ],
            });
        }
    }
    return {
        changes: changes,
        summary: {
            records_unchanged: common.length + pairs.length - changed,
            records_added: 0,
            records_removed: 0,
            records_changed: changed,
        },
    };
};
var compareUnknowns = function (left, right) {
    var leftHistories = histories(left.unknowns);
    var rightHistories = histories(right.unknowns);
    var ids = __spreadArray([], new Set(__spreadArray(__spreadArray([], leftHistories.keys(), true), rightHistories.keys(), true)), true);
    var changes = [];
    var summary = {
        unknowns_unchanged: 0,
        unknowns_added: 0,
        unknowns_removed: 0,
        unknowns_advanced: 0,
        unknowns_diverged: 0,
    };
    for (var _i = 0, ids_2 = ids; _i < ids_2.length; _i++) {
        var id = ids_2[_i];
        var leftHistory = leftHistories.get(id);
        var rightHistory = rightHistories.get(id);
        if (leftHistory === undefined || rightHistory === undefined) {
            changes.push(unknownChange(id, "unknown", leftHistory, rightHistory));
            continue;
        }
        var leftDigests = leftHistory.map(function (_a) {
            var digest = _a.revision_digest;
            return digest;
        });
        var rightDigests = rightHistory.map(function (_a) {
            var digest = _a.revision_digest;
            return digest;
        });
        if (same(leftDigests, rightDigests)) {
            summary.unknowns_unchanged += 1;
            continue;
        }
        var advanced = isPrefix(leftDigests, rightDigests) ||
            isPrefix(rightDigests, leftDigests);
        summary[advanced ? "unknowns_advanced" : "unknowns_diverged"] += 1;
        changes.push(unknownChange(id, advanced ? "history_advanced" : "history_diverged", leftHistory, rightHistory));
    }
    return { changes: changes, summary: summary };
};
var unknownChange = function (id, classification, left, right) {
    var _a, _b, _c, _d;
    return ({
        entity: "residual_unknown",
        key: id,
        classification: classification,
        conclusion_kind: classification === "history_diverged"
            ? "contradiction"
            : classification === "history_advanced"
                ? "observed_change"
                : "unresolved_branch",
        left_evidence_ids: historyEvidenceIds(left !== null && left !== void 0 ? left : []),
        right_evidence_ids: historyEvidenceIds(right !== null && right !== void 0 ? right : []),
        left_digest: (_b = (_a = left === null || left === void 0 ? void 0 : left.at(-1)) === null || _a === void 0 ? void 0 : _a.revision_digest) !== null && _b !== void 0 ? _b : null,
        right_digest: (_d = (_c = right === null || right === void 0 ? void 0 : right.at(-1)) === null || _c === void 0 ? void 0 : _c.revision_digest) !== null && _d !== void 0 ? _d : null,
        limitations: left === undefined || right === undefined
            ? [
                "EvidenceBundle has no inventory completeness marker; one-sided history membership remains unknown.",
            ]
            : [],
    });
};
var histories = function (unknowns) {
    var _a;
    var output = new Map();
    for (var _i = 0, unknowns_1 = unknowns; _i < unknowns_1.length; _i++) {
        var unknown = unknowns_1[_i];
        var history_1 = (_a = output.get(unknown.unknown_id)) !== null && _a !== void 0 ? _a : [];
        history_1.push(unknown);
        output.set(unknown.unknown_id, history_1);
    }
    return output;
};
var historyEvidenceIds = function (history) {
    return __spreadArray([], new Set(history.flatMap(function (item) {
        var _a, _b;
        return __spreadArray(__spreadArray(__spreadArray(__spreadArray([], item.supporting_evidence_ids, true), item.contradicting_evidence_ids, true), item.mutation_evidence_ids, true), ((_b = (_a = item.resolution) === null || _a === void 0 ? void 0 : _a.evidence_ids) !== null && _b !== void 0 ? _b : []), true);
    })), true).sort(ascii);
};
var bundleDigest = function (bundle) {
    return (0, node_crypto_1.createHash)("sha256").update((0, evidenceBundle_js_1.serializeEvidenceBundle)(bundle)).digest("hex");
};
var same = function (left, right) {
    return left.length === right.length &&
        left.every(function (value, index) { return value === right[index]; });
};
var isPrefix = function (shorter, longer) {
    return shorter.length < longer.length &&
        shorter.every(function (value, index) { return value === longer[index]; });
};
var ascii = function (left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
};
var compareChanges = function (left, right) {
    var _a, _b, _c, _d;
    return ascii([
        left.entity,
        left.key,
        left.classification,
        (_a = left.left_digest) !== null && _a !== void 0 ? _a : "",
        (_b = left.right_digest) !== null && _b !== void 0 ? _b : "",
    ].join("\u0000"), [
        right.entity,
        right.key,
        right.classification,
        (_c = right.left_digest) !== null && _c !== void 0 ? _c : "",
        (_d = right.right_digest) !== null && _d !== void 0 ? _d : "",
    ].join("\u0000"));
};
