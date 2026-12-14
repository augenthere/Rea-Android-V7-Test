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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _JavaScriptSemanticEvidenceContextRegistry_contexts, _JavaScriptSemanticEvidenceContextRegistry_idsByCanonicalContext;
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidatedImmutableJavaScriptSemanticGraph = exports.sealTransferredJavaScriptSemanticGraphSteps = exports.createImmutableJavaScriptSemanticGraphSteps = exports.createJavaScriptSemanticGraph = exports.resolveJavaScriptSemanticEvidence = exports.javaScriptSemanticGraphSchema = exports.createJavaScriptSemanticFingerprint = exports.createJavaScriptSemanticGraphUnknown = exports.createJavaScriptSemanticGraphRelation = exports.createJavaScriptSemanticGraphNode = exports.javaScriptSemanticNodeId = exports.JavaScriptSemanticEvidenceContextRegistry = void 0;
var zod_1 = require("zod");
var comparisonSemantics_js_1 = require("../comparisonSemantics.js");
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var canonicalJsonDigestSteps_js_1 = require("../canonicalJsonDigestSteps.js");
var immutableJson_js_1 = require("../immutableJson.js");
var zodCollectionSteps_js_1 = require("../zodCollectionSteps.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("./javascriptApplicationEvidenceSchemas.js");
var javascriptSemanticGraphSchemas_js_1 = require("./javascriptSemanticGraphSchemas.js");
var normalizeEvidence = function (evidence) { return (__assign(__assign({}, evidence), { coverage: __assign(__assign({}, evidence.coverage), { limits: __spreadArray([], evidence.coverage.limits, true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, comparisonSemantics_js_1.canonicalJson)(left, "JavaScript semantic graph"), (0, comparisonSemantics_js_1.canonicalJson)(right, "JavaScript semantic graph"));
        }) }), limitations: (0, canonicalOrdering_js_1.uniqueSorted)(evidence.limitations), evidence_ids: (0, canonicalOrdering_js_1.uniqueSorted)(evidence.evidence_ids) })); };
