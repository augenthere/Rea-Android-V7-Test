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
exports.classifyParsedJavaScriptElectronBindings = exports.analyzeParsedJavaScriptSemantics = exports.analyzeParsedJavaScriptReferences = exports.analyzeJavaScriptSemantics = void 0;
exports.indexJavaScriptBindingsSteps = indexJavaScriptBindingsSteps;
exports.analyzeParsedJavaScriptSemanticsSteps = analyzeParsedJavaScriptSemanticsSteps;
exports.indexJavaScriptBindingsWithReceiversSteps = indexJavaScriptBindingsWithReceiversSteps;
exports.classifyParsedJavaScriptElectronBindingsSteps = classifyParsedJavaScriptElectronBindingsSteps;
exports.indexJavaScriptElectronIdentitySteps = indexJavaScriptElectronIdentitySteps;
var t = require("@babel/types");
var javascriptSemanticEvaluationOrder_js_1 = require("./javascriptSemanticEvaluationOrder.js");
var javascriptSemanticIr_js_1 = require("./javascriptSemanticIr.js");
var javascriptSemanticProjection_js_1 = require("./javascriptSemanticProjection.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptSemanticRequireOrigin_js_1 = require("./javascriptSemanticRequireOrigin.js");
var javascriptBundledRequireOrigin_js_1 = require("./javascriptBundledRequireOrigin.js");
var javascriptSemanticMemberMutations_js_1 = require("./javascriptSemanticMemberMutations.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptSemanticAmbientWrites_js_1 = require("./javascriptSemanticAmbientWrites.js");
var javascriptModuleDeclaration_js_1 = require("./javascriptModuleDeclaration.js");
var javascriptSemanticReturns_js_1 = require("./javascriptSemanticReturns.js");
var javascriptSemanticDerivedAnalysis_js_1 = require("./javascriptSemanticDerivedAnalysis.js");
var javascriptSemanticValues_js_1 = require("./javascriptSemanticValues.js");
var javascriptElectronMemberWrites_js_1 = require("./javascriptElectronMemberWrites.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticCoverage_js_1 = require("./javascriptSemanticCoverage.js");
var javascriptSemanticResourceLimits_js_1 = require("./javascriptSemanticResourceLimits.js");
var javascriptSourceParser_js_1 = require("./javascriptSourceParser.js");
var javascriptRpcEndpoints_js_1 = require("./javascriptRpcEndpoints.js");
var javascriptModuleInterop_js_1 = require("./javascriptModuleInterop.js");
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
var javascriptCommonJsExportReceivers_js_1 = require("./javascriptCommonJsExportReceivers.js");
/** Recover lexical bindings, aliases, constants, and module links. */
var analyzeJavaScriptSemantics = function (source) {
    var file = (0, javascriptSourceParser_js_1.parseJavaScriptSource)(source);
    return file === null
        ? (0, javascriptSemanticIr_js_1.failedJavaScriptSemanticIr)()
        : (0, exports.analyzeParsedJavaScriptSemantics)(file);
};
exports.analyzeJavaScriptSemantics = analyzeJavaScriptSemantics;
/** Recover lexical references, optionally for one name, without evaluating values or provenance. */
var analyzeParsedJavaScriptReferences = function (file, name) {
    var state = createState(file.program);
    (0, javascriptSemanticTraversal_js_1.completeSemanticSteps)(collectDefinitionsSteps(file.program, state));
    return (0, javascriptSemanticProjection_js_1.collectSemanticReferences)(file.program, state, name);
};
exports.analyzeParsedJavaScriptReferences = analyzeParsedJavaScriptReferences;
var indexedAmbientWriteStates = new WeakSet();
var indexedMemberMutationStates = new WeakSet();
function indexSemanticAmbientWritesSteps(state) {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (indexedAmbientWriteStates.has(state))
                    return [2 /*return*/];
                return [5 /*yield**/, __values((0, javascriptSemanticAmbientWrites_js_1.indexJavaScriptAmbientWritesSteps)(state.program, state))];
            case 1:
                _a.sent();
                indexedAmbientWriteStates.add(state);
                return [2 /*return*/];
        }
    });
}
/** Index alias-aware mutation facts only for consumers that request them. */
function indexSemanticMemberMutationFactsSteps(state) {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (indexedMemberMutationStates.has(state))
                    return [2 /*return*/];
                return [5 /*yield**/, __values(indexSemanticAmbientWritesSteps(state))];
            case 1:
                _a.sent();
                return [5 /*yield**/, __values((0, javascriptSemanticMemberMutations_js_1.collectSemanticMemberMutationsSteps)(state.program, state))];
            case 2:
                _a.sent();
                indexedMemberMutationStates.add(state);
                return [2 /*return*/];
        }
    });
}
/** One owner projects source-site effects for complete reports or early exit. */
var visitSemanticReferenceEffectsAtSite = function (state, site, referenceNode, visit, requestedPath) {
    var _a, _b, _c;
    var _d = semanticReferenceRoot(referenceNode), root = _d.root, inferredPath = _d.path;
    var memberEffectsIndexed = indexedMemberMutationStates.has(state);
    if (!t.isIdentifier(root))
        return {
            bindingId: null,
            resolution: "unknown",
            memberEffectsIndexed: memberEffectsIndexed,
        };
    var lookup = (0, javascriptSemanticState_js_1.semanticBindingLookupAt)(state, root, root.name);
    var binding = "binding" in lookup ? lookup.binding : undefined;
    var blocked = lookup.kind !== "binding" && lookup.kind !== "ambient";
    var resolution = lookup.kind === "binding" ? "resolved" : blocked ? "unknown" : "unbound";
    var path = requestedPath !== null && requestedPath !== void 0 ? requestedPath : inferredPath;
    var metadata = {
        bindingId: (_a = binding === null || binding === void 0 ? void 0 : binding.bindingId) !== null && _a !== void 0 ? _a : null,
        resolution: resolution,
        memberEffectsIndexed: memberEffectsIndexed,
    };
    var retain = function (kind, node, effectPath) {
        if (effectPath !== undefined && !semanticPathsOverlap(path, effectPath))
            return true;
        return visit(__assign(__assign({ kind: kind }, (effectPath === undefined ? {} : { path: effectPath })), { timing: (0, javascriptSemanticMutationInitializers_js_1.semanticEffectTiming)(site, node, state) }));
    };
    if (binding !== undefined) {
        for (var _i = 0, _e = (_b = state.bindingWrites.get(binding.bindingId)) !== null && _b !== void 0 ? _b : []; _i < _e.length; _i++) {
            var node = _e[_i];
            if (!retain("binding-write", node))
                return metadata;
        }
        if (indexedMemberMutationStates.has(state)) {
            for (var _f = 0, _g = binding.memberWrites; _f < _g.length; _f++) {
                var effect = _g[_f];
                if (!retain("member-write", effect.node, effect.path))
                    return metadata;
            }
            for (var _h = 0, _j = binding.escapedPaths; _h < _j.length; _h++) {
                var effect = _j[_h];
                if (!retain("escape", effect.node, effect.path))
                    return metadata;
            }
        }
    }
    else if (lookup.kind === "ambient" || lookup.kind === "uncertain-ambient") {
        for (var _k = 0, _l = (_c = state.ambientBindingWrites.get(root.name)) !== null && _c !== void 0 ? _c : []; _k < _l.length; _k++) {
            var node = _l[_k];
            if (!retain("ambient-write", node))
                return metadata;
        }
    }
    return metadata;
};
/** Preserve the complete diagnostic contract for consumers needing every effect. */
var semanticReferenceEffectsAtSite = function (state, site, referenceNode, requestedPath) {
    var effects = [];
    var metadata = visitSemanticReferenceEffectsAtSite(state, site, referenceNode, function (effect) {
        effects.push(effect);
        return true;
    }, requestedPath);
    return __assign(__assign({}, metadata), { effects: effects });
};
var semanticReferenceRoot = function (node) {
    var path = [];
    var current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    while (t.isMemberExpression(current) ||
        t.isOptionalMemberExpression(current)) {
        var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(current.property, current.computed);
        path.unshift(key !== null && key !== void 0 ? key : null);
        current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current.object).node;
    }
    return { root: current, path: path };
};
var semanticPathsOverlap = function (left, right) {
    for (var index = 0; index < Math.min(left.length, right.length); index++) {
        var leftKey = left[index];
        var rightKey = right[index];
        if (leftKey === undefined || rightKey === undefined)
            return true;
        var leftMatchesRight = typeof rightKey === "string" || typeof rightKey === "number"
            ? (0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)(leftKey, String(rightKey))
            : true;
        var rightMatchesLeft = typeof leftKey === "string" || typeof leftKey === "number"
            ? (0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)(rightKey, String(leftKey))
            : true;
        if (!leftMatchesRight && !rightMatchesLeft)
            return false;
    }
    return true;
};
/** Share the lexical index with bounded, demand-driven boundary analyses. */
function indexJavaScriptBindingsSteps(program) {
    var state;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                state = createState(program);
                return [5 /*yield**/, __values(collectDefinitionsSteps(program, state))];
            case 1:
                _a.sent();
                return [5 /*yield**/, __values(indexSemanticAmbientWritesSteps(state))];
            case 2:
                _a.sent();
                return [2 /*return*/, state];
        }
    });
}
/** Recover semantics from an already parsed JavaScript artifact. */
var analyzeParsedJavaScriptSemantics = function (file, staticImportResolutionMode) {
    if (staticImportResolutionMode === void 0) { staticImportResolutionMode = "import"; }
    return (0, javascriptSemanticTraversal_js_1.completeSemanticSteps)(analyzeParsedJavaScriptSemanticsSteps(file, staticImportResolutionMode));
};
exports.analyzeParsedJavaScriptSemantics = analyzeParsedJavaScriptSemantics;
/**
 * Recover semantics from a parsed artifact with a yield between analysis
 * phases, so a caller can serve control messages within one large file.
 * Each phase completes before the next starts; results equal the synchronous
 * form.
 */
