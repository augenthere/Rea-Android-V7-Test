"use strict";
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
exports.electronMemberPath = exports.ELECTRON_IDENTITY_LIMITATION = exports.electronExportPath = exports.ELECTRON_MODULE = void 0;
exports.collectJavaScriptIdentityWritesSteps = collectJavaScriptIdentityWritesSteps;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
/** Match Electron's supported module entry points. */
exports.ELECTRON_MODULE = /^electron(?:\/(?:common|main|renderer|utility))?$/u;
/**
 * Electron's CommonJS exports define no `default` member, so a leading
 * `default` segment can only denote the module object itself, as an ES module
 * default import (`import electron from "electron"`) binds it.
 */
var electronExportPath = function (importedPath) {
    return importedPath[0] === "default" ? importedPath.slice(1) : importedPath;
};
exports.electronExportPath = electronExportPath;
/** Static identity recovery cannot establish the absence of Electron usage. */
exports.ELECTRON_IDENTITY_LIMITATION = "Electron API identity follows proven lexical module aliases and structurally verified module-namespace interop. Other reassignments, dynamic selections, and visibly overwritten namespace members are unresolved; missing findings do not establish absence. Arbitrary call side effects and runtime registration are not evaluated.";
/** Preserve exact property segments instead of flattening literal dotted keys. */
var electronMemberPath = function (node) {
    var root = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    var members = [];
    while (t.isMemberExpression(root) || t.isOptionalMemberExpression(root)) {
        members.push((0, javascriptAstValues_js_1.semanticStaticPropertyKey)(root.property, root.computed));
        root = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(root.object).node;
    }
    return { root: root, members: members.toReversed() };
};
exports.electronMemberPath = electronMemberPath;
/**
 * Index writes through possible lexical object identities. Resolve the complete
 * object before appending the written key: self-reference properties can denote
 * the same object, while replacing that property is a distinct write.
 */
function collectJavaScriptIdentityWritesSteps(program, origin, intrinsicInvocation, staticString, freshObject, retain) {
    var objectMutators, reflectMutators, keyedMutators;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                objectMutators = new Set([
                    "defineProperty",
                    "defineProperties",
                    "assign",
                    "setPrototypeOf",
                ]);
                reflectMutators = new Set([
                    "set",
                    "deleteProperty",
                    "defineProperty",
                    "setPrototypeOf",
                ]);
                keyedMutators = new Set(["set", "deleteProperty", "defineProperty"]);
                return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(program, {
                        enter: function (node) {
                            var _a;
                            if (t.isCallExpression(node) || t.isOptionalCallExpression(node)) {
                                var invocation = intrinsicInvocation(node);
                                if ((invocation === null || invocation === void 0 ? void 0 : invocation.kind) === "opaque") {
                                    for (var _i = 0, _b = origin(node, "opaque-call", node); _i < _b.length; _i++) {
                                        var scope = _b[_i];
                                        retain(node, scope);
                                    }
                                    return;
                                }
                                var callee = invocation === null || invocation === void 0 ? void 0 : invocation.path;
                                var arguments_ = invocation === null || invocation === void 0 ? void 0 : invocation.arguments;
                                var method = callee === null || callee === void 0 ? void 0 : callee.at(-1);
                                var owner = (callee === null || callee === void 0 ? void 0 : callee.length) === 3 ? callee[1] : undefined;
                                if ((owner === "Object" && objectMutators.has(method !== null && method !== void 0 ? method : "")) ||
                                    (owner === "Reflect" && reflectMutators.has(method !== null && method !== void 0 ? method : ""))) {
                                    // Reflect.set can write through its explicit receiver as well as
                                    // dispatching through its target. Both identities need examination.
                                    var targets = owner === "Reflect" &&
                                        method === "set" &&
                                        arguments_ !== undefined &&
                                        (arguments_.length >= 4 || arguments_.some(t.isSpreadElement))
                                        ? [
                                            arguments_[0],
                                            arguments_.some(t.isSpreadElement)
                                                ? undefined
                                                : arguments_[3],
                                        ]
                                        : [arguments_ === null || arguments_ === void 0 ? void 0 : arguments_[0]];
                                    for (var _c = 0, targets_1 = targets; _c < targets_1.length; _c++) {
                                        var target_1 = targets_1[_c];
                                        // A known mutator with an opaque argument list can overwrite any
                                        // captured intrinsic. Do not turn an unexamined target into proof.
                                        if (target_1 === undefined || t.isSpreadElement(target_1)) {
                                            for (var _d = 0, _e = origin(node, "opaque-call", node); _d < _e.length; _d++) {
                                                var scope = _e[_d];
                                                retain(node, scope);
                                            }
                                        }
                                        if (t.isNode(target_1) && !t.isSpreadElement(target_1)) {
                                            var identities = origin(target_1, "member", node);
                                            if (identities.length > 0) {
                                                var key = keyedMutators.has(method !== null && method !== void 0 ? method : "")
                                                    ? [(_a = staticString(arguments_ === null || arguments_ === void 0 ? void 0 : arguments_[1])) !== null && _a !== void 0 ? _a : null]
                                                    : // Mutating a target's contents does not replace the target.
                                                        // Retain an unknown child key, rather than its own identity.
                                                        [null];
                                                for (var _f = 0, identities_1 = identities; _f < identities_1.length; _f++) {
                                                    var identity = identities_1[_f];
                                                    retain(node, __spreadArray(__spreadArray([], identity, true), key, true));
                                                }
                                            }
                                            else if (!freshObject(target_1)) {
                                                for (var _g = 0, _h = origin(node, "opaque-call", node); _g < _h.length; _g++) {
                                                    var scope = _h[_g];
                                                    retain(node, scope);
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                            var target = (0, javascriptAstValues_js_1.semanticWriteSiteTarget)(node);
                            if (target === null)
                                return;
                            for (var _j = 0, _k = (0, javascriptAstValues_js_1.semanticWriteTargets)(target); _j < _k.length; _j++) {
                                var leaf = _k[_j];
                                if (t.isIdentifier(leaf)) {
                                    for (var _l = 0, _m = origin(leaf, "binding", node); _l < _m.length; _l++) {
                                        var identity = _m[_l];
                                        retain(node, identity);
                                    }
                                    continue;
                                }
                                var member = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(leaf).node;
                                if (!t.isMemberExpression(member) &&
                                    !t.isOptionalMemberExpression(member))
                                    continue;
                                var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(member.property, member.computed);
                                for (var _o = 0, _p = origin(member.object, "member", node); _o < _p.length; _o++) {
                                    var identity = _p[_o];
                                    retain(node, __spreadArray(__spreadArray([], identity, true), [key], false));
                                }
                            }
                        },
                    }))];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}
