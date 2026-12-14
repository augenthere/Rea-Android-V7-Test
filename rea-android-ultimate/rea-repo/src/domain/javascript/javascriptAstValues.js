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
Object.defineProperty(exports, "__esModule", { value: true });
exports.javascriptDisplayText = exports.semanticWrappedWriteSite = exports.semanticWriteSiteReadsFirst = exports.semanticWriteSiteTarget = exports.semanticObjectPatternKeys = exports.semanticFinalObjectStringProperty = exports.semanticFinalObjectProperty = exports.semanticStaticPropertyKey = exports.semanticStaticPropertyName = exports.propertyName = exports.readExactJavaScriptLiteral = exports.unwrapJavaScriptExpression = exports.runtimeFunctionParameters = void 0;
exports.semanticWriteTargets = semanticWriteTargets;
var t = require("@babel/types");
/** TypeScript receiver annotations occupy no positional runtime parameter slot. */
var runtimeFunctionParameters = function (node) {
    return t.isIdentifier(node.params[0], { name: "this" })
        ? node.params.slice(1)
        : node.params;
};
exports.runtimeFunctionParameters = runtimeFunctionParameters;
/**
 * Remove wrappers that affect TypeScript or Flow checking but not runtime
 * expression identity. The returned depth lets bounded evaluators account for
 * syntax that normalization would otherwise skip.
 */