function analyzeParsedJavaScriptSemanticsSteps(file, staticImportResolutionMode) {
    var state, commonJsReceivers, references, parserPartial, bindings, callables, moduleLinks, derived;
    if (staticImportResolutionMode === void 0) { staticImportResolutionMode = "import"; }
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                state = createState(file.program, staticImportResolutionMode);
                return [5 /*yield**/, __values(collectDefinitionsSteps(file.program, state))];
            case 1:
                _a.sent();
                return [5 /*yield**/, __values(indexSemanticAmbientWritesSteps(state))];
            case 2:
                _a.sent();
                return [5 /*yield**/, __values(indexSemanticMemberMutationFactsSteps(state))];
            case 3:
                _a.sent();
                return [5 /*yield**/, __values((0, javascriptCommonJsExportReceivers_js_1.indexCommonJsExportReceiversSteps)(state))];
            case 4:
                commonJsReceivers = _a.sent();
                return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(file.program, {
                        enter: function (node) { return (0, javascriptSemanticProjection_js_1.collectSemanticModuleLink)(node, state, commonJsReceivers); },
                    }))];
            case 5:
                _a.sent();
                return [4 /*yield*/];
            case 6:
                _a.sent();
                return [5 /*yield**/, __values((0, javascriptSemanticProjection_js_1.collectSemanticReferencesSteps)(file.program, state))];
            case 7:
                references = _a.sent();
                parserPartial = file.errors.length > 0;
                bindings = (0, javascriptSemanticProjection_js_1.immutableSemanticBindings)(state);
                return [4 /*yield*/];
            case 8:
                _a.sent();
                callables = (0, javascriptSemanticReturns_js_1.collectSemanticReturns)(state, parserPartial);
                return [4 /*yield*/];
            case 9:
                _a.sent();
                moduleLinks = (0, javascriptSemanticReturns_js_1.resolveSemanticModuleCallables)(state, callables, bindings);
                return [5 /*yield**/, __values((0, javascriptSemanticDerivedAnalysis_js_1.collectJavaScriptDerivedSemanticsSteps)(file.program, state, callables, parserPartial))];
            case 10:
                derived = _a.sent();
                return [2 /*return*/, __assign(__assign({ schema: "JavaScriptSemanticIR", scopes: (0, javascriptSemanticProjection_js_1.immutableSemanticScopes)(state), bindings: bindings, callables: callables, references: references, moduleLinks: moduleLinks }, derived), { coverage: (0, javascriptSemanticCoverage_js_1.semanticCoverage)(parserPartial, __spreadArray([], new Set(__spreadArray(__spreadArray([], state.valueResourceLimits, true), state.getterResourceLimits, true)), true).sort()), limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray([], __spreadArray([], state.getterResourceLimits, true).sort()
                            .map(javascriptSemanticResourceLimits_js_1.semanticResourceLimitReason), true), (parserPartial
                            ? [
                                "The parser recovered from syntax errors; affected bindings are partial.",
                            ]
                            : []), true), ((0, javascriptModuleDeclaration_js_1.hasUncertainTypeOnlyModuleSideEffect)(file.program)
                            ? [
                                "Compiler options are unavailable; inline type-only imports or re-exports may preserve a module side-effect dependency.",
                            ]
                            : []), true), [
                            "Values and aliases were recovered from inert syntax only; no JavaScript was executed.",
                            "Return sites include only direct callable returns; nested callable returns remain separate.",
                            "Local call, argument, return, and closure relations are static candidates and do not prove runtime invocation.",
                            "Promise ownership covers explicit unshadowed Promise construction, static factories, aggregation, chaining, and await syntax only.",
                            "Cross-function mutation and dynamic property resolution remain unknown.",
                        ], false) })];
        }
    });
}
/**
 * Index bindings and classify receivers from one definitions pass. Receiver
 * facts read the definitions-only phase. Consumers request ambient writes and
 * lexical references only when needed; each optional index is built once.
 */
