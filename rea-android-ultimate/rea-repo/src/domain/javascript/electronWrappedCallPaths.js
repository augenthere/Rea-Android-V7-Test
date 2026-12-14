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
exports.collectElectronWrappedCallPaths = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSymbolicBindings_js_1 = require("./javascriptSymbolicBindings.js");
var javascriptSymbolicValues_js_1 = require("./javascriptSymbolicValues.js");
var javascriptContextBridgeExposure_js_1 = require("./javascriptContextBridgeExposure.js");
var electronStaticAnalysisValues_js_1 = require("./electronStaticAnalysisValues.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptStaticAnalysisHelpers_js_2 = require("./javascriptStaticAnalysisHelpers.js");
var electronStaticAnalysisIpc_js_1 = require("./electronStaticAnalysisIpc.js");
var javascriptSymbolicControlFlow_js_1 = require("./javascriptSymbolicControlFlow.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var callLabel = function (node) {
    var _a;
    return t.isSequenceExpression(node)
        ? callLabel((_a = node.expressions.at(-1)) !== null && _a !== void 0 ? _a : node)
        : (0, javascriptStaticAnalysisHelpers_js_2.calleeName)(node) || "local call";
};
var ipcEndpointKey = function (value) {
    return JSON.stringify([value.side, value.operation, value.channel, value.location]);
};
var ipcInvocationKey = function (location) {
    return String(JSON.stringify(location));
};
var indexIpcFinding = function (index, value) {
    var key = ipcEndpointKey(value);
    var facts = index.get(key);
    if (facts === undefined) {
        facts = { observedTransmission: false, invocations: new Set() };
        index.set(key, facts);
    }
    facts.observedTransmission || (facts.observedTransmission = value.resolution_basis === undefined &&
        (value.mode === "send" || value.mode === "invoke"));
    facts.invocations.add(ipcInvocationKey(value.invocation_location));
};
/** Substitutes inert wrapper syntax; every emitted path remains a candidate. */
var collectElectronWrappedCallPaths = function (program, state, source, accumulator, identity) {
    // Bounds repeated interprocedural expansion independently of bundle bytes.
    // Exhaustion is reported as unknown coverage, never as a negative finding.
    var remainingVisits = 1000000;
    var resolver = new javascriptSymbolicBindings_js_1.JavaScriptSymbolicBindings(state, program, identity);
    var paths = [];
    var seen = new Set();
    var unconditionalRegistrations = new Set();
    var step = function (node, kind, label) {
        var _a, _b;
        var module = accumulator.moduleRangeIndex.find(node.start);
        return {
            kind: kind,
            label: label,
            location: (0, javascriptStaticAnalysisHelpers_js_2.range)(node),
            module_key: (_a = module === null || module === void 0 ? void 0 : module.key) !== null && _a !== void 0 ? _a : null,
            module_runtime: (_b = module === null || module === void 0 ? void 0 : module.runtime) !== null && _b !== void 0 ? _b : null,
        };
    };
    var condition = function (context, node, positive) {
        var _a, _b;
        if (positive === void 0) { positive = true; }
        var expression = source
            .slice((_a = node.start) !== null && _a !== void 0 ? _a : 0, (_b = node.end) !== null && _b !== void 0 ? _b : 0)
            .slice(0, 512);
        return __assign(__assign({}, context), { conditions: __spreadArray(__spreadArray([], context.conditions, true), [
                {
                    expression: positive === "nullish"
                        ? "(".concat(expression, ") === null || (").concat(expression, ") === undefined")
                        : positive === "not-nullish"
                            ? "(".concat(expression, ") !== null && (").concat(expression, ") !== undefined")
                            : positive
                                ? expression
                                : "!(".concat(expression, ")"),
                    location: (0, javascriptStaticAnalysisHelpers_js_2.range)(node),
                },
            ], false) });
    };
    var sequentialFallthrough = function (statement, env, context) {
        if ((0, javascriptSymbolicControlFlow_js_1.symbolicDefiniteExit)(statement))
            return { continues: false, context: context };
        if (!t.isIfStatement(statement))
            return { continues: true, context: context };
        var truth = (0, javascriptSymbolicValues_js_1.symbolicTruth)(resolver.evaluate(statement.test, env));
        if (truth !== undefined)
            return (0, javascriptSymbolicControlFlow_js_1.symbolicDefiniteExit)(truth ? statement.consequent : statement.alternate)
                ? { continues: false, context: context }
                : { continues: true, context: context };
        if ((0, javascriptSymbolicControlFlow_js_1.symbolicDefiniteExit)(statement.consequent))
            return {
                continues: true,
                context: condition(context, statement.test, false),
            };
        if ((0, javascriptSymbolicControlFlow_js_1.symbolicDefiniteExit)(statement.alternate))
            return {
                continues: true,
                context: condition(context, statement.test),
            };
        return { continues: true, context: context };
    };
    var metadataContext = function (context, value) {
        var _a, _b;
        if (value.conditionUnresolved) {
            accumulator.unknownFindings += 1;
            return null;
        }
        return ((_b = (_a = value.conditions) === null || _a === void 0 ? void 0 : _a.reduce(function (current, branch) { return condition(current, branch.node, branch.positive); }, context)) !== null && _b !== void 0 ? _b : context);
    };
    // Duplicate checks consult only facts at the same endpoint and call site.
    // Scanning every prior fact made bundles with many registrations quadratic.
    var ipcByEndpoint;
    var ipcAtEndpoint = function () {
        if (ipcByEndpoint !== undefined)
            return ipcByEndpoint;
        ipcByEndpoint = new Map();
        for (var _i = 0, _a = accumulator.ipc; _i < _a.length; _i++) {
            var value = _a[_i].value;
            indexIpcFinding(ipcByEndpoint, value);
        }
        return ipcByEndpoint;
    };
    var hasConditions = function (value) {
        return (0, javascriptSymbolicValues_js_1.symbolicVariants)(value).some(function (variant) { var _a; return (_a = variant.conditions) === null || _a === void 0 ? void 0 : _a.length; });
    };
    function bridgeMemberFunctions(value, segments, active) {
        var nested, _i, _a, member, path, name_1, _b, _c, variant;
        if (segments === void 0) { segments = []; }
        if (active === void 0) { active = new Set(); }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (active.has(value))
                        return [2 /*return*/];
                    if (active.size >= 128) {
                        accumulator.unknownFindings += 1;
                        accumulator.electronCallPathLimitReached = true;
                        return [2 /*return*/];
                    }
                    nested = new Set(active);
                    nested.add(value);
                    _i = 0, _a = __spreadArray([], resolver.members(value), true).sort();
                    _d.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 9];
                    member = _a[_i];
                    if (--remainingVisits < 0)
                        return [2 /*return*/];
                    path = __spreadArray(__spreadArray([], segments, true), [member], false);
                    name_1 = path.join(".");
                    _b = 0, _c = (0, javascriptSymbolicValues_js_1.symbolicVariants)(resolver.property(value, member));
                    _d.label = 2;
                case 2:
                    if (!(_b < _c.length)) return [3 /*break*/, 7];
                    variant = _c[_b];
                    if (!(variant.kind === "function")) return [3 /*break*/, 4];
                    return [4 /*yield*/, { name: name_1, path: path, fn: variant }];
                case 3:
                    _d.sent();
                    return [3 /*break*/, 6];
                case 4:
                    if (!(resolver.members(variant).length > 0)) return [3 /*break*/, 6];
                    return [5 /*yield**/, __values(bridgeMemberFunctions(variant, path, nested))];
                case 5:
                    _d.sent();
                    _d.label = 6;
                case 6:
                    _b++;
                    return [3 /*break*/, 2];
                case 7:
                    if (remainingVisits < 0)
                        return [2 /*return*/];
                    _d.label = 8;
                case 8:
                    _i++;
                    return [3 /*break*/, 1];
                case 9: return [2 /*return*/];
            }
        });
    }
    var isolatedBridgeCall = function (node) {
        var env = resolver.environmentAt(node);
        var callee = resolver.evaluate(node.callee, env);
        return (0, javascriptSymbolicValues_js_1.symbolicVariants)(callee).some(function (callee) {
            return callee.kind === "external" &&
                identity.intactExport(callee.path) &&
                callee.path.slice(1).join(".") ===
                    "contextBridge.exposeInIsolatedWorld";
        })
            ? { env: env, callee: callee }
            : undefined;
    };
    var electronStaticSymbolicValue = function (value, node) {
        var variants = value === undefined ? [] : (0, javascriptSymbolicValues_js_1.symbolicVariants)(value);
        var variant = variants.length === 1 ? variants[0] : undefined;
        if ((variant === null || variant === void 0 ? void 0 : variant.kind) === "literal" && variant.value !== undefined)
            return {
                status: "literal",
                value: variant.value,
                expression: null,
            };
        return {
            status: "dynamic",
            value: null,
            expression: (0, electronStaticAnalysisValues_js_1.boundedExpression)(source, node),
        };
    };
    var emit = function (context, node, terminal, channel) {
        if (channel === void 0) { channel = context.channel; }
        if (context.entryKind === null)
            return;
        var path = __assign(__assign({ entry_kind: context.entryKind, entry: context.entry }, (context.entryKind !== "bridge-member" ||
            context.entryPath === undefined
            ? {}
            : { entry_path: context.entryPath })), { channel: channel, terminal: terminal, resolution: "candidate", steps: __spreadArray(__spreadArray([], context.steps, true), [step(node, "terminal", terminal)], false), conditions: context.conditions });
        var key = JSON.stringify(path);
        if (seen.has(key))
            return;
        seen.add(key);
        paths.push(path);
    };
    var functionBody = function (fn, args, context, invocationNode, caller) {
        var body = resolver.callBody(fn);
        if (body === undefined || context.active.has(fn.node))
            return;
        if (fn.conditionUnresolved === true) {
            accumulator.unknownFindings += 1;
            return;
        }
        var name = (t.isFunctionExpression(fn.node) || t.isFunctionDeclaration(fn.node)) &&
            fn.node.id
            ? fn.node.id.name
            : "closure";
        walk(body, resolver.bind(fn, args, invocationNode, caller), __assign(__assign({}, context), { steps: __spreadArray(__spreadArray(__spreadArray([], context.steps, true), fn.origins.map(function (n) {
                return step(n, "factory", t.isCallExpression(n) ? callLabel(n.callee) : "factory");
            }), true), [
                step(fn.node, "function", name),
            ], false), active: new Set(__spreadArray(__spreadArray([], context.active, true), [fn.node], false)) }));
    };
    var ipc = function (node, descriptor, args, context, endpoint, guardedDispatch) {
        var _a, _b, _c, _d;
        var first = args[0];
        if ((first === null || first === void 0 ? void 0 : first.kind) !== "literal" || typeof first.value !== "string") {
            accumulator.unknownFindings += 1;
            return;
        }
        var channelContext = metadataContext(context, first);
        if (!channelContext)
            return;
        var handlerValue = (_a = args[1]) !== null && _a !== void 0 ? _a : (0, javascriptSymbolicValues_js_1.symbolicUnknown)("missing handler");
        var handlerContext = metadataContext(channelContext, handlerValue);
        if (!handlerContext)
            return;
        var channel = first.value;
        var location = (0, javascriptStaticAnalysisHelpers_js_2.range)(node);
        var invocationLocation = JSON.stringify((0, javascriptStaticAnalysisHelpers_js_2.range)(context.entryNode)) === JSON.stringify(location)
            ? undefined
            : (0, javascriptStaticAnalysisHelpers_js_2.range)(context.entryNode);
        var findingContext = __assign({ module_key: null, location: location }, (invocationLocation === undefined
            ? {}
            : { invocation_location: invocationLocation }));
        var handlers = (0, javascriptSymbolicValues_js_1.symbolicVariants)(handlerValue);
        // A channel registration must not acquire one arbitrary handler from a union.
        // Keep the unresolved registration so it still competes with other handlers.
        var fn = handlers.length === 1 && ((_b = handlers[0]) === null || _b === void 0 ? void 0 : _b.kind) === "function"
            ? handlers[0]
            : undefined;
        var handlerNode = node.arguments[1];
        var finding = descriptor.mode === "send" || descriptor.mode === "invoke"
            ? __assign(__assign(__assign({}, descriptor), { channel: channel, channel_expression: null, handler_kind: null, handler_location: null }), findingContext) : fn
            ? __assign(__assign(__assign({}, descriptor), { channel: channel, channel_expression: null, handler_kind: "inline-function", handler_location: (0, javascriptStaticAnalysisHelpers_js_2.range)(fn.node) }), findingContext) : handlerNode
            ? __assign(__assign(__assign({}, descriptor), { channel: channel, channel_expression: null, handler_kind: "dynamic-expression", handler_location: (0, javascriptStaticAnalysisHelpers_js_2.range)(handlerNode) }), findingContext) : __assign(__assign(__assign({}, descriptor), { channel: channel, channel_expression: null, handler_kind: "missing", handler_location: null }), findingContext);
        // A fully observed transmission stays one source fact when its callback is
        // traced. Registrations retain invocation identity because handlers compete.
        var recorded = ipcAtEndpoint().get(ipcEndpointKey(finding));
        var duplicate = recorded !== undefined &&
            (recorded.observedTransmission ||
                recorded.invocations.has(ipcInvocationKey(invocationLocation)));
        var findingGuarded = context.conditions.length > 0 || hasConditions(first) || guardedDispatch;
        // Registry facts do not establish every bridge entry's reachability. Only
        // this exact entry and provenance trace can discharge its guarded copy.
        var registrationKey = descriptor.side === "main"
            ? JSON.stringify([
                endpoint,
                channel,
                location,
                (0, javascriptStaticAnalysisHelpers_js_2.range)(context.entryNode),
                context.entryKind,
                context.entry,
                context.entryPath,
                context.steps,
            ])
            : undefined;
        if (!findingGuarded && registrationKey !== undefined)
            unconditionalRegistrations.add(registrationKey);
        if (!duplicate && !findingGuarded) {
            var value = __assign(__assign({}, finding), { resolution_basis: "wrapper-substitution" });
            accumulator.ipc.push({ offset: (_c = node.start) !== null && _c !== void 0 ? _c : -1, value: value });
            indexIpcFinding(ipcAtEndpoint(), value);
            if (descriptor.mode !== "send" && descriptor.mode !== "invoke" && !fn)
                accumulator.unknownFindings += 1;
        }
        else if (findingGuarded &&
            (registrationKey === undefined ||
                !unconditionalRegistrations.has(registrationKey))) {
            accumulator.unknownFindings += 1;
            // A guarded registration is a path candidate even when its callback has
            // no observable body. Keep its predicate instead of promoting it to an
            // unconditional IPC fact or dropping the registration entirely.
            if (descriptor.side === "main")
                emit(__assign(__assign({}, channelContext), { entryKind: (_d = channelContext.entryKind) !== null && _d !== void 0 ? _d : "ipc-handler", entry: channelContext.entry || channel }), node, endpoint, channel);
        }
        if (descriptor.mode === "send" || descriptor.mode === "invoke") {
            emit(channelContext, node, endpoint, channel);
            return;
        }
        if (descriptor.side === "main" && fn)
            functionBody(fn, [
                { kind: "external", path: ["ipc-event"] },
                (0, javascriptSymbolicValues_js_1.symbolicUnknown)("IPC payload"),
            ], __assign(__assign({}, handlerContext), { entryKind: "ipc-handler", entry: channel, channel: channel, steps: __spreadArray(__spreadArray([], context.steps, true), [step(node, "ipc", endpoint)], false) }), node);
    };
    var bridge = function (node, exposure, context, guardedDispatch) {
        var _a, _b, _c, _d;
        var key = exposure.apiKey;
        var object = exposure.api;
        var worldValue = exposure.worldId === null
            ? null
            : ((_a = exposure.worldId) !== null && _a !== void 0 ? _a : (0, javascriptSymbolicValues_js_1.symbolicUnknown)("missing world id"));
        var worldContext = worldValue === null ? context : metadataContext(context, worldValue);
        if (!worldContext)
            return;
        var worldId = worldValue === null
            ? null
            : electronStaticSymbolicValue(worldValue, exposure.worldIdIndex === null
                ? undefined
                : (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[exposure.worldIdIndex]));
        if ((worldId === null || worldId === void 0 ? void 0 : worldId.status) === "dynamic")
            accumulator.unknownFindings += 1;
        if ((key === null || key === void 0 ? void 0 : key.kind) !== "literal" || typeof key.value !== "string" || !object) {
            accumulator.unknownFindings += 1;
            return;
        }
        var keyContext = metadataContext(worldContext, key);
        if (!keyContext || !metadataContext(keyContext, object))
            return;
        var members = __spreadArray([], resolver.members(object), true).sort();
        var location = (0, javascriptStaticAnalysisHelpers_js_2.range)(node);
        var existing = accumulator.contextBridgeApis.find(function (_a) {
            var value = _a.value;
            return JSON.stringify(value.location) === JSON.stringify(location);
        });
        var finding = {
            world: exposure.world,
            world_id: worldId,
            api_key: key.value,
            api_key_expression: null,
            api_status: "dynamic",
            resolution_basis: "wrapper-substitution",
            // The direct syntax pass recursively retains literal dotted paths. The
            // symbolic resolver enumerates only immediate object keys, so its
            // replacement must not erase paths already established at this call.
            members: __spreadArray([], new Set(__spreadArray(__spreadArray([], ((_b = existing === null || existing === void 0 ? void 0 : existing.value.members) !== null && _b !== void 0 ? _b : []), true), members, true)), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
            unknown_members: resolver.unknownMembers(object),
            module_key: null,
            location: location,
        };
        // This report shape has no predicate field, so a guarded world or object
        // cannot be recorded as an unconditional exposure fact.
        var guardedWorld = worldValue !== null && hasConditions(worldValue);
        var guardedKey = hasConditions(key);
        var guardedObject = hasConditions(object);
        var guarded = context.conditions.length > 0 ||
            guardedWorld ||
            guardedKey ||
            guardedObject ||
            guardedDispatch;
        if (guarded)
            accumulator.unknownFindings += 1;
        // Existing entries are raw syntax observations and remain valid even when
        // symbolic substitution can only describe this call under a predicate.
        if (!guarded && existing)
            (existing.value.api_status !== "object-literal" ||
                existing.value.unknown_members > 0) &&
                accumulator.contextBridgeApis.splice(accumulator.contextBridgeApis.indexOf(existing), 1, { offset: (_c = node.start) !== null && _c !== void 0 ? _c : -1, value: finding });
        else if (!guarded)
            accumulator.contextBridgeApis.push({
                offset: (_d = node.start) !== null && _d !== void 0 ? _d : -1,
                value: finding,
            });
        for (var _i = 0, _e = bridgeMemberFunctions(object); _i < _e.length; _i++) {
            var _f = _e[_i], name_2 = _f.name, path = _f.path, fn = _f.fn;
            var memberContext = metadataContext(keyContext, fn);
            if (!memberContext)
                continue;
            var entry = "".concat(key.value, ".").concat(name_2);
            functionBody(fn, (0, javascriptAstValues_js_1.runtimeFunctionParameters)(fn.node).map(function () {
                return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("public API argument");
            }), __assign(__assign({}, memberContext), { entryNode: node, entryKind: "bridge-member", entry: entry, entryPath: __spreadArray([key.value], path, true), channel: null, steps: [step(node, "exposure", entry)], active: new Set() }), node);
        }
    };
    var call = function (node, env, context, evaluatedCallee) {
        var _a;
        var value = evaluatedCallee !== null && evaluatedCallee !== void 0 ? evaluatedCallee : resolver.evaluate(node.callee, env);
        var args = resolver.arguments(node, env);
        for (var _i = 0, _b = (0, javascriptSymbolicValues_js_1.symbolicVariants)(value); _i < _b.length; _i++) {
            var callee = _b[_i];
            var branchContext = metadataContext(context, callee);
            if (!branchContext)
                continue;
            if (callee.kind === "function") {
                functionBody(callee, args, __assign(__assign({}, branchContext), { steps: __spreadArray(__spreadArray([], branchContext.steps, true), [
                        step(node, "call", callLabel(node.callee)),
                    ], false) }), node, env);
            }
            else if (callee.kind === "external") {
                var path = callee.path;
                var endpoint = path.join(".");
                if (identity.intactExport(path)) {
                    var descriptor = (0, electronStaticAnalysisIpc_js_1.ipcDescriptor)(path.slice(1));
                    var exposure = path.length === 3 && path[1] === "contextBridge"
                        ? (0, javascriptContextBridgeExposure_js_1.contextBridgeExposureArguments)((_a = path[2]) !== null && _a !== void 0 ? _a : "", args)
                        : undefined;
                    if (exposure)
                        bridge(node, exposure, branchContext, hasConditions(callee));
                    else if (descriptor)
                        ipc(node, descriptor, args, branchContext, endpoint, hasConditions(callee));
                    else if (path[1] === "clipboard")
                        emit(branchContext, node, endpoint);
                }
                else if ((path[0] === "navigator" && path[1] === "clipboard") ||
                    (path[0] === "ipc-event" && path[1] === "sender"))
                    emit(branchContext, node, endpoint);
            }
        }
    };
    function walk(node, env, context) {
        if (--remainingVisits < 0 || t.isFunction(node) || t.isClass(node))
            return;
        if (t.isBlockStatement(node)) {
            var next = context;
            for (var _i = 0, _a = node.body; _i < _a.length; _i++) {
                var statement = _a[_i];
                walk(statement, env, next);
                var fallthrough = sequentialFallthrough(statement, env, next);
                if (!fallthrough.continues)
                    break;
                next = fallthrough.context;
            }
            return;
        }
        if (t.isIfStatement(node) || t.isConditionalExpression(node)) {
            var truth = (0, javascriptSymbolicValues_js_1.symbolicTruth)(resolver.evaluate(node.test, env));
            if (truth !== false)
                walk(node.consequent, env, truth === undefined ? condition(context, node.test) : context);
            if (truth !== true && node.alternate)
                walk(node.alternate, env, truth === undefined ? condition(context, node.test, false) : context);
            return;
        }
        if (t.isLogicalExpression(node)) {
            walk(node.left, env, context);
            var right = (0, javascriptSymbolicControlFlow_js_1.symbolicLogicalRight)(node.operator, resolver.evaluate(node.left, env));
            if (right === false)
                return;
            walk(node.right, env, right === undefined
                ? condition(context, node.left, node.operator === "??" ? "nullish" : node.operator === "&&")
                : context);
            return;
        }
        if (t.isCallExpression(node) || t.isOptionalCallExpression(node))
            call(node, env, context);
        for (var _b = 0, _c = (0, javascriptSemanticTraversal_js_1.childNodes)(node); _b < _c.length; _b++) {
            var child = _c[_b];
            walk(child, env, context);
        }
    }
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
        enter: function (node) {
            var _a;
            if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
                return;
            var isolatedSeed = t.isStringLiteral(node.arguments[0])
                ? undefined
                : isolatedBridgeCall(node);
            if (!t.isStringLiteral(node.arguments[0]) && isolatedSeed === undefined)
                return;
            var env = (_a = isolatedSeed === null || isolatedSeed === void 0 ? void 0 : isolatedSeed.env) !== null && _a !== void 0 ? _a : resolver.environmentAt(node);
            var context = {
                entryNode: node,
                entry: "",
                entryKind: null,
                channel: null,
                steps: [],
                conditions: [],
                active: new Set(),
            };
            var _loop_1 = function (child, parent_1) {
                if (t.isIfStatement(parent_1) || t.isConditionalExpression(parent_1)) {
                    if (child === parent_1.test)
                        return "continue";
                    var truth = (0, javascriptSymbolicValues_js_1.symbolicTruth)(resolver.evaluate(parent_1.test, env));
                    var positive = child === parent_1.consequent;
                    if (truth !== undefined && truth !== positive)
                        return { value: void 0 };
                    if (truth === undefined)
                        context = condition(context, parent_1.test, positive);
                }
                else if (t.isLogicalExpression(parent_1) && child === parent_1.right) {
                    var right = (0, javascriptSymbolicControlFlow_js_1.symbolicLogicalRight)(parent_1.operator, resolver.evaluate(parent_1.left, env));
                    if (right === false)
                        return { value: void 0 };
                    if (right === undefined)
                        context = condition(context, parent_1.left, parent_1.operator === "??" ? "nullish" : parent_1.operator === "&&");
                }
                else if (t.isBlockStatement(parent_1)) {
                    var index = parent_1.body.findIndex(function (statement) { return statement === child; });
                    if (index >= 0) {
                        for (var _i = 0, _b = parent_1.body.slice(0, index); _i < _b.length; _i++) {
                            var statement = _b[_i];
                            var fallthrough = sequentialFallthrough(statement, env, context);
                            if (!fallthrough.continues)
                                return { value: void 0 };
                            context = fallthrough.context;
                        }
                    }
                }
            };
            for (var child = node, parent_1 = state.parentsByNode.get(child); parent_1 && !t.isFunction(parent_1); child = parent_1, parent_1 = state.parentsByNode.get(child)) {
                var state_1 = _loop_1(child, parent_1);
                if (typeof state_1 === "object")
                    return state_1.value;
            }
            call(node, env, context, isolatedSeed === null || isolatedSeed === void 0 ? void 0 : isolatedSeed.callee);
        },
    });
    if (remainingVisits < 0 || resolver.truncated) {
        accumulator.unknownFindings += 1;
        accumulator.electronCallPathLimitReached = true;
    }
    if (resolver.unresolved)
        accumulator.unknownFindings += 1;
    return paths;
};
exports.collectElectronWrappedCallPaths = collectElectronWrappedCallPaths;
