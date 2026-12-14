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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebModuleTraceService = void 0;
var closeOwnedWebResources_js_1 = require("./closeOwnedWebResources.js");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var result_js_1 = require("../domain/result.js");
var webModuleImports_js_1 = require("../domain/webModuleImports.js");
var webModuleTrace_js_1 = require("../domain/webModuleTrace.js");
var webScriptArtifacts_js_1 = require("../domain/webScriptArtifacts.js");
var ValidateSelectedWebScript_js_1 = require("./ValidateSelectedWebScript.js");
var OPERATION = "trace_web_module_imports";
var artifactsSchema = webScriptArtifacts_js_1.selectedWebScriptArtifactsSchema.extend({
    importMap: zod_1.z
        .strictObject({
        file: webModuleTrace_js_1.webModuleFileSchema,
        baseUrl: zod_1.z.string().min(1),
        value: jsonValue_js_1.jsonObjectSchema,
    })
        .nullable(),
});
var resolutionBatchSchema = zod_1.z.strictObject({
    engine: zod_1.z.strictObject({ id: zod_1.z.string().min(1), version: zod_1.z.string().min(1) }),
    resolutions: zod_1.z.array(webModuleTrace_js_1.webModuleResolutionSchema),
    diagnostics: zod_1.z.array(zod_1.z.string()),
    rawResult: jsonValue_js_1.jsonObjectSchema,
});
var LIMITATIONS = [
    "Resolution is derived under the selected importer URL and optional import map; it does not establish that the map was installed in the captured page.",
    "Reported source URLs do not establish an inline script's document base. Select importer_url explicitly when that context differs or is unknown.",
    "Captured candidates retain reported capture metadata; their bytes are not reverified by this trace unless selected as the source.",
    "A resolved URL or captured source does not prove loading, execution, UI causality, or module namespace identity. Execution remains unknown.",
    "Only native ES module syntax is resolved. Bundler module IDs, computed imports, workers and non-HTTP(S) importer contexts are outside this trace.",
    "Source-map declarations do not establish retained map bytes or executed original-source coverage.",
    "Selected application code is parsed as data and never executed. The owned resolver executes only REA's trusted stub; its page requests are locally fulfilled or blocked.",
    "Manifest, source and import-map limits are 32 MiB, 16 MiB and 4 MiB. Native resolution has a 20-second deadline; cleanup may extend it. One renderer is requested; no aggregate host memory limit is claimed.",
];
/** Compose verified captures, inert syntax and a replaceable URL resolution engine. */
var WebModuleTraceService = /** @class */ (function () {
    function WebModuleTraceService(artifacts, resolver) {
        this.artifacts = artifacts;
        this.resolver = resolver;
    }
    WebModuleTraceService.prototype.close = function () {
        var _a, _b;
        return (0, closeOwnedWebResources_js_1.closeOwnedWebResources)([
            (_a = this.artifacts.close) === null || _a === void 0 ? void 0 : _a.bind(this.artifacts),
            (_b = this.resolver.close) === null || _b === void 0 ? void 0 : _b.bind(this.resolver),
        ], "Web module trace cleanup failed");
    };
    WebModuleTraceService.prototype.trace = function (rawInput, options) {
        return __awaiter(this, void 0, void 0, function () {
            var parsed, input, _i, _a, _b, path, value, _c, _d, _e, path, value, admission, loaded, verified, data, bound, selected, importerUrl, importerAdmission, syntax, literals, resolution, execution, report, literalIndex, imports, _f, _g, reference, resolved, reported, normalized;
            var _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w;
            return __generator(this, function (_x) {
                switch (_x.label) {
                    case 0:
                        if (isAborted(options === null || options === void 0 ? void 0 : options.signal))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                        parsed = webModuleTrace_js_1.webModuleTraceInputSchema.safeParse(rawInput);
                        if (!parsed.success)
                            return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, parsed.error.issues, rawInput, {
                                    cause: parsed.error,
                                }))];
                        input = parsed.data;
                        for (_i = 0, _a = [
                            ["manifest_path", input.manifest_path],
                            ["import_map.path", (_h = input.import_map) === null || _h === void 0 ? void 0 : _h.path],
                        ]; _i < _a.length; _i++) {
                            _b = _a[_i], path = _b[0], value = _b[1];
                            if (value !== undefined && !(0, node_path_1.isAbsolute)(value))
                                return [2 /*return*/, invalid(path.split("."), "Expected an absolute filesystem path on this host.")];
                        }
                        for (_c = 0, _d = [
                            ["importer_url", input.importer_url],
                            ["import_map.base_url", (_j = input.import_map) === null || _j === void 0 ? void 0 : _j.base_url],
                        ]; _c < _d.length; _c++) {
                            _e = _d[_c], path = _e[0], value = _e[1];
                            if (value !== undefined) {
                                admission = admitContext(value, path.split("."));
                                if (!admission.ok)
                                    return [2 /*return*/, admission];
                            }
                        }
                        return [4 /*yield*/, this.artifacts.load(input, options)];
                    case 1:
                        loaded = _x.sent();
                        if (!loaded.ok)
                            return [2 /*return*/, loaded];
                        verified = artifactsSchema.safeParse(loaded.value);
                        if (!verified.success)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Artifact port returned a malformed source/manifest report."))];
                        data = verified.data;
                        if (((_l = (_k = input.import_map) === null || _k === void 0 ? void 0 : _k.path) !== null && _l !== void 0 ? _l : null) !==
                            ((_o = (_m = data.importMap) === null || _m === void 0 ? void 0 : _m.file.path) !== null && _o !== void 0 ? _o : null) ||
                            ((_q = (_p = input.import_map) === null || _p === void 0 ? void 0 : _p.base_url) !== null && _q !== void 0 ? _q : null) !== ((_s = (_r = data.importMap) === null || _r === void 0 ? void 0 : _r.baseUrl) !== null && _s !== void 0 ? _s : null))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Artifact port changed the selected import-map identity/context."))];
                        bound = (0, ValidateSelectedWebScript_js_1.validateSelectedWebScript)(input, data, OPERATION);
                        if (!bound.ok)
                            return [2 /*return*/, bound];
                        selected = bound.value;
                        importerUrl = (_t = input.importer_url) !== null && _t !== void 0 ? _t : selected.url;
                        importerAdmission = admitContext(importerUrl, ["importer_url"]);
                        if (!importerAdmission.ok)
                            return [2 /*return*/, importerAdmission];
                        syntax = (0, webModuleImports_js_1.collectWebModuleImports)(data.source);
                        literals = syntax.imports
                            .filter(function (reference) { return reference.specifier !== null; })
                            .map(function (reference) { var _a; return (_a = reference.specifier) !== null && _a !== void 0 ? _a : ""; });
                        resolution = null;
                        if (!(literals.length > 0)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.resolver.resolve({
                                importerUrl: importerUrl,
                                importMap: data.importMap === null
                                    ? null
                                    : {
                                        baseUrl: data.importMap.baseUrl,
                                        value: data.importMap.value,
                                    },
                                specifiers: literals,
                            }, options)];
                    case 2:
                        execution = _x.sent();
                        if (!execution.ok)
                            return [2 /*return*/, execution];
                        report = resolutionBatchSchema.safeParse(execution.value);
                        if (!report.success)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Resolver returned malformed or incomplete native evidence."))];
                        resolution = report.data;
                        if (resolution.resolutions.length !== literals.length)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Resolver did not return every selected literal specifier."))];
                        _x.label = 3;
                    case 3:
                        if (isAborted(options === null || options === void 0 ? void 0 : options.signal))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                        literalIndex = 0;
                        imports = [];
                        for (_f = 0, _g = syntax.imports; _f < _g.length; _f++) {
                            reference = _g[_f];
                            resolved = void 0;
                            if (reference.specifier === null)
                                resolved = { state: "unknown", reason: "computed-specifier" };
                            else {
                                reported = resolution === null || resolution === void 0 ? void 0 : resolution.resolutions[literalIndex++];
                                if (reported === undefined)
                                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Resolver omitted a selected literal specifier."))];
                                resolved = reported;
                            }
                            imports.push(__assign(__assign({}, reference), { resolution: resolved, captured_candidates: resolved.state === "resolved"
                                    ? (0, webModuleImports_js_1.matchCapturedModules)(resolved.url, data.manifest.scripts)
                                    : [], execution: "unknown" }));
                        }
                        normalized = webModuleTrace_js_1.webModuleTraceResultSchema.safeParse({
                            manifest: (0, ValidateSelectedWebScript_js_1.capturedWebManifestIdentity)(data),
                            source: __assign(__assign({}, data.sourceFile), { script_index: input.script_index, script: selected }),
                            importer: {
                                url: importerUrl,
                                basis: input.importer_url === undefined
                                    ? "reported-source-url"
                                    : "caller-selected",
                            },
                            import_map: data.importMap === null
                                ? null
                                : __assign(__assign({}, data.importMap.file), { base_url: data.importMap.baseUrl }),
                            parser: {
                                state: syntax.state,
                                diagnostics: syntax.diagnostics,
                                location_units: "UTF-16 offsets and columns; one-based lines",
                            },
                            engine: (_u = resolution === null || resolution === void 0 ? void 0 : resolution.engine) !== null && _u !== void 0 ? _u : null,
                            imports: imports,
                            diagnostics: (_v = resolution === null || resolution === void 0 ? void 0 : resolution.diagnostics) !== null && _v !== void 0 ? _v : [],
                            limitations: LIMITATIONS,
                        });
                        if (!normalized.success)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, normalized.error.message))];
                        return [2 /*return*/, (0, result_js_1.ok)((0, evidence_js_1.createEvidence)({
                                path: data.sourceFile.path,
                                sha256: data.sourceFile.sha256,
                                format: "file",
                            }, {
                                id: "rea-web-module-trace",
                                name: "REA captured module relationship trace",
                                version: "1",
                            }, {
                                operation: OPERATION,
                                parameters: jsonValue_js_1.jsonObjectSchema.parse(input),
                                result: normalized.data,
                                rawResult: (_w = resolution === null || resolution === void 0 ? void 0 : resolution.rawResult) !== null && _w !== void 0 ? _w : null,
                                confidence: "derived",
                                authority: "historical-reference",
                                limitations: LIMITATIONS,
                                locations: [
                                    { kind: "artifact-path", path: data.sourceFile.path },
                                    { kind: "artifact-path", path: input.manifest_path },
                                ],
                                evidenceLinks: data.manifest.source_evidence_id === null
                                    ? []
                                    : [data.manifest.source_evidence_id],
                            }))];
                }
            });
        });
    };
    return WebModuleTraceService;
}());
exports.WebModuleTraceService = WebModuleTraceService;
var admitContext = function (value, path) {
    var url;
    try {
        url = new URL(value);
    }
    catch (cause) {
        void cause;
        return invalid(path, "Expected an absolute context URL. Select importer_url explicitly when the reported source URL is unknown.");
    }
    if (url.username !== "" || url.password !== "")
        return invalid(path, "Module context URLs must not contain username/password userinfo.");
    if (url.protocol !== "http:" && url.protocol !== "https:")
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("web-module-resolution", OPERATION, "unsupported_context_scheme", {
            userMessage: "".concat(path.join("."), " ").concat(value, " uses unsupported ").concat(url.protocol, " context. This trace currently supports HTTP(S) importer/map contexts; select a supported context explicitly when appropriate."),
        }));
    return (0, result_js_1.ok)(null);
};
var isAborted = function (signal) { return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true; };
var invalid = function (path, message) {
    return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
        { path: path, reason: "invalid_format", message: message },
    ]));
};