function indexJavaScriptBindingsWithReceiversSteps(program, hostContext) {
    var state, scope, binding, receivers, references;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                state = createState(program);
                if (hostContext === "commonjs-wrapper") {
                    scope = (0, javascriptSemanticState_js_1.currentSemanticScope)(state.scopes);
                    binding = __assign(__assign({}, createBinding(scope, "require", "parameter", false)), { hostOrigin: "commonjs-wrapper" });
                    scope.bindings.set(binding.name, binding);
                    state.bindingsById.set(binding.bindingId, binding);
                }
                return [5 /*yield**/, __values(collectDefinitionsSteps(program, state))];
            case 1:
                _a.sent();
                return [5 /*yield**/, __values(classifyDefinitionReceiversSteps(program, state))];
            case 2:
                receivers = _a.sent();
                return [2 /*return*/, {
                        sourceType: program.sourceType,
                        bindings: state,
                        receivers: receivers,
                        indexAmbientWritesSteps: function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [5 /*yield**/, __values(indexSemanticAmbientWritesSteps(state))];
                                    case 1:
                                        _a.sent();
                                        return [2 /*return*/];
                                }
                            });
                        },
                        indexMemberMutationFactsSteps: function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [5 /*yield**/, __values(indexSemanticMemberMutationFactsSteps(state))];
                                    case 1:
                                        _a.sent();
                                        return [2 /*return*/];
                                }
                            });
                        },
                        bindingForReferenceAt: function (referenceNode) {
                            var root = semanticReferenceRoot(referenceNode).root;
                            return t.isIdentifier(root)
                                ? (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, root, root.name)
                                : undefined;
                        },
                        effectsForReferenceAt: function (site, referenceNode, propertyPath) {
                            return semanticReferenceEffectsAtSite(state, site, referenceNode, propertyPath);
                        },
                        referenceMayHaveChangedAt: function (site, referenceNode, propertyPath) {
                            if (!indexedMemberMutationStates.has(state))
                                return true;
                            var changed = false;
                            var metadata = visitSemanticReferenceEffectsAtSite(state, site, referenceNode, function (effect) {
                                changed = effect.timing !== "after";
                                return !changed;
                            }, propertyPath);
                            return metadata.resolution !== "resolved" || changed;
                        },
                        referencesSteps: function () {
                            var _a;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        if (!(references !== null && references !== void 0)) return [3 /*break*/, 1];
                                        _a = references;
                                        return [3 /*break*/, 3];
                                    case 1: return [5 /*yield**/, __values((0, javascriptSemanticProjection_js_1.collectSemanticReferencesSteps)(program, state))];
                                    case 2:
                                        _a = (references = _b.sent());
                                        _b.label = 3;
                                    case 3:
                                        _a;
                                        return [2 /*return*/, references];
                                }
                            });
                        },
                    }];
        }
    });
}
function classifyDefinitionReceiversSteps(program, state) {
    var facts, extensionStateReads, roots, clients, classifyRpcRoot, classifyOpenReceiver, _i, extensionStateReads_1, start;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                facts = new Map();
                extensionStateReads = [];
                roots = new Set();
                clients = new Map();
                classifyRpcRoot = function (node) {
                    if (!t.isMemberExpression(node) && !t.isOptionalMemberExpression(node))
                        return;
                    var root = node.object;
                    if (!t.isIdentifier(root))
                        return;
                    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, root, root.name);
                    if (binding === undefined)
                        return;
                    var client = clients.get(binding.bindingId);
                    if (client === undefined) {
                        var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
                        client =
                            initializer !== undefined &&
                                initializer.projection.length === 0 &&
                                (0, javascriptRpcEndpoints_js_1.isJavaScriptRpcClientFactory)(initializer.node);
                        clients.set(binding.bindingId, client);
                    }
                    if (client)
                        roots.add(root);
                };
                classifyOpenReceiver = function (node) {
                    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
                    if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
                        return;
                    var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.callee).node;
                    if (!t.isMemberExpression(callee) && !t.isOptionalMemberExpression(callee))
                        return;
                    var object = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee.object).node;
                    var method = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed);
                    if (method === "get") {
                        if (isConfigurationReceiver(state, object))
                            facts.set((_a = node.start) !== null && _a !== void 0 ? _a : -1, "configuration");
                        else if (isExtensionStateMember(object))
                            extensionStateReads.push((_b = node.start) !== null && _b !== void 0 ? _b : -1);
                        return;
                    }
                    if (method !== "open" || !t.isIdentifier(object))
                        return;
                    var receiver = object.name;
                    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, receiver);
                    if (binding === undefined) {
                        if ((0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, node, receiver))
                            return;
                        var fact = openGlobalFact(receiver);
                        if (fact !== undefined)
                            facts.set((_c = node.start) !== null && _c !== void 0 ? _c : -1, fact);
                        return;
                    }
                    // A lexically bound receiver overrides ambient browser globals. Mark an
                    // otherwise unresolved local as local so name-based window.open
                    // heuristics do not hide its XHR-like overloads.
                    facts.set((_d = node.start) !== null && _d !== void 0 ? _d : -1, "local");
                    if (receiver === "indexedDB" || receiver === "caches") {
                        facts.set((_e = node.start) !== null && _e !== void 0 ? _e : -1, receiver === "indexedDB" ? "local-indexed-db" : "local-cache-storage");
                        return;
                    }
                    if (binding.mutable || binding.initializers.length !== 1)
                        return;
                    var initializerSource = (_f = binding.initializers[0]) === null || _f === void 0 ? void 0 : _f.node;
                    if (initializerSource === undefined)
                        return;
                    var initializer = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(initializerSource).node;
                    if (!t.isIdentifier(initializer))
                        return;
                    var initializerBinding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, initializer, initializer.name);
                    if (initializerBinding !== undefined) {
                        if (initializer.name === "indexedDB" || initializer.name === "caches") {
                            var localFact = initializer.name === "indexedDB"
                                ? "local-indexed-db"
                                : "local-cache-storage";
                            facts.set((_g = node.start) !== null && _g !== void 0 ? _g : -1, localFact);
                            if (initializerBinding.mutable ||
                                initializerBinding.initializers.length !== 1)
                                return;
                            var nestedSource = (_h = initializerBinding.initializers[0]) === null || _h === void 0 ? void 0 : _h.node;
                            if (nestedSource === undefined)
                                return;
                            var nested = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(nestedSource).node;
                            if (t.isIdentifier(nested)) {
                                var nestedFact = resolveGlobalAliasFact(state, initializer, nested.name);
                                if (nestedFact !== undefined)
                                    facts.set((_j = node.start) !== null && _j !== void 0 ? _j : -1, nestedFact);
                            }
                        }
                        else if (initializer.name === "window") {
                            facts.set((_k = node.start) !== null && _k !== void 0 ? _k : -1, "local");
                        }
                        return;
                    }
                    var aliasFact = resolveGlobalAliasFact(state, initializer, initializer.name);
                    if (aliasFact !== undefined)
                        facts.set((_l = node.start) !== null && _l !== void 0 ? _l : -1, aliasFact);
                };
                return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(program, {
                        enter: function (node) {
                            classifyRpcRoot(node);
                            classifyOpenReceiver(node);
                        },
                    }))];
            case 1:
                _a.sent();
                if (extensionStateReads.length > 0 && importsVsCodeModule(state))
                    for (_i = 0, extensionStateReads_1 = extensionStateReads; _i < extensionStateReads_1.length; _i++) {
                        start = extensionStateReads_1[_i];
                        facts.set(start, "extension-state");
                    }
                return [2 /*return*/, { openReceivers: facts, rpcClientRoots: roots }];
        }
    });
}
/** VS Code passes extension state through ExtensionContext, not an import. */
var isExtensionStateMember = function (receiver) {
    return (t.isMemberExpression(receiver) || t.isOptionalMemberExpression(receiver)) &&
        (function () {
            var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(receiver.property, receiver.computed);
            return key === "globalState" || key === "workspaceState";
        })();
};
/** Require module evidence before treating a familiar member as VS Code state. */
var importsVsCodeModule = function (state) {
    return __spreadArray([], state.bindingsById.values(), true).some(function (binding) {
        var _a, _b;
        return binding.directOrigins.some(function (_a) {
            var specifier = _a.specifier;
            return specifier === "vscode";
        }) ||
            ((_b = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)((_a = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state)) === null || _a === void 0 ? void 0 : _a.node, state)) === null || _b === void 0 ? void 0 : _b.origin.specifier) === "vscode";
    });
};
/**
 * Whether a call spells VS Code's `workspace.getConfiguration(section)`, whose
 * result `.get` reads setting keys rather than request paths. The `workspace`
 * member is required: a bare or differently scoped `getConfiguration` may be
 * an application's own HTTP client factory. Minifiers keep property names, so
 * bundled `x.workspace.getConfiguration` still matches.
 */
var isConfigurationAccessorCall = function (state, node) {
    var _a;
    node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
        return false;
    var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.callee).node;
    if ((!t.isMemberExpression(callee) && !t.isOptionalMemberExpression(callee)) ||
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed) !==
            "getConfiguration")
        return false;
    var host = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee.object).node;
    var matchesSpelling = t.isIdentifier(host)
        ? host.name === "workspace"
        : (t.isMemberExpression(host) || t.isOptionalMemberExpression(host)) &&
            (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(host.property, host.computed) === "workspace";
    if (!matchesSpelling)
        return false;
    var root = t.isIdentifier(host)
        ? host
        : t.isMemberExpression(host) || t.isOptionalMemberExpression(host)
            ? (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(host.object).node
            : undefined;
    if (!t.isIdentifier(root))
        return false;
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, root, root.name);
    if (binding === undefined)
        return !(0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, root, root.name);
    var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
    var origins = __spreadArray(__spreadArray([], binding.directOrigins, true), (initializer === undefined
        ? []
        : [(_a = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(initializer.node, state)) === null || _a === void 0 ? void 0 : _a.origin]), true);
    return origins.some(function (origin) {
        return (origin === null || origin === void 0 ? void 0 : origin.specifier) === "vscode" &&
            (t.isIdentifier(host)
                ? origin.importedPath.at(-1) === "workspace" ||
                    (initializer === null || initializer === void 0 ? void 0 : initializer.projection.at(-1)) === "workspace"
                : origin.importedPath.length === 0 ||
                    (origin.importedPath.length === 1 &&
                        (origin.importedPath[0] === "*" ||
                            origin.importedPath[0] === "default")));
    });
};
/**
 * Whether a `.get` receiver is a configuration accessor result, either inline
 * or through a binding whose only visible write is one unconditional
 * initializer. Minifiers emit `let` for such bindings, so declaration kind
 * alone does not decide.
 */
