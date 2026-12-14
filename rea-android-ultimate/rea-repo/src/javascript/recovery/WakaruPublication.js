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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.publishWakaruArtifacts = void 0;
var node_path_1 = require("node:path");
var node_stream_1 = require("node:stream");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var javascriptRecovery_js_1 = require("../../domain/javascript/javascriptRecovery.js");
var RecoveryFiles_js_1 = require("./RecoveryFiles.js");
var WakaruReport_js_1 = require("./WakaruReport.js");
var WakaruRelease_js_1 = require("./WakaruRelease.js");
/** Write validated artifacts to one exclusively owned, rollback-capable tree. */
var publishWakaruArtifacts = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var tree, sources, parsed, staging, signal, write, publishedSources, _i, sources_1, selected, relative_path, source_1, snapshot, _a, _b, _c, source, additionalSources, modules, _d, _e, module_1, _f, _g, report, provenance, _h, _j, details, manifest;
    var _k;
    return __generator(this, function (_l) {
        switch (_l.label) {
            case 0:
                tree = context.tree, sources = context.sources, parsed = context.parsed, staging = context.staging, signal = context.signal;
                write = function (path, bytes) { return __awaiter(void 0, void 0, void 0, function () {
                    var sha256, file;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                sha256 = (0, RecoveryFiles_js_1.recoveryDigest)(bytes);
                                return [4 /*yield*/, tree.write(path, node_stream_1.Readable.from([bytes]), { sha256: sha256, bytes: bytes.byteLength }, signal)];
                            case 1:
                                file = _a.sent();
                                return [2 /*return*/, {
                                        path: (0, node_path_1.join)(tree.outputRoot, file.relativePath),
                                        sha256: file.sha256,
                                        bytes: file.bytesWritten,
                                    }];
                        }
                    });
                }); };
                publishedSources = [];
                _i = 0, sources_1 = sources;
                _l.label = 1;
            case 1:
                if (!(_i < sources_1.length)) return [3 /*break*/, 5];
                selected = sources_1[_i];
                relative_path = selected.relative_path, source_1 = __rest(selected, ["relative_path"]);
                return [4 /*yield*/, (0, RecoveryFiles_js_1.readRecoveryFile)(source_1.snapshot_path, source_1.bytes, signal)];
            case 2:
                snapshot = _l.sent();
                if ((0, RecoveryFiles_js_1.recoveryDigest)(snapshot) !== source_1.sha256)
                    throw new analysisErrorCore_js_1.AnalysisOutputError("recover_javascript_sources", "The input snapshot changed during recovery: ".concat(source_1.path));
                _b = (_a = publishedSources).push;
                _c = [__assign({}, source_1)];
                _k = {};
                return [4 /*yield*/, write("inputs/".concat(relative_path), snapshot)];
            case 3:
                _b.apply(_a, [__assign.apply(void 0, _c.concat([(_k.published_copy = _l.sent(), _k)]))]);
                _l.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5:
                source = publishedSources[0], additionalSources = publishedSources.slice(1);
                modules = [];
                _d = 0, _e = parsed.report.modules;
                _l.label = 6;
            case 6:
                if (!(_d < _e.length)) return [3 /*break*/, 9];
                module_1 = _e[_d];
                _g = (_f = modules).push;
                return [4 /*yield*/, publishModule(context, module_1, write)];
            case 7:
                _g.apply(_f, [_l.sent()]);
                _l.label = 8;
            case 8:
                _d++;
                return [3 /*break*/, 6];
            case 9: return [4 /*yield*/, write("reports/stdout.json", Buffer.from(context.execution.stdout))];
            case 10:
                report = _l.sent();
                _h = write;
                _j = ["reports/provenance.json"];
                return [4 /*yield*/, (0, RecoveryFiles_js_1.readRecoveryFile)((0, node_path_1.join)(staging, "provenance.json"), WakaruRelease_js_1.RECOVERY_LIMITS.reportBytes, signal)];
            case 11: return [4 /*yield*/, _h.apply(void 0, _j.concat([_l.sent()]))];
            case 12:
                provenance = _l.sent();
                details = __assign(__assign({ source: source }, (additionalSources.length === 0
                    ? {}
                    : { additional_sources: additionalSources })), { engine: {
                        id: "wakaru",
                        version: context.admitted.version,
                        executable: {
                            path: context.engine.command,
                            sha256: context.engine.sha256,
                            bytes: context.engine.bytes,
                        },
                        audited_source_revision: WakaruRelease_js_1.WAKARU_RELEASE.revision,
                        executed_source_revision: null,
                    }, options: {
                        extraction_mode: context.input.extraction_mode,
                        rewrite_level: context.input.rewrite_level,
                    }, status: parsed.status, detected_formats: parsed.report.detected_formats, reported_safety: parsed.report.safety, reported_strategy: parsed.provenance.strategy, reported_format: parsed.provenance.format, total: parsed.report.total, failed: parsed.report.failed, modules: modules, warnings: parsed.report.warnings.map(function (_a) {
                        var filename = _a.filename, kind = _a.kind, is_error = _a.is_error, message = _a.message;
                        return ({
                            filename: filename,
                            kind: kind,
                            is_error: is_error,
                            message: message,
                        });
                    }), report: report, provenance: provenance, analysis_input: modules.length === 0
                        ? null
                        : {
                            input_path: (0, node_path_1.join)(tree.outputRoot, "modules"),
                            format: "directory",
                        }, runtime_equivalence: "unknown", limitations: __spreadArray(__spreadArray([], WakaruRelease_js_1.RECOVERY_LIMITATIONS, true), (context.admitted.status === "compatible"
                        ? [context.admitted.limitation]
                        : []), true) });
                return [4 /*yield*/, write("manifest.json", Buffer.from("".concat(JSON.stringify(details, null, 2), "\n")))];
            case 13:
                manifest = _l.sent();
                return [2 /*return*/, javascriptRecovery_js_1.javascriptRecoveryResultSchema.parse(__assign(__assign({}, details), { manifest: manifest }))];
        }
    });
}); };
exports.publishWakaruArtifacts = publishWakaruArtifacts;
var publishModule = function (context, module, write) { return __awaiter(void 0, void 0, void 0, function () {
    var staging, sources, parsed, signal, artifact, _a, _b, mapPath, sourceMap, map, provenance, origin;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                staging = context.staging, sources = context.sources, parsed = context.parsed, signal = context.signal;
                _a = write;
                _b = ["modules/".concat(module.filename)];
                return [4 /*yield*/, (0, RecoveryFiles_js_1.readRecoveryFile)((0, node_path_1.join)(staging, module.filename), WakaruRelease_js_1.RECOVERY_LIMITS.outputBytes, signal)];
            case 1: return [4 /*yield*/, _a.apply(void 0, _b.concat([_d.sent()]))];
            case 2:
                artifact = _d.sent();
                mapPath = (0, node_path_1.join)(staging, "".concat(module.filename, ".map"));
                sourceMap = null;
                return [4 /*yield*/, (0, RecoveryFiles_js_1.readRecoveryFile)(mapPath, WakaruRelease_js_1.RECOVERY_LIMITS.outputBytes, signal).catch(function (cause) {
                        if (cause instanceof Error && "code" in cause && cause.code === "ENOENT")
                            return null;
                        throw cause;
                    })];
            case 3:
                map = _d.sent();
                if (!(map !== null)) return [3 /*break*/, 5];
                (0, WakaruReport_js_1.validateRecoverySourceMap)(map, module.filename);
                return [4 /*yield*/, write("modules/".concat(module.filename, ".map"), map)];
            case 4:
                sourceMap = _d.sent();
                _d.label = 5;
            case 5:
                provenance = parsed.provenance.modules[module.filename];
                if (provenance === undefined)
                    throw new analysisErrorCore_js_1.AnalysisOutputError("recover_javascript_sources", "Missing module provenance: ".concat(module.filename));
                origin = sources.find(function (source) { return source.snapshot_path === provenance.input; });
                if (origin === undefined)
                    throw new analysisErrorCore_js_1.AnalysisOutputError("recover_javascript_sources", "Unselected module provenance input: ".concat(provenance.input));
                return [2 /*return*/, {
                        reported_filename: module.filename,
                        reported_status: module.status,
                        artifact: artifact,
                        source_map: sourceMap,
                        provenance: {
                            reported_input: provenance.input,
                            original_path: origin.path,
                            original_sha256: origin.sha256,
                            extraction: provenance.extraction,
                            byte_ranges: (0, WakaruReport_js_1.recoveryRanges)(provenance.ranges),
                            context_byte_ranges: (0, WakaruReport_js_1.recoveryRanges)((_c = provenance.context_ranges) !== null && _c !== void 0 ? _c : []),
                            range_semantics: "half-open-utf8-bytes",
                        },
                    }];
        }
    });
}); };
