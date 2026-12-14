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
Object.defineProperty(exports, "__esModule", { value: true });
exports.firstString = exports.record = exports.parseInterfaceBuilderRecords = exports.interfaceBuilderConnectionFieldNames = exports.isUIKitRuntimeConnectionClass = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("../jsonValue.js");
var recordSchema = zod_1.z.record(zod_1.z.string(), zod_1.z.unknown());
var objectNode = zod_1.z.strictObject({
    id: zod_1.z.string().min(1),
    kind: zod_1.z.enum([
        "view_controller",
        "view",
        "control",
        "constraint",
        "layout_guide",
        "resource",
        "placeholder",
        "external_object",
        "other",
    ]),
    class_name: zod_1.z.string().nullable(),
    name: zod_1.z.string().min(1),
    attributes: zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema),
});
var connection = zod_1.z.strictObject({
    id: zod_1.z.string().min(1),
    kind: zod_1.z.enum(["outlet", "action", "segue", "other"]),
    source_id: zod_1.z.string().min(1),
    destination_id: zod_1.z.string().nullable(),
    label: zod_1.z.string().nullable(),
    attributes: zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema),
});
/** UIKit runtime connection classes store their endpoints and labels under UI-prefixed keys. */
var isUIKitRuntimeConnectionClass = function (className) {
    return /^UIRuntime\w*Connection$/u.test(className);
};
exports.isUIKitRuntimeConnectionClass = isUIKitRuntimeConnectionClass;
/** The connection class selects the source archive field namespace. */
var interfaceBuilderConnectionFieldNames = function (className) {
    return (0, exports.isUIKitRuntimeConnectionClass)(className)
        ? { source: "UISource", destination: "UIDestination", label: "UILabel" }
        : { source: "NSSource", destination: "NSDestination", label: "NSLabel" };
};
exports.interfaceBuilderConnectionFieldNames = interfaceBuilderConnectionFieldNames;
/** Parse ibtool dictionaries or compiled keyed archives into typed records. */
var parseInterfaceBuilderRecords = function (value) {
    var _a;
    var root = (0, exports.record)(value);
    var keyed = parseKeyedArchive(root);
    if (keyed !== null)
        return keyed;
    var objectsRaw = (0, exports.record)(root["com.apple.ibtool.document.objects"]);
    var connectionsRaw = (0, exports.record)(root["com.apple.ibtool.document.connections"]);
    var hierarchyRaw = root["com.apple.ibtool.document.hierarchy"];
    var classesRaw = (0, exports.record)(root["com.apple.ibtool.document.classes"]);
    var objects = [];
    var connections = [];
    var omittedConnections = 0;
    var objectEntries = Object.entries(objectsRaw);
    var _loop_1 = function (id, raw) {
        var attributes = (0, exports.record)(raw);
        var className = (0, exports.firstString)(attributes["customClass"], attributes["class"], attributes["isa"]);
        var label = (0, exports.firstString)(attributes["label"], attributes["title"], attributes["name"], className);
        // class_name, name, and id already carry these values; repeating them in
        // attributes doubled them on every graph node.
        var carried = new Set();
        if (attributes["customClass"] === className)
            carried.add("customClass");
        if (attributes["label"] === label)
            carried.add("label");
        if (attributes["objectID"] === id)
            carried.add("objectID");
        objects.push(objectNode.parse({
            id: id,
            kind: classifyObject(className),
            class_name: className,
            name: label !== null && label !== void 0 ? label : id,
            attributes: jsonSafeRecord(Object.fromEntries(Object.entries(attributes).filter(function (_a) {
                var key = _a[0];
                return !carried.has(key);
            }))),
        }));
    };
    for (var _i = 0, _b = objectEntries.slice(0, 20000); _i < _b.length; _i++) {
        var _c = _b[_i], id = _c[0], raw = _c[1];
        _loop_1(id, raw);
    }
    for (var _d = 0, _e = Object.entries(connectionsRaw); _d < _e.length; _d++) {
        var _f = _e[_d], sourceId = _f[0], rawConnections = _f[1];
        if (!Array.isArray(rawConnections))
            continue;
        for (var _g = 0, _h = rawConnections.entries(); _g < _h.length; _g++) {
            var _j = _h[_g], index = _j[0], raw = _j[1];
            if (connections.length >= 40000) {
                omittedConnections += rawConnections.length - index;
                break;
            }
            var item = (0, exports.record)(raw);
            var type = (_a = (0, exports.firstString)(item.type, item.connectionType)) !== null && _a !== void 0 ? _a : "unknown";
            var destination = (0, exports.firstString)(item["destination-id"], item.destinationId);
            var label = (0, exports.firstString)(item.label, item.selector, item.identifier);
            connections.push(connection.parse({
                id: "".concat(sourceId, ":connection:").concat(index),
                kind: classifyConnection(type),
                source_id: sourceId,
                destination_id: destination,
                label: label,
                attributes: jsonSafeRecord(item),
            }));
        }
    }
    return {
        objects: objects,
        connections: connections,
        hierarchy: Array.isArray(hierarchyRaw) ? hierarchyRaw : [],
        classes: classesRaw,
        objectCount: objectEntries.length,
        omittedObjects: Math.max(0, objectEntries.length - 20000),
        omittedConnections: omittedConnections,
        unresolvedConnections: 0,
        omittedHierarchyReferences: 0,
    };
};
exports.parseInterfaceBuilderRecords = parseInterfaceBuilderRecords;
/**
 * A UID decodes as a one-key `UID` (binary) or `CF$UID` (XML) dictionary with
 * an integer value. Any other dictionary is ordinary archive data.
 */
