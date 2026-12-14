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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.presentAdvertisedInputSchema = exports.compactAdvertisedInputSchema = void 0;
var inputSchemaPresentation_js_1 = require("./inputSchemaPresentation.js");
// Kimi expands schema-local references before sending tools to Moonshot.
// Compact advertisements must fit after expansion, independently of client
// reference handling. Canonical server-side validation remains unchanged.
/** Annotation keys that carry guidance but no validation semantics. */
var annotationKeys = new Set(["description", "examples", "default", "title"]);
/** Keys whose values are literal data, never nested schemas to rewrite. */
var dataKeys = new Set(["const", "enum", "examples", "default"]);
var definitionKeys = new Set(["$defs", "definitions"]);
// An empty schema accepts every JSON value. Kimi otherwise infers string.
var jsonValueTypes = [
    "null",
    "boolean",
    "object",
    "array",
    "number",
    "string",
];
// An empty item schema accepts every JSON value, including arbitrarily nested
// arrays, while satisfying clients that require `items` for array types.
var jsonValueSchema = function () { return ({ type: __spreadArray([], jsonValueTypes, true), items: {} }); };
var isSchemaObject = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var serializedBytes = function (value) {
    return Buffer.byteLength(JSON.stringify(value), "utf8");
};
var schemaDepth = function (value, depth) {
    if (depth === void 0) { depth = 0; }
    if (Array.isArray(value))
        return Math.max.apply(Math, __spreadArray([depth], value.map(function (child) { return schemaDepth(child, depth + 1); }), false));
    if (!isSchemaObject(value))
        return depth;
    return Math.max.apply(Math, __spreadArray([depth], Object.values(value).map(function (child) { return schemaDepth(child, depth + 1); }), false));
};
/** Strict clients commonly reject advertised schemas deeper than ten nodes. */
var COMPACT_SCHEMA_MAX_DEPTH = 10;
/** Rewrite every schema-valued position; literal data stays opaque. */
var rebuildSchemaPositions = function (node, rebuild) {
    if (Array.isArray(node))
        return node.map(function (child) { return rebuild(child); });
    if (!isSchemaObject(node))
        return node;
    var out = {};
    for (var _i = 0, _a = Object.entries(node); _i < _a.length; _i++) {
        var _b = _a[_i], key = _b[0], value = _b[1];
        if (dataKeys.has(key)) {
            out[key] = value;
            continue;
        }
        if (inputSchemaPresentation_js_1.schemaMaps.has(key) && isSchemaObject(value)) {
            out[key] = Object.fromEntries(Object.entries(value).map(function (_a) {
                var name = _a[0], child = _a[1];
                return [name, rebuild(child)];
            }));
            continue;
        }
        if (inputSchemaPresentation_js_1.schemaArrays.has(key) && Array.isArray(value)) {
            out[key] = value.map(function (child) { return rebuild(child); });
            continue;
        }
        if (inputSchemaPresentation_js_1.schemaChildren.has(key)) {
            out[key] = Array.isArray(value)
                ? value.map(function (child) { return rebuild(child); })
                : rebuild(value);
            continue;
        }
        out[key] = value;
    }
    return out;
};
/**
 * Drop annotation prose from every subschema while preserving all validation
 * keywords. The root keeps its own description because the root-union
 * projection encodes accepted input groups there; the root's echoed literal
 * examples leave with the rest of the annotation prose.
 */
