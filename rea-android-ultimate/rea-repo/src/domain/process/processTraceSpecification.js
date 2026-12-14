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
exports.processTraceSpecificationSchema = exports.processTraceCardinalityBounds = exports.canonicalTraceJson = exports.processTraceIdentifierSchema = void 0;
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var stringPatterns_js_1 = require("../stringPatterns.js");
var jsonValue_js_1 = require("../jsonValue.js");
var processObservation_js_1 = require("./processObservation.js");
/**
 * A declared trace, event or variant identifier. The specification owns this
 * vocabulary and the comparison result echoes those identifiers verbatim, so
 * the result module must reuse this schema rather than restate the pattern:
 * two bounds on the same identifier would reject the result of an accepted
 * specification.
 */
exports.processTraceIdentifierSchema = zod_1.z
    .string()
    .regex(stringPatterns_js_1.IDENTIFIER_PATTERN);
var cardinalitySchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({ kind: zod_1.z.literal("required") }),
    zod_1.z.strictObject({ kind: zod_1.z.literal("optional") }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("exact"),
        count: zod_1.z.number().int().min(0),
    }),
    zod_1.z
        .strictObject({
        kind: zod_1.z.literal("range"),
        min: zod_1.z.number().int().min(0),
        max: zod_1.z.number().int().min(0),
    })
        .refine(function (_a) {
        var min = _a.min, max = _a.max;
        return min <= max;
    }, {
        message: "cardinality min must not exceed max",
        path: ["min"],
    }),
]);
var eventDeclarationSchema = zod_1.z.strictObject({
    id: exports.processTraceIdentifierSchema,
    source: processObservation_js_1.processObservationSourceSchema,
    exact: jsonValue_js_1.jsonValueSchema,
    ignore_fields: zod_1.z
        .array(zod_1.z.enum([
        "sequence",
        "at_ms",
        "scheduled_at_ms",
        "dispatched_at_ms",
        "elapsed_ms",
    ]))
        .refine(function (values) { return new Set(values).size === values.length; }, {
        message: "ignored event fields must be unique",
    })
        .optional(),
    cardinality: cardinalitySchema.default({ kind: "required" }),
});
var partialOrderLanguageSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("partial_order"),
    happens_before: zod_1.z
        .array(zod_1.z.strictObject({
        before: exports.processTraceIdentifierSchema,
        after: exports.processTraceIdentifierSchema,
    }))
        .default([]),
    not_before: zod_1.z
        .array(zod_1.z.strictObject({
        event: exports.processTraceIdentifierSchema,
        anchor: exports.processTraceIdentifierSchema,
    }))
        .default([]),
    unordered_groups: zod_1.z
        .array(zod_1.z.strictObject({ events: zod_1.z.array(exports.processTraceIdentifierSchema).min(2) }))
        .default([]),
    prefix: zod_1.z.array(exports.processTraceIdentifierSchema).default([]),
    suffix: zod_1.z.array(exports.processTraceIdentifierSchema).default([]),
});
var finiteTraceTokenSchema = zod_1.z.union([
    exports.processTraceIdentifierSchema,
    zod_1.z.strictObject({ unordered: zod_1.z.array(exports.processTraceIdentifierSchema).min(2) }),
]);
var finiteTraceLanguageSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("finite_traces"),
    variants: zod_1.z
        .array(zod_1.z.strictObject({
        id: exports.processTraceIdentifierSchema,
        trace: zod_1.z.array(finiteTraceTokenSchema),
    }))
        .min(1),
});
var specificationShapeSchema = zod_1.z.strictObject({
    events: zod_1.z.array(eventDeclarationSchema).min(1),
    language: zod_1.z.discriminatedUnion("kind", [
        partialOrderLanguageSchema,
        finiteTraceLanguageSchema,
    ]),
});
var canonicalTraceJson = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("Trace specification contains a non-JSON value");
    return serialized;
};
exports.canonicalTraceJson = canonicalTraceJson;
var processTraceCardinalityBounds = function (cardinality) {
    switch (cardinality.kind) {
        case "required":
            return [1, 1];
        case "optional":
            return [0, 1];
        case "exact":
            return [cardinality.count, cardinality.count];
        case "range":
            return [cardinality.min, cardinality.max];
    }
};
exports.processTraceCardinalityBounds = processTraceCardinalityBounds;
var addReferenceIssue = function (context, known, id, path) {
    if (!known.has(id))
        context.addIssue({
            code: "custom",
            message: "unknown event id: ".concat(id),
            path: path,
        });
};
var pairKey = function (left, right) {
    return left <= right ? "".concat(left, "\0").concat(right) : "".concat(right, "\0").concat(left);
};
var buildAdjacency = function (language, context, known) {
    var _a;
    var adjacency = new Map(__spreadArray([], known, true).map(function (id) { return [id, new Set()]; }));
    for (var _i = 0, _b = language.happens_before.entries(); _i < _b.length; _i++) {
        var _c = _b[_i], index = _c[0], edge = _c[1];
        var path = ["language", "happens_before", index];
        addReferenceIssue(context, known, edge.before, __spreadArray(__spreadArray([], path, true), ["before"], false));
        addReferenceIssue(context, known, edge.after, __spreadArray(__spreadArray([], path, true), ["after"], false));
        if (edge.before === edge.after)
            context.addIssue({
                code: "custom",
                message: "happens-before edges must reference distinct events",
                path: path,
            });
        (_a = adjacency.get(edge.before)) === null || _a === void 0 ? void 0 : _a.add(edge.after);
    }
    return adjacency;
};
var validateNotBefore = function (language, context, known) {
    var pairs = new Set();
    for (var _i = 0, _a = language.not_before.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], constraint = _b[1];
        var path = ["language", "not_before", index];
        addReferenceIssue(context, known, constraint.event, __spreadArray(__spreadArray([], path, true), ["event"], false));
        addReferenceIssue(context, known, constraint.anchor, __spreadArray(__spreadArray([], path, true), ["anchor"], false));
        if (constraint.event === constraint.anchor)
            context.addIssue({
                code: "custom",
                message: "not-before constraints must reference distinct events",
                path: path,
            });
        var key = pairKey(constraint.event, constraint.anchor);
        if (pairs.has(key))
            context.addIssue({
                code: "custom",
                message: "not-before event pairs must be declared once",
                path: path,
            });
        pairs.add(key);
    }
    return pairs;
};
var classifyGraph = function (ids, adjacency) {
    var _a, _b;
    var incoming = new Map(ids.map(function (id) { return [id, 0]; }));
    var hasUnknownSuccessor = false;
    for (var _i = 0, _c = adjacency.values(); _i < _c.length; _i++) {
        var successors = _c[_i];
        for (var _d = 0, successors_1 = successors; _d < successors_1.length; _d++) {
            var successor = successors_1[_d];
            var count = incoming.get(successor);
            if (count === undefined)
                hasUnknownSuccessor = true;
            else
                incoming.set(successor, count + 1);
        }
    }
    var ready = __spreadArray([], incoming, true).flatMap(function (_a) {
        var id = _a[0], count = _a[1];
        return count === 0 ? [id] : [];
    });
    var order = [];
    var unique = true;
    while (ready.length > 0) {
        if (ready.length !== 1)
            unique = false;
        var current = ready.pop();
        if (current === undefined)
            continue;
        order.push(current);
        for (var _e = 0, _f = (_a = adjacency.get(current)) !== null && _a !== void 0 ? _a : []; _e < _f.length; _e++) {
            var successor = _f[_e];
            var count = incoming.get(successor);
            if (count === undefined)
                continue;
            incoming.set(successor, count - 1);
            if (count === 1)
                ready.push(successor);
        }
    }
    if (order.length !== incoming.size)
        return { kind: "cyclic" };
    if (unique && order.length === ids.length && !hasUnknownSuccessor) {
        return {
            kind: "total-order",
            rank: new Map(order.map(function (id, index) { return [id, index]; })),
        };
    }
    var reverseAdjacency = new Map(__spreadArray([], incoming.keys(), true).map(function (id) { return [id, new Set()]; }));
    for (var _g = 0, adjacency_1 = adjacency; _g < adjacency_1.length; _g++) {
        var _h = adjacency_1[_g], before = _h[0], successors = _h[1];
        for (var _j = 0, successors_2 = successors; _j < successors_2.length; _j++) {
            var after = successors_2[_j];
            (_b = reverseAdjacency.get(after)) === null || _b === void 0 ? void 0 : _b.add(before);
        }
    }
    return { kind: "partial-order", reverseAdjacency: reverseAdjacency };
};
var collectReachable = function (origin, adjacency) {
    var _a, _b;
    var seen = new Set();
    var pending = __spreadArray([], ((_a = adjacency.get(origin)) !== null && _a !== void 0 ? _a : []), true);
    while (pending.length > 0) {
        var current = pending.pop();
        if (current === undefined || seen.has(current))
            continue;
        seen.add(current);
        for (var _i = 0, _c = (_b = adjacency.get(current)) !== null && _b !== void 0 ? _b : []; _i < _c.length; _i++) {
            var successor = _c[_i];
            pending.push(successor);
        }
    }
    return seen;
};
var validateUnorderedGroups = function (language, context, known) {
    var _a, _b, _c;
    var memberships = new Map();
    var groups = [];
    var repeatedMemberships = new Map();
    for (var _i = 0, _d = language.unordered_groups.entries(); _i < _d.length; _i++) {
        var _e = _d[_i], groupIndex = _e[0], group = _e[1];
        var path = ["language", "unordered_groups", groupIndex];
        var uniqueIds = new Set();
        var repeatedIds = new Set();
        for (var _f = 0, _g = group.events; _f < _g.length; _f++) {
            var id = _g[_f];
            if (uniqueIds.has(id))
                repeatedIds.add(id);
            else
                uniqueIds.add(id);
        }
        groups.push(uniqueIds);
        for (var _h = 0, repeatedIds_1 = repeatedIds; _h < repeatedIds_1.length; _h++) {
            var id = repeatedIds_1[_h];
            var groupIndexes = (_a = repeatedMemberships.get(id)) !== null && _a !== void 0 ? _a : new Set();
            groupIndexes.add(groupIndex);
            repeatedMemberships.set(id, groupIndexes);
        }
        if (uniqueIds.size !== group.events.length)
            context.addIssue({
                code: "custom",
                message: "unordered groups must not repeat event ids",
                path: __spreadArray(__spreadArray([], path, true), ["events"], false),
            });
        for (var _j = 0, _k = group.events.entries(); _j < _k.length; _j++) {
            var _l = _k[_j], eventIndex = _l[0], id = _l[1];
            addReferenceIssue(context, known, id, __spreadArray(__spreadArray([], path, true), ["events", eventIndex], false));
        }
        var overlaps = new Map();
        for (var _m = 0, uniqueIds_1 = uniqueIds; _m < uniqueIds_1.length; _m++) {
            var id = uniqueIds_1[_m];
            var priorGroups = (_b = memberships.get(id)) !== null && _b !== void 0 ? _b : new Set();
            for (var _o = 0, priorGroups_1 = priorGroups; _o < priorGroups_1.length; _o++) {
                var prior = priorGroups_1[_o];
                overlaps.set(prior, ((_c = overlaps.get(prior)) !== null && _c !== void 0 ? _c : 0) + 1);
            }
            priorGroups.add(groupIndex);
            memberships.set(id, priorGroups);
        }
        if (__spreadArray([], overlaps.values(), true).some(function (count) { return count > 1; }))
            context.addIssue({
                code: "custom",
                message: "unordered event pairs must be declared once",
                path: path,
            });
    }
    var markSharedGroups = function (left, right, conflicts) {
        var _a, _b;
        if (left === right) {
            for (var _i = 0, _c = (_a = repeatedMemberships.get(left)) !== null && _a !== void 0 ? _a : []; _i < _c.length; _i++) {
                var groupIndex = _c[_i];
                conflicts[groupIndex] = true;
            }
            return;
        }
        var rightGroups = memberships.get(right);
        for (var _d = 0, _e = (_b = memberships.get(left)) !== null && _b !== void 0 ? _b : []; _d < _e.length; _d++) {
            var group = _e[_d];
            if ((rightGroups === null || rightGroups === void 0 ? void 0 : rightGroups.has(group)) === true)
                conflicts[group] = true;
        }
    };
    return {
        groups: groups,
        hasPair: function (left, right) {
            var _a;
            if (left === right)
                return memberships.has(left);
            var rightGroups = memberships.get(right);
            for (var _i = 0, _b = (_a = memberships.get(left)) !== null && _a !== void 0 ? _a : []; _i < _b.length; _i++) {
                var group = _b[_i];
                if ((rightGroups === null || rightGroups === void 0 ? void 0 : rightGroups.has(group)) === true)
                    return true;
            }
            return false;
        },
        markDeclaredPairConflicts: function (pairs, conflicts) {
            for (var _i = 0, pairs_1 = pairs; _i < pairs_1.length; _i++) {
                var key = pairs_1[_i];
                var separator = key.indexOf("\0");
                var left = key.slice(0, separator);
                var right = key.slice(separator + 1);
                markSharedGroups(left, right, conflicts);
            }
        },
        markSharedGroups: markSharedGroups,
    };
};
var validateTotalOrderRelations = function (language, graph, unorderedGroups, notBeforePairs, context) {
    for (var _i = 0, _a = language.not_before.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], constraint = _b[1];
        var before = graph.rank.get(constraint.event);
        var after = graph.rank.get(constraint.anchor);
        if (before !== undefined && after !== undefined && before < after)
            context.addIssue({
                code: "custom",
                message: "not-before constraint conflicts with happens-before order",
                path: ["language", "not_before", index],
            });
    }
    var conflicts = new Array(language.unordered_groups.length).fill(false);
    for (var _c = 0, _d = unorderedGroups.groups.entries(); _c < _d.length; _c++) {
        var _e = _d[_c], groupIndex = _e[0], group = _e[1];
        var comparableEvents = 0;
        for (var _f = 0, group_1 = group; _f < group_1.length; _f++) {
            var id = group_1[_f];
            if (graph.rank.has(id) && ++comparableEvents === 2) {
                conflicts[groupIndex] = true;
                break;
            }
        }
    }
    unorderedGroups.markDeclaredPairConflicts(notBeforePairs, conflicts);
    addUnorderedConflictIssues(conflicts, context);
};
var addUnorderedConflictIssues = function (conflicts, context) {
    for (var _i = 0, _a = conflicts.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], groupIndex = _b[0], conflict = _b[1];
        if (conflict)
            context.addIssue({
                code: "custom",
                message: "ordered events cannot also be declared unordered",
                path: ["language", "unordered_groups", groupIndex],
            });
    }
};
var validatePartialOrderRelations = function (ids, language, adjacency, graph, unorderedGroups, notBeforePairs, context) {
    var _a, _b;
    var missingPairCount = 0;
    var firstMissingPair = "";
    var groupConflicts = new Array(language.unordered_groups.length).fill(false);
    unorderedGroups.markDeclaredPairConflicts(notBeforePairs, groupConflicts);
    var notBeforeConflictFlags = new Uint8Array(language.not_before.length);
    var constraintsBySource = new Map();
    for (var _i = 0, _c = language.not_before.entries(); _i < _c.length; _i++) {
        var _d = _c[_i], index = _d[0], constraint = _d[1];
        var indexes = (_a = constraintsBySource.get(constraint.event)) !== null && _a !== void 0 ? _a : [];
        indexes.push(index);
        constraintsBySource.set(constraint.event, indexes);
    }
    // Keep only one origin's forward and backward closure live at a time. Pair
    // iteration stays in declaration order so the count and first missing pair
    // retain the established diagnostic semantics.
    for (var _e = 0, _f = ids.entries(); _e < _f.length; _e++) {
        var _g = _f[_e], leftIndex = _g[0], leftId = _g[1];
        var forward = collectReachable(leftId, adjacency);
        var backward = collectReachable(leftId, graph.reverseAdjacency);
        for (var _h = 0, _j = (_b = constraintsBySource.get(leftId)) !== null && _b !== void 0 ? _b : []; _h < _j.length; _h++) {
            var constraintIndex = _j[_h];
            var constraint = language.not_before[constraintIndex];
            if (constraint !== undefined && forward.has(constraint.anchor))
                notBeforeConflictFlags[constraintIndex] = 1;
        }
        for (var rightIndex = leftIndex + 1; rightIndex < ids.length; rightIndex++) {
            var rightId = ids[rightIndex];
            if (rightId === undefined)
                continue;
            var sameEvent = leftId === rightId;
            var ordered = !sameEvent && (forward.has(rightId) || backward.has(rightId));
            var key = pairKey(leftId, rightId);
            var notBefore = notBeforePairs.has(key);
            var unordered = unorderedGroups.hasPair(leftId, rightId);
            if (ordered || notBefore) {
                if (!sameEvent)
                    unorderedGroups.markSharedGroups(leftId, rightId, groupConflicts);
            }
            if (!ordered && !notBefore && !unordered) {
                if (missingPairCount === 0)
                    firstMissingPair = "".concat(leftId, "/").concat(rightId);
                missingPairCount++;
            }
        }
    }
    for (var _k = 0, _l = notBeforeConflictFlags.entries(); _k < _l.length; _k++) {
        var _m = _l[_k], index = _m[0], conflict = _m[1];
        if (conflict === 1)
            context.addIssue({
                code: "custom",
                message: "not-before constraint conflicts with happens-before order",
                path: ["language", "not_before", index],
            });
    }
    addUnorderedConflictIssues(groupConflicts, context);
    if (missingPairCount > 0)
        context.addIssue({
            code: "custom",
            message: missingPairCount === 1
                ? "event pair ".concat(firstMissingPair, " must be explicitly ordered or unordered")
                : "".concat(String(missingPairCount), " event pairs must be explicitly ordered or unordered; first undeclared pair: ").concat(firstMissingPair),
            path: ["language"],
        });
};
var validatePartialOrder = function (specification, context) {
    if (specification.language.kind !== "partial_order")
        return;
    var ids = specification.events.map(function (_a) {
        var id = _a.id;
        return id;
    });
    var known = new Set(ids);
    var adjacency = buildAdjacency(specification.language, context, known);
    var graph = classifyGraph(ids, adjacency);
    if (graph.kind === "cyclic")
        context.addIssue({
            code: "custom",
            message: "happens-before graph must be acyclic",
            path: ["language"],
        });
    var notBeforePairs = validateNotBefore(specification.language, context, known);
    var unorderedGroups = validateUnorderedGroups(specification.language, context, known);
    // Preserve independent declaration diagnostics on cyclic input. Computing
    // all pair relations cannot establish a valid partial order in that case.
    if (graph.kind === "total-order") {
        validateTotalOrderRelations(specification.language, graph, unorderedGroups, notBeforePairs, context);
    }
    else if (graph.kind === "partial-order") {
        validatePartialOrderRelations(ids, specification.language, adjacency, graph, unorderedGroups, notBeforePairs, context);
    }
    for (var _i = 0, _a = [
        ["prefix", specification.language.prefix],
        ["suffix", specification.language.suffix],
    ]; _i < _a.length; _i++) {
        var _b = _a[_i], kind = _b[0], values = _b[1];
        for (var _c = 0, _d = values.entries(); _c < _d.length; _c++) {
            var _e = _d[_c], index = _e[0], id = _e[1];
            addReferenceIssue(context, known, id, ["language", kind, index]);
        }
    }
};
var countVariantEvents = function (trace) {
    var _a;
    var counts = new Map();
    for (var _i = 0, trace_1 = trace; _i < trace_1.length; _i++) {
        var token = trace_1[_i];
        for (var _b = 0, _c = typeof token === "string" ? [token] : token.unordered; _b < _c.length; _b++) {
            var id = _c[_b];
            counts.set(id, ((_a = counts.get(id)) !== null && _a !== void 0 ? _a : 0) + 1);
        }
    }
    return counts;
};
var validateFiniteTraces = function (specification, context) {
    var _a;
    if (specification.language.kind !== "finite_traces")
        return;
    var known = new Set(specification.events.map(function (_a) {
        var id = _a.id;
        return id;
    }));
    var variantIds = new Set();
    var variantTraces = new Set();
    for (var _i = 0, _b = specification.language.variants.entries(); _i < _b.length; _i++) {
        var _c = _b[_i], variantIndex = _c[0], variant = _c[1];
        var variantPath = ["language", "variants", variantIndex];
        if (variantIds.has(variant.id))
            context.addIssue({
                code: "custom",
                message: "finite trace variant ids must be unique",
                path: __spreadArray(__spreadArray([], variantPath, true), ["id"], false),
            });
        variantIds.add(variant.id);
        var canonicalTrace = (0, exports.canonicalTraceJson)(variant.trace);
        if (variantTraces.has(canonicalTrace))
            context.addIssue({
                code: "custom",
                message: "finite trace variants must not duplicate a trace",
                path: __spreadArray(__spreadArray([], variantPath, true), ["trace"], false),
            });
        variantTraces.add(canonicalTrace);
        for (var _d = 0, _e = variant.trace.entries(); _d < _e.length; _d++) {
            var _f = _e[_d], tokenIndex = _f[0], token = _f[1];
            var values = typeof token === "string" ? [token] : token.unordered;
            for (var _g = 0, _h = values.entries(); _g < _h.length; _g++) {
                var _j = _h[_g], eventIndex = _j[0], id = _j[1];
                addReferenceIssue(context, known, id, __spreadArray(__spreadArray(__spreadArray([], variantPath, true), [
                    "trace",
                    tokenIndex
                ], false), (typeof token === "string" ? [] : ["unordered", eventIndex]), true));
            }
        }
        var counts = countVariantEvents(variant.trace);
        for (var _k = 0, _l = specification.events; _k < _l.length; _k++) {
            var event_1 = _l[_k];
            var _m = (0, exports.processTraceCardinalityBounds)(event_1.cardinality), minimum = _m[0], maximum = _m[1];
            var count = (_a = counts.get(event_1.id)) !== null && _a !== void 0 ? _a : 0;
            if (count < minimum || count > maximum)
                context.addIssue({
                    code: "custom",
                    message: "variant ".concat(variant.id, " violates ").concat(event_1.id, " cardinality"),
                    path: __spreadArray(__spreadArray([], variantPath, true), ["trace"], false),
                });
        }
    }
};
/** Strict, bounded concurrency model for Process Capture observations. */
exports.processTraceSpecificationSchema = specificationShapeSchema.superRefine(function (specification, context) {
    var _a;
    var ids = new Set();
    var predicates = new Set();
    var ignoredFieldsBySource = new Map();
    var _loop_1 = function (index, event_2) {
        if (ids.has(event_2.id))
            context.addIssue({
                code: "custom",
                message: "event ids must be unique",
                path: ["events", index, "id"],
            });
        ids.add(event_2.id);
        var ignoredFields = __spreadArray([], ((_a = event_2.ignore_fields) !== null && _a !== void 0 ? _a : []), true).sort();
        if (ignoredFields.length > 0 &&
            (typeof event_2.exact !== "object" ||
                event_2.exact === null ||
                Array.isArray(event_2.exact)))
            context.addIssue({
                code: "custom",
                message: "ignored schedule fields require an exact object payload",
                path: ["events", index, "ignore_fields"],
            });
        var ignoredKey = (0, exports.canonicalTraceJson)(ignoredFields);
        var priorIgnoredKey = ignoredFieldsBySource.get(event_2.source);
        if (priorIgnoredKey !== undefined && priorIgnoredKey !== ignoredKey)
            context.addIssue({
                code: "custom",
                message: "events from one source must use the same ignored schedule fields",
                path: ["events", index, "ignore_fields"],
            });
        ignoredFieldsBySource.set(event_2.source, ignoredKey);
        if (ignoredFields.some(function (field) {
            return typeof event_2.exact === "object" &&
                event_2.exact !== null &&
                !Array.isArray(event_2.exact) &&
                field in event_2.exact;
        }))
            context.addIssue({
                code: "custom",
                message: "exact payload must omit every ignored schedule field",
                path: ["events", index, "exact"],
            });
        var predicate = "".concat(event_2.source, "\0").concat((0, exports.canonicalTraceJson)((0, processObservation_js_1.comparableProcessObservationPayload)(event_2.exact, ignoredFields)));
        if (predicates.has(predicate))
            context.addIssue({
                code: "custom",
                message: "exact event predicates must not overlap",
                path: ["events", index],
            });
        predicates.add(predicate);
    };
    for (var _i = 0, _b = specification.events.entries(); _i < _b.length; _i++) {
        var _c = _b[_i], index = _c[0], event_2 = _c[1];
        _loop_1(index, event_2);
    }
    validatePartialOrder(specification, context);
    validateFiniteTraces(specification, context);
});
