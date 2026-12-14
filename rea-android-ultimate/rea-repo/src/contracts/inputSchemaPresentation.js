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
exports.presentInputJsonSchema = exports.schemaChildren = exports.schemaArrays = exports.schemaMaps = void 0;
var node_util_1 = require("node:util");
exports.schemaMaps = new Set([
    "$defs",
    "definitions",
    "properties",
    "patternProperties",
    "dependentSchemas",
    "dependencies",
]);
exports.schemaArrays = new Set(["allOf", "anyOf", "oneOf", "prefixItems"]);
exports.schemaChildren = new Set([
    "items",
    "additionalItems",
    "contains",
    "additionalProperties",
    "unevaluatedProperties",
    "unevaluatedItems",
    "propertyNames",
    "not",
    "if",
    "then",
    "else",
]);
var isObject = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var resolveReference = function (root, reference) {
    if (reference === "#")
        return root;
    if (!reference.startsWith("#/"))
        return undefined;
    var value = root;
    for (var _i = 0, _a = reference.slice(2).split("/"); _i < _a.length; _i++) {
        var token = _a[_i];
        var key = token.replaceAll("~1", "/").replaceAll("~0", "~");
        if (!isObject(value) || !Object.hasOwn(value, key))
            return undefined;
        value = value[key];
    }
    return value;
};
var referencedDescription = function (root, schema) {
    var value = schema;
    var active = new Set();
    while (isObject(value)) {
        if (typeof value.description === "string")
            return value.description;
        if (typeof value.$ref !== "string" || active.has(value.$ref))
            return undefined;
        active.add(value.$ref);
        value = resolveReference(root, value.$ref);
    }
    return undefined;
};
var describeSchema = function (schema, root, describeProperty) {
    if (!isObject(schema))
        return schema;
    return Object.fromEntries(Object.entries(schema).map(function (_a) {
        var key = _a[0], value = _a[1];
        if (exports.schemaMaps.has(key) && isObject(value))
            return [
                key,
                Object.fromEntries(Object.entries(value).map(function (_a) {
                    var _b;
                    var name = _a[0], child = _a[1];
                    var described = describeSchema(child, root, describeProperty);
                    if (key !== "properties" || !isObject(described))
                        return [name, described];
                    var description = (_b = referencedDescription(root, described)) !== null && _b !== void 0 ? _b : describeProperty(name);
                    return [
                        name,
                        description === undefined
                            ? described
                            : __assign(__assign({}, described), { description: description }),
                    ];
                })),
            ];
        if (exports.schemaArrays.has(key) && Array.isArray(value))
            return [
                key,
                value.map(function (child) { return describeSchema(child, root, describeProperty); }),
            ];
        if (exports.schemaChildren.has(key))
            return [
                key,
                Array.isArray(value)
                    ? value.map(function (child) {
                        return describeSchema(child, root, describeProperty);
                    })
                    : describeSchema(value, root, describeProperty),
            ];
        // Annotation values and literal const/enum data are not schemas.
        return [key, value];
    }));
};
var objectBranch = function (root, branch) {
    // Reference siblings evaluate separately from the target in 2020-12, so a
    // merged object could accept inputs the branch rejects.
    var resolved = isObject(branch) && typeof branch.$ref === "string"
        ? Object.keys(branch).length === 1
            ? resolveReference(root, branch.$ref)
            : undefined
        : branch;
    return isObject(resolved) &&
        resolved.type === "object" &&
        isObject(resolved.properties)
        ? resolved
        : undefined;
};
var requiredProperties = function (branch) {
    return Array.isArray(branch.required)
        ? branch.required.filter(function (name) { return typeof name === "string"; })
        : [];
};
var sharedRequiredProperties = function (branches) {
    var _a = branches.map(requiredProperties), _b = _a[0], first = _b === void 0 ? [] : _b, others = _a.slice(1);
    return first.filter(function (name) { return others.every(function (names) { return names.includes(name); }); });
};
var inputGroup = function (branch) {
    var _a;
    var required = requiredProperties(branch);
    var optional = Object.keys((_a = branch.properties) !== null && _a !== void 0 ? _a : {})
        .filter(function (name) { return !required.includes(name); })
        .map(function (name) { return "[".concat(name, "]"); });
    return __spreadArray(__spreadArray([], required, true), optional, true).join(" + ");
};
var isBooleanLiteralSchema = function (schema) {
    return isObject(schema) &&
        (typeof schema.const === "boolean" ||
            (Array.isArray(schema.enum) &&
                schema.enum.length > 0 &&
                schema.enum.every(function (value) { return typeof value === "boolean"; })));
};
var isBooleanSchema = function (schema) {
    return isObject(schema) &&
        (schema.type === "boolean" || isBooleanLiteralSchema(schema));
};
var preserveSharedDefault = function (schema, branches) {
    if (schema.default !== undefined)
        return;
    var defaults = branches
        .filter(isObject)
        .map(function (branch) { return branch.default; })
        .filter(function (value) { return value !== undefined; });
    if (defaults.length > 0 &&
        defaults.every(function (value) { return (0, node_util_1.isDeepStrictEqual)(value, defaults[0]); }))
        schema.default = defaults[0];
};
var normalizeAdvertisedSchema = function (value) {
    var _a;
    if (!isObject(value))
        return { schema: value, changed: false };
    var node = __assign({}, value);
    var changed = false;
    var normalizeMap = function (map) {
        return Object.fromEntries(Object.entries(map).map(function (_a) {
            var name = _a[0], child = _a[1];
            var result = normalizeAdvertisedSchema(child);
            changed || (changed = result.changed);
            return [name, result.schema];
        }));
    };
    var normalizeList = function (list) {
        return list.map(function (child) {
            var result = normalizeAdvertisedSchema(child);
            changed || (changed = result.changed);
            return result;
        });
    };
    for (var _i = 0, _b = Object.entries(value); _i < _b.length; _i++) {
        var _c = _b[_i], key = _c[0], child = _c[1];
        if (exports.schemaMaps.has(key) && isObject(child)) {
            node[key] = normalizeMap(child);
        }
        else if (exports.schemaArrays.has(key) &&
            key !== "anyOf" &&
            key !== "oneOf" &&
            Array.isArray(child)) {
            node[key] = normalizeList(child).map(function (result) { return result.schema; });
        }
        else if (exports.schemaChildren.has(key) &&
            key !== "not" &&
            key !== "if" &&
            key !== "then" &&
            key !== "else") {
            var results = Array.isArray(child)
                ? normalizeList(child)
                : [normalizeAdvertisedSchema(child)];
            var nestedChanged = results.some(function (result) { return result.changed; });
            if (key === "contains" &&
                nestedChanged &&
                value.maxContains !== undefined) {
                delete node.contains;
                delete node.minContains;
                delete node.maxContains;
                changed = true;
            }
            else {
                node[key] = Array.isArray(child)
                    ? results.map(function (result) { return result.schema; })
                    : (_a = results[0]) === null || _a === void 0 ? void 0 : _a.schema;
                changed || (changed = nestedChanged);
            }
        }
    }
    if (typeof node.const === "boolean") {
        delete node.const;
        if (node.type === undefined)
            node.type = "boolean";
        changed = true;
    }
    if (Array.isArray(node.enum) &&
        node.enum.length > 0 &&
        node.enum.every(function (item) { return typeof item === "boolean"; })) {
        delete node.enum;
        if (node.type === undefined)
            node.type = "boolean";
        changed = true;
    }
    var negated = Object.hasOwn(value, "not")
        ? normalizeAdvertisedSchema(value.not)
        : undefined;
    if (negated === null || negated === void 0 ? void 0 : negated.changed) {
        // Widening a predicate under `not` narrows the containing schema.
        changed = true;
        delete node.not;
    }
    else if (negated !== undefined) {
        node.not = negated.schema;
    }
    var conditional = Object.hasOwn(value, "if")
        ? normalizeAdvertisedSchema(value.if)
        : undefined;
    var thenBranch = Object.hasOwn(value, "then")
        ? normalizeAdvertisedSchema(value.then)
        : undefined;
    var elseBranch = Object.hasOwn(value, "else")
        ? normalizeAdvertisedSchema(value.else)
        : undefined;
    if (conditional === null || conditional === void 0 ? void 0 : conditional.changed) {
        // Changing the predicate can route canonical-valid inputs into a rejecting branch.
        changed = true;
        delete node.if;
        delete node.then;
        delete node.else;
    }
    else {
        if (conditional !== undefined)
            node.if = conditional.schema;
        if (thenBranch !== undefined) {
            node.then = thenBranch.schema;
            changed || (changed = thenBranch.changed);
        }
        if (elseBranch !== undefined) {
            node.else = elseBranch.schema;
            changed || (changed = elseBranch.changed);
        }
    }
    for (var _d = 0, _e = ["anyOf", "oneOf"]; _d < _e.length; _d++) {
        var combinator = _e[_d];
        var branches = value[combinator];
        if (!Array.isArray(branches))
            continue;
        var normalized = normalizeList(branches);
        var schemas = normalized.map(function (result) { return result.schema; });
        var branchesChanged = normalized.some(function (result) { return result.changed; });
        if (combinator === "oneOf" && branchesChanged) {
            var booleanLiteralsOnly = branches.every(isBooleanLiteralSchema);
            if (booleanLiteralsOnly) {
                node.type = "boolean";
                preserveSharedDefault(node, schemas);
                delete node.oneOf;
                changed = true;
                continue;
            }
            // `anyOf` retains branch guidance without allowing widened branches to
            // reject inputs that were accepted by exactly one canonical branch.
            delete node.oneOf;
            if (Array.isArray(node.anyOf)) {
                var existingAllOf = Array.isArray(node.allOf) ? node.allOf : [];
                node.allOf = __spreadArray(__spreadArray([], existingAllOf, true), [{ anyOf: schemas }], false);
            }
            else {
                node.anyOf = schemas;
            }
            changed = true;
            continue;
        }
        if (branchesChanged &&
            schemas.length > 0 &&
            schemas.every(isBooleanSchema)) {
            node.type = "boolean";
            preserveSharedDefault(node, schemas);
            delete node[combinator];
            changed = true;
            continue;
        }
        node[combinator] = schemas;
        changed || (changed = branchesChanged);
    }
    return { schema: node, changed: changed };
};
// Anthropic tool input schemas reject anyOf, oneOf, and allOf at the root, and
// clients then drop the tool or advertise it without parameters. Present a
// root union of strict object groups as one object whose properties are the
// union of the groups. The canonical Zod schema still enforces the exact group.
var flattenRootObjectUnion = function (root) {
    var _a, _b;
    var anyOf = root.anyOf, oneOf = root.oneOf, rest = __rest(root, ["anyOf", "oneOf"]);
    var alternatives = Array.isArray(anyOf) ? anyOf : oneOf;
    if (!Array.isArray(alternatives) ||
        alternatives.length === 0 ||
        root.properties !== undefined)
        return root;
    var branches = alternatives.map(function (branch) { return objectBranch(root, branch); });
    if (!branches.every(function (branch) { return branch !== undefined; }))
        return root;
    var variants = new Map();
    for (var _i = 0, branches_1 = branches; _i < branches_1.length; _i++) {
        var branch = branches_1[_i];
        var _loop_1 = function (name_1, schema) {
            var known = (_b = variants.get(name_1)) !== null && _b !== void 0 ? _b : [];
            if (!known.some(function (seen) { return (0, node_util_1.isDeepStrictEqual)(seen, schema); }))
                known.push(schema);
            variants.set(name_1, known);
        };
        for (var _c = 0, _d = Object.entries((_a = branch.properties) !== null && _a !== void 0 ? _a : {}); _c < _d.length; _c++) {
            var _e = _d[_c], name_1 = _e[0], schema = _e[1];
            _loop_1(name_1, schema);
        }
    }
    var required = sharedRequiredProperties(branches);
    // A coarse property minimum rejects underspecified objects. Partner fields
    // and exact group membership remain enforced by the canonical runtime parser.
    var fewestRequired = Math.min.apply(Math, branches.map(function (branch) { return requiredProperties(branch).length; }));
    // Groups that differ only in property values add no caller guidance.
    var groups = __spreadArray([], new Set(branches.map(inputGroup)), true);
    var description = [
        typeof rest.description === "string" ? rest.description : undefined,
        groups.length > 1
            ? "Provide a complete input group: ".concat(groups.join("; "), ".")
            : undefined,
    ].filter(function (text) { return text !== undefined; });
    var _dependencies = rest.dependencies, _dependentRequired = rest.dependentRequired, presentation = __rest(rest, ["dependencies", "dependentRequired"]);
    return __assign(__assign(__assign(__assign(__assign(__assign(__assign({}, presentation), { type: "object" }), (description.length > 0 ? { description: description.join(" ") } : {})), { properties: Object.fromEntries(__spreadArray([], variants, true).map(function (_a) {
            var name = _a[0], schemas = _a[1];
            return [
                name,
                schemas.length === 1 ? schemas[0] : { anyOf: schemas },
            ];
        })) }), (required.length > 0 ? { required: required } : {})), (fewestRequired > 0 ? { minProperties: fewestRequired } : {})), (branches.every(function (branch) { return branch.additionalProperties === false; })
        ? { additionalProperties: false }
        : {}));
};
/** Describe canonical input fields and present the root as one object. */
var presentInputJsonSchema = function (root, describeProperty) {
    var flattened = flattenRootObjectUnion(root);
    var described = describeSchema(flattened, flattened, describeProperty);
    if (!isObject(described))
        return normalizeAdvertisedSchema(flattened).schema;
    var _dependencies = described.dependencies, _dependentRequired = described.dependentRequired, presentation = __rest(described, ["dependencies", "dependentRequired"]);
    var rootDependencies = isObject(described.dependentRequired)
        ? described.dependentRequired
        : isObject(described.dependencies)
            ? described.dependencies
            : undefined;
    var dependencyGuidance = rootDependencies === undefined
        ? []
        : Object.entries(rootDependencies).flatMap(function (_a) {
            var property = _a[0], partners = _a[1];
            return Array.isArray(partners) &&
                partners.every(function (partner) { return typeof partner === "string"; })
                ? [
                    "When ".concat(property, " is provided, also provide ").concat(partners.join(" and "), "."),
                ]
                : [];
        });
    if (dependencyGuidance.length === 0)
        return normalizeAdvertisedSchema(presentation).schema;
    var description = __spreadArray([
        typeof presentation.description === "string"
            ? presentation.description
            : undefined
    ], dependencyGuidance, true).filter(function (text) { return text !== undefined; });
    return normalizeAdvertisedSchema(__assign(__assign({}, presentation), { description: description.join(" ") })).schema;
};
exports.presentInputJsonSchema = presentInputJsonSchema;
