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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
exports.WebSourceLocationService = void 0;
var closeOwnedWebResources_js_1 = require("./closeOwnedWebResources.js");
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidence_js_1 = require("../domain/evidence.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var webScriptArtifacts_js_1 = require("../domain/webScriptArtifacts.js");
var webSourceLocation_js_1 = require("../domain/webSourceLocation.js");
var webSourcePosition_js_1 = require("../domain/webSourcePosition.js");
var ValidateSelectedWebScript_js_1 = require("./ValidateSelectedWebScript.js");
var ProviderOperationExecution_js_1 = require("./ProviderOperationExecution.js");
var OPERATION = "trace_web_source_location";
var artifactsSchema = webScriptArtifacts_js_1.selectedWebScriptArtifactsSchema.extend({
    sourceMap: zod_1.z.strictObject({
        file: webScriptArtifacts_js_1.webArtifactFileSchema,
        url: zod_1.z.string().min(1),
        text: zod_1.z.string(),
    }),
});
var LIMITATIONS = [
    "The source/map pairing and source-map URL context are caller-selected. Deployment authenticity and execution remain unknown.",
    "Capture metadata and its Evidence reference are historical context; this trace independently verifies only the selected manifest, script and map bytes.",
    "Source names and sourceRoot are reported declarations. Resolved URLs are derived by the pinned upstream codec; no original source is fetched or executed.",
    "Embedded source hashes identify the UTF-8 encoding of decoded sourcesContent text, not an independently retained original file. Missing or out-of-range original content positions remain explicit.",
    "Lookup returns all segments at the greatest generated position not greater than the selected point, including earlier lines and generated-only segments. A mapped point does not establish an executed range or UI causality.",
    "Regular maps and inline indexed sections are supported. External section URLs are unsupported; unknown extensions are retained in raw map text and are not interpreted.",
];
var CODEC_BUDGET = "Complete evidence has a 4 MiB map, 32 MiB reply, 262144 decoded rows/segments and 64-level section budget. The owned codec has a 20-second deadline";
/** Bun accepts but ignores the codec's V8 heap flags; Windows enforces a commit limit instead. */
var codecBudgetLimitation = function (runtime) {
    if (runtime.id === "node-v8")
        return "".concat(CODEC_BUDGET, ", ").concat(String(webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.codecHeapMiB), " MiB old-generation heap and one V8 worker; cleanup may extend the deadline. V8 heap limits do not establish aggregate RSS limits.");
    return runtime.process_memory_limit_bytes === null
        ? "".concat(CODEC_BUDGET, "; cleanup may extend the deadline. The codec ran on Bun, which does not enforce REA's V8 heap flags, so no codec heap limit is established.")
        : "".concat(CODEC_BUDGET, "; cleanup may extend the deadline. The codec ran on Bun, which does not enforce REA's V8 heap flags; a Windows Job Object limited its committed memory to ").concat(String(runtime.process_memory_limit_bytes), " bytes, which is not a heap or RSS limit.");
};
/** Join verified captured bytes with an explicitly selected source-map point. */
var WebSourceLocationService = /** @class */ (function () {
    function WebSourceLocationService(artifacts, decoder) {
        this.artifacts = artifacts;
        this.decoder = decoder;
    }
    WebSourceLocationService.prototype.close = function () {
        var _a, _b;
        return (0, closeOwnedWebResources_js_1.closeOwnedWebResources)([
            (_a = this.artifacts.close) === null || _a === void 0 ? void 0 : _a.bind(this.artifacts),
            (_b = this.decoder.close) === null || _b === void 0 ? void 0 : _b.bind(this.decoder),
        ], "Web source-location cleanup failed");
    };
    /** Shared CLI/MCP workflow preserves raw declarations and every equal-position match. */
    WebSourceLocationService.prototype.trace = function (rawInput, options) {
        return __awaiter(this, void 0, void 0, function () {
            var parsed, input, admitted, loaded, verified, data, bound, map, pairing, generatedOffset, traced, report, limitations, normalized;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                        parsed = webSourceLocation_js_1.webSourceLocationInputSchema.safeParse(rawInput);
                        if (!parsed.success)
                            return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, parsed.error.issues, rawInput, {
                                    cause: parsed.error,
                                }))];
                        input = parsed.data;
                        admitted = admitContext(input);
                        if (!admitted.ok)
                            return [2 /*return*/, admitted];
                        return [4 /*yield*/, this.artifacts.load(input, options)];
                    case 1:
                        loaded = _c.sent();
                        if (!loaded.ok)
                            return [2 /*return*/, loaded];
                        verified = artifactsSchema.safeParse(loaded.value);
                        if (!verified.success)
                            return [2 /*return*/, invalidOutput("Artifact port returned malformed source/map evidence.")];
                        data = verified.data;
                        bound = (0, ValidateSelectedWebScript_js_1.validateSelectedWebScript)(input, data, OPERATION);
                        if (!bound.ok)
                            return [2 /*return*/, bound];
                        map = data.sourceMap;
                        pairing = verifyPairing(input, data);
                        if (!pairing.ok)
                            return [2 /*return*/, pairing];
                        generatedOffset = pairing.value;
                        if ((_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                        return [4 /*yield*/, this.decoder.trace({
                                text: map.text,
                                path: map.file.path,
                                url: map.url,
                                position: input.generated_position,
                            }, options)];
                    case 2:
                        traced = _c.sent();
                        if (!traced.ok)
                            return [2 /*return*/, traced];
                        report = verifyReport(input, map.file.sha256, traced.value);
                        if (!report.ok)
                            return [2 /*return*/, report];
                        limitations = __spreadArray(__spreadArray([], LIMITATIONS, true), [
                            codecBudgetLimitation(report.value.runtime),
                        ], false);
                        normalized = webSourceLocation_js_1.webSourceLocationResultSchema.safeParse(__assign(__assign({}, report.value), { manifest: (0, ValidateSelectedWebScript_js_1.capturedWebManifestIdentity)(data), source: __assign(__assign({}, data.sourceFile), { script_index: input.script_index, script: bound.value }), source_map: __assign(__assign({}, map.file), { url: map.url, association: "caller-selected" }), generated_offset: generatedOffset, source_authenticity: "unknown", execution: "unknown", limitations: limitations }));
                        if (!normalized.success)
                            return [2 /*return*/, invalidOutput(normalized.error.message)];
                        return [2 /*return*/, (0, ProviderOperationExecution_js_1.completeProviderEvidence)((0, evidence_js_1.createEvidence)({
                                path: data.sourceFile.path,
                                sha256: data.sourceFile.sha256,
                                format: "file",
                            }, {
                                id: "rea-web-source-location",
                                name: "REA captured source-map point trace",
                                version: "1",
                            }, {
                                operation: OPERATION,
                                parameters: jsonValue_js_1.jsonObjectSchema.parse(input),
                                result: normalized.data,
                                rawResult: { source_map_text: map.text },
                                confidence: "derived",
                                authority: "historical-reference",
                                limitations: limitations,
                                locations: [
                                    data.sourceFile.path,
                                    data.manifestFile.path,
                                    map.file.path,
                                ].map(function (path) { return ({ kind: "artifact-path", path: path }); }),
                                evidenceLinks: data.manifest.source_evidence_id === null
                                    ? []
                                    : [data.manifest.source_evidence_id],
                            }), options === null || options === void 0 ? void 0 : options.signal)];
                }
            });
        });
    };
    return WebSourceLocationService;
}());
exports.WebSourceLocationService = WebSourceLocationService;
var invalidOutput = function (message) {
    return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, message));
};
var invalid = function (path, message) {
    return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
        { path: path, reason: "invalid_format", message: message },
    ]));
};
var admitContext = function (input) {
    for (var _i = 0, _a = [
        ["manifest_path", input.manifest_path],
        ["source_map.path", input.source_map.path],
    ]; _i < _a.length; _i++) {
        var _b = _a[_i], path = _b[0], value = _b[1];
        if (!(0, node_path_1.isAbsolute)(value))
            return invalid(path.split("."), "Expected an absolute filesystem path on this host.");
    }
    if (!URL.canParse(input.source_map.url))
        return invalid(["source_map", "url"], "Expected an absolute source-map URL context. Select its deployment context explicitly; no URL is fetched.");
    return (0, result_js_1.ok)(null);
};
var verifyPairing = function (input, data) {
    var map = data.sourceMap;
    if (map.file.path !== input.source_map.path ||
        map.url !== input.source_map.url ||
        Buffer.byteLength(map.text) !== map.file.bytes ||
        (0, node_crypto_1.createHash)("sha256").update(map.text).digest("hex") !== map.file.sha256 ||
        map.file.bytes > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.mapBytes)
        return invalidOutput("Artifact port changed the selected source-map byte identity or URL context.");
    var generatedOffset = (0, webSourcePosition_js_1.webSourceOffset)(data.source, input.generated_position);
    if (generatedOffset === undefined)
        return invalid(["generated_position"], "Selected generated position is outside the retained script text (one-based lines; zero-based UTF-16 columns).");
    return (0, result_js_1.ok)(generatedOffset);
};
var verifyReport = function (input, sha256, value) {
    var report = webSourceLocation_js_1.webSourceMapReportSchema.safeParse(value);
    if (!report.success)
        return invalidOutput("Codec port returned malformed source-map point evidence.");
    if (report.data.source_map_sha256 !== sha256 ||
        report.data.url_context !== input.source_map.url ||
        report.data.lookup.requested.line !== input.generated_position.line ||
        report.data.lookup.requested.column !== input.generated_position.column)
        return invalidOutput("Codec port changed the selected map, URL context or generated point.");
    return (0, result_js_1.ok)(report.data);
};
