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
exports.isUnmodifiedImportMetaUrl = exports.isUnmodifiedGlobalReference = void 0;
exports.indexJavaScriptAmbientWritesSteps = indexJavaScriptAmbientWritesSteps;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptElectronMemberWrites_js_1 = require("./javascriptElectronMemberWrites.js");
var javascriptModuleInterop_js_1 = require("./javascriptModuleInterop.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var GLOBAL_OBJECT_NAMES = ["globalThis", "global", "window", "self"];
var globalObjectName = function (node, state) {
    return GLOBAL_OBJECT_NAMES.find(function (name) { return (0, javascriptSemanticState_js_1.isUnshadowedGlobal)(node, state, name); });
};
/** Global self references retain object identity, rather than adding a property. */
var canonicalAmbientPath = function (path) {
    var _a;
    if (path[0] !== "global")
        return path;
    var firstProperty = 1;
    while (GLOBAL_OBJECT_NAMES.includes((_a = path[firstProperty]) !== null && _a !== void 0 ? _a : ""))
        firstProperty += 1;
    return __spreadArray(["global"], path.slice(firstProperty), true);
};
/**
 * Follow local object identities without equating shallow copies with their
 * sources. Write lookup retains every visible initializer: reassigning an alias
 * later cannot erase a possible earlier mutation. Intrinsic reads stay strict.
 */
var createAmbientPathResolver = function (state, possibleWrites) {
    var cached = new WeakMap();
    return function (node, capture) {
        var prior = possibleWrites ? undefined : cached.get(node);
        if (prior !== undefined)
            return prior;
        var result = new Map();
        // The caller's write site selects initializers for the written target.
        // Reads reached through an initializer occur at their own position.
        var pending = [{ node: node, suffix: [] }];
        // Join projections at their producing expression, rather than enumerating
        // alias histories. Each key can only widen to a wildcard, and conflicting
        // depths widen to unknown, so diamonds and cycles have finite state.
        var expanded = new WeakMap();
        var retain = function (path) {
            var canonical = canonicalAmbientPath(path);
            for (;;) {
                result.set(JSON.stringify(canonical), canonical);
                // An unknown key may select a global self reference as well as a
                // distinct property. Retain both possible object identities for writes.
                if (!possibleWrites ||
                    canonical[0] !== "global" ||
                    canonical[1] !== null)
                    break;
                canonical = canonicalAmbientPath(__spreadArray(["global"], canonical.slice(2), true));
            }
        };
        var _loop_1 = function () {
            var current = pending.pop();
            if (current === undefined)
                return "break";
            var _a = (0, javascriptElectronMemberWrites_js_1.electronMemberPath)(current.node), root = _a.root, members = _a.members;
            var suffix = current.suffix === undefined
                ? undefined
                : __spreadArray(__spreadArray([], members, true), current.suffix, true);
            if (expanded.has(root)) {
                var previous_1 = expanded.get(root);
                if (previous_1 === undefined)
                    return "continue";
                if (suffix !== undefined && previous_1.length === suffix.length) {
                    var joined = previous_1.map(function (key, index) {
                        return key === (suffix === null || suffix === void 0 ? void 0 : suffix[index]) ? key : null;
                    });
                    if (joined.every(function (key, index) { return key === previous_1[index]; }))
                        return "continue";
                    suffix = joined;
                }
                else
                    suffix = undefined;
                if (!possibleWrites) {
                    cached.set(node, []);
                    return { value: [] };
                }
            }
            expanded.set(root, suffix);
            // A widened projection is a possible write, never proof of an intrinsic.
            if (suffix === undefined && !possibleWrites)
                return "continue";
            var continueWith = function (node, path) {
                if (path === void 0) { path = suffix; }
                return pending.push(__assign({ node: node, suffix: path }, (current.readsAtSelf && { readsAtSelf: true })));
            };
            if (t.isMetaProperty(root) &&
                root.meta.name === "import" &&
                root.property.name === "meta") {
                retain(__spreadArray(["import-meta"], (suffix !== null && suffix !== void 0 ? suffix : []), true));
                return "continue";
            }
            if (t.isIdentifier(root)) {
                // The wrapper module object is distinct from globalThis.module. Keep
                // its identity through the same alias/projection owner used for writes.
                if ((0, javascriptSemanticState_js_1.isUnshadowedGlobal)(root, state, "module")) {
                    retain(__spreadArray(["commonjs-module"], (suffix !== null && suffix !== void 0 ? suffix : []), true));
                    return "continue";
                }
                if (globalObjectName(root, state) !== undefined) {
                    retain(__spreadArray(["global"], (suffix !== null && suffix !== void 0 ? suffix : []), true));
                    return "continue";
                }
                if ((0, javascriptSemanticState_js_1.isUnshadowedGlobal)(root, state, root.name)) {
                    retain(__spreadArray(["global", root.name], (suffix !== null && suffix !== void 0 ? suffix : []), true));
                    return "continue";
                }
                var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, root, root.name);
                if (binding === undefined)
                    return "continue";
                var stable = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
                var readAt = current.readsAtSelf ? root : capture;
                var initializers = possibleWrites
                    ? readAt === undefined
                        ? binding.initializers
                        : (0, javascriptSemanticMutationInitializers_js_1.semanticMutationInitializers)(binding, readAt, state.parentsByNode)
                            .initializers
                    : stable === undefined
                        ? []
                        : [stable];
                for (var _i = 0, initializers_1 = initializers; _i < initializers_1.length; _i++) {
                    var initializer = initializers_1[_i];
                    pending.push({
                        node: initializer.node,
                        readsAtSelf: true,
                        suffix: suffix === undefined
                            ? undefined
                            : __spreadArray(__spreadArray([], initializer.projection.map(function (key) {
                                return key === null ? null : String(key);
                            }), true), suffix, true),
                    });
                }
                return "continue";
            }
            if (possibleWrites && t.isConditionalExpression(root)) {
                continueWith(root.consequent);
                continueWith(root.alternate);
                return "continue";
            }
            if (possibleWrites && t.isLogicalExpression(root)) {
                continueWith(root.left);
                continueWith(root.right);
                return "continue";
            }
            var key = suffix === null || suffix === void 0 ? void 0 : suffix[0];
            if (suffix !== undefined && key === undefined)
                return "continue";
            if (t.isObjectExpression(root)) {
                if (possibleWrites) {
                    for (var _b = 0, _c = root.properties; _b < _c.length; _b++) {
                        var property = _c[_b];
                        if (t.isSpreadElement(property))
                            continueWith(property.argument);
                        else if (t.isObjectProperty(property) &&
                            t.isExpression(property.value)) {
                            var ownKey = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
                            if (suffix === undefined ||
                                key === null ||
                                ownKey === null ||
                                ownKey === key)
                                continueWith(property.value, suffix === null || suffix === void 0 ? void 0 : suffix.slice(1));
                        }
                    }
                }
                else if (suffix !== undefined &&
                    key !== null &&
                    root.properties.every(function (property) {
                        return t.isObjectProperty(property) &&
                            (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed) !==
                                null;
                    })) {
                    var property = root.properties.findLast(function (property) {
                        return t.isObjectProperty(property) &&
                            (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed) ===
                                key;
                    });
                    if (t.isObjectProperty(property) && t.isExpression(property.value))
                        continueWith(property.value, suffix.slice(1));
                }
            }
            else if (t.isArrayExpression(root)) {
                if (suffix === undefined) {
                    for (var _d = 0, _e = root.elements; _d < _e.length; _d++) {
                        var element = _e[_d];
                        if (t.isSpreadElement(element))
                            continueWith(element.argument);
                        else if (t.isExpression(element))
                            continueWith(element);
                    }
                }
                else if (!root.elements.some(t.isSpreadElement)) {
                    var index = Number(key);
                    if (key === null && possibleWrites) {
                        for (var _f = 0, _g = root.elements; _f < _g.length; _f++) {
                            var element = _g[_f];
                            if (t.isExpression(element))
                                continueWith(element, suffix.slice(1));
                        }
                    }
                    else if (key !== null &&
                        Number.isInteger(index) &&
                        index >= 0 &&
                        String(index) === key) {
                        var element = root.elements[index];
                        if (t.isExpression(element))
                            continueWith(element, suffix.slice(1));
                    }
                }
            }
        };
        while (pending.length > 0) {
            var state_1 = _loop_1();
            if (typeof state_1 === "object")
                return state_1.value;
            if (state_1 === "break")
                break;
        }
        var paths = __spreadArray([], result.values(), true);
        if (!possibleWrites)
            cached.set(node, paths);
        return paths;
    };
};
/**
 * Index source-local writes through ambient identities and stable aliases.
 * The shared invocation owner resolves intrinsic aliases, bind/call/apply and
 * literal argument spreads. Runtime reachability and arbitrary call effects
 * remain unevaluated; a visible possible write is sufficient.
 */