var evidenceContextId = function (context) {
    return "jsrg_evidence_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(context, "JavaScript semantic evidence context"));
};
/** Graph-scoped owner for canonical provenance shared by semantic facts. */
var JavaScriptSemanticEvidenceContextRegistry = /** @class */ (function () {
    function JavaScriptSemanticEvidenceContextRegistry() {
        _JavaScriptSemanticEvidenceContextRegistry_contexts.set(this, new Map());
        // Facts share a few contexts, so key them by canonical text and hash each
        // distinct context once instead of on every fact.
        _JavaScriptSemanticEvidenceContextRegistry_idsByCanonicalContext.set(this, new Map());
    }
    /** Intern normalized non-location provenance at fact construction. */
    JavaScriptSemanticEvidenceContextRegistry.prototype.intern = function (evidence) {
        var normalized = normalizeEvidence(evidence);
        var location = normalized.location, context = __rest(normalized, ["location"]);
        var canonicalContext = (0, comparisonSemantics_js_1.canonicalJson)(context, "JavaScript semantic graph");
        var internedId = __classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_idsByCanonicalContext, "f").get(canonicalContext);
        if (internedId !== undefined)
            return { context_id: internedId, location: location };
        var contextId = evidenceContextId(context);
        // This canonical context is new, so a row already stored under its
        // digest holds different provenance.
        if (__classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_contexts, "f").has(contextId))
            throw new TypeError("JavaScript semantic evidence context digest collision");
        __classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_contexts, "f").set(contextId, __assign(__assign({}, context), { context_id: contextId }));
        __classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_idsByCanonicalContext, "f").set(canonicalContext, contextId);
        return { context_id: contextId, location: location };
    };
    /** Resolve one already interned fact reference for derived evidence. */
    JavaScriptSemanticEvidenceContextRegistry.prototype.resolve = function (reference) {
        var context = __classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_contexts, "f").get(reference.context_id);
        if (context === undefined)
            throw new TypeError("Semantic evidence reference names an absent context");
        var _contextId = context.context_id, evidenceContext = __rest(context, ["context_id"]);
        return __assign(__assign({}, evidenceContext), { location: reference.location });
    };
    Object.defineProperty(JavaScriptSemanticEvidenceContextRegistry.prototype, "contexts", {
        /** Return the deterministic context table owned by this graph projection. */
        get: function () {
            return __spreadArray([], __classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_contexts, "f").values(), true).sort(function (left, right) {
                return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.context_id, right.context_id);
            });
        },
        enumerable: false,
        configurable: true
    });
    /** Release interned contexts after the owning graph is finalized. */
    JavaScriptSemanticEvidenceContextRegistry.prototype.clear = function () {
        __classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_contexts, "f").clear();
        __classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_idsByCanonicalContext, "f").clear();
    };
    /** Validate and intern provenance decoded in this realm from an analysis worker. */
    JavaScriptSemanticEvidenceContextRegistry.prototype.adopt = function (input) {
        var context = javascriptSemanticGraphSchemas_js_1.javaScriptSemanticEvidenceContextSchema.parse(input);
        var identifier = context.context_id, value = __rest(context, ["context_id"]);
        if (identifier !== evidenceContextId(value))
            throw new TypeError("Transferred semantic evidence context identifier is stale");
        var canonical = (0, comparisonSemantics_js_1.canonicalJson)(value, "JavaScript semantic evidence context");
        var existing = __classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_contexts, "f").get(identifier);
        if (existing !== undefined) {
            var _existingIdentifier = existing.context_id, existingValue = __rest(existing, ["context_id"]);
            if (canonical !==
                (0, comparisonSemantics_js_1.canonicalJson)(existingValue, "JavaScript semantic evidence context"))
                throw new TypeError("Transferred semantic evidence context digest collision");
        }
        __classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_contexts, "f").set(identifier, context);
        __classPrivateFieldGet(this, _JavaScriptSemanticEvidenceContextRegistry_idsByCanonicalContext, "f").set(canonical, identifier);
    };
    return JavaScriptSemanticEvidenceContextRegistry;
}());
exports.JavaScriptSemanticEvidenceContextRegistry = JavaScriptSemanticEvidenceContextRegistry;
_JavaScriptSemanticEvidenceContextRegistry_contexts = new WeakMap(), _JavaScriptSemanticEvidenceContextRegistry_idsByCanonicalContext = new WeakMap();
/** Derive a semantic node ID from its kind and exact artifact identity. */
var javaScriptSemanticNodeId = function (node) {
    return "jsrg_node_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({ kind: node.kind, identity: node.identity }, "JavaScript semantic graph"));
};
exports.javaScriptSemanticNodeId = javaScriptSemanticNodeId;
/** Normalize one semantic entity and derive its artifact-version identifier. */
var createJavaScriptSemanticGraphNode = function (input, evidenceContexts) {
    var parsed = javascriptSemanticGraphSchemas_js_1.javaScriptSemanticNodeInputSchema.parse(input);
    var semantic = __assign(__assign({}, parsed), { application_node_ids: (0, canonicalOrdering_js_1.uniqueSorted)(parsed.application_node_ids), evidence: evidenceContexts.intern(parsed.evidence) });
    return __assign(__assign({}, semantic), { node_id: (0, exports.javaScriptSemanticNodeId)(semantic) });
};
exports.createJavaScriptSemanticGraphNode = createJavaScriptSemanticGraphNode;
/** Normalize one semantic relationship and derive its exact identifier. */
var createJavaScriptSemanticGraphRelation = function (input, evidenceContexts) {
    var parsed = javascriptSemanticGraphSchemas_js_1.javaScriptSemanticRelationInputSchema.parse(input);
    var semantic = __assign(__assign({}, parsed), { evidence: evidenceContexts.intern(parsed.evidence) });
    return __assign(__assign({}, semantic), { relation_id: "jsrg_relation_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "JavaScript semantic graph")) });
};
exports.createJavaScriptSemanticGraphRelation = createJavaScriptSemanticGraphRelation;
/** Normalize one unresolved semantic frontier and derive its identifier. */
var createJavaScriptSemanticGraphUnknown = function (input, evidenceContexts) {
    var parsed = javascriptSemanticGraphSchemas_js_1.javaScriptSemanticUnknownInputSchema.parse(input);
    var semantic = __assign(__assign({}, parsed), { relation_kinds: (0, canonicalOrdering_js_1.uniqueSorted)(parsed.relation_kinds), candidate_node_ids: (0, canonicalOrdering_js_1.uniqueSorted)(parsed.candidate_node_ids), evidence: evidenceContexts.intern(parsed.evidence) });
    return __assign(__assign({}, semantic), { unknown_id: "jsrg_unknown_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "JavaScript semantic graph")) });
};
exports.createJavaScriptSemanticGraphUnknown = createJavaScriptSemanticGraphUnknown;
/** Normalize one function fingerprint and derive its component commitment. */
var createJavaScriptSemanticFingerprint = function (input, evidenceContexts) {
    var parsed = javascriptSemanticGraphSchemas_js_1.javaScriptSemanticFingerprintInputSchema.parse(input);
    var semantic = __assign(__assign({}, parsed), { components: __assign(__assign({}, parsed.components), { effects: (0, canonicalOrdering_js_1.uniqueSorted)(parsed.components.effects) }), limitations: (0, canonicalOrdering_js_1.uniqueSorted)(parsed.limitations), evidence: evidenceContexts.intern(parsed.evidence) });
    var fingerprintSha256 = (0, canonicalDigest_js_1.digestCanonicalValue)(semantic.components, "JavaScript semantic graph");
    return __assign(__assign({}, semantic), { fingerprint_sha256: fingerprintSha256, fingerprint_id: "jsrg_fingerprint_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({
            function_node_id: semantic.function_node_id,
            algorithm: semantic.algorithm,
            fingerprint_sha256: fingerprintSha256,
        }, "JavaScript semantic graph")) });
};
exports.createJavaScriptSemanticFingerprint = createJavaScriptSemanticFingerprint;
var sortedUniqueIssue = function (values, path, label, context) {
    var _a, _b;
    for (var index = 1; index < values.length; index += 1) {
        if ((0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((_a = values[index - 1]) !== null && _a !== void 0 ? _a : "", (_b = values[index]) !== null && _b !== void 0 ? _b : "") < 0)
            continue;
        context.addIssue({
            code: "custom",
            path: __spreadArray(__spreadArray([], path, true), [index], false),
            message: "".concat(label, " must be sorted and unique"),
        });
        return;
    }
};
function checkCoverageSteps(graph, context) {
    var families, relationsByFamily, _i, _a, _b, index, relation, family, unknownsById, unknownFamilies, _c, _d, _e, index, unknown, _loop_1, _f, _g, _h, index, family;
    var _j;
    return __generator(this, function (_k) {
        switch (_k.label) {
            case 0:
                families = graph.coverage.families.map(function (_a) {
                    var family = _a.family;
                    return family;
                });
                if ((0, comparisonSemantics_js_1.canonicalJson)(families, "JavaScript semantic graph") !==
                    (0, comparisonSemantics_js_1.canonicalJson)(javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATION_FAMILIES, "JavaScript semantic graph"))
                    context.addIssue({
                        code: "custom",
                        path: ["coverage", "families"],
                        message: "Coverage must name every semantic relation family once in canonical order",
                    });
                if (graph.coverage.status === "complete" &&
                    (graph.coverage.truncated ||
                        graph.coverage.omitted_nodes !== 0 ||
                        graph.coverage.omitted_relations !== 0 ||
                        graph.coverage.families.some(function (_a) {
                            var status = _a.status;
                            return status !== "complete";
                        })))
                    context.addIssue({
                        code: "custom",
                        path: ["coverage"],
                        message: "Complete graph coverage cannot omit or truncate semantic facts",
                    });
                if (graph.coverage.truncated && graph.coverage.limits.length === 0)
                    context.addIssue({
                        code: "custom",
                        path: ["coverage", "limits"],
                        message: "Truncated graph coverage must identify an effective limit",
                    });
                relationsByFamily = new Map(javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATION_FAMILIES.map(function (family) { return [family, 0]; }));
                _i = 0, _a = graph.relations.entries();
                _k.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], relation = _b[1];
                if (!(index % 256 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _k.sent();
                _k.label = 3;
            case 3:
                family = javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATION_FAMILY[relation.relation];
                relationsByFamily.set(family, ((_j = relationsByFamily.get(family)) !== null && _j !== void 0 ? _j : 0) + 1);
                _k.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5:
                unknownsById = new Map();
                unknownFamilies = new Set();
                _c = 0, _d = graph.unknowns.entries();
                _k.label = 6;
            case 6:
                if (!(_c < _d.length)) return [3 /*break*/, 10];
                _e = _d[_c], index = _e[0], unknown = _e[1];
                if (!(index % 256 === 0)) return [3 /*break*/, 8];
                return [4 /*yield*/];
            case 7:
                _k.sent();
                _k.label = 8;
            case 8:
                unknownsById.set(unknown.unknown_id, unknown);
                unknownFamilies.add(unknown.family);
                _k.label = 9;
            case 9:
                _c++;
                return [3 /*break*/, 6];
            case 10:
                _loop_1 = function (index, family) {
                    if (family.retained_relations !== relationsByFamily.get(family.family))
                        context.addIssue({
                            code: "custom",
                            path: ["coverage", "families", index, "retained_relations"],
                            message: "Family retained relation count does not match graph content",
                        });
                    if (family.unknown_ids.some(function (identifier) { var _a; return ((_a = unknownsById.get(identifier)) === null || _a === void 0 ? void 0 : _a.family) !== family.family; }))
                        context.addIssue({
                            code: "custom",
                            path: ["coverage", "families", index, "unknown_ids"],
                            message: "Family coverage references an unknown from another family",
                        });
                    if (family.status === "complete" &&
                        (family.omitted_relations !== 0 ||
                            family.unknown_ids.length > 0 ||
                            unknownFamilies.has(family.family)))
                        context.addIssue({
                            code: "custom",
                            path: ["coverage", "families", index],
                            message: "Complete family coverage cannot omit or retain unknown facts",
                        });
                };
                for (_f = 0, _g = graph.coverage.families.entries(); _f < _g.length; _f++) {
                    _h = _g[_f], index = _h[0], family = _h[1];
                    _loop_1(index, family);
                }
                return [2 /*return*/];
        }
    });
}
var checkCanonicalOrder = function (graph, context) {
    sortedUniqueIssue(graph.root_node_ids, ["root_node_ids"], "Root nodes", context);
    sortedUniqueIssue(graph.evidence_contexts.map(function (_a) {
        var context_id = _a.context_id;
        return context_id;
    }), ["evidence_contexts"], "Evidence contexts", context);
    sortedUniqueIssue(graph.nodes.map(function (_a) {
        var node_id = _a.node_id;
        return node_id;
    }), ["nodes"], "Nodes", context);
    sortedUniqueIssue(graph.relations.map(function (_a) {
        var relation_id = _a.relation_id;
        return relation_id;
    }), ["relations"], "Relations", context);
    sortedUniqueIssue(graph.fingerprints.map(function (_a) {
        var fingerprint_id = _a.fingerprint_id;
        return fingerprint_id;
    }), ["fingerprints"], "Fingerprints", context);
    sortedUniqueIssue(graph.unknowns.map(function (_a) {
        var unknown_id = _a.unknown_id;
        return unknown_id;
    }), ["unknowns"], "Unknown frontiers", context);
    sortedUniqueIssue(graph.limitations, ["limitations"], "Limitations", context);
};
function checkEvidenceContextReferencesSteps(graph, context) {
    var contexts, referenced, validateReferences, _i, _a, _b, index, evidenceContext, identifier, value;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                contexts = new Map(graph.evidence_contexts.map(function (value) { return [value.context_id, value]; }));
                referenced = new Set();
                validateReferences = function (entities, entityKind) {
                    var _i, _a, _b, index, evidence, evidenceContext, _contextId, evidenceValue;
                    return __generator(this, function (_c) {
                        switch (_c.label) {
                            case 0:
                                _i = 0, _a = entities.entries();
                                _c.label = 1;
                            case 1:
                                if (!(_i < _a.length)) return [3 /*break*/, 5];
                                _b = _a[_i], index = _b[0], evidence = _b[1].evidence;
                                if (!(index % 256 === 0)) return [3 /*break*/, 3];
                                return [4 /*yield*/];
                            case 2:
                                _c.sent();
                                _c.label = 3;
                            case 3:
                                referenced.add(evidence.context_id);
                                evidenceContext = contexts.get(evidence.context_id);
                                if (evidenceContext === undefined) {
                                    context.addIssue({
                                        code: "custom",
                                        path: [entityKind, index, "evidence", "context_id"],
                                        message: "Evidence reference names an absent context",
                                    });
                                    return [3 /*break*/, 4];
                                }
                                _contextId = evidenceContext.context_id, evidenceValue = __rest(evidenceContext, ["context_id"]);
                                if (!javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceSchema.safeParse(__assign(__assign({}, evidenceValue), { location: evidence.location })).success)
                                    context.addIssue({
                                        code: "custom",
                                        path: [entityKind, index, "evidence"],
                                        message: "Evidence context is incompatible with its fact location",
                                    });
                                _c.label = 4;
                            case 4:
                                _i++;
                                return [3 /*break*/, 1];
                            case 5: return [2 /*return*/];
                        }
                    });
                };
                return [5 /*yield**/, __values(validateReferences(graph.nodes, "nodes"))];
            case 1:
                _c.sent();
                return [5 /*yield**/, __values(validateReferences(graph.relations, "relations"))];
            case 2:
                _c.sent();
                return [5 /*yield**/, __values(validateReferences(graph.unknowns, "unknowns"))];
            case 3:
                _c.sent();
                return [5 /*yield**/, __values(validateReferences(graph.fingerprints, "fingerprints"))];
            case 4:
                _c.sent();
                _i = 0, _a = graph.evidence_contexts.entries();
                _c.label = 5;
            case 5:
                if (!(_i < _a.length)) return [3 /*break*/, 9];
                _b = _a[_i], index = _b[0], evidenceContext = _b[1];
                if (!(index % 256 === 0)) return [3 /*break*/, 7];
                return [4 /*yield*/];
            case 6:
                _c.sent();
                _c.label = 7;
            case 7:
                identifier = evidenceContext.context_id, value = __rest(evidenceContext, ["context_id"]);
                if (identifier !== evidenceContextId(value))
                    context.addIssue({
                        code: "custom",
                        path: ["evidence_contexts", index, "context_id"],
                        message: "Evidence context identifier is stale",
                    });
                if (!referenced.has(identifier))
                    context.addIssue({
                        code: "custom",
                        path: ["evidence_contexts", index],
                        message: "Evidence context is not referenced by a graph fact",
                    });
                _c.label = 8;
            case 8:
                _i++;
                return [3 /*break*/, 5];
            case 9: return [2 /*return*/];
        }
    });
}
function checkNodesSteps(graph, nodes, context) {
    var _i, _a, _b, index, node;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _i = 0, _a = graph.nodes.entries();
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], node = _b[1];
                if (!(index % 256 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _d.sent();
                _d.label = 3;
            case 3:
                if (node.node_id !== (0, exports.javaScriptSemanticNodeId)(node))
                    context.addIssue({
                        code: "custom",
                        path: ["nodes", index, "node_id"],
                        message: "Node identifier is stale",
                    });
                if (node.function_node_id !== null &&
                    ((_c = nodes.get(node.function_node_id)) === null || _c === void 0 ? void 0 : _c.kind) !== "function")
                    context.addIssue({
                        code: "custom",
                        path: ["nodes", index, "function_node_id"],
                        message: "Function owner must name a function node",
                    });
                _d.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/];
        }
    });
}
function checkRootsSteps(graph, nodes, context) {
    var _i, _a, _b, index, root;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _i = 0, _a = graph.root_node_ids.entries();
                _c.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], root = _b[1];
                if (!(index % 256 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _c.sent();
                _c.label = 3;
            case 3:
                if (!nodes.has(root))
                    context.addIssue({
                        code: "custom",
                        path: ["root_node_ids"],
                        message: "Root identifier must name a semantic node",
                    });
                _c.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/];
        }
    });
}
function checkRelationsSteps(graph, nodes, evidenceContexts, context) {
    var _i, _a, _b, index, relation, identifier, semantic;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _i = 0, _a = graph.relations.entries();
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], relation = _b[1];
                if (!(index % 256 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _d.sent();
                _d.label = 3;
            case 3:
                identifier = relation.relation_id, semantic = __rest(relation, ["relation_id"]);
                if (identifier !==
                    "jsrg_relation_" +
                        (0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "JavaScript semantic graph"))
                    context.addIssue({
                        code: "custom",
                        path: ["relations", index, "relation_id"],
                        message: "Relation identifier is stale",
                    });
                if (!nodes.has(relation.source_node_id) ||
                    !nodes.has(relation.target_node_id))
                    context.addIssue({
                        code: "custom",
                        path: ["relations", index],
                        message: "Relation endpoints must name semantic nodes",
                    });
                if (relation.source_node_id === relation.target_node_id)
                    context.addIssue({
                        code: "custom",
                        path: ["relations", index],
                        message: "Semantic relations cannot be self-referential",
                    });
                if (relation.resolution === "candidate" &&
                    ((_c = evidenceContexts.get(relation.evidence.context_id)) === null || _c === void 0 ? void 0 : _c.state) === "observed")
                    context.addIssue({
                        code: "custom",
                        path: ["relations", index, "evidence", "state"],
                        message: "Candidate relations cannot claim observed resolution",
                    });
                _d.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/];
        }
    });
}
function checkUnknownsSteps(graph, nodes, evidenceContexts, context) {
    var _loop_2, _i, _a, _b, index, unknown;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _loop_2 = function (index, unknown) {
                    var identifier, semantic, evidenceState;
                    return __generator(this, function (_e) {
                        switch (_e.label) {
                            case 0:
                                if (!(index % 256 === 0)) return [3 /*break*/, 2];
                                return [4 /*yield*/];
                            case 1:
                                _e.sent();
                                _e.label = 2;
                            case 2:
                                identifier = unknown.unknown_id, semantic = __rest(unknown, ["unknown_id"]);
                                if (identifier !==
                                    "jsrg_unknown_" +
                                        (0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "JavaScript semantic graph"))
                                    context.addIssue({
                                        code: "custom",
                                        path: ["unknowns", index, "unknown_id"],
                                        message: "Unknown frontier identifier is stale",
                                    });
                                if (unknown.node_id !== null && !nodes.has(unknown.node_id))
                                    context.addIssue({
                                        code: "custom",
                                        path: ["unknowns", index, "node_id"],
                                        message: "Unknown frontier node is absent",
                                    });
                                if (unknown.candidate_node_ids.some(function (nodeId) { return !nodes.has(nodeId); }))
                                    context.addIssue({
                                        code: "custom",
                                        path: ["unknowns", index, "candidate_node_ids"],
                                        message: "Unknown frontier candidate node is absent",
                                    });
                                if (unknown.relation_kinds.some(function (kind) { return javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATION_FAMILY[kind] !== unknown.family; }))
                                    context.addIssue({
                                        code: "custom",
                                        path: ["unknowns", index, "relation_kinds"],
                                        message: "Unknown relation kinds must belong to their declared family",
                                    });
                                evidenceState = (_c = evidenceContexts.get(unknown.evidence.context_id)) === null || _c === void 0 ? void 0 : _c.state;
                                if (evidenceState !== "unknown" && evidenceState !== "unavailable")
                                    context.addIssue({
                                        code: "custom",
                                        path: ["unknowns", index, "evidence", "state"],
                                        message: "Unknown frontiers require unknown or unavailable evidence",
                                    });
                                return [2 /*return*/];
                        }
                    });
                };
                _i = 0, _a = graph.unknowns.entries();
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                _b = _a[_i], index = _b[0], unknown = _b[1];
                return [5 /*yield**/, _loop_2(index, unknown)];
            case 2:
                _d.sent();
                _d.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}
