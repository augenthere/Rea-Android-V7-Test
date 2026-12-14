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
exports.publishWebScripts = void 0;
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var node_stream_1 = require("node:stream");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var ArtifactPaths_js_1 = require("../../artifacts/ArtifactPaths.js");
var SafeOutputTree_js_1 = require("../../artifacts/SafeOutputTree.js");
var SafeOutputTreeCreationFailure_js_1 = require("../../artifacts/SafeOutputTreeCreationFailure.js");
var browserNetworkEvidence_js_1 = require("../../domain/browserNetworkEvidence.js");
var webScriptExport_js_1 = require("../../domain/webScriptExport.js");
var webScriptExportPlan_js_1 = require("../../domain/webScriptExportPlan.js");
var webScriptExportError_js_1 = require("../../domain/webScriptExportError.js");
var LIMITATIONS = [
    "Only script bytes retained in this capture are exported. Sources are not refetched or executed, and a response or Debugger source does not prove execution.",
    "Ordinary unambiguous URL paths preserve relative module layouts by origin, including case-distinct spellings. Query variants, exact path collisions, file/directory prefixes, inline sources, and unrepresentable paths are isolated. A case-distinct pair is isolated only when the destination filesystem cannot store both spellings; the record names that pair. Browser module relationships of isolated paths remain unknown.",
    "Local JavaScript analysis does not implement browser import maps, root-relative URL resolution, remote URL loading, or browser runtime behavior. It may strip import queries and fragments; isolated variants are not canonical targets.",
    "Source-map declarations are retained as metadata. No source maps or missing dependencies are fetched or reconstructed.",
    "Scenario response bytes preserve the output of Playwright's Response.body() API; any source-body provenance caveat from the capture is retained in this manifest. Debugger sources are the exposed text encoded as UTF-8. Redacted bytes are exported exactly as retained, and may no longer parse as JavaScript.",
];
/** Exclusively publish verified bytes and a manifest, rolling back partial work. */
var publishWebScripts = function (input, capture, captureSha256, options) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, options.resources.run(function () { return __awaiter(void 0, void 0, void 0, function () {
                var planned, scenarioResponseBodyCaptured, responseBodyProvenanceLimitations, tree, result, records, _i, _a, _b, index, item, _c, _d, manifest, bytes, digest, cause_1, cleanup, cleanupCause, diagnostic, error;
                var _e, _f, _g;
                return __generator(this, function (_h) {
                    switch (_h.label) {
                        case 0:
                            planned = (0, webScriptExportPlan_js_1.planWebScriptExport)(capture.scripts);
                            scenarioResponseBodyCaptured = capture.kind === "browser-scenario" &&
                                capture.scripts.some(function (script) {
                                    return script.source.kind === "scenario-response" &&
                                        script.content.state === "captured" &&
                                        (script.content.representation === "playwright-response-body-bytes" ||
                                            script.content.representation === "browser-decoded-response-bytes");
                                });
                            responseBodyProvenanceLimitations = scenarioResponseBodyCaptured &&
                                !capture.limitations.includes(browserNetworkEvidence_js_1.PLAYWRIGHT_RESPONSE_BODY_PROVENANCE_LIMITATION)
                                ? [browserNetworkEvidence_js_1.PLAYWRIGHT_RESPONSE_BODY_PROVENANCE_LIMITATION]
                                : [];
                            _h.label = 1;
                        case 1:
                            _h.trys.push([1, 9, , 12]);
                            return [4 /*yield*/, SafeOutputTree_js_1.SafeOutputTree.create(input.output_directory)];
                        case 2:
                            tree = _h.sent();
                            (_e = options.signal) === null || _e === void 0 ? void 0 : _e.throwIfAborted();
                            records = [];
                            _i = 0, _a = planned.entries();
                            _h.label = 3;
                        case 3:
                            if (!(_i < _a.length)) return [3 /*break*/, 6];
                            _b = _a[_i], index = _b[0], item = _b[1];
                            (_f = options.signal) === null || _f === void 0 ? void 0 : _f.throwIfAborted();
                            _d = (_c = records).push;
                            return [4 /*yield*/, publishPlannedScript(tree, item, index, options.signal)];
                        case 4:
                            _d.apply(_c, [_h.sent()]);
                            _h.label = 5;
                        case 5:
                            _i++;
                            return [3 /*break*/, 3];
                        case 6:
                            manifest = webScriptExport_js_1.webScriptExportManifestSchema.parse({
                                capture_path: input.capture_path,
                                capture_sha256: captureSha256,
                                capture_kind: capture.kind,
                                source_evidence_id: capture.sourceEvidenceId,
                                capture_completeness: capture.completeness,
                                output_directory: tree.outputRoot,
                                analysis_input: records.some(function (_a) {
                                    var content = _a.content;
                                    return content.state === "exported";
                                })
                                    ? { input_path: (0, node_path_1.join)(tree.outputRoot, "files"), format: "directory" }
                                    : null,
                                scripts: records,
                                limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray([], capture.limitations, true), responseBodyProvenanceLimitations, true), LIMITATIONS, true), (records.some(function (_a) {
                                    var content = _a.content;
                                    return content.state === "exported";
                                })
                                    ? []
                                    : [
                                        "No script bytes were exportable. Include script sources in inspect_web_page or select response_body in capture_browser_scenario, then capture again.",
                                    ]), true),
                            });
                            bytes = Buffer.from("".concat(JSON.stringify(manifest, null, 2), "\n"));
                            digest = (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
                            result = webScriptExport_js_1.webScriptExportResultSchema.parse(__assign(__assign({}, manifest), { manifest: {
                                    path: (0, node_path_1.join)(tree.outputRoot, "manifest.json"),
                                    sha256: digest,
                                    bytes: bytes.length,
                                } }));
                            return [4 /*yield*/, tree.write("manifest.json", node_stream_1.Readable.from([bytes]), { sha256: digest, bytes: bytes.byteLength }, options.signal)];
                        case 7:
                            _h.sent();
                            (_g = options.signal) === null || _g === void 0 ? void 0 : _g.throwIfAborted();
                            return [4 /*yield*/, tree.commit(options.signal)];
                        case 8:
                            _h.sent();
                            return [2 /*return*/, result];
                        case 9:
                            cause_1 = _h.sent();
                            if (cause_1 instanceof SafeOutputTreeCreationFailure_js_1.SafeOutputTreeCreationFailure)
                                tree = cause_1.tree;
                            if (!(tree !== undefined)) return [3 /*break*/, 11];
                            return [4 /*yield*/, options.resources.release({
                                    kind: "output-tree",
                                    resource: tree.outputRoot,
                                    tree: tree,
                                })];
                        case 10:
                            cleanup = _h.sent();
                            if (cleanup.kind === "failed") {
                                cleanupCause = cleanup.cause;
                                diagnostic = tree.published
                                    ? "Publication completed, but descriptor cleanup failed (".concat(message(cleanupCause), "). The published output remains available.")
                                    : "Publication failed (".concat(message(cause_1), "); rollback failed (").concat(message(cleanupCause), "). Remove the residual output directory before retrying.");
                                error = new webScriptExportError_js_1.WebScriptExportError(cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause_1.reason : "io", tree.outputRoot, diagnostic, { residualPaths: [tree.outputRoot] });
                                if (tree.published && result !== undefined)
                                    error.retainPartialObservation({
                                        kind: "web-script-export",
                                        result: result,
                                    });
                                throw error;
                            }
                            if (tree.published && result !== undefined)
                                return [2 /*return*/, result];
                            _h.label = 11;
                        case 11: throw cause_1;
                        case 12: return [2 /*return*/];
                    }
                });
            }); })];
    });
}); };
exports.publishWebScripts = publishWebScripts;
var publishPlannedScript = function (tree, item, index, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var script, record, content, write, cause_2, collision, relativePath;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                script = item.script, record = item.record;
                content = script.content;
                if (content.state !== "captured" || record.content.state !== "exported")
                    return [2 /*return*/, record];
                write = function (relativePath) {
                    return tree.write("files/".concat(relativePath), node_stream_1.Readable.from([content.bytes]), { sha256: content.sha256, bytes: content.bytes.byteLength }, signal);
                };
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 5]);
                return [4 /*yield*/, write(record.content.relative_path)];
            case 2:
                _a.sent();
                return [2 /*return*/, record];
            case 3:
                cause_2 = _a.sent();
                collision = destinationCollisionReason(cause_2);
                if (collision === undefined || record.content.layout !== "url-path")
                    throw cause_2;
                relativePath = isolatedScriptPath(script, index);
                return [4 /*yield*/, write(relativePath)];
            case 4:
                _a.sent();
                return [2 /*return*/, __assign(__assign({}, record), { content: __assign(__assign({}, record.content), { relative_path: relativePath, layout: "isolated", layout_reason: collision }) })];
            case 5: return [2 /*return*/];
        }
    });
}); };
var isolatedScriptPath = function (script, index) {
    return "isolated/source-".concat(index + 1, "-").concat((0, node_crypto_1.createHash)("sha256").update(JSON.stringify(script.source)).digest("hex"), ".js");
};
var destinationCollisionReason = function (cause) {
    return cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
        cause.reason === "path" &&
        cause.message.startsWith(ArtifactPaths_js_1.DESTINATION_CASE_COLLISION_PREFIX)
        ? cause.message
        : undefined;
};
var message = function (cause) {
    return cause instanceof Error ? cause.message : "Unknown publication failure";
};
