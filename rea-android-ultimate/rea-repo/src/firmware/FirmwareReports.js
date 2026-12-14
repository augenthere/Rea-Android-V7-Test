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
exports.normalizeUnblobReport = exports.normalizeBinwalkReport = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var digests_js_1 = require("../domain/digests.js");
var canonicalOrdering_js_1 = require("../domain/canonicalOrdering.js");
var FirmwareFiles_js_1 = require("./FirmwareFiles.js");
var integer = zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
var signature = zod_1.z.object({
    id: zod_1.z.string().min(1),
    offset: integer,
    size: integer,
    name: zod_1.z.string(),
    description: zod_1.z.string(),
    confidence: zod_1.z.number().int().min(0).max(255),
    always_display: zod_1.z.boolean(),
    extraction_declined: zod_1.z.boolean(),
});
var scan = zod_1.z.array(zod_1.z.object({
    Analysis: zod_1.z.object({
        file_path: zod_1.z.string(),
        file_map: zod_1.z.array(signature),
        extractions: zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema),
    }),
}));
var report = zod_1.z.object({ __typename__: zod_1.z.string() }).catchall(jsonValue_js_1.jsonValueSchema);
var task = zod_1.z.object({
    path: zod_1.z.string(),
    depth: integer,
    blob_id: zod_1.z.string(),
    is_multi_file: zod_1.z.boolean(),
});
var extraction = zod_1.z.array(zod_1.z.object({ task: task, reports: zod_1.z.array(report), subtasks: zod_1.z.array(task) }));
var stat = zod_1.z.object({
    __typename__: zod_1.z.literal("StatReport"),
    path: zod_1.z.string(),
    size: integer,
    is_dir: zod_1.z.boolean(),
    is_file: zod_1.z.boolean(),
    is_link: zod_1.z.boolean(),
    link_target: zod_1.z.string().nullable(),
});
var multiFile = zod_1.z.object({
    id: zod_1.z.string(),
    handler_name: zod_1.z.string(),
    name: zod_1.z.string(),
    paths: zod_1.z.array(zod_1.z.string()),
    extraction_reports: zod_1.z.array(jsonValue_js_1.jsonValueSchema),
});
var hashes = zod_1.z.object({ sha256: digests_js_1.digestSchema });
/**
 * The provider's structured missing-dependency report. Non-strict on purpose:
 * unfamiliar extra fields stay in retained diagnostics, only the dependency
 * names are derived here.
 */
var missingDependency = zod_1.z.object({
    __typename__: zod_1.z.literal("ExtractorDependencyNotFoundReport"),
    dependencies: zod_1.z.array(zod_1.z.string()),
});
var region = zod_1.z.object({
    id: zod_1.z.string(),
    start_offset: integer,
    end_offset: integer,
    size: integer,
});
var known = new Set([
    "StatReport",
    "HashReport",
    "FileMagicReport",
    "RandomnessReport",
    "ChunkReport",
    "UnknownChunkReport",
    "CarveDirectoryReport",
    "MultiFileReport",
]);
var dependencyFailure = zod_1.z.object({
    __typename__: zod_1.z.literal("ExtractorDependencyNotFoundReport"),
    dependencies: zod_1.z.array(zod_1.z.string().min(1)).min(1),
});
/** Collect the named extractors from any dependency report nested in one value. */
var missingDependencies = function (value) {
    // Producer-controlled name volume must not make deduplication quadratic;
    // a Set keeps collection linear and uniqueSorted restores canonical order.
    var found = new Set();
    var visit = function (node) {
        if (Array.isArray(node)) {
            for (var _i = 0, node_1 = node; _i < node_1.length; _i++) {
                var item = node_1[_i];
                visit(item);
            }
            return;
        }
        if (typeof node !== "object" || node === null)
            return;
        var failure = dependencyFailure.safeParse(node);
        if (failure.success) {
            for (var _a = 0, _b = failure.data.dependencies; _a < _b.length; _a++) {
                var dependency = _b[_a];
                found.add(dependency);
            }
            return;
        }
        for (var _c = 0, _d = Object.values(node); _c < _d.length; _c++) {
            var child = _d[_c];
            visit(child);
        }
    };
    visit(value);
    return __spreadArray([], found, true);
};
/**
 * Name the missing extractors and the producing stage for one extraction
 * problem so a caller can act without decoding the raw report. The original
 * report stays retained alongside the normalized fields.
 */