var stripAnnotations = function (schema) {
    var rebuilt = rebuildSchemaPositions(schema, stripChildAnnotations);
    var out = {};
    for (var _i = 0, _a = Object.entries(rebuilt); _i < _a.length; _i++) {
        var _b = _a[_i], key = _b[0], value = _b[1];
        if (annotationKeys.has(key) && key !== "description")
            continue;
        out[key] = value;
    }
    return out;
};
var stripChildAnnotations = function (child) {
    var rebuilt = rebuildSchemaPositions(child, stripChildAnnotations);
    if (!isSchemaObject(rebuilt))
        return rebuilt;
    var kept = {};
    for (var _i = 0, _a = Object.entries(rebuilt); _i < _a.length; _i++) {
        var _b = _a[_i], key = _b[0], value = _b[1];
        if (!annotationKeys.has(key))
            kept[key] = value;
    }
    return kept;
};
var resolveLocalReference = function (root, reference) {
    if (reference === "#")
        return root;
    if (!reference.startsWith("#/"))
        return undefined;
    var value = root;
    for (var _i = 0, _a = reference.slice(2).split("/"); _i < _a.length; _i++) {
        var token = _a[_i];
        var key = token.replaceAll("~1", "/").replaceAll("~0", "~");
        if (!isSchemaObject(value) || !Object.hasOwn(value, key))
            return undefined;
        value = value[key];
    }
    return value;
};
/** Stop serialization at the budget before allocating an expanded schema. */
var inlineWithinBudget = function (root, budgetBytes) {
    var resolved = true;
    function serialize(value, position, active) {
        var _i, _a, _b, index, child, target, $ref, siblings, first, _c, _d, _e, key, child, childPosition;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    if (!Array.isArray(value)) return [3 /*break*/, 9];
                    return [4 /*yield*/, "["];
                case 1:
                    _f.sent();
                    _i = 0, _a = value.entries();
                    _f.label = 2;
                case 2:
                    if (!(_i < _a.length)) return [3 /*break*/, 7];
                    _b = _a[_i], index = _b[0], child = _b[1];
                    if (!(index > 0)) return [3 /*break*/, 4];
                    return [4 /*yield*/, ","];
                case 3:
                    _f.sent();
                    _f.label = 4;
                case 4: return [5 /*yield**/, __values(serialize(child, position, active))];
                case 5:
                    _f.sent();
                    _f.label = 6;
                case 6:
                    _i++;
                    return [3 /*break*/, 2];
                case 7: return [4 /*yield*/, "]"];
                case 8:
                    _f.sent();
                    return [3 /*break*/, 25];
                case 9:
                    if (!isSchemaObject(value)) return [3 /*break*/, 23];
                    if (!(position === "schema" && Object.keys(value).length === 0)) return [3 /*break*/, 11];
                    return [4 /*yield*/, JSON.stringify(jsonValueSchema())];
                case 10:
                    _f.sent();
                    return [2 /*return*/];
                case 11:
                    if (!(position === "schema" && typeof value.$ref === "string")) return [3 /*break*/, 13];
                    target = resolveLocalReference(root, value.$ref);
                    if (target === undefined || active.has(value.$ref)) {
                        resolved = false;
                        return [2 /*return*/];
                    }
                    $ref = value.$ref, siblings = __rest(value, ["$ref"]);
                    // Reference siblings are independent constraints in draft 2020-12.
                    // Merging their keys into the target would overwrite validation rules.
                    return [5 /*yield**/, __values(serialize(Object.keys(siblings).length === 0
                            ? target
                            : { allOf: [target, siblings] }, "schema", new Set(__spreadArray(__spreadArray([], active, true), [$ref], false))))];
                case 12:
                    // Reference siblings are independent constraints in draft 2020-12.
                    // Merging their keys into the target would overwrite validation rules.
                    _f.sent();
                    return [2 /*return*/];
                case 13: return [4 /*yield*/, "{"];
                case 14:
                    _f.sent();
                    first = true;
                    _c = 0, _d = Object.entries(value);
                    _f.label = 15;
                case 15:
                    if (!(_c < _d.length)) return [3 /*break*/, 21];
                    _e = _d[_c], key = _e[0], child = _e[1];
                    if (position === "schema" && definitionKeys.has(key))
                        return [3 /*break*/, 20];
                    if (!!first) return [3 /*break*/, 17];
                    return [4 /*yield*/, ","];
                case 16:
                    _f.sent();
                    _f.label = 17;
                case 17:
                    first = false;
                    return [4 /*yield*/, JSON.stringify(key) + ":"];
                case 18:
                    _f.sent();
                    childPosition = position === "map"
                        ? "schema"
                        : position === "schema" && inputSchemaPresentation_js_1.schemaMaps.has(key)
                            ? "map"
                            : position === "schema" &&
                                (inputSchemaPresentation_js_1.schemaArrays.has(key) || inputSchemaPresentation_js_1.schemaChildren.has(key))
                                ? "schema"
                                : "data";
                    return [5 /*yield**/, __values(serialize(child, childPosition, active))];
                case 19:
                    _f.sent();
                    _f.label = 20;
                case 20:
                    _c++;
                    return [3 /*break*/, 15];
                case 21: return [4 /*yield*/, "}"];
                case 22:
                    _f.sent();
                    return [3 /*break*/, 25];
                case 23: return [4 /*yield*/, JSON.stringify(value)];
                case 24:
                    _f.sent();
                    _f.label = 25;
                case 25: return [2 /*return*/];
            }
        });
    }
    var chunks = [];
    var bytes = 0;
    for (var _i = 0, _a = serialize(root, "schema", new Set()); _i < _a.length; _i++) {
        var chunk = _a[_i];
        bytes += Buffer.byteLength(chunk, "utf8");
        if (bytes > budgetBytes || !resolved)
            return undefined;
        chunks.push(chunk);
    }
    return resolved
        ? JSON.parse(chunks.join(""))
        : undefined;
};
/** Preserve every possible type, including referenced and nullable unions. */
var detectedTypes = function (schema, root, active) {
    if (active === void 0) { active = new Set(); }
    if (!isSchemaObject(schema))
        return undefined;
    if (typeof schema.$ref === "string") {
        if (active.has(schema.$ref))
            return undefined;
        return detectedTypes(resolveLocalReference(root, schema.$ref), root, new Set(__spreadArray(__spreadArray([], active, true), [schema.$ref], false)));
    }
    if (typeof schema.type === "string")
        return [schema.type];
    if (Array.isArray(schema.type) &&
        schema.type.every(function (type) { return typeof type === "string"; }))
        return schema.type;
    var alternatives = Array.isArray(schema.anyOf)
        ? schema.anyOf
        : Array.isArray(schema.oneOf)
            ? schema.oneOf
            : [];
    if (alternatives.length === 0)
        return undefined;
    var types = alternatives.map(function (branch) {
        return detectedTypes(branch, root, active);
    });
    if (types.some(function (type) { return type === undefined; }))
        return undefined;
    return __spreadArray([], new Set(types.flatMap(function (type) { return type !== null && type !== void 0 ? type : []; })), true);
};
var REDUCED_ANNOTATION = "Advertised in reduced form by the compact input schema profile; the server still validates complete canonical inputs.";
/**
 * Present only the root property shape with per-property guidance. Used for
 * schemas whose validation structure alone exceeds the compact budget; the
 * canonical schema still rejects malformed calls server-side.
 */