var checkUnknownReferences = function (graph, context) {
    var unknownIds = new Set(graph.unknowns.map(function (_a) {
        var unknown_id = _a.unknown_id;
        return unknown_id;
    }));
    for (var _i = 0, _a = graph.coverage.families.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], family = _b[1];
        if (family.unknown_ids.some(function (identifier) { return !unknownIds.has(identifier); }))
            context.addIssue({
                code: "custom",
                path: ["coverage", "families", index, "unknown_ids"],
                message: "Family coverage references an absent unknown frontier",
            });
    }
};
function checkFingerprintsSteps(graph, nodes, context) {
    var _i, _a, _b, index, fingerprint, expectedIdentifier;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _i = 0, _a = graph.fingerprints.entries();
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], fingerprint = _b[1];
                if (!(index % 256 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _d.sent();
                _d.label = 3;
            case 3:
                if (((_c = nodes.get(fingerprint.function_node_id)) === null || _c === void 0 ? void 0 : _c.kind) !== "function")
                    context.addIssue({
                        code: "custom",
                        path: ["fingerprints", index, "function_node_id"],
                        message: "Fingerprint must name a function node",
                    });
                if (fingerprint.fingerprint_sha256 !==
                    (0, canonicalDigest_js_1.digestCanonicalValue)(fingerprint.components, "JavaScript semantic graph"))
                    context.addIssue({
                        code: "custom",
                        path: ["fingerprints", index, "fingerprint_sha256"],
                        message: "Fingerprint component commitment is stale",
                    });
                expectedIdentifier = "jsrg_fingerprint_" +
                    (0, canonicalDigest_js_1.digestCanonicalValue)({
                        function_node_id: fingerprint.function_node_id,
                        algorithm: fingerprint.algorithm,
                        fingerprint_sha256: fingerprint.fingerprint_sha256,
                    }, "JavaScript semantic graph");
                if (fingerprint.fingerprint_id !== expectedIdentifier)
                    context.addIssue({
                        code: "custom",
                        path: ["fingerprints", index, "fingerprint_id"],
                        message: "Fingerprint identifier is stale",
                    });
                if (fingerprint.status !== "complete" &&
                    fingerprint.limitations.length === 0)
                    context.addIssue({
                        code: "custom",
                        path: ["fingerprints", index, "limitations"],
                        message: "Incomplete fingerprints require a limitation",
                    });
                _d.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/];
        }
    });
}
function checkGraphContentSteps(graph, context) {
    var evidenceContexts, nodes, _i, _a, _b, index, node;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                checkCanonicalOrder(graph, context);
                return [5 /*yield**/, __values(checkEvidenceContextReferencesSteps(graph, context))];
            case 1:
                _c.sent();
                evidenceContexts = new Map(graph.evidence_contexts.map(function (evidenceContext) { return [
                    evidenceContext.context_id,
                    evidenceContext,
                ]; }));
                nodes = new Map();
                _i = 0, _a = graph.nodes.entries();
                _c.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 6];
                _b = _a[_i], index = _b[0], node = _b[1];
                if (!(index % 256 === 0)) return [3 /*break*/, 4];
                return [4 /*yield*/];
            case 3:
                _c.sent();
                _c.label = 4;
            case 4:
                nodes.set(node.node_id, node);
                _c.label = 5;
            case 5:
                _i++;
                return [3 /*break*/, 2];
            case 6: return [5 /*yield**/, __values(checkNodesSteps(graph, nodes, context))];
            case 7:
                _c.sent();
                return [5 /*yield**/, __values(checkRootsSteps(graph, nodes, context))];
            case 8:
                _c.sent();
                return [5 /*yield**/, __values(checkRelationsSteps(graph, nodes, evidenceContexts, context))];
            case 9:
                _c.sent();
                return [5 /*yield**/, __values(checkUnknownsSteps(graph, nodes, evidenceContexts, context))];
            case 10:
                _c.sent();
                checkUnknownReferences(graph, context);
                return [5 /*yield**/, __values(checkFingerprintsSteps(graph, nodes, context))];
            case 11:
                _c.sent();
                return [5 /*yield**/, __values(checkCoverageSteps(graph, context))];
            case 12:
                _c.sent();
                if (graph.coverage.status !== "complete" && graph.limitations.length === 0)
                    context.addIssue({
                        code: "custom",
                        path: ["limitations"],
                        message: "Non-complete graph coverage requires a limitation",
                    });
                return [2 /*return*/];
        }
    });
}
var checkGraphContent = function (graph, context) {
    var steps = checkGraphContentSteps(graph, context);
    while (!steps.next().done) {
        // Synchronous callers apply the same integrity checks without scheduling.
    }
};
var checkGraph = function (graph, context) {
    checkGraphContent(graph, context);
    var identifier = graph.graph_id, semantic = __rest(graph, ["graph_id"]);
    if (identifier !==
        "jsrg_" + (0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "JavaScript semantic graph"))
        context.addIssue({
            code: "custom",
            path: ["graph_id"],
            message: "Graph identifier is stale",
        });
};
/** Strict semantic graph schema with verified canonical commitments. */
exports.javaScriptSemanticGraphSchema = javascriptSemanticGraphSchemas_js_1.javaScriptSemanticGraphRecordSchema.superRefine(checkGraph);
/** Resolve one fact's compact provenance without changing its stored shape. */
var resolveJavaScriptSemanticEvidence = function (graph, reference) {
    var context = graph.evidence_contexts.find(function (_a) {
        var context_id = _a.context_id;
        return context_id === reference.context_id;
    });
    if (context === undefined)
        throw new TypeError("Semantic evidence reference names an absent context");
    var _contextId = context.context_id, evidenceContext = __rest(context, ["context_id"]);
    return __assign(__assign({}, evidenceContext), { location: reference.location });
};
exports.resolveJavaScriptSemanticEvidence = resolveJavaScriptSemanticEvidence;
var normalizeGraphInput = function (parsed) { return (__assign(__assign({}, parsed), { root_node_ids: (0, canonicalOrdering_js_1.uniqueSorted)(parsed.root_node_ids), evidence_contexts: __spreadArray([], parsed.evidence_contexts, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.context_id, right.context_id);
    }), nodes: __spreadArray([], parsed.nodes, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.node_id, right.node_id);
    }), relations: __spreadArray([], parsed.relations, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.relation_id, right.relation_id);
    }), fingerprints: __spreadArray([], parsed.fingerprints, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.fingerprint_id, right.fingerprint_id);
    }), unknowns: __spreadArray([], parsed.unknowns, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.unknown_id, right.unknown_id);
    }), coverage: __assign(__assign({}, parsed.coverage), { limits: __spreadArray([], parsed.coverage.limits, true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, comparisonSemantics_js_1.canonicalJson)(left, "JavaScript semantic graph"), (0, comparisonSemantics_js_1.canonicalJson)(right, "JavaScript semantic graph"));
        }), families: __spreadArray([], parsed.coverage.families, true).map(function (family) { return (__assign(__assign({}, family), { unknown_ids: (0, canonicalOrdering_js_1.uniqueSorted)(family.unknown_ids) })); })
            .sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.family, right.family);
        }) }), limitations: (0, canonicalOrdering_js_1.uniqueSorted)(parsed.limitations) })); };
