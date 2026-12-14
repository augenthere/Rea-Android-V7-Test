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
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateSemanticProvenanceAtRead = exports.evaluateSemanticProvenance = exports.evaluateSemanticExpression = exports.evaluateSemanticBinding = exports.clearSemanticValueCaches = void 0;
var t = require("@babel/types");
var javascriptSemanticDependencies_js_1 = require("./javascriptSemanticDependencies.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptSemanticSlots_js_1 = require("./javascriptSemanticSlots.js");
var javascriptSemanticMutationValues_js_1 = require("./javascriptSemanticMutationValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticRequireOrigin_js_1 = require("./javascriptSemanticRequireOrigin.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticProvenance_js_1 = require("./javascriptSemanticProvenance.js");
var javascriptSemanticPrimitives_js_1 = require("./javascriptSemanticPrimitives.js");
var javascriptSemanticResourceLimits_js_1 = require("./javascriptSemanticResourceLimits.js");
// Indexing owns stable binding identities; effects invalidate values, not this
// identity-only layout. No query result or dependency closure is retained here.
var dependencyProofsByState = new WeakMap();
var createEvaluationMemo = function (state) {
    var dependencies = dependencyProofsByState.get(state);
    if (dependencies === undefined) {
        dependencies = new javascriptSemanticDependencies_js_1.SemanticDependencyProofs(state.bindingsById.keys());
        dependencyProofsByState.set(state, dependencies);
    }
    return { provenance: new Map(), dependencyFrames: [], dependencies: dependencies };
};
var CALLER_INDEPENDENT = Number.POSITIVE_INFINITY;
var EVERY_CALLER = -1;
var callerIndependentBindingValuesByState = new WeakMap();
var primitiveBindingValuesByState = new WeakMap();
var primitiveExpressionValuesByState = new WeakMap();
var capturedBindingValuesByState = new WeakMap();
/** Discard every state-owned value derived before the effects boundary changed. */
var clearSemanticValueCaches = function (state) {
    primitiveBindingValuesByState.delete(state);
    capturedBindingValuesByState.delete(state);
    primitiveExpressionValuesByState.delete(state);
    callerIndependentBindingValuesByState.delete(state);
};
exports.clearSemanticValueCaches = clearSemanticValueCaches;
var callerIndependentBindingValuesFor = function (state) {
    var existing = callerIndependentBindingValuesByState.get(state);
    if (existing !== undefined)
        return existing;
    var values = new Map();
    callerIndependentBindingValuesByState.set(state, values);
    return values;
};
var primitiveBindingValuesFor = function (state) {
    var existing = primitiveBindingValuesByState.get(state);
    if (existing !== undefined)
        return existing;
    var values = new Map();
    primitiveBindingValuesByState.set(state, values);
    return values;
};
// Cap expression recursion independently from graph nodes and primitive unions.
var isSemanticResourceLimit = function (value) {
    return value.status === "unknown" && value.resourceLimit !== undefined;
};
/** Evaluate one binding in the bounded constant-value lattice. */
var evaluateSemanticBinding = function (binding, state) {
    return evaluateBinding(binding, {
        state: state,
        bindings: new Map(),
        expressionDepth: 0,
        primitiveBindingValues: primitiveBindingValuesFor(state),
        dependence: { lowest: CALLER_INDEPENDENT },
        memo: createEvaluationMemo(state),
    });
};
exports.evaluateSemanticBinding = evaluateSemanticBinding;
/** Evaluate an inert expression, optionally at an earlier reference capture. */
var evaluateSemanticExpression = function (node, state, capturePoint) {
    var _a;
    var context = {
        state: state,
        bindings: new Map(),
        expressionDepth: 0,
        primitiveBindingValues: primitiveBindingValuesFor(state),
        dependence: { lowest: CALLER_INDEPENDENT },
        memo: createEvaluationMemo(state),
    };
    return evaluateExpression(node, capturePoint === undefined
        ? context
        : ((_a = captureContextAt(capturePoint, context)) !== null && _a !== void 0 ? _a : context));
};
exports.evaluateSemanticExpression = evaluateSemanticExpression;
/** Follow module provenance through destructuring, members, and aliases. */
var evaluateSemanticProvenance = function (binding, state) {
    return provenanceForBinding(binding, {
        state: state,
        bindings: new Map(),
        expressionDepth: 0,
        primitiveBindingValues: primitiveBindingValuesFor(state),
        dependence: { lowest: CALLER_INDEPENDENT },
        memo: createEvaluationMemo(state),
    });
};
exports.evaluateSemanticProvenance = evaluateSemanticProvenance;
/** Follow a namespace binding as it was read at a specific source position. */
var evaluateSemanticProvenanceAtRead = function (binding, read, state) {
    return provenanceForBindingAtRead(binding, read, {
        state: state,
        bindings: new Map(),
        expressionDepth: 0,
        primitiveBindingValues: primitiveBindingValuesFor(state),
        dependence: { lowest: CALLER_INDEPENDENT },
        memo: createEvaluationMemo(state),
    });
};
exports.evaluateSemanticProvenanceAtRead = evaluateSemanticProvenanceAtRead;
var readMemoizedEvaluation = function (entry, context) {
    if (entry === undefined ||
        context.memo.dependencies.intersects(entry.dependencies, context.bindings))
        return undefined;
    retainDependencyProof(entry.dependencies, context);
    return entry.value;
};
var retainDependencyProof = function (proof, context) {
    var parent = context.memo.dependencyFrames.at(-1);
    if (parent !== undefined)
        parent.proof = context.memo.dependencies.union(parent.proof, proof);
};
var recordBindingDependency = function (binding, context) {
    return retainDependencyProof(context.memo.dependencies.binding(binding.bindingId), context);
};
var collectEvaluationDependencies = function (binding, context, evaluate) {
    var frame = { proof: context.memo.dependencies.binding(binding.bindingId) };
    context.memo.dependencyFrames.push(frame);
    try {
        return { value: evaluate(), dependencies: frame.proof };
    }
    finally {
        context.memo.dependencyFrames.pop();
        retainDependencyProof(frame.proof, context);
    }
};
/**
 * A value snapshot consumes its sole initializer plus its source binding's
 * effects. Key the parsed initializer fact (including projection), binding ID
 * and capture point, rather than an ephemeral snapshot object or the whole ID.
 * Query ownership prevents reuse across effect changes. Exact expression-depth
 * keys also bound failed speculative evaluations without skipping their budget.
 */
var readSnapshotValuesFor = function (binding, context) {
    var _a, _b;
    var _c, _d;
    var initializer = binding.initializers[0];
    if (binding.initializers.length !== 1 || initializer === undefined)
        return undefined;
    var values;
    if (context.capturePoint === undefined)
        values = (_a = (_c = context.memo).snapshotValues) !== null && _a !== void 0 ? _a : (_c.snapshotValues = new WeakMap());
    else {
        var captures = ((_b = (_d = context.memo).capturedSnapshotValues) !== null && _b !== void 0 ? _b : (_d.capturedSnapshotValues = new WeakMap()));
        var captured = captures.get(context.capturePoint);
        if (captured === undefined) {
            captured = new WeakMap();
            captures.set(context.capturePoint, captured);
        }
        values = captured;
    }
    var entries = values.get(initializer);
    if (entries === undefined) {
        entries = new Map();
        values.set(initializer, entries);
    }
    var depths = entries.get(binding.bindingId);
    if (depths === undefined) {
        depths = new Map();
        entries.set(binding.bindingId, depths);
    }
    return depths;
};
var evaluateBinding = function (binding, context, 
// Temporal read facts use a query-owned cache separate from whole bindings.
wholeBinding) {
    if (wholeBinding === void 0) { wholeBinding = true; }
    recordBindingDependency(binding, context);
    var cycleHead = context.bindings.get(binding.bindingId);
    if (cycleHead !== undefined) {
        context.dependence.lowest = Math.min(context.dependence.lowest, cycleHead);
        return { status: "cycle", reason: "Alias cycle at ".concat(binding.name, ".") };
    }
    if (wholeBinding &&
        context.capturePoint !== undefined &&
        !(0, javascriptSemanticMutationInitializers_js_1.semanticBindingPrecedesCapture)(binding, context.capturePoint, context.state.parentsByNode)) {
        var _capturePoint = context.capturePoint, liveContext = __rest(context, ["capturePoint"]);
        return evaluateBinding(binding, __assign(__assign({}, liveContext), { primitiveBindingValues: primitiveBindingValuesFor(context.state) }));
    }
    var cached = wholeBinding
        ? context.primitiveBindingValues.get(binding.bindingId)
        : undefined;
    if (cached !== undefined)
        return cached;
    // Each closure that aliases an outer binding evaluates it both live and at
    // its capture point, so re-deriving it doubles the work at every level of
    // nesting. A deeper reader derives it again: the retained value would carry
    // more nesting than the remaining depth budget allows it to observe.
    var snapshots = wholeBinding
        ? undefined
        : readSnapshotValuesFor(binding, context);
    var snapshot = snapshots === null || snapshots === void 0 ? void 0 : snapshots.get(context.expressionDepth);
    var snapshotValue = readMemoizedEvaluation(snapshot, context);
    if (snapshotValue !== undefined) {
        // A result limited by this budget must not become caller-independent when
        // reused inside another binding evaluated at the same remaining depth.
        if ((snapshot === null || snapshot === void 0 ? void 0 : snapshot.depthDependent) === true)
            context.dependence.lowest = EVERY_CALLER;
        return snapshotValue;
    }
    var independent = wholeBinding && context.capturePoint === undefined
        ? callerIndependentBindingValuesFor(context.state)
        : undefined;
    var retained = independent === null || independent === void 0 ? void 0 : independent.get(binding.bindingId);
    if (retained !== undefined &&
        context.expressionDepth <= retained.expressionDepth) {
        var reusable = readMemoizedEvaluation(retained, context);
        if (reusable !== undefined)
            return reusable;
    }
    if (binding.initializers.length === 0)
        return {
            status: "unknown",
            reason: wholeBinding
                ? "Binding ".concat(binding.name, " has no constant initializer.")
                : "Binding ".concat(binding.name, " has no proven initializer at this read."),
        };
    if (binding.initializers.some(function (_a) {
        var node = _a.node;
        return t.isUpdateExpression(node) ||
            (t.isAssignmentExpression(node) &&
                node.operator !== "=" &&
                node.operator !== "&&=" &&
                node.operator !== "||=" &&
                node.operator !== "??=");
    }))
        return {
            status: "unknown",
            reason: "Binding ".concat(binding.name, " has a compound or update write."),
        };
    if (binding.initializers.length > 1)
        return {
            status: "ambiguous",
            reason: "Binding ".concat(binding.name, " has multiple possible assignments."),
        };
    var initializer = binding.initializers[0];
    if (initializer === undefined)
        return { status: "unknown", reason: "Missing binding initializer." };
    if (context.state.conditionallySkippedExpressions.has(initializer.node))
        return {
            status: "unknown",
            reason: "Binding ".concat(binding.name, " may remain uninitialized."),
        };
    var position = context.bindings.size;
    var callerDependence = context.dependence.lowest;
    context.dependence.lowest = CALLER_INDEPENDENT;
    context.bindings.set(binding.bindingId, position);
    var value;
    var callerIndependent = false;
    var depthDependent = false;
    var evaluated;
    try {
        evaluated = collectEvaluationDependencies(binding, context, function () {
            var nested = nestedContext(context);
            var value = projectValue(evaluateExpression(initializer.node, nested), initializer.projection);
            if (canCapturePrimitive(value)) {
                var captureContext = primitiveCaptureContext(initializer.node, nested);
                if (captureContext !== undefined) {
                    var captured = projectValue(evaluateExpression(initializer.node, captureContext), initializer.projection);
                    if (isPrimitive(captured))
                        value = captured;
                }
            }
            return value;
        });
        value = evaluated.value;
        // A cycle among bindings this one reads is part of its value. A cycle
        // through this binding is cut elsewhere when a caller holds another member.
        callerIndependent = context.dependence.lowest > position;
        depthDependent = context.dependence.lowest === EVERY_CALLER;
    }
    finally {
        context.bindings.delete(binding.bindingId);
        context.dependence.lowest = callerIndependent
            ? callerDependence
            : Math.min(callerDependence, context.dependence.lowest);
    }
    var projected = (0, javascriptSemanticMutationValues_js_1.invalidateSemanticMutationPaths)(value, binding.memberWrites.map(function (_a) {
        var path = _a.path;
        return path;
    }));
    for (var _i = 0, _a = binding.escapedPaths; _i < _a.length; _i++) {
        var escape_1 = _a[_i];
        // Escapes only invalidate object references; other lattice values survive.
        if (projected.status !== "object" && projected.status !== "array")
            break;
        if (context.capturePoint !== undefined &&
            (0, javascriptSemanticMutationInitializers_js_1.semanticEscapeFollowsCapture)(binding, context.capturePoint, escape_1.node, context.state.parentsByNode))
            continue;
        projected = (0, javascriptSemanticMutationValues_js_1.invalidateSemanticEscapedPath)(projected, escape_1.path);
    }
    if (callerIndependent &&
        independent !== undefined &&
        (retained === undefined ||
            retained.expressionDepth < context.expressionDepth))
        independent.set(binding.bindingId, {
            value: projected,
            dependencies: evaluated.dependencies,
            expressionDepth: context.expressionDepth,
        });
    // A cycle through an active caller is not reusable. Depth-dependent partial
    // values are reusable at this exact budget, with their dependence preserved.
    if (snapshots !== undefined &&
        (callerIndependent || depthDependent) &&
        !context.memo.dependencies.intersects(evaluated.dependencies, context.bindings))
        snapshots.set(context.expressionDepth, {
            value: projected,
            dependencies: evaluated.dependencies,
            depthDependent: depthDependent,
        });
    // Point-local memoization also bounds failed speculative captures. Only a
    // primitive result is allowed back into ordinary value evaluation.
    if (wholeBinding &&
        (context.capturePoint !== undefined ||
            projected.status === "literal" ||
            projected.status === "union" ||
            (isSemanticResourceLimit(projected) &&
                (projected.resourceLimit === "primitive-bytes" ||
                    projected.resourceLimit === "primitive-candidates"))))
        context.primitiveBindingValues.set(binding.bindingId, projected);
    return projected;
};
var evaluateExpression = function (node, context) {
    var value = evaluateExpressionValue(node, context);
    (0, javascriptSemanticState_js_1.recordSemanticValueLimit)(context.state, value);
    return value;
};
var evaluateExpressionValue = function (node, context) {
    var _a;
    if (context.expressionDepth > javascriptSemanticResourceLimits_js_1.SEMANTIC_EXPRESSION_DEPTH_LIMIT) {
        context.dependence.lowest = EVERY_CALLER;
        return (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitUnknown)("expression-depth");
    }
    var unwrapped = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node);
    if (unwrapped.depth > 0) {
        if (context.expressionDepth + unwrapped.depth >
            javascriptSemanticResourceLimits_js_1.SEMANTIC_EXPRESSION_DEPTH_LIMIT) {
            context.dependence.lowest = EVERY_CALLER;
            return (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitUnknown)("expression-depth");
        }
        return evaluateExpression(unwrapped.node, __assign(__assign({}, context), { expressionDepth: context.expressionDepth + unwrapped.depth }));
    }
    var literal = (0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(node);
    if (literal.found)
        return (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveSet)([literal.value]);
    if (t.isIdentifier(node)) {
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(context.state, node, node.name);
        if (binding === undefined)
            return { status: "unknown", reason: "Unbound identifier ".concat(node.name, ".") };
        var read = binding.mutable &&
            binding.definitions.some(function (_a) {
                var kind = _a.kind;
                return kind === "assignment";
            })
            ? (0, javascriptSemanticMutationInitializers_js_1.semanticBindingAtRead)(binding, node, context.state.parentsByNode)
            : undefined;
        if ((read === null || read === void 0 ? void 0 : read.status) === "unresolved") {
            var value = evaluateBinding(binding, nestedContext(context));
            if (value.status === "unknown" ||
                value.status === "ambiguous" ||
                value.status === "cycle")
                return value;
            return {
                status: "unknown",
                reason: "Binding ".concat(binding.name, " has unresolved ordering at this read."),
            };
        }
        var atRead = (_a = read === null || read === void 0 ? void 0 : read.binding) !== null && _a !== void 0 ? _a : binding;
        return evaluateBinding(atRead, nestedContext(context), atRead === binding);
    }
    if (t.isTemplateLiteral(node))
        return evaluateTemplate(node, context);
    if (t.isConditionalExpression(node))
        return mergeValues([
            evaluateExpression(node.consequent, nestedContext(context)),
            evaluateExpression(node.alternate, nestedContext(context)),
        ]);
    if (t.isLogicalExpression(node))
        return mergeValues([
            evaluateExpression(node.left, nestedContext(context)),
            evaluateExpression(node.right, nestedContext(context)),
        ]);
    if (t.isObjectExpression(node))
        return evaluateObject(node, context);
    if (t.isArrayExpression(node))
        return evaluateArray(node, context);
    if (t.isMemberExpression(node) || t.isOptionalMemberExpression(node))
        return evaluateMember(node, context);
    if (t.isBinaryExpression(node, { operator: "+" }))
        return evaluateAddition(node, context);
    if (t.isUnaryExpression(node))
        return evaluateUnary(node, context);
    return { status: "unknown", reason: "Unsupported ".concat(node.type, " value.") };
};
var evaluateTemplate = function (node, context) {
    var candidates = [""];
    var _loop_1 = function (index) {
        var quasi = node.quasis[index];
        var text = quasi === null || quasi === void 0 ? void 0 : quasi.value.cooked;
        if (text === undefined || text === null)
            return { value: {
                    status: "unknown",
                    reason: "Template text has no cooked representation.",
                } };
        if ((0, javascriptSemanticResourceLimits_js_1.exceedsSemanticTemplateByteBudget)(candidates, [text]))
            return { value: (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitUnknown)("primitive-bytes") };
        candidates = candidates.map(function (prefix) { return "".concat(prefix).concat(text); });
        var expression = node.expressions[index];
        if (expression === undefined)
            return "continue";
        var evaluated = evaluateExpression(expression, nestedContext(context));
        var values = (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveCandidates)(evaluated);
        if (values === null) {
            if (isSemanticResourceLimit(evaluated))
                return { value: evaluated };
            return { value: {
                    status: "unknown",
                    reason: "Template expression is not a bounded primitive.",
                } };
        }
        if (candidates.length > javascriptSemanticResourceLimits_js_1.SEMANTIC_PRIMITIVE_CANDIDATE_LIMIT / values.length)
            return { value: (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitUnknown)("primitive-candidates") };
        var suffixes = values.map(function (value) { return String(value); });
        if ((0, javascriptSemanticResourceLimits_js_1.exceedsSemanticTemplateByteBudget)(candidates, suffixes))
            return { value: (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitUnknown)("primitive-bytes") };
        candidates = candidates.flatMap(function (prefix) {
            return suffixes.map(function (suffix) { return "".concat(prefix).concat(suffix); });
        });
    };
    for (var index = 0; index < node.quasis.length; index += 1) {
        var state_1 = _loop_1(index);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveSet)(candidates);
};
var evaluateObject = function (node, context) {
    var propertiesByName = new Map();
    var unknownProperties = false;
    var omittedProperties = 0;
    var invalidateEarlierProperties = function () {
        for (var _i = 0, propertiesByName_1 = propertiesByName; _i < propertiesByName_1.length; _i++) {
            var name_1 = propertiesByName_1[_i][0];
            propertiesByName.set(name_1, {
                name: name_1,
                presence: "present",
                value: {
                    status: "unknown",
                    reason: "A later property may overwrite this value.",
                },
            });
        }
    };
    for (var _i = 0, _a = node.properties; _i < _a.length; _i++) {
        var property = _a[_i];
        if (t.isSpreadElement(property)) {
            unknownProperties = true;
            omittedProperties = null;
            invalidateEarlierProperties();
            continue;
        }
        var name_2 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (name_2 === null) {
            unknownProperties = true;
            if (omittedProperties !== null)
                omittedProperties += 1;
            invalidateEarlierProperties();
            continue;
        }
        // This spelling changes the prototype instead of defining an own slot.
        if (t.isObjectProperty(property) &&
            !property.computed &&
            !property.shorthand &&
            name_2 === "__proto__") {
            unknownProperties = true;
            if (omittedProperties !== null)
                omittedProperties += 1;
            continue;
        }
        propertiesByName.set(name_2, {
            name: name_2,
            presence: "present",
            value: t.isObjectProperty(property)
                ? evaluateCapturedExpression(property.value, nestedContext(context))
                : {
                    status: "unknown",
                    reason: "Object method or accessor value is not a primitive.",
                },
        });
    }
    var properties = __spreadArray([], propertiesByName.values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.name, right.name);
    });
    return unknownProperties
        ? {
            status: "object",
            properties: properties,
            unknownProperties: true,
            omittedProperties: omittedProperties,
        }
        : {
            status: "object",
            properties: properties,
            unknownProperties: false,
            omittedProperties: 0,
        };
};
var evaluateArray = function (node, context) {
    var items = [];
    var unknownItems = false;
    var omittedItems = 0;
    for (var _i = 0, _a = node.elements; _i < _a.length; _i++) {
        var element = _a[_i];
        if (t.isSpreadElement(element)) {
            unknownItems = true;
            omittedItems = null;
            // Subsequent elements have no fixed index after an unknown-length spread.
            break;
        }
        if (element === null) {
            items.push({
                name: String(items.length),
                presence: "absent",
                value: { status: "unknown", reason: "Array hole has no own value." },
            });
            continue;
        }
        items.push({
            name: String(items.length),
            presence: "present",
            value: evaluateCapturedExpression(element, nestedContext(context)),
        });
    }
    return unknownItems
        ? { status: "array", items: items, unknownItems: true, omittedItems: omittedItems }
        : {
            status: "array",
            items: items,
            unknownItems: false,
            omittedItems: 0,
        };
};
var evaluateMember = function (node, context) {
    var keys = [];
    var current = node;
    var value;
    while (t.isMemberExpression(current) ||
        t.isOptionalMemberExpression(current)) {
        if (!t.isNode(current.object)) {
            value = { status: "unknown", reason: "Unsupported member base." };
            break;
        }
        var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(current.property, current.computed);
        if (key === null) {
            value = { status: "unknown", reason: "Dynamic member key." };
            break;
        }
        keys.push(key);
        current = current.object;
    }
    value !== null && value !== void 0 ? value : (value = evaluateExpression(current, nestedContext(context)));
    for (var _i = 0, _a = keys.reverse(); _i < _a.length; _i++) {
        var key = _a[_i];
        value = projectValue(value, [key]);
    }
    return value;
};
var evaluateAddition = function (node, context) {
    var pending = [];
    var current = node;
    while (true) {
        if (t.isBinaryExpression(current, { operator: "+" })) {
            pending.push({ node: current, left: undefined });
            current = current.left;
            continue;
        }
        var value = evaluateExpression(current, nestedContext(context));
        while (true) {
            var parent_1 = pending.at(-1);
            if (parent_1 === undefined)
                return value;
            if (parent_1.left === undefined) {
                parent_1.left = value;
                current = parent_1.node.right;
                break;
            }
            value = addPrimitiveValues(parent_1.left, value);
            pending.pop();
        }
    }
};
var addPrimitiveValues = function (leftValue, rightValue) {
    var left = (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveCandidates)(leftValue);
    var right = (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveCandidates)(rightValue);
    if (left === null || right === null) {
        if (isSemanticResourceLimit(leftValue))
            return leftValue;
        if (isSemanticResourceLimit(rightValue))
            return rightValue;
        return { status: "unknown", reason: "Non-primitive addition." };
    }
    if (left.length > javascriptSemanticResourceLimits_js_1.SEMANTIC_PRIMITIVE_CANDIDATE_LIMIT / right.length)
        return (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitUnknown)("primitive-candidates");
    if ((0, javascriptSemanticResourceLimits_js_1.exceedsSemanticPrimitiveAdditionByteBudget)(left, right))
        return (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitUnknown)("primitive-bytes");
    var values = left.flatMap(function (leftValue) {
        return right.map(function (rightValue) {
            return typeof leftValue === "string" || typeof rightValue === "string"
                ? "".concat(String(leftValue)).concat(String(rightValue))
                : Number(leftValue) + Number(rightValue);
        });
    });
    return (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveSet)(values);
};
var evaluateUnary = function (node, context) {
    var evaluated = evaluateExpression(node.argument, nestedContext(context));
    var argument = (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveCandidates)(evaluated);
    if (argument === null) {
        if (isSemanticResourceLimit(evaluated))
            return evaluated;
        return { status: "unknown", reason: "Non-primitive unary operand." };
    }
    if (node.operator === "!")
        return (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveSet)(argument.map(function (value) { return !value; }));
    if (node.operator === "+")
        return (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveSet)(argument.map(function (value) { return Number(value); }));
    if (node.operator === "-")
        return (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveSet)(argument.map(function (value) { return -Number(value); }));
    return { status: "unknown", reason: "Unsupported unary ".concat(node.operator, ".") };
};
var projectValue = function (value, projection) {
    if (isSemanticResourceLimit(value))
        return value;
    if (projection.includes(null))
        return { status: "unknown", reason: "Cannot project a dynamic property." };
    var path = projection.map(function (key) { return String(key); });
    var slot = (0, javascriptSemanticSlots_js_1.semanticSlotAtPath)(value, path);
    return slot.presence === "present" || isSemanticResourceLimit(slot.value)
        ? slot.value
        : {
            status: "unknown",
            reason: "Own property ".concat(path.join("/"), " is ").concat(slot.presence, "."),
        };
};
var provenanceForBinding = function (binding, context) {
    recordBindingDependency(binding, context);
    var cycleHead = context.bindings.get(binding.bindingId);
    if (cycleHead !== undefined) {
        context.dependence.lowest = Math.min(context.dependence.lowest, cycleHead);
        return (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("cycle", "Alias cycle at ".concat(binding.name, "."));
    }
    var depths = context.memo.provenance.get(binding.bindingId);
    var prior = readMemoizedEvaluation(depths === null || depths === void 0 ? void 0 : depths.get(context.expressionDepth), context);
    if (prior !== undefined)
        return prior;
    var position = context.bindings.size;
    var callerDependence = context.dependence.lowest;
    context.dependence.lowest = CALLER_INDEPENDENT;
    var result;
    var callerIndependent = false;
    try {
        result = collectEvaluationDependencies(binding, context, function () {
            return provenanceForBindingUncached(binding, context);
        });
        callerIndependent = context.dependence.lowest > position;
    }
    finally {
        context.dependence.lowest = callerIndependent
            ? callerDependence
            : Math.min(callerDependence, context.dependence.lowest);
    }
    if (callerIndependent) {
        if (depths === undefined) {
            depths = new Map();
            context.memo.provenance.set(binding.bindingId, depths);
        }
        depths.set(context.expressionDepth, result);
    }
    return result.value;
};
var provenanceForBindingUncached = function (binding, context) {
    var provenance = provenanceForBindingValue(binding, context);
    var assigned = binding.definitions.some(function (_a) {
        var kind = _a.kind;
        return kind === "assignment";
    });
    var conditionallyInitialized = binding.initializers.some(function (_a) {
        var node = _a.node;
        return context.state.conditionallySkippedExpressions.has(node);
    });
    if (provenance.status !== "module" ||
        (!assigned && !conditionallyInitialized))
        return provenance;
    return (0, javascriptSemanticProvenance_js_1.semanticAmbiguousProvenance)(provenance.origins, assigned
        ? "Binding ".concat(binding.name, " may be reassigned.")
        : "Binding ".concat(binding.name, " may remain uninitialized."));
};
var provenanceForBindingValue = function (binding, context) {
    if (binding.kind === "parameter" || binding.kind === "catch")
        return (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", binding.kind === "parameter"
            ? "Parameter provenance depends on caller arguments."
            : "Catch binding provenance depends on the thrown value.");
    if (binding.directOrigins.length > 0)
        return (0, javascriptSemanticProvenance_js_1.semanticOriginsProvenance)(binding.directOrigins);
    if (binding.initializers.length === 0)
        return (0, javascriptSemanticProvenance_js_1.semanticLocalProvenance)();
    if (binding.initializers.length > 1)
        return (0, javascriptSemanticProvenance_js_1.semanticAmbiguousProvenance)([], "Binding ".concat(binding.name, " has multiple possible assignments."));
    var initializer = binding.initializers[0];
    if (initializer === undefined)
        return (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", "Missing binding initializer.");
    if (initializer.projection.includes(null))
        return (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", "Dynamic provenance projection.");
    context.bindings.set(binding.bindingId, context.bindings.size);
    var resolved;
    try {
        resolved = provenanceForExpression(initializer.node, nestedContext(context));
    }
    finally {
        context.bindings.delete(binding.bindingId);
    }
    if (resolved.status !== "module" || initializer.projection.length === 0)
        return resolved;
    return (0, javascriptSemanticProvenance_js_1.semanticOriginsProvenance)(resolved.origins.map(function (origin) { return (__assign(__assign({}, origin), { importedPath: __spreadArray(__spreadArray([], origin.importedPath, true), initializer.projection.map(function (segment) { return String(segment); }), true) })); }));
};
var provenanceForExpression = function (node, context) {
    if (context.expressionDepth > javascriptSemanticResourceLimits_js_1.SEMANTIC_EXPRESSION_DEPTH_LIMIT) {
        context.dependence.lowest = EVERY_CALLER;
        return (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitReason)("expression-depth"));
    }
    var unwrapped = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node);
    if (unwrapped.depth > 0) {
        if (context.expressionDepth + unwrapped.depth >
            javascriptSemanticResourceLimits_js_1.SEMANTIC_EXPRESSION_DEPTH_LIMIT) {
            context.dependence.lowest = EVERY_CALLER;
            return (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitReason)("expression-depth"));
        }
        return provenanceForExpression(unwrapped.node, __assign(__assign({}, context), { expressionDepth: context.expressionDepth + unwrapped.depth }));
    }
    var required = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(node, context.state);
    if (required !== undefined)
        return (0, javascriptSemanticProvenance_js_1.semanticOriginsProvenance)([required.origin]);
    if (t.isSequenceExpression(node)) {
        var finalExpression = node.expressions.at(-1);
        return finalExpression === undefined
            ? (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", "Empty sequence expression.")
            : provenanceForExpression(finalExpression, nestedContext(context));
    }
    if (t.isAssignmentExpression(node) && node.operator === "=")
        return provenanceForExpression(node.right, nestedContext(context));
    if (t.isIdentifier(node)) {
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(context.state, node, node.name);
        return binding === undefined
            ? (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", "Unbound identifier ".concat(node.name, "."))
            : provenanceForBindingAtRead(binding, node, nestedContext(context));
    }
    if (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) {
        var members = [];
        var current = node;
        while (t.isMemberExpression(current) ||
            t.isOptionalMemberExpression(current)) {
            if (!t.isNode(current.object))
                return (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", "Unsupported member base.");
            var member = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(current.property, current.computed);
            if (member === null)
                return (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", "Dynamic provenance member.");
            members.push(member);
            current = current.object;
        }
        var base = provenanceForExpression(current, nestedContext(context));
        var path_1 = members.reverse();
        return base.status !== "module"
            ? base
            : (0, javascriptSemanticProvenance_js_1.semanticOriginsProvenance)(base.origins.map(function (origin) { return (__assign(__assign({}, origin), { importedPath: __spreadArray(__spreadArray([], origin.importedPath, true), path_1, true) })); }));
    }
    if (t.isConditionalExpression(node) || t.isLogicalExpression(node)) {
        var left = t.isConditionalExpression(node) ? node.consequent : node.left;
        var right = t.isConditionalExpression(node) ? node.alternate : node.right;
        var candidates = [
            provenanceForExpression(left, nestedContext(context)),
            provenanceForExpression(right, nestedContext(context)),
        ];
        var origins = (0, javascriptSemanticProvenance_js_1.uniqueSemanticOrigins)(candidates.flatMap(function (candidate) { return candidate.origins; }));
        var allModuleOrigins = candidates.every(function (_a) {
            var status = _a.status;
            return status === "module";
        });
        if (allModuleOrigins && origins.length === 1)
            return (0, javascriptSemanticProvenance_js_1.semanticOriginsProvenance)(origins);
        return origins.length > 0
            ? (0, javascriptSemanticProvenance_js_1.semanticAmbiguousProvenance)(origins, allModuleOrigins
                ? "Multiple module origins."
                : "Conditional provenance includes a non-module alternative.")
            : (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", "Conditional provenance is unresolved.");
    }
    if (isLocallyCreatedValue(node))
        return (0, javascriptSemanticProvenance_js_1.semanticLocalProvenance)();
    return (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("unknown", "Unsupported ".concat(node.type, " provenance."));
};
/** Resolve an alias from the value visible at this read, before later rebinds. */
var provenanceForBindingAtRead = function (binding, read, context) {
    var snapshot = (0, javascriptSemanticMutationInitializers_js_1.semanticBindingAtRead)(binding, read, context.state.parentsByNode).binding;
    if (snapshot === binding)
        return provenanceForBinding(binding, context);
    if (context.bindings.has(binding.bindingId))
        return (0, javascriptSemanticProvenance_js_1.semanticUnresolvedProvenance)("cycle", "Alias cycle at ".concat(binding.name, "."));
    context.bindings.set(binding.bindingId, context.bindings.size);
    try {
        return provenanceForBindingValue(snapshot, context);
    }
    finally {
        context.bindings.delete(binding.bindingId);
    }
};
var isLocallyCreatedValue = function (node) {
    return (0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(node).found ||
        t.isObjectExpression(node) ||
        t.isArrayExpression(node) ||
        t.isFunctionExpression(node) ||
        t.isArrowFunctionExpression(node) ||
        t.isClassExpression(node) ||
        t.isTemplateLiteral(node) ||
        t.isUnaryExpression(node) ||
        t.isBinaryExpression(node) ||
        t.isUpdateExpression(node);
};
var mergeValues = function (values) {
    var resourceLimit = values.find(isSemanticResourceLimit);
    if (resourceLimit !== undefined)
        return resourceLimit;
    var primitives = values.flatMap(function (value) { var _a; return (_a = (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveCandidates)(value)) !== null && _a !== void 0 ? _a : []; });
    return values.every(function (value) { return value.status === "union" || value.status === "literal"; })
        ? (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveSet)(primitives)
        : { status: "ambiguous", reason: "Branches have incompatible values." };
};
var nestedContext = function (context) { return (__assign(__assign({ state: context.state, primitiveBindingValues: context.primitiveBindingValues }, (context.capturePoint === undefined
    ? {}
    : { capturePoint: context.capturePoint })), { expressionDepth: context.expressionDepth + 1, bindings: context.bindings, dependence: context.dependence, memo: context.memo })); };
var isPrimitive = function (value) {
    return value.status === "literal" || value.status === "union";
};
/** Capturing cannot restore an exhausted expression-depth budget. */
var canCapturePrimitive = function (value) {
    return !isPrimitive(value) &&
        !(isSemanticResourceLimit(value) && value.resourceLimit === "expression-depth");
};
var primitiveCaptureContext = function (node, context) {
    if (t.isObjectExpression(node) || t.isArrayExpression(node))
        return undefined;
    return captureContextAt(node, context);
};
var captureContextAt = function (node, context) {
    if (context.capturePoint !== undefined ||
        (0, javascriptSemanticMutationInitializers_js_1.semanticCapturePosition)(node, context.state.parentsByNode) === null)
        return undefined;
    var captures = capturedBindingValuesByState.get(context.state);
    if (captures === undefined) {
        captures = new WeakMap();
        capturedBindingValuesByState.set(context.state, captures);
    }
    var values = captures.get(node);
    if (values === undefined) {
        values = new Map();
        captures.set(node, values);
    }
    return __assign(__assign({}, context), { capturePoint: node, primitiveBindingValues: values });
};
var evaluateCapturedExpression = function (node, context) {
    // A literal field captures its primitive at construction, even when its
    // containing object is subsequently read at another capture point.
    var values = primitiveExpressionValuesByState.get(context.state);
    var cached = values === null || values === void 0 ? void 0 : values.get(node);
    if (cached !== undefined)
        return cached;
    var value = evaluateExpression(node, context);
    if (canCapturePrimitive(value)) {
        var captureContext = primitiveCaptureContext(node, context);
        if (captureContext !== undefined) {
            var captured = evaluateExpression(node, captureContext);
            if (isPrimitive(captured))
                value = captured;
        }
    }
    // Never publish values evaluated at somebody else's capture point. Like
    // binding caches, these entries are discarded whenever effects change.
    if (context.capturePoint === undefined && isPrimitive(value)) {
        if (values === undefined) {
            values = new WeakMap();
            primitiveExpressionValuesByState.set(context.state, values);
        }
        values.set(node, value);
    }
    return value;
};
