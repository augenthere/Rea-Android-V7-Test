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
exports.collectJavaScriptSemanticFingerprintsSteps = collectJavaScriptSemanticFingerprintsSteps;
var node_crypto_1 = require("node:crypto");
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptSemanticProjection_js_1 = require("./javascriptSemanticProjection.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
/** Build bounded rename- and formatting-resistant components per callable, yielding between callables. */
function collectJavaScriptSemanticFingerprintsSteps(input) {
    var state, callables, calls, promises, events, timers, childProcessSpawns, childProcessInteractions, requestOperations, resourceOperations, parserPartial, callSitesByCaller, captureCountByCallable, promiseEffectsByOwner, eventEffectsByOwner, timerEffectsByOwner, childProcessEffectsByOwner, networkEffectsByOwner, resourceEffectsByOwner, fingerprints, _i, callables_1, callable, node, syntax, promiseEffects, eventEffects, timerEffects, childProcessEffects, networkEffects, resourceEffects;
    var _a, _b, _c, _d, _e, _f, _g, _h;
    return __generator(this, function (_j) {
        switch (_j.label) {
            case 0:
                state = input.state, callables = input.callables, calls = input.calls, promises = input.promises, events = input.events, timers = input.timers, childProcessSpawns = input.childProcessSpawns, childProcessInteractions = input.childProcessInteractions, requestOperations = input.requestOperations, resourceOperations = input.resourceOperations, parserPartial = input.parserPartial;
                callSitesByCaller = groupByOwner(calls.callSites, function (_a) {
                    var callerCallableId = _a.callerCallableId;
                    return callerCallableId;
                });
                captureCountByCallable = countByOwner(calls.closureCaptures, function (_a) {
                    var callableId = _a.callableId;
                    return callableId;
                });
                promiseEffectsByOwner = groupByOwner(promises, ownerId);
                eventEffectsByOwner = groupByOwner(events, ownerId);
                timerEffectsByOwner = groupByOwner(timers, ownerId);
                childProcessEffectsByOwner = groupByOwner(__spreadArray(__spreadArray([], childProcessSpawns, true), childProcessInteractions, true), ownerId);
                networkEffectsByOwner = groupByOwner(requestOperations, ownerId);
                resourceEffectsByOwner = groupByOwner(resourceOperations, ownerId);
                fingerprints = [];
                _i = 0, callables_1 = callables;
                _j.label = 1;
            case 1:
                if (!(_i < callables_1.length)) return [3 /*break*/, 5];
                callable = callables_1[_i];
                if (callable.kind === "class")
                    return [3 /*break*/, 4];
                node = state.callableNodesById.get(callable.callableId);
                if (node === undefined)
                    return [3 /*break*/, 4];
                return [4 /*yield*/];
            case 2:
                _j.sent();
                return [5 /*yield**/, __values(fingerprintSyntaxSteps(node))];
            case 3:
                syntax = _j.sent();
                promiseEffects = (_a = promiseEffectsByOwner.get(callable.callableId)) !== null && _a !== void 0 ? _a : [];
                eventEffects = (_b = eventEffectsByOwner.get(callable.callableId)) !== null && _b !== void 0 ? _b : [];
                timerEffects = (_c = timerEffectsByOwner.get(callable.callableId)) !== null && _c !== void 0 ? _c : [];
                childProcessEffects = (_d = childProcessEffectsByOwner.get(callable.callableId)) !== null && _d !== void 0 ? _d : [];
                networkEffects = (_e = networkEffectsByOwner.get(callable.callableId)) !== null && _e !== void 0 ? _e : [];
                resourceEffects = (_f = resourceEffectsByOwner.get(callable.callableId)) !== null && _f !== void 0 ? _f : [];
                fingerprints.push({
                    callableId: callable.callableId,
                    status: parserPartial || callable.returnCoverage.status !== "complete"
                        ? "partial"
                        : "complete",
                    components: {
                        parameterArity: callableParameterArity(node),
                        normalizedAstSha256: digest(syntax.normalizedTokens),
                        controlFlowSha256: digest(syntax.controlFlowTokens),
                        relationShapeSha256: digest(relationShape(callable, (_g = callSitesByCaller.get(callable.callableId)) !== null && _g !== void 0 ? _g : [], (_h = captureCountByCallable.get(callable.callableId)) !== null && _h !== void 0 ? _h : 0, promiseEffects)),
                        literalSetSha256: digest(__spreadArray([], new Set(syntax.literals), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints)),
                        effects: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], (isAsyncCallable(node) ? ["async"] : []), true), (childProcessEffects.length > 0
                            ? ["child-process"]
                            : []), true), (eventEffects.length > 0 ? ["event"] : []), true), (networkEffects.length > 0 ? ["network"] : []), true), (promiseEffects.length > 0 ? ["promise"] : []), true), (resourceEffects.length > 0 ? ["resource"] : []), true), (timerEffects.length > 0 ? ["timer"] : []), true),
                    },
                    limitations: __spreadArray([
                        "The fingerprint is a static candidate and does not prove behavioral equivalence."
                    ], (parserPartial
                        ? ["Incomplete semantic recovery makes this fingerprint partial."]
                        : []), true),
                });
                _j.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/, fingerprints];
        }
    });
}
var ownerId = function (value) { return value.ownerCallableId; };
var groupByOwner = function (values, getOwner) {
    var grouped = new Map();
    for (var _i = 0, values_1 = values; _i < values_1.length; _i++) {
        var value = values_1[_i];
        var owner = getOwner(value);
        var ownedValues = grouped.get(owner);
        if (ownedValues === undefined)
            grouped.set(owner, [value]);
        else
            ownedValues.push(value);
    }
    return grouped;
};
var countByOwner = function (values, getOwner) {
    var _a;
    var counts = new Map();
    for (var _i = 0, values_2 = values; _i < values_2.length; _i++) {
        var value = values_2[_i];
        var owner = getOwner(value);
        counts.set(owner, ((_a = counts.get(owner)) !== null && _a !== void 0 ? _a : 0) + 1);
    }
    return counts;
};
function fingerprintSyntaxSteps(root) {
    var normalizedTokens, controlFlowTokens, literals;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                normalizedTokens = [];
                controlFlowTokens = [];
                literals = [];
                return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(root, {
                        skip: function (node) { return (0, javascriptSemanticProjection_js_1.semanticCallableIdForNode)(node) !== null; },
                        enter: function (node, parent) {
                            normalizedTokens.push(normalizedNodeToken(node, parent));
                            var control = controlFlowToken(node);
                            if (control !== null)
                                controlFlowTokens.push(control);
                            var literal = semanticLiteral(node);
                            if (literal !== null)
                                literals.push(literal);
                        },
                    }))];
            case 1:
                _a.sent();
                return [2 /*return*/, { normalizedTokens: normalizedTokens, controlFlowTokens: controlFlowTokens, literals: literals }];
        }
    });
}
var normalizedNodeToken = function (node, parent) {
    if (t.isIdentifier(node))
        return propertyIdentity(node, parent)
            ? "property:".concat(node.name)
            : "identifier";
    if (t.isStringLiteral(node))
        return propertyIdentity(node, parent)
            ? "property:".concat(node.value)
            : "string-literal";
    var attributes = [
        primitiveAttribute(node, "operator"),
        primitiveAttribute(node, "kind"),
        primitiveAttribute(node, "computed"),
        primitiveAttribute(node, "optional"),
        primitiveAttribute(node, "async"),
        primitiveAttribute(node, "generator"),
        primitiveAttribute(node, "delegate"),
        primitiveAttribute(node, "prefix"),
    ].filter(function (value) { return value !== null; });
    return __spreadArray([node.type], attributes, true).join(":");
};
var primitiveAttribute = function (node, key) {
    var value = Reflect.get(node, key);
    return typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean"
        ? "".concat(key, "=").concat(String(value))
        : null;
};
var propertyIdentity = function (node, parent) {
    if (parent === null)
        return false;
    if ((t.isMemberExpression(parent) || t.isOptionalMemberExpression(parent)) &&
        parent.property === node)
        return !parent.computed || t.isStringLiteral(node);
    if ((t.isObjectProperty(parent) ||
        t.isObjectMethod(parent) ||
        t.isClassMethod(parent) ||
        t.isClassProperty(parent)) &&
        parent.key === node)
        return !parent.computed || t.isStringLiteral(node);
    return false;
};
var controlFlowToken = function (node) {
    if (!t.isIfStatement(node) &&
        !t.isConditionalExpression(node) &&
        !t.isSwitchStatement(node) &&
        !t.isSwitchCase(node) &&
        !t.isLoop(node) &&
        !t.isTryStatement(node) &&
        !t.isCatchClause(node) &&
        !t.isReturnStatement(node) &&
        !t.isThrowStatement(node) &&
        !t.isAwaitExpression(node) &&
        !t.isYieldExpression(node) &&
        !t.isLogicalExpression(node))
        return null;
    var operator = primitiveAttribute(node, "operator");
    return operator === null ? node.type : "".concat(node.type, ":").concat(operator);
};
var semanticLiteral = function (node) {
    var _a;
    // Babel retains directive escapes in value; decoding them would erase the
    // distinction between a strict-mode directive and an escaped lookalike.
    if (t.isDirectiveLiteral(node))
        return "directive:".concat(node.value);
    if (t.isStringLiteral(node))
        return "string:".concat(node.value);
    if (t.isNumericLiteral(node))
        return "number:".concat(String(node.value));
    if (t.isBooleanLiteral(node))
        return "boolean:".concat(String(node.value));
    if (t.isNullLiteral(node))
        return "null";
    if (t.isBigIntLiteral(node))
        return "bigint:".concat(node.value);
    if (t.isRegExpLiteral(node))
        return "regexp:".concat(node.pattern, "/").concat(node.flags);
    if (t.isTemplateElement(node))
        return "template:".concat((_a = node.value.cooked) !== null && _a !== void 0 ? _a : node.value.raw);
    return null;
};
var relationShape = function (callable, callSites, captureCount, promises) { return __spreadArray(__spreadArray(__spreadArray([
    "returns:".concat(String(callable.returnSites.length), ":").concat(callable.returnCoverage.status)
], callSites.map(function (_a) {
    var kind = _a.kind, resolution = _a.resolution, args = _a.arguments, calleeCallableIds = _a.calleeCallableIds;
    return "call:".concat(kind, ":").concat(resolution, ":").concat(String(args.length), ":").concat(String(calleeCallableIds.length));
}), true), [
    "captures:".concat(String(captureCount))
], false), promises.map(function (_a) {
    var kind = _a.kind, method = _a.method, ownership = _a.ownership, sourceResolution = _a.sourceResolution;
    return "promise:".concat(kind, ":").concat(method, ":").concat(ownership, ":").concat(sourceResolution);
}), true); };
var callableParameterArity = function (node) {
    return t.isFunction(node) ? (0, javascriptAstValues_js_1.runtimeFunctionParameters)(node).length : 0;
};
var isAsyncCallable = function (node) {
    return t.isFunction(node) && node.async;
};
var digest = function (value) {
    return (0, node_crypto_1.createHash)("sha256").update(JSON.stringify(value)).digest("hex");
};