var archiveUid = function (value) {
    if (typeof value !== "object" || value === null || Array.isArray(value))
        return undefined;
    if (Object.keys(value).length !== 1)
        return undefined;
    var item = (0, exports.record)(value);
    var marker = Object.hasOwn(item, "UID") ? item.UID : item["CF$UID"];
    return typeof marker === "number" && Number.isInteger(marker)
        ? marker
        : undefined;
};
var HIERARCHY_KEY = /(?:subviews|contentview|childviewcontrollers|children|views)$/iu;
/**
 * Read an NSKeyedArchiver object table without expanding it into a tree.
 * Archived objects reference each other freely, including cycles such as a
 * view and its superview, so inlining every reference grows exponentially.
 * A reference instead resolves to the referenced string, or to a stub that
 * names the referenced object; the hierarchy walk visits each object once.
 */
var keyedArchiveTable = function (objectTable) {
    var classNameOf = function (value) {
        var classReference = (0, exports.record)(value).$class;
        var uid = archiveUid(classReference);
        return (0, exports.firstString)((0, exports.record)(uid === undefined ? classReference : objectTable[uid]).$classname);
    };
    /** The string an archived string object holds, if it is one. */
    var archivedString = function (target) {
        var _a;
        if (typeof target === "string")
            return target;
        var text = (0, exports.record)(target)["NS.string"];
        return typeof text === "string" &&
            /^NS(?:Mutable)?String$/u.test((_a = classNameOf(target)) !== null && _a !== void 0 ? _a : "")
            ? text
            : undefined;
    };
    var text = function (value) {
        var uid = archiveUid(value);
        return (0, exports.firstString)(uid === undefined ? value : archivedString(objectTable[uid]));
    };
    var authoredId = function (item) {
        return (0, exports.firstString)(text(item.objectID), text(item["object-id"]));
    };
    var reference = function (uid) {
        // UID 0 is the archived nil.
        var target = uid === 0 ? null : objectTable[uid];
        if (target === undefined || target === null)
            return null;
        if (typeof target !== "object")
            return target;
        var string = archivedString(target);
        if (string !== undefined)
            return string;
        var objectId = authoredId((0, exports.record)(target));
        return __assign(__assign({ archiveUID: uid }, (objectId === null ? {} : { objectID: objectId })), { className: classNameOf(target) });
    };
    /** Resolve one object's own fields, leaving references to other objects as stubs. */
    var resolve = function (value) {
        var uid = archiveUid(value);
        if (uid !== undefined)
            return reference(uid);
        if (Array.isArray(value))
            return value.map(resolve);
        if (typeof value !== "object" || value === null)
            return value;
        var output = {};
        for (var _i = 0, _a = Object.entries(value); _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], child = _b[1];
            if (key === "$class")
                output.className = classNameOf(value);
            else
                output[key] = resolve(child);
        }
        return output;
    };
    var hierarchy = function (start) {
        var omittedReferences = 0;
        var visited = new Set();
        var root = [];
        var pending = [
            { value: start, output: root },
        ];
        var appendNode = function (item, uid, output) {
            var objectId = (0, exports.firstString)(authoredId(item), text(item.id), uid === undefined ? null : String(uid));
            if (objectId === null) {
                for (var _i = 0, _a = Object.entries(item).reverse(); _i < _a.length; _i++) {
                    var _b = _a[_i], key = _b[0], child = _b[1];
                    if (HIERARCHY_KEY.test(key))
                        pending.push({ value: child, output: output });
                }
                return;
            }
            var children = [];
            output.push({ objectID: objectId, children: children });
            for (var _c = 0, _d = Object.entries(item).reverse(); _c < _d.length; _c++) {
                var _e = _d[_c], key = _e[0], child = _e[1];
                if (HIERARCHY_KEY.test(key))
                    pending.push({ value: child, output: children });
            }
        };
        while (pending.length > 0) {
            var entry = pending.pop();
            if (entry === undefined)
                break;
            var value = entry.value, output = entry.output;
            var uid = archiveUid(value);
            if (uid !== undefined) {
                // UID0 is archived nil, not a missing hierarchy object.
                if (uid === 0)
                    continue;
                var target = objectTable[uid];
                if (target === undefined) {
                    omittedReferences += 1;
                    continue;
                }
                if (visited.has(uid))
                    continue;
                visited.add(uid);
                if (Array.isArray(target)) {
                    for (var index = target.length - 1; index >= 0; index -= 1) {
                        var child = target[index];
                        if (child !== undefined)
                            pending.push({ value: child, output: output });
                    }
                    continue;
                }
                if (typeof target !== "object" || target === null)
                    continue;
                var item = (0, exports.record)(target);
                if (archivedArrayClass(item.$class)) {
                    var members = item["NS.objects"];
                    if (Array.isArray(members))
                        for (var index = members.length - 1; index >= 0; index -= 1) {
                            var child = members[index];
                            if (child !== undefined)
                                pending.push({ value: child, output: output });
                        }
                    continue;
                }
                appendNode(item, uid, output);
                continue;
            }
            if (Array.isArray(value)) {
                for (var index = value.length - 1; index >= 0; index -= 1) {
                    var child = value[index];
                    if (child !== undefined)
                        pending.push({ value: child, output: output });
                }
            }
            else if (typeof value === "object" && value !== null) {
                appendNode((0, exports.record)(value), undefined, output);
            }
        }
        return { items: root, omittedReferences: omittedReferences };
    };
    var archivedArrayClass = function (classReference) {
        var uid = archiveUid(classReference);
        var descriptor = (0, exports.record)(uid === undefined ? classReference : objectTable[uid]);
        var classNames = Array.isArray(descriptor.$classes)
            ? descriptor.$classes.filter(function (name) { return typeof name === "string"; })
            : [];
        return (classNames.includes("NSArray") || classNames.includes("NSMutableArray"));
    };
    return { resolve: resolve, hierarchy: hierarchy };
};
/** Project class and connection objects from an NSKeyedArchiver object table. */
var parseKeyedArchive = function (root) {
    var _a, _b;
    if (root.$archiver !== "NSKeyedArchiver" || !Array.isArray(root.$objects))
        return null;
    var objectTable = root.$objects;
    var _c = keyedArchiveTable(objectTable), resolve = _c.resolve, toHierarchy = _c.hierarchy;
    var objects = [];
    var connections = [];
    var objectCount = 0;
    var omittedConnections = 0;
    var unresolvedConnections = 0;
    for (var _i = 0, _d = objectTable.entries(); _i < _d.length; _i++) {
        var _e = _d[_i], index = _e[0], raw = _e[1];
        if (index === 0)
            continue;
        var resolved = (0, exports.record)(resolve(raw));
        var className = (0, exports.firstString)(resolved.className);
        // An archived object names its class with its own `$class` reference;
        // when that reference cannot be resolved the object is still observed,
        // with an unknown class. Scalars and class descriptors are not objects.
        if (className === null && !Object.hasOwn((0, exports.record)(raw), "$class"))
            continue;
        objectCount += 1;
        var fields = Object.fromEntries(Object.entries(resolved).filter(function (_a) {
            var key = _a[0];
            return key !== "className";
        }));
        // Keep the unresolvable class reference itself, e.g. a dangling UID.
        if (className === null)
            fields.$class = (0, exports.record)(raw).$class;
        var authoredId = (0, exports.firstString)(fields.objectID, fields["object-id"]);
        var objectId = authoredId !== null && authoredId !== void 0 ? authoredId : (typeof fields.archiveUID === "number"
            ? String(fields.archiveUID)
            : String(index));
        var kind = classifyObject(className);
        if (objects.length < 20000)
            objects.push(objectNode.parse({
                id: objectId,
                kind: kind,
                class_name: className,
                name: (_a = (0, exports.firstString)(fields.label, fields.title, fields.identifier, fields.accessibilityLabel, className)) !== null && _a !== void 0 ? _a : "object ".concat(String(index)),
                attributes: jsonSafeRecord(fields),
            }));
        if (className !== null &&
            /(?:Outlet|Connection|Segue|ActionConnection|ControlConnector)/iu.test(className)) {
            var controlAction = /ControlConnector/iu.test(className);
            var uiKit = (0, exports.isUIKitRuntimeConnectionClass)(className);
            // AppKit and UIKit archive the same endpoint roles under their own
            // class-specific field namespaces; the source is the outlet owner.
            var connectionFields = (0, exports.interfaceBuilderConnectionFieldNames)(className);
            var source = uiKit
                ? archivedObjectReference(fields[connectionFields.source])
                : firstObjectReference(controlAction ? fields.destination : fields.source, archivedObjectReference(fields[connectionFields.source]), controlAction ? fields.to : fields.from, controlAction ? fields.target : fields.owner);
            if (source === null) {
                // A recognized connector that cannot name its owner is an unresolved
                // connection, not an absent one, and cannot be represented as a
                // connection because connection identity requires a source.
                unresolvedConnections += 1;
                continue;
            }
            var kind_1 = controlAction ? "action" : classifyConnection(className);
            var parsedConnection = connection.parse({
                id: "archive:".concat(objectId),
                kind: kind_1,
                source_id: source,
                destination_id: uiKit
                    ? archivedObjectReference(fields[connectionFields.destination])
                    : firstObjectReference(controlAction ? fields.source : fields.destination, archivedObjectReference(fields[connectionFields.destination]), controlAction ? fields.from : fields.to, controlAction ? fields.owner : fields.target),
                label: uiKit
                    ? (0, exports.firstString)(fields[connectionFields.label])
                    : (0, exports.firstString)(fields.label, fields[connectionFields.label], fields.selector, fields.identifier, fields.action),
                attributes: jsonSafeRecord(fields),
            });
            if (connections.length < 40000)
                connections.push(parsedConnection);
            else
                omittedConnections += 1;
        }
    }
    var top = (0, exports.record)(root.$top);
    var hierarchy = toHierarchy((_b = top.root) !== null && _b !== void 0 ? _b : top.UITopLevelObjectsKey);
    var classes = Object.fromEntries(objectTable.flatMap(function (raw) {
        var item = (0, exports.record)(raw);
        var name = (0, exports.firstString)(item.$classname);
        return name === null
            ? []
            : [
                [
                    name,
                    {
                        superclasses: Array.isArray(item.$classes) ? item.$classes : [],
                    },
                ],
            ];
    }));
    return {
        objects: objects,
        connections: connections,
        hierarchy: hierarchy.items,
        classes: classes,
        objectCount: objectCount,
        omittedObjects: Math.max(0, objectCount - 20000),
        omittedConnections: omittedConnections,
        unresolvedConnections: unresolvedConnections,
        omittedHierarchyReferences: hierarchy.omittedReferences,
    };
};
/** Coerce unknown values to a string-keyed record; non-objects become `{}`. */
var record = function (value) { var _a; return (_a = recordSchema.safeParse(value).data) !== null && _a !== void 0 ? _a : {}; };
exports.record = record;
/** First non-empty string among the candidates, otherwise null. */
var firstString = function () {
    var values = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        values[_i] = arguments[_i];
    }
    for (var _a = 0, values_1 = values; _a < values_1.length; _a++) {
        var value = values_1[_a];
        if (typeof value === "string" && value.length > 0)
            return value;
    }
    return null;
};
exports.firstString = firstString;
/**
 * The node identity of a resolved archive reference: its authored object ID,
 * otherwise its archive UID, which is how the referenced object's node is keyed.
 */