var reduceToShallowProperties = function (schema) {
    var properties = isSchemaObject(schema.properties) ? schema.properties : {};
    var description = __spreadArray(__spreadArray([
        typeof schema.description === "string" ? schema.description : undefined
    ], Object.entries(isSchemaObject(schema.dependentRequired)
        ? schema.dependentRequired
        : isSchemaObject(schema.dependencies)
            ? schema.dependencies
            : {}).flatMap(function (_a) {
        var property = _a[0], partners = _a[1];
        return Array.isArray(partners) &&
            partners.every(function (partner) { return typeof partner === "string"; })
            ? [
                "When ".concat(property, " is provided, also provide ").concat(partners.join(" and "), "."),
            ]
            : [];
    }), true), [
        REDUCED_ANNOTATION,
    ], false).filter(function (text) { return text !== undefined; })
        .join(" ");
    var shallow = Object.fromEntries(Object.entries(properties).map(function (_a) {
        var name = _a[0], value = _a[1];
        var types = detectedTypes(value, schema);
        var type = (types === null || types === void 0 ? void 0 : types.length) === 1 ? types[0] : types;
        var description = isSchemaObject(value) && typeof value.description === "string"
            ? { description: value.description }
            : {};
        return [
            name,
            __assign(__assign(__assign({}, (type === undefined ? {} : { type: type })), ((types === null || types === void 0 ? void 0 : types.includes("array")) ? { items: jsonValueSchema() } : {})), description),
        ];
    }));
    return __assign(__assign(__assign(__assign(__assign({}, (typeof schema.$schema === "string" ? { $schema: schema.$schema } : {})), { type: "object", description: description, properties: shallow }), (Array.isArray(schema.required)
        ? { required: __spreadArray([], schema.required, true) }
        : {})), (typeof schema.minProperties === "number"
        ? { minProperties: schema.minProperties }
        : {})), (schema.additionalProperties === false
        ? { additionalProperties: false }
        : {}));
};
/**
 * Render an advertised input schema within a per-schema byte budget for
 * providers that validate the literal serialized schema size. Validation
 * keywords and the canonical contract are preserved; only
 * annotation prose and, for structurally oversized schemas, nested
 * validation detail leave the advertised form.
 */
var compactAdvertisedInputSchema = function (schema, budgetBytes) {
    var inline = inlineWithinBudget(stripAnnotations(schema), budgetBytes);
    if (inline !== undefined && schemaDepth(inline) <= COMPACT_SCHEMA_MAX_DEPTH)
        return { schema: inline, presentation: "inline" };
    var reduced = reduceToShallowProperties(schema);
    if (serializedBytes(reduced) <= budgetBytes)
        return { schema: reduced, presentation: "reduced" };
    // A future contract with an extreme root-property count still advertises
    // an honest, budget-fitting shape instead of an oversized one.
    return {
        schema: reduceToShallowProperties({
            type: "object",
            description: (typeof schema.description === "string"
                ? "".concat(schema.description, " ")
                : "") + REDUCED_ANNOTATION,
        }),
        presentation: "reduced",
    };
};
exports.compactAdvertisedInputSchema = compactAdvertisedInputSchema;
/** Return the JSON schema clients receive for the selected input presentation. */
var presentAdvertisedInputSchema = function (schema, compactPresentation) {
    return compactPresentation === undefined
        ? schema
        : (0, exports.compactAdvertisedInputSchema)(schema, compactPresentation.budgetBytes)
            .schema;
};
exports.presentAdvertisedInputSchema = presentAdvertisedInputSchema;
