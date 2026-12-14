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
exports.createJavaScriptGraphqlScan = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
/**
 * Find source-body string values owned by a GraphQL Source-shaped literal.
 * A later duplicate or spread can make the effective `body` unknown, but the
 * earlier strings still belong to this object and must not become standalone
 * operation findings during the string scan.
 */
var graphqlSourceBodyLiterals = function (node) {
    var hasLocationOffset = node.properties.some(function (property) {
        return t.isObjectProperty(property) &&
            (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed) ===
                "locationOffset";
    });
    if (!hasLocationOffset)
        return undefined;
    var bodyStrings = function (object) {
        return object.properties.flatMap(function (property) {
            return t.isObjectProperty(property) &&
                (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed) === "body" &&
                t.isStringLiteral(property.value)
                ? [property.value]
                : [];
        });
    };
    var bodies = bodyStrings(node);
    // Inline object spreads can own additional body values which the surrounding
    // Source object may select. Include only body-key string literals from those
    // spread values; ordinary strings elsewhere in the object remain scannable.
    var visited = new WeakSet();
    visited.add(node);
    var pending = node.properties.flatMap(function (property) {
        if (!t.isSpreadElement(property))
            return [];
        var spread = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(property.argument).node;
        return t.isObjectExpression(spread) ? [spread] : [];
    });
    while (pending.length > 0) {
        var current = pending.pop();
        if (current === undefined || visited.has(current))
            continue;
        visited.add(current);
        bodies.push.apply(bodies, bodyStrings(current));
        for (var _i = 0, _a = current.properties; _i < _a.length; _i++) {
            var property = _a[_i];
            if (t.isSpreadElement(property)) {
                var spread = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(property.argument).node;
                if (t.isObjectExpression(spread))
                    pending.push(spread);
            }
        }
    }
    return bodies.length === 0 ? undefined : bodies;
};
var GRAPHQL_OPERATION_TYPES = new Set([
    "query",
    "mutation",
    "subscription",
]);
// GraphQL October 2021 §2.1.7: ignored BOM, tab/space, line endings, commas;
// comments are consumed separately below.
var isGraphqlIgnoredCharacter = function (character) {
    return character === "," ||
        character === "\uFEFF" ||
        character === "\t" ||
        character === " " ||
        character === "\n" ||
        character === "\r";
};
/** Return the first offset after GraphQL ignored tokens. */
var skipGraphqlIgnored = function (text, start) {
    var limit = text.length;
    var index = start;
    while (index < limit) {
        var character = text.charAt(index);
        if (isGraphqlIgnoredCharacter(character))
            index += 1;
        else if (character === "#") {
            while (index < limit && !/[\n\r]/u.test(text.charAt(index)))
                index += 1;
        }
        else
            break;
    }
    return index;
};
var graphqlNameAt = function (text, index) {
    var _a;
    var name = (_a = /^[_A-Za-z][_0-9A-Za-z]*/u.exec(text.slice(index))) === null || _a === void 0 ? void 0 : _a[0];
    return name === undefined
        ? undefined
        : { value: name, end: index + name.length };
};
/** Recover a named operation from GraphQL document text. */
var graphqlOperationFromText = function (text) {
    var type = graphqlNameAt(text, skipGraphqlIgnored(text, 0));
    if (type === undefined || !GRAPHQL_OPERATION_TYPES.has(type.value))
        return undefined;
    var name = graphqlNameAt(text, skipGraphqlIgnored(text, type.end));
    if (name === undefined)
        return undefined;
    var index = skipGraphqlIgnored(text, name.end);
    var next = text.charAt(index);
    // Keep the existing bounded recognition scope: a named operation followed
    // by variable definitions, a directive, or a selection set with a field.
    var hasHeader = next === "("
        ? text.charAt(skipGraphqlIgnored(text, index + 1)) === "$"
        : (next === "@" || next === "{") &&
            graphqlNameAt(text, skipGraphqlIgnored(text, index + 1)) !== undefined;
    return hasHeader
        ? { value: name.value, mechanism: "graphql:".concat(type.value) }
        : undefined;
};
/** Recover a named operation from a precompiled GraphQL document object. */
var graphqlOperationFromDocumentNode = function (node) {
    if ((0, javascriptAstValues_js_1.semanticFinalObjectStringProperty)(node, "kind") !== "OperationDefinition")
        return undefined;
    var type = (0, javascriptAstValues_js_1.semanticFinalObjectStringProperty)(node, "operation");
    if (type === undefined || !GRAPHQL_OPERATION_TYPES.has(type))
        return undefined;
    var name = (0, javascriptAstValues_js_1.semanticFinalObjectProperty)(node, "name");
    if (!t.isObjectExpression(name) ||
        (0, javascriptAstValues_js_1.semanticFinalObjectStringProperty)(name, "kind") !== "Name")
        return undefined;
    var value = (0, javascriptAstValues_js_1.semanticFinalObjectStringProperty)(name, "value");
    return value === undefined
        ? undefined
        : { value: value, mechanism: "graphql:".concat(type) };
};
/** One private constant owns its initializer; exported or projected values do not. */
var graphqlPrivateBinding = function (node, state, sourceType) {
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
    if (binding === undefined || binding.mutable)
        return undefined;
    var scope = state.scopesById.get(binding.scopeId);
    if (scope === undefined ||
        (scope.kind === "program" && sourceType !== "module"))
        return undefined;
    var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
    if ((initializer === null || initializer === void 0 ? void 0 : initializer.projection.length) !== 0)
        return undefined;
    var declaration = state.parentsByNode.get(initializer.node);
    var statement = t.isVariableDeclarator(declaration)
        ? state.parentsByNode.get(declaration)
        : undefined;
    return t.isVariableDeclaration(statement) &&
        !t.isExportNamedDeclaration(state.parentsByNode.get(statement))
        ? { binding: binding, initializer: initializer }
        : undefined;
};
/** Resolve potential metadata ownership; references must still prove exclusivity. */
var graphqlSourceObjectValue = function (node, index, dependencies) {
    if (node === undefined)
        return undefined;
    var state = index.bindings;
    var visited = new Set();
    while (node !== undefined && !visited.has(node)) {
        visited.add(node);
        node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
        if (t.isObjectExpression(node))
            return node;
        if (!t.isIdentifier(node))
            return undefined;
        var owner = graphqlPrivateBinding(node, state, index.sourceType);
        if (owner === undefined)
            return undefined;
        var binding = owner.binding, initializer = owner.initializer;
        if (initializer.node.end == null ||
            node.start == null ||
            node.loc == null ||
            initializer.node.end > node.start)
            return undefined;
        dependencies.push({
            bindingId: binding.bindingId,
            name: binding.name,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        });
        node = initializer.node;
    }
    return undefined;
};
var graphqlDocumentSource = function (node, index) {
    var dependencies = [];
    var loc = graphqlSourceObjectValue((0, javascriptAstValues_js_1.semanticFinalObjectProperty)(node, "loc"), index, dependencies);
    var source = loc === undefined
        ? undefined
        : graphqlSourceObjectValue((0, javascriptAstValues_js_1.semanticFinalObjectProperty)(loc, "source"), index, dependencies);
    return source !== undefined &&
        graphqlContainerOwnership(node, index, dependencies)
        ? { source: source, dependencies: dependencies }
        : undefined;
};
/** Follow containment to the binding that can expose or mutate this document. */
var graphqlContainerOwnership = function (document, index, dependencies) {
    var state = index.bindings;
    var node = document;
    for (;;) {
        var parent_1 = state.parentsByNode.get(node);
        if (parent_1 === undefined)
            return false;
        if (t.isObjectProperty(parent_1) && parent_1.value === node) {
            var object = state.parentsByNode.get(parent_1);
            if (!t.isObjectExpression(object))
                return false;
            node = object;
        }
        else if (t.isArrayExpression(parent_1) ||
            (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(parent_1).node === node)
            node = parent_1;
        else if (t.isExpressionStatement(parent_1))
            return true;
        else if (t.isVariableDeclarator(parent_1) && parent_1.init === node) {
            if (!t.isIdentifier(parent_1.id))
                return false;
            var owner = graphqlPrivateBinding(parent_1.id, state, index.sourceType);
            if ((owner === null || owner === void 0 ? void 0 : owner.initializer.node) !== node)
                return false;
            var binding = owner.binding;
            dependencies.push({ bindingId: binding.bindingId, name: binding.name });
            return true;
        }
        else
            return false;
    }
};
var graphqlDocumentOperations = function (node, operation) {
    if (operation !== undefined)
        return [operation];
    if ((0, javascriptAstValues_js_1.semanticFinalObjectStringProperty)(node, "kind") !== "Document")
        return [];
    var definitions = (0, javascriptAstValues_js_1.semanticFinalObjectProperty)(node, "definitions");
    return t.isArrayExpression(definitions)
        ? definitions.elements.flatMap(function (definition) {
            var recovered = t.isObjectExpression(definition)
                ? graphqlOperationFromDocumentNode(definition)
                : undefined;
            return recovered === undefined ? [] : [recovered];
        })
        : [];
};
var graphqlOperationKey = function (operation) {
    return "".concat(operation.mechanism, ":").concat(operation.value);
};
function graphqlSourceReferenceIndexSteps(copies) {
    var allowed, neighbors, byName, examined, _i, copies_1, dependencies, first, _a, dependencies_1, _b, bindingId, name_1, location_1, sites, names, left, right;
    var _c, _d, _e, _f, _g;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0:
                allowed = new Map();
                neighbors = new Map();
                byName = new Map();
                examined = 0;
                _i = 0, copies_1 = copies;
                _h.label = 1;
            case 1:
                if (!(_i < copies_1.length)) return [3 /*break*/, 7];
                dependencies = copies_1[_i].dependencies;
                first = (_c = dependencies[0]) === null || _c === void 0 ? void 0 : _c.bindingId;
                _a = 0, dependencies_1 = dependencies;
                _h.label = 2;
            case 2:
                if (!(_a < dependencies_1.length)) return [3 /*break*/, 6];
                _b = dependencies_1[_a], bindingId = _b.bindingId, name_1 = _b.name, location_1 = _b.location;
                if (!(++examined % 1024 === 0)) return [3 /*break*/, 4];
                return [4 /*yield*/];
            case 3:
                _h.sent();
                _h.label = 4;
            case 4:
                sites = (_d = allowed.get(bindingId)) !== null && _d !== void 0 ? _d : new Set();
                if (location_1 !== undefined)
                    sites.add(JSON.stringify(location_1));
                allowed.set(bindingId, sites);
                names = (_e = byName.get(name_1)) !== null && _e !== void 0 ? _e : new Set();
                names.add(bindingId);
                byName.set(name_1, names);
                if (first === undefined || first === bindingId)
                    return [3 /*break*/, 5];
                left = (_f = neighbors.get(first)) !== null && _f !== void 0 ? _f : new Set();
                right = (_g = neighbors.get(bindingId)) !== null && _g !== void 0 ? _g : new Set();
                left.add(bindingId);
                right.add(first);
                neighbors.set(first, left);
                neighbors.set(bindingId, right);
                _h.label = 5;
            case 5:
                _a++;
                return [3 /*break*/, 2];
            case 6:
                _i++;
                return [3 /*break*/, 1];
            case 7: return [2 /*return*/, { allowed: allowed, neighbors: neighbors, byName: byName }];
        }
    });
}
function uncertainGraphqlSourceBindingsSteps(index, references) {
    var allowed, neighbors, byName, uncertain, examined, _i, references_1, reference, sites, _a, _b, bindingId, pending, bindingId, _c, _d, neighbor;
    var _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                allowed = index.allowed, neighbors = index.neighbors, byName = index.byName;
                uncertain = new Set();
                examined = 0;
                _i = 0, references_1 = references;
                _g.label = 1;
            case 1:
                if (!(_i < references_1.length)) return [3 /*break*/, 5];
                reference = references_1[_i];
                if (!(++examined % 1024 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _g.sent();
                _g.label = 3;
            case 3:
                // Direct eval may reach private lexical objects. Indirect eval cannot;
                // classic-script globals are already rejected at private-binding admission.
                if (reference.name === "eval")
                    return [2 /*return*/, new Set(allowed.keys())];
                if (reference.bindingId !== null) {
                    sites = allowed.get(reference.bindingId);
                    if (sites !== undefined &&
                        (reference.role !== "read" ||
                            !sites.has(JSON.stringify(reference.location))))
                        uncertain.add(reference.bindingId);
                }
                else if (reference.resolution === "unknown" ||
                    reference.resolution === "ambiguous")
                    for (_a = 0, _b = (_e = byName.get(reference.name)) !== null && _e !== void 0 ? _e : []; _a < _b.length; _a++) {
                        bindingId = _b[_a];
                        uncertain.add(bindingId);
                    }
                _g.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5:
                pending = __spreadArray([], uncertain, true);
                bindingId = pending.pop();
                _g.label = 6;
            case 6:
                if (!(bindingId !== undefined)) return [3 /*break*/, 12];
                _c = 0, _d = (_f = neighbors.get(bindingId)) !== null && _f !== void 0 ? _f : [];
                _g.label = 7;
            case 7:
                if (!(_c < _d.length)) return [3 /*break*/, 11];
                neighbor = _d[_c];
                if (!(++examined % 1024 === 0)) return [3 /*break*/, 9];
                return [4 /*yield*/];
            case 8:
                _g.sent();
                _g.label = 9;
            case 9:
                if (!uncertain.has(neighbor)) {
                    uncertain.add(neighbor);
                    pending.push(neighbor);
                }
                _g.label = 10;
            case 10:
                _c++;
                return [3 /*break*/, 7];
            case 11:
                bindingId = pending.pop();
                return [3 /*break*/, 6];
            case 12: return [2 /*return*/, uncertain];
        }
    });
}
function provenGraphqlSourceCopiesSteps(copies, references) {
    var index, uncertain, _i, copies_2, copy;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [5 /*yield**/, __values(graphqlSourceReferenceIndexSteps(copies))];
            case 1:
                index = _a.sent();
                return [5 /*yield**/, __values(uncertainGraphqlSourceBindingsSteps(index, references))];
            case 2:
                uncertain = _a.sent();
                _i = 0, copies_2 = copies;
                _a.label = 3;
            case 3:
                if (!(_i < copies_2.length)) return [3 /*break*/, 6];
                copy = copies_2[_i];
                return [4 /*yield*/, copy.dependencies.every(function (_a) {
                        var bindingId = _a.bindingId;
                        return !uncertain.has(bindingId);
                    })
                        ? copy
                        : undefined];
            case 4:
                _a.sent();
                _a.label = 5;
            case 5:
                _i++;
                return [3 /*break*/, 3];
            case 6: return [2 /*return*/];
        }
    });
}
var graphqlOperationFromTemplate = function (node) {
    // Interpolations may contain fragment definitions. Continue only
    // across quasis that contain ignored tokens; prose or dynamic text
    // before an operation prevents claiming a later operation belongs to
    // this document prefix.
    for (var _i = 0, _a = node.quasis; _i < _a.length; _i++) {
        var quasi = _a[_i];
        var cooked = quasi.value.cooked;
        if (cooked === undefined || cooked === null)
            return undefined;
        if (skipGraphqlIgnored(cooked, 0) === cooked.length)
            continue;
        return graphqlOperationFromText(cooked);
    }
    return undefined;
};
var createJavaScriptGraphqlScan = function (index) {
    var bodies = new WeakSet();
    var copied = new WeakMap();
    var copies = [];
    var sources = [];
    var retainCopy = function (_a) {
        var _b;
        var source = _a.source, operations = _a.operations;
        var keys = (_b = copied.get(source)) !== null && _b !== void 0 ? _b : new Set();
        for (var _i = 0, operations_1 = operations; _i < operations_1.length; _i++) {
            var operation = operations_1[_i];
            keys.add(graphqlOperationKey(operation));
        }
        copied.set(source, keys);
    };
    return {
        inspect: function (node) {
            if (t.isStringLiteral(node))
                return bodies.has(node)
                    ? undefined
                    : graphqlOperationFromText(node.value);
            if (t.isTemplateLiteral(node))
                return graphqlOperationFromTemplate(node);
            if (!t.isObjectExpression(node))
                return undefined;
            var operation = graphqlOperationFromDocumentNode(node);
            if ((0, javascriptAstValues_js_1.semanticFinalObjectProperty)(node, "loc") !== undefined) {
                var operations = graphqlDocumentOperations(node, operation);
                var source = operations.length === 0
                    ? undefined
                    : graphqlDocumentSource(node, index);
                if (source !== undefined) {
                    copies.push(__assign(__assign({}, source), { operations: operations }));
                }
            }
            var owned = graphqlSourceBodyLiterals(node);
            if (owned !== undefined) {
                for (var _i = 0, owned_1 = owned; _i < owned_1.length; _i++) {
                    var body_1 = owned_1[_i];
                    bodies.add(body_1);
                }
                var body = (0, javascriptAstValues_js_1.semanticFinalObjectProperty)(node, "body");
                var recovered = t.isStringLiteral(body)
                    ? graphqlOperationFromText(body.value)
                    : undefined;
                if (t.isStringLiteral(body) && recovered !== undefined)
                    sources.push({ source: node, node: body, operation: recovered });
            }
            return operation;
        },
        finish: function () {
            var references, _i, _a, copy, _b, sources_1, _c, source, node, operation;
            var _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        if (!(sources.length > 0 && copies.length > 0)) return [3 /*break*/, 5];
                        return [5 /*yield**/, __values(index.referencesSteps())];
                    case 1:
                        references = _e.sent();
                        _i = 0, _a = provenGraphqlSourceCopiesSteps(copies, references);
                        _e.label = 2;
                    case 2:
                        if (!(_i < _a.length)) return [3 /*break*/, 5];
                        copy = _a[_i];
                        if (copy !== undefined)
                            retainCopy(copy);
                        return [4 /*yield*/];
                    case 3:
                        _e.sent();
                        _e.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5:
                        _b = 0, sources_1 = sources;
                        _e.label = 6;
                    case 6:
                        if (!(_b < sources_1.length)) return [3 /*break*/, 9];
                        _c = sources_1[_b], source = _c.source, node = _c.node, operation = _c.operation;
                        return [4 /*yield*/, ((_d = copied.get(source)) === null || _d === void 0 ? void 0 : _d.has(graphqlOperationKey(operation)))
                                ? undefined
                                : __assign({ node: node }, operation)];
                    case 7:
                        _e.sent();
                        _e.label = 8;
                    case 8:
                        _b++;
                        return [3 /*break*/, 6];
                    case 9:
                        sources.length = 0;
                        copies.length = 0;
                        return [2 /*return*/];
                }
            });
        },
    };
};
exports.createJavaScriptGraphqlScan = createJavaScriptGraphqlScan;
