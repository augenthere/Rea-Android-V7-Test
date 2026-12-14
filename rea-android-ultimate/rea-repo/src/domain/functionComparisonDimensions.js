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
exports.compareDimensions = void 0;
var comparisonSemantics_js_1 = require("./comparisonSemantics.js");
var diff_1 = require("diff");
var functionComparisonNormalization_js_1 = require("./functionComparisonNormalization.js");
var functionComparisonResults_js_1 = require("./functionComparisonResults.js");
var compareDimensions = function (left, right, context) {
    return [
        compareIdentity(left, right, context),
        compareText("pseudocode", left.dossier.pseudocode, right.dossier.pseudocode, context),
        compareText("assembly", left.dossier.assembly.join("\n"), right.dossier.assembly.join("\n"), context),
        compareComments(left, right, context),
        compareCalls(left, right, context),
        compareReferences(left, right, context),
        compareStringsAndNames(left, right, context),
        compareCfg(left, right, context),
    ].map(function (result) {
        var limitations = __spreadArray(__spreadArray([], facetLimitations(left, result.dimension).map(function (reason) { return "Left: ".concat(reason); }), true), facetLimitations(right, result.dimension).map(function (reason) { return "Right: ".concat(reason); }), true);
        return limitations.length === 0
            ? result
            : (0, functionComparisonResults_js_1.unresolvedDimension)({
                dimension: result.dimension,
                links: context.links,
                leftCount: null,
                rightCount: null,
                limitations: __spreadArray(__spreadArray([], result.limitations, true), limitations, true),
            });
    });
};
exports.compareDimensions = compareDimensions;
/** An empty undeclared facet is not evidence of observed absence. */
var facetLimitations = function (snapshot, dimension) {
    var dossier = snapshot.dossier;
    var fields = {
        identity: [],
        pseudocode: [["pseudocode", dossier.pseudocode.length]],
        assembly: [["assembly", dossier.assembly.length]],
        comments: [["comments", dossier.comments.length]],
        calls: [
            ["callers", dossier.callers.length],
            ["callees", dossier.callees.length],
        ],
        references: [
            [
                "references",
                dossier.incoming_references.length + dossier.outgoing_references.length,
            ],
        ],
        strings_names: [
            [
                "strings_names",
                dossier.referenced_strings.length + dossier.referenced_names.length,
            ],
        ],
        cfg: [["cfg", dossier.basic_blocks.length]],
    };
    return fields[dimension].flatMap(function (_a) {
        var _b;
        var field = _a[0], count = _a[1];
        var availability = (_b = dossier.facet_availability) === null || _b === void 0 ? void 0 : _b[field];
        if ((availability === null || availability === void 0 ? void 0 : availability.available) === false)
            return ["".concat(field, ": ").concat(availability.reason)];
        return availability === undefined && count === 0
            ? ["".concat(field, ": Provider did not declare coverage for this empty facet.")]
            : [];
    });
};
var compareText = function (dimension, left, right, context) {
    var limitations = __spreadArray([
        "Exact provider text is compared without address or generated-name normalization; layout-only differences do not establish a behavior change."
    ], (dimension === "assembly"
        ? [
            "Assembly is opaque provider text; relocation normalization is unavailable.",
        ]
        : []), true);
    if (context.providersDiffer)
        return (0, functionComparisonResults_js_1.unresolvedDimension)({
            dimension: dimension,
            links: context.links,
            leftCount: __spreadArray([], left, true).length,
            rightCount: __spreadArray([], right, true).length,
            limitations: __spreadArray(__spreadArray([], limitations, true), [
                "Exact text comparison requires one provider identity.",
            ], false),
        });
    var changes = (0, diff_1.diffLines)(left, right, {
        timeout: 100,
        maxEditLength: 10000,
    });
    if (changes === undefined)
        return (0, functionComparisonResults_js_1.unresolvedDimension)({
            dimension: dimension,
            links: context.links,
            leftCount: __spreadArray([], left, true).length,
            rightCount: __spreadArray([], right, true).length,
            limitations: __spreadArray(__spreadArray([], limitations, true), [
                "Bounded line diff exceeded its time or edit-distance limit.",
            ], false),
        });
    var delta = changes.reduce(function (summary, change) {
        var _a, _b;
        return ({
            added_lines: summary.added_lines + (change.added ? ((_a = change.count) !== null && _a !== void 0 ? _a : 0) : 0),
            removed_lines: summary.removed_lines + (change.removed ? ((_b = change.count) !== null && _b !== void 0 ? _b : 0) : 0),
            hunks: summary.hunks + (change.added || change.removed ? 1 : 0),
        });
    }, { added_lines: 0, removed_lines: 0, hunks: 0 });
    return (0, functionComparisonResults_js_1.dimensionResult)(__assign(__assign({ dimension: dimension, status: delta.hunks === 0 ? "unchanged" : "changed", left: left, right: right }, context), { leftCount: __spreadArray([], left, true).length, rightCount: __spreadArray([], right, true).length, textDelta: delta, limitations: limitations }));
};
var compareComments = function (left, right, context) {
    var leftValues = (0, functionComparisonNormalization_js_1.commentProjection)(left);
    var rightValues = (0, functionComparisonNormalization_js_1.commentProjection)(right);
    if (leftValues === null || rightValues === null)
        return (0, functionComparisonResults_js_1.unresolvedDimension)({
            dimension: "comments",
            links: context.links,
            leftCount: left.dossier.comments.length,
            rightCount: right.dossier.comments.length,
            limitations: [
                "Comment locations could not be normalized relative to the function.",
            ],
        });
    return compareValues("comments", leftValues, rightValues, context);
};
var compareStringsAndNames = function (left, right, context) {
    var complete = swiftLiteralCoverage(left) === swiftLiteralCoverage(right) &&
        swiftLiteralCoverage(left) !== "partial";
    // Facts both dossiers record decide a change before Swift literal coverage can.
    var leftValues = (0, functionComparisonNormalization_js_1.stringAndNameProjection)(left, complete);
    var rightValues = (0, functionComparisonNormalization_js_1.stringAndNameProjection)(right, complete);
    if (leftValues === null || rightValues === null)
        return (0, functionComparisonResults_js_1.unresolvedDimension)({
            dimension: "strings_names",
            links: context.links,
            leftCount: null,
            rightCount: null,
            limitations: [
                "Reference source locations could not be normalized to function offsets.",
            ],
        });
    var compared = compareValues("strings_names", leftValues, rightValues, context);
    if (complete || compared.status === "changed")
        return compared;
    // A retained literal differs only when the opposite dossier establishes its absence.
    if ((0, functionComparisonNormalization_js_1.swiftLiteralSitesConflict)(left, right)) {
        var leftAll = (0, functionComparisonNormalization_js_1.stringAndNameProjection)(left);
        var rightAll = (0, functionComparisonNormalization_js_1.stringAndNameProjection)(right);
        if (leftAll !== null && rightAll !== null)
            return compareValues("strings_names", leftAll, rightAll, context);
    }
    return (0, functionComparisonResults_js_1.unresolvedDimension)({
        dimension: "strings_names",
        links: context.links,
        leftCount: null,
        rightCount: null,
        limitations: [
            "Swift String literal coverage differs or is partial; referenced strings and names match, and complete coverage does not establish a differing literal.",
        ],
    });
};
var swiftLiteralCoverage = function (snapshot) {
    var _a;
    return ((_a = snapshot.dossier.swift_string_literal_omissions) !== null && _a !== void 0 ? _a : []).length > 0
        ? "partial"
        : snapshot.dossier.swift_string_literals === undefined
            ? "absent"
            : "complete";
};
var hasUnnamedEndpoint = function (snapshot) {
    return __spreadArray(__spreadArray([], snapshot.dossier.incoming_references, true), snapshot.dossier.outgoing_references, true).some(function (edge) { return edge.source_procedure === null || edge.target_procedure === null; });
};
var compareReferences = function (left, right, context) {
    var sameArtifact = left.subject.digest.sha256 === right.subject.digest.sha256;
    var leftProjection = (0, functionComparisonNormalization_js_1.referenceProjection)(left, sameArtifact);
    var rightProjection = (0, functionComparisonNormalization_js_1.referenceProjection)(right, sameArtifact);
    if (leftProjection.length === 0 && rightProjection.length === 0)
        return compareValues("references", leftProjection, rightProjection, context);
    if ((0, comparisonSemantics_js_1.canonicalJson)(leftProjection, "Function comparison") !==
        (0, comparisonSemantics_js_1.canonicalJson)(rightProjection, "Function comparison"))
        return (0, functionComparisonResults_js_1.dimensionResult)(__assign(__assign({ dimension: "references", status: "changed", left: leftProjection, right: rightProjection }, context), { leftCount: leftProjection.length, rightCount: rightProjection.length, textDelta: null, limitations: [
                "Reference endpoints differ independently of provider reference-kind metadata.",
            ] }));
    var leftKinds = (0, functionComparisonNormalization_js_1.referenceKindProjection)(left, sameArtifact);
    var rightKinds = (0, functionComparisonNormalization_js_1.referenceKindProjection)(right, sameArtifact);
    var kindsKnown = leftKinds !== null && rightKinds !== null;
    // Differing known edge kinds are a change whatever the endpoint identity.
    if (kindsKnown &&
        (0, comparisonSemantics_js_1.canonicalJson)(leftKinds, "Function comparison") !==
            (0, comparisonSemantics_js_1.canonicalJson)(rightKinds, "Function comparison"))
        return compareValues("references", leftKinds, rightKinds, context);
    // Equal projections with unknown endpoints do not establish equal targets.
    if (!sameArtifact && (hasUnnamedEndpoint(left) || hasUnnamedEndpoint(right)))
        return (0, functionComparisonResults_js_1.unresolvedDimension)({
            dimension: "references",
            links: context.links,
            leftCount: leftProjection.length,
            rightCount: rightProjection.length,
            limitations: [
                "Unnamed reference endpoints have no stable identity across different artifacts, so equal named endpoints do not establish equal references.",
            ],
        });
    if (kindsKnown)
        return compareValues("references", leftKinds, rightKinds, context);
    return (0, functionComparisonResults_js_1.unresolvedDimension)({
        dimension: "references",
        links: context.links,
        leftCount: leftProjection.length,
        rightCount: rightProjection.length,
        limitations: [
            "At least one provider did not expose reference kinds, so equal endpoints do not prove equal edge semantics.",
        ],
    });
};
var compareIdentity = function (left, right, context) {
    if ((0, functionComparisonNormalization_js_1.isAutoName)(left.dossier.procedure.name) ||
        (0, functionComparisonNormalization_js_1.isAutoName)(right.dossier.procedure.name))
        return (0, functionComparisonResults_js_1.unresolvedDimension)({
            dimension: "identity",
            links: context.links,
            leftCount: null,
            rightCount: null,
            limitations: [
                "Address-derived function names are not stable cross-version identity.",
            ],
        });
    return compareValues("identity", (0, functionComparisonNormalization_js_1.identityProjection)(left), (0, functionComparisonNormalization_js_1.identityProjection)(right), context);
};
var compareCalls = function (left, right, context) {
    var leftValues = callProjection(left);
    var rightValues = callProjection(right);
    var coverageLimitations = __spreadArray(__spreadArray([], left.callCoverageBlockers.map(function (reason) { return "Left: ".concat(reason); }), true), right.callCoverageBlockers.map(function (reason) { return "Right: ".concat(reason); }), true);
    var coverageDiagnostics = __spreadArray(__spreadArray([], left.callCoverageDiagnostics.map(function (reason) { return "Left: ".concat(reason); }), true), right.callCoverageDiagnostics.map(function (reason) { return "Right: ".concat(reason); }), true);
    if (coverageLimitations.length > 0)
        return (0, functionComparisonResults_js_1.unresolvedDimension)({
            dimension: "calls",
            links: context.links,
            leftCount: leftValues.length,
            rightCount: rightValues.length,
            limitations: __spreadArray(__spreadArray([], coverageLimitations, true), coverageDiagnostics, true),
        });
    if (__spreadArray(__spreadArray([], leftValues, true), rightValues, true).some(function (_a) {
        var name = _a.name;
        return (0, functionComparisonNormalization_js_1.isAutoName)(name);
    }))
        return (0, functionComparisonResults_js_1.unresolvedDimension)({
            dimension: "calls",
            links: context.links,
            leftCount: leftValues.length,
            rightCount: rightValues.length,
            limitations: __spreadArray([
                "Address-derived callee or caller names cannot be matched safely."
            ], coverageDiagnostics, true),
        });
    return compareValues("calls", (0, functionComparisonNormalization_js_1.sorted)(leftValues), (0, functionComparisonNormalization_js_1.sorted)(rightValues), context, coverageDiagnostics);
};
var callProjection = function (snapshot) { return __spreadArray(__spreadArray([], snapshot.dossier.callers.map(function (_a) {
    var name = _a.name;
    return ({
        direction: "in",
        name: name,
    });
}), true), snapshot.dossier.callees.map(function (_a) {
    var name = _a.name;
    return ({
        direction: "out",
        name: name,
    });
}), true); };
var compareCfg = function (left, right, context) {
    var leftBlocks = left.dossier.basic_blocks;
    var rightBlocks = right.dossier.basic_blocks;
    var leftGraph = (0, functionComparisonNormalization_js_1.normalizeCfg)(leftBlocks);
    var rightGraph = (0, functionComparisonNormalization_js_1.normalizeCfg)(rightBlocks);
    if (leftGraph === null || rightGraph === null)
        return (0, functionComparisonResults_js_1.unresolvedDimension)({
            dimension: "cfg",
            links: context.links,
            leftCount: leftBlocks.length,
            rightCount: rightBlocks.length,
            limitations: [
                "CFG addresses could not be normalized to local block indices.",
            ],
        });
    return compareValues("cfg", leftGraph, rightGraph, context);
};
var compareValues = function (dimension, left, right, context, limitations) {
    if (limitations === void 0) { limitations = []; }
    var leftJson = (0, comparisonSemantics_js_1.canonicalJson)(left, "Function comparison");
    var rightJson = (0, comparisonSemantics_js_1.canonicalJson)(right, "Function comparison");
    return (0, functionComparisonResults_js_1.dimensionResult)(__assign(__assign({ dimension: dimension, status: leftJson === rightJson ? "unchanged" : "changed", left: left, right: right }, context), { leftCount: Array.isArray(left) ? left.length : null, rightCount: Array.isArray(right) ? right.length : null, textDelta: null, limitations: limitations }));
};
