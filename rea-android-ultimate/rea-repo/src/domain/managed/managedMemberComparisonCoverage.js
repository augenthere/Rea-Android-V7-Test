"use strict";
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
exports.comparisonLimitations = exports.buildComparisonMatching = exports.buildComparisonSummary = exports.sideManifest = exports.buildComparisonCoverage = void 0;
var managedMemberSignatureIdentity_js_1 = require("./managedMemberSignatureIdentity.js");
var buildComparisonCoverage = function (_a) {
    var left = _a.left, right = _a.right;
    var leftStatus = sideCoverageStatus(left);
    var rightStatus = sideCoverageStatus(right);
    var unknownInput = left.coverage.state !== "complete" ||
        right.coverage.state !== "complete" ||
        !sameSelection(left, right);
    return {
        status: !unknownInput && leftStatus === "complete" && rightStatus === "complete"
            ? "complete-within-inputs"
            : "partial",
        left_status: leftStatus,
        right_status: rightStatus,
    };
};
exports.buildComparisonCoverage = buildComparisonCoverage;
/** Whether both observations inspected the same declaring types. */
var sameSelection = function (left, right) {
    if (left.selection === null || right.selection === null)
        return left.selection === right.selection;
    var rightNames = new Set(right.selection.type_names);
    return (rightNames.size === new Set(left.selection.type_names).size &&
        left.selection.type_names.every(function (name) { return rightNames.has(name); }));
};
var sideCoverageStatus = function (result) {
    return result.coverage.state === "unavailable"
        ? "unavailable"
        : result.coverage.state === "complete"
            ? "complete"
            : "partial";
};
var sideManifest = function (side) {
    var _a, _b, _c, _d;
    return ({
        evidence_id: side.evidenceId,
        artifact_sha256: side.result.artifact.sha256,
        mvid: (_b = (_a = side.result.module) === null || _a === void 0 ? void 0 : _a.mvid) !== null && _b !== void 0 ? _b : null,
        module_name: (_d = (_c = side.result.module) === null || _c === void 0 ? void 0 : _c.name) !== null && _d !== void 0 ? _d : null,
        metadata_status: side.result.metadata.status,
        methods_total: side.result.methods.length,
        fields_total: side.result.fields.length,
    });
};
exports.sideManifest = sideManifest;
var buildComparisonSummary = function (items) { return ({
    unchanged: items.filter(function (_a) {
        var status = _a.status;
        return status === "unchanged";
    }).length,
    changed: items.filter(function (_a) {
        var status = _a.status;
        return status === "changed";
    }).length,
    added: items.filter(function (_a) {
        var status = _a.status;
        return status === "added";
    }).length,
    removed: items.filter(function (_a) {
        var status = _a.status;
        return status === "removed";
    }).length,
    unknown: items.filter(function (_a) {
        var status = _a.status;
        return status === "unknown";
    }).length,
}); };
exports.buildComparisonSummary = buildComparisonSummary;
var buildComparisonMatching = function (methodItems, fieldItems) { return ({
    exact_il_signature: methodItems.filter(function (_a) {
        var match = _a.match;
        return match.basis === "exact-il-signature";
    }).length,
    exact_signature: __spreadArray(__spreadArray([], methodItems, true), fieldItems, true).filter(function (_a) {
        var match = _a.match;
        return match.basis === "exact-signature";
    }).length,
    structural_method_shape: methodItems.filter(function (_a) {
        var match = _a.match;
        return match.basis === "structural-method-shape";
    }).length,
    field_signature: fieldItems.filter(function (_a) {
        var match = _a.match;
        return match.basis === "field-signature";
    }).length,
    ambiguous: methodItems.filter(function (_a) {
        var match = _a.match;
        return match.status === "ambiguous";
    }).length +
        fieldItems.filter(function (_a) {
            var match = _a.match;
            return match.status === "ambiguous";
        }).length,
    unmatched: __spreadArray(__spreadArray([], methodItems, true), fieldItems, true).filter(function (_a) {
        var match = _a.match;
        return match.status === "unmatched";
    }).length,
}); };
exports.buildComparisonMatching = buildComparisonMatching;
var comparisonLimitations = function (left, right) {
    var _a, _b, _c, _d;
    var limitations = [
        "Metadata tokens are build-local coordinates; matched pairs are remaps, not persistent identities.",
        "Methods pair within one declared type and name by exact CIL/signature, then signature, then structural shape; only then may exact CIL/signature or structural shape alone remap across declared types or names, never taking a member whose own declared type and name remain unpaired on the other side or whose declaring type is unresolved. Names alone are never a matching basis.",
        "Fields pair by declared type, name, and signature, then remap by exact decoded signature alone under the same rule; an undecoded signature is compared only for an exact signature match, and an unmatched member with one stays unknown.",
    ];
    var namesTypes = function (result) {
        return result.methods.some(function (_a) {
            var signature = _a.signature;
            return signature.resolved_sha256 !== null &&
                signature.resolved_sha256 !== signature.raw_sha256;
        }) ||
            result.fields.some(function (_a) {
                var signature = _a.signature;
                return signature.resolved_sha256 !== null &&
                    signature.resolved_sha256 !== signature.raw_sha256;
            });
    };
    if ((0, managedMemberSignatureIdentity_js_1.hasSignatureResolution)(left) &&
        (0, managedMemberSignatureIdentity_js_1.hasSignatureResolution)(right) &&
        (namesTypes(left) || namesTypes(right)))
        limitations.push("Signature type operands compare by namespace, name, and enclosing names only; defining assemblies and CLR type identity are not established by this comparison.");
    if (left.coverage.state !== "complete" || right.coverage.state !== "complete")
        limitations.push("At least one managed member observation is partial.");
    if (!sameSelection(left, right))
        limitations.push("The observations select different declaring types; a member outside the other side's selection is unknown, not added or removed.");
    else if (left.selection !== null)
        limitations.push("Both observations cover only the selected declaring types (".concat(left.selection.type_names.join(", "), "); member totals and statuses describe those types, not the whole assembly."));
    if (!(0, managedMemberSignatureIdentity_js_1.hasSignatureResolution)(left) || !(0, managedMemberSignatureIdentity_js_1.hasSignatureResolution)(right))
        limitations.push("At least one managed member observation does not attest signature type-name resolution, so signatures compare by raw bytes, which name types by build-local metadata row.");
    if (left.nesting_read === null || right.nesting_read === null)
        limitations.push("At least one managed member observation predates enclosing-name identity. The legacy bare-name comparison does not establish the enclosing owner of a nested type.");
    if (left.exported_types === null || right.exported_types === null)
        limitations.push("At least one managed member observation predates ExportedType inspection; its exported and forwarded types are unknown.");
    if (((_b = (_a = left.exported_types) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) > 0 ||
        ((_d = (_c = right.exported_types) === null || _c === void 0 ? void 0 : _c.length) !== null && _d !== void 0 ? _d : 0) > 0)
        limitations.push("ExportedType rows, including type forwarders, are observed but not compared; an unchanged comparison does not establish an unchanged exported or forwarded type set.");
    limitations.push("ldstr literals are not compared; normalized CIL keeps #US tokens rather than decoded text, so an unchanged method does not establish unchanged string literals.");
    return limitations;
};
exports.comparisonLimitations = comparisonLimitations;
