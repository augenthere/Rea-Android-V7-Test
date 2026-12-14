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
exports.addJavaScriptStaticFindingsSteps = addJavaScriptStaticFindingsSteps;
var node_crypto_1 = require("node:crypto");
var compactStringIdentity_js_1 = require("../../domain/compactStringIdentity.js");
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
var JavaScriptArtifactPathResolution_js_1 = require("./JavaScriptArtifactPathResolution.js");
var javascriptModuleResolutionMode_js_1 = require("../../domain/javascript/javascriptModuleResolutionMode.js");
/** Project imports, workers, roles, endpoints, storage, and source-map links. */
function addJavaScriptStaticFindingsSteps(context) {
    var omissions, _i, _a, analyzed, file, javascript, asset, coverage, _b, _c, value, _d, _e, value, _f, _g, value, _h, _j, value, _k, _l, value;
    return __generator(this, function (_m) {
        switch (_m.label) {
            case 0:
                omissions = { selfReferences: 0 };
                _i = 0, _a = context.analysis.files;
                _m.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                analyzed = _a[_i];
                return [4 /*yield*/];
            case 2:
                _m.sent();
                file = analyzed.file, javascript = analyzed.javascript;
                asset = context.assetNodes.get(file.path);
                if (javascript === null || asset === undefined)
                    return [3 /*break*/, 3];
                coverage = (0, JavaScriptArtifactGraphContext_js_1.javascriptAnalysisCoverage)(javascript);
                for (_b = 0, _c = javascript.references; _b < _c.length; _b++) {
                    value = _c[_b];
                    addReference(context, { file: file, asset: asset, value: value, coverage: coverage }, omissions);
                }
                for (_d = 0, _e = javascript.endpoints; _d < _e.length; _d++) {
                    value = _e[_d];
                    addEndpoint(context, { file: file, asset: asset, value: value, coverage: coverage });
                }
                for (_f = 0, _g = javascript.storage; _f < _g.length; _f++) {
                    value = _g[_f];
                    addStorage(context, { file: file, asset: asset, value: value, coverage: coverage });
                }
                for (_h = 0, _j = javascript.role_paths; _h < _j.length; _h++) {
                    value = _j[_h];
                    addDiscoveredRole(context, { file: file, asset: asset, value: value, coverage: coverage });
                }
                for (_k = 0, _l = javascript.source_map_urls; _k < _l.length; _k++) {
                    value = _l[_k];
                    addSourceMapEdge(context, { file: file, asset: asset, value: value, coverage: coverage });
                }
                _m.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, (0, JavaScriptArtifactGraphContext_js_1.selfReferenceOmissions)(omissions.selfReferences, ["static reference", "static references"], "the referencing module")];
        }
    });
}
var addReference = function (context, input, omissions) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
    var source = (_a = (0, JavaScriptArtifactGraphContext_js_1.sourceNodeFor)(context, input.file.path, input.value.module_key, input.value.module_runtime)) !== null && _a !== void 0 ? _a : input.asset;
    var resolved = input.value.specifier === null
        ? null
        : resolveReference(context, input.file.path, input.value, input.coverage);
    if (input.value.kind === "worker" || input.value.kind === "service-worker") {
        var worker = context.accumulator.addNode({
            kind: input.value.kind === "worker" ? "worker" : "service-worker",
            identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(input.file.sha256, input.value.kind, (_b = input.value.specifier) !== null && _b !== void 0 ? _b : input.value.expression),
            observations: [
                {
                    label: input.value.specifier,
                    properties: __assign({ declared_specifier: input.value.specifier, expression: input.value.expression, resolved_path: (_c = resolved === null || resolved === void 0 ? void 0 : resolved.path) !== null && _c !== void 0 ? _c : null, resolution_status: (_d = resolved === null || resolved === void 0 ? void 0 : resolved.resolutionStatus) !== null && _d !== void 0 ? _d : null }, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolved === null || resolved === void 0 ? void 0 : resolved.resolution)),
                    evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                        sha256: input.file.sha256,
                        path: input.file.path,
                        range: input.value.location,
                        operation: "discover-worker",
                        coverage: input.coverage,
                        limitations: (_e = resolved === null || resolved === void 0 ? void 0 : resolved.limitations) !== null && _e !== void 0 ? _e : [],
                    }),
                },
            ],
        });
        (0, JavaScriptArtifactGraphContext_js_1.addStaticInferenceEdge)(context, {
            source: source,
            target: worker,
            file: input.file,
            range: input.value.location,
            coverage: input.coverage,
            relation: "loads",
            properties: __assign({ kind: input.value.kind, resolution_status: (_f = resolved === null || resolved === void 0 ? void 0 : resolved.resolutionStatus) !== null && _f !== void 0 ? _f : null }, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolved === null || resolved === void 0 ? void 0 : resolved.resolution)),
            limitations: (_g = resolved === null || resolved === void 0 ? void 0 : resolved.limitations) !== null && _g !== void 0 ? _g : [],
        });
        if (resolved !== null && resolved.path !== null && resolved.node !== null)
            (0, JavaScriptArtifactGraphContext_js_1.addStaticInferenceEdge)(context, {
                source: worker,
                target: resolved.node,
                file: input.file,
                range: input.value.location,
                coverage: input.coverage,
                relation: "maps_to",
                properties: { resolved_path: resolved.path },
                limitations: resolved.limitations,
            });
        return;
    }
    // A reference that resolves to its own source, such as a bundled module
    // requiring its own key, cannot become an edge: the application graph
    // forbids self-referential edges and one would fail the whole analysis.
    if (((_h = resolved === null || resolved === void 0 ? void 0 : resolved.node) === null || _h === void 0 ? void 0 : _h.node_id) === source.node_id) {
        omissions.selfReferences += 1;
        return;
    }
    var target = (_j = resolved === null || resolved === void 0 ? void 0 : resolved.node) !== null && _j !== void 0 ? _j : unresolvedReferenceNode(context, input.file, input.value, input.coverage);
    (0, JavaScriptArtifactGraphContext_js_1.addStaticInferenceEdge)(context, __assign({ source: source, target: target, file: input.file, range: input.value.location, coverage: input.coverage, relation: ((_k = resolved === null || resolved === void 0 ? void 0 : resolved.file) === null || _k === void 0 ? void 0 : _k.kind) === "native-addon" ? "loads" : "imports", properties: __assign({ kind: input.value.kind, specifier: input.value.specifier, expression: input.value.expression, resolution_mode: input.value.kind === "static-import" ||
                input.value.kind === "dynamic-import" ||
                input.value.kind === "require"
                ? (0, javascriptModuleResolutionMode_js_1.moduleResolutionModeForJavaScriptReference)(input.file.path, input.value.kind)
                : null, resolved_path: (_l = resolved === null || resolved === void 0 ? void 0 : resolved.path) !== null && _l !== void 0 ? _l : null, resolution_status: (_m = resolved === null || resolved === void 0 ? void 0 : resolved.resolutionStatus) !== null && _m !== void 0 ? _m : null }, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolved === null || resolved === void 0 ? void 0 : resolved.resolution)) }, (resolved === null ? {} : { limitations: resolved.limitations })));
};
var addEndpoint = function (context, input) {
    var _a, _b;
    var source = (_a = (0, JavaScriptArtifactGraphContext_js_1.sourceNodeFor)(context, input.file.path, input.value.module_key, input.value.module_runtime)) !== null && _a !== void 0 ? _a : input.asset;
    var key = (0, compactStringIdentity_js_1.compactStringIdentityKey)(input.value.value);
    var candidate = input.value.interpretation === "candidate";
    var partial = input.value.resolution === "partial";
    var candidateLimitation = "The unbound method-like argument is only a candidate; its receiver does not establish a network call.";
    var partialLimitation = "The request target is not an exact literal; the endpoint value retains the unresolved source expression.";
    var label = "".concat(input.value.kind, " ").concat(candidate ? "endpoint candidate" : "endpoint");
    var node = context.accumulator.addNode({
        kind: "endpoint",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(input.file.sha256, input.value.kind, JSON.stringify(__spreadArray(__spreadArray([
            (_b = input.value.interpretation) !== null && _b !== void 0 ? _b : "literal"
        ], (partial ? ["partial", input.value.location] : []), true), [
            key,
        ], false))),
        observations: [
            {
                label: input.value.value.length <= label.length ? input.value.value : label,
                properties: __assign(__assign({ endpoint_kind: input.value.kind, value: input.value.value, mechanism: input.value.mechanism }, (candidate ? { interpretation: input.value.interpretation } : {})), (partial ? { resolution: input.value.resolution } : {})),
                evidence: candidate
                    ? (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                        sha256: input.file.sha256,
                        path: input.file.path,
                        range: input.value.location,
                        operation: "classify-static-endpoint-candidate",
                        coverage: input.coverage,
                        confidence: "low",
                        limitations: [candidateLimitation],
                    })
                    : (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)(__assign({ sha256: input.file.sha256, path: input.file.path, range: input.value.location, operation: "discover-static-endpoint", coverage: input.coverage }, (partial ? { limitations: [partialLimitation] } : {}))),
            },
        ],
    });
    (0, JavaScriptArtifactGraphContext_js_1.addStaticInferenceEdge)(context, __assign({ source: source, target: node, file: input.file, range: input.value.location, coverage: input.coverage, relation: input.value.kind === "route" ? "exposes" : "calls", properties: __assign(__assign({ mechanism: input.value.mechanism }, (candidate ? { interpretation: input.value.interpretation } : {})), (partial ? { resolution: input.value.resolution } : {})) }, (candidate
        ? {
            confidence: "low",
            limitations: [candidateLimitation],
        }
        : partial
            ? { limitations: [partialLimitation] }
            : {})));
};
var addStorage = function (context, input) {
    var _a, _b, _c;
    var source = (_a = (0, JavaScriptArtifactGraphContext_js_1.sourceNodeFor)(context, input.file.path, input.value.module_key, input.value.module_runtime)) !== null && _a !== void 0 ? _a : input.asset;
    var node = context.accumulator.addNode({
        kind: "storage",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(input.file.sha256, input.value.kind, (_b = input.value.name) !== null && _b !== void 0 ? _b : input.value.mechanism),
        observations: [
            {
                label: (_c = input.value.name) !== null && _c !== void 0 ? _c : input.value.kind,
                properties: {
                    storage_kind: input.value.kind,
                    name: input.value.name,
                    mechanism: input.value.mechanism,
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                    sha256: input.file.sha256,
                    path: input.file.path,
                    range: input.value.location,
                    operation: "discover-static-storage",
                    coverage: input.coverage,
                }),
            },
        ],
    });
    (0, JavaScriptArtifactGraphContext_js_1.addStaticInferenceEdge)(context, {
        source: source,
        target: node,
        file: input.file,
        range: input.value.location,
        coverage: input.coverage,
        relation: "persists_to",
        properties: { mechanism: input.value.mechanism },
    });
};
var addDiscoveredRole = function (context, input) {
    var _a;
    var resolution = (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)(__assign({ declaredPath: input.value.path, sourcePath: input.file.path, context: input.value.resolution_context, files: context.filesByPath, directoryPaths: context.directoryPaths, unanalyzedFiles: context.unanalyzedFiles }, (input.value.role === "preload" ||
        (input.value.role === "renderer" &&
            input.value.resolution_context === "filesystem-expression")
        ? { runtimePathKind: "exact-file" }
        : input.value.role === "renderer" &&
            input.value.resolution_context === "module-specifier"
            ? { runtimePathKind: "url-resource" }
            : {})));
    var role = (0, JavaScriptArtifactGraphContext_js_1.createElectronRoleNode)(context, {
        kind: input.value.role === "preload" ? "electron-preload" : "electron-renderer",
        anchor: input.file,
        resolution: resolution,
        mechanism: input.value.mechanism,
        range: input.value.location,
        coverage: input.coverage,
    });
    var source = (_a = (0, JavaScriptArtifactGraphContext_js_1.sourceNodeFor)(context, input.file.path, input.value.module_key, input.value.module_runtime)) !== null && _a !== void 0 ? _a : input.asset;
    (0, JavaScriptArtifactGraphContext_js_1.addStaticInferenceEdge)(context, {
        source: source,
        target: role,
        file: input.file,
        range: input.value.location,
        coverage: input.coverage,
        relation: "loads",
        properties: { mechanism: input.value.mechanism },
    });
    (0, JavaScriptArtifactGraphContext_js_1.linkElectronRoleToAsset)(context, {
        role: role,
        anchor: input.file,
        resolution: resolution,
        range: input.value.location,
        coverage: input.coverage,
    });
};
var addSourceMapEdge = function (context, input) {
    var declaredUrlSha256 = (0, node_crypto_1.createHash)("sha256")
        .update(input.value.declared_url)
        .digest("hex");
    var resolution = (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)({
        declaredPath: input.value.declared_url,
        sourcePath: input.file.path,
        context: "url-reference",
        files: context.filesByPath,
        directoryPaths: context.directoryPaths,
        unanalyzedFiles: context.unanalyzedFiles,
    });
    var resolvedPath = resolution.resolved_path;
    var resolvedFile = resolvedPath === null ? undefined : context.filesByPath.get(resolvedPath);
    var resolvedNode = resolvedPath === null ? undefined : context.fileNodes.get(resolvedPath);
    var isAvailable = (resolvedFile === null || resolvedFile === void 0 ? void 0 : resolvedFile.kind) === "source-map" && resolvedNode !== undefined;
    var limitations = isAvailable || resolution.limitations.length > 0
        ? resolution.limitations
        : [
            "The declared reference does not identify an available source-map projection.",
        ];
    var target = context.accumulator.addNode({
        kind: "source-map",
        identity: isAvailable && resolvedNode !== undefined
            ? resolvedNode.identity
            : (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(input.file.sha256, "unresolved-source-map", declaredUrlSha256),
        observations: [
            {
                label: "source map reference",
                properties: __assign(__assign({ declared_url: input.value.declared_url, declared_url_sha256: declaredUrlSha256, resolved_path: resolvedPath, resolution_status: resolution.resolution_status }, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolution)), { available: isAvailable }),
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                    sha256: input.file.sha256,
                    path: input.file.path,
                    range: input.value.location,
                    operation: "discover-source-map",
                    coverage: input.coverage,
                    confidence: "medium",
                    limitations: limitations,
                }),
            },
        ],
    });
    (0, JavaScriptArtifactGraphContext_js_1.addStaticInferenceEdge)(context, {
        source: input.asset,
        target: target,
        file: input.file,
        range: input.value.location,
        coverage: input.coverage,
        relation: "maps_to",
        limitations: limitations,
        properties: __assign({ declared_url_sha256: declaredUrlSha256, resolved_path: resolvedPath, resolution_status: resolution.resolution_status }, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolution)),
    });
};
var resolveReference = function (context, sourcePath, reference, coverage) {
    var specifier = reference.specifier;
    if (specifier === null)
        return null;
    var isWorker = reference.kind === "worker" || reference.kind === "service-worker";
    var chunk = isWorker
        ? null
        : resolveBundlerChunkReference(context, sourcePath, reference);
    if (chunk !== null)
        return chunk;
    var module = isWorker || reference.module_runtime === undefined
        ? undefined
        : context.moduleNodes.get((0, JavaScriptArtifactGraphContext_js_1.moduleLookupKey)(sourcePath, reference.module_runtime, specifier));
    if (module !== undefined) {
        var file_1 = context.filesByPath.get(sourcePath);
        return file_1 === undefined
            ? null
            : {
                path: "".concat(sourcePath, "#module:").concat(specifier),
                file: file_1,
                node: module,
                limitations: [],
            };
    }
    // Worker scripts are URLs relative to the script, not module specifiers.
    var resolution = isWorker
        ? (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)({
            declaredPath: specifier,
            sourcePath: sourcePath,
            context: "url-reference",
            files: context.filesByPath,
            directoryPaths: context.directoryPaths,
            unanalyzedFiles: context.unanalyzedFiles,
        })
        : (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)(__assign({ declaredPath: specifier, sourcePath: sourcePath, context: "module-specifier", files: context.filesByPath, directoryPaths: context.directoryPaths, unanalyzedFiles: context.unanalyzedFiles }, ("require" === reference.kind ||
            "static-import" === reference.kind ||
            "dynamic-import" === reference.kind
            ? {
                moduleKind: (0, javascriptModuleResolutionMode_js_1.moduleResolutionModeForJavaScriptReference)(sourcePath, reference.kind),
            }
            : {})));
    var path = resolution.resolved_path;
    if (path === null) {
        var source = context.filesByPath.get(sourcePath);
        return source === undefined
            ? null
            : {
                path: null,
                file: null,
                node: isWorker
                    ? null
                    : unresolvedReferenceNode(context, source, reference, coverage, resolution),
                limitations: resolution.limitations,
                resolutionStatus: resolution.resolution_status,
                resolution: resolution,
            };
    }
    var file = context.filesByPath.get(path);
    var node = context.fileNodes.get(path);
    return file === undefined || node === undefined
        ? null
        : {
            path: path,
            file: file,
            node: node,
            limitations: resolution.limitations,
            resolutionStatus: resolution.resolution_status,
            resolution: resolution,
        };
};
var resolveBundlerChunkReference = function (context, sourcePath, reference) {
    var _a, _b, _c;
    var key = ((_a = reference.specifier) === null || _a === void 0 ? void 0 : _a.startsWith("chunk:"))
        ? reference.specifier.slice("chunk:".length)
        : null;
    if (key === null)
        return null;
    var file = context.filesByPath.get(sourcePath);
    if (file === undefined)
        return null;
    var registrations = (_c = (_b = context.analysis.files
        .find(function (_a) {
        var analyzedFile = _a.file;
        return analyzedFile.path === sourcePath;
    })) === null || _b === void 0 ? void 0 : _b.javascript) === null || _c === void 0 ? void 0 : _c.bundler_registrations.filter(function (_a) {
        var runtime = _a.runtime, modules = _a.modules;
        return reference.module_runtime === undefined
            ? reference.module_key === null
            : runtime === reference.module_runtime &&
                modules.some(function (_a) {
                    var moduleKey = _a.module_key;
                    return moduleKey === reference.module_key;
                });
    });
    if (registrations === undefined)
        return null;
    var candidates = registrations.flatMap(function (_a) {
        var runtime = _a.runtime;
        var node = context.chunkNodes.get((0, JavaScriptArtifactGraphContext_js_1.chunkLookupKey)(sourcePath, runtime, key));
        return node === undefined ? [] : [node];
    });
    var unique = __spreadArray([], new Map(candidates.map(function (node) { return [node.node_id, node]; })).values(), true);
    if (unique.length !== 1)
        return null;
    var node = unique[0];
    return node === undefined
        ? null
        : { path: "".concat(sourcePath, "#chunk:").concat(key), file: file, node: node, limitations: [] };
};
var unresolvedReferenceNode = function (context, file, reference, coverage, resolution) {
    var _a, _b;
    return context.accumulator.addNode({
        kind: "javascript-module",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "unresolved-reference", "".concat(reference.kind, ":").concat((_a = reference.specifier) !== null && _a !== void 0 ? _a : reference.expression)),
        observations: [
            {
                label: reference.specifier,
                properties: __assign(__assign({ reference_kind: reference.kind, specifier: reference.specifier, expression: reference.expression, resolution: "unresolved" }, (resolution === undefined
                    ? {}
                    : { resolution_status: resolution.resolution_status })), (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolution)),
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    range: reference.location,
                    operation: "resolve-static-reference",
                    coverage: coverage,
                    confidence: "low",
                    limitations: __spreadArray([
                        "The static reference could not be resolved within the inventoried artifact."
                    ], ((_b = resolution === null || resolution === void 0 ? void 0 : resolution.limitations) !== null && _b !== void 0 ? _b : []), true),
                }),
            },
        ],
    });
};
