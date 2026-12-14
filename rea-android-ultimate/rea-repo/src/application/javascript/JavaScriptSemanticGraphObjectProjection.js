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
exports.projectSemanticObjects = projectSemanticObjects;
var javascriptSemanticSlots_js_1 = require("../../domain/javascript/javascriptSemanticSlots.js");
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var JavaScriptSemanticGraphConstruction_js_1 = require("./JavaScriptSemanticGraphConstruction.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
var JavaScriptSemanticGraphValueProjection_js_1 = require("./JavaScriptSemanticGraphValueProjection.js");
/** Project static object reads, writes, spreads, and destructuring. */
function projectSemanticObjects(context) {
    var values, _i, _a, _b, index, operation, occurrence, target, ends, resolved;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                values = new Map(context.ir.bindings.map(function (binding) { return [binding.bindingId, binding.value]; }));
                _i = 0, _a = context.ir.objectOperations.entries();
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], operation = _b[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _d.sent();
                _d.label = 3;
            case 3:
                occurrence = addObjectOccurrence(context, operation);
                target = objectTarget(context, values, operation);
                ends = objectRelationEnds(context, operation, occurrence, target);
                resolved = operation.resolution === "complete" &&
                    (operation.kind === "write"
                        ? target.receiverResolved
                        : target.presence === "present");
                (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, __assign(__assign({}, ends), { relation: OBJECT_RELATIONS[operation.kind], resolution: resolved ? "resolved" : "candidate" }));
                if (!resolved)
                    addObjectUnknown(context, operation, (_c = target.slot) !== null && _c !== void 0 ? _c : occurrence, target);
                _d.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/];
        }
    });
}
var OBJECT_RELATIONS = {
    read: "reads-property",
    write: "writes-property",
    destructure: "destructures",
    spread: "spreads",
};
var objectTarget = function (context, values, operation) {
    var binding = operation.objectBindingId === null
        ? undefined
        : context.bindingNodes.get(operation.objectBindingId);
    var value = operation.objectBindingId === null
        ? undefined
        : values.get(operation.objectBindingId);
    if (operation.objectBindingId === null ||
        operation.propertyPath === null ||
        value === undefined)
        return {
            objectNode: binding,
            slot: null,
            presence: "unknown-coverage",
            receiverResolved: false,
        };
    var fact = (0, javascriptSemanticSlots_js_1.semanticSlotAtPath)(value, operation.propertyPath);
    if (operation.propertyPath.length === 0)
        return {
            objectNode: binding,
            slot: null,
            presence: fact.presence,
            receiverResolved: (0, javascriptSemanticSlots_js_1.semanticContainer)(value) !== null,
        };
    var slot = (0, JavaScriptSemanticGraphValueProjection_js_1.semanticPropertySlot)(context, operation.objectBindingId, operation.propertyPath, fact);
    var receiver = (0, javascriptSemanticSlots_js_1.semanticSlotAtPath)(value, operation.propertyPath.slice(0, -1));
    return {
        objectNode: slot,
        slot: slot,
        presence: fact.presence,
        receiverResolved: receiver.presence === "present" &&
            (0, javascriptSemanticSlots_js_1.semanticContainer)(receiver.value) !== null,
    };
};
var objectRelationEnds = function (context, operation, occurrence, target) {
    switch (operation.kind) {
        case "read":
            return { source: target.slot, target: occurrence };
        case "write":
            return { source: occurrence, target: target.slot };
        case "destructure":
            return {
                source: target.slot,
                target: operation.targetBindingId === null
                    ? undefined
                    : context.bindingNodes.get(operation.targetBindingId),
            };
        case "spread":
            return { source: target.objectNode, target: occurrence };
    }
};
var addObjectOccurrence = function (context, operation) {
    var _a, _b;
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "expression",
        roleKey: operation.objectOperationId,
        location: operation.location,
        label: operation.propertyPath === null
            ? operation.kind
            : "".concat(operation.kind, ":").concat((0, javascriptSemanticSlots_js_1.semanticPropertyPointer)(operation.propertyPath)),
        functionNodeId: operation.ownerCallableId === null
            ? null
            : ((_b = (_a = context.callableNodes.get(operation.ownerCallableId)) === null || _a === void 0 ? void 0 : _a.node_id) !== null && _b !== void 0 ? _b : null),
        properties: {
            operation_kind: operation.kind,
            property_path: operation.propertyPath === null ? null : __spreadArray([], operation.propertyPath, true),
        },
    });
};
var addObjectUnknown = function (context, operation, node, target) {
    var _a;
    var relation = OBJECT_RELATIONS[operation.kind];
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphUnknown)(context.state, (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
        node_id: (_a = node === null || node === void 0 ? void 0 : node.node_id) !== null && _a !== void 0 ? _a : null,
        family: "object-flow",
        relation_kinds: [relation],
        reason: "ambiguous-target",
        detail: "Static ".concat(operation.kind, " property ").concat(operation.propertyPath === null ? "path is unresolved" : (0, javascriptSemanticSlots_js_1.semanticPropertyPointer)(operation.propertyPath), " has ").concat(target.presence, " presence; its receiver is ").concat(target.receiverResolved ? "a retained container" : "unresolved or not a retained container", "; object identity is ").concat(operation.resolution, "."),
        candidate_node_ids: [],
        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.unknownSemanticEvidence)(context.file, operation.location),
    }, context.state.evidenceContexts));
};