/** Normalize a complete companion graph and derive its graph ID. */
var createJavaScriptSemanticGraph = function (input) {
    var semantic = normalizeGraphInput(javascriptSemanticGraphSchemas_js_1.javaScriptSemanticGraphInputSchema.parse(input));
    // The input schema already cloned and validated every field. Validate the
    // normalized relationships in place, then derive the only added field. The
    // public schema still verifies arbitrary records and their commitments.
    var record = __assign(__assign({}, semantic), { graph_id: "jsrg_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "JavaScript semantic graph")) });
    var issues = [];
    checkGraphContent(record, {
        addIssue: function (issue) {
            issues.push(issue);
        },
    });
    if (issues.length > 0)
        throw new zod_1.z.ZodError(issues);
    return record;
};
exports.createJavaScriptSemanticGraph = createJavaScriptSemanticGraph;
var validatedImmutableSemanticGraphs = new WeakSet();
var semanticGraphShape = javascriptSemanticGraphSchemas_js_1.javaScriptSemanticGraphInputSchema.shape;
var semanticGraphContainerSchema = javascriptSemanticGraphSchemas_js_1.javaScriptSemanticGraphInputSchema.extend({
    evidence_contexts: (0, zodCollectionSteps_js_1.arrayContainerSchema)(semanticGraphShape.evidence_contexts),
    nodes: (0, zodCollectionSteps_js_1.arrayContainerSchema)(semanticGraphShape.nodes),
    relations: (0, zodCollectionSteps_js_1.arrayContainerSchema)(semanticGraphShape.relations),
    fingerprints: (0, zodCollectionSteps_js_1.arrayContainerSchema)(semanticGraphShape.fingerprints),
    unknowns: (0, zodCollectionSteps_js_1.arrayContainerSchema)(semanticGraphShape.unknowns),
});
/** Clone input synchronously; commit, check and seal the owned graph in steps. */
var createImmutableJavaScriptSemanticGraphSteps = function (input) {
    return validateAndSealSemanticGraphSteps(normalizeGraphInput(javascriptSemanticGraphSchemas_js_1.javaScriptSemanticGraphInputSchema.parse(input)));
};
exports.createImmutableJavaScriptSemanticGraphSteps = createImmutableJavaScriptSemanticGraphSteps;
/**
 * Seal a graph whose input the caller transfers: the caller neither retains nor
 * mutates any part of it afterwards. Only the graph's own fields are validated
 * synchronously; collection elements are validated and cloned in steps, because
 * a whole-graph parse of a large application held the event loop for seconds.
 */
var sealTransferredJavaScriptSemanticGraphSteps = function (input) {
    return parseAndSealSemanticGraphSteps(semanticGraphContainerSchema.parse(input));
};
exports.sealTransferredJavaScriptSemanticGraphSteps = sealTransferredJavaScriptSemanticGraphSteps;
function parseAndSealSemanticGraphSteps(container) {
    var issues, parsed, _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                issues = [];
                _a = [__assign({}, container)];
                _b = {};
                return [5 /*yield**/, __values((0, zodCollectionSteps_js_1.parseElementSteps)(semanticGraphShape.evidence_contexts.element, container.evidence_contexts, ["evidence_contexts"], issues))];
            case 1:
                _b.evidence_contexts = _c.sent();
                return [5 /*yield**/, __values((0, zodCollectionSteps_js_1.parseElementSteps)(semanticGraphShape.nodes.element, container.nodes, ["nodes"], issues))];
            case 2:
                _b.nodes = _c.sent();
                return [5 /*yield**/, __values((0, zodCollectionSteps_js_1.parseElementSteps)(semanticGraphShape.relations.element, container.relations, ["relations"], issues))];
            case 3:
                _b.relations = _c.sent();
                return [5 /*yield**/, __values((0, zodCollectionSteps_js_1.parseElementSteps)(semanticGraphShape.fingerprints.element, container.fingerprints, ["fingerprints"], issues))];
            case 4:
                _b.fingerprints = _c.sent();
                return [5 /*yield**/, __values((0, zodCollectionSteps_js_1.parseElementSteps)(semanticGraphShape.unknowns.element, container.unknowns, ["unknowns"], issues))];
            case 5:
                parsed = __assign.apply(void 0, _a.concat([(_b.unknowns = _c.sent(), _b)]));
                if (issues.length > 0)
                    throw new zod_1.z.ZodError(issues);
                return [5 /*yield**/, __values(validateAndSealSemanticGraphSteps(normalizeGraphInput(parsed)))];
            case 6: return [2 /*return*/, _c.sent()];
        }
    });
}
function validateAndSealSemanticGraphSteps(semantic) {
    var graph, _a, _b, _c, issues;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _a = [__assign({}, semantic)];
                _b = {};
                _c = "jsrg_".concat;
                return [5 /*yield**/, __values((0, canonicalJsonDigestSteps_js_1.canonicalJsonDigestSteps)(semantic))];
            case 1:
                graph = __assign.apply(void 0, _a.concat([(_b.graph_id = _c.apply("jsrg_", [_d.sent()]), _b)]));
                issues = [];
                return [5 /*yield**/, __values(checkGraphContentSteps(graph, {
                        addIssue: function (issue) {
                            issues.push(issue);
                        },
                    }))];
            case 2:
                _d.sent();
                if (issues.length > 0)
                    throw new zod_1.z.ZodError(issues);
                return [5 /*yield**/, __values((0, immutableJson_js_1.freezeOwnedJsonSnapshotSteps)(graph))];
            case 3:
                _d.sent();
                validatedImmutableSemanticGraphs.add(graph);
                return [2 /*return*/, graph];
        }
    });
}
/** Recognize the exact completely sealed graph produced by the owned factory. */
var isValidatedImmutableJavaScriptSemanticGraph = function (value) {
    return typeof value === "object" &&
        value !== null &&
        validatedImmutableSemanticGraphs.has(value);
};
exports.isValidatedImmutableJavaScriptSemanticGraph = isValidatedImmutableJavaScriptSemanticGraph;
