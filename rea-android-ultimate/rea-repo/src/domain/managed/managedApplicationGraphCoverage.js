"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.managedGraphResultCoverage = exports.managedGraphEvidenceCoverage = exports.assessManagedGraphOmissions = exports.managedSourceCoverage = void 0;
var managedInspectionEvidence_js_1 = require("./managedInspectionEvidence.js");
var omitsAny = function (omissions) {
    return omissions.partialInput ||
        omissions.unscopedTokenRelationships ||
        omissions.selectedTypes !== null;
};
var completeCoverage = function () { return ({
    status: "complete",
    truncated: false,
    omitted_count: 0,
    limits: [],
}); };
/** Preserve the source parser's coverage state on projected observations. */
var managedSourceCoverage = function (state) {
    return state === "complete"
        ? completeCoverage()
        : {
            status: state,
            truncated: false,
            omitted_count: null,
            limits: [],
        };
};
exports.managedSourceCoverage = managedSourceCoverage;
/** Determine whether any supplied managed inspection was partial. */
var assessManagedGraphOmissions = function (sources) {
    var _a, _b, _c, _d, _e, _f;
    return ({
        unscopedTokenRelationships: sources.members !== null &&
            sources.boundaries !== null &&
            (sources.boundaries.pinvoke_imports.some(function (_a) {
                var member_token = _a.member_token;
                return member_token !== null;
            }) ||
                sources.boundaries.native_implementations.length > 0) &&
            !(0, managedInspectionEvidence_js_1.managedTokenScopesMatch)(sources.members.identity_scope.requires_mvid, sources.boundaries.identity_scope.requires_mvid),
        partialInput: [
            (_a = sources.members) === null || _a === void 0 ? void 0 : _a.coverage.state,
            (_b = sources.boundaries) === null || _b === void 0 ? void 0 : _b.coverage.state,
            (_c = sources.artifact) === null || _c === void 0 ? void 0 : _c.coverage.state,
        ].some(function (state) { return state !== undefined && state !== "complete"; }),
        selectedTypes: (_f = (_e = (_d = sources.members) === null || _d === void 0 ? void 0 : _d.selection) === null || _e === void 0 ? void 0 : _e.type_names) !== null && _f !== void 0 ? _f : null,
    });
};
exports.assessManagedGraphOmissions = assessManagedGraphOmissions;
/** Derive graph coverage solely from the coverage of supplied source evidence. */
var managedGraphEvidenceCoverage = function (omissions) {
    return omitsAny(omissions)
        ? {
            status: "partial",
            truncated: false,
            omitted_count: null,
            limits: [],
        }
        : completeCoverage();
};
exports.managedGraphEvidenceCoverage = managedGraphEvidenceCoverage;
/** Report whether all supplied source evidence was complete. */
var managedGraphResultCoverage = function (omissions) { return ({
    status: omitsAny(omissions)
        ? "partial"
        : "complete-within-inputs",
}); };
exports.managedGraphResultCoverage = managedGraphResultCoverage;