var archivedObjectReference = function (value) {
    var _a;
    var item = (0, exports.record)(value);
    if (typeof item.archiveUID !== "number")
        return null;
    return ((_a = (0, exports.firstString)(item.objectID, item["object-id"])) !== null && _a !== void 0 ? _a : String(item.archiveUID));
};
var firstObjectReference = function () {
    var values = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        values[_i] = arguments[_i];
    }
    for (var _a = 0, values_2 = values; _a < values_2.length; _a++) {
        var value = values_2[_a];
        var direct = (0, exports.firstString)(value);
        if (direct !== null)
            return direct;
        var item = (0, exports.record)(value);
        var objectId = (0, exports.firstString)(item.objectID, item["object-id"], item.id, item.identifier, typeof item.archiveUID === "number" ? String(item.archiveUID) : null);
        if (objectId !== null)
            return objectId;
    }
    return null;
};
var classifyObject = function (className) {
    var _a;
    var value = (_a = className === null || className === void 0 ? void 0 : className.toLowerCase()) !== null && _a !== void 0 ? _a : "";
    if (value.includes("constraint"))
        return "constraint";
    if (value.includes("layoutguide"))
        return "layout_guide";
    if (value.includes("placeholder") ||
        value.includes("firstresponder") ||
        value === "uiproxyobject")
        return "placeholder";
    if (value.includes("image") ||
        value.includes("color") ||
        value.includes("font"))
        return "resource";
    if (value.includes("external"))
        return "external_object";
    if (value.includes("viewcontroller") || value.includes("windowcontroller"))
        return "view_controller";
    if (value.includes("button") ||
        value.includes("control") ||
        value.includes("textfield") ||
        value.includes("slider") ||
        value.includes("menuitem"))
        return "control";
    if (value.includes("view") ||
        value.includes("window") ||
        value.includes("cell"))
        return "view";
    return "other";
};
var classifyConnection = function (type) {
    var value = type.toLowerCase();
    if (value.includes("outlet"))
        return "outlet";
    if (value.includes("action") || value.includes("eventconnection"))
        return "action";
    if (value.includes("segue"))
        return "segue";
    return "other";
};
var jsonSafeRecord = function (value) {
    return Object.fromEntries(Object.entries(value).flatMap(function (_a) {
        var key = _a[0], item = _a[1];
        try {
            var serialized = JSON.stringify(item);
            if (serialized === undefined)
                return [];
            var parsed = jsonValue_js_1.jsonValueSchema.safeParse(JSON.parse(serialized));
            return parsed.success ? [[key, parsed.data]] : [];
        }
        catch (cause) {
            // Unserializable entries are omitted from the record.
            void cause;
            return [];
        }
    }));
};
