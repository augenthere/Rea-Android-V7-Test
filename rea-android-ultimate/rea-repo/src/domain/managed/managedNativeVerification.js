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
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyManagedNativeBoundaries = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var managedArtifact_js_1 = require("./managedArtifact.js");
var managedInspectionEvidence_js_1 = require("./managedInspectionEvidence.js");
var managedNativeVerificationSchemas_js_1 = require("./managedNativeVerificationSchemas.js");
var managedNativeVerificationMatch_js_1 = require("./managedNativeVerificationMatch.js");
var sha256 = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("Managed/native verification canonicalization failed");
    return (0, node_crypto_1.createHash)("sha256").update(serialized).digest("hex");
};
var parseManagedBoundary = function (input) {
    return (0, managedInspectionEvidence_js_1.parseManagedInspectionEvidence)(input.managed_boundaries, "inspect_managed_native_boundaries", managedArtifact_js_1.managedNativeBoundaryInspectionSchema);
};
/** Verify managed P/Invoke declarations against authenticated native Evidence. */
var verifyManagedNativeBoundaries = function (input) {
    var _a = parseManagedBoundary(input), managedEvidence = _a.evidence, managed = _a.result;
    var native = (0, managedNativeVerificationMatch_js_1.collectNativeSymbols)(input.native_observations);
    var verifiedPinvokes = managed.pinvoke_imports.map(function (item) {
        return (0, managedNativeVerificationMatch_js_1.verifyPinvoke)({
            item: item,
            managedEvidenceId: managedEvidence.evidence_id,
            native: native,
        });
    });
    var pinvokeImports = verifiedPinvokes.map(function (_a) {
        var verification = _a.verification;
        return verification;
    });
    var withoutId = (0, managedNativeVerificationMatch_js_1.buildVerificationResult)({
        managedEvidence: managedEvidence,
        managed: managed,
        native: native,
        pinvokeImports: pinvokeImports,
        input: input,
    });
    return managedNativeVerificationSchemas_js_1.managedNativeVerificationResultSchema.parse(__assign(__assign({}, withoutId), { verification_id: "mnv_".concat(sha256(withoutId)) }));
};
exports.verifyManagedNativeBoundaries = verifyManagedNativeBoundaries;
