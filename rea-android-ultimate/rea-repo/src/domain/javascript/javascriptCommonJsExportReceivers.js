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
exports.commonJsExportName = void 0;
exports.indexCommonJsExportReceiversSteps = indexCommonJsExportReceiversSteps;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
var isCommonJsModuleExports = function (node, state) {
    return (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) &&
        (0, javascriptSemanticState_js_1.isUnshadowedGlobal)(node.object, state, "module") &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, node.computed) === "exports";
};
/** One syntax owner for CJS export names and their receiver identities. */
var commonJsExportName = function (node, state) {
    if (!t.isMemberExpression(node) && !t.isOptionalMemberExpression(node))
        return undefined;
    var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, node.computed);
    if ((0, javascriptSemanticState_js_1.isUnshadowedGlobal)(node.object, state, "exports") ||
        isCommonJsModuleExports(node.object, state))
        return key === null ? "*" : key;
    return isCommonJsModuleExports(node, state) ? "default" : undefined;
};
exports.commonJsExportName = commonJsExportName;
/** Pattern evaluation follows the RHS, unlike Babel's child visit order. */
var hasDestructuringEvaluationOrder = function (node) {
    var pattern = t.isAssignmentExpression(node)
        ? (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.left).node
        : t.isVariableDeclarator(node)
            ? node.id
            : undefined;
    return t.isObjectPattern(pattern) || t.isArrayPattern(pattern);
};
/**
 * Capture receivers before their RHS, then compare with the final public
 * identity. Fresh allocations prove distinctness; explicit wrapper reads
 * preserve even opaque identities. Branches and deferred execution remain
 * uncertain, as do local aliases. Facts live for one analysis and the
 * cooperative traversal bounds work to the source tree size.
 */
