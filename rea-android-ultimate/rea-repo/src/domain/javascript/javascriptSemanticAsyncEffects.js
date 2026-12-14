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
exports.collectJavaScriptSemanticAsyncEffects = void 0;
var t = require("@babel/types");
var javascriptSemanticCallableStack_js_1 = require("./javascriptSemanticCallableStack.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticDataEffectHelpers_js_1 = require("./javascriptSemanticDataEffectHelpers.js");
var EVENT_REGISTER_METHODS = [
    "on",
    "once",
    "addListener",
    "prependListener",
    "prependOnceListener",
];
var EVENT_REMOVE_METHODS = [
    "off",
    "removeListener",
    "removeAllListeners",
];
/**
 * Methods whose argument position 1 names a listener. `removeAllListeners`
 * takes only an optional event name, and `emit` passes its remaining
 * arguments as data to listeners that already exist.
 */
var EVENT_LISTENER_METHODS = __spreadArray(__spreadArray([], EVENT_REGISTER_METHODS, true), ["off", "removeListener"], false);
var EVENT_METHODS = __spreadArray(__spreadArray(__spreadArray([], EVENT_REGISTER_METHODS, true), EVENT_REMOVE_METHODS, true), [
    "emit",
], false);
var TIMER_SCHEDULE_METHODS = [
    "setTimeout",
    "setInterval",
    "setImmediate",
];
var TIMER_CANCEL_METHODS = [
    "clearTimeout",
    "clearInterval",
    "clearImmediate",
];
/** Recover explicit EventEmitter and Node timer candidates from inert syntax. */
var collectJavaScriptSemanticAsyncEffects = function (program, state, callables) {
    var events = [];
    var timers = [];
    var callableIds = new Set(callables.map(function (_a) {
        var callableId = _a.callableId;
        return callableId;
    }));
    var callableStack = (0, javascriptSemanticCallableStack_js_1.createSemanticCallableIdStack)(callableIds);
    var ancestors = [];
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
        enter: function (node, parent) {
            var _a;
            callableStack.enter(node, parent);
            if (t.isCallExpression(node) || t.isOptionalCallExpression(node)) {
                var ownerCallableId = (_a = callableStack.callables.at(-1)) !== null && _a !== void 0 ? _a : null;
                collectEvent(node, ownerCallableId, state, events);
                collectTimer({
                    node: node,
                    ownerCallableId: ownerCallableId,
                    state: state,
                    output: timers,
                    ancestors: ancestors,
                });
            }
            ancestors.push(node);
        },
        exit: function (node) {
            ancestors.pop();
            callableStack.exit(node);
        },
    });
    return {
        eventOperations: events,
        timerOperations: resolveTimers(timers),
    };
};
exports.collectJavaScriptSemanticAsyncEffects = collectJavaScriptSemanticAsyncEffects;
var collectEvent = function (node, ownerCallableId, state, output) {
    var _a, _b;
    var member = (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectMemberCallee)(node);
    if (member === null)
        return;
    var method = EVENT_METHODS.find(function (candidate) {
        return candidate ===
            (0, javascriptAstValues_js_1.semanticStaticPropertyName)(member.property, member.computed);
    });
    if (method === undefined)
        return;
    var kind = eventKind(method);
    var eventArgument = node.arguments[0];
    var listenerArgument = EVENT_LISTENER_METHODS.includes(method)
        ? node.arguments[1]
        : undefined;
    var emitter = emitterIdentity(member.object, state);
    var eventName = (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectLiteralString)(eventArgument);
    output.push({
        eventId: "event:".concat(kind, ":").concat(String((_a = node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = node.end) !== null && _b !== void 0 ? _b : -1)),
        kind: kind,
        method: method,
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        ownerCallableId: ownerCallableId,
        emitterKey: emitter.key,
        emitterBindingId: emitter.bindingId,
        eventName: eventName,
        listenerBindingId: bindingId(listenerArgument, state),
        listenerLocation: t.isNode(listenerArgument)
            ? (0, javascriptStaticAnalysisHelpers_js_1.range)(listenerArgument)
            : null,
        resolution: eventName === null
            ? "unresolved"
            : emitter.complete
                ? "complete"
                : "partial",
    });
};
var eventKind = function (method) {
    if (EVENT_REGISTER_METHODS.some(function (candidate) { return candidate === method; }))
        return "register";
    if (EVENT_REMOVE_METHODS.some(function (candidate) { return candidate === method; }))
        return "remove";
    return "dispatch";
};
var emitterIdentity = function (node, state) {
    var _a, _b;
    if (t.isIdentifier(node)) {
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
        if (binding !== undefined)
            return {
                key: "binding:".concat(binding.bindingId),
                bindingId: binding.bindingId,
                complete: true,
            };
        return {
            key: "global:".concat(node.name),
            bindingId: null,
            complete: !(0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, node, node.name),
        };
    }
    if (t.isThisExpression(node))
        return { key: "this", bindingId: null, complete: true };
    return {
        key: "expression:".concat(String((_a = node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = node.end) !== null && _b !== void 0 ? _b : -1)),
        bindingId: null,
        complete: false,
    };
};
var collectTimer = function (input) {
    var node = input.node, ownerCallableId = input.ownerCallableId, state = input.state, output = input.output, ancestors = input.ancestors;
    var method = timerMethod(node.callee, state);
    if (method === null)
        return;
    var kind = TIMER_SCHEDULE_METHODS.some(function (candidate) { return candidate === method; })
        ? "schedule"
        : "cancel";
    var projectedResultBindings = (0, javascriptSemanticDataEffectHelpers_js_1.assignedSemanticResultBindings)(node, ancestors, state);
    var handle = kind === "cancel" && t.isIdentifier(node.arguments[0])
        ? (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node.arguments[0], node.arguments[0].name)
        : undefined;
    var handleRead = handle === undefined || !t.isIdentifier(node.arguments[0])
        ? null
        : (function () {
            var snapshot = (0, javascriptSemanticMutationInitializers_js_1.semanticBindingAtRead)(handle, node.arguments[0], state.parentsByNode);
            // A const handle has the same value inside a later closure even
            // when the source positions belong to different function bodies.
            var stableClosureCapture = !handle.mutable &&
                handle.initializers.length === 1 &&
                handle.referenceInitializers.length === 0;
            var origins = __spreadArray(__spreadArray([], snapshot.binding.initializers, true), snapshot.binding.referenceInitializers, true);
            return {
                origins: origins.map(function (_a) {
                    var origin = _a.node;
                    return origin;
                }),
                complete: snapshot.status === "ordered" || stableClosureCapture,
            };
        })();
    output.push({
        node: node,
        method: method,
        kind: kind,
        ownerCallableId: ownerCallableId,
        handleBindingId: kind === "schedule"
            ? (0, javascriptSemanticDataEffectHelpers_js_1.scalarAssignedResultBinding)(projectedResultBindings)
            : bindingId(node.arguments[0], state),
        projectedResultBindings: kind === "schedule"
            ? (0, javascriptSemanticDataEffectHelpers_js_1.semanticProjectedBindingFacts)(projectedResultBindings.filter(function (_a) {
                var projectionPath = _a.projectionPath;
                return projectionPath.length > 0;
            }))
            : [],
        handleRead: handleRead,
    });
};
var resolveTimers = function (candidates) {
    var schedules = new Map(candidates
        .filter(function (_a) {
        var kind = _a.kind;
        return kind === "schedule";
    })
        .map(function (candidate) { return [candidate.node, candidate]; }));
    return candidates.map(function (candidate) {
        var _a, _b, _c, _d;
        // Unordered reads retain possible initializers as candidate edges. Only an
        // ordered or immutable read can establish one complete cancellation link.
        var linked = (_b = (_a = candidate.handleRead) === null || _a === void 0 ? void 0 : _a.origins.flatMap(function (origin) {
            var schedule = schedules.get(origin);
            return schedule === undefined ? [] : [schedule];
        })) !== null && _b !== void 0 ? _b : [];
        var incompleteOrigins = candidate.handleRead !== null &&
            candidate.handleRead.origins.length !== linked.length;
        return {
            timerId: timerId(candidate),
            kind: candidate.kind,
            method: candidate.method,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(candidate.node),
            ownerCallableId: candidate.ownerCallableId,
            handleBindingId: candidate.handleBindingId,
            projectedResultBindings: candidate.projectedResultBindings,
            linkedTimerId: linked.length === 1 && linked[0] !== undefined
                ? timerId(linked[0])
                : null,
            delayMilliseconds: timerDelay(candidate),
            resolution: candidate.kind === "schedule"
                ? "complete"
                : linked.length === 1 &&
                    ((_c = candidate.handleRead) === null || _c === void 0 ? void 0 : _c.complete) &&
                    !incompleteOrigins &&
                    !((_d = linked[0]) === null || _d === void 0 ? void 0 : _d.projectedResultBindings.some(function (_a) {
                        var bindingId = _a.bindingId;
                        return bindingId === candidate.handleBindingId;
                    }))
                    ? "complete"
                    : linked.length > 0
                        ? "partial"
                        : "unresolved",
        };
    });
};
var timerMethod = function (callee, state) {
    var _a;
    if (t.isIdentifier(callee)) {
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, callee, callee.name);
        if (binding === undefined) {
            var method = admittedTimerMethod(callee.name);
            if (method === null)
                return null;
            return (0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, callee, callee.name)
                ? null
                : method;
        }
    }
    return admittedTimerMethod((_a = (0, javascriptSemanticDataEffectHelpers_js_1.builtinDataEffectMethod)(callee, state, ["timers", "node:timers"])) !== null && _a !== void 0 ? _a : "");
};
var admittedTimerMethod = function (value) {
    var _a;
    return (_a = __spreadArray(__spreadArray([], TIMER_SCHEDULE_METHODS, true), TIMER_CANCEL_METHODS, true).find(function (candidate) { return candidate === value; })) !== null && _a !== void 0 ? _a : null;
};
var bindingId = function (node, state) {
    var _a, _b;
    return t.isIdentifier(node)
        ? ((_b = (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name)) === null || _a === void 0 ? void 0 : _a.bindingId) !== null && _b !== void 0 ? _b : null)
        : null;
};
var timerDelay = function (candidate) {
    if (candidate.kind !== "schedule" || candidate.method === "setImmediate")
        return null;
    var delay = candidate.node.arguments[1];
    return t.isNumericLiteral(delay) ? delay.value : null;
};
var timerId = function (candidate) { var _a, _b; return "timer:".concat(candidate.kind, ":").concat(String((_a = candidate.node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = candidate.node.end) !== null && _b !== void 0 ? _b : -1)); };
