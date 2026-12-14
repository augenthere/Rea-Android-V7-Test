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
exports.publishFirmwareExtraction = void 0;
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var FirmwareFailures_js_1 = require("./FirmwareFailures.js");
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var SafeOutputTree_js_1 = require("../artifacts/SafeOutputTree.js");
var SafeOutputTreeCreationFailure_js_1 = require("../artifacts/SafeOutputTreeCreationFailure.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var firmwareAnalysis_js_1 = require("../domain/firmware/firmwareAnalysis.js");
/** Static, truthful continuations that use already configured capabilities. */
var GAP_CONTINUATIONS = {
    "missing-extractor-dependency": "REA installs nothing. Add the named dependency to your own environment and rerun extract_firmware on the same immutable input with a fresh output_directory to re-evaluate the affected region; otherwise it stays unextracted.",
    "unknown-chunk-handler": "If Binwalk is configured with REA_BINWALK_COMMAND, run inspect_firmware_regions on the same input for signature hypotheses. Without configured Binwalk that inspection is unavailable. Alternatively, select a materially narrower range with extract_firmware and a fresh output_directory; the region is not decoded content.",
    "encrypted-chunk": "No static extraction continues past encryption; treat the region as unexamined rather than empty or corrupt.",
    "extractor-failure": "The producer retained this chunk's extraction problem in diagnostics. Review the reported failure, then rerun extract_firmware on the same immutable input with a fresh output_directory; the region is not decoded content.",
    "depth-limited": "Rerun extract_firmware with a higher max_depth (up to 10) and a fresh output_directory to descend into this path.",
    "unpublished-entry": "The entry is retained as metadata; only regular files are published, without executable permission bits.",
};
var UNNAMED_DEPENDENCY_CONTINUATION = "The producer reported a missing extractor dependency without naming it; its identity is unavailable in this evidence. No specific installation or rerun can be prescribed from this report. Retain the gap as unextracted unless additional provider evidence establishes the dependency. REA installs nothing.";
var FirmwareRelease_js_1 = require("./FirmwareRelease.js");
/** The depth ceiling cannot be raised past the input schema maximum. */
var MAX_EXTRACTION_DEPTH = 10;
var depthContinuation = function (maxDepth, publishedChildPaths) {
    return maxDepth < MAX_EXTRACTION_DEPTH
        ? GAP_CONTINUATIONS["depth-limited"]
        : publishedChildPaths.length > 0
            ? "This extraction already ran at the lane's maximum depth. To continue, rerun extract_firmware with path set to any eligible published child below this path and a fresh output directory; each child listed here restarts the depth budget: ".concat(publishedChildPaths.map(function (path) { return JSON.stringify(path); }).join(", "), ".")
            : "This extraction already ran at the lane's maximum depth, and no published child under this path is both nonempty and within the ".concat(FirmwareRelease_js_1.FIRMWARE_LIMITS.inputBytes, "-byte firmware input limit, so the depth budget cannot be restarted from this output. Treat the region below this path as unexamined.");
};
// Use a different analyzer on the actual published child; repeating the same
// whole-child extraction with unchanged handlers would reproduce this gap.
var nestedUnknownContinuation = function (publishedFile) {
    var base = "This unknown chunk was carved from a nested extraction, so its range is relative to the published child named by this gap's input_path, not to the original input.";
    return publishedFile !== undefined &&
        publishedFile.size > 0 &&
        publishedFile.size <= FirmwareRelease_js_1.FIRMWARE_LIMITS.inputBytes
        ? "".concat(base, " Run inspect_firmware_regions with path set to that published child for signature hypotheses only if Binwalk is configured with REA_BINWALK_COMMAND. This inspection step is unavailable without configured Binwalk; retain the region as unexamined. Repeating the same whole-child extraction with unchanged handlers would not advance analysis.")
        : "".concat(base, " That published child is not a nonempty file within the ").concat(FirmwareRelease_js_1.FIRMWARE_LIMITS.inputBytes, "-byte firmware input limit, so inspect_firmware_regions cannot accept it as a fresh input; treat the region as unexamined.");
};
var emptyGap = {
    relative_path: null,
    handler: null,
    provider_id: null,
    range: null,
    root_file_range: null,
    dependencies: [],
};
var gapSortKey = function (gap) {
    var _a, _b;
    return [
        gap.input_path,
        gap.kind,
        (_a = gap.provider_id) !== null && _a !== void 0 ? _a : "",
        (_b = gap.relative_path) !== null && _b !== void 0 ? _b : "",
    ].join("\u0000");
};
/** Publish verified regular files, preserving links as metadata and rolling back failed writes. */
var publishFirmwareExtraction = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var tree, result, materialized, _i, _a, path, files, unpublished, _b, _c, entry, logicalPath, reported, sha256, cause_1, ownedTree_1, treeLease, primary, cleanupCause_1, publishedResult, cleanup;
    var _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                _g.trys.push([0, 8, , 13]);
                materialized = new Set(context.entries
                    .filter(function (entry) { return entry.kind === "file"; })
                    .map(function (entry) { return "$output/".concat(entry.relativePath); }));
                for (_i = 0, _a = context.normalized.files.keys(); _i < _a.length; _i++) {
                    path = _a[_i];
                    if (path !== "$input" && !materialized.has(path))
                        throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Reported regular file is absent from materialized output: ".concat(path));
                }
                files = [];
                unpublished = [];
                return [4 /*yield*/, SafeOutputTree_js_1.SafeOutputTree.create(context.outputDirectory)];
            case 1:
                tree = _g.sent();
                _b = 0, _c = context.entries;
                _g.label = 2;
            case 2:
                if (!(_b < _c.length)) return [3 /*break*/, 6];
                entry = _c[_b];
                if (entry.kind !== "file") {
                    unpublished.push({
                        relative_path: entry.relativePath,
                        kind: entry.kind,
                        link_target: entry.linkTarget,
                    });
                    return [3 /*break*/, 5];
                }
                logicalPath = "$output/".concat(entry.relativePath);
                reported = context.normalized.files.get(logicalPath);
                return [4 /*yield*/, context.files.hash(entry.path, context.signal)];
            case 3:
                sha256 = _g.sent();
                if (((reported === null || reported === void 0 ? void 0 : reported.sha256) !== null &&
                    (reported === null || reported === void 0 ? void 0 : reported.sha256) !== undefined &&
                    reported.sha256 !== sha256) ||
                    (context.normalized.sizes.has(logicalPath) &&
                        context.normalized.sizes.get(logicalPath) !== entry.size))
                    throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Extracted bytes disagree with provider report: ".concat(entry.relativePath));
                return [4 /*yield*/, context.files.publish(entry, sha256, tree, context.signal)];
            case 4:
                _g.sent();
                files.push({
                    relative_path: entry.relativePath,
                    path: (0, node_path_1.join)(tree.outputRoot, entry.relativePath),
                    size: entry.size,
                    sha256: sha256,
                    reported_sha256: (_d = reported === null || reported === void 0 ? void 0 : reported.sha256) !== null && _d !== void 0 ? _d : null,
                    mime_type: (_e = reported === null || reported === void 0 ? void 0 : reported.mimeType) !== null && _e !== void 0 ? _e : null,
                    analysis_depth: (_f = reported === null || reported === void 0 ? void 0 : reported.depth) !== null && _f !== void 0 ? _f : null,
                    runtime_address: null,
                    original_file_range: null,
                });
                _g.label = 5;
            case 5:
                _b++;
                return [3 /*break*/, 2];
            case 6:
                result = firmwareAnalysis_js_1.firmwareResultSchemas.extract_firmware.parse(__assign(__assign({ engine: context.engine, selection: context.selection, output_directory: tree.outputRoot, coverage: unpublished.length > 0 ? "partial" : context.normalized.coverage, files: files, unpublished_entries: unpublished, chunks: context.normalized.chunks, derivations: context.normalized.derivations, depth_limited_paths: context.normalized.depth_limited_paths, diagnostics: context.normalized.diagnostics }, extractionGaps(unpublished, files, context.normalized, context.maxDepth)), { published_bytes: files.reduce(function (sum, file) { return sum + file.size; }, 0) }));
                if (context.signal.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError("extract_firmware", {
                        cause: context.signal.reason,
                    });
                return [4 /*yield*/, tree.commit(context.signal)];
            case 7:
                _g.sent();
                return [2 /*return*/, result];
            case 8:
                cause_1 = _g.sent();
                if (cause_1 instanceof SafeOutputTreeCreationFailure_js_1.SafeOutputTreeCreationFailure)
                    tree = cause_1.tree;
                ownedTree_1 = tree;
                treeLease = ownedTree_1 === undefined
                    ? undefined
                    : new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return __awaiter(void 0, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, ownedTree_1.rollback()];
                                case 1:
                                    _a.sent();
                                    return [2 /*return*/];
                            }
                        });
                    }); });
                primary = (0, FirmwareFailures_js_1.firmwareFailure)(cause_1, "unblob", "extract_firmware", context.deadline, treeLease);
                _g.label = 9;
            case 9:
                _g.trys.push([9, 11, , 12]);
                return [4 /*yield*/, (treeLease === null || treeLease === void 0 ? void 0 : treeLease.release())];
            case 10:
                _g.sent();
                return [3 /*break*/, 12];
            case 11:
                cleanupCause_1 = _g.sent();
                publishedResult = (tree === null || tree === void 0 ? void 0 : tree.published) === true && result !== undefined
                    ? {
                        kind: "firmware",
                        result: jsonValue_js_1.jsonValueSchema.parse(result),
                    }
                    : undefined;
                cleanup = new providerCleanupError_js_1.ProviderCleanupError("unblob", [context.outputDirectory, context.workspacePath], {
                    reason: cleanupCause_1 instanceof Error
                        ? cleanupCause_1.message
                        : String(cleanupCause_1),
                    previous_error: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                }, __assign({ cause: cleanupCause_1, operation: "extract_firmware" }, (publishedResult === undefined
                    ? {}
                    : { partialObservation: publishedResult })));
                if (tree !== undefined && treeLease !== undefined)
                    context.retainCleanup(tree, treeLease, cleanup);
                if (publishedResult !== undefined)
                    primary.retainPartialObservation(publishedResult);
                throw (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, "extract_firmware").bindCleanupDependencies([primary, cleanup]);
            case 12:
                if ((tree === null || tree === void 0 ? void 0 : tree.published) === true && result !== undefined)
                    return [2 /*return*/, result];
                throw primary;
            case 13: return [2 /*return*/];
        }
    });
}); };
exports.publishFirmwareExtraction = publishFirmwareExtraction;
/** Derive explicit recovery rows from retained report facts; no new claims. */
/** Gap rows for missing-dependency reports: chunk-nested rows keep their owning chunk. */
var dependencyExtractionGaps = function (normalized, continuation) {
    // Chunk-nested dependency reports name the chunk that could not extract;
    // task-wide reports (standalone or multi-file) attach to the task.
    // One index over the chunk list keeps dependency-row resolution linear.
    var chunksByKey = new Map(normalized.chunks.map(function (chunk) { return [
        JSON.stringify([chunk.input_path, chunk.provider_id]),
        chunk,
    ]; }));
    return __spreadArray(__spreadArray(__spreadArray([], normalized.chunk_missing_dependencies.flatMap(function (_a) {
        var input_path = _a.input_path, provider_id = _a.provider_id, dependencies = _a.dependencies;
        var affected = chunksByKey.get(JSON.stringify([input_path, provider_id]));
        return [
            __assign(__assign(__assign({ kind: "missing-extractor-dependency", input_path: input_path }, emptyGap), (affected === undefined
                ? {}
                : {
                    handler: affected.handler,
                    provider_id: provider_id,
                    range: affected.range,
                    root_file_range: affected.root_file_range,
                })), { dependencies: __spreadArray([], dependencies, true), continuation_id: continuation(dependencies.length > 0
                    ? GAP_CONTINUATIONS["missing-extractor-dependency"]
                    : UNNAMED_DEPENDENCY_CONTINUATION) }),
        ];
    }), true), normalized.failed_extraction_stages
        .filter(function (_a) {
        var kind = _a.kind;
        return kind === "missing-extractor-dependency";
    })
        .map(function (_a) {
        var input_path = _a.input_path, provider_id = _a.provider_id, handler = _a.handler, dependencies = _a.dependencies;
        return (__assign(__assign({ kind: "missing-extractor-dependency", input_path: input_path }, emptyGap), { handler: handler, provider_id: provider_id, dependencies: __spreadArray([], dependencies, true), continuation_id: continuation(dependencies.length > 0
                ? GAP_CONTINUATIONS["missing-extractor-dependency"]
                : UNNAMED_DEPENDENCY_CONTINUATION) }));
    }), true), normalized.missing_dependencies.map(function (_a) {
        var input_path = _a.input_path, dependencies = _a.dependencies;
        return (__assign(__assign({ kind: "missing-extractor-dependency", input_path: input_path }, emptyGap), { dependencies: __spreadArray([], dependencies, true), continuation_id: continuation(dependencies.length > 0
                ? GAP_CONTINUATIONS["missing-extractor-dependency"]
                : UNNAMED_DEPENDENCY_CONTINUATION) }));
    }), true);
};
var extractionGaps = function (unpublished, files, normalized, maxDepth) {
    var _a;
    // Intern before row construction: N gaps retain N identities, while K unique
    // recovery instructions consume prose only K times in the public result.
    var instructions = new Map();
    var continuation = function (instruction) {
        var known = instructions.get(instruction);
        if (known !== undefined)
            return known;
        var id = (0, node_crypto_1.createHash)("sha256").update(instruction).digest("hex");
        instructions.set(instruction, id);
        return id;
    };
    var dependencyGaps = dependencyExtractionGaps(normalized, continuation);
    var publishedFiles = new Map(files.map(function (file) { return ["$output/".concat(file.relative_path), file]; }));
    var nestedContinuationId = function (inputPath) {
        return continuation(nestedUnknownContinuation(publishedFiles.get(inputPath)));
    };
    var chunkGaps = function (kind, matches) {
        return normalized.chunks.filter(matches).map(function (chunk) { return (__assign(__assign({ kind: kind, input_path: chunk.input_path }, emptyGap), { handler: chunk.handler, provider_id: chunk.provider_id, range: chunk.range, root_file_range: chunk.root_file_range, dependencies: [], continuation_id: kind === "unknown-chunk-handler" &&
                chunk.input_path.startsWith("$output/")
                ? nestedContinuationId(chunk.input_path)
                : continuation(GAP_CONTINUATIONS[kind]) })); });
    };
    // Chunks whose failure a dependency row already covers stay out of the
    // generic extractor-failure emission.
    var dependencyChunkKeys = new Set(normalized.chunk_missing_dependencies.map(function (_a) {
        var input_path = _a.input_path, provider_id = _a.provider_id;
        return JSON.stringify([input_path, provider_id]);
    }));
    // A depth ceiling can only be re-rooted through a published child that a
    // fresh firmware input could actually accept; the index is only needed
    // when a depth row will actually consult it.
    var ceilingReached = maxDepth >= MAX_EXTRACTION_DEPTH &&
        normalized.depth_limited_paths.length > 0;
    var reRootablePaths = new Map();
    if (ceilingReached)
        for (var _i = 0, _b = __spreadArray([], publishedFiles, true).sort(function (_a, _b) {
            var left = _a[0];
            var right = _b[0];
            return (left < right ? -1 : left > right ? 1 : 0);
        }); _i < _b.length; _i++) {
            var _c = _b[_i], filePath = _c[0], file = _c[1];
            var size = file.size;
            if (size <= 0 || size > FirmwareRelease_js_1.FIRMWARE_LIMITS.inputBytes)
                continue;
            // The published file itself can re-root a fresh run; so can every
            // directory containing it.
            var segments = filePath.split("/");
            while (segments.length > 1) {
                var ancestor = segments.join("/");
                var childPaths = (_a = reRootablePaths.get(ancestor)) !== null && _a !== void 0 ? _a : new Set();
                childPaths.add(file.path);
                reRootablePaths.set(ancestor, childPaths);
                segments.pop();
            }
        }
    var depthContinuationIds = new Map();
    var depthContinuationId = function (inputPath) {
        var _a;
        var existing = depthContinuationIds.get(inputPath);
        if (existing !== undefined)
            return existing;
        var id = continuation(depthContinuation(maxDepth, __spreadArray([], ((_a = reRootablePaths.get(inputPath)) !== null && _a !== void 0 ? _a : []), true).sort()));
        depthContinuationIds.set(inputPath, id);
        return id;
    };
    var gaps = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], dependencyGaps, true), normalized.failed_extraction_stages
        .filter(function (_a) {
        var kind = _a.kind;
        return kind === "extractor-failure";
    })
        .map(function (_a) {
        var input_path = _a.input_path, provider_id = _a.provider_id, handler = _a.handler;
        return (__assign(__assign({ kind: "extractor-failure", input_path: input_path }, emptyGap), { handler: handler, provider_id: provider_id, dependencies: [], continuation_id: continuation("The producer retained this extraction stage's failure in diagnostics. Review the stage report and correct the reported cause before rerunning extract_firmware on the same immutable input with a fresh output_directory; this report establishes no byte-region ownership.") }));
    }), true), chunkGaps("unknown-chunk-handler", function (chunk) { return chunk.handler === null; }), true), chunkGaps("encrypted-chunk", function (chunk) { return chunk.encrypted === true; }), true), chunkGaps("extractor-failure", function (chunk) {
        return chunk.extraction_failed === true &&
            chunk.handler !== null &&
            chunk.encrypted !== true &&
            // The chunk's own dependency row already carries its recovery; a
            // task-wide dependency names no region and replaces nothing.
            !dependencyChunkKeys.has(JSON.stringify([chunk.input_path, chunk.provider_id]));
    }), true), normalized.depth_limited_paths.map(function (input_path) { return (__assign(__assign({ kind: "depth-limited", input_path: input_path }, emptyGap), { dependencies: [], continuation_id: depthContinuationId(input_path) })); }), true), unpublished.map(function (entry) { return (__assign(__assign({ kind: "unpublished-entry", input_path: "$output/".concat(entry.relative_path) }, emptyGap), { relative_path: entry.relative_path, dependencies: [], continuation_id: continuation(GAP_CONTINUATIONS["unpublished-entry"]) })); }), true);
    gaps.sort(function (left, right) {
        return gapSortKey(left) < gapSortKey(right)
            ? -1
            : gapSortKey(left) > gapSortKey(right)
                ? 1
                : 0;
    });
    return {
        extraction_gaps: gaps,
        extraction_continuations: __spreadArray([], instructions, true).map(function (_a) {
            var instruction = _a[0], id = _a[1];
            return ({
                id: id,
                instruction: instruction,
            });
        }),
    };
};