function indexCommonJsExportReceiversSteps(state) {
    var initial, publicIdentity, exportsIdentity, moduleIntact, deferredReplacement, fresh, values, captures, execution, publicCallWrites, _i, _a, _b, node, path, valueOf, write, effects, _c, captures_1, _d, node, receiver;
    var _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                initial = state.program;
                publicIdentity = initial;
                exportsIdentity = initial;
                moduleIntact = true;
                deferredReplacement = false;
                fresh = new WeakSet([initial]);
                values = new WeakMap();
                captures = new Map();
                execution = [];
                publicCallWrites = new WeakSet();
                // Consume the shared write owner's resolved aliases, intrinsic invocation
                // and keyed mutator facts instead of reinterpreting call names here.
                for (_i = 0, _a = state.ambientWriteEffects; _i < _a.length; _i++) {
                    _b = _a[_i], node = _b.node, path = _b.path;
                    if ((t.isCallExpression(node) || t.isOptionalCallExpression(node)) &&
                        path[0] === "commonjs-module" &&
                        path.length <= 2 &&
                        (path.length === 1 ||
                            (0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)((_e = path[1]) !== null && _e !== void 0 ? _e : null, "exports")))
                        publicCallWrites.add(node);
                }
                valueOf = function (node) {
                    var _a;
                    var value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
                    // An opaque result may alias another object, but reading the current
                    // module.exports and explicitly reconnecting exports preserves that result.
                    return values.has(value) ? ((_a = values.get(value)) !== null && _a !== void 0 ? _a : null) : value;
                };
                write = function (target, identity, mode) {
                    target = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(target).node;
                    var possiblePublicWrite = (t.isMemberExpression(target) || t.isOptionalMemberExpression(target)) &&
                        (0, javascriptSemanticState_js_1.isUnshadowedGlobal)(target.object, state, "module") &&
                        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(target.property, target.computed) === null;
                    var publicWrite = isCommonJsModuleExports(target, state) || possiblePublicWrite;
                    var exportsWrite = (0, javascriptSemanticState_js_1.isUnshadowedGlobal)(target, state, "exports");
                    var moduleWrite = (0, javascriptSemanticState_js_1.isUnshadowedGlobal)(target, state, "module");
                    if (!publicWrite && !exportsWrite && !moduleWrite)
                        return;
                    if (mode === "deferred") {
                        // A source offset cannot order an invocation against module completion.
                        deferredReplacement = true;
                        return;
                    }
                    var selected = mode === "ordered" && !possiblePublicWrite ? identity : null;
                    if (moduleWrite)
                        moduleIntact = false;
                    if (publicWrite || moduleWrite)
                        publicIdentity = moduleIntact ? selected : null;
                    if (exportsWrite)
                        exportsIdentity = selected;
                };
                return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(state.program, {
                        enter: function (node, parent) {
                            var _a;
                            var outer = (_a = execution.at(-1)) !== null && _a !== void 0 ? _a : "ordered";
                            var mode = outer === "deferred" || t.isFunction(node) || t.isClass(node)
                                ? "deferred"
                                : outer === "conditional" ||
                                    // Mark the whole operation: a later tree-visited RHS must not
                                    // restore certainty after an earlier tree-visited pattern write.
                                    hasDestructuringEvaluationOrder(node) ||
                                    t.isIfStatement(node) ||
                                    t.isSwitchStatement(node) ||
                                    t.isLoop(node) ||
                                    t.isTryStatement(node) ||
                                    t.isObjectPattern(node) ||
                                    t.isArrayPattern(node) ||
                                    (t.isLogicalExpression(parent) && parent.right === node) ||
                                    (t.isAssignmentPattern(parent) && parent.right === node) ||
                                    (t.isAssignmentExpression(parent) &&
                                        ["&&=", "||=", "??="].includes(parent.operator) &&
                                        parent.right === node) ||
                                    t.isOptionalCallExpression(parent) ||
                                    (t.isOptionalMemberExpression(parent) &&
                                        parent.property === node) ||
                                    (t.isConditionalExpression(parent) && parent.test !== node)
                                    ? "conditional"
                                    : "ordered";
                            execution.push(mode);
                            if (t.isAssignmentExpression(node) &&
                                (0, exports.commonJsExportName)(node.left, state) !== undefined &&
                                !isCommonJsModuleExports(node.left, state)) {
                                var receiver = t.isMemberExpression(node.left) ||
                                    t.isOptionalMemberExpression(node.left)
                                    ? node.left.object
                                    : null;
                                captures.set(node, mode !== "ordered"
                                    ? null
                                    : receiver !== null &&
                                        (0, javascriptSemanticState_js_1.isUnshadowedGlobal)(receiver, state, "exports")
                                        ? exportsIdentity
                                        : publicIdentity);
                            }
                        },
                        exit: function (node) {
                            var _a;
                            var mode = (_a = execution.pop()) !== null && _a !== void 0 ? _a : "conditional";
                            if (publicCallWrites.has(node)) {
                                if (mode === "deferred")
                                    deferredReplacement = true;
                                else
                                    publicIdentity = null;
                            }
                            if (t.isAssignmentExpression(node)) {
                                var left = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.left).node;
                                var identity = node.operator === "=" &&
                                    (t.isIdentifier(left) ||
                                        t.isMemberExpression(left) ||
                                        t.isOptionalMemberExpression(left))
                                    ? valueOf(node.right)
                                    : null;
                                for (var _i = 0, _b = (0, javascriptAstValues_js_1.semanticWriteTargets)(node.left); _i < _b.length; _i++) {
                                    var target = _b[_i];
                                    write(target, identity, mode);
                                }
                                values.set(node, identity);
                            }
                            else if (t.isVariableDeclarator(node) && node.init != null) {
                                for (var _c = 0, _d = (0, javascriptAstValues_js_1.semanticWriteTargets)(node.id); _c < _d.length; _c++) {
                                    var target = _d[_c];
                                    write(target, t.isIdentifier(node.id) ? valueOf(node.init) : null, mode);
                                }
                            }
                            else if (t.isForOfStatement(node) || t.isForInStatement(node)) {
                                if (!t.isVariableDeclaration(node.left))
                                    for (var _e = 0, _f = (0, javascriptAstValues_js_1.semanticWriteTargets)(node.left); _e < _f.length; _e++) {
                                        var target = _f[_e];
                                        write(target, null, mode);
                                    }
                            }
                            else if (t.isUpdateExpression(node) ||
                                t.isUnaryExpression(node, { operator: "delete" })) {
                                write(node.argument, null, mode);
                            }
                            else if ((0, javascriptSemanticState_js_1.isUnshadowedGlobal)(node, state, "exports")) {
                                values.set(node, exportsIdentity);
                            }
                            else if (isCommonJsModuleExports(node, state)) {
                                values.set(node, publicIdentity);
                            }
                            else if (t.isObjectExpression(node) ||
                                t.isArrayExpression(node) ||
                                t.isFunctionExpression(node) ||
                                t.isArrowFunctionExpression(node) ||
                                t.isClassExpression(node)) {
                                values.set(node, node);
                                fresh.add(node);
                            }
                            else if (t.isSequenceExpression(node)) {
                                var last = node.expressions.at(-1);
                                values.set(node, last === undefined ? null : valueOf(last));
                            }
                        },
                    }))];
            case 1:
                _f.sent();
                effects = new Map();
                for (_c = 0, captures_1 = captures; _c < captures_1.length; _c++) {
                    _d = captures_1[_c], node = _d[0], receiver = _d[1];
                    effects.set(node, deferredReplacement || receiver === null || publicIdentity === null
                        ? "uncertain"
                        : receiver === publicIdentity
                            ? "connected"
                            : fresh.has(receiver) && fresh.has(publicIdentity)
                                ? "detached"
                                : "uncertain");
                }
                return [2 /*return*/, effects];
        }
    });
}
