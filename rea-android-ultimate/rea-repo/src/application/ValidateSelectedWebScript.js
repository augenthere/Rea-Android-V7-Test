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
exports.capturedWebManifestIdentity = exports.validateSelectedWebScript = void 0;
var node_crypto_1 = require("node:crypto");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
/** Bind actual source text to the selected manifest entry before analysis. */
var validateSelectedWebScript = function (input, data, operation) {
    var selected = data.manifest.scripts[input.script_index];
    if (selected === undefined ||
        selected.content.state !== "exported" ||
        selected.content.sha256 !== data.sourceFile.sha256 ||
        selected.content.bytes !== data.sourceFile.bytes ||
        Buffer.byteLength(data.source) !== data.sourceFile.bytes ||
        (0, node_crypto_1.createHash)("sha256").update(data.source, "utf8").digest("hex") !==
            data.sourceFile.sha256 ||
        data.manifestFile.path !== input.manifest_path)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Artifact port changed the selected script/source identity."));
    return (0, result_js_1.ok)(selected);
};
exports.validateSelectedWebScript = validateSelectedWebScript;
/** Carry reported capture context alongside independently verified manifest bytes. */
var capturedWebManifestIdentity = function (data) { return (__assign(__assign({}, data.manifestFile), { reported_output_directory: data.manifest.output_directory, capture_sha256: data.manifest.capture_sha256, capture_path: data.manifest.capture_path, capture_kind: data.manifest.capture_kind, capture_completeness: data.manifest.capture_completeness, source_evidence_id: data.manifest.source_evidence_id })); };
exports.capturedWebManifestIdentity = capturedWebManifestIdentity;
