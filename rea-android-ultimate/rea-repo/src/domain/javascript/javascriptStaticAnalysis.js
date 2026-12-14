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
exports.analyzeParsedJavaScriptStaticSource = exports.analyzeJavaScriptStaticSource = void 0;
exports.analyzeParsedJavaScriptStaticSourceSteps = analyzeParsedJavaScriptStaticSourceSteps;
var t = require("@babel/types");
var electronWrappedCallPaths_js_1 = require("./electronWrappedCallPaths.js");
var javascriptElectronMemberWrites_js_1 = require("./javascriptElectronMemberWrites.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var electronStaticAnalysis_js_1 = require("./electronStaticAnalysis.js");
var electronStaticAnalysisBrowser_js_1 = require("./electronStaticAnalysisBrowser.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptStaticAnalysisCalls_js_1 = require("./javascriptStaticAnalysisCalls.js");
var javascriptStaticAnalysisBundler_js_1 = require("./javascriptStaticAnalysisBundler.js");
var javascriptStaticAnalysisFindings_js_1 = require("./javascriptStaticAnalysisFindings.js");
var javascriptStaticAnalysisState_js_1 = require("./javascriptStaticAnalysisState.js");
var javascriptSemanticAnalysis_js_1 = require("./javascriptSemanticAnalysis.js");
var javascriptSourceParser_js_1 = require("./javascriptSourceParser.js");
var javascriptRpcEndpoints_js_1 = require("./javascriptRpcEndpoints.js");
var javascriptModuleDeclaration_js_1 = require("./javascriptModuleDeclaration.js");
/** Parse one JavaScript artifact and recover static structure only. */
var analyzeJavaScriptStaticSource = function (source) {
    var file = (0, javascriptSourceParser_js_1.parseJavaScriptSource)(source);
    return file === null
        ? (0, javascriptStaticAnalysisHelpers_js_1.failedJavaScriptStaticAnalysis)()
        : (0, exports.analyzeParsedJavaScriptStaticSource)(source, file);
};
exports.analyzeJavaScriptStaticSource = analyzeJavaScriptStaticSource;
/** Recover static structure from an already parsed JavaScript artifact. */
var analyzeParsedJavaScriptStaticSource = function (source, file) {
    return (0, javascriptSemanticTraversal_js_1.completeSemanticSteps)(analyzeParsedJavaScriptStaticSourceSteps(source, file));
};
exports.analyzeParsedJavaScriptStaticSource = analyzeParsedJavaScriptStaticSource;
/** Static analysis that yields during its source traversal; results are unchanged. */
function analyzeParsedJavaScriptStaticSourceSteps(source, file) {
    var accumulator, index, bindings, receivers, electronIdentity, findings;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                accumulator = (0, javascriptStaticAnalysisState_js_1.createJavaScriptAnalysisAccumulator)(source.length);
                return [5 /*yield**/, __values((0, javascriptSemanticAnalysis_js_1.indexJavaScriptBindingsWithReceiversSteps)(file.program))];
            case 1:
                index = _b.sent();
                bindings = index.bindings, receivers = index.receivers;
                return [5 /*yield**/, __values(index.indexAmbientWritesSteps())];
            case 2:
                _b.sent();
                return [5 /*yield**/, __values((0, javascriptSemanticAnalysis_js_1.indexJavaScriptElectronIdentitySteps)(file.program, bindings))];
            case 3:
                electronIdentity = _b.sent();
                findings = {
                    source: source,
                    accumulator: accumulator,
                    vitePreloadDependencyTable: (0, javascriptStaticAnalysisCalls_js_1.indexVitePreloadDependencyTable)(file.program),
                    openReceiverFacts: receivers.openReceivers,
                    electronBindings: electronIdentity.bindings,
                    rpcScan: (0, javascriptRpcEndpoints_js_1.createJavaScriptRpcScan)(source, receivers.rpcClientRoots, index),
                };
                return [5 /*yield**/, __values(traverseStaticSourceSteps(file, findings, bindings))];
            case 4:
                _b.sent();
                return [5 /*yield**/, __values((0, electronStaticAnalysisBrowser_js_1.finishElectronBrowserWindowsSteps)(findings, index))];
            case 5:
                _b.sent();
                if (!(accumulator.pendingNetworkCalls.length > 0)) return [3 /*break*/, 7];
                return [5 /*yield**/, __values(index.indexMemberMutationFactsSteps())];
            case 6:
                _b.sent();
                (0, javascriptStaticAnalysisCalls_js_1.finishPartialNetworkEndpoints)(findings, bindings, index);
                _b.label = 7;
            case 7:
                accumulator.electronCallPaths = (0, electronWrappedCallPaths_js_1.collectElectronWrappedCallPaths)(file.program, bindings, source, accumulator, electronIdentity);
                (0, javascriptStaticAnalysisCalls_js_1.addSourceMapDirectives)(source, (_a = file.comments) !== null && _a !== void 0 ? _a : [], accumulator);
                return [2 /*return*/, finalizeStaticAnalysis(source, file, accumulator)];
        }
    });
}
function traverseStaticSourceSteps(file, findings, bindings) {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(file, {
                    enter: function (node) {
                        findings.accumulator.visitedNodes += 1;
                        inspectNode(node, findings, bindings);
                        return undefined;
                    },
                }))];
            case 1:
                _a.sent();
                return [5 /*yield**/, __values((0, javascriptStaticAnalysisCalls_js_1.finishRpcScanSteps)(findings))];
            case 2:
                _a.sent();
                return [2 /*return*/];
        }
    });
}
var finalizeStaticAnalysis = function (source, file, accumulator) {
    var _a, _b;
    var parserErrors = file.errors.length;
    var limitations = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], (((_a = accumulator.electronCallPaths) === null || _a === void 0 ? void 0 : _a.length)
        ? [
            "Bundled Electron call paths use static argument and closure substitutions. Conditions, ambient helper overrides, runtime reachability and arbitrary side effects remain unproven.",
        ]
        : []), true), (accumulator.electronCallPathLimitReached
        ? [
            "Electron wrapper expansion reached its resource budget (1000000 visits/substitutions or depth 128); additional paths remain unknown.",
        ]
        : []), true), (parserErrors === 0
        ? []
        : [
            "The parser recovered from syntax errors; affected facts are partial.",
        ]), true), (accumulator.unknownFindings === 0
        ? []
        : [
            "One or more static keys, expressions, or Electron boundary values were dynamic and remain unknown.",
        ]), true), ((0, javascriptModuleDeclaration_js_1.hasUncertainTypeOnlyModuleSideEffect)(file.program)
        ? [
            "Compiler options are unavailable; inline type-only imports or re-exports may preserve a module side-effect dependency.",
        ]
        : []), true), (accumulator.references.some(function (_a) {
        var value = _a.value;
        return value.specifier !== null && javascriptElectronMemberWrites_js_1.ELECTRON_MODULE.test(value.specifier);
    })
        ? [javascriptElectronMemberWrites_js_1.ELECTRON_IDENTITY_LIMITATION]
        : []), true), [
        "JavaScript syntax was parsed as data and was never evaluated.",
    ], false);
    return {
        parse_status: parserErrors > 0 || accumulator.unknownFindings > 0
            ? "partial"
            : "complete",
        parse_error_count: parserErrors,
        visited_ast_nodes: accumulator.visitedNodes,
        references: (0, javascriptStaticAnalysisFindings_js_1.finalizeLocatedFindings)(accumulator.references, accumulator.moduleRangeIndex),
        endpoints: (0, javascriptStaticAnalysisFindings_js_1.finalizeLocatedFindings)(accumulator.endpoints, accumulator.moduleRangeIndex),
        storage: (0, javascriptStaticAnalysisFindings_js_1.finalizeLocatedFindings)(accumulator.storage, accumulator.moduleRangeIndex),
        bundler_registrations: (0, javascriptStaticAnalysisHelpers_js_1.sortedUnique)(accumulator.registrations, javascriptStaticAnalysisHelpers_js_1.registrationKey),
        role_paths: (0, javascriptStaticAnalysisFindings_js_1.finalizeLocatedFindings)(accumulator.roles, accumulator.moduleRangeIndex),
        source_map_urls: accumulator.sourceMaps,
        vendors: (0, javascriptStaticAnalysisHelpers_js_1.detectVendors)(source),
        electron: __assign(__assign({}, (((_b = accumulator.electronCallPaths) === null || _b === void 0 ? void 0 : _b.length)
            ? { call_paths: accumulator.electronCallPaths }
            : {})), { browser_windows: (0, javascriptStaticAnalysisFindings_js_1.finalizeLocatedFindings)(accumulator.browserWindows, accumulator.moduleRangeIndex), context_bridge_apis: (0, javascriptStaticAnalysisFindings_js_1.finalizeLocatedFindings)(accumulator.contextBridgeApis, accumulator.moduleRangeIndex), ipc: (0, javascriptStaticAnalysisFindings_js_1.finalizeLocatedFindings)(accumulator.ipc, accumulator.moduleRangeIndex), sender_validations: (0, javascriptStaticAnalysisFindings_js_1.finalizeLocatedFindings)(accumulator.senderValidations, accumulator.moduleRangeIndex), utility_processes: (0, javascriptStaticAnalysisFindings_js_1.finalizeLocatedFindings)(accumulator.utilityProcesses, accumulator.moduleRangeIndex), native_addon_bindings: (0, javascriptStaticAnalysisFindings_js_1.finalizeLocatedFindings)(accumulator.nativeAddonBindings, accumulator.moduleRangeIndex) }),
        limitations: limitations,
    };
};
var inspectNode = function (node, findings, bindings) {
    var source = findings.source, accumulator = findings.accumulator;
    (0, electronStaticAnalysis_js_1.inspectElectronStaticNode)(node, findings);
    if (t.isCallExpression(node)) {
        (0, javascriptStaticAnalysisBundler_js_1.inspectBundlerBootstrap)(source, node, accumulator, bindings);
        (0, javascriptStaticAnalysisBundler_js_1.inspectBundlerRegistration)(source, node, accumulator, bindings);
        (0, javascriptStaticAnalysisBundler_js_1.inspectEsbuildWrapper)(source, node, accumulator, bindings);
        (0, javascriptStaticAnalysisCalls_js_1.inspectCall)(source, node, findings, bindings);
    }
    else if (t.isOptionalCallExpression(node)) {
        (0, javascriptStaticAnalysisCalls_js_1.inspectCall)(source, node, findings, bindings);
    }
    else if (t.isNewExpression(node))
        (0, javascriptStaticAnalysisCalls_js_1.inspectCall)(source, node, findings, bindings);
    if (t.isTSImportEqualsDeclaration(node)) {
        var specifier = (0, javascriptModuleDeclaration_js_1.semanticImportEqualsSpecifier)(node);
        if (specifier !== null)
            (0, javascriptStaticAnalysisCalls_js_1.addReference)(findings, { node: node, kind: "require", specifier: specifier });
    }
    else if ((t.isImportDeclaration(node) || t.isExportAllDeclaration(node)) &&
        node.source !== undefined &&
        !(t.isImportDeclaration(node) && (0, javascriptModuleDeclaration_js_1.isTypeOnlyImportDeclaration)(node)) &&
        !(t.isExportAllDeclaration(node) && (0, javascriptModuleDeclaration_js_1.isTypeOnlyExportDeclaration)(node)))
        (0, javascriptStaticAnalysisCalls_js_1.addReference)(findings, {
            node: node,
            kind: "static-import",
            specifier: node.source.value,
        });
    else if (t.isExportNamedDeclaration(node) &&
        node.source != null &&
        !(0, javascriptModuleDeclaration_js_1.isTypeOnlyExportDeclaration)(node))
        (0, javascriptStaticAnalysisCalls_js_1.addReference)(findings, {
            node: node,
            kind: "static-import",
            specifier: node.source.value,
        });
    else if (t.isImportExpression(node))
        (0, javascriptStaticAnalysisCalls_js_1.addReference)(findings, {
            node: node,
            kind: "dynamic-import",
            specifier: (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(node.source),
        });
    if (t.isObjectProperty(node)) {
        (0, javascriptStaticAnalysisCalls_js_1.inspectRouteProperty)(node, findings);
        (0, javascriptStaticAnalysisCalls_js_1.inspectRoleProperty)(node, findings);
    }
    (0, javascriptStaticAnalysisCalls_js_1.inspectRpcNode)(node, findings);
};
