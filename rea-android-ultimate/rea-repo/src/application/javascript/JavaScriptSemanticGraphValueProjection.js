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
exports.semanticPropertySlot = exports.projectSemanticValues = void 0;
var javascriptSemanticSlots_js_1 = require("../../domain/javascript/javascriptSemanticSlots.js");
var canonicalDigest_js_1 = require("../../domain/canonicalDigest.js");
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var JavaScriptSemanticGraphConstruction_js_1 = require("./JavaScriptSemanticGraphConstruction.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
/** Project bounded literal values and object slots for exact query seeds. */
var projectSemanticValues = function (context) {
    for (var _i = 0, _a = context.ir.bindings; _i < _a.length; _i++) {
        var binding = _a[_i];
        var bindingNode = context.bindingNodes.get(binding.bindingId);
        if (bindingNode === undefined)
            continue;
        projectValue({
            context: context,
            binding: binding,
            value: binding.value,
            target: bindingNode,
            path: [],
        });
    }
};
exports.projectSemanticValues = projectSemanticValues;
var projectValue = function (input) {
    var _a, _b, _c, _d;
    var context = input.context, binding = input.binding, value = input.value, target = input.target, path = input.path;
    var role = path.length === 0 ? "binding" : "property:".concat((0, javascriptSemanticSlots_js_1.semanticPropertyPointer)(path));
    if (target === null)
        return;
    if (value.status === "literal") {
        var literal = addLiteralNode(context, binding, value.value, role);
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: literal,
            target: target,
            relation: "defines",
            resolution: "resolved",
        });
    }
    else if (value.status === "union")
        for (var _i = 0, _e = value.values; _i < _e.length; _i++) {
            var primitive = _e[_i];
            var literal = addLiteralNode(context, binding, primitive, role);
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                source: literal,
                target: target,
                relation: "defines",
                resolution: "candidate",
            });
        }
    else if (value.status === "object" || value.status === "array") {
        var container = (0, javascriptSemanticSlots_js_1.semanticContainer)(value);
        for (var _f = 0, _g = container.slots; _f < _g.length; _f++) {
            var property = _g[_f];
            var propertyPath = __spreadArray(__spreadArray([], path, true), [property.name], false);
            var slot = (0, exports.semanticPropertySlot)(context, binding.bindingId, propertyPath, property);
            if (property.presence === "absent")
                continue;
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                source: target,
                target: slot,
                relation: "writes-property",
                resolution: property.presence === "present" ? "resolved" : "candidate",
            });
            if (property.presence === "present")
                projectValue({
                    context: context,
                    binding: binding,
                    value: property.value,
                    target: slot,
                    path: propertyPath,
                });
        }
        if (container.coverage.status === "partial")
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphUnknown)(context.state, (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
                node_id: target.node_id,
                family: "object-flow",
                relation_kinds: ["writes-property"],
                reason: "ambiguous-target",
                detail: "Initializer container has unknown ".concat(value.status === "object" ? "properties" : "items").concat(container.coverage.omitted === null ? " with an unknown omitted count" : "; ".concat(container.coverage.omitted, " omitted"), "."),
                candidate_node_ids: [target.node_id],
                evidence: (0, JavaScriptSemanticGraphEvidence_js_1.unknownSemanticEvidence)(context.file, (_b = (_a = binding.definitions[0]) === null || _a === void 0 ? void 0 : _a.location) !== null && _b !== void 0 ? _b : null),
            }, context.state.evidenceContexts));
    }
    else if (value.status === "unknown" ||
        value.status === "ambiguous" ||
        value.status === "cycle") {
        var location_1 = (_d = (_c = binding.definitions[0]) === null || _c === void 0 ? void 0 : _c.location) !== null && _d !== void 0 ? _d : null;
        var evidence = (0, JavaScriptSemanticGraphEvidence_js_1.observedSemanticEvidence)(context.file, location_1);
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphUnknown)(context.state, (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
            node_id: target.node_id,
            family: "data-flow",
            relation_kinds: ["defines"],
            reason: value.resourceLimit === undefined
                ? "unknown-value"
                : "resource-limit",
            detail: "".concat(value.reason, " Unknown value at ").concat(role, "."),
            candidate_node_ids: [target.node_id],
            evidence: __assign(__assign({}, evidence), { authority: "unknown", state: "unknown", confidence: "unknown", limitations: [value.reason] }),
        }, context.state.evidenceContexts));
    }
};
var addLiteralNode = function (context, binding, value, role) {
    var _a, _b, _c, _d;
    var encodedValue = JSON.stringify(value);
    var valueDigest = "value-sha256:".concat((0, canonicalDigest_js_1.digestCanonicalValue)(value, "Semantic literal"));
    var valueKey = encodedValue.length <= valueDigest.length ? encodedValue : valueDigest;
    var stringLabel = "string literal";
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "literal",
        // Identity needs an exact value commitment, not another payload copy.
        // Keep the complete literal in properties for queries and Evidence export.
        roleKey: "literal:".concat(binding.bindingId, ":").concat(role, ":").concat(valueKey),
        location: (_b = (_a = binding.definitions[0]) === null || _a === void 0 ? void 0 : _a.location) !== null && _b !== void 0 ? _b : null,
        label: typeof value === "string" && encodedValue.length > stringLabel.length
            ? stringLabel
            : encodedValue,
        functionNodeId: (_d = (_c = context.bindingNodes.get(binding.bindingId)) === null || _c === void 0 ? void 0 : _c.function_node_id) !== null && _d !== void 0 ? _d : null,
        properties: { value: value },
    });
};
/** Create one canonical slot for a root binding and exact static property path. */
var semanticPropertySlot = function (context, objectBindingId, path, fact) {
    var _a, _b, _c, _d;
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "property-slot",
        roleKey: "property:".concat(JSON.stringify([objectBindingId, path])),
        location: null,
        label: fact.name,
        functionNodeId: (_b = (_a = context.bindingNodes.get(objectBindingId)) === null || _a === void 0 ? void 0 : _a.function_node_id) !== null && _b !== void 0 ? _b : null,
        properties: {
            name: fact.name,
            property_path: __spreadArray([], path, true),
            property_pointer: (0, javascriptSemanticSlots_js_1.semanticPropertyPointer)(path),
            object_binding_id: objectBindingId,
            presence: fact.presence,
            value_status: fact.value.status,
            value_coverage: (_d = (_c = (0, javascriptSemanticSlots_js_1.semanticContainer)(fact.value)) === null || _c === void 0 ? void 0 : _c.coverage) !== null && _d !== void 0 ? _d : null,
        },
    });
};
exports.semanticPropertySlot = semanticPropertySlot;