var isConfigurationReceiver = function (state, receiver) {
    if (isConfigurationAccessorCall(state, receiver))
        return true;
    if (!t.isIdentifier(receiver))
        return false;
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, receiver, receiver.name);
    var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
    return (initializer !== undefined &&
        initializer.projection.length === 0 &&
        isConfigurationAccessorCall(state, initializer.node));
};
var openGlobalFact = function (name) {
    if (name === "window" ||
        name === "self" ||
        name === "globalThis" ||
        name === "top" ||
        name === "parent" ||
        name === "opener" ||
        name === "frames" ||
        name === "document")
        return "window";
    if (name === "indexedDB")
        return "indexed-db";
    if (name === "caches")
        return "cache-storage";
    return undefined;
};
var resolveGlobalAliasFact = function (state, node, name) {
    if ((0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, name) !== undefined ||
        (0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, node, name))
        return undefined;
    return openGlobalFact(name);
};
/**
 * Proven Electron export path segments for call and construction roots, keyed by
 * root offset. Only proven Electron origins are present; callers must not
 * infer an Electron export from an absent entry or familiar local name.
 */
var classifyParsedJavaScriptElectronBindings = function (file) {
    return (0, javascriptSemanticTraversal_js_1.completeSemanticSteps)(classifyParsedJavaScriptElectronBindingsSteps(file));
};
exports.classifyParsedJavaScriptElectronBindings = classifyParsedJavaScriptElectronBindings;
/** Resolve Electron aliases while yielding during lexical and AST scans. */
function classifyParsedJavaScriptElectronBindingsSteps(file) {
    var state;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                state = createState(file.program);
                return [5 /*yield**/, __values(collectDefinitionsSteps(file.program, state))];
            case 1:
                _a.sent();
                return [5 /*yield**/, __values(indexJavaScriptElectronIdentitySteps(file.program, state))];
            case 2: return [2 /*return*/, (_a.sent())
                    .bindings];
        }
    });
}
function indexJavaScriptElectronIdentitySteps(program, state) {
    var facts, interop, writes, collectedWrites, exportsByBinding, rootExport, intactExport;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                facts = new Map();
                interop = (0, javascriptModuleInterop_js_1.createSemanticModuleInterop)(state);
                writes = new javascriptSemanticPropertyPaths_js_1.SemanticPropertyPathCoverage();
                collectedWrites = false;
                exportsByBinding = new Map();
                rootExport = function (root) {
                    var _a;
                    if (t.isIdentifier(root)) {
                        if ((0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, root, root.name))
                            return undefined;
                        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, root, root.name);
                        if (binding === undefined)
                            return undefined;
                        var exported = exportsByBinding.get(binding.bindingId);
                        if (exported === undefined) {
                            exported = electronExport(binding, state, interop);
                            exportsByBinding.set(binding.bindingId, exported);
                        }
                        return collectedWrites && interop.invalidated(binding)
                            ? undefined
                            : (exported !== null && exported !== void 0 ? exported : undefined);
                    }
                    var wrapped = interop.callOrigin(root);
                    var origin = wrapped === undefined
                        ? (_a = electronRequireOrigin(root, state)) === null || _a === void 0 ? void 0 : _a.origin
                        : collectedWrites && interop.invalidatedCall(root)
                            ? undefined
                            : wrapped.origin;
                    return origin !== undefined && javascriptElectronMemberWrites_js_1.ELECTRON_MODULE.test(origin.specifier)
                        ? (0, javascriptElectronMemberWrites_js_1.electronExportPath)(origin.importedPath)
                        : undefined;
                };
                return [5 /*yield**/, __values((0, javascriptElectronMemberWrites_js_1.collectJavaScriptIdentityWritesSteps)(program, function (node, kind) {
                        var _a, _b;
                        if (kind === "opaque-call")
                            return [interop.opaqueMutationPath(node)];
                        var _c = (0, javascriptElectronMemberWrites_js_1.electronMemberPath)(node), root = _c.root, members = _c.members;
                        var exported = kind === "binding" ? undefined : rootExport(root);
                        var path = exported === undefined
                            ? ((_a = interop.intrinsicPath(root)) !== null && _a !== void 0 ? _a : (kind === "member"
                                ? (_b = interop.boundIntrinsic(root)) === null || _b === void 0 ? void 0 : _b.path
                                : undefined))
                            : __spreadArray(["electron"], exported, true);
                        return path === undefined ? [] : [__spreadArray(__spreadArray([], path, true), members, true)];
                    }, interop.intrinsicInvocation, interop.staticString, interop.isFreshObject, function (node, path) {
                        if (path[0] === "electron")
                            writes.retain(path);
                        else
                            interop.retainWrite(node, path);
                    }))];
            case 1:
                _a.sent();
                collectedWrites = true;
                intactExport = function (path) {
                    var _a;
                    return javascriptElectronMemberWrites_js_1.ELECTRON_MODULE.test((_a = path[0]) !== null && _a !== void 0 ? _a : "") &&
                        !writes.covers(__spreadArray(["electron"], path.slice(1), true));
                };
                return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(program, {
                        enter: function (node) {
                            var _a;
                            if (!t.isCallExpression(node) &&
                                !t.isOptionalCallExpression(node) &&
                                !t.isNewExpression(node))
                                return;
                            var _b = (0, javascriptElectronMemberWrites_js_1.electronMemberPath)(node.callee), root = _b.root, members = _b.members;
                            var exported = rootExport(root);
                            if (exported !== undefined &&
                                intactExport(__spreadArray(__spreadArray(["electron"], exported, true), members, true)))
                                facts.set((_a = root.start) !== null && _a !== void 0 ? _a : -1, exported);
                        },
                    }))];
            case 2:
                _a.sent();
                return [2 /*return*/, { bindings: facts, intactExport: intactExport, exportPath: rootExport }];
        }
    });
}
// Read import and require origins directly; general value evaluation is
// unnecessary here and costly across large vendor bundles.
var electronExport = function (binding, state, interop) {
    var _a;
    var reassigned = binding.definitions.some(function (_a) {
        var kind = _a.kind;
        return kind === "assignment";
    });
    var converted = interop.origin(binding);
    if (reassigned && converted === undefined)
        return null;
    var directOrigin = (_a = converted === null || converted === void 0 ? void 0 : converted.origin) !== null && _a !== void 0 ? _a : bindingOrigin(binding, state);
    var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
    if (directOrigin === undefined && initializer === undefined)
        return null;
    var provenance = directOrigin === undefined
        ? (0, javascriptSemanticValues_js_1.evaluateSemanticProvenance)(binding, state)
        : undefined;
    var origin = directOrigin !== null && directOrigin !== void 0 ? directOrigin : ((provenance === null || provenance === void 0 ? void 0 : provenance.status) === "module" && provenance.origins.length === 1
        ? provenance.origins[0]
        : undefined);
    return origin !== undefined && javascriptElectronMemberWrites_js_1.ELECTRON_MODULE.test(origin.specifier)
        ? (0, javascriptElectronMemberWrites_js_1.electronExportPath)(origin.importedPath)
        : null;
};
var electronRequireOrigin = function (node, state) {
    var _a;
    return (_a = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(node, state)) !== null && _a !== void 0 ? _a : (0, javascriptBundledRequireOrigin_js_1.semanticBundledRequireOrigin)(node, state);
};
var bindingOrigin = function (binding, state) {
    var _a;
    if (binding.directOrigins.length > 0)
        return binding.directOrigins.length === 1
            ? binding.directOrigins[0]
            : undefined;
    var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
    if (initializer === undefined)
        return undefined;
    var origin = (_a = electronRequireOrigin(initializer.node, state)) === null || _a === void 0 ? void 0 : _a.origin;
    var projection = initializer.projection;
    return origin === undefined ||
        !projection.every(function (key) { return typeof key === "string"; })
        ? undefined
        : __assign(__assign({}, origin), { importedPath: __spreadArray(__spreadArray([], origin.importedPath, true), projection, true) });
};
var createState = function (program, staticImportResolutionMode) {
    if (staticImportResolutionMode === void 0) { staticImportResolutionMode = "import"; }
    var root = {
        scopeId: (0, javascriptSemanticState_js_1.semanticScopeId)("program", program),
        parentScopeId: null,
        kind: "program",
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(program),
        bindingsComplete: true,
        bindings: new Map(),
    };
    return {
        program: program,
        staticImportResolutionMode: staticImportResolutionMode,
        valueResourceLimits: new Set(),
        getterResourceLimits: new Set(),
        parentsByNode: new WeakMap(),
        scopes: [root],
        scopesById: new Map([[root.scopeId, root]]),
        scopeByNode: new WeakMap([[program, root]]),
        bindingsById: new Map(),
        bindingWrites: new Map(),
        prototypeRequireMutationObserved: false,
        prototypeEnumerationMayAffect: false,
        callables: [],
        callableNodesById: new Map(),
        moduleLinks: [],
        linkedRequireCalls: new WeakSet(),
        moduleLinkBindings: new WeakMap(),
        defaultExportExpressions: new WeakMap(),
        conditionallySkippedExpressions: new WeakSet(),
        requiredModuleEffects: new Map(),
        ambientBindingWrites: new Map(),
        ambientWrites: new javascriptSemanticPropertyPaths_js_1.SemanticPropertyPathCoverage(),
        ambientWriteEffects: [],
    };
};
function collectDefinitionsSteps(program, state) {
    var stack, openedScopes, assignments, needsPrototypeFacts, functionBodies, _i, _a, _b, index, _c, node, scope, conditionallySkipped, _d, _e, _f, index, _g, body, scope, parameters, _h, parameters_1, parameter, _j, _k, identifier;
    return __generator(this, function (_l) {
        switch (_l.label) {
            case 0:
                stack = [
                    (0, javascriptSemanticState_js_1.currentSemanticScope)(state.scopes),
                ];
                openedScopes = new WeakMap();
                assignments = [];
                needsPrototypeFacts = false;
                functionBodies = [];
                return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(program, {
                        enter: function (node, parent, readAncestors) {
                            var _a;
                            if (parent !== null)
                                state.parentsByNode.set(node, parent);
                            if (t.isWithStatement(node) ||
                                t.isForInStatement(node) ||
                                t.isForOfStatement(node))
                                needsPrototypeFacts = true;
                            var parentScope = (0, javascriptSemanticState_js_1.currentSemanticScope)(stack);
                            if (parent !== null &&
                                (t.isObjectMethod(parent) || t.isClassMethod(parent)) &&
                                parent.computed &&
                                parent.key === node &&
                                parentScope.parentScopeId !== null) {
                                // A computed method key is evaluated before entering the method's
                                // parameter and body environments.
                                var keyScope = state.scopesById.get(parentScope.parentScopeId);
                                if (keyScope !== undefined) {
                                    stack.push(keyScope);
                                    openedScopes.set(node, 1);
                                    parentScope = keyScope;
                                }
                            }
                            if (parent !== null &&
                                t.isWithStatement(parent) &&
                                parent.body === node) {
                                var dynamicScope = {
                                    scopeId: "".concat((0, javascriptSemanticState_js_1.semanticScopeId)("block", parent), ":with"),
                                    parentScopeId: parentScope.scopeId,
                                    kind: "block",
                                    location: (0, javascriptStaticAnalysisHelpers_js_1.range)(parent),
                                    bindingsComplete: false,
                                    bindings: new Map(),
                                    dynamicWithStatement: parent,
                                };
                                state.scopes.push(dynamicScope);
                                state.scopesById.set(dynamicScope.scopeId, dynamicScope);
                                stack.push(dynamicScope);
                                openedScopes.set(node, 1);
                                parentScope = dynamicScope;
                            }
                            bindOuterDeclaration(node, parentScope, state);
                            var nested = nestedScope(node, parent, parentScope, state);
                            if (nested !== undefined) {
                                stack.push(nested);
                                openedScopes.set(node, ((_a = openedScopes.get(node)) !== null && _a !== void 0 ? _a : 0) + 1);
                                if (t.isBlockStatement(node) && t.isFunction(parent))
                                    functionBodies.push({
                                        body: node,
                                        scope: nested,
                                        parameters: (0, javascriptAstValues_js_1.runtimeFunctionParameters)(parent),
                                    });
                            }
                            var scope = (0, javascriptSemanticState_js_1.currentSemanticScope)(stack);
                            // Other nodes inherit the nearest boundary through their AST parents.
                            // Avoid a second full-tree index for the same lexical relationship.
                            if (parent === null || openedScopes.has(node))
                                state.scopeByNode.set(node, scope);
                            (0, javascriptSemanticProjection_js_1.collectSemanticCallable)({
                                node: node,
                                parent: parent,
                                containerScope: parentScope,
                                bodyScope: nested,
                                state: state,
                            });
                            bindInnerDeclaration(node, parent, scope, state);
                            if (t.isVariableDeclarator(node) &&
                                node.init != null &&
                                parent !== null &&
                                t.isVariableDeclaration(parent, { kind: "var" }) &&
                                writeMayBeSkipped(node, readAncestors()))
                                state.conditionallySkippedExpressions.add(node.init);
                            if (t.isAssignmentExpression(node) ||
                                t.isUpdateExpression(node) ||
                                t.isForOfStatement(node) ||
                                t.isForInStatement(node))
                                assignments.push({
                                    node: node,
                                    scope: scope,
                                    conditionallySkipped: t.isForOfStatement(node) ||
                                        t.isForInStatement(node) ||
                                        writeMayBeSkipped(node, readAncestors()),
                                });
                        },
                        exit: function (node) {
                            var _a;
                            for (var count = (_a = openedScopes.get(node)) !== null && _a !== void 0 ? _a : 0; count > 0; count--)
                                stack.pop();
                        },
                    }))];
            case 1:
                _l.sent();
                if (!needsPrototypeFacts) return [3 /*break*/, 3];
                return [5 /*yield**/, __values(indexPrototypeUncertaintySteps(program, state))];
            case 2:
                _l.sent();
                _l.label = 3;
            case 3:
                _i = 0, _a = assignments.entries();
                _l.label = 4;
            case 4:
                if (!(_i < _a.length)) return [3 /*break*/, 8];
                _b = _a[_i], index = _b[0], _c = _b[1], node = _c.node, scope = _c.scope, conditionallySkipped = _c.conditionallySkipped;
                if (!(index % 64 === 0)) return [3 /*break*/, 6];
                return [4 /*yield*/];
            case 5:
                _l.sent();
                _l.label = 6;
            case 6:
                bindAssignment(node, scope, state, conditionallySkipped);
                _l.label = 7;
            case 7:
                _i++;
                return [3 /*break*/, 4];
            case 8:
                _d = 0, _e = functionBodies.entries();
                _l.label = 9;
            case 9:
                if (!(_d < _e.length)) return [3 /*break*/, 13];
                _f = _e[_d], index = _f[0], _g = _f[1], body = _g.body, scope = _g.scope, parameters = _g.parameters;
                if (!(index % 64 === 0)) return [3 /*break*/, 11];
                return [4 /*yield*/];
            case 10:
                _l.sent();
                _l.label = 11;
            case 11:
                for (_h = 0, parameters_1 = parameters; _h < parameters_1.length; _h++) {
                    parameter = parameters_1[_h];
                    for (_j = 0, _k = (0, javascriptAstValues_js_1.semanticWriteTargets)(t.isTSParameterProperty(parameter) ? parameter.parameter : parameter); _j < _k.length; _j++) {
                        identifier = _k[_j];
                        if (t.isIdentifier(identifier))
                            copyParameterToBody({ identifier: identifier, body: body, scope: scope, state: state });
                    }
                }
                _l.label = 12;
            case 12:
                _d++;
                return [3 /*break*/, 9];
            case 13: return [2 /*return*/];
        }
    });
}
var prototypeOwners = ["Object", "Array", "String"];
/** Preserve uncertainty when source can change or expose a built-in prototype. */
function indexPrototypeUncertaintySteps(program, state) {
    var taint, globalOwner, prototypeOwner, objectMethod, mutators;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                taint = function (owner) {
                    if (owner === "Object")
                        state.prototypeRequireMutationObserved = undefined;
                    state.prototypeEnumerationMayAffect = undefined;
                };
                globalOwner = function (node) {
                    var value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
                    for (var _i = 0, prototypeOwners_1 = prototypeOwners; _i < prototypeOwners_1.length; _i++) {
                        var owner = prototypeOwners_1[_i];
                        if ((0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(value, state, owner))
                            return owner;
                        if (t.isIdentifier(value, { name: owner }) &&
                            (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, value, owner) === undefined)
                            return owner;
                    }
                    return undefined;
                };
                prototypeOwner = function (node) {
                    var value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
                    return (t.isMemberExpression(value) ||
                        t.isOptionalMemberExpression(value)) &&
                        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(value.property, value.computed) === "prototype"
                        ? globalOwner(value.object)
                        : undefined;
                };
                objectMethod = function (node) {
                    var _a;
                    var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
                    return (t.isMemberExpression(callee) ||
                        t.isOptionalMemberExpression(callee)) &&
                        globalOwner(callee.object) === "Object"
                        ? ((_a = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed)) !== null && _a !== void 0 ? _a : undefined)
                        : undefined;
                };
                mutators = new Set([
                    "defineProperty",
                    "defineProperties",
                    "setPrototypeOf",
                ]);
                return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(program, {
                        enter: function (node, parent) {
                            var _a, _b, _c;
                            var write = (0, javascriptAstValues_js_1.semanticWriteSiteTarget)(node);
                            if (write !== null) {
                                for (var _i = 0, _d = (0, javascriptAstValues_js_1.semanticWriteTargets)(write); _i < _d.length; _i++) {
                                    var target = _d[_i];
                                    var value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(target).node;
                                    if (t.isMemberExpression(value) ||
                                        t.isOptionalMemberExpression(value)) {
                                        var owner_1 = (_a = prototypeOwner(value.object)) !== null && _a !== void 0 ? _a : globalOwner(value.object);
                                        if (owner_1 !== undefined)
                                            taint(owner_1);
                                    }
                                    else {
                                        var owner_2 = globalOwner(value);
                                        if (owner_2 !== undefined)
                                            taint(owner_2);
                                    }
                                }
                            }
                            if (t.isCallExpression(node) || t.isOptionalCallExpression(node)) {
                                var method = objectMethod(node.callee);
                                var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.callee).node;
                                if (t.isMemberExpression(callee) ||
                                    t.isOptionalMemberExpression(callee)) {
                                    var owner_3 = prototypeOwner(callee.object);
                                    if (owner_3 !== undefined)
                                        taint(owner_3);
                                }
                                for (var _e = 0, _f = node.arguments.entries(); _e < _f.length; _e++) {
                                    var _g = _f[_e], index = _g[0], argument = _g[1];
                                    var owner_4 = (_b = prototypeOwner(argument)) !== null && _b !== void 0 ? _b : globalOwner(argument);
                                    if (owner_4 === undefined)
                                        continue;
                                    // These intrinsics mutate only their first argument. Linking another
                                    // object's prototype to this one does not mutate this prototype.
                                    if (method !== undefined && mutators.has(method) && index !== 0)
                                        continue;
                                    taint(owner_4);
                                }
                            }
                            var owner = (_c = prototypeOwner(node)) !== null && _c !== void 0 ? _c : globalOwner(node);
                            if (owner === undefined || parent === null)
                                return;
                            if ((t.isMemberExpression(parent) ||
                                t.isOptionalMemberExpression(parent)) &&
                                parent.object === node)
                                return;
                            if ((t.isCallExpression(parent) || t.isOptionalCallExpression(parent)) &&
                                parent.arguments.includes(node))
                                return;
                            if (t.isIdentifier(node) && (0, javascriptSemanticProjection_js_1.semanticReferenceRole)(node, parent) === null)
                                return;
                            taint(owner);
                        },
                    }))];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}
