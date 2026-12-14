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
exports.validateArtifactInventorySubject = exports.parseArtifactInventoryResult = exports.parseArtifactInspectionInventoryResult = exports.parseArtifactInventoryEvidence = exports.hasCompleteInventoryCoverage = void 0;
var artifactGraph_js_1 = require("./artifactGraph.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var comparisonSemantics_js_1 = require("./comparisonSemantics.js");
var artifactIdentity_js_1 = require("./artifactIdentity.js");
var evidence_js_1 = require("./evidence.js");
var artifactInspection_js_1 = require("./artifactInspection.js");
/** Whether all graph members are present and the producer reports full coverage. */
var hasCompleteInventoryCoverage = function (inventory, requiredScope) {
    return inventory.complete &&
        inventory.coverage.scope === requiredScope &&
        inventory.coverage.status === "complete";
};
exports.hasCompleteInventoryCoverage = hasCompleteInventoryCoverage;
/** Parse, merge, and verify inventory Evidence pages. */
var parseArtifactInventoryEvidence = function (input) {
    var evidence = (Array.isArray(input) ? input : [input]).map(evidence_js_1.parseEvidence);
    var pages = evidence.flatMap(function (carrier) {
        if (carrier.operation === "inventory_artifact")
            return [parseInventoryEvidencePage(carrier)];
        if (carrier.operation !== "inspect_artifact")
            throw new TypeError("Artifact comparison requires inspect_artifact Evidence");
        return parseInspectionInventoryPayload(carrier.normalized_result, carrier.subject).pages;
    });
    return {
        evidence: evidence,
        inventory: assembleInventoryResults(pages),
    };
};
exports.parseArtifactInventoryEvidence = parseArtifactInventoryEvidence;
/** Parse and authenticate an already-owned inspection payload and its pages. */
var parseArtifactInspectionInventoryResult = function (input, subject) {
    var parsed = parseInspectionInventoryPayload(input, subject);
    return {
        inspection: parsed.inspection,
        inventory: assembleInventoryResults(parsed.pages),
        evidenceIds: parsed.evidenceIds,
    };
};
exports.parseArtifactInspectionInventoryResult = parseArtifactInspectionInventoryResult;
/** Shared owner boundary for full Evidence and already-authenticated parents. */
var parseInspectionInventoryPayload = function (input, subject) {
    var _a;
    var inspection = artifactInspection_js_1.artifactInspectionResultSchema.parse(input);
    if (inspection.coverage.substeps_completed !== inspection.substeps.length)
        throw new TypeError("Artifact inspection substep count does not match its coverage declaration");
    var substeps = inspection.substeps.map(function (step) {
        var evidence = (0, evidence_js_1.parseEvidence)(step.evidence);
        if (step.evidence_id !== evidence.evidence_id)
            throw new TypeError("Artifact inspection substep evidence ID does not match nested Evidence");
        return {
            evidenceId: evidence.evidence_id,
            page: parseInventoryEvidencePage(evidence),
        };
    });
    var firstPage = (_a = substeps[0]) === null || _a === void 0 ? void 0 : _a.page;
    if (firstPage === undefined)
        throw new TypeError("Artifact inspection requires inventory substeps");
    validateInspectionSubject(subject, inspection, firstPage.manifest);
    return {
        inspection: inspection,
        pages: substeps.map(function (_a) {
            var page = _a.page;
            return page;
        }),
        evidenceIds: substeps.map(function (_a) {
            var evidenceId = _a.evidenceId;
            return evidenceId;
        }),
    };
};
/** Ensure the inspection declaration and carrier identify its inventory. */
var validateInspectionSubject = function (subject, inspection, manifest) {
    if (inspection.subject.manifest_id !== manifest.manifest_id ||
        inspection.subject.root_artifact_id !== manifest.root_artifact_id ||
        inspection.subject.root_sha256 !== manifest.root_sha256 ||
        inspection.subject.root_format !== manifest.root_format)
        throw new TypeError("Artifact inspection subject does not match its inventory manifest");
    if (subject === null ||
        subject.digest.sha256 !== manifest.root_sha256 ||
        subject.format !== manifest.root_format)
        throw new TypeError("Artifact inspection Evidence subject does not match its root manifest");
};
/** Validate one already authenticated parent payload with the same graph proofs. */
var parseArtifactInventoryResult = function (input, subject) {
    return assembleInventoryResults([parseInventoryPage(input, subject)]);
};
exports.parseArtifactInventoryResult = parseArtifactInventoryResult;
/** Parse one already authenticated inventory result into its validated facts. */
var parseInventoryPage = function (input, subject) {
    var inventory = artifactGraph_js_1.artifactInventoryResultSchema.parse(input);
    (0, exports.validateArtifactInventorySubject)(subject, inventory.manifest);
    validateInventoryPage(inventory);
    return inventory;
};
/** Parse one authenticated inventory carrier into its validated owner facts. */
var parseInventoryEvidencePage = function (evidence) {
    if (evidence.operation !== "inventory_artifact")
        throw new TypeError("Artifact inventory page must be inventory_artifact Evidence");
    return parseInventoryPage(evidence.normalized_result, evidence.subject);
};
/** Both inventory carriers require the same authenticated root identity. */
var validateArtifactInventorySubject = function (subject, manifest) {
    if (subject === null ||
        subject.digest.sha256 !== manifest.root_sha256 ||
        subject.format !== manifest.root_format)
        throw new TypeError("Artifact inventory Evidence subject does not match its root digest");
};
exports.validateArtifactInventorySubject = validateArtifactInventorySubject;
var validateInventoryPage = function (inventory) {
    assertUnique(inventory.nodes.map(function (_a) {
        var id = _a.artifact_id;
        return id;
    }), "node ID");
    assertUnique(inventory.occurrences.map(function (_a) {
        var id = _a.occurrence_id;
        return id;
    }), "occurrence ID");
    assertUnique(inventory.edges.map(function (_a) {
        var id = _a.edge_id;
        return id;
    }), "edge ID");
    for (var _i = 0, _a = inventory.nodes; _i < _a.length; _i++) {
        var node = _a[_i];
        if (node.artifact_id !== (0, artifactIdentity_js_1.artifactIdForContent)(node.sha256))
            throw new TypeError("Artifact node ID is not content-addressed");
    }
};
var assembleInventoryResults = function (pages) {
    var first = pages[0];
    if (first === undefined)
        throw new TypeError("Artifact inventory requires Evidence pages");
    var manifestJson = (0, comparisonSemantics_js_1.canonicalJson)(first.manifest, "Artifact inventory");
    var coverageJson = (0, comparisonSemantics_js_1.canonicalJson)(first.coverage, "Artifact inventory coverage");
    var nodes = new Map();
    var occurrences = new Map();
    var edges = new Map();
    for (var _i = 0, pages_1 = pages; _i < pages_1.length; _i++) {
        var page = pages_1[_i];
        if ((0, comparisonSemantics_js_1.canonicalJson)(page.manifest, "Artifact inventory") !== manifestJson)
            throw new TypeError("Artifact inventory pages do not share one manifest");
        if ((0, comparisonSemantics_js_1.canonicalJson)(page.coverage, "Artifact inventory coverage") !==
            coverageJson)
            throw new TypeError("Artifact inventory pages do not share one coverage declaration");
        if ((0, comparisonSemantics_js_1.canonicalJson)(page.integrity_contradictions, "Artifact inventory") !==
            (0, comparisonSemantics_js_1.canonicalJson)(first.integrity_contradictions, "Artifact inventory"))
            throw new TypeError("Artifact inventory pages do not share integrity contradictions");
        for (var _a = 0, _b = page.nodes; _a < _b.length; _a++) {
            var node = _b[_a];
            mergeExact(nodes, node.artifact_id, node, "node");
        }
        for (var _c = 0, _d = page.occurrences; _c < _d.length; _c++) {
            var occurrence = _d[_c];
            mergeExact(occurrences, occurrence.occurrence_id, occurrence, "occurrence");
        }
        for (var _e = 0, _f = page.edges; _e < _f.length; _e++) {
            var edge = _f[_e];
            mergeExact(edges, edge.edge_id, edge, "edge");
        }
    }
    var inventory = orderedInventory(first, pages, {
        nodes: nodes,
        occurrences: occurrences,
        edges: edges,
    });
    if (inventory.complete)
        validateCompleteInventory(inventory);
    return inventory;
};
var orderedInventory = function (first, pages, values) {
    var nodes = __spreadArray([], values.nodes.values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.artifact_id, right.artifact_id);
    });
    var occurrences = orderOccurrences(first.manifest.root_artifact_id, __spreadArray([], values.occurrences.values(), true));
    var edges = __spreadArray([], values.edges.values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.edge_id, right.edge_id);
    });
    var limitations = __spreadArray([], new Set(pages.flatMap(function (inventory) { return inventory.limitations; })), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
    return {
        manifest: first.manifest,
        nodes: nodes,
        occurrences: occurrences,
        edges: edges,
        integrityContradictions: first.integrity_contradictions,
        limitations: limitations,
        coverage: first.coverage,
        complete: nodes.length === first.manifest.node_count &&
            occurrences.length === first.manifest.occurrence_count &&
            edges.length === first.manifest.edge_count,
    };
};
var orderOccurrences = function (rootArtifactId, occurrences) {
    var groups = new Map();
    for (var _i = 0, occurrences_1 = occurrences; _i < occurrences_1.length; _i++) {
        var occurrence = occurrences_1[_i];
        var group = groups.get(occurrence.logical_path);
        if (group === undefined)
            groups.set(occurrence.logical_path, [occurrence]);
        else
            group.push(occurrence);
    }
    return __spreadArray([], groups, true).sort(function (_a, _b) {
        var left = _a[0];
        var right = _b[0];
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
    })
        .flatMap(function (_a) {
        var path = _a[0], group = _a[1];
        if (group.length < 2)
            return group;
        var ordinalById = new Map();
        var first = group[0];
        if (first === undefined)
            throw new TypeError("Duplicate occurrence group is empty");
        for (var ordinal = 0; ordinal < group.length; ordinal++) {
            ordinalById.set((0, artifactIdentity_js_1.occurrenceIdForLocation)(__assign({ rootArtifactId: rootArtifactId, logicalPath: path, entryKind: first.entry_kind }, (ordinal === 0 ? {} : { duplicateOrdinal: ordinal }))), ordinal);
        }
        return group.sort(function (left, right) {
            var _a, _b;
            return ((_a = ordinalById.get(left.occurrence_id)) !== null && _a !== void 0 ? _a : Number.MAX_SAFE_INTEGER) -
                ((_b = ordinalById.get(right.occurrence_id)) !== null && _b !== void 0 ? _b : Number.MAX_SAFE_INTEGER) ||
                (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.occurrence_id, right.occurrence_id);
        });
    });
};
var validateCompleteInventory = function (inventory) {
    var _a;
    var nodeIds = new Set(inventory.nodes.map(function (_a) {
        var id = _a.artifact_id;
        return id;
    }));
    var occurrenceIds = new Set(inventory.occurrences.map(function (_a) {
        var id = _a.occurrence_id;
        return id;
    }));
    var rootNode = inventory.nodes.find(function (_a) {
        var id = _a.artifact_id;
        return id === inventory.manifest.root_artifact_id;
    });
    if ((rootNode === null || rootNode === void 0 ? void 0 : rootNode.sha256) !== inventory.manifest.root_sha256)
        throw new TypeError("Artifact root node does not match its manifest digest");
    var rootOccurrence = inventory.occurrences.find(function (_a) {
        var logical_path = _a.logical_path;
        return logical_path === ".";
    });
    if ((rootOccurrence === null || rootOccurrence === void 0 ? void 0 : rootOccurrence.artifact_id) !== inventory.manifest.root_artifact_id ||
        rootOccurrence.artifact_format !== inventory.manifest.root_format)
        throw new TypeError("Artifact root occurrence does not match its manifest representation");
    var duplicateOrdinalByPath = new Map();
    for (var _i = 0, _b = inventory.occurrences; _i < _b.length; _i++) {
        var occurrence = _b[_i];
        var ordinal = (_a = duplicateOrdinalByPath.get(occurrence.logical_path)) !== null && _a !== void 0 ? _a : 0;
        duplicateOrdinalByPath.set(occurrence.logical_path, ordinal + 1);
        validateOccurrence(occurrence, inventory, nodeIds, occurrenceIds, ordinal);
    }
    var occurrencesById = new Map(inventory.occurrences.map(function (occurrence) { return [
        occurrence.occurrence_id,
        occurrence,
    ]; }));
    for (var _c = 0, _d = inventory.edges; _c < _d.length; _c++) {
        var edge = _d[_c];
        validateEdge(edge, nodeIds, occurrencesById);
    }
    for (var _e = 0, _f = inventory.integrityContradictions; _e < _f.length; _e++) {
        var contradiction = _f[_e];
        if (!nodeIds.has(contradiction.parent_artifact_id) ||
            !occurrenceIds.has(contradiction.occurrence_id))
            throw new TypeError("Integrity contradiction references a missing graph member");
        var expectedId = (0, artifactIdentity_js_1.artifactContradictionId)({
            rootArtifactId: inventory.manifest.root_artifact_id,
            logicalPath: contradiction.logical_path,
            declaredSha256: contradiction.declared_sha256,
            observedSha256: contradiction.observed_sha256,
        });
        if (contradiction.contradiction_id !== expectedId)
            throw new TypeError("Integrity contradiction ID does not match its identity");
    }
    var graphSha256 = (0, artifactIdentity_js_1.artifactGraphDigest)({
        nodes: inventory.nodes,
        occurrences: inventory.occurrences,
        edges: inventory.edges,
        contradictions: inventory.integrityContradictions,
    });
    if (graphSha256 !== inventory.manifest.graph_sha256)
        throw new TypeError("Artifact graph commitment does not match its members");
    var manifestId = (0, artifactIdentity_js_1.artifactManifestId)(inventory.manifest.root_artifact_id, graphSha256);
    if (manifestId !== inventory.manifest.manifest_id)
        throw new TypeError("Artifact manifest ID does not match its commitment");
};
var validateOccurrence = function (occurrence, inventory, nodeIds, occurrenceIds, duplicateOrdinal) {
    if (occurrence.artifact_id !== null && !nodeIds.has(occurrence.artifact_id))
        throw new TypeError("Artifact occurrence references a missing node");
    if (occurrence.parent_occurrence_id !== null &&
        !occurrenceIds.has(occurrence.parent_occurrence_id))
        throw new TypeError("Artifact occurrence references a missing parent");
    var expectedId = (0, artifactIdentity_js_1.occurrenceIdForLocation)(__assign({ rootArtifactId: inventory.manifest.root_artifact_id, logicalPath: occurrence.logical_path, entryKind: occurrence.entry_kind }, (duplicateOrdinal === 0 ? {} : { duplicateOrdinal: duplicateOrdinal })));
    if (occurrence.occurrence_id !== expectedId)
        throw new TypeError("Artifact occurrence ID does not match its identity");
};
var validateEdge = function (edge, nodeIds, occurrences) {
    var occurrence = occurrences.get(edge.occurrence_id);
    if (!nodeIds.has(edge.parent_artifact_id) ||
        (occurrence === null || occurrence === void 0 ? void 0 : occurrence.artifact_id) === null ||
        occurrence === undefined ||
        !nodeIds.has(occurrence.artifact_id))
        throw new TypeError("Artifact edge references a missing graph member");
    if (edge.edge_id !== (0, artifactIdentity_js_1.artifactEdgeId)(edge, occurrence))
        throw new TypeError("Artifact edge ID does not match its identity");
};
var mergeExact = function (output, key, value, label) {
    var previous = output.get(key);
    if (previous !== undefined &&
        (0, comparisonSemantics_js_1.canonicalJson)(previous, "Artifact inventory") !==
            (0, comparisonSemantics_js_1.canonicalJson)(value, "Artifact inventory"))
        throw new TypeError("Artifact inventory has conflicting ".concat(label, " pages"));
    output.set(key, value);
};
var assertUnique = function (values, label) {
    if (new Set(values).size !== values.length)
        throw new TypeError("Artifact inventory contains a duplicate ".concat(label));
};
