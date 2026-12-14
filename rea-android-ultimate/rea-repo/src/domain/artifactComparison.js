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
exports.compareArtifacts = exports.artifactComparisonResultSchema = exports.artifactComparisonInputSchema = void 0;
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var zod_1 = require("zod");
var evidence_js_1 = require("./evidence.js");
var artifactInventoryEvidence_js_1 = require("./artifactInventoryEvidence.js");
var digests_js_1 = require("./../domain/digests.js");
var comparisonSemantics_js_1 = require("./comparisonSemantics.js");
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
var comparisonStatusSchema = zod_1.z.enum([
    "unchanged",
    "added",
    "removed",
    "changed",
    "truncated",
    "unknown",
    "contradiction",
]);
var changeKindSchema = zod_1.z.enum([
    "added",
    "removed",
    "changed",
    "unknown",
    "contradiction",
]);
var comparisonDimensionSchema = zod_1.z.enum([
    "content",
    "kind",
    "format",
    "size",
    "executable",
    "relations",
    "metadata",
    "availability",
    "integrity",
]);
/** Strict Evidence-backed input for deterministic artifact comparison. */
exports.artifactComparisonInputSchema = zod_1.z.strictObject({
    left: evidence_js_1.evidenceSchema,
    right: evidence_js_1.evidenceSchema,
});
/** One path-classified artifact change with citations to both observations. */
var artifactChangeSchema = zod_1.z.object({
    classification: changeKindSchema,
    logical_path: zod_1.z.string().min(1),
    dimensions: zod_1.z.array(comparisonDimensionSchema).min(1),
    left_occurrence_id: zod_1.z
        .string()
        .regex(/^occ_[a-f0-9]{64}$/u)
        .nullable(),
    right_occurrence_id: zod_1.z
        .string()
        .regex(/^occ_[a-f0-9]{64}$/u)
        .nullable(),
    left_artifact_id: zod_1.z
        .string()
        .regex(/^art_[a-f0-9]{64}$/u)
        .nullable(),
    right_artifact_id: zod_1.z
        .string()
        .regex(/^art_[a-f0-9]{64}$/u)
        .nullable(),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
});
/** Deterministic artifact comparison with every change returned inline. */
exports.artifactComparisonResultSchema = zod_1.z.object({
    status: comparisonStatusSchema,
    left_manifest_id: (0, digests_js_1.prefixedDigestSchema)("agm"),
    right_manifest_id: (0, digests_js_1.prefixedDigestSchema)("agm"),
    summary: zod_1.z.object({
        unchanged: zod_1.z.number().int().min(0),
        added: zod_1.z.number().int().min(0),
        removed: zod_1.z.number().int().min(0),
        changed: zod_1.z.number().int().min(0),
        unknown: zod_1.z.number().int().min(0),
        contradiction: zod_1.z.number().int().min(0).default(0),
    }),
    changes: zod_1.z.array(artifactChangeSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Compare complete inventory evidence without treating missing evidence as equality. */
var compareArtifacts = function (leftEvidence, rightEvidence) {
    var left = (0, artifactInventoryEvidence_js_1.parseArtifactInventoryEvidence)(leftEvidence);
    var right = (0, artifactInventoryEvidence_js_1.parseArtifactInventoryEvidence)(rightEvidence);
    var leftComplete = left.inventory.complete;
    var rightComplete = right.inventory.complete;
    var sameScope = left.inventory.coverage.scope === right.inventory.coverage.scope;
    var rootCoverageComplete = sameScope &&
        left.inventory.complete &&
        right.inventory.complete &&
        left.inventory.coverage.status === "complete" &&
        right.inventory.coverage.status === "complete";
    var entryCoverageComplete = rootCoverageComplete &&
        left.inventory.coverage.scope === "container-entries";
    var leftCovered = sameScope &&
        (0, artifactInventoryEvidence_js_1.hasCompleteInventoryCoverage)(left.inventory, left.inventory.coverage.scope);
    var rightCovered = sameScope &&
        (0, artifactInventoryEvidence_js_1.hasCompleteInventoryCoverage)(right.inventory, right.inventory.coverage.scope);
    var fullyCovered = leftCovered &&
        rightCovered &&
        (entryCoverageComplete ||
            (rootCoverageComplete &&
                left.inventory.manifest.occurrence_count === 1 &&
                right.inventory.manifest.occurrence_count === 1));
    var leftOccurrencesByPath = occurrencesByPath(left.inventory.occurrences);
    var rightOccurrencesByPath = occurrencesByPath(right.inventory.occurrences);
    var comparison = compareOccurrences(left.inventory, right.inventory, leftOccurrencesByPath, rightOccurrencesByPath, __spreadArray(__spreadArray([], left.evidence.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    }), true), right.evidence.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    }), true), { root: rootCoverageComplete, entries: entryCoverageComplete });
    var changes = comparison.changes;
    var limitations = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], left.inventory.limitations.map(function (item) { return "Left: ".concat(item); }), true), right.inventory.limitations.map(function (item) { return "Right: ".concat(item); }), true), (leftComplete ? [] : ["Left artifact inventory is incomplete."]), true), (rightComplete ? [] : ["Right artifact inventory is incomplete."]), true), (sameScope ? [] : ["Artifact inventory scopes differ."]), true), (sameScope &&
        left.inventory.coverage.scope === "root" &&
        (left.inventory.manifest.occurrence_count > 1 ||
            right.inventory.manifest.occurrence_count > 1)
        ? ["Container entry coverage is unavailable for child paths."]
        : []), true), (left.inventory.coverage.status === "complete"
        ? []
        : ["Left artifact inventory traversal coverage is unknown."]), true), (right.inventory.coverage.status === "complete"
        ? []
        : ["Right artifact inventory traversal coverage is unknown."]), true), (comparison.hasAmbiguousDuplicatePaths
        ? [
            "Duplicate logical paths cannot be paired across inventories; comparisons for those paths are unknown.",
        ]
        : []), true);
    applyRootHashChange(left.inventory, right.inventory, changes, __spreadArray(__spreadArray([], left.evidence.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    }), true), right.evidence.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    }), true));
    var summary = summarize(left.inventory, right.inventory, changes, fullyCovered);
    return exports.artifactComparisonResultSchema.parse({
        status: !leftComplete || !rightComplete
            ? "truncated"
            : changes.some(function (_a) {
                var classification = _a.classification;
                return classification === "contradiction";
            })
                ? "contradiction"
                : !fullyCovered
                    ? "unknown"
                    : changes.some(function (_a) {
                        var classification = _a.classification;
                        return classification === "unknown";
                    })
                        ? "unknown"
                        : changes.length === 0
                            ? "unchanged"
                            : "changed",
        left_manifest_id: left.inventory.manifest.manifest_id,
        right_manifest_id: right.inventory.manifest.manifest_id,
        summary: summary,
        changes: changes,
        limitations: __spreadArray([], new Set(limitations), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
    });
};
exports.compareArtifacts = compareArtifacts;
var compareOccurrences = function (left, right, leftByPath, rightByPath, evidenceLinks, coverage) {
    var _a, _b, _c, _d;
    var leftNodes = new Map(left.nodes.map(function (item) { return [item.artifact_id, item]; }));
    var rightNodes = new Map(right.nodes.map(function (item) { return [item.artifact_id, item]; }));
    var leftRelations = relationsByPath(left);
    var rightRelations = relationsByPath(right);
    var paths = __spreadArray([], new Set(__spreadArray(__spreadArray([], leftByPath.keys(), true), rightByPath.keys(), true)), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
    var output = [];
    var hasAmbiguousDuplicatePaths = false;
    for (var _i = 0, paths_1 = paths; _i < paths_1.length; _i++) {
        var path = paths_1[_i];
        var leftMatches = (_a = leftByPath.get(path)) !== null && _a !== void 0 ? _a : [];
        var rightMatches = (_b = rightByPath.get(path)) !== null && _b !== void 0 ? _b : [];
        if (leftMatches.length > 1 || rightMatches.length > 1) {
            hasAmbiguousDuplicatePaths = true;
            output.push({
                logical_path: path,
                classification: "unknown",
                dimensions: ["availability"],
                left_occurrence_id: null,
                right_occurrence_id: null,
                left_artifact_id: null,
                right_artifact_id: null,
                evidence_links: __spreadArray([], evidenceLinks, true),
            });
            continue;
        }
        var leftOccurrence = leftMatches[0];
        var rightOccurrence = rightMatches[0];
        var change = classifyPath({
            path: path,
            leftOccurrence: leftOccurrence,
            rightOccurrence: rightOccurrence,
            leftNode: nodeFor(leftOccurrence, leftNodes),
            rightNode: nodeFor(rightOccurrence, rightNodes),
            leftRelations: (_c = leftRelations.get(path)) !== null && _c !== void 0 ? _c : [],
            rightRelations: (_d = rightRelations.get(path)) !== null && _d !== void 0 ? _d : [],
            rootCovered: coverage.root,
            entriesCovered: coverage.entries,
            evidenceLinks: evidenceLinks,
        });
        if (change !== null)
            output.push(change);
    }
    return { changes: output, hasAmbiguousDuplicatePaths: hasAmbiguousDuplicatePaths };
};
var occurrencesByPath = function (occurrences) {
    var output = new Map();
    for (var _i = 0, occurrences_1 = occurrences; _i < occurrences_1.length; _i++) {
        var occurrence = occurrences_1[_i];
        var matches = output.get(occurrence.logical_path);
        if (matches === undefined)
            output.set(occurrence.logical_path, [occurrence]);
        else
            matches.push(occurrence);
    }
    return output;
};
var buildArtifactChangeBase = function (input) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    return ({
        logical_path: input.path,
        left_occurrence_id: (_b = (_a = input.leftOccurrence) === null || _a === void 0 ? void 0 : _a.occurrence_id) !== null && _b !== void 0 ? _b : null,
        right_occurrence_id: (_d = (_c = input.rightOccurrence) === null || _c === void 0 ? void 0 : _c.occurrence_id) !== null && _d !== void 0 ? _d : null,
        left_artifact_id: (_f = (_e = input.leftOccurrence) === null || _e === void 0 ? void 0 : _e.artifact_id) !== null && _f !== void 0 ? _f : null,
        right_artifact_id: (_h = (_g = input.rightOccurrence) === null || _g === void 0 ? void 0 : _g.artifact_id) !== null && _h !== void 0 ? _h : null,
        evidence_links: __spreadArray([], input.evidenceLinks, true),
    });
};
var classifyPresence = function (input) {
    var covered = input.path === "." ? input.rootCovered : input.entriesCovered;
    if (input.leftOccurrence === undefined)
        return __assign(__assign({}, buildArtifactChangeBase(input)), { classification: covered ? "added" : "unknown", dimensions: [covered ? "content" : "availability"] });
    if (input.rightOccurrence === undefined)
        return __assign(__assign({}, buildArtifactChangeBase(input)), { classification: covered ? "removed" : "unknown", dimensions: [covered ? "content" : "availability"] });
    return null;
};
var classifyIntegrity = function (input, base) {
    var _a, _b;
    if (((_a = input.leftOccurrence) === null || _a === void 0 ? void 0 : _a.hash_status) === "mismatched" ||
        ((_b = input.rightOccurrence) === null || _b === void 0 ? void 0 : _b.hash_status) === "mismatched")
        return __assign(__assign({}, base), { classification: "contradiction", dimensions: ["integrity"] });
    return null;
};
var classifyAvailability = function (input, base) {
    var _a, _b;
    if (((_a = input.leftOccurrence) === null || _a === void 0 ? void 0 : _a.hash_status) !== "verified" ||
        ((_b = input.rightOccurrence) === null || _b === void 0 ? void 0 : _b.hash_status) !== "verified" ||
        input.leftNode === undefined ||
        input.rightNode === undefined)
        return __assign(__assign({}, base), { classification: "unknown", dimensions: ["availability"] });
    return null;
};
var classifyPath = function (input) {
    var presence = classifyPresence(input);
    if (presence !== null)
        return presence;
    var base = buildArtifactChangeBase(input);
    var integrity = classifyIntegrity(input, base);
    if (integrity !== null)
        return integrity;
    var availability = classifyAvailability(input, base);
    if (availability !== null)
        return availability;
    var dimensions = changedDimensions(input);
    return dimensions.length === 0
        ? null
        : __assign(__assign({}, base), { classification: "changed", dimensions: dimensions });
};
var changedDimensions = function (input) {
    var _a, _b, _c, _d, _e, _f;
    var left = input.leftNode;
    var right = input.rightNode;
    if (left === undefined || right === undefined)
        return ["availability"];
    var checks = [
        ["content", left.sha256 !== right.sha256],
        [
            "kind",
            ((_a = input.leftOccurrence) === null || _a === void 0 ? void 0 : _a.artifact_kind) !==
                ((_b = input.rightOccurrence) === null || _b === void 0 ? void 0 : _b.artifact_kind),
        ],
        [
            "format",
            left.format !== right.format ||
                ((_c = input.leftOccurrence) === null || _c === void 0 ? void 0 : _c.artifact_format) !==
                    ((_d = input.rightOccurrence) === null || _d === void 0 ? void 0 : _d.artifact_format),
        ],
        ["size", left.size !== right.size],
        [
            "executable",
            ((_e = input.leftOccurrence) === null || _e === void 0 ? void 0 : _e.executable) !== ((_f = input.rightOccurrence) === null || _f === void 0 ? void 0 : _f.executable),
        ],
        [
            "relations",
            JSON.stringify(input.leftRelations) !==
                JSON.stringify(input.rightRelations),
        ],
        ["metadata", metadataChanged(input, left, right)],
    ];
    return checks
        .filter(function (_a) {
        var changed = _a[1];
        return changed;
    })
        .map(function (_a) {
        var dimension = _a[0];
        return dimension;
    });
};
var metadataChanged = function (input, left, right) {
    var _a, _b, _c, _d, _e, _f;
    return left.media_type !== right.media_type ||
        left.architecture !== right.architecture ||
        left.content_state !== right.content_state ||
        ((_a = input.leftOccurrence) === null || _a === void 0 ? void 0 : _a.entry_kind) !== ((_b = input.rightOccurrence) === null || _b === void 0 ? void 0 : _b.entry_kind) ||
        ((_c = input.leftOccurrence) === null || _c === void 0 ? void 0 : _c.encrypted) !== ((_d = input.rightOccurrence) === null || _d === void 0 ? void 0 : _d.encrypted) ||
        JSON.stringify(left.limitations) !== JSON.stringify(right.limitations) ||
        JSON.stringify((_e = input.leftOccurrence) === null || _e === void 0 ? void 0 : _e.limitations) !==
            JSON.stringify((_f = input.rightOccurrence) === null || _f === void 0 ? void 0 : _f.limitations);
};
var nodeFor = function (occurrence, nodes) {
    return (occurrence === null || occurrence === void 0 ? void 0 : occurrence.artifact_id) === null || (occurrence === null || occurrence === void 0 ? void 0 : occurrence.artifact_id) === undefined
        ? undefined
        : nodes.get(occurrence.artifact_id);
};
var relationsByPath = function (inventory) {
    var _a, _b;
    var output = new Map();
    var occurrences = new Map(inventory.occurrences.map(function (item) { return [item.occurrence_id, item]; }));
    for (var _i = 0, _c = inventory.edges; _i < _c.length; _i++) {
        var edge = _c[_i];
        var occurrence = occurrences.get(edge.occurrence_id);
        // An incomplete inventory can omit the occurrence that names the child.
        if ((occurrence === null || occurrence === void 0 ? void 0 : occurrence.artifact_id) === null || occurrence === undefined)
            continue;
        var path = occurrence.logical_path;
        var values = output.get(path);
        var projection = {
            parent_logical_path: occurrence.parent_occurrence_id === null
                ? null
                : ((_b = (_a = occurrences.get(occurrence.parent_occurrence_id)) === null || _a === void 0 ? void 0 : _a.logical_path) !== null && _b !== void 0 ? _b : null),
            child_artifact_id: occurrence.artifact_id,
            relation: edge.relation,
            logical_path: occurrence.logical_path,
            producer: edge.producer,
        };
        if (values === undefined)
            output.set(path, [projection]);
        else
            values.push(projection);
    }
    for (var _d = 0, _e = output.values(); _d < _e.length; _d++) {
        var values = _e[_d];
        values.sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, comparisonSemantics_js_1.canonicalJson)(left), (0, comparisonSemantics_js_1.canonicalJson)(right));
        });
    }
    return output;
};
var summarize = function (left, right, changes, covered) {
    var counts = {
        added: 0,
        removed: 0,
        changed: 0,
        unknown: 0,
        contradiction: 0,
    };
    for (var _i = 0, changes_1 = changes; _i < changes_1.length; _i++) {
        var change = changes_1[_i];
        counts[change.classification] += 1;
    }
    // Change rows are keyed by logical path, and one unknown row for a duplicate
    // path stands for every left occurrence on it. Only occurrences on paths
    // without a left-side change are affirmatively unchanged.
    var changedPaths = new Set(changes
        .filter(function (_a) {
        var classification = _a.classification;
        return classification !== "added";
    })
        .map(function (_a) {
        var path = _a.logical_path;
        return path;
    }));
    return __assign(__assign({ unchanged: covered
            ? left.occurrences.filter(function (_a) {
                var path = _a.logical_path;
                return !changedPaths.has(path);
            }).length
            : 0 }, counts), { unknown: covered
            ? counts.unknown
            : Math.max(counts.unknown, Math.max(left.manifest.occurrence_count, right.manifest.occurrence_count) -
                counts.added -
                counts.removed -
                counts.changed -
                counts.contradiction) });
};
// Differing manifest root digests prove a root content change even when node
// details are unavailable. Fold that fact into an existing root row so one
// logical path keeps one classification.
var applyRootHashChange = function (left, right, changes, evidenceLinks) {
    var _a, _b, _c, _d;
    if (left.manifest.root_sha256 === right.manifest.root_sha256)
        return;
    var index = changes.findIndex(function (change) { return change.logical_path === "."; });
    var existing = changes[index];
    if (existing !== undefined) {
        if (existing.dimensions.includes("content") ||
            (existing.classification !== "unknown" &&
                existing.classification !== "changed"))
            return;
        changes[index] = __assign(__assign({}, existing), { classification: "changed", dimensions: comparisonDimensionSchema.options.filter(function (dimension) {
                return dimension === "content" || existing.dimensions.includes(dimension);
            }), evidence_links: __spreadArray([], new Set(__spreadArray(__spreadArray([], existing.evidence_links, true), evidenceLinks, true)), true) });
        return;
    }
    var leftRoot = left.occurrences.find(function (occurrence) { return occurrence.logical_path === "."; });
    var rightRoot = right.occurrences.find(function (occurrence) { return occurrence.logical_path === "."; });
    changes.push({
        classification: "changed",
        logical_path: ".",
        dimensions: ["content"],
        left_occurrence_id: (_a = leftRoot === null || leftRoot === void 0 ? void 0 : leftRoot.occurrence_id) !== null && _a !== void 0 ? _a : null,
        right_occurrence_id: (_b = rightRoot === null || rightRoot === void 0 ? void 0 : rightRoot.occurrence_id) !== null && _b !== void 0 ? _b : null,
        left_artifact_id: (_c = leftRoot === null || leftRoot === void 0 ? void 0 : leftRoot.artifact_id) !== null && _c !== void 0 ? _c : null,
        right_artifact_id: (_d = rightRoot === null || rightRoot === void 0 ? void 0 : rightRoot.artifact_id) !== null && _d !== void 0 ? _d : null,
        evidence_links: __spreadArray([], evidenceLinks, true),
    });
};
