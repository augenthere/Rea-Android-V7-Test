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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.htmlInlineScriptLimitation = exports.analyzeAndAdoptJavaScriptArtifactFiles = exports.analyzeAndProjectJavaScriptArtifactFiles = exports.analyzeJavaScriptArtifactFiles = void 0;
var node_crypto_1 = require("node:crypto");
var javascriptModuleResolutionMode_js_1 = require("../../domain/javascript/javascriptModuleResolutionMode.js");
var promises_1 = require("node:timers/promises");
var javascriptSourceMapPaths_js_1 = require("../../domain/javascript/javascriptSourceMapPaths.js");
var javascriptStaticAnalysis_js_1 = require("../../domain/javascript/javascriptStaticAnalysis.js");
var javascriptSemanticAnalysis_js_1 = require("../../domain/javascript/javascriptSemanticAnalysis.js");
var javascriptModuleSemanticIr_js_1 = require("../../domain/javascript/javascriptModuleSemanticIr.js");
var javascriptSourceParser_js_1 = require("../../domain/javascript/javascriptSourceParser.js");
var sourceMapContents_js_1 = require("../../domain/sourceMapContents.js");
var sourceMapEnvelope_js_1 = require("../../domain/sourceMapEnvelope.js");
var javascriptStaticAnalysisHelpers_js_1 = require("../../domain/javascript/javascriptStaticAnalysisHelpers.js");
var JavaScriptArtifactAnalysisTypes_js_1 = require("./JavaScriptArtifactAnalysisTypes.js");
var JavaScriptJsonModules_js_1 = require("./JavaScriptJsonModules.js");
var JavaScriptAnalysisControl_js_1 = require("./JavaScriptAnalysisControl.js");
var htmlArtifactReferences_js_1 = require("../../domain/javascript/htmlArtifactReferences.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorProjection_js_1 = require("../../domain/analysisErrorProjection.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
/** Analyze every text source from the artifact without a result quota. */
var analyzeJavaScriptArtifactFiles = function (fileSet) {
    return analyzeArtifactFiles(fileSet, function (_file, ir) {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: 
                // The full IR needs no projection; one step keeps the shared protocol.
                return [4 /*yield*/];
                case 1:
                    // The full IR needs no projection; one step keeps the shared protocol.
                    _a.sent();
                    return [2 /*return*/, ir];
            }
        });
    });
};
exports.analyzeJavaScriptArtifactFiles = analyzeJavaScriptArtifactFiles;
/**
 * Project each file's full IR immediately, retaining only later module facts.
 * Parsing, analysis and each projection pass run as separate steps, so control
 * messages and cancellation are handled within one large file as well.
 */
