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
exports.addJavaScriptBundlerNodes = void 0;
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
/** Project Webpack/Rspack AST literals and disclose unrepresentable relationships. */
var addJavaScriptBundlerNodes = function (context) {
    var selfAsyncChunks = 0;
    for (var _i = 0, _a = context.analysis.files; _i < _a.length; _i++) {
        var analyzed = _a[_i];
        var file = analyzed.file, javascript = analyzed.javascript;
        var asset = context.assetNodes.get(file.path);
        if (javascript === null || asset === undefined)
            continue;
        var coverage = (0, JavaScriptArtifactGraphContext_js_1.javascriptAnalysisCoverage)(javascript);
        var records = [];
        for (var _b = 0, _c = javascript.bundler_registrations; _b < _c.length; _b++) {
            var registration = _c[_b];
            var input = {
                file: file,
                registration: registration,
                coverage: coverage,
                limitations: javascript.limitations,
            };
            var chunk = createBundlerChunkNode(context, input);
            (0, JavaScriptArtifactGraphContext_js_1.addAstContainsEdge)(context, {
                source: asset,
                target: chunk,
                file: file,
                range: registration.location,
                coverage: coverage,
                properties: { bundler: registration.bundler },
            });
            for (var _d = 0, _e = registration.chunk_keys; _d < _e.length; _d++) {
                var key = _e[_d];
                context.chunkNodes.set((0, JavaScriptArtifactGraphContext_js_1.chunkLookupKey)(file.path, registration.runtime, key), chunk);
            }
            records.push({ file: file, registration: registration, chunk: chunk, coverage: coverage });
            addBundlerModuleNodes(context, __assign(__assign({}, input), { chunk: chunk }));
        }
        for (var _f = 0, records_1 = records; _f < records_1.length; _f++) {
            var record = records_1[_f];
            selfAsyncChunks += addBundlerRuntimeEdges(context, record);
        }
    }
    return (0, JavaScriptArtifactGraphContext_js_1.selfReferenceOmissions)(selfAsyncChunks, ["bundler async-chunk reference", "bundler async-chunk references"], "the requesting chunk");
};
exports.addJavaScriptBundlerNodes = addJavaScriptBundlerNodes;
var createBundlerChunkNode = function (context, input) {
    var file = input.file, registration = input.registration, coverage = input.coverage, limitations = input.limitations;
    var chunkKey = "".concat(registration.runtime, ":").concat(registration.chunk_keys.join(","));
    return context.accumulator.addNode({
        kind: "javascript-chunk",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "bundler-chunk", (0, unicodeCodePointOrder_js_1.compositeKey)([registration.runtime, registration.chunk_keys])),
        observations: [
            {
                label: chunkKey,
                properties: {
                    path: file.path,
                    bundler: registration.bundler,
                    runtime: registration.runtime,
                    chunk_keys: registration.chunk_keys,
                    unknown_chunk_keys: registration.unknown_chunk_keys,
                    runtime_require_name: registration.runtime_require_name,
                    runtime_module_cache_status: registration.runtime_module_cache_status,
                    entry_module_keys: registration.entry_module_keys,
                    unknown_entry_module_keys: registration.unknown_entry_module_keys,
                    async_chunk_keys: registration.async_chunk_keys,
                    unknown_async_chunk_keys: registration.unknown_async_chunk_keys,
                    module_count: registration.modules.length,
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    range: registration.location,
                    operation: "extract-bundler-registration",
                    coverage: coverage,
                    limitations: limitations,
                }),
            },
        ],
    });
};
var addBundlerModuleNodes = function (context, input) {
    var file = input.file, registration = input.registration, chunk = input.chunk, coverage = input.coverage, limitations = input.limitations;
    for (var _i = 0, _a = registration.modules; _i < _a.length; _i++) {
        var moduleValue = _a[_i];
        var module_1 = context.accumulator.addNode({
            kind: "javascript-module",
            identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "".concat(registration.runtime, ":module"), moduleValue.module_key),
            observations: [
                {
                    label: moduleValue.module_key,
                    properties: {
                        path: file.path,
                        bundler: registration.bundler,
                        runtime: registration.runtime,
                        chunk_keys: registration.chunk_keys,
                        module_key: moduleValue.module_key,
                        factory_require_name: moduleValue.factory_require_name,
                        runtime_entry: registration.entry_module_keys.includes(moduleValue.module_key),
                        source_sha256: moduleValue.source_sha256,
                        structural_fingerprint_sha256: moduleValue.structural_fingerprint_sha256,
                        structural_fingerprint_algorithm: moduleValue.structural_fingerprint_algorithm,
                        exports: moduleValue.exports,
                    },
                    evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                        sha256: file.sha256,
                        path: file.path,
                        range: moduleValue.location,
                        operation: "extract-bundler-module",
                        coverage: coverage,
                        limitations: limitations,
                    }),
                },
            ],
        });
        context.moduleNodes.set((0, JavaScriptArtifactGraphContext_js_1.moduleLookupKey)(file.path, registration.runtime, moduleValue.module_key), module_1);
        (0, JavaScriptArtifactGraphContext_js_1.addAstContainsEdge)(context, {
            source: chunk,
            target: module_1,
            file: file,
            range: moduleValue.location,
            coverage: coverage,
            properties: {
                bundler: registration.bundler,
                runtime: registration.runtime,
                chunk_keys: registration.chunk_keys,
                module_key: moduleValue.module_key,
            },
        });
    }
};
var addBundlerRuntimeEdges = function (context, record) {
    var selfAsyncChunks = 0;
    var file = record.file, registration = record.registration, chunk = record.chunk, coverage = record.coverage;
    for (var _i = 0, _a = registration.entry_module_keys; _i < _a.length; _i++) {
        var moduleKey = _a[_i];
        var resolved = context.moduleNodes.get((0, JavaScriptArtifactGraphContext_js_1.moduleLookupKey)(file.path, registration.runtime, moduleKey));
        var target = resolved !== null && resolved !== void 0 ? resolved : unresolvedBundlerModuleNode(context, record, moduleKey);
        context.accumulator.addEdge({
            source_node_id: chunk.node_id,
            target_node_id: target.node_id,
            relation: "loads",
            properties: {
                kind: "bundler-entry-module",
                bundler: registration.bundler,
                runtime: registration.runtime,
                module_key: moduleKey,
                resolution_status: resolved === undefined ? "not-found" : "resolved",
            },
            evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                sha256: file.sha256,
                path: file.path,
                range: registration.location,
                operation: "resolve-bundler-entry-module",
                coverage: coverage,
                confidence: resolved === undefined ? "low" : "high",
            }),
        });
    }
    for (var _b = 0, _c = registration.async_chunk_keys; _b < _c.length; _b++) {
        var chunkKey = _c[_b];
        var lookup = (0, JavaScriptArtifactGraphContext_js_1.chunkLookupKey)(file.path, registration.runtime, chunkKey);
        var resolved = context.chunkNodes.get(lookup);
        if ((resolved === null || resolved === void 0 ? void 0 : resolved.node_id) === chunk.node_id) {
            selfAsyncChunks++;
            continue;
        }
        var target = resolved !== null && resolved !== void 0 ? resolved : unresolvedBundlerChunkNode(context, record, chunkKey);
        context.accumulator.addEdge({
            source_node_id: chunk.node_id,
            target_node_id: target.node_id,
            relation: "imports",
            properties: {
                kind: "bundler-async-chunk",
                bundler: registration.bundler,
                runtime: registration.runtime,
                chunk_key: chunkKey,
                resolution_status: resolved === undefined ? "not-found" : "resolved",
            },
            evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                sha256: file.sha256,
                path: file.path,
                range: registration.location,
                operation: "resolve-bundler-async-chunk",
                coverage: coverage,
                confidence: resolved === undefined ? "low" : "high",
            }),
        });
    }
    return selfAsyncChunks;
};
var unresolvedBundlerModuleNode = function (context, record, moduleKey) {
    return context.accumulator.addNode({
        kind: "javascript-module",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(record.file.sha256, "".concat(record.registration.runtime, ":unresolved-entry-module"), moduleKey),
        observations: [
            {
                label: moduleKey,
                properties: {
                    semantic_role: "bundler-module-reference",
                    bundler: record.registration.bundler,
                    runtime: record.registration.runtime,
                    module_key: moduleKey,
                    resolution_status: "not-found",
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                    sha256: record.file.sha256,
                    path: record.file.path,
                    range: record.registration.location,
                    operation: "retain-unresolved-bundler-entry-module",
                    coverage: record.coverage,
                    confidence: "low",
                }),
            },
        ],
    });
};
var unresolvedBundlerChunkNode = function (context, record, chunkKey) {
    return context.accumulator.addNode({
        kind: "javascript-chunk",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(record.file.sha256, "".concat(record.registration.runtime, ":unresolved-async-chunk"), chunkKey),
        observations: [
            {
                label: chunkKey,
                properties: {
                    semantic_role: "bundler-chunk-reference",
                    bundler: record.registration.bundler,
                    runtime: record.registration.runtime,
                    chunk_key: chunkKey,
                    resolution_status: "not-found",
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence)({
                    sha256: record.file.sha256,
                    path: record.file.path,
                    range: record.registration.location,
                    operation: "retain-unresolved-bundler-async-chunk",
                    coverage: record.coverage,
                    confidence: "low",
                }),
            },
        ],
    });
};
