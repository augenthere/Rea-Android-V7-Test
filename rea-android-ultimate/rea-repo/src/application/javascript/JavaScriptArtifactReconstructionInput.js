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
exports.javascriptArtifactReconstructionInputSchema = void 0;
var zod_1 = require("zod");
var artifactIntegrityPolicy_js_1 = require("../../domain/artifactIntegrityPolicy.js");
var javascriptAnalysisResourceControls_js_1 = require("../../domain/javascript/javascriptAnalysisResourceControls.js");
var javascriptSourceSelection_js_1 = require("../../domain/javascript/javascriptSourceSelection.js");
/** Local ASAR/directory reconstruction request. */
exports.javascriptArtifactReconstructionInputSchema = zod_1.z.strictObject(__assign({ input_path: zod_1.z.string().min(1), format: zod_1.z.enum(["auto", "asar", "directory"]).default("auto"), integrity_policy: artifactIntegrityPolicy_js_1.artifactIntegrityPolicySchema, source_paths: javascriptSourceSelection_js_1.javaScriptSourcePathsSchema.optional() }, javascriptAnalysisResourceControls_js_1.javaScriptAnalysisResourceControlsSchema.shape));
