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
exports.createSemanticModuleInterop = void 0;
var parser_1 = require("@babel/parser");
var t = require("@babel/types");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticRequireOrigin_js_1 = require("./javascriptSemanticRequireOrigin.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptElectronMemberWrites_js_1 = require("./javascriptElectronMemberWrites.js");
var javascriptIntrinsicInvocation_js_1 = require("./javascriptIntrinsicInvocation.js");
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
// Match the complete Rolldown runtime operations, including its live getters.
// Names and formatting are irrelevant; lexical roles, operators and keys are not.
var TO_ESM = (0, parser_1.parseExpression)("(mod, isNodeMode, target) => (\n  target = mod != null ? __create(__getProtoOf(mod)) : {},\n  __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, \"default\")\n    ? __defProp(target, \"default\", {value: mod, enumerable: true}) : target, mod)\n)");
var COPY_PROPS = (0, parser_1.parseExpression)("(to, from, except, desc) => {\n  if (from && typeof from === \"object\" || typeof from === \"function\")\n    for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {\n      key = keys[i];\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, {\n          get: ((k) => from[k]).bind(null, key),\n          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable\n        });\n    }\n  return to;\n}");
var INTRINSICS = {
    __create: ["Object", "create"],
    __getProtoOf: ["Object", "getPrototypeOf"],
    __defProp: ["Object", "defineProperty"],
    __getOwnPropNames: ["Object", "getOwnPropertyNames"],
    __getOwnPropDesc: ["Object", "getOwnPropertyDescriptor"],
    __hasOwnProp: ["Object", "prototype", "hasOwnProperty"],
};
/** Prove one inert namespace conversion without relaxing general assignment semantics. */
var createSemanticModuleInterop = function (state, options) {
    var _a;
    var helpers = new Map();
    var origins = new Map();
    var calls = new WeakMap();
    var intrinsicBindings = new Map();
    var writes = [];
    var invalidatedBindings = new Map();
    var invalidatedCalls = new WeakMap();
    var opaqueMutationPath = function (node) {
        var current = node;
        while (current !== undefined) {
            if (t.isFunction(current))
                return ["opaque-intrinsic", (0, javascriptSemanticState_js_1.semanticScopeId)("function", current)];
            current = state.parentsByNode.get(current);
        }
        return ["intrinsic"];
    };
    var intrinsicPath = (_a = options === null || options === void 0 ? void 0 : options.intrinsicPath) !== null && _a !== void 0 ? _a : (function (node) {
        var current = node;
        var visited = new Set();
        var pending = [];
        var suffix = [];
        var finish = function (path) {
            for (var _i = 0, pending_1 = pending; _i < pending_1.length; _i++) {
                var binding = pending_1[_i];
                intrinsicBindings.set(binding.id, path === undefined
                    ? null
                    : path.slice(0, path.length - binding.suffixLength));
            }
            return path;
        };
        for (;;) {
            var _a = (0, javascriptElectronMemberWrites_js_1.electronMemberPath)(current), root = _a.root, members = _a.members;
            if (members.some(function (member) { return member === null; }))
                return finish(undefined);
            suffix = __spreadArray(__spreadArray([], members, true), suffix, true);
            for (var _i = 0, _b = ["Object", "Function", "Reflect"]; _i < _b.length; _i++) {
                var global_1 = _b[_i];
                if ((0, javascriptSemanticState_js_1.isUnshadowedGlobal)(root, state, global_1))
                    return finish(__spreadArray(["intrinsic", global_1], suffix, true));
            }
            for (var _c = 0, _d = ["globalThis", "global", "window", "self"]; _c < _d.length; _c++) {
                var global_2 = _d[_c];
                if ((0, javascriptSemanticState_js_1.isUnshadowedGlobal)(root, state, global_2))
                    return finish(__spreadArray(["intrinsic"], suffix, true));
            }
            if (!t.isIdentifier(root))
                return finish(undefined);
            var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, root, root.name);
            var cached = binding === undefined
                ? undefined
                : intrinsicBindings.get(binding.bindingId);
            if (cached !== undefined)
                return finish(cached === null ? undefined : __spreadArray(__spreadArray([], cached, true), suffix, true));
            var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
            if (binding === undefined ||
                initializer === undefined ||
                initializer.projection.some(function (segment) { return segment === null; }) ||
                visited.has(binding.bindingId))
                return finish(undefined);
            visited.add(binding.bindingId);
            pending.push({ id: binding.bindingId, suffixLength: suffix.length });
            suffix = __spreadArray(__spreadArray([], initializer.projection.map(String), true), suffix, true);
            current = initializer.node;
        }
    });
    // A nominal alias path is sufficient for conservative mutation lookup, but
    // helper proof also needs each read to follow initialization. An alias copy
    // retains the earlier function capture; a member read captures it anew.
    var capturedIntrinsic = function (node) {
        var _a, _b;
        var path = intrinsicPath(node);
        if (path === undefined)
            return undefined;
        var visited = new Set();
        var current = node;
        var capturedAt = node;
        var suffixLength = 0;
        for (;;) {
            var _c = (0, javascriptElectronMemberWrites_js_1.electronMemberPath)(current), root = _c.root, members = _c.members;
            suffixLength += members.length;
            if (!t.isIdentifier(root))
                return undefined;
            var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, root, root.name);
            if (binding === undefined)
                return { path: path, capturedAt: capturedAt };
            var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
            if (initializer === undefined ||
                ((_a = initializer.node.end) !== null && _a !== void 0 ? _a : Infinity) >= ((_b = root.start) !== null && _b !== void 0 ? _b : -1) ||
                visited.has(binding.bindingId))
                return undefined;
            visited.add(binding.bindingId);
            if (suffixLength === 0)
                capturedAt = initializer.node;
            suffixLength += initializer.projection.length;
            current = initializer.node;
        }
    };
    var staticString = function (node) {
        var _a, _b;
        if (node === undefined)
            return undefined;
        var visited = new Set();
        var current = node;
        for (;;) {
            var literal = (0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(current);
            if (literal.found)
                return typeof literal.value === "string" ? literal.value : undefined;
            var expression = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current).node;
            if (!t.isIdentifier(expression))
                return undefined;
            var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, expression, expression.name);
            var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
            if (binding === undefined ||
                initializer === undefined ||
                initializer.projection.length !== 0 ||
                ((_a = initializer.node.end) !== null && _a !== void 0 ? _a : Infinity) >= ((_b = expression.start) !== null && _b !== void 0 ? _b : -1) ||
                visited.has(binding.bindingId))
                return undefined;
            visited.add(binding.bindingId);
            current = initializer.node;
        }
    };
    var intrinsicReadChanged = function (node, path) {
        var _a, _b;
        var capture = (_b = (_a = capturedIntrinsic(node)) === null || _a === void 0 ? void 0 : _a.capturedAt) !== null && _b !== void 0 ? _b : node;
        var scope = opaqueMutationPath(capture).join(".");
        var method = path.at(-1);
        var invocationMethod = method === "bind" || method === "call" || method === "apply";
        return writes.some(function (write) {
            var _a;
            return (write.scope === scope || write.scope === "intrinsic") &&
                write.offset < ((_a = capture.start) !== null && _a !== void 0 ? _a : -1) &&
                (write.coverage.covers(path) ||
                    (invocationMethod &&
                        write.coverage.covers([
                            "intrinsic",
                            "Function",
                            "prototype",
                            method,
                        ])));
        });
    };
    var resolveBoundIntrinsic = function (node) {
        var _a, _b, _c, _d;
        var visited = new Set();
        var argumentGroups = [];
        var bindReads = [];
        var opaqueArguments = false;
        var receiver;
        var current = node;
        var _loop_1 = function () {
            current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current).node;
            if (t.isIdentifier(current)) {
                var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, current, current.name);
                var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
                if (binding === undefined ||
                    initializer === undefined ||
                    initializer.projection.length !== 0 ||
                    ((_a = initializer.node.end) !== null && _a !== void 0 ? _a : Infinity) >= ((_b = current.start) !== null && _b !== void 0 ? _b : -1) ||
                    visited.has(binding.bindingId))
                    return { value: undefined };
                visited.add(binding.bindingId);
                current = initializer.node;
                return "continue";
            }
            if (!t.isCallExpression(current))
                return { value: undefined };
            var _e = (0, javascriptElectronMemberWrites_js_1.electronMemberPath)(current.callee), root = _e.root, members = _e.members;
            var bindTarget = root;
            var bindingArguments = (0, javascriptIntrinsicInvocation_js_1.expandJavaScriptInvocationArguments)(current.arguments);
            var captured = capturedIntrinsic(current.callee);
            var terminal = (captured === null || captured === void 0 ? void 0 : captured.path.at(-1)) === "bind";
            var path = captured === null || captured === void 0 ? void 0 : captured.path.slice(0, -1);
            if (members.at(-1) === "bind") {
                // A direct .bind may continue a bound callable, without discarding members.
                if (!terminal && members.length !== 1)
                    return { value: undefined };
                bindReads.push((_c = captured === null || captured === void 0 ? void 0 : captured.capturedAt) !== null && _c !== void 0 ? _c : current.callee);
            }
            else {
                // Reuse the invocation owner for generic call/apply/Reflect.apply of bind.
                var invocation = (0, javascriptIntrinsicInvocation_js_1.resolveJavaScriptIntrinsicInvocation)(current, intrinsicPath, boundIntrinsic, intrinsicReadChanged);
                if ((invocation === null || invocation === void 0 ? void 0 : invocation.kind) !== "known" ||
                    invocation.path.join(".") !== "intrinsic.Function.prototype.bind" ||
                    invocation.receiver === undefined)
                    return { value: undefined };
                bindTarget = invocation.receiver;
                bindingArguments = invocation.arguments;
                captured = capturedIntrinsic(bindTarget);
                terminal = captured !== undefined;
                path = captured === null || captured === void 0 ? void 0 : captured.path;
            }
            receiver = bindingArguments === null || bindingArguments === void 0 ? void 0 : bindingArguments[0];
            var ownArguments = (_d = bindingArguments === null || bindingArguments === void 0 ? void 0 : bindingArguments.slice(1)) !== null && _d !== void 0 ? _d : [];
            opaqueArguments || (opaqueArguments = bindingArguments === undefined || t.isSpreadElement(receiver));
            opaqueArguments || (opaqueArguments = ownArguments.some(function (argument) {
                return t.isSpreadElement(argument);
            }));
            argumentGroups.push(ownArguments);
            if (!terminal || path === undefined) {
                current = bindTarget;
                return "continue";
            }
            var boundPath = __spreadArray(__spreadArray([], path, true), ["bind"], false);
            var functionBind = ["intrinsic", "Function", "prototype", "bind"];
            opaqueArguments || (opaqueArguments = bindReads.some(function (capture) {
                var scope = opaqueMutationPath(capture).join(".");
                return writes.some(function (write) {
                    var _a;
                    return (write.scope === scope || write.scope === "intrinsic") &&
                        write.offset < ((_a = capture.start) !== null && _a !== void 0 ? _a : -1) &&
                        (write.coverage.covers(boundPath) ||
                            write.coverage.covers(functionBind));
                });
            }));
            return { value: __assign(__assign({ kind: opaqueArguments ? "opaque" : "known", path: path }, (receiver === undefined ? {} : { receiver: receiver })), { 
                    // Rebinding appends arguments to the earlier bound argument list.
                    arguments: opaqueArguments
                        ? undefined
                        : argumentGroups.toReversed().flat() }) };
        };
        for (;;) {
            var state_1 = _loop_1();
            if (typeof state_1 === "object")
                return state_1.value;
        }
    };
    var activeBoundValues = new WeakSet();
    var boundIntrinsic = function (node) {
        if (activeBoundValues.has(node))
            return undefined;
        activeBoundValues.add(node);
        try {
            return resolveBoundIntrinsic(node);
        }
        finally {
            activeBoundValues.delete(node);
        }
    };
    var isFreshObject = function (node) {
        var _a, _b, _c;
        var visited = new Set();
        var current = node;
        for (;;) {
            current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current).node;
            if (t.isObjectExpression(current) ||
                t.isArrayExpression(current) ||
                t.isFunction(current) ||
                (t.isClass(current) && !((_a = current.decorators) === null || _a === void 0 ? void 0 : _a.length)) ||
                t.isRegExpLiteral(current))
                return true;
            if (!t.isIdentifier(current))
                return false;
            var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, current, current.name);
            var initializer = unprojectedInitializer(binding, state);
            if (binding === undefined ||
                initializer === undefined ||
                (!t.isFunctionDeclaration(initializer) &&
                    ((_b = initializer.end) !== null && _b !== void 0 ? _b : Infinity) >= ((_c = current.start) !== null && _c !== void 0 ? _c : -1)) ||
                visited.has(binding.bindingId))
                return false;
            visited.add(binding.bindingId);
            current = initializer;
        }
    };
    var helperProof = function (binding) {
        var _a, _b, _c, _d, _e;
        var cached = helpers.get(binding.bindingId);
        if (cached !== undefined)
            return cached !== null && cached !== void 0 ? cached : undefined;
        helpers.set(binding.bindingId, null);
        if (((_a = state.scopesById.get(binding.scopeId)) === null || _a === void 0 ? void 0 : _a.kind) !== "program")
            return undefined;
        var wrapper = unprojectedInitializer(binding, state);
        if (wrapper === undefined)
            return undefined;
        if (identityFunction(wrapper, state)) {
            var proof_1 = {
                dependencies: [],
                readyAfter: t.isFunctionDeclaration(wrapper)
                    ? -1
                    : ((_b = wrapper.end) !== null && _b !== void 0 ? _b : Infinity),
                identity: true,
            };
            helpers.set(binding.bindingId, proof_1);
            return proof_1;
        }
        var wrapperRoles = canonicalRoles(wrapper, TO_ESM, state);
        var copyBinding = wrapperRoles === null || wrapperRoles === void 0 ? void 0 : wrapperRoles.get("__copyProps");
        var copy = unprojectedInitializer(copyBinding, state);
        var copyRoles = copy === undefined ? undefined : canonicalRoles(copy, COPY_PROPS, state);
        if (wrapperRoles === undefined ||
            copyRoles === undefined ||
            copy === undefined)
            return undefined;
        var dependencies = [];
        var readyAfter = Math.max((_c = wrapper.end) !== null && _c !== void 0 ? _c : Infinity, (_d = copy.end) !== null && _d !== void 0 ? _d : Infinity);
        for (var _i = 0, _f = [wrapperRoles, copyRoles]; _i < _f.length; _i++) {
            var roles = _f[_i];
            for (var _g = 0, roles_1 = roles; _g < roles_1.length; _g++) {
                var _h = roles_1[_g], role = _h[0], dependency = _h[1];
                var expected = INTRINSICS[role];
                if (expected === undefined)
                    continue;
                var initializer = unprojectedInitializer(dependency, state);
                var captured = initializer === undefined
                    ? undefined
                    : capturedIntrinsic(initializer);
                if (initializer === undefined ||
                    captured === undefined ||
                    JSON.stringify(captured.path) !==
                        JSON.stringify(__spreadArray(["intrinsic"], expected, true)))
                    return undefined;
                readyAfter = Math.max(readyAfter, (_e = initializer.end) !== null && _e !== void 0 ? _e : Infinity);
                dependencies.push(captured);
                if (role === "__hasOwnProp")
                    dependencies.push({ path: __spreadArray(__spreadArray([], captured.path, true), ["call"], false) });
            }
        }
        dependencies.push({ path: ["intrinsic", "Function", "prototype", "bind"] }, { path: ["intrinsic", "Function", "prototype", "call"] });
        var proof = {
            dependencies: dependencies,
            identity: false,
            readyAfter: readyAfter,
        };
        helpers.set(binding.bindingId, proof);
        return proof;
    };
    var provenCall = function (node) {
        var _a;
        if (!t.isCallExpression(node) || !t.isIdentifier(node.callee))
            return undefined;
        var helper = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node.callee, node.callee.name);
        var proof = helper === undefined ? undefined : helperProof(helper);
        var input = node.arguments[0];
        var mode = node.arguments[1];
        var literalMode = mode === undefined
            ? { found: true, value: false }
            : t.isExpression(mode)
                ? (0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(mode)
                : { found: false };
        if (proof === undefined ||
            proof.readyAfter >= ((_a = node.start) !== null && _a !== void 0 ? _a : -1) ||
            !t.isExpression(input) ||
            node.arguments.length > 2 ||
            !literalMode.found)
            return undefined;
        return {
            input: input,
            // A truthy node mode forces the module-valued default. Other modes
            // preserve named exports without proving the source's default property.
            defaultIsModule: !proof.identity && Boolean(literalMode.value),
            dependencies: proof.dependencies.map(function (dependency) {
                var _a;
                return (__assign(__assign({}, dependency), { capturedAt: (_a = dependency.capturedAt) !== null && _a !== void 0 ? _a : node }));
            }),
        };
    };
    var callOrigin = function (node) {
        var _a;
        var cached = calls.get(node);
        if (cached !== undefined)
            return cached;
        var _b = (0, javascriptElectronMemberWrites_js_1.electronMemberPath)(node), root = _b.root, members = _b.members;
        if (!members.every(function (member) { return member !== null; }))
            return undefined;
        var converted = provenCall(root);
        var required = converted === undefined
            ? undefined
            : (_a = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(converted.input, state)) === null || _a === void 0 ? void 0 : _a.origin;
        if (converted === undefined ||
            required === undefined ||
            required.importedPath.length !== 0 ||
            (members[0] === "default" && !converted.defaultIsModule))
            return undefined;
        var result = {
            origin: __assign(__assign({}, required), { importedPath: members }),
            dependencies: converted.dependencies,
            defaultIsModule: converted.defaultIsModule,
        };
        calls.set(node, result);
        return result;
    };
    var origin = function (binding) {
        var _a, _b, _c, _d, _e;
        var single = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
        if (single !== undefined) {
            if (!single.projection.every(function (key) { return typeof key === "string"; }))
                return undefined;
            var converted_1 = callOrigin(single.node);
            if ((converted_1 === null || converted_1 === void 0 ? void 0 : converted_1.origin.importedPath.length) === 0 &&
                single.projection[0] === "default" &&
                !converted_1.defaultIsModule)
                return undefined;
            var result_1 = converted_1 === undefined
                ? undefined
                : __assign(__assign({}, converted_1), { origin: __assign(__assign({}, converted_1.origin), { importedPath: __spreadArray(__spreadArray([], converted_1.origin.importedPath, true), single.projection, true) }) });
            if (result_1 !== undefined)
                origins.set(binding.bindingId, result_1);
            return result_1;
        }
        var _f = binding.initializers, initial = _f[0], converted = _f[1];
        if (binding.definitions.length !== 2 ||
            ((_a = binding.definitions[0]) === null || _a === void 0 ? void 0 : _a.kind) !== "variable" ||
            ((_b = binding.definitions[1]) === null || _b === void 0 ? void 0 : _b.kind) !== "assignment" ||
            binding.initializers.length !== 2 ||
            initial === undefined ||
            converted === undefined ||
            initial.projection.length !== 0 ||
            converted.projection.length !== 0 ||
            state.conditionallySkippedExpressions.has(initial.node))
            return undefined;
        var call = converted.node;
        var assignment = state.parentsByNode.get(call);
        var statement = assignment === undefined
            ? undefined
            : state.parentsByNode.get(assignment);
        var declaration = state.parentsByNode.get(initial.node);
        var declarationStatement = declaration === undefined
            ? undefined
            : state.parentsByNode.get(declaration);
        if (!t.isCallExpression(call) ||
            !t.isIdentifier(call.callee) ||
            !t.isAssignmentExpression(assignment, { operator: "=" }) ||
            assignment.right !== call ||
            !t.isIdentifier(assignment.left, { name: binding.name }) ||
            !t.isExpressionStatement(statement) ||
            !t.isVariableDeclarator(declaration) ||
            !t.isVariableDeclaration(declarationStatement) ||
            state.parentsByNode.get(statement) !==
                state.parentsByNode.get(declarationStatement) ||
            ((_c = initial.node.start) !== null && _c !== void 0 ? _c : Infinity) >= ((_d = call.start) !== null && _d !== void 0 ? _d : -1))
            return undefined;
        var convertedCall = provenCall(call);
        var input = convertedCall === null || convertedCall === void 0 ? void 0 : convertedCall.input;
        if (!t.isIdentifier(input) ||
            (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, input, input.name) !== binding)
            return undefined;
        var required = (_e = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(initial.node, state)) === null || _e === void 0 ? void 0 : _e.origin;
        if (required === undefined || required.importedPath.length !== 0)
            return undefined;
        if (convertedCall === undefined)
            return undefined;
        var result = {
            origin: required,
            dependencies: convertedCall.dependencies,
            defaultIsModule: convertedCall.defaultIsModule,
        };
        origins.set(binding.bindingId, result);
        return result;
    };
    var invalidatedOrigin = function (record) {
        var _a;
        return (_a = record === null || record === void 0 ? void 0 : record.dependencies.some(function (_a) {
            var path = _a.path, capturedAt = _a.capturedAt;
            if (capturedAt === undefined)
                return true;
            var scope = opaqueMutationPath(capturedAt).join(".");
            // Captured function values survive later replacement of global
            // properties. Other callable bodies are not execution evidence.
            return writes.some(function (write) {
                var _a;
                return (write.scope === scope || write.scope === "intrinsic") &&
                    write.offset < ((_a = capturedAt.start) !== null && _a !== void 0 ? _a : -1) &&
                    write.coverage.covers(path);
            });
        })) !== null && _a !== void 0 ? _a : false;
    };
    return {
        origin: origin,
        callOrigin: callOrigin,
        intrinsicPath: intrinsicPath,
        intrinsicInvocation: function (node) {
            return (0, javascriptIntrinsicInvocation_js_1.resolveJavaScriptIntrinsicInvocation)(node, intrinsicPath, boundIntrinsic, intrinsicReadChanged);
        },
        boundIntrinsic: boundIntrinsic,
        staticString: staticString,
        isFreshObject: isFreshObject,
        opaqueMutationPath: opaqueMutationPath,
        retainWrite: function (node, path) {
            var _a;
            var coverage = new javascriptSemanticPropertyPaths_js_1.SemanticPropertyPathCoverage();
            coverage.retain(path[0] === "opaque-intrinsic" ? ["intrinsic"] : path);
            writes.push({
                scope: opaqueMutationPath(node).join("."),
                offset: (_a = node.start) !== null && _a !== void 0 ? _a : Infinity,
                coverage: coverage,
            });
        },
        invalidated: function (binding) {
            var cached = invalidatedBindings.get(binding.bindingId);
            if (cached !== undefined)
                return cached;
            var result = invalidatedOrigin(origins.get(binding.bindingId));
            invalidatedBindings.set(binding.bindingId, result);
            return result;
        },
        invalidatedCall: function (node) {
            var cached = invalidatedCalls.get(node);
            if (cached !== undefined)
                return cached;
            var result = invalidatedOrigin(calls.get(node));
            invalidatedCalls.set(node, result);
            return result;
        },
    };
};
exports.createSemanticModuleInterop = createSemanticModuleInterop;
var identityFunction = function (node, state) {
    if (!t.isFunction(node) ||
        node.async ||
        node.generator ||
        (0, javascriptAstValues_js_1.runtimeFunctionParameters)(node).length !== 1)
        return false;
    var parameter = (0, javascriptAstValues_js_1.runtimeFunctionParameters)(node)[0];
    var result = t.isBlockStatement(node.body)
        ? node.body.body.length === 1 && t.isReturnStatement(node.body.body[0])
            ? node.body.body[0].argument
            : undefined
        : node.body;
    return (t.isIdentifier(parameter) &&
        t.isIdentifier(result) &&
        (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, parameter, parameter.name) !==
            undefined &&
        (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, parameter, parameter.name) ===
            (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, result, result.name));
};
var unprojectedInitializer = function (binding, state) {
    var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
    return (initializer === null || initializer === void 0 ? void 0 : initializer.projection.length) === 0 ? initializer.node : undefined;
};
/** Match operations and lexical roles, allowing single-statement control blocks. */
var canonicalRoles = function (actual, pattern, state) {
    var _a, _b, _c;
    var roles = new Map();
    var used = new Map();
    var pending = [{ actual: actual, pattern: pattern, parent: null }];
    while (pending.length !== 0) {
        var pair = pending.pop();
        if (pair === undefined)
            return undefined;
        var parent_1 = pair.parent;
        var controlBody = (t.isIfStatement(parent_1) &&
            (parent_1.consequent === pair.pattern ||
                parent_1.alternate === pair.pattern)) ||
            (t.isForStatement(parent_1) && parent_1.body === pair.pattern);
        var node = controlBody ? controlBodyOperation(pair.actual) : pair.actual;
        var expected = controlBody
            ? controlBodyOperation(pair.pattern)
            : pair.pattern;
        if (node.type !== expected.type)
            return undefined;
        var literalKey = parent_1 !== null &&
            ((t.isMemberExpression(parent_1) &&
                !parent_1.computed &&
                parent_1.property === expected) ||
                (t.isObjectProperty(parent_1) &&
                    !parent_1.computed &&
                    parent_1.key === expected));
        if (t.isIdentifier(expected) && t.isIdentifier(node) && !literalKey) {
            var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
            if (binding === undefined ||
                (roles.has(expected.name) && roles.get(expected.name) !== binding) ||
                (used.has(binding.bindingId) &&
                    used.get(binding.bindingId) !== expected.name))
                return undefined;
            roles.set(expected.name, binding);
            used.set(binding.bindingId, expected.name);
        }
        var visitorKeys = (0, javascriptSemanticTraversal_js_1.javaScriptAstChildKeys)(expected);
        for (var _i = 0, _d = Object.entries((_a = t.NODE_FIELDS[expected.type]) !== null && _a !== void 0 ? _a : {}); _i < _d.length; _i++) {
            var _e = _d[_i], key = _e[0], field = _e[1];
            if (visitorKeys.includes(key) ||
                (t.isIdentifier(expected) && key === "name" && !literalKey))
                continue;
            var fallback = Reflect.get(field, "default");
            if (JSON.stringify((_b = Reflect.get(node, key)) !== null && _b !== void 0 ? _b : fallback) !==
                JSON.stringify((_c = Reflect.get(expected, key)) !== null && _c !== void 0 ? _c : fallback))
                return undefined;
        }
        var children = (0, javascriptSemanticTraversal_js_1.childNodes)(node), expectedChildren = (0, javascriptSemanticTraversal_js_1.childNodes)(expected);
        if (children.length !== expectedChildren.length)
            return undefined;
        for (var _f = 0, _g = children.entries(); _f < _g.length; _f++) {
            var _h = _g[_f], index = _h[0], child = _h[1];
            var expectedChild = expectedChildren[index];
            if (expectedChild !== undefined)
                pending.push({
                    actual: child,
                    pattern: expectedChild,
                    parent: expected,
                });
        }
    }
    return roles;
};
// Braces around one control-body statement do not add operations. Keep other
// blocks, directives and extra statements intact; their semantics need proof.
// Lexical declarations/references still pass through canonicalRoles' bijection.
var controlBodyOperation = function (node) {
    while (t.isBlockStatement(node) &&
        node.directives.length === 0 &&
        node.body.length === 1) {
        var statement = node.body[0];
        if (statement === undefined)
            break;
        node = statement;
    }
    return node;
};
