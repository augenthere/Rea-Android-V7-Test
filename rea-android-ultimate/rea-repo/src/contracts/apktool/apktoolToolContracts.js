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
exports.APKTOOL_TOOL_CONTRACTS = void 0;
var apktoolResourceAnalysis_js_1 = require("../../domain/apktool/apktoolResourceAnalysis.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("../toolEffects.js");
/** Apktool resource decoding served by a caller-supplied launcher. */
exports.APKTOOL_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_apktool_client" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_apktool_client")), { description: "Inspect the caller-selected apktool launcher: resolved command, selection source, and version. Decodes nothing. REA never installs Apktool or Java; select a launcher with REA_APKTOOL_COMMAND (absolute) or apktool on PATH.", kind: "apktool-provider", inputSchema: apktoolResourceAnalysis_js_1.apktoolInputSchemas.inspect_apktool_client, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(apktoolResourceAnalysis_js_1.apktoolResultSchemas.inspect_apktool_client), examples: [{ title: "Check the Apktool launcher", input: {} }] }),
    __assign(__assign({ name: "decode_android_resources" }, (0, toolEffects_js_1.toolContractMetadata)("decode_android_resources")), { description: "Decode one local APK's resources with `apktool d --no-src` in a provider-owned workspace that is removed after projection: the readable AndroidManifest.xml, apktool.yml version and SDK facts, the app's string resources (default or one locale, bounded to 2000 entries), available string locales, and the decoded file count. The target APK is digest with SHA-256 before decoding; smali is skipped because Java-source recovery belongs to the JADX family.", kind: "apktool-provider", inputSchema: apktoolResourceAnalysis_js_1.apktoolInputSchemas.decode_android_resources, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(apktoolResourceAnalysis_js_1.apktoolResultSchemas.decode_android_resources), examples: [
            {
                title: "Decode an APK's resources",
                input: { path: "/targets/Example.apk" },
            },
            {
                title: "Decode one locale's strings",
                input: { path: "/targets/Example.apk", locale: "de" },
            },
        ] }),
];