function indexJavaScriptAmbientWritesSteps(program, state) {
    var ambientReads, ambientWrites, interop;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                ambientReads = createAmbientPathResolver(state, false);
                ambientWrites = createAmbientPathResolver(state, true);
                interop = (0, javascriptModuleInterop_js_1.createSemanticModuleInterop)(state, {
                    intrinsicPath: function (node) {
                        var path = ambientReads(node)[0];
                        return (path === null || path === void 0 ? void 0 : path[0]) === "global" && path.every(function (key) { return key !== null; })
                            ? __spreadArray(["intrinsic"], path.slice(1), true) : undefined;
                    },
                });
                return [5 /*yield**/, __values((0, javascriptElectronMemberWrites_js_1.collectJavaScriptIdentityWritesSteps)(program, function (root, kind, writeSite) {
                        if (kind === "opaque-call")
                            return [];
                        // Reassigning a local alias changes the binding, not the referenced object.
                        if (kind === "binding")
                            return t.isIdentifier(root) &&
                                (0, javascriptSemanticState_js_1.isUnshadowedGlobal)(root, state, root.name)
                                ? [["global", root.name]]
                                : [];
                        return ambientWrites(root, writeSite);
                    }, interop.intrinsicInvocation, interop.staticString, interop.isFreshObject, function (node, path) {
                        state.ambientWrites.retain(path);
                        state.ambientWriteEffects.push({ path: path, node: node });
                    }))];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}