var extractionDiagnostic = function (inputPath, stage, report) {
    var dependencies = missingDependencies(report);
    return __assign(__assign(__assign({ input_path: inputPath }, (stage === null ? {} : { stage: stage })), (dependencies.length === 0
        ? {}
        : { missing_dependencies: dependencies })), { report: report });
};
/** Interpret the pinned Binwalk report without inventing validated region lengths. */
var normalizeBinwalkReport = function (raw, inputPath, size) {
    var _a;
    var records = scan.parse(raw);
    var analysis = (_a = records[0]) === null || _a === void 0 ? void 0 : _a.Analysis;
    if (records.length !== 1 ||
        (analysis === null || analysis === void 0 ? void 0 : analysis.file_path) !== inputPath ||
        Object.keys(analysis.extractions).length !== 0)
        throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_firmware_regions", "Expected one inspection-only report for the selected immutable input");
    return analysis.file_map.map(function (hit) {
        if (hit.offset >= size || hit.size > size - hit.offset)
            throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_firmware_regions", "Reported region lies outside the selected file");
        return {
            provider_id: hit.id,
            offset: hit.offset,
            reported_size: hit.size,
            signature: hit.name,
            description: hit.description,
            reported_confidence: hit.confidence,
            size_basis: "provider_reported_validation_unknown",
        };
    });
};
exports.normalizeBinwalkReport = normalizeBinwalkReport;
/** Normalize Unblob's unordered task graph, retaining unknown and failed analyses. */
var normalizeUnblobReport = function (raw, context) {
    var _a, _b, _c, _d, _e, _f;
    var records = extraction.parse(raw);
    var logical = function (path) {
        return (0, FirmwareFiles_js_1.firmwareLogicalPath)(path, context.inputPath, context.outputRoot);
    };
    var roots = records.filter(function (_a) {
        var item = _a.task;
        return item.path === context.inputPath && item.depth === 0;
    });
    if (roots.length !== 1)
        throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Expected exactly one selected input task");
    var rootHash = (_a = roots[0]) === null || _a === void 0 ? void 0 : _a.reports.find(function (r) { return r.__typename__ === "HashReport"; });
    if (rootHash === undefined ||
        hashes.parse(rootHash).sha256 !== context.sha256)
        throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Unblob input hash disagrees with selected snapshot");
    var files = new Map();
    var sizes = new Map();
    var depths = [];
    var failedExtractionStages = [];
    var diagnostics = [];
    var blobOrigins = new Map();
    var addBlobOrigin = function (parentPath, id, origin) {
        var key = JSON.stringify([parentPath, id]);
        if (blobOrigins.has(key))
            throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Duplicate blob identity in parent task: ".concat(parentPath, " (").concat(id, ")"));
        blobOrigins.set(key, origin);
    };
    var chunks = [];
    var seen = new Set();
    var taskFailures = new Set();
    var missingDependencies = new Map();
    /** Dependencies reported by one chunk's extraction, keyed with its chunk id. */
    var chunkMissingDependencies = new Map();
    var dependencyNames = function (reports) {
        var names = new Set();
        var unnamed = false;
        var reported = false;
        for (var _i = 0, reports_1 = reports; _i < reports_1.length; _i++) {
            var item = reports_1[_i];
            var parsed = missingDependency.safeParse(item);
            if (!parsed.success)
                continue;
            reported = true;
            if (parsed.data.dependencies.length === 0 ||
                parsed.data.dependencies.includes(""))
                unnamed = true;
            for (var _a = 0, _b = parsed.data.dependencies; _a < _b.length; _a++) {
                var name_1 = _b[_a];
                if (name_1 !== "")
                    names.add(name_1);
            }
        }
        return reported ? { names: names, unnamed: unnamed } : null;
    };
    var dependencyRows = function (facts) { return __spreadArray(__spreadArray([], (facts.names.size > 0
        ? [{ dependencies: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray([], facts.names, true)) }]
        : []), true), (facts.unnamed ? [{ dependencies: [] }] : []), true); };
    var noteMissingDependencies = function (path, reports) {
        var _a;
        var names = dependencyNames(reports);
        // null means no accepted failure; [] means a definite dependency failure
        // whose executable identity the producer left unavailable.
        if (names === null)
            return;
        var known = (_a = missingDependencies.get(path)) !== null && _a !== void 0 ? _a : {
            names: new Set(),
            unnamed: false,
        };
        for (var _i = 0, _b = names.names; _i < _b.length; _i++) {
            var name_2 = _b[_i];
            known.names.add(name_2);
        }
        known.unnamed || (known.unnamed = names.unnamed);
        missingDependencies.set(path, known);
    };
    var noteChunkMissingDependencies = function (path, chunkId, reports) {
        var _a;
        var names = dependencyNames(reports);
        if (names === null)
            return;
        var key = JSON.stringify([path, chunkId]);
        var known = (_a = chunkMissingDependencies.get(key)) !== null && _a !== void 0 ? _a : {
            names: new Set(),
            unnamed: false,
        };
        for (var _i = 0, _b = names.names; _i < _b.length; _i++) {
            var name_3 = _b[_i];
            known.names.add(name_3);
        }
        known.unnamed || (known.unnamed = names.unnamed);
        chunkMissingDependencies.set(key, known);
    };
    for (var _i = 0, records_1 = records; _i < records_1.length; _i++) {
        var record = records_1[_i];
        var path = logical(record.task.path);
        if (seen.has(path))
            throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Duplicate analysis task: ".concat(path));
        seen.add(path);
        if (record.task.depth >= context.maxDepth)
            depths.push(path);
        var metadata = record.reports.find(function (r) { return r.__typename__ === "StatReport"; });
        if (metadata === undefined)
            throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Missing StatReport: ".concat(path));
        var parsedStat = stat.parse(metadata);
        if (parsedStat.path !== record.task.path)
            throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "StatReport is bound to another task: ".concat(path));
        if (path === "$input" && parsedStat.size !== context.length)
            throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Unblob input size disagrees with selected snapshot");
        if (path === "$input" &&
            (!parsedStat.is_file || parsedStat.is_link || parsedStat.is_dir))
            throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Selected input was not reported as a regular file");
        sizes.set(path, parsedStat.size);
        var hash = record.reports.find(function (r) { return r.__typename__ === "HashReport"; });
        var magic = record.reports.find(function (r) { return r.__typename__ === "FileMagicReport"; });
        if (parsedStat.is_file && !parsedStat.is_link)
            files.set(path, {
                sha256: hash === undefined ? null : hashes.parse(hash).sha256,
                mimeType: magic === undefined
                    ? null
                    : zod_1.z.object({ mime_type: zod_1.z.string() }).parse(magic).mime_type,
                depth: record.task.depth,
            });
        for (var _g = 0, _h = record.reports; _g < _h.length; _g++) {
            var item = _h[_g];
            if (!known.has(item.__typename__))
                diagnostics.push(jsonValue_js_1.jsonValueSchema.parse({ input_path: path, report: item }));
            noteMissingDependencies(path, [item]);
            if (item.__typename__ === "ExtractorExecutionErrorReport" &&
                !taskFailures.has(path)) {
                taskFailures.add(path);
                failedExtractionStages.push({
                    input_path: path,
                    provider_id: null,
                    handler: null,
                    dependencies: [],
                    kind: "extractor-failure",
                });
            }
            if (item.__typename__ === "ChunkReport" ||
                item.__typename__ === "UnknownChunkReport") {
                var parsed = region.parse(item);
                if (parsed.end_offset <= parsed.start_offset ||
                    parsed.end_offset > parsedStat.size ||
                    parsed.size !== parsed.end_offset - parsed.start_offset)
                    throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Invalid chunk bounds for ".concat(path));
                var detail = item.__typename__ === "ChunkReport"
                    ? zod_1.z
                        .object({
                        handler_name: zod_1.z.string(),
                        is_encrypted: zod_1.z.boolean(),
                        extraction_reports: zod_1.z.array(jsonValue_js_1.jsonValueSchema),
                    })
                        .parse(item)
                    : null;
                var extractionFailed = detail !== null && detail.extraction_reports.length > 0;
                if (detail !== null)
                    for (var _j = 0, _k = detail.extraction_reports; _j < _k.length; _j++) {
                        var problem = _k[_j];
                        diagnostics.push(extractionDiagnostic(path, detail.handler_name, jsonValue_js_1.jsonValueSchema.parse(problem)));
                        // Nested under one chunk: keep the owning chunk, not the whole task.
                        noteChunkMissingDependencies(path, parsed.id, [problem]);
                    }
                addBlobOrigin(path, parsed.id, {
                    handler: (_b = detail === null || detail === void 0 ? void 0 : detail.handler_name) !== null && _b !== void 0 ? _b : null,
                    range: { offset: parsed.start_offset, length: parsed.size },
                });
                chunks.push({
                    input_path: path,
                    provider_id: parsed.id,
                    range: { offset: parsed.start_offset, length: parsed.size },
                    handler: (_c = detail === null || detail === void 0 ? void 0 : detail.handler_name) !== null && _c !== void 0 ? _c : null,
                    encrypted: (_d = detail === null || detail === void 0 ? void 0 : detail.is_encrypted) !== null && _d !== void 0 ? _d : null,
                    extraction_failed: extractionFailed,
                    root_file_range: path === "$input"
                        ? {
                            offset: context.offset + parsed.start_offset,
                            length: parsed.size,
                        }
                        : null,
                });
            }
            if (item.__typename__ === "MultiFileReport") {
                var parsed = multiFile.parse(item);
                addBlobOrigin(path, parsed.id, {
                    handler: parsed.handler_name,
                    range: null,
                });
                if (parsed.extraction_reports.length > 0) {
                    diagnostics.push(extractionDiagnostic(path, parsed.handler_name, jsonValue_js_1.jsonValueSchema.parse(item)));
                    // The report owns its failure and dependencies. A produced subtask
                    // is a derivation, not a new owner for the parent's report.
                    var dependencies = dependencyNames(parsed.extraction_reports);
                    var rows = dependencies === null
                        ? [{ dependencies: [] }]
                        : dependencyRows(dependencies);
                    for (var _l = 0, rows_1 = rows; _l < rows_1.length; _l++) {
                        var row = rows_1[_l];
                        failedExtractionStages.push({
                            input_path: path,
                            provider_id: parsed.id,
                            handler: parsed.handler_name,
                            dependencies: dependencies === null
                                ? []
                                : (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray([], row.dependencies, true)),
                            kind: dependencies === null
                                ? "extractor-failure"
                                : "missing-extractor-dependency",
                        });
                    }
                }
            }
        }
    }
    var recordsByPath = new Map(records.map(function (record) { return [record.task.path, record.task]; }));
    var derivations = records.flatMap(function (record) {
        return record.subtasks.map(function (child) {
            var _a, _b;
            var parentPath = logical(record.task.path);
            var childPath = logical(child.path);
            if (!seen.has(childPath))
                throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Missing child task: ".concat(childPath));
            var reportedChild = recordsByPath.get(child.path);
            if ((reportedChild === null || reportedChild === void 0 ? void 0 : reportedChild.depth) !== child.depth ||
                reportedChild.blob_id !== child.blob_id ||
                reportedChild.is_multi_file !== child.is_multi_file)
                throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Child task identity disagrees with its analysis: ".concat(childPath));
            var origin = blobOrigins.get(JSON.stringify([parentPath, child.blob_id]));
            return {
                parent_path: parentPath,
                child_path: childPath,
                provider_blob_id: child.blob_id,
                handler: (_a = origin === null || origin === void 0 ? void 0 : origin.handler) !== null && _a !== void 0 ? _a : null,
                parent_file_range: (_b = origin === null || origin === void 0 ? void 0 : origin.range) !== null && _b !== void 0 ? _b : null,
            };
        });
    });
    var reachable = new Set(["$input"]);
    var pending = ["$input"];
    var childrenByParent = new Map();
    for (var _m = 0, derivations_1 = derivations; _m < derivations_1.length; _m++) {
        var edge = derivations_1[_m];
        var children = (_e = childrenByParent.get(edge.parent_path)) !== null && _e !== void 0 ? _e : [];
        children.push(edge.child_path);
        childrenByParent.set(edge.parent_path, children);
    }
    while (pending.length > 0) {
        var parent_1 = pending.pop();
        for (var _o = 0, _p = (_f = childrenByParent.get(parent_1 !== null && parent_1 !== void 0 ? parent_1 : "")) !== null && _f !== void 0 ? _f : []; _o < _p.length; _o++) {
            var child = _p[_o];
            if (reachable.has(child))
                continue;
            reachable.add(child);
            pending.push(child);
        }
    }
    if (reachable.size !== seen.size)
        throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Report contains tasks disconnected from the selected input");
    return {
        files: files,
        sizes: sizes,
        chunks: chunks,
        derivations: derivations,
        depth_limited_paths: depths.sort(),
        failed_extraction_stages: failedExtractionStages.sort(function (left, right) {
            var _a, _b, _c, _d;
            return "".concat(left.input_path, "\0").concat((_a = left.provider_id) !== null && _a !== void 0 ? _a : "") <
                "".concat(right.input_path, "\0").concat((_b = right.provider_id) !== null && _b !== void 0 ? _b : "")
                ? -1
                : "".concat(left.input_path, "\0").concat((_c = left.provider_id) !== null && _c !== void 0 ? _c : "") >
                    "".concat(right.input_path, "\0").concat((_d = right.provider_id) !== null && _d !== void 0 ? _d : "")
                    ? 1
                    : 0;
        }),
        diagnostics: diagnostics,
        missing_dependencies: __spreadArray([], missingDependencies.entries(), true).flatMap(function (_a) {
            var input_path = _a[0], facts = _a[1];
            return dependencyRows(facts).map(function (_a) {
                var dependencies = _a.dependencies;
                return ({
                    input_path: input_path,
                    dependencies: dependencies,
                });
            });
        })
            .sort(function (left, right) {
            return left.input_path < right.input_path
                ? -1
                : left.input_path > right.input_path
                    ? 1
                    : 0;
        }),
        chunk_missing_dependencies: __spreadArray([], chunkMissingDependencies.entries(), true).flatMap(function (_a) {
            var key = _a[0], facts = _a[1];
            var _b = JSON.parse(key), input_path = _b[0], provider_id = _b[1];
            return dependencyRows(facts).map(function (_a) {
                var dependencies = _a.dependencies;
                return ({
                    input_path: input_path,
                    provider_id: provider_id,
                    dependencies: dependencies,
                });
            });
        })
            .sort(function (left, right) {
            return "".concat(left.input_path, "\0").concat(left.provider_id) <
                "".concat(right.input_path, "\0").concat(right.provider_id)
                ? -1
                : "".concat(left.input_path, "\0").concat(left.provider_id) >
                    "".concat(right.input_path, "\0").concat(right.provider_id)
                    ? 1
                    : 0;
        }),
        coverage: depths.length > 0 ||
            diagnostics.length > 0 ||
            chunks.some(function (c) { return c.handler === null || c.encrypted === true; })
            ? "partial"
            : "complete",
    };
};
exports.normalizeUnblobReport = normalizeUnblobReport;
