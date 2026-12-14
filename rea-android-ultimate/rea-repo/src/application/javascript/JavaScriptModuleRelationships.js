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
exports.addJavaScriptSourceModules = void 0;
exports.addJavaScriptModuleRelationshipsSteps = addJavaScriptModuleRelationshipsSteps;
var node_path_1 = require("node:path");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("../../domain/javascript/javascriptApplicationEvidenceSchemas.js");
var javascriptSemanticCoverage_js_1 = require("../../domain/javascript/javascriptSemanticCoverage.js");
var javascriptSemanticResourceLimits_js_1 = require("../../domain/javascript/javascriptSemanticResourceLimits.js");
var javascriptModuleResolutionMode_js_1 = require("../../domain/javascript/javascriptModuleResolutionMode.js");
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
var JavaScriptArtifactPathResolution_js_1 = require("./JavaScriptArtifactPathResolution.js");
var javascriptExportReturnShapeProjection_js_1 = require("../../domain/javascript/javascriptExportReturnShapeProjection.js");
/** Create one path-scoped source-module identity for every analyzed source file. */
var addJavaScriptSourceModules = function (context) {
    for (var _i = 0, _a = context.analysis.files; _i < _a.length; _i++) {
        var analyzed = _a[_i];
        var file = analyzed.file, semantic = analyzed.semantic;
        var asset = context.assetNodes.get(file.path);
        var program = semantic === null || semantic === void 0 ? void 0 : semantic.ir.scopes.find(function (_a) {
            var kind = _a.kind;
            return kind === "program";
        });
        if (asset === undefined || semantic === null || program === undefined)
            continue;
        var exports_1 = semantic.ir.moduleLinks
            .flatMap(function (_a) {
            var exportedName = _a.exportedName, kind = _a.kind;
            return exportedName === null || kind === "type-import" ? [] : [exportedName];
        })
            .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
        var typeExports = semantic.ir.moduleLinks
            .flatMap(function (_a) {
            var exportedName = _a.exportedName, kind = _a.kind;
            return exportedName === null || kind !== "type-import" ? [] : [exportedName];
        })
            .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
        var retainedExports = __spreadArray([], new Set(exports_1), true);
        var source = context.accumulator.addNode({
            kind: "javascript-module",
            identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "source-module", "".concat(file.container_sha256, ":").concat(file.path)),
            observations: [
                {
                    label: file.path,
                    properties: {
                        semantic_role: "source-module",
                        source_sha256: file.sha256,
                        path: file.path,
                        logical_module_key: file.path,
                        module_format: moduleFormat(file.path, semantic.ir),
                        import_relationships: semantic.ir.moduleLinks.filter(function (_a) {
                            var kind = _a.kind;
                            return kind === "import" || kind === "require";
                        }).length,
                        type_relationships: semantic.ir.moduleLinks.filter(function (_a) {
                            var kind = _a.kind;
                            return kind === "type-import";
                        }).length,
                        export_relationships: exports_1.length,
                        export_names: retainedExports,
                        type_export_names: __spreadArray([], new Set(typeExports), true),
                        omitted_export_names: 0,
                    },
                    evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                        sha256: file.sha256,
                        path: file.path,
                        range: program.location,
                        operation: "recover-source-module",
                        coverage: semanticCoverage(semantic),
                        limitations: semantic.ir.limitations,
                    }),
                },
            ],
        });
        context.sourceModuleNodes.set(file.path, source);
        (0, JavaScriptArtifactGraphContext_js_1.addAstContainsEdge)(context, {
            source: asset,
            target: source,
            file: file,
            range: program.location,
            coverage: semanticCoverage(semantic),
            properties: { logical_module_key: file.path },
        });
    }
};
exports.addJavaScriptSourceModules = addJavaScriptSourceModules;
/** Compose bounded CommonJS and ESM binding relationships across artifact files. */
function addJavaScriptModuleRelationshipsSteps(context) {
    var omissions, _i, _a, analyzed, file, semantic, source, _b, _c, link, input;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                omissions = { selfImports: 0 };
                _i = 0, _a = context.analysis.files;
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 6];
                analyzed = _a[_i];
                file = analyzed.file, semantic = analyzed.semantic;
                source = context.sourceModuleNodes.get(file.path);
                if (semantic === null || source === undefined)
                    return [3 /*break*/, 5];
                _b = 0, _c = semantic.ir.moduleLinks;
                _d.label = 2;
            case 2:
                if (!(_b < _c.length)) return [3 /*break*/, 5];
                link = _c[_b];
                // One module can export thousands of bindings, each with return shapes.
                return [4 /*yield*/];
            case 3:
                // One module can export thousands of bindings, each with return shapes.
                _d.sent();
                if (link.kind === "type-import")
                    return [3 /*break*/, 4];
                input = { context: context, file: file, semantic: semantic, source: source, link: link };
                if (isExportLink(link))
                    addExportRelationship(input, omissions);
                else if (link.specifier !== null)
                    addImportRelationship(input, source, omissions, {
                        specifier: link.specifier,
                        importedPath: link.importedName === null ? [] : [link.importedName],
                    });
                _d.label = 4;
            case 4:
                _b++;
                return [3 /*break*/, 2];
            case 5:
                _i++;
                return [3 /*break*/, 1];
            case 6: return [2 /*return*/, omissions];
        }
    });
}
var addExportRelationship = function (input, omissions) {
    var context = input.context, file = input.file, semantic = input.semantic, source = input.source, link = input.link;
    if (link.exportedName === null)
        return;
    var baseCoverage = semanticCoverage(semantic);
    var returnShapes = (0, javascriptExportReturnShapeProjection_js_1.projectJavaScriptExportReturnShapes)({
        ir: semantic.ir,
        link: link,
        modulePath: file.path,
        baseCoverage: baseCoverage,
    });
    var exported = context.accumulator.addNode({
        kind: "javascript-module",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "module-export", (0, unicodeCodePointOrder_js_1.compositeKey)([file.container_sha256, file.path, link.exportedName])),
        observations: __spreadArray([
            {
                label: "".concat(file.path, ":").concat(link.exportedName),
                properties: {
                    semantic_role: "export-binding",
                    module_path: file.path,
                    relationship_kind: link.kind,
                    exported_name: link.exportedName,
                    local_name: link.localName,
                    imported_name: link.importedName,
                    declared_specifier: link.specifier,
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    range: link.location,
                    operation: "recover-module-export",
                    coverage: baseCoverage,
                    limitations: semantic.ir.limitations,
                }),
            }
        ], (returnShapes === null
            ? []
            : [
                {
                    label: "".concat(file.path, ":").concat(link.exportedName, ":return-shapes"),
                    properties: returnShapes.properties,
                    evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                        sha256: file.sha256,
                        path: file.path,
                        range: returnShapes.range,
                        operation: "recover-export-return-shapes",
                        coverage: returnShapes.coverage,
                        limitations: returnShapes.limitations,
                    }),
                },
            ]), true),
    });
    context.accumulator.addEdge({
        source_node_id: source.node_id,
        target_node_id: exported.node_id,
        relation: "exposes",
        properties: relationshipProperties(link, null),
        evidence: relationshipEvidence(input, "expose-module-export", []),
    });
    var origin = moduleOriginForExport(semantic.ir, link);
    if (origin !== null)
        addImportRelationship(input, exported, omissions, origin);
};
var addImportRelationship = function (input, source, omissions, origin) {
    var target = resolveModuleTarget(input, origin.specifier);
    // A specifier that resolves back to the importing module itself (a literal
    // self-import, self-require, or artifact-confined path alias)
    // cannot become an edge: the application graph forbids self-referential
    // edges, and emitting one fails result validation for the whole analysis.
    if (target.node.node_id === source.node_id) {
        omissions.selfImports += 1;
        return;
    }
    input.context.accumulator.addEdge({
        source_node_id: source.node_id,
        target_node_id: target.node.node_id,
        relation: "imports",
        properties: relationshipProperties(input.link, target, origin),
        evidence: relationshipEvidence(input, "resolve-semantic-module-relationship", target.limitations, target.status === "resolved"
            ? "high"
            : target.status === "external"
                ? "medium"
                : "low"),
    });
};
var resolveModuleTarget = function (input, specifier) {
    var _a;
    var resolution = (0, JavaScriptArtifactPathResolution_js_1.resolveArtifactPathByContext)({
        declaredPath: specifier,
        sourcePath: input.file.path,
        context: "module-specifier",
        files: input.context.filesByPath,
        directoryPaths: input.context.directoryPaths,
        unanalyzedFiles: input.context.unanalyzedFiles,
        moduleKind: (0, javascriptModuleResolutionMode_js_1.moduleResolutionModeForJavaScriptReference)(input.file.path, input.link.kind === "require" || input.link.kind === "commonjs-export"
            ? "require"
            : "static-import", input.link.resolutionMode),
    });
    if (resolution.resolution_status !== "resolved")
        return {
            node: unresolvedModuleNode(input, specifier, resolution),
            path: null,
            file: null,
            status: resolution.resolution_status,
            limitations: resolution.limitations,
            resolution: resolution,
        };
    var path = resolution.resolved_path;
    var file = input.context.filesByPath.get(path);
    var node = (_a = input.context.sourceModuleNodes.get(path)) !== null && _a !== void 0 ? _a : input.context.fileNodes.get(path);
    if (file === undefined || node === undefined)
        throw new TypeError("Resolved artifact path ".concat(path, " is absent from its graph context."));
    return {
        node: node,
        path: path,
        file: file,
        status: "resolved",
        limitations: resolution.limitations,
        resolution: resolution,
    };
};
var unresolvedModuleNode = function (input, specifier, resolution) {
    return input.context.accumulator.addNode({
        kind: "javascript-module",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(input.file.sha256, "unresolved-semantic-module", "".concat(resolution.resolution_status, ":").concat(specifier)),
        observations: [
            {
                label: specifier,
                properties: __assign({ semantic_role: "module-reference", declared_specifier: specifier, resolution_status: resolution.resolution_status }, (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(resolution)),
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                    sha256: input.file.sha256,
                    path: input.file.path,
                    range: input.link.location,
                    operation: "retain-unresolved-semantic-module",
                    coverage: semanticCoverage(input.semantic),
                    confidence: "low",
                    limitations: input.semantic.ir.limitations,
                }),
            },
        ],
    });
};
var moduleOriginForExport = function (ir, link) {
    var _a;
    if (link.specifier !== null)
        return __assign(__assign({}, (link.resolutionMode === undefined
            ? {}
            : { resolutionMode: link.resolutionMode })), { specifier: link.specifier, importedPath: link.importedName === null ? [] : [link.importedName] });
    if (link.localName === null)
        return null;
    var program = ir.scopes.find(function (_a) {
        var kind = _a.kind;
        return kind === "program";
    });
    var binding = ir.bindings.find(function (_a) {
        var name = _a.name, scopeId = _a.scopeId;
        return name === link.localName && scopeId === (program === null || program === void 0 ? void 0 : program.scopeId);
    });
    return (binding === null || binding === void 0 ? void 0 : binding.provenance.status) === "module" &&
        binding.provenance.origins.length === 1
        ? ((_a = binding.provenance.origins[0]) !== null && _a !== void 0 ? _a : null)
        : null;
};
var relationshipProperties = function (link, target, origin) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    return (__assign(__assign(__assign(__assign({ module_link_kind: link.kind }, (0, JavaScriptArtifactPathResolution_js_1.moduleResolutionModeProperties)(link.resolutionMode)), { specifier: (_a = origin === null || origin === void 0 ? void 0 : origin.specifier) !== null && _a !== void 0 ? _a : link.specifier, imported_name: (_b = origin === null || origin === void 0 ? void 0 : origin.importedPath.at(-1)) !== null && _b !== void 0 ? _b : link.importedName, imported_path: (_c = origin === null || origin === void 0 ? void 0 : origin.importedPath) !== null && _c !== void 0 ? _c : [], local_name: link.localName, exported_name: link.exportedName, resolved_path: (_d = target === null || target === void 0 ? void 0 : target.path) !== null && _d !== void 0 ? _d : null, resolution_status: (_e = target === null || target === void 0 ? void 0 : target.status) !== null && _e !== void 0 ? _e : null }), (0, JavaScriptArtifactPathResolution_js_1.artifactPathResolutionProperties)(target === null || target === void 0 ? void 0 : target.resolution)), { target_file_kind: (_g = (_f = target === null || target === void 0 ? void 0 : target.file) === null || _f === void 0 ? void 0 : _f.kind) !== null && _g !== void 0 ? _g : null, target_json_status: ((_h = target === null || target === void 0 ? void 0 : target.file) === null || _h === void 0 ? void 0 : _h.kind) === "json" || ((_j = target === null || target === void 0 ? void 0 : target.file) === null || _j === void 0 ? void 0 : _j.kind) === "package-json"
            ? jsonStatus(target.file)
            : null }));
};
var relationshipEvidence = function (input, operation, limitations, confidence) {
    if (confidence === void 0) { confidence = "high"; }
    return (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
        sha256: input.file.sha256,
        path: input.file.path,
        range: input.link.location,
        operation: operation,
        coverage: semanticCoverage(input.semantic),
        confidence: confidence,
        limitations: __spreadArray(__spreadArray(__spreadArray([], input.semantic.ir.limitations, true), (0, javascriptSemanticCoverage_js_1.semanticCoverageResourceLimits)(input.semantic.ir.coverage).map(javascriptSemanticResourceLimits_js_1.semanticResourceLimitReason), true), limitations, true),
    });
};
var semanticCoverage = function (semantic) {
    var resourceLimits = (0, javascriptSemanticCoverage_js_1.semanticCoverageResourceLimits)(semantic.ir.coverage);
    if (semantic.ir.coverage.status === "complete" && resourceLimits.length === 0)
        return (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)();
    return (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)((0, javascriptSemanticCoverage_js_1.semanticResourceLimitCoverage)(resourceLimits), semantic.ir.coverage.omittedCount);
};
var moduleFormat = function (path, ir) {
    var extension = node_path_1.posix.extname(path).toLowerCase();
    if (extension === ".mjs" || extension === ".mts")
        return "esm";
    if (extension === ".cjs" || extension === ".cts")
        return "commonjs";
    if (extension === ".ts" || extension === ".tsx")
        return "unknown";
    var esm = ir.moduleLinks.some(function (_a) {
        var kind = _a.kind;
        return ["import", "export", "re-export"].includes(kind);
    });
    var commonJs = ir.moduleLinks.some(function (_a) {
        var kind = _a.kind;
        return ["require", "commonjs-export"].includes(kind);
    });
    return esm && commonJs
        ? "mixed"
        : esm
            ? "esm"
            : commonJs
                ? "commonjs"
                : "unknown";
};
var jsonStatus = function (file) {
    if (!file.text.included)
        return "unavailable";
    try {
        JSON.parse(file.text.value);
        return "included";
    }
    catch (cause) {
        // Invalid JSON is classified without further detail.
        void cause;
        return "invalid";
    }
};
var isExportLink = function (link) {
    return link.kind === "export" ||
        link.kind === "re-export" ||
        link.kind === "commonjs-export";
};