/**
 * Recognize an ambient property path, optionally through a global object, without a visible
 * source-local overwrite. This is a syntax-local identity fact, not proof that
 * the runtime's globals have never been patched by other code.
 */
var isUnmodifiedGlobalReference = function (callee, state, name) {
    var path = typeof name === "string" ? [name] : name;
    if (state.ambientWrites.covers(__spreadArray(["global"], path, true)))
        return false;
    var _a = (0, javascriptElectronMemberWrites_js_1.electronMemberPath)(callee), root = _a.root, members = _a.members;
    var matches = function (expected) {
        return members.length === expected.length &&
            members.every(function (key, index) { return key === expected[index]; });
    };
    if ((0, javascriptSemanticState_js_1.isUnshadowedGlobal)(root, state, path[0]) && matches(path.slice(1)))
        return true;
    var namespace = globalObjectName(root, state);
    return (namespace !== undefined &&
        matches(path) &&
        !state.ambientWrites.covers(["global", namespace]));
};
exports.isUnmodifiedGlobalReference = isUnmodifiedGlobalReference;
/** A module URL base is known only while its property has no visible write. */
var isUnmodifiedImportMetaUrl = function (node, state) {
    return (0, javascriptStaticAnalysisHelpers_js_1.isImportMetaUrl)(node) && !state.ambientWrites.covers(["import-meta", "url"]);
};
exports.isUnmodifiedImportMetaUrl = isUnmodifiedImportMetaUrl;
