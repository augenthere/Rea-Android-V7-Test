"use strict";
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
exports.collectJavaScriptSemanticChildProcesses = void 0;
var t = require("@babel/types");
var javascriptSemanticCallableStack_js_1 = require("./javascriptSemanticCallableStack.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptSemanticDataEffectHelpers_js_1 = require("./javascriptSemanticDataEffectHelpers.js");
var CHILD_PROCESS_METHODS = ["spawn", "exec", "execFile", "fork"];
var CHILD_LISTENER_METHODS = ["on", "once", "addListener"];
/** Recover explicit asynchronous node:child_process ownership candidates. */
var collectJavaScriptSemanticChildProcesses = function (program, state, callables) {
    var candidates = collectSpawns(program, state, callables);
    var childProcessSpawns = candidates.map(function (candidate) {
        return immutableSpawn(candidate);
    });
    return {
        childProcessSpawns: childProcessSpawns,
        childProcessInteractions: collectInteractions(program, state, callables, candidates),
    };
};
exports.collectJavaScriptSemanticChildProcesses = collectJavaScriptSemanticChildProcesses;
var collectSpawns = function (program, state, callables) {
    var output = [];
    var admittedCallables = new Set(callables.map(function (_a) {
        var callableId = _a.callableId;
        return callableId;
    }));
    var callableStack = (0, javascriptSemanticCallableStack_js_1.createSemanticCallableIdStack)(admittedCallables);
    var ancestors = [];
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
        enter: function (node, parent) {
            var _a;
            callableStack.enter(node, parent);
            if (t.isCallExpression(node) || t.isOptionalCallExpression(node)) {
                var method = childProcessMethod(node.callee, state);
                if (method !== null) {
                    var projectedResultBindings = (0, javascriptSemanticDataEffectHelpers_js_1.assignedSemanticResultBindings)(node, ancestors, state);
                    output.push({
                        node: node,
                        method: method,
                        ownerCallableId: (_a = callableStack.callables.at(-1)) !== null && _a !== void 0 ? _a : null,
                        resultBindingId: (0, javascriptSemanticDataEffectHelpers_js_1.scalarAssignedResultBinding)(projectedResultBindings),
                        projectedResultBindings: (0, javascriptSemanticDataEffectHelpers_js_1.semanticProjectedBindingFacts)(projectedResultBindings.filter(function (_a) {
                            var projectionPath = _a.projectionPath;
                            return projectionPath.length > 0;
                        })),
                    });
                }
            }
            ancestors.push(node);
        },
        exit: function (node) {
            ancestors.pop();
            callableStack.exit(node);
        },
    });
    return output;
};
var immutableSpawn = function (candidate) {
    var options = spawnOptions(candidate);
    var command = (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectLiteralString)(candidate.node.arguments[0]);
    return {
        processId: spawnId(candidate),
        method: candidate.method,
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(candidate.node),
        ownerCallableId: candidate.ownerCallableId,
        resultBindingId: candidate.resultBindingId,
        projectedResultBindings: candidate.projectedResultBindings,
        command: command,
        argvCount: spawnArgvCount(candidate),
        environmentSupplied: objectHasProperty(options, "env"),
        stdioMode: stdioMode(options),
        resolution: command === null ? "partial" : "complete",
    };
};
var collectInteractions = function (program, state, callables, spawns) {
    var _a;
    var output = [];
    var callableIds = new Set(callables.map(function (_a) {
        var callableId = _a.callableId;
        return callableId;
    }));
    var callableStack = (0, javascriptSemanticCallableStack_js_1.createSemanticCallableIdStack)(callableIds);
    var spawnByNode = new WeakMap();
    var spawnsByBinding = new Map();
    for (var _i = 0, spawns_1 = spawns; _i < spawns_1.length; _i++) {
        var spawn = spawns_1[_i];
        spawnByNode.set(spawn.node, spawn);
        var ids = __spreadArray(__spreadArray([], (spawn.resultBindingId === null ? [] : [spawn.resultBindingId]), true), spawn.projectedResultBindings.map(function (_a) {
            var bindingId = _a.bindingId;
            return bindingId;
        }), true);
        for (var _b = 0, ids_1 = ids; _b < ids_1.length; _b++) {
            var id = ids_1[_b];
            var existing = (_a = spawnsByBinding.get(id)) !== null && _a !== void 0 ? _a : [];
            existing.push(spawn);
            spawnsByBinding.set(id, existing);
        }
    }
    var context = {
        state: state,
        spawnByNode: spawnByNode,
        spawnsByBinding: spawnsByBinding,
    };
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
        enter: function (node, parent) {
            var _a;
            callableStack.enter(node, parent);
            if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
                return;
            var interaction = childInteraction(node, (_a = callableStack.callables.at(-1)) !== null && _a !== void 0 ? _a : null, context);
            if (interaction === null)
                return;
            output.push(interaction);
        },
        exit: function (node) { return callableStack.exit(node); },
    });
    return output;
};
var childInteraction = function (node, ownerCallableId, context) {
    var _a, _b, _c;
    var state = context.state;
    var member = (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectMemberCallee)(node);
    if (member === null)
        return null;
    var method = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(member.property, member.computed);
    var classification = classifyInteraction(method, node.arguments[0]);
    if (classification === null)
        return null;
    var binding = objectBinding(member.object, state);
    var _d = resolveChildCandidates(member.object, context), linked = _d.candidates, complete = _d.complete;
    if (linked.length === 0)
        return null;
    var kind = classification.kind, interactionMethod = classification.interactionMethod, eventName = classification.eventName;
    var listener = node.arguments[1];
    return {
        interactionId: "child:".concat(kind, ":").concat(String((_a = node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = node.end) !== null && _b !== void 0 ? _b : -1)),
        kind: kind,
        method: interactionMethod,
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        ownerCallableId: ownerCallableId,
        processBindingId: (_c = binding === null || binding === void 0 ? void 0 : binding.bindingId) !== null && _c !== void 0 ? _c : null,
        linkedProcessIds: linked
            .map(function (candidate) { return spawnId(candidate); })
            .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
        eventName: kind === "listener" ? eventName : null,
        signalName: kind === "signal" ? killSignalName(node.arguments, state) : null,
        listenerLocation: kind === "listener" && t.isNode(listener) ? (0, javascriptStaticAnalysisHelpers_js_1.range)(listener) : null,
        resolution: complete ? "complete" : "partial",
    };
};
// Only an omitted argument or the unshadowed global undefined selects the
// SIGTERM default; an unresolved argument leaves the signal unknown.
var killSignalName = function (args, state) {
    var signal = args[0];
    if (signal === undefined)
        return "SIGTERM";
    var expression = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(signal).node;
    if (t.isUnaryExpression(expression, { operator: "void" }) ||
        (0, javascriptSemanticState_js_1.isUnshadowedGlobal)(expression, state, "undefined"))
        return "SIGTERM";
    return (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectLiteralString)(signal);
};
var classifyInteraction = function (method, argument) {
    if (method === "kill")
        return { kind: "signal", interactionMethod: "kill", eventName: null };
    var listenerMethod = CHILD_LISTENER_METHODS.find(function (candidate) { return candidate === method; });
    var eventName = (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectLiteralString)(argument);
    return listenerMethod !== undefined &&
        (eventName === "exit" || eventName === "error")
        ? { kind: "listener", interactionMethod: listenerMethod, eventName: eventName }
        : null;
};
var childProcessMethod = function (callee, state) {
    var _a;
    var method = (0, javascriptSemanticDataEffectHelpers_js_1.builtinDataEffectMethod)(callee, state, [
        "child_process",
        "node:child_process",
    ]);
    return ((_a = CHILD_PROCESS_METHODS.find(function (candidate) { return candidate === method; })) !== null && _a !== void 0 ? _a : null);
};
var resolveChildCandidates = function (node, context) {
    var _a;
    var state = context.state, spawnByNode = context.spawnByNode, spawnsByBinding = context.spawnsByBinding;
    var candidates = new Set();
    var fallback = new Set();
    var pending = [node];
    var visited = new Set();
    var complete = true;
    while (pending.length > 0) {
        var current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(pending.pop()).node;
        if (visited.has(current)) {
            complete = false;
            continue;
        }
        visited.add(current);
        // Spawn-result assignment already admits await as an identity wrapper.
        if (t.isAwaitExpression(current)) {
            pending.push(current.argument);
            continue;
        }
        var direct = spawnByNode.get(current);
        if (direct !== undefined) {
            candidates.add(direct);
            continue;
        }
        var binding = t.isIdentifier(current)
            ? (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, current, current.name)
            : undefined;
        if (binding === undefined) {
            complete = false;
            continue;
        }
        for (var _i = 0, _b = (_a = spawnsByBinding.get(binding.bindingId)) !== null && _a !== void 0 ? _a : []; _i < _b.length; _i++) {
            var candidate = _b[_i];
            fallback.add(candidate);
        }
        // An alias captures its source at its initializer read, not at the later
        // interaction. The shared selector retains all sources across uncertain
        // control flow, loops and writes in other activations.
        var snapshot = (0, javascriptSemanticMutationInitializers_js_1.semanticBindingAtRead)(binding, current, state.parentsByNode);
        var selected = snapshot.binding;
        var initializers = __spreadArray(__spreadArray([], selected.initializers, true), selected.referenceInitializers, true);
        // Defaults and other reference sources do not exclude a caller-supplied
        // value, even when they are the binding's only retained source.
        if (initializers.length !== 1 || selected.referenceInitializers.length > 0)
            complete = false;
        var stable = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
        for (var _c = 0, initializers_1 = initializers; _c < initializers_1.length; _c++) {
            var initializer = initializers_1[_c];
            if (state.conditionallySkippedExpressions.has(initializer.node))
                complete = false;
            if (initializer.projection.length > 0) {
                complete = false;
                continue;
            }
            // A lone assignment can still be later or belong to another activation.
            // Only initialized lexical declarations exclude an earlier undefined value
            // without a same-body ordering proof.
            if (!(stable === initializer && !binding.declarationKinds.has("var")) &&
                snapshot.status !== "ordered")
                complete = false;
            pending.push(initializer.node);
        }
    }
    // Preserve historical candidates with explicit uncertainty when the selected
    // value cannot be established; a binding inventory alone never proves identity.
    if (!complete)
        for (var _d = 0, fallback_1 = fallback; _d < fallback_1.length; _d++) {
            var candidate = fallback_1[_d];
            candidates.add(candidate);
        }
    return {
        candidates: __spreadArray([], candidates, true),
        complete: complete && candidates.size === 1,
    };
};
var spawnOptions = function (candidate) {
    var args = candidate.node.arguments;
    var value = candidate.method === "exec"
        ? args[1]
        : t.isObjectExpression(args[1])
            ? args[1]
            : args[2];
    return t.isObjectExpression(value) ? value : null;
};
var spawnArgvCount = function (candidate) {
    if (candidate.method === "exec")
        return null;
    var args = candidate.node.arguments[1];
    return t.isArrayExpression(args) &&
        !args.elements.some(function (element) { return t.isSpreadElement(element); })
        ? args.elements.length
        : null;
};
var objectHasProperty = function (object, name) { return objectProperty(object, name) !== null; };
var stdioMode = function (options) {
    var property = objectProperty(options, "stdio");
    if (property === null || !t.isObjectProperty(property))
        return "default";
    if (t.isStringLiteral(property.value))
        return property.value.value;
    if (t.isArrayExpression(property.value))
        return "array";
    return "dynamic";
};
var objectProperty = function (object, name) {
    var _a;
    return (_a = object === null || object === void 0 ? void 0 : object.properties.find(function (property) {
        return (t.isObjectMethod(property) || t.isObjectProperty(property)) &&
            // `{[env]: vars}` has a dynamic key; treating it as `env` would claim
            // the caller supplied an environment when the real key is unknown.
            (0, javascriptAstValues_js_1.semanticStaticPropertyName)(property.key, property.computed) === name;
    })) !== null && _a !== void 0 ? _a : null;
};
var objectBinding = function (node, state) {
    return t.isIdentifier(node)
        ? (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name)
        : undefined;
};
var spawnId = function (candidate) { var _a, _b; return "child:spawn:".concat(String((_a = candidate.node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = candidate.node.end) !== null && _b !== void 0 ? _b : -1)); };
