"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.semanticSelectedReferenceSlot = exports.semanticReferenceSourcesInactive = void 0;
var javascriptSemanticValues_js_1 = require("./javascriptSemanticValues.js");
var javascriptSemanticSlots_js_1 = require("./javascriptSemanticSlots.js");
/** Exclude references whose source slot or destructuring fallback is absent. */
var semanticReferenceSourcesInactive = function (reference, state) {
    var _a, _b;
    return ((_a = reference.requiredSources) === null || _a === void 0 ? void 0 : _a.some(function (source) {
        var _a;
        return ((_a = (0, exports.semanticSelectedReferenceSlot)(source, state, source.node)) === null || _a === void 0 ? void 0 : _a.presence) ===
            "absent";
    })) === true ||
        ((_b = reference.fallbackSources) === null || _b === void 0 ? void 0 : _b.some(function (source) {
            // Selection precedes effects through the chosen reference. A later escape
            // cannot make a fallback that was excluded at destructuring reachable.
            var slot = (0, exports.semanticSelectedReferenceSlot)(source, state, source.node);
            return ((slot === null || slot === void 0 ? void 0 : slot.presence) === "present" &&
                (slot.value.status === "literal" ||
                    slot.value.status === "union" ||
                    slot.value.status === "object" ||
                    slot.value.status === "array"));
        })) === true;
};
exports.semanticReferenceSourcesInactive = semanticReferenceSourcesInactive;
/** Select a retained source slot at its capture, before later effects. */
var semanticSelectedReferenceSlot = function (source, state, capturePoint) {
    var path = [];
    for (var _i = 0, _a = source.projection; _i < _a.length; _i++) {
        var key = _a[_i];
        if (key === null || typeof key === "object")
            return undefined;
        path.push(String(key));
    }
    return (0, javascriptSemanticSlots_js_1.semanticSlotAtPath)((0, javascriptSemanticValues_js_1.evaluateSemanticExpression)(source.node, state, capturePoint), path);
};
exports.semanticSelectedReferenceSlot = semanticSelectedReferenceSlot;