var copyParameterToBody = function (input) {
    var identifier = input.identifier, body = input.body, scope = input.scope, state = input.state;
    var binding = scope.bindings.get(identifier.name);
    if (binding === undefined ||
        binding.kind !== "variable" ||
        binding.definitions.some(function (_a) {
            var kind = _a.kind;
            return kind === "function";
        }))
        return;
    // A separate body var environment starts with the parameter's value. The
    // real parameter identifier retains its scope and source location; entryBody
    // records when the copy occurs without inventing an expression in the AST.
    binding.initializers.unshift({
        node: identifier,
        projection: [],
        entryBody: body,
    });
    for (var index = binding.initializers.length - 1; index >= 0; index -= 1) {
        var initializer = binding.initializers[index];
        if (initializer !== undefined &&
            initializer.entryBody === undefined &&
            initializer.projection.length === 0 &&
            t.isIdentifier(initializer.node) &&
            (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, initializer.node, initializer.node.name) === binding)
            // Direct self-initialization preserves the prior value, including any
            // actual overwrite before it. Keep the source definition/reference facts.
            binding.initializers.splice(index, 1);
    }
};
var writeMayBeSkipped = function (node, ancestors) {
    var child = node;
    for (var index = ancestors.length - 1; index >= 0; index -= 1) {
        var parent_1 = ancestors[index];
        if (parent_1 === undefined ||
            t.isFunction(parent_1) ||
            t.isProgram(parent_1) ||
            t.isStaticBlock(parent_1))
            return false;
        if ((0, javascriptSemanticEvaluationOrder_js_1.semanticBranchMayBeSkipped)(parent_1, child))
            return true;
        child = parent_1;
    }
    return false;
};
var bindOuterDeclaration = function (node, scope, state) {
    if (t.isFunctionDeclaration(node) && t.isIdentifier(node.id))
        addBinding({
            state: state,
            scope: scope,
            name: node.id.name,
            kind: "function",
            mutable: false,
            definitionNode: node.id,
            initializer: node,
        });
    else if (t.isClassDeclaration(node) && t.isIdentifier(node.id))
        addBinding({
            state: state,
            scope: scope,
            name: node.id.name,
            kind: "class",
            mutable: false,
            definitionNode: node.id,
            initializer: node,
        });
};
var bindInnerDeclaration = function (node, parent, scope, state) {
    var _a;
    if (t.isImportDeclaration(node))
        bindImports(node, scope, state);
    else if (t.isTSImportEqualsDeclaration(node))
        bindImportEquals(node, scope, state);
    else if (t.isVariableDeclarator(node))
        bindPattern(__assign({ pattern: node.id, initializer: (_a = node.init) !== null && _a !== void 0 ? _a : null, scope: (0, javascriptSemanticState_js_1.semanticVariableScope)(scope, parent, state), state: state, mutable: parent !== null && t.isVariableDeclaration(parent)
                ? parent.kind !== "const"
                : true }, (parent !== null && t.isVariableDeclaration(parent)
            ? { declarationKind: parent.kind }
            : {})));
    else if (t.isClassExpression(node) && t.isIdentifier(node.id))
        addBinding({
            state: state,
            scope: scope,
            name: node.id.name,
            kind: "class",
            mutable: false,
            definitionNode: node.id,
            initializer: node,
        });
    else if (t.isFunction(node))
        bindFunctionLocals(node, scope, state);
    else if (t.isCatchClause(node) && node.param != null)
        bindPattern({
            pattern: node.param,
            initializer: null,
            scope: scope,
            state: state,
            mutable: true,
            kind: "catch",
        });
};
var bindImportEquals = function (node, scope, state) {
    var specifier = (0, javascriptModuleDeclaration_js_1.semanticImportEqualsSpecifier)(node);
    if (specifier === null)
        return;
    addBinding({
        state: state,
        scope: scope,
        name: node.id.name,
        kind: "import",
        mutable: false,
        definitionNode: node.id,
        initializer: null,
        directOrigin: { specifier: specifier, importedPath: [], resolutionMode: "require" },
    });
};
// A parameter or catch binding starts with a caller-supplied value that a
// conditional logical assignment can retain, so its RHS is not exact.
var hasIncomingValue = function (identifier, scope, state) {
    var _a;
    var kind = (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingFromScope)(scope, identifier.name, state)) === null || _a === void 0 ? void 0 : _a.kind;
    return kind === "parameter" || kind === "catch";
};
var bindAssignment = function (node, scope, state, conditionallySkipped) {
    if (t.isAssignmentExpression(node)) {
        var left = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.left).node;
        if (t.isIdentifier(left))
            addAssignment(left, node.operator === "=" ||
                ((node.operator === "||=" || node.operator === "??=") &&
                    !hasIncomingValue(left, scope, state))
                ? node.right
                : node, scope, state, conditionallySkipped, node);
        else
            for (var _i = 0, _a = (0, javascriptAstValues_js_1.semanticWriteTargets)(node.left); _i < _a.length; _i++) {
                var identifier = _a[_i];
                if (t.isIdentifier(identifier))
                    addAssignment(identifier, node, scope, state, conditionallySkipped, node);
            }
    }
    else if (t.isUpdateExpression(node)) {
        var argument = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.argument).node;
        if (t.isIdentifier(argument))
            addAssignment(argument, node, scope, state, conditionallySkipped);
    }
    else if (t.isForOfStatement(node) || t.isForInStatement(node)) {
        if ((0, javascriptSemanticEvaluationOrder_js_1.semanticIterationCardinality)(node, state.prototypeEnumerationMayAffect) === "empty")
            return;
        for (var _b = 0, _c = t.isVariableDeclaration(node.left)
            ? node.left.declarations.map(function (_a) {
                var id = _a.id;
                return id;
            })
            : [node.left]; _b < _c.length; _b++) {
            var pattern = _c[_b];
            for (var _d = 0, _e = (0, javascriptAstValues_js_1.semanticWriteTargets)(pattern); _d < _e.length; _d++) {
                var identifier = _e[_d];
                if (t.isIdentifier(identifier))
                    addAssignment(identifier, node, scope, state, conditionallySkipped, node);
            }
            if (t.isForOfStatement(node))
                // Keep the loop value unknown, but preserve references yielded into
                // each bound slot so writes/escapes can reach their iterable origins.
                bindPattern({
                    pattern: pattern,
                    initializer: node,
                    scope: scope,
                    state: state,
                    mutable: true,
                    referenceOnly: true,
                });
        }
    }
};
var nestedScope = function (node, parent, parentScope, state) {
    var _a, _b;
    var switchOwner = t.isSwitchCase(node) && parent !== null && t.isSwitchStatement(parent)
        ? parent
        : undefined;
    if (switchOwner !== undefined) {
        var existing = state.scopesById.get((0, javascriptSemanticState_js_1.semanticScopeId)("block", switchOwner));
        if (existing !== undefined)
            return existing;
    }
    var kind = scopeKind(node, parent);
    if (kind === undefined)
        return undefined;
    var scope = {
        scopeId: (0, javascriptSemanticState_js_1.semanticScopeId)(kind, switchOwner !== null && switchOwner !== void 0 ? switchOwner : node),
        parentScopeId: (_b = (_a = functionNameScope(node, parentScope, state)) === null || _a === void 0 ? void 0 : _a.scopeId) !== null && _b !== void 0 ? _b : parentScope.scopeId,
        kind: kind,
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(switchOwner !== null && switchOwner !== void 0 ? switchOwner : node),
        bindingsComplete: true,
        bindings: new Map(),
    };
    state.scopes.push(scope);
    state.scopesById.set(scope.scopeId, scope);
    return scope;
};
var functionNameScope = function (node, parentScope, state) {
    if (!t.isFunctionExpression(node) || !t.isIdentifier(node.id))
        return undefined;
    // A named expression has a private name environment outside its parameters
    // and body. Parameters and local declarations may shadow that name.
    var scope = {
        scopeId: "".concat((0, javascriptSemanticState_js_1.semanticScopeId)("block", node), ":function-name"),
        parentScopeId: parentScope.scopeId,
        kind: "block",
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        bindingsComplete: true,
        bindings: new Map(),
    };
    state.scopes.push(scope);
    state.scopesById.set(scope.scopeId, scope);
    addBinding({
        state: state,
        scope: scope,
        name: node.id.name,
        kind: "function",
        mutable: false,
        definitionNode: node.id,
        initializer: node,
    });
    return scope;
};
var scopeKind = function (node, parent) {
    if (t.isFunction(node))
        return "function";
    if (t.isClass(node))
        return "class";
    if (t.isCatchClause(node))
        return "catch";
    if (t.isForStatement(node) ||
        t.isForOfStatement(node) ||
        t.isForInStatement(node))
        return "block";
    // A switch body is one lexical scope shared by all its cases, so `let` in
    // two cases must resolve to one binding rather than collide or leak.
    if (t.isSwitchCase(node))
        return "block";
    // Each `static {}` block is its own lexical scope; otherwise a `let` in two
    // static blocks would collide in the enclosing class scope.
    if (t.isStaticBlock(node))
        return "static-block";
    if (t.isBlockStatement(node) &&
        parent !== null &&
        t.isFunction(parent) &&
        parent.body === node) {
        // Parameter expressions cannot see declarations in the function body.
        // Retain the outer function scope for parameters and callable ownership;
        // body declarations belong to a separate variable environment.
        return functionParametersHaveExpressions(parent) ? "function" : undefined;
    }
    if (t.isBlockStatement(node))
        return "block";
    return undefined;
};
var functionParametersHaveExpressions = function (node) {
    var pending = __spreadArray([], (0, javascriptAstValues_js_1.runtimeFunctionParameters)(node), true);
    while (pending.length > 0) {
        var parameter = pending.pop();
        if (t.isAssignmentPattern(parameter))
            return true;
        if (t.isTSParameterProperty(parameter))
            pending.push(parameter.parameter);
        else if (t.isRestElement(parameter))
            pending.push(parameter.argument);
        else if (t.isArrayPattern(parameter)) {
            for (var _i = 0, _a = parameter.elements; _i < _a.length; _i++) {
                var element = _a[_i];
                if (element !== null)
                    pending.push(element);
            }
        }
        else if (t.isObjectPattern(parameter)) {
            for (var _b = 0, _c = parameter.properties; _b < _c.length; _b++) {
                var property = _c[_b];
                if (t.isRestElement(property))
                    pending.push(property.argument);
                else {
                    if (property.computed)
                        return true;
                    pending.push(property.value);
                }
            }
        }
    }
    return false;
};
var bindImports = function (node, scope, state) {
    var _a;
    for (var _i = 0, _b = node.specifiers; _i < _b.length; _i++) {
        var specifier = _b[_i];
        var importedPath = t.isImportDefaultSpecifier(specifier)
            ? ["default"]
            : t.isImportNamespaceSpecifier(specifier)
                ? []
                : [(_a = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(specifier.imported, false)) !== null && _a !== void 0 ? _a : "[dynamic]"];
        addBinding({
            state: state,
            scope: scope,
            name: specifier.local.name,
            kind: "import",
            mutable: false,
            definitionNode: specifier.local,
            initializer: null,
            directOrigin: { specifier: node.source.value, importedPath: importedPath },
            runtimeImport: node.importKind !== "type" &&
                node.importKind !== "typeof" &&
                (!t.isImportSpecifier(specifier) ||
                    (specifier.importKind !== "type" &&
                        specifier.importKind !== "typeof")),
        });
    }
};
var bindFunctionLocals = function (node, scope, state) {
    for (var _i = 0, _a = (0, javascriptAstValues_js_1.runtimeFunctionParameters)(node); _i < _a.length; _i++) {
        var parameter = _a[_i];
        bindPattern({
            pattern: t.isTSParameterProperty(parameter)
                ? parameter.parameter
                : parameter,
            initializer: null,
            scope: scope,
            state: state,
            mutable: true,
            kind: "parameter",
        });
    }
};
var bindPattern = function (input) {
    var pattern = input.pattern, initializer = input.initializer, scope = input.scope, state = input.state, mutable = input.mutable, declarationKind = input.declarationKind, _a = input.kind, kind = _a === void 0 ? "variable" : _a, _b = input.projection, projection = _b === void 0 ? [] : _b, _c = input.referenceOnly, referenceOnly = _c === void 0 ? false : _c, copyKind = input.copyKind, copyProjectionOffset = input.copyProjectionOffset, copyExcludedKeys = input.copyExcludedKeys, copyStartIndex = input.copyStartIndex, fallbackSources = input.fallbackSources, requiredSources = input.requiredSources;
    if (t.isTSParameterProperty(pattern)) {
        bindPattern(__assign(__assign({}, input), { pattern: pattern.parameter }));
        return;
    }
    if (t.isIdentifier(pattern)) {
        if (referenceOnly) {
            var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingFromScope)(scope, pattern.name, state);
            if (binding !== undefined && initializer !== null)
                binding.referenceInitializers.push(__assign(__assign(__assign(__assign(__assign(__assign({ node: initializer, projection: projection }, (copyKind === undefined ? {} : { copyKind: copyKind })), (copyProjectionOffset === undefined
                    ? {}
                    : { copyProjectionOffset: copyProjectionOffset })), (copyExcludedKeys === undefined ? {} : { copyExcludedKeys: copyExcludedKeys })), (copyStartIndex === undefined ? {} : { copyStartIndex: copyStartIndex })), (fallbackSources === undefined ? {} : { fallbackSources: fallbackSources })), (requiredSources === undefined ? {} : { requiredSources: requiredSources })));
            return;
        }
        addBinding(__assign(__assign({ state: state, scope: scope, name: pattern.name, kind: kind, mutable: mutable }, (declarationKind === undefined ? {} : { declarationKind: declarationKind })), { definitionNode: pattern, initializer: initializer, projection: projection }));
        return;
    }
    if (t.isAssignmentPattern(pattern)) {
        bindPattern(__assign(__assign({}, input), { pattern: pattern.left, initializer: kind === "parameter" || kind === "catch"
                ? initializer
                : (initializer !== null && initializer !== void 0 ? initializer : pattern.right), requiredSources: __spreadArray(__spreadArray([], (requiredSources !== null && requiredSources !== void 0 ? requiredSources : []), true), (initializer === null ? [] : [{ node: initializer, projection: projection }]), true) }));
        bindPattern(__assign({ state: state, scope: scope, mutable: mutable, kind: kind, pattern: pattern.left, initializer: pattern.right, projection: [], referenceOnly: true, fallbackSources: __spreadArray(__spreadArray([], (fallbackSources !== null && fallbackSources !== void 0 ? fallbackSources : []), true), (initializer === null ? [] : [{ node: initializer, projection: projection }]), true) }, (requiredSources === undefined ? {} : { requiredSources: requiredSources })));
        return;
    }
    if (t.isRestElement(pattern)) {
        bindPattern(__assign(__assign({}, input), { pattern: pattern.argument, initializer: null, mutable: true }));
        return;
    }
    if (t.isObjectPattern(pattern))
        for (var _i = 0, _d = pattern.properties; _i < _d.length; _i++) {
            var property = _d[_i];
            if (t.isRestElement(property)) {
                bindPattern(__assign(__assign({}, input), { pattern: property.argument, initializer: null, mutable: true, projection: [] }));
                bindPattern(__assign(__assign({}, input), { pattern: property.argument, projection: __spreadArray(__spreadArray([], projection, true), [null], false), referenceOnly: true, copyKind: "object-rest", copyProjectionOffset: projection.length, copyExcludedKeys: (0, javascriptAstValues_js_1.semanticObjectPatternKeys)(pattern) }));
            }
            else {
                var name_1 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
                bindPattern(__assign(__assign({}, input), { pattern: property.value, projection: __spreadArray(__spreadArray([], projection, true), [name_1], false) }));
            }
        }
    else if (t.isArrayPattern(pattern))
        pattern.elements.forEach(function (element, index) {
            if (element !== null) {
                bindPattern(__assign(__assign({}, input), { pattern: element, projection: __spreadArray(__spreadArray([], projection, true), [index], false) }));
                if (t.isRestElement(element))
                    bindPattern(__assign(__assign({}, input), { pattern: element.argument, projection: __spreadArray(__spreadArray([], projection, true), [null], false), referenceOnly: true, copyKind: "array-rest", copyProjectionOffset: projection.length, copyStartIndex: index }));
            }
        });
};
var addBinding = function (input) {
    var state = input.state, scope = input.scope, name = input.name, kind = input.kind, mutable = input.mutable, declarationKind = input.declarationKind, definitionNode = input.definitionNode, initializer = input.initializer, directOrigin = input.directOrigin, runtimeImport = input.runtimeImport, _a = input.projection, projection = _a === void 0 ? [] : _a;
    var binding = scope.bindings.get(name);
    if (binding === undefined) {
        if (!scope.bindingsComplete)
            return;
        binding = createBinding(scope, name, kind, mutable);
        scope.bindings.set(name, binding);
        state.bindingsById.set(binding.bindingId, binding);
    }
    binding.mutable || (binding.mutable = mutable);
    if (declarationKind !== undefined)
        binding.declarationKinds.add(declarationKind);
    binding.definitions.push({ kind: kind, location: (0, javascriptStaticAnalysisHelpers_js_1.range)(definitionNode) });
    if (initializer !== null)
        binding.initializers.push({ node: initializer, projection: projection });
    if (directOrigin !== undefined)
        binding.directOrigins.push(directOrigin.resolutionMode === undefined &&
            state.staticImportResolutionMode !== "import"
            ? __assign(__assign({}, directOrigin), { resolutionMode: state.staticImportResolutionMode }) : directOrigin);
    binding.runtimeImport || (binding.runtimeImport = runtimeImport === true);
};
var createBinding = function (scope, name, kind, mutable) { return ({
    bindingId: (0, javascriptSemanticState_js_1.semanticBindingId)(scope.scopeId, name),
    scopeId: scope.scopeId,
    name: name,
    kind: kind,
    mutable: mutable,
    declarationKinds: new Set(),
    memberWrites: [],
    escapedPaths: [],
    definitions: [],
    initializers: [],
    referenceInitializers: [],
    directOrigins: [],
    runtimeImport: false,
}); };
var addAssignment = function (identifier, initializer, scope, state, conditionallySkipped, writeSite) {
    var _a, _b;
    var lookup = (0, javascriptSemanticState_js_1.semanticBindingLookupFromScope)(scope, identifier.name, state);
    if (lookup.kind === "captured")
        return;
    var binding = "binding" in lookup ? lookup.binding : undefined;
    conditionallySkipped || (conditionallySkipped = lookup.kind !== "binding" && lookup.kind !== "ambient");
    if (binding === undefined) {
        // Unbound identifiers can denote host wrapper bindings (such as require),
        // which are separate from properties written through the global object.
        var writes_1 = (_a = state.ambientBindingWrites.get(identifier.name)) !== null && _a !== void 0 ? _a : [];
        writes_1.push(writeSite !== null && writeSite !== void 0 ? writeSite : initializer);
        state.ambientBindingWrites.set(identifier.name, writes_1);
        return;
    }
    var writes = (_b = state.bindingWrites.get(binding.bindingId)) !== null && _b !== void 0 ? _b : [];
    writes.push(writeSite !== null && writeSite !== void 0 ? writeSite : initializer);
    state.bindingWrites.set(binding.bindingId, writes);
    binding.mutable = true;
    binding.definitions.push({ kind: "assignment", location: (0, javascriptStaticAnalysisHelpers_js_1.range)(identifier) });
    binding.initializers.push({ node: initializer, projection: [] });
    if (conditionallySkipped)
        state.conditionallySkippedExpressions.add(initializer);
};