var unwrapJavaScriptExpression = function (node, options) {
    var _a;
    var current = node;
    var depth = 0;
    while (t.isParenthesizedExpression(current) ||
        t.isTSAsExpression(current) ||
        t.isTSTypeAssertion(current) ||
        t.isTSNonNullExpression(current) ||
        t.isTSSatisfiesExpression(current) ||
        t.isTSInstantiationExpression(current) ||
        t.isTypeCastExpression(current)) {
        // Optional-chain grouping affects execution even when expression identity
        // is transparent. Keep every grouping boundary available to that consumer.
        if ((options === null || options === void 0 ? void 0 : options.stopAtParentheses) === true &&
            (t.isParenthesizedExpression(current) ||
                ((_a = current.extra) === null || _a === void 0 ? void 0 : _a.parenthesized) === true))
            break;
        current = current.expression;
        depth += 1;
    }
    return { node: current, depth: depth };
};
exports.unwrapJavaScriptExpression = unwrapJavaScriptExpression;
/** Read one syntax-level primitive only when its value is exact. */
var readExactJavaScriptLiteral = function (node) {
    var _a;
    node = (0, exports.unwrapJavaScriptExpression)(node).node;
    if (t.isStringLiteral(node))
        return { found: true, value: node.value };
    if (t.isNumericLiteral(node) && Number.isFinite(node.value))
        return { found: true, value: node.value };
    if (t.isBooleanLiteral(node))
        return { found: true, value: node.value };
    if (t.isNullLiteral(node))
        return { found: true, value: null };
    if (t.isTemplateLiteral(node) &&
        node.expressions.length === 0 &&
        node.quasis.length === 1) {
        var cooked = (_a = node.quasis[0]) === null || _a === void 0 ? void 0 : _a.value.cooked;
        return cooked === null || cooked === undefined
            ? { found: false }
            : { found: true, value: cooked };
    }
    return { found: false };
};
exports.readExactJavaScriptLiteral = readExactJavaScriptLiteral;
/** Read an identifier or literal property name without evaluating syntax. */
var propertyName = function (node) {
    if (t.isIdentifier(node))
        return node.name;
    if (t.isStringLiteral(node) || t.isNumericLiteral(node))
        return String(node.value);
    return "";
};
exports.propertyName = propertyName;
/** Read a property name only when its syntax commits to one exact key. */
var semanticStaticPropertyName = function (property, computed) { var _a; return (_a = (0, exports.semanticStaticPropertyKey)(property, computed)) !== null && _a !== void 0 ? _a : ""; };
exports.semanticStaticPropertyName = semanticStaticPropertyName;
/** Read an exact property key, preserving the legal empty-string key. */
var semanticStaticPropertyKey = function (property, computed) {
    var _a;
    property = (0, exports.unwrapJavaScriptExpression)(property).node;
    if (t.isStringLiteral(property) || t.isNumericLiteral(property))
        return String(property.value);
    if (t.isBigIntLiteral(property))
        return String(property.value);
    if (t.isUnaryExpression(property, { operator: "-" }) &&
        t.isBigIntLiteral(property.argument))
        return String(-BigInt(property.argument.value));
    if (t.isTemplateLiteral(property) &&
        property.expressions.length === 0 &&
        property.quasis.length === 1) {
        var cooked = (_a = property.quasis[0]) === null || _a === void 0 ? void 0 : _a.value.cooked;
        return cooked === null || cooked === undefined ? null : cooked;
    }
    return !computed && t.isIdentifier(property) ? property.name : null;
};
exports.semanticStaticPropertyKey = semanticStaticPropertyKey;
/** Later properties own a key; an intervening dynamic write leaves it unknown. */
var semanticFinalObjectProperty = function (node, key) {
    for (var index = node.properties.length - 1; index >= 0; index -= 1) {
        var property = node.properties[index];
        if (property === undefined || t.isSpreadElement(property))
            return undefined;
        var name_1 = (0, exports.semanticStaticPropertyKey)(property.key, property.computed);
        if (name_1 === null)
            return undefined;
        if (name_1 === key)
            return t.isObjectProperty(property) ? property.value : undefined;
    }
    return undefined;
};
exports.semanticFinalObjectProperty = semanticFinalObjectProperty;
var semanticFinalObjectStringProperty = function (node, key) {
    var value = (0, exports.semanticFinalObjectProperty)(node, key);
    return t.isStringLiteral(value) ? value.value : undefined;
};
exports.semanticFinalObjectStringProperty = semanticFinalObjectStringProperty;
/** Read exact consumed object-pattern keys, leaving dynamic keys unknown. */
var semanticObjectPatternKeys = function (pattern) {
    return pattern.properties.flatMap(function (property) {
        if (t.isRestElement(property))
            return [];
        var key = (0, exports.semanticStaticPropertyKey)(property.key, property.computed);
        return key === null ? [] : [key];
    });
};
exports.semanticObjectPatternKeys = semanticObjectPatternKeys;
/** Return the syntactic node whose target this construct writes. */
var semanticWriteSiteTarget = function (node) {
    if (t.isAssignmentExpression(node))
        return node.left;
    if (t.isUpdateExpression(node))
        return node.argument;
    if (t.isUnaryExpression(node, { operator: "delete" }))
        return node.argument;
    if (t.isForOfStatement(node) || t.isForInStatement(node))
        return node.left;
    return null;
};
exports.semanticWriteSiteTarget = semanticWriteSiteTarget;
/** Whether a write site reads the previous target value before writing. */
var semanticWriteSiteReadsFirst = function (site) {
    return (t.isAssignmentExpression(site) && site.operator !== "=") ||
        t.isUpdateExpression(site);
};
exports.semanticWriteSiteReadsFirst = semanticWriteSiteReadsFirst;
/** Find the owning write site through inert TypeScript and parenthesis wrappers. */
var semanticWrappedWriteSite = function (node, parent, ancestors) {
    var chain = ancestors.at(-1) === parent ? ancestors : __spreadArray(__spreadArray([], ancestors, true), [parent], false);
    for (var index = chain.length - 1; index >= 0; index -= 1) {
        var candidate = chain[index];
        if (candidate === undefined)
            return null;
        var target = (0, exports.semanticWriteSiteTarget)(candidate);
        if (target !== null)
            return (0, exports.unwrapJavaScriptExpression)(target).node === node
                ? candidate
                : null;
        if ((0, exports.unwrapJavaScriptExpression)(candidate).depth === 0)
            return null;
    }
    return null;
};
exports.semanticWrappedWriteSite = semanticWrappedWriteSite;
/** Visit binding and member leaves in direct and destructuring write targets. */
function semanticWriteTargets(root) {
    var pending, next, node, _i, _a, element, _b, _c, property;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                pending = [root];
                _d.label = 1;
            case 1:
                if (!(pending.length > 0)) return [3 /*break*/, 5];
                next = pending.pop();
                if (next === undefined)
                    return [3 /*break*/, 5];
                node = (0, exports.unwrapJavaScriptExpression)(next).node;
                if (!(t.isIdentifier(node) ||
                    t.isMemberExpression(node) ||
                    t.isOptionalMemberExpression(node))) return [3 /*break*/, 3];
                return [4 /*yield*/, node];
            case 2:
                _d.sent();
                return [3 /*break*/, 4];
            case 3:
                if (t.isRestElement(node))
                    pending.push(node.argument);
                else if (t.isAssignmentPattern(node))
                    pending.push(node.left);
                else if (t.isArrayPattern(node)) {
                    for (_i = 0, _a = node.elements.toReversed(); _i < _a.length; _i++) {
                        element = _a[_i];
                        if (element !== null)
                            pending.push(element);
                    }
                }
                else if (t.isObjectPattern(node)) {
                    for (_b = 0, _c = node.properties.toReversed(); _b < _c.length; _b++) {
                        property = _c[_b];
                        pending.push(t.isRestElement(property) ? property.argument : property.value);
                    }
                }
                _d.label = 4;
            case 4: return [3 /*break*/, 1];
            case 5: return [2 /*return*/];
        }
    });
}
/**
 * Display an exact JavaScript string as nonempty label text. Graph labels and
 * artifact-local keys are nonempty, so the legal empty value is shown as `""`;
 * producers keep the exact value in their properties.
 */
var javascriptDisplayText = function (value) {
    return value === "" ? '""' : value;
};
exports.javascriptDisplayText = javascriptDisplayText;
