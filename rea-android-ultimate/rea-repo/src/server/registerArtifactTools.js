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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerArtifactTools = void 0;
var artifactToolContracts_js_1 = require("../contracts/artifactToolContracts.js");
var ArtifactExtractionDestination_js_1 = require("../application/artifacts/ArtifactExtractionDestination.js");
var registerEvidenceTools_js_1 = require("./registerEvidenceTools.js");
var artifactInspection_js_1 = require("../domain/artifactInspection.js");
var retainedSummaryDelivery_js_1 = require("./retainedSummaryDelivery.js");
/** Operations whose MCP delivery may be a retained summary view. */
var SUMMARY_DELIVERY = new Set([
    "inspect_artifact",
    "decode_interface_builder",
]);
/** inspect_artifact keeps an explicit detail in its Evidence parameters. */
var decodeWithoutDelivery = (0, retainedSummaryDelivery_js_1.withoutDeliveryDetail)(new Set(["decode_interface_builder"]));
/** Register deterministic artifact inventory and safe extraction operations. */
var registerArtifactTools = function (server, options) {
    (0, registerEvidenceTools_js_1.registerEvidenceTools)(server, artifactToolContracts_js_1.ARTIFACT_TOOL_CONTRACTS, __assign(__assign(__assign({}, options), (0, retainedSummaryDelivery_js_1.retainedSummaryDelivery)(SUMMARY_DELIVERY, options)), { parametersForExecution: function (operation, parameters) {
            if (operation === "inspect_artifact") {
                var _a = artifactToolContracts_js_1.artifactInspectionInputSchema.parse(parameters), _detail = _a.detail, execution = __rest(_a, ["detail"]);
                return execution;
            }
            return operation === "extract_artifact"
                ? __assign(__assign({}, parameters), { output_root: (0, ArtifactExtractionDestination_js_1.createArtifactExtractionDestination)() }) : decodeWithoutDelivery(operation, parameters);
        }, parametersForEvidence: decodeWithoutDelivery, sourceEvidence: function (operation, result) {
            return operation === "inspect_artifact"
                ? artifactInspection_js_1.artifactInspectionResultSchema
                    .parse(result)
                    .substeps.map(function (_a) {
                    var evidence = _a.evidence;
                    return evidence;
                })
                : [];
        } }));
};
exports.registerArtifactTools = registerArtifactTools;
