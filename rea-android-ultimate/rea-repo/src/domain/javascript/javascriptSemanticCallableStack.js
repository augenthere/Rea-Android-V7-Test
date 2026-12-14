"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSemanticCallableIdStack = exports.createSemanticCallableStack = void 0;
var t = require("@babel/types");
var javascriptSemanticProjection_js_1 = require("./javascriptSemanticProjection.js");
/**
 * Track callables admitted by `admit`, which maps a callable ID to the value
 * kept on the stack or `undefined` to ignore it. A caller-owned `callables`
 * array is updated in place, so shared contexts can keep reading it.
 */
var createSemanticCallableStack = function (admit, callables) {
    if (callables === void 0) { callables = []; }
    var frames = [];
    var suspendedMethods = new Map();
    callables.length = 0;
    var push = function (frame) {
        frames.push(frame);
        callables.push(frame.callable);
    };
    var pop = function () {
        callables.pop();
        return frames.pop();
    };
    return {
        callables: callables,
        enter: function (node, parent) {
            var _a;
            if (parent !== null &&
                (t.isObjectMethod(parent) || t.isClassMethod(parent)) &&
                parent.computed &&
                parent.key === node &&
                ((_a = frames.at(-1)) === null || _a === void 0 ? void 0 : _a.callableId) === (0, javascriptSemanticProjection_js_1.semanticCallableIdForNode)(parent)) {
                var method = pop();
                if (method !== undefined)
                    suspendedMethods.set(node, method);
            }
            var callableId = (0, javascriptSemanticProjection_js_1.semanticCallableIdForNode)(node);
            if (callableId === null)
                return;
            var callable = admit(callableId);
            if (callable !== undefined)
                push({ callableId: callableId, callable: callable });
        },
        exit: function (node) {
            var _a;
            var callableId = (0, javascriptSemanticProjection_js_1.semanticCallableIdForNode)(node);
            if (callableId !== null && ((_a = frames.at(-1)) === null || _a === void 0 ? void 0 : _a.callableId) === callableId)
                pop();
            var method = suspendedMethods.get(node);
            if (method !== undefined) {
                suspendedMethods.delete(node);
                push(method);
            }
        },
    };
};
exports.createSemanticCallableStack = createSemanticCallableStack;
/** Track admitted callable IDs, keeping each ID as its stack value. */
var createSemanticCallableIdStack = function (admitted, callables) {
    if (callables === void 0) { callables = []; }
    return (0, exports.createSemanticCallableStack)(function (callableId) { return (admitted.has(callableId) ? callableId : undefined); }, callables);
};
exports.createSemanticCallableIdStack = createSemanticCallableIdStack;
