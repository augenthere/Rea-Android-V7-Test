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
exports.javaScriptAstChildKeys = exports.childNodes = exports.completeSemanticSteps = exports.traverseJavaScriptAst = void 0;
exports.traverseJavaScriptAstSteps = traverseJavaScriptAstSteps;
var t = require("@babel/types");
/**
 * Visit Babel AST nodes in deterministic source-tree order, excluding skipped subtrees.
 *
 * `readAncestors` returns a snapshot during `enter`, outermost-first and
 * ending with the direct parent. Callers
 * need it whenever meaning depends on where a node sits, not just what its
 * immediate parent is — a binding inside `catch ({message})` or `({a} = o)`
 * has an ObjectProperty parent, so the parent alone cannot say whether the
 * identifier declares a binding or is assigned to.
 */
var traverseJavaScriptAst = function (root, visitor) { return (0, exports.completeSemanticSteps)(traverseJavaScriptAstSteps(root, visitor)); };
exports.traverseJavaScriptAst = traverseJavaScriptAst;
/**
 * {@link traverseJavaScriptAst} with a yield every 1,024 visited nodes, so a
 * caller can serve control messages during one large traversal. Visit order
 * and callbacks are identical.
 */
function traverseJavaScriptAstSteps(root, visitor) {
    var ancestors, enter, pending, visited, current, child;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                ancestors = [];
                enter = function (node, parent) {
                    visitor.enter(node, parent, function () { return __spreadArray([], ancestors, true); });
                    ancestors.push(node);
                    return { node: node, parent: parent, children: (0, exports.childNodes)(node), nextIndex: 0 };
                };
                pending = [enter(root, null)];
                visited = 1;
                _c.label = 1;
            case 1:
                if (!(pending.length > 0)) return [3 /*break*/, 6];
                current = pending.at(-1);
                if (current === undefined)
                    return [3 /*break*/, 6];
                child = current.children[current.nextIndex];
                if (!(child !== undefined)) return [3 /*break*/, 4];
                current.nextIndex += 1;
                if (!(visited % 1024 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _c.sent();
                _c.label = 3;
            case 3:
                visited += 1;
                if (((_a = visitor.skip) === null || _a === void 0 ? void 0 : _a.call(visitor, child)) === true)
                    return [3 /*break*/, 1];
                pending.push(enter(child, current.node));
                return [3 /*break*/, 5];
            case 4:
                (_b = visitor.exit) === null || _b === void 0 ? void 0 : _b.call(visitor, current.node, current.parent);
                ancestors.pop();
                pending.pop();
                _c.label = 5;
            case 5: return [3 /*break*/, 1];
            case 6: return [2 /*return*/];
        }
    });
}
/** Run cooperative analysis steps to completion without yielding control. */
var completeSemanticSteps = function (steps) {
    for (;;) {
        var step = steps.next();
        if (step.done === true)
            return step.value;
    }
};
exports.completeSemanticSteps = completeSemanticSteps;
/**
 * Child Babel nodes in `VISITOR_KEYS` order. Single owner for AST child
 * expansion; bespoke `Object.values` / duplicated `childNodes` walkers must
 * not be reintroduced (they diverge on loc/comment fields and ordering).
 */
var childNodes = function (node) {
    var keys = (0, exports.javaScriptAstChildKeys)(node);
    var children = [];
    for (var _i = 0, keys_1 = keys; _i < keys_1.length; _i++) {
        var key = keys_1[_i];
        var value = Reflect.get(node, key);
        if (t.isNode(value)) {
            children.push(value);
            continue;
        }
        if (!Array.isArray(value))
            continue;
        for (var _a = 0, value_1 = value; _a < value_1.length; _a++) {
            var item = value_1[_a];
            if (t.isNode(item))
                children.push(item);
        }
    }
    return children;
};
exports.childNodes = childNodes;
/** Child-bearing fields; shared by traversal and structural AST comparison. */
var javaScriptAstChildKeys = function (node) { var _a; return (_a = t.VISITOR_KEYS[node.type]) !== null && _a !== void 0 ? _a : []; };
exports.javaScriptAstChildKeys = javaScriptAstChildKeys;