var analyzeAndProjectJavaScriptArtifactFiles = function (fileSet, projectSemantics, beforeFile, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var state, projectFileSemantics, context, _i, _a, _b, index, file;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                state = emptyArtifactAnalysis();
                projectFileSemantics = function (file, ir) {
                    var projection;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                projection = projectSemantics(file, ir);
                                if (!(projection !== undefined)) return [3 /*break*/, 3];
                                _a.label = 1;
                            case 1:
                                if (!(projection.next().done !== true)) return [3 /*break*/, 3];
                                return [4 /*yield*/];
                            case 2:
                                _a.sent();
                                return [3 /*break*/, 1];
                            case 3: return [2 /*return*/, (0, javascriptModuleSemanticIr_js_1.projectJavaScriptModuleSemantics)(ir)];
                        }
                    });
                };
                context = { state: state, projectSemantics: projectFileSemantics };
                _i = 0, _a = fileSet.files.entries();
                _c.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 6];
                _b = _a[_i], index = _b[0], file = _b[1];
                // Let progress, cancellation and garbage collection run between files.
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 2:
                // Let progress, cancellation and garbage collection run between files.
                _c.sent();
                return [4 /*yield*/, (beforeFile === null || beforeFile === void 0 ? void 0 : beforeFile(file, index, fileSet.files.length))];
            case 3:
                _c.sent();
                return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)(analyzeArtifactFileSteps(file, context), signal)];
            case 4:
                _c.sent();
                _c.label = 5;
            case 5:
                _i++;
                return [3 /*break*/, 1];
            case 6: return [2 /*return*/, finalizeArtifactAnalysis(state)];
        }
    });
}); };
exports.analyzeAndProjectJavaScriptArtifactFiles = analyzeAndProjectJavaScriptArtifactFiles;
/** Analyze sources behind a hard heap boundary, retaining collected facts on interruption. */
var analyzeAndAdoptJavaScriptArtifactFiles = function (fileSet, worker, projection, beforeFile, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var state, interruption, selectedFileCount, selectedFileIndex, _i, _a, file, analysisStarted, steps, result, facts, applicationProjectionFailure, error, limits, failure, cause_1, scope, analyzedPaths, failure, failures, _b, _c, file, scope, unavailable;
    var _d, _e, _f, _g, _h;
    return __generator(this, function (_j) {
        switch (_j.label) {
            case 0:
                state = emptyArtifactAnalysis();
                interruption = null;
                selectedFileCount = fileSet.files.length - ((_e = (_d = fileSet.source_selection) === null || _d === void 0 ? void 0 : _d.unselected_files) !== null && _e !== void 0 ? _e : 0);
                selectedFileIndex = 0;
                _i = 0, _a = fileSet.files;
                _j.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 10];
                file = _a[_i];
                analysisStarted = false;
                _j.label = 2;
            case 2:
                _j.trys.push([2, 8, , 9]);
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 3:
                _j.sent();
                if (classifyOutsideAnalysisScope(file, state, projection)) {
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true) {
                        interruption = new analysisErrorCore_js_1.AnalysisCancelledError("analyze_javascript_application");
                        return [3 /*break*/, 10];
                    }
                    return [3 /*break*/, 9];
                }
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError("analyze_javascript_application");
                return [4 /*yield*/, beforeFile(file, selectedFileIndex++, selectedFileCount)];
            case 4:
                _j.sent();
                analysisStarted = true;
                if (!(file.kind !== "javascript" || !file.text.included)) return [3 /*break*/, 6];
                steps = analyzeArtifactFileSteps(file, {
                    state: state,
                    projectSemantics: function (_file, ir) {
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/];
                                case 1:
                                    _a.sent();
                                    return [2 /*return*/, (0, javascriptModuleSemanticIr_js_1.projectJavaScriptModuleSemantics)(ir)];
                            }
                        });
                    },
                });
                return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)(steps, signal)];
            case 5:
                _j.sent();
                return [3 /*break*/, 9];
            case 6: return [4 /*yield*/, worker.analyze(file, projection.remainingFileNodeBudget(), signal)];
            case 7:
                result = _j.sent();
                facts = result.ok ? result.value : result.error;
                applicationProjectionFailure = facts.applicationProjectionFailure;
                if (facts.projection !== null)
                    projection.adoptFileProjection(facts.projection);
                error = result.ok ? null : result.error.error;
                limits = error instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError
                    ? error.reportedLimits
                    : error instanceof analysisErrorCore_js_1.AnalysisTimeoutError
                        ? { worker_timeout_ms: error.timeoutMs }
                        : null;
                failure = error === null
                    ? undefined
                    : {
                        scope: JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes.javascript,
                        status: "interrupted",
                        reason: "".concat(file.path, ": ").concat(error.message),
                        error: (0, analysisErrorProjection_js_1.projectAnalysisError)(error),
                        limits: limits,
                    };
                state.files.push(__assign(__assign({ file: file, javascript: facts.javascript, semantic: facts.module === null ? null : { ir: facts.module } }, (failure === undefined ? {} : { analysis_failure: failure })), (applicationProjectionFailure === undefined
                    ? {}
                    : {
                        application_projection_failure: {
                            reason: applicationProjectionFailure.message,
                            error: (0, analysisErrorProjection_js_1.projectAnalysisError)(applicationProjectionFailure),
                            limits: applicationProjectionFailure.reportedLimits,
                        },
                    })));
                if (failure !== undefined && facts.projection === null)
                    projection.recordUnavailableFile(file, failure.reason, failure.limits, error instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError ||
                        error instanceof analysisErrorCore_js_1.AnalysisTimeoutError
                        ? "resource-limit"
                        : "incomplete-module");
                if (facts.javascript !== null) {
                    state.visitedNodes += facts.javascript.visited_ast_nodes;
                    state.findings +=
                        findingCount(facts.javascript) +
                            ((_g = (_f = facts.module) === null || _f === void 0 ? void 0 : _f.moduleLinks.length) !== null && _g !== void 0 ? _g : 0);
                    state.modules += facts.javascript.bundler_registrations.reduce(function (count, item) { return count + item.modules.length; }, 0);
                    if (facts.javascript.parse_status === "failed")
                        state.parseFailures += 1;
                }
                if (error !== null &&
                    (!(error instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError) ||
                        ((_h = error.reportedLimits) === null || _h === void 0 ? void 0 : _h.parent_result_budget_exhausted) === true)) {
                    interruption = error;
                    return [3 /*break*/, 10];
                }
                return [3 /*break*/, 9];
            case 8:
                cause_1 = _j.sent();
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) !== true && !(cause_1 instanceof analysisErrorBase_js_1.AnalysisError))
                    throw cause_1;
                interruption =
                    (signal === null || signal === void 0 ? void 0 : signal.aborted) === true
                        ? new analysisErrorCore_js_1.AnalysisCancelledError("analyze_javascript_application")
                        : cause_1 instanceof analysisErrorBase_js_1.AnalysisError
                            ? cause_1
                            : null;
                if (interruption !== null) {
                    scope = JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes[file.kind];
                    state.files.push(__assign({ file: file, javascript: null, semantic: null }, (scope === null
                        ? {}
                        : {
                            analysis_failure: {
                                scope: scope,
                                status: analysisStarted ? "interrupted" : "not-started",
                                reason: "".concat(file.path, ": ").concat(interruption.message),
                                error: (0, analysisErrorProjection_js_1.projectAnalysisError)(interruption),
                                limits: null,
                            },
                        })));
                    projection.recordUnavailableFile(file, interruption.message, null, "incomplete-module");
                }
                return [3 /*break*/, 10];
            case 9:
                _i++;
                return [3 /*break*/, 1];
            case 10:
                if (interruption !== null) {
                    analyzedPaths = new Set(state.files.map(function (_a) {
                        var file = _a.file;
                        return file.path;
                    }));
                    failure = {
                        reason: "Source analysis was interrupted: ".concat(interruption.message),
                        error: (0, analysisErrorProjection_js_1.projectAnalysisError)(interruption),
                        limits: interruption instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError
                            ? interruption.reportedLimits
                            : interruption instanceof analysisErrorCore_js_1.AnalysisTimeoutError
                                ? { worker_timeout_ms: interruption.timeoutMs }
                                : null,
                    };
                    failures = new Map();
                    for (_b = 0, _c = fileSet.files; _b < _c.length; _b++) {
                        file = _c[_b];
                        if (analyzedPaths.has(file.path))
                            continue;
                        if (classifyOutsideAnalysisScope(file, state, projection))
                            continue;
                        scope = JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes[file.kind];
                        unavailable = scope === null ? undefined : failures.get(scope);
                        if (scope !== null && unavailable === undefined) {
                            unavailable = __assign(__assign({}, failure), { scope: scope, status: "not-started" });
                            failures.set(scope, unavailable);
                        }
                        state.files.push(__assign({ file: file, javascript: null, semantic: null }, (unavailable === undefined ? {} : { analysis_failure: unavailable })));
                        projection.recordUnavailableFile(file, failure.reason, failure.limits, interruption instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError ||
                            interruption instanceof analysisErrorCore_js_1.AnalysisTimeoutError
                            ? "resource-limit"
                            : "incomplete-module");
                    }
                }
                return [2 /*return*/, { analysis: finalizeArtifactAnalysis(state), interruption: interruption }];
        }
    });
}); };
exports.analyzeAndAdoptJavaScriptArtifactFiles = analyzeAndAdoptJavaScriptArtifactFiles;
var analyzeArtifactFiles = function (fileSet, projectSemantics) {
    var state = emptyArtifactAnalysis();
    var context = { state: state, projectSemantics: projectSemantics };
    for (var _i = 0, _a = fileSet.files; _i < _a.length; _i++) {
        var file = _a[_i];
        var steps = analyzeArtifactFileSteps(file, context);
        while (steps.next().done !== true)
            ;
    }
    return finalizeArtifactAnalysis(state);
};
var finalizeArtifactAnalysis = function (state) {
    return {
        files: state.files,
        packages: state.packages,
        json_modules: state.jsonModules,
        html_scripts: state.htmlScripts,
        html_inline_scripts: state.htmlInlineScripts,
        source_maps: state.sourceMaps,
        visited_ast_nodes: state.visitedNodes,
        findings: state.findings +
            state.htmlScripts.length +
            state.htmlInlineScripts.reduce(function (count, _a) {
                var script_count = _a.script_count;
                return count + script_count;
            }, 0),
        modules: state.modules,
        parse_failures: state.parseFailures,
        limitations: __spreadArray(__spreadArray([
            "JavaScript and HTML were parsed as inert text; bundle bootstrap code was never executed.",
            "Static paths and relationships may remain unresolved when expressions are dynamic or obfuscated."
        ], state.htmlInlineScripts.map(exports.htmlInlineScriptLimitation), true), state.files.flatMap(function (_a) {
            var analysis_failure = _a.analysis_failure, application_projection_failure = _a.application_projection_failure;
            return [analysis_failure, application_projection_failure].flatMap(function (failure) { return (failure === undefined ? [] : [failure.reason]); });
        }), true),
    };
};
function analyzeArtifactFileSteps(file, context) {
    var state, html, _i, _a, script, parsed, analysis_1, analysis, staticFindings, semantics, _b, projected, _c;
    var _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                state = context.state;
                if (classifyOutsideAnalysisScope(file, state))
                    return [2 /*return*/];
                addStructuredObservations(file, state);
                if (file.kind === "html" && file.text.included) {
                    html = parseHtmlScripts(file.path, file.text.value);
                    // Append without spreading: argument count is bounded by the engine.
                    for (_i = 0, _a = html.scripts; _i < _a.length; _i++) {
                        script = _a[_i];
                        state.htmlScripts.push(script);
                    }
                    if (html.inlineScripts !== null)
                        state.htmlInlineScripts.push(html.inlineScripts);
                }
                if (file.kind === "source-map")
                    addSourceMap(file, context);
                if (file.kind !== "javascript" || !file.text.included) {
                    state.files.push({ file: file, javascript: null, semantic: null });
                    return [2 /*return*/];
                }
                parsed = (0, javascriptSourceParser_js_1.parseJavaScriptSource)(file.text.value, file.path);
                return [4 /*yield*/];
            case 1:
                _e.sent();
                if (parsed === null) {
                    analysis_1 = (0, javascriptStaticAnalysisHelpers_js_1.failedJavaScriptStaticAnalysis)();
                    state.files.push({ file: file, javascript: analysis_1, semantic: null });
                    state.parseFailures += 1;
                    return [2 /*return*/];
                }
                return [5 /*yield**/, __values((0, javascriptStaticAnalysis_js_1.analyzeParsedJavaScriptStaticSourceSteps)(file.text.value, parsed))];
            case 2:
                analysis = _e.sent();
                staticFindings = findingCount(analysis);
                return [4 /*yield*/];
            case 3:
                _e.sent();
                if (!(analysis.parse_status === "complete" || analysis.parse_status === "partial")) return [3 /*break*/, 5];
                return [5 /*yield**/, __values((0, javascriptSemanticAnalysis_js_1.analyzeParsedJavaScriptSemanticsSteps)(parsed, (0, javascriptModuleResolutionMode_js_1.moduleResolutionModeForJavaScriptReference)(file.path, "static-import")))];
            case 4:
                _b = _e.sent();
                return [3 /*break*/, 6];
            case 5:
                _b = null;
                _e.label = 6;
            case 6:
                semantics = _b;
                if (!(semantics === null)) return [3 /*break*/, 7];
                _c = null;
                return [3 /*break*/, 9];
            case 7: return [5 /*yield**/, __values(context.projectSemantics(file, semantics))];
            case 8:
                _c = _e.sent();
                _e.label = 9;
            case 9:
                projected = _c;
                state.files.push({
                    file: file,
                    javascript: analysis,
                    semantic: projected === null ? null : { ir: projected },
                });
                state.visitedNodes += analysis.visited_ast_nodes;
                state.findings += staticFindings + ((_d = semantics === null || semantics === void 0 ? void 0 : semantics.moduleLinks.length) !== null && _d !== void 0 ? _d : 0);
                state.modules += analysis.bundler_registrations.reduce(function (count, registration) { return count + registration.modules.length; }, 0);
                if (analysis.parse_status === "failed")
                    state.parseFailures += 1;
                return [2 /*return*/];
        }
    });
}
var classifyOutsideAnalysisScope = function (file, state, projection) {
    if (file.text.included || file.text.reason !== "outside-analysis-scope")
        return false;
    state.files.push({ file: file, javascript: null, semantic: null });
    projection === null || projection === void 0 ? void 0 : projection.recordUnavailableFile(file, "Source was not analyzed because it is outside the caller-selected source_paths.", null, "incomplete-module");
    return true;
};
var addSourceMap = function (file, context) {
    var sourceMap = parseSourceMap(file);
    context.state.sourceMaps.push(sourceMap);
};
var emptyArtifactAnalysis = function () { return ({
    files: [],
    packages: [],
    jsonModules: [],
    htmlScripts: [],
    htmlInlineScripts: [],
    sourceMaps: [],
    visitedNodes: 0,
    findings: 0,
    modules: 0,
    parseFailures: 0,
}); };
var addStructuredObservations = function (file, state) {
    if (file.kind === "package-json")
        state.packages.push(parsePackage(file));
    if (file.kind !== "json")
        return;
    var json = (0, JavaScriptJsonModules_js_1.analyzeJavaScriptJsonModule)(file);
    state.jsonModules.push(json);
    if (json.status === "invalid")
        state.parseFailures += 1;
};
var parsePackage = function (file) {
    var _a, _b;
    if (!file.text.included)
        return unavailablePackage(file, "Package metadata text was unavailable.");
    var value;
    try {
        value = JSON.parse(file.text.value);
    }
    catch (cause) {
        void cause;
        return invalidPackage(file, "package.json is not valid JSON.");
    }
    if (!isRecord(value))
        return invalidPackage(file, "package.json root is not an object.");
    return {
        path: file.path,
        sha256: file.sha256,
        status: "included",
        name: optionalString(value.name),
        version: optionalString(value.version),
        main: optionalString(value.main),
        renderer: (_b = (_a = optionalString(value.renderer)) !== null && _a !== void 0 ? _a : optionalString(value.browser)) !== null && _b !== void 0 ? _b : optionalString(value.module),
        limitation: null,
    };
};
var invalidPackage = function (file, limitation) { return (__assign(__assign({}, unavailablePackage(file, limitation)), { status: "invalid" })); };
var unavailablePackage = function (file, limitation) { return ({
    path: file.path,
    sha256: file.sha256,
    status: "unavailable",
    name: null,
    version: null,
    main: null,
    renderer: null,
    limitation: limitation,
}); };
var parseHtmlScripts = function (path, text) {
    var _a = (0, htmlArtifactReferences_js_1.htmlArtifactReferences)(text), scripts = _a.scripts, inlineScripts = _a.inlineScripts, inlineScriptCount = _a.inlineScriptCount, baseHref = _a.baseHref;
    return {
        scripts: scripts.map(function (_a) {
            var scriptPath = _a.scriptPath, location = _a.location;
            return ({
                html_path: path,
                script_path: scriptPath,
                base_href: baseHref,
                location: location,
            });
        }),
        inlineScripts: inlineScriptCount === 0
            ? null
            : {
                path: path,
                script_count: inlineScriptCount,
                scripts: inlineScripts.map(function (_a) {
                    var scriptType = _a.scriptType, location = _a.location;
                    return ({
                        script_type: scriptType,
                        location: location,
                    });
                }),
            },
    };
};
var parseSourceMap = function (file) {
    if (!file.text.included)
        return unavailableSourceMap(file);
    var value;
    try {
        value = JSON.parse((0, sourceMapEnvelope_js_1.sourceMapJsonText)(file.text.value));
    }
    catch (cause) {
        void cause;
        return invalidSourceMap(file, "Source map is not valid JSON.");
    }
    var maps = (0, sourceMapEnvelope_js_1.flattenSourceMapLeaves)(value);
    if (maps === undefined)
        return invalidSourceMap(file, "Source map is not a version 3 map.");
    return collectSourceMapOriginals(file, maps);
};
var collectSourceMapOriginals = function (file, maps) {
    var sources = [];
    var declarationIndex = 0;
    for (var _i = 0, maps_1 = maps; _i < maps_1.length; _i++) {
        var map = maps_1[_i];
        var names = map.sources;
        if (!Array.isArray(names))
            return invalidSourceMap(file, "Source map has no sources array.");
        var contents = map.sourcesContent;
        if (!(0, sourceMapContents_js_1.hasValidSourceMapContents)(contents))
            return invalidSourceMap(file, "Source map sourcesContent must be an array of strings or null entries.");
        if (map.sourceRoot != null && typeof map.sourceRoot !== "string")
            return invalidSourceMap(file, "Source map sourceRoot must be a string or null.");
        var root = typeof map.sourceRoot === "string" ? map.sourceRoot : null;
        var sourceNames = [];
        for (var _a = 0, names_1 = names; _a < names_1.length; _a++) {
            var raw = names_1[_a];
            if (raw !== null && typeof raw !== "string")
                return invalidSourceMap(file, "Source map contains a non-string source name.");
            sourceNames.push(raw);
        }
        var references = (0, javascriptSourceMapPaths_js_1.resolveJavaScriptSourceMapReferences)(sourceNames, root, file.path);
        for (var _b = 0, _c = references.entries(); _b < _c.length; _b++) {
            var _d = _c[_b], index = _d[0], reference = _d[1];
            var rawContent = Array.isArray(contents) ? contents[index] : undefined;
            var content = typeof rawContent === "string" ? rawContent : null;
            sources.push({
                source_index: index,
                declaration_index: declarationIndex++,
                reference: reference,
                content: content,
                content_sha256: content === null ? null : sha256(content),
            });
        }
    }
    return {
        path: file.path,
        sha256: file.sha256,
        status: "included",
        sources: sources,
        limitation: null,
    };
};
/** Name the HTML file and lines whose inline JavaScript was not analyzed. */
var htmlInlineScriptLimitation = function (_a) {
    var path = _a.path, count = _a.script_count, scripts = _a.scripts;
    var lines = scripts
        .slice(0, HTML_INLINE_SCRIPT_LIMITATION_LINES)
        .map(function (_a) {
        var location = _a.location;
        return String(location.start.line);
    });
    var unnamed = count - lines.length;
    var one = count === 1;
    return "".concat(path, " has ").concat(String(count), " inline JavaScript ").concat(one ? "body" : "bodies", " starting at line").concat(one ? "" : "s", " ").concat(lines.join(", ")).concat(unnamed > 0 ? " and ".concat(String(unnamed), " more") : "", " that ").concat(one ? "was" : "were", " not analyzed; endpoints, storage, imports and other facts in ").concat(one ? "it" : "them", " are absent from the evidence.");
};
exports.htmlInlineScriptLimitation = htmlInlineScriptLimitation;
// Keep the agent-facing limitation short; the unknown scope keeps the ranges.
var HTML_INLINE_SCRIPT_LIMITATION_LINES = 10;
var unavailableSourceMap = function (file) {
    if (file.text.included)
        throw new TypeError("Expected unavailable source-map text");
    return {
        path: file.path,
        sha256: file.sha256,
        status: "invalid",
        sources: [],
        limitation: "Source-map text could not be decoded as UTF-8.",
    };
};
var invalidSourceMap = function (file, limitation) { return ({
    path: file.path,
    sha256: file.sha256,
    status: "invalid",
    sources: [],
    limitation: limitation,
}); };
var findingCount = function (analysis) {
    return analysis.references.length +
        analysis.endpoints.length +
        analysis.storage.length +
        analysis.role_paths.length +
        analysis.source_map_urls.length +
        analysis.bundler_registrations.length +
        analysis.electron.browser_windows.length +
        analysis.electron.context_bridge_apis.length +
        analysis.electron.ipc.length +
        analysis.electron.sender_validations.length +
        analysis.electron.utility_processes.length +
        analysis.electron.native_addon_bindings.length;
};
var optionalString = function (value) {
    return typeof value === "string" && value.length > 0 ? value : null;
};
var sha256 = function (value) {
    return (0, node_crypto_1.createHash)("sha256").update(value).digest("hex");
};
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
