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
exports.mergeNibHierarchies = exports.projectNibViewHierarchy = void 0;
/** Project encoded view parents; archive owners are not inferred view parents. */
var projectNibViewHierarchy = function (objects, retainedIds, reserveNode, maxNodes) {
    var _a, _b;
    if (reserveNode === void 0) { reserveNode = function () { return true; }; }
    if (maxNodes === void 0) { maxNodes = 20000; }
    var _c = collectNibParents(objects, retainedIds), parents = _c.parents, involved = _c.involved, invalid = _c.invalid;
    if (parents.size === 0)
        return { hierarchy: null, omitted: invalid };
    var children = new Map();
    for (var _i = 0, parents_1 = parents; _i < parents_1.length; _i++) {
        var _d = parents_1[_i], child = _d[0], parent_1 = _d[1];
        if (!retainedIds.has(parent_1) || !retainedIds.has(child))
            continue;
        var siblings = (_a = children.get(parent_1)) !== null && _a !== void 0 ? _a : [];
        siblings.push(child);
        children.set(parent_1, siblings);
    }
    var roots = [];
    var pending = [];
    for (var _e = 0, involved_1 = involved; _e < involved_1.length; _e++) {
        var id = involved_1[_e];
        if (!parents.has(id))
            pending.push({ id: id, depth: 0, output: roots });
    }
    var visited = new Set();
    while (pending.length > 0) {
        var item = pending.pop();
        if (item === undefined)
            break;
        if (visited.has(item.id) ||
            item.depth > 128 ||
            visited.size >= maxNodes ||
            !reserveNode())
            continue;
        visited.add(item.id);
        var node = { objectID: String(item.id), children: [] };
        item.output.push(node);
        for (var _f = 0, _g = __spreadArray([], ((_b = children.get(item.id)) !== null && _b !== void 0 ? _b : []), true).reverse(); _f < _g.length; _f++) {
            var child = _g[_f];
            pending.push({ id: child, depth: item.depth + 1, output: node.children });
        }
    }
    return {
        hierarchy: roots,
        omitted: involved.size - visited.size + invalid,
    };
};
exports.projectNibViewHierarchy = projectNibViewHierarchy;
/** Add encoded parent links once; conflicting legacy parents remain unknown. */
var mergeNibHierarchies = function (legacy, recovered, reserveNode, maxNodes) {
    if (reserveNode === void 0) { reserveNode = function () { return true; }; }
    if (maxNodes === void 0) { maxNodes = 20000; }
    var existing = new Map();
    var owners = new Map();
    var parents = new Map();
    var pending = legacy.map(function (node) { return ({
        node: node,
        output: legacy,
        parent: null,
    }); });
    var _loop_1 = function () {
        var entry = pending.pop();
        if (entry === undefined || existing.has(entry.node.objectID))
            return "continue";
        existing.set(entry.node.objectID, entry.node);
        owners.set(entry.node.objectID, entry.output);
        if (entry.parent !== null)
            parents.set(entry.node.objectID, entry.parent);
        pending.push.apply(pending, entry.node.children.map(function (node) { return ({
            node: node,
            output: entry.node.children,
            parent: entry.node.objectID,
        }); }));
    };
    while (pending.length > 0) {
        _loop_1();
    }
    var omitted = 0;
    var additions = recovered.map(function (node) { return ({
        node: node,
        output: legacy,
        parent: null,
    }); });
    while (additions.length > 0) {
        var entry = additions.pop();
        if (entry === undefined)
            break;
        var target = existing.get(entry.node.objectID);
        if (target === undefined) {
            if (existing.size >= maxNodes || !reserveNode()) {
                omitted += 1;
                continue;
            }
            target = { objectID: entry.node.objectID, children: [] };
            existing.set(target.objectID, target);
            entry.output.push(target);
            owners.set(target.objectID, entry.output);
            if (entry.parent !== null)
                parents.set(target.objectID, entry.parent);
        }
        else if (entry.parent !== null &&
            owners.get(target.objectID) !== entry.output) {
            var owner = owners.get(target.objectID);
            if (owner !== legacy ||
                wouldCycle(target.objectID, entry.parent, parents)) {
                omitted += 1;
            }
            else {
                owner.splice(owner.indexOf(target), 1);
                entry.output.push(target);
                owners.set(target.objectID, entry.output);
                parents.set(target.objectID, entry.parent);
            }
        }
        for (var _i = 0, _a = __spreadArray([], entry.node.children, true).reverse(); _i < _a.length; _i++) {
            var node = _a[_i];
            additions.push({
                node: node,
                output: target.children,
                parent: target.objectID,
            });
        }
    }
    return { hierarchy: legacy, omitted: omitted };
};
exports.mergeNibHierarchies = mergeNibHierarchies;
var wouldCycle = function (child, parent, parents) {
    var seen = new Set();
    var current = parent;
    while (current !== undefined && !seen.has(current)) {
        if (current === child)
            return true;
        seen.add(current);
        current = parents.get(current);
    }
    return false;
};
var reference = function (value) {
    if (typeof value !== "object" || value === null || Array.isArray(value))
        return null;
    return typeof value.$nib_object_ref === "number"
        ? value.$nib_object_ref
        : null;
};
var collectNibParents = function (objects, retainedIds) {
    var parents = new Map();
    var involved = new Set();
    var invalid = 0;
    for (var _i = 0, objects_1 = objects; _i < objects_1.length; _i++) {
        var object = objects_1[_i];
        if (!retainedIds.has(object.id))
            continue;
        var child = reference(object.values.NSWindowView);
        if (object.class_name.replace(/\0+$/u, "") === "NSWindowTemplate" &&
            invalidReference(object.values.NSWindowView))
            invalid += 1;
        if (object.class_name.replace(/\0+$/u, "") === "NSWindowTemplate" &&
            child !== null) {
            parents.set(child, object.id);
            involved.add(object.id);
            involved.add(child);
        }
        var parent_2 = reference(object.values.NSSuperview);
        if (invalidReference(object.values.NSSuperview))
            invalid += 1;
        if (parent_2 === null)
            continue;
        parents.set(object.id, parent_2);
        involved.add(object.id);
        if (retainedIds.has(parent_2))
            involved.add(parent_2);
    }
    return { parents: parents, involved: involved, invalid: invalid };
};
var invalidReference = function (value) {
    return value !== undefined && value !== null && reference(value) === null;
};
