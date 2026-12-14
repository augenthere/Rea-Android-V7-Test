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
exports.semanticEscapeFollowsCapture = exports.semanticBindingPrecedesCapture = exports.semanticCapturePosition = exports.semanticBindingAtRead = exports.semanticMutationInitializers = exports.semanticEffectTiming = exports.semanticEffectFollowsReference = exports.semanticTopLevelEffectFollowsCapture = void 0;
var t = require("@babel/types");
var javascriptSemanticEvaluationOrder_js_1 = require("./javascriptSemanticEvaluationOrder.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var initializerPositionCaches = new WeakMap();
var initializerPositionCache = function (parents) {
    var cached = initializerPositionCaches.get(parents);
    if (cached !== undefined)
        return cached;
    var created = {
        direct: new WeakMap(),
        mutation: new WeakMap(),
        reference: new WeakMap(),
        read: new WeakMap(),
        evaluationChildren: new WeakMap(),
        expressionAncestry: undefined,
    };
    initializerPositionCaches.set(parents, created);
    return created;
};
var statementPosition = function (statement, parents, declarator) {
    var parent = parents.get(statement);
    if (!t.isProgram(parent) && !t.isBlockStatement(parent))
        return null;
    var index = parent.body.indexOf(statement);
    return index < 0
        ? null
        : {
            body: parent.body,
            index: index,
            declaratorIndex: t.isVariableDeclaration(statement) && declarator !== undefined
                ? statement.declarations.indexOf(declarator)
                : -1,
        };
};
var positionPrecedes = function (left, right) {
    return left.body === right.body &&
        (left.index < right.index ||
            (left.index === right.index &&
                left.declaratorIndex >= 0 &&
                left.declaratorIndex < right.declaratorIndex));
};
/** Order effects only in a non-repeating top-level activation. */
var semanticTopLevelEffectFollowsCapture = function (capture, effect, parents) {
    var position = function (node) {
        var selected = null;
        var declarator;
        var child;
        while (node !== undefined) {
            if (t.isFunction(node) || t.isLoop(node))
                return null;
            if ((0, javascriptSemanticEvaluationOrder_js_1.delayedInstanceFieldValue)(node, child))
                return null;
            if (t.isVariableDeclarator(node))
                declarator = node;
            if (t.isStatement(node)) {
                var enclosing = statementPosition(node, parents, declarator);
                if (enclosing !== null)
                    selected = enclosing;
            }
            if (t.isProgram(node))
                return selected;
            child = node;
            node = parents.get(node);
        }
        return null;
    };
    var before = position(capture);
    var after = position(effect);
    if (before === null || after === null)
        return false;
    if (positionPrecedes(before, after))
        return true;
    if (before.body !== after.body ||
        before.index !== after.index ||
        before.declaratorIndex !== after.declaratorIndex)
        return false;
    return expressionEvaluationOrder(capture, effect, parents) === "before";
};
exports.semanticTopLevelEffectFollowsCapture = semanticTopLevelEffectFollowsCapture;
/** Include expression order when a write operation contains the read site. */
var semanticEffectFollowsReference = function (reference, effect, parents) {
    if (reference === effect)
        return false;
    var current = reference;
    var child;
    while (current !== undefined && current !== effect) {
        if (t.isFunction(current))
            break;
        child = current;
        current = parents.get(current);
    }
    var loopInput = (t.isForInStatement(effect) || t.isForOfStatement(effect)) &&
        child === effect.right;
    var once = current;
    child = undefined;
    while (once !== undefined) {
        var initialLoopInput = (t.isForStatement(once) && child === once.init) ||
            ((t.isForInStatement(once) || t.isForOfStatement(once)) &&
                child === once.right) ||
            (once === effect && loopInput);
        if (t.isFunction(once) ||
            (t.isLoop(once) && !initialLoopInput) ||
            (0, javascriptSemanticEvaluationOrder_js_1.delayedInstanceFieldValue)(once, child))
            break;
        child = once;
        once = parents.get(once);
    }
    return ((current === effect &&
        once === undefined &&
        (t.isAssignmentExpression(effect) ||
            t.isUpdateExpression(effect) ||
            t.isVariableDeclarator(effect) ||
            t.isCallExpression(effect) ||
            t.isOptionalCallExpression(effect) ||
            t.isNewExpression(effect))) ||
        (current === effect && once === undefined && loopInput) ||
        (0, exports.semanticTopLevelEffectFollowsCapture)(reference, effect, parents));
};
exports.semanticEffectFollowsReference = semanticEffectFollowsReference;
var semanticEffectTiming = function (site, effect, state) {
    if (effect === undefined)
        return "unknown";
    // Invocation receives arguments after their values have been selected.
    if (site === effect &&
        (t.isCallExpression(site) ||
            t.isOptionalCallExpression(site) ||
            t.isNewExpression(site)))
        return "after";
    var loop = semanticEnclosingIteration(effect, state);
    if (loop !== undefined) {
        var cardinality = (0, javascriptSemanticEvaluationOrder_js_1.semanticIterationCardinality)(loop, state.prototypeEnumerationMayAffect);
        if (cardinality === "empty")
            return "after";
        if (cardinality === "nonempty") {
            var loopParent = state.parentsByNode.get(loop);
            var crossesFunction = function (node) {
                var current = node;
                while (current !== undefined) {
                    if (t.isFunction(current))
                        return true;
                    current = state.parentsByNode.get(current);
                }
                return false;
            };
            if (loopParent === state.program &&
                !crossesFunction(site) &&
                typeof loop.start === "number" &&
                typeof loop.end === "number" &&
                typeof site.start === "number") {
                if (site.start > loop.end)
                    return "before";
                if (site.start < loop.start)
                    return "after";
            }
        }
    }
    if ((0, exports.semanticEffectFollowsReference)(site, effect, state.parentsByNode))
        return "after";
    if ((0, exports.semanticEffectFollowsReference)(effect, site, state.parentsByNode))
        return "before";
    return "unknown";
};
exports.semanticEffectTiming = semanticEffectTiming;
var semanticEnclosingIteration = function (node, state) {
    var current = node;
    while (current !== undefined) {
        if (t.isForInStatement(current) || t.isForOfStatement(current))
            return current;
        if (t.isFunction(current))
            return undefined;
        current = state.parentsByNode.get(current);
    }
    return undefined;
};
/** Memoize descendant paths toward the currently compared source expression. */
var expressionSiblings = function (earlier, later, parents) {
    var cache = initializerPositionCache(parents);
    var context = cache.expressionAncestry;
    if ((context === null || context === void 0 ? void 0 : context.source) !== earlier) {
        var ancestors = new Map();
        var child = void 0;
        for (var node = earlier; node !== undefined; node = parents.get(node)) {
            ancestors.set(node, child);
            child = node;
        }
        context = { source: earlier, ancestors: ancestors, siblings: new WeakMap() };
        cache.expressionAncestry = context;
    }
    var path = [];
    var result = null;
    for (var node = later; node !== undefined; node = parents.get(node)) {
        if (context.ancestors.has(node)) {
            var sourceChild = context.ancestors.get(node);
            var readChild = path.at(-1);
            if (sourceChild !== undefined && readChild !== undefined)
                result = { common: node, earlier: sourceChild, later: readChild };
            break;
        }
        var cached = context.siblings.get(node);
        if (cached !== undefined) {
            result = cached;
            break;
        }
        path.push(node);
    }
    for (var _i = 0, path_1 = path; _i < path_1.length; _i++) {
        var node = path_1[_i];
        context.siblings.set(node, result);
    }
    return result;
};
/** Index existing child arrays once; wide literals/calls need no repeated copies. */
var expressionChildIndices = function (node, parents) {
    var cache = initializerPositionCache(parents).evaluationChildren;
    var cached = cache.get(node);
    if (cached !== undefined)
        return cached;
    var children = (function () {
        if (t.isSequenceExpression(node))
            return node.expressions;
        if (t.isArrayExpression(node))
            return node.elements;
        if (t.isObjectExpression(node))
            return node.properties;
        if (t.isObjectProperty(node))
            return node.computed ? [node.key, node.value] : [node.value];
        if (t.isCallExpression(node) ||
            t.isOptionalCallExpression(node) ||
            t.isNewExpression(node))
            return node.arguments;
        if (t.isBinaryExpression(node) || t.isLogicalExpression(node))
            return [node.left, node.right];
        if (t.isConditionalExpression(node))
            return [node.test];
        return null;
    })();
    if (children === null) {
        cache.set(node, null);
        return null;
    }
    var indices = new Map();
    var index = 0;
    if (t.isCallExpression(node) ||
        t.isOptionalCallExpression(node) ||
        t.isNewExpression(node))
        indices.set(node.callee, index++);
    for (var _i = 0, children_1 = children; _i < children_1.length; _i++) {
        var child = children_1[_i];
        if (child !== null)
            indices.set(child, index);
        index++;
    }
    cache.set(node, indices);
    return indices;
};
/** Unproved ordering stays distinct from proof that a write follows the read. */
var expressionEvaluationOrder = function (earlier, later, parents) {
    if (later === undefined)
        return "unresolved";
    var siblings = expressionSiblings(earlier, later, parents);
    if (siblings === null)
        return "unresolved";
    var children = expressionChildIndices(siblings.common, parents);
    var earlierIndex = children === null || children === void 0 ? void 0 : children.get(siblings.earlier);
    var laterIndex = children === null || children === void 0 ? void 0 : children.get(siblings.later);
    if (earlierIndex === undefined ||
        laterIndex === undefined ||
        earlierIndex === laterIndex)
        return "unresolved";
    return earlierIndex < laterIndex ? "before" : "after";
};
var computeDirectInitializerPosition = function (node, parents) {
    if ((t.isAssignmentExpression(node) &&
        t.isIdentifier((0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.left).node)) ||
        t.isUpdateExpression(node))
        return directMutationPosition(node, parents);
    var parent = parents.get(node);
    if (t.isVariableDeclarator(parent) && parent.init === node) {
        var declaration = parents.get(parent);
        return t.isVariableDeclaration(declaration)
            ? statementPosition(declaration, parents, parent)
            : null;
    }
    if (t.isAssignmentExpression(parent) &&
        parent.right === node &&
        t.isIdentifier(parent.left)) {
        return directMutationPosition(parent, parents);
    }
    return null;
};
var directInitializerPosition = function (node, parents) {
    var cache = initializerPositionCache(parents);
    var cached = cache.direct.get(node);
    if (cached !== undefined)
        return cached;
    var computed = computeDirectInitializerPosition(node, parents);
    cache.direct.set(node, computed);
    return computed;
};
var computeDirectMutationPosition = function (node, parents) {
    if (t.isForOfStatement(node))
        return statementPosition(node, parents);
    if (t.isVariableDeclarator(node)) {
        var declaration = parents.get(node);
        return t.isVariableDeclaration(declaration)
            ? statementPosition(declaration, parents, node)
            : null;
    }
    if (t.isSpreadElement(node)) {
        var array = parents.get(node);
        return t.isArrayExpression(array)
            ? (0, exports.semanticCapturePosition)(array, parents)
            : null;
    }
    if (!t.isAssignmentExpression(node) &&
        !t.isUpdateExpression(node) &&
        !t.isUnaryExpression(node, { operator: "delete" }) &&
        !t.isCallExpression(node) &&
        !t.isOptionalCallExpression(node) &&
        !t.isNewExpression(node) &&
        !t.isTaggedTemplateExpression(node))
        return null;
    var current = node;
    while (true) {
        var parent_1 = parents.get(current);
        if (parent_1 === undefined ||
            t.isFunction(parent_1) ||
            (0, javascriptSemanticEvaluationOrder_js_1.semanticBranchMayBeSkipped)(parent_1, current))
            return null;
        if (t.isStatement(parent_1))
            return statementPosition(parent_1, parents);
        if (t.isVariableDeclarator(parent_1)) {
            var declaration = parents.get(parent_1);
            return t.isVariableDeclaration(declaration)
                ? statementPosition(declaration, parents, parent_1)
                : null;
        }
        current = parent_1;
    }
};
var directMutationPosition = function (node, parents) {
    var cache = initializerPositionCache(parents);
    var cached = cache.mutation.get(node);
    if (cached !== undefined)
        return cached;
    var computed = computeDirectMutationPosition(node, parents);
    cache.mutation.set(node, computed);
    return computed;
};
var computeReferenceInitializerPosition = function (node, parents) {
    // Defaults live inside the declaration pattern rather than its initializer.
    var current = node;
    while (true) {
        var direct = directInitializerPosition(current, parents);
        if (direct !== null)
            return direct;
        var parent_2 = parents.get(current);
        if (t.isFunction(parent_2))
            return t.isBlockStatement(parent_2.body)
                ? { body: parent_2.body.body, index: -1, declaratorIndex: -1 }
                : null;
        if (parent_2 === undefined ||
            t.isStatement(parent_2) ||
            (0, javascriptSemanticEvaluationOrder_js_1.delayedInstanceFieldValue)(parent_2, current))
            return null;
        if (t.isVariableDeclarator(parent_2)) {
            var declaration = parents.get(parent_2);
            return t.isVariableDeclaration(declaration)
                ? statementPosition(declaration, parents, parent_2)
                : null;
        }
        current = parent_2;
    }
};
var referenceInitializerPosition = function (node, parents) {
    var cache = initializerPositionCache(parents);
    var cached = cache.reference.get(node);
    if (cached !== undefined)
        return cached;
    var computed = computeReferenceInitializerPosition(node, parents);
    cache.reference.set(node, computed);
    return computed;
};
/** Parameter-to-body copies and ordinary expressions share one position owner. */
var initializerPosition = function (initializer, parents, reference) {
    if (reference === void 0) { reference = false; }
    if (initializer.entryBody !== undefined)
        return { body: initializer.entryBody.body, index: -1, declaratorIndex: -1 };
    return reference
        ? referenceInitializerPosition(initializer.node, parents)
        : directInitializerPosition(initializer.node, parents);
};
/** Resolve origins at their use or capture, never at a later transitive effect. */
var semanticMutationInitializers = function (binding, mutation, parents) {
    var _a;
    var mutationPosition = (_a = directMutationPosition(mutation, parents)) !== null && _a !== void 0 ? _a : referenceInitializerPosition(mutation, parents);
    if (mutationPosition === null)
        return binding;
    var origins = __spreadArray(__spreadArray([], binding.initializers.map(function (initializer) { return ({
        initializer: initializer,
        position: initializerPosition(initializer, parents),
    }); }), true), binding.referenceInitializers.map(function (initializer) { return ({
        initializer: initializer,
        position: initializerPosition(initializer, parents, true),
    }); }), true);
    if (origins.some(function (_a) {
        var position = _a.position;
        return position === null || !positionPrecedes(position, mutationPosition);
    }))
        return binding;
    var _b = retainedInitializerOrigins(origins, binding, parents), retained = _b.retained, replacesEntry = _b.replacesEntry;
    return {
        // A proven earlier assignment replaces even an import-equals value. A
        // capture before or inside an uncertain assignment retains the full binding.
        directOrigins: replacesEntry ? [] : binding.directOrigins,
        initializers: binding.initializers.filter(function (initializer) {
            return retained.has(initializer);
        }),
        referenceInitializers: binding.referenceInitializers.filter(function (initializer) {
            return retained.has(initializer);
        }),
    };
};
exports.semanticMutationInitializers = semanticMutationInitializers;
/** Reuse immutable ancestry facts across reads nested in the same expression. */
var bindingReadPosition = function (read, parents) {
    var cache = initializerPositionCache(parents).read;
    var path = [];
    var current = read;
    var result;
    while (true) {
        var cached = cache.get(current);
        if (cached !== undefined) {
            result = cached;
            break;
        }
        path.push(current);
        var parent_3 = parents.get(current);
        if (t.isLoop(parent_3)) {
            result = { position: null, repeating: true };
            break;
        }
        if (parent_3 === undefined ||
            t.isFunction(parent_3) ||
            (0, javascriptSemanticEvaluationOrder_js_1.delayedInstanceFieldValue)(parent_3, current)) {
            result = { position: null, repeating: false };
            break;
        }
        current = parent_3;
    }
    for (var index = path.length - 1; index >= 0; index--) {
        var node = path[index];
        if (node === undefined)
            continue;
        var parent_4 = parents.get(node);
        var position = null;
        if (t.isVariableDeclarator(parent_4)) {
            var declaration = parents.get(parent_4);
            if (t.isVariableDeclaration(declaration))
                position = statementPosition(declaration, parents, parent_4);
        }
        else if (t.isStatement(parent_4) &&
            !t.isLoop(parent_4) &&
            !t.isFunction(parent_4))
            position = statementPosition(parent_4, parents);
        if (position !== null && position !== result.position)
            result = __assign(__assign({}, result), { position: position });
        cache.set(node, result);
    }
    return result;
};
var semanticBindingAtRead = function (binding, read, parents) {
    if (binding.initializers.length === 0 &&
        binding.referenceInitializers.length === 0)
        return { status: "ordered", binding: binding, hasDefiniteInitializer: false };
    var initializer = binding.initializers[0];
    var reference = binding.referenceInitializers[0];
    var origin = initializer !== null && initializer !== void 0 ? initializer : reference;
    var sourcePosition = initializer === undefined
        ? reference === undefined
            ? null
            : initializerPosition(reference, parents, true)
        : initializerPosition(initializer, parents);
    var _a = bindingReadPosition(read, parents), position = _a.position, repeating = _a.repeating;
    // Coverage and latest-value selection are independent. A preceding write
    // can cover entry even when another write's order remains unknown.
    var hasDefiniteInitializer = position !== null &&
        binding.initializers.some(function (initializer) {
            var source = initializerPosition(initializer, parents);
            return (source !== null &&
                positionPrecedes(source, position) &&
                !initializerMayRetainEntry(initializer, binding, parents));
        });
    if (!repeating &&
        origin !== undefined &&
        binding.initializers.length + binding.referenceInitializers.length === 1 &&
        sourcePosition !== null &&
        position !== null &&
        positionPrecedes(sourcePosition, position))
        return {
            status: "ordered",
            binding: binding,
            hasDefiniteInitializer: hasDefiniteInitializer,
        };
    var uncertainOrder = repeating ||
        sourcePosition === null ||
        position === null ||
        sourcePosition.body !== position.body;
    if (uncertainOrder)
        return { status: "unresolved", binding: binding, hasDefiniteInitializer: hasDefiniteInitializer };
    var selected = selectInitializers(binding, position, read, parents);
    if (selected === undefined)
        return { status: "unresolved", binding: binding, hasDefiniteInitializer: hasDefiniteInitializer };
    if (selected.binding === binding)
        return {
            status: "ordered",
            binding: binding,
            hasDefiniteInitializer: hasDefiniteInitializer || selected.hasDefiniteInitializer,
        };
    return {
        status: "ordered",
        hasDefiniteInitializer: hasDefiniteInitializer || selected.hasDefiniteInitializer,
        binding: __assign(__assign(__assign({}, binding), selected.binding), { 
            // Later assignment definitions do not describe the value captured here.
            definitions: binding.definitions.filter(function (_a) {
                var kind = _a.kind;
                return kind !== "assignment";
            }) }),
    };
};
exports.semanticBindingAtRead = semanticBindingAtRead;
var selectInitializers = function (binding, position, read, parents) {
    if (position === null)
        return undefined;
    var origins = __spreadArray(__spreadArray([], binding.initializers.map(function (initializer) { return ({
        initializer: initializer,
        position: initializerPosition(initializer, parents),
    }); }), true), binding.referenceInitializers.map(function (initializer) { return ({
        initializer: initializer,
        position: initializerPosition(initializer, parents, true),
    }); }), true);
    var preceding = [];
    for (var _i = 0, origins_1 = origins; _i < origins_1.length; _i++) {
        var origin_1 = origins_1[_i];
        var source = origin_1.position;
        if (source === null || source.body !== position.body)
            return undefined;
        if (positionPrecedes(source, position))
            preceding.push(origin_1);
        else if (!positionPrecedes(position, source)) {
            if (source.index !== position.index ||
                source.declaratorIndex !== position.declaratorIndex)
                return undefined;
            var order = expressionEvaluationOrder(origin_1.initializer.node, read, parents);
            // Failure to prove precedence is not proof that the write happens later.
            if (order === "unresolved")
                return undefined;
            if (order === "before")
                preceding.push(origin_1);
        }
    }
    var _a = retainedInitializerOrigins(preceding, binding, parents), retained = _a.retained, replacesEntry = _a.replacesEntry;
    // Preserve the owner's identity when selection removes no facts. Consumers
    // can then reuse the binding's dependency-aware provenance memo rather than
    // treating every equivalent read as a new temporal snapshot.
    if (binding.initializers.every(function (initializer) { return retained.has(initializer); }) &&
        binding.referenceInitializers.every(function (initializer) {
            return retained.has(initializer);
        }))
        return { binding: binding, hasDefiniteInitializer: replacesEntry };
    return {
        hasDefiniteInitializer: replacesEntry,
        binding: {
            initializers: binding.initializers.filter(function (initializer) {
                return retained.has(initializer);
            }),
            referenceInitializers: binding.referenceInitializers.filter(function (initializer) { return retained.has(initializer); }),
        },
    };
};
/** Logical writes may keep prior aliases. An RHS fact alone does not prove an
 * empty local: the complete binding must exclude incoming/default/other writes.
 */
var initializerMayRetainEntry = function (initializer, binding, parents) {
    var node = initializer.node, parent = parents.get(node);
    var assignment = t.isAssignmentExpression(node)
        ? node
        : t.isAssignmentExpression(parent) && parent.right === node
            ? parent
            : undefined;
    if (assignment === undefined ||
        !["&&=", "||=", "??="].includes(assignment.operator))
        return false;
    var emptyLocal = node === assignment.right &&
        binding.kind === "variable" &&
        !binding.runtimeImport &&
        binding.initializers.length === 1 &&
        binding.initializers[0] === initializer &&
        binding.referenceInitializers.length === 0 &&
        binding.directOrigins.length === 0 &&
        binding.definitions.some(function (_a) {
            var kind = _a.kind;
            return kind === "variable";
        }) &&
        binding.definitions.every(function (_a) {
            var kind = _a.kind;
            return kind === "variable" || kind === "assignment";
        });
    return !emptyLocal;
};
/** Certain writes replace prior origins; short-circuit writes retain both. */
var retainedInitializerOrigins = function (origins, binding, parents) {
    var latest = origins.reduce(function (latest, _a) {
        var initializer = _a.initializer, position = _a.position;
        return position !== null &&
            !initializerMayRetainEntry(initializer, binding, parents) &&
            (latest === null || positionPrecedes(latest, position))
            ? position
            : latest;
    }, null);
    return {
        replacesEntry: latest !== null,
        retained: new Set(origins
            .filter(function (_a) {
            var position = _a.position;
            return latest === null ||
                ((position === null || position === void 0 ? void 0 : position.index) === latest.index &&
                    (position === null || position === void 0 ? void 0 : position.declaratorIndex) === latest.declaratorIndex) ||
                (position !== null && positionPrecedes(latest, position));
        })
            .map(function (_a) {
            var initializer = _a.initializer;
            return initializer;
        })),
    };
};
/** Locate a capture only in an unconditional declaration or literal initializer. */
var semanticCapturePosition = function (node, parents) {
    var current = node;
    while (true) {
        var direct = directInitializerPosition(current, parents);
        if (direct !== null)
            return direct;
        var parent_5 = parents.get(current);
        if (t.isObjectProperty(parent_5) &&
            parent_5.value === current &&
            (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(parent_5.key, parent_5.computed) !== null)
            current = parent_5;
        else if (t.isObjectExpression(parent_5) || t.isArrayExpression(parent_5))
            current = parent_5;
        else
            return null;
    }
};
exports.semanticCapturePosition = semanticCapturePosition;
/** Intermediate values must themselves have been initialized before capture. */
var semanticBindingPrecedesCapture = function (binding, capture, parents) {
    var initializer = binding.initializers[0];
    if (binding.initializers.length !== 1 || initializer === undefined)
        return false;
    var sourcePosition = initializerPosition(initializer, parents);
    var capturePosition = (0, exports.semanticCapturePosition)(capture, parents);
    return (sourcePosition !== null &&
        capturePosition !== null &&
        positionPrecedes(sourcePosition, capturePosition));
};
exports.semanticBindingPrecedesCapture = semanticBindingPrecedesCapture;
/** Ignore later escapes only while reading earlier references in one activation. */
var semanticEscapeFollowsCapture = function (binding, capture, escape, parents) {
    var initializer = binding.initializers[0];
    if (escape === undefined ||
        initializer === undefined ||
        !(0, exports.semanticBindingPrecedesCapture)(binding, capture, parents))
        return false;
    // A literal allocates here. Aliases are evaluated at the same capture point,
    // so an outer/persistent origin still receives all of its own escape effects.
    var origin = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(initializer.node).node;
    if (!t.isObjectExpression(origin) &&
        !t.isArrayExpression(origin) &&
        !t.isIdentifier(origin) &&
        !t.isMemberExpression(origin) &&
        !t.isOptionalMemberExpression(origin))
        return false;
    var capturePosition = (0, exports.semanticCapturePosition)(capture, parents);
    var escapePosition = directMutationPosition(escape, parents);
    return (capturePosition !== null &&
        escapePosition !== null &&
        positionPrecedes(capturePosition, escapePosition));
};
exports.semanticEscapeFollowsCapture = semanticEscapeFollowsCapture;
