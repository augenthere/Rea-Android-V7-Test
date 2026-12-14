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
exports.inspectElectronBrowserNode = void 0;
exports.finishElectronBrowserWindowsSteps = finishElectronBrowserWindowsSteps;
var t = require("@babel/types");
var javascriptContextBridgeExposure_js_1 = require("./javascriptContextBridgeExposure.js");
var electronStaticAnalysisValues_js_1 = require("./electronStaticAnalysisValues.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptStaticAnalysisFindings_js_1 = require("./javascriptStaticAnalysisFindings.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var electronStaticOptionObjects_js_1 = require("./electronStaticOptionObjects.js");
/** Inspect BrowserWindow, contextBridge, and utility-process syntax. */
var inspectElectronBrowserNode = function (node, context) {
    if (t.isNewExpression(node)) {
        var path = (0, electronStaticAnalysisValues_js_1.electronCalleePath)(node.callee, context);
        if ((path === null || path === void 0 ? void 0 : path.length) === 1 && path[0] === "BrowserWindow") {
            if (needsConstantOptions(node))
                context.accumulator.pendingBrowserWindows.push(node);
            else
                inspectBrowserWindow(node, context);
        }
    }
    if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
        return;
    inspectContextBridge(node, context);
    inspectUtilityProcess(node, context);
};
exports.inspectElectronBrowserNode = inspectElectronBrowserNode;
var needsConstantOptions = function (node) {
    var argument = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[0]);
    var options = argument && (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(argument).node;
    if (t.isIdentifier(options))
        return true;
    var lookup = (0, electronStaticAnalysisValues_js_1.objectProperty)(options, "webPreferences");
    return (lookup.status === "explicit" &&
        t.isIdentifier((0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(lookup.property.value).node));
};
/** Batch deferred options after the shared mutation index can yield safely. */
function finishElectronBrowserWindowsSteps(context, index) {
    var pending, _i, pending_1, node;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                pending = context.accumulator.pendingBrowserWindows;
                if (pending.length === 0)
                    return [2 /*return*/];
                if (!pending.some(function (node) {
                    var argument = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[0]);
                    var options = argument && (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(argument).node;
                    if (t.isIdentifier(options))
                        return (0, electronStaticOptionObjects_js_1.hasElectronOptionObjectCandidate)(options, index);
                    var lookup = (0, electronStaticAnalysisValues_js_1.objectProperty)(options, "webPreferences");
                    return (lookup.status === "explicit" &&
                        (0, electronStaticOptionObjects_js_1.hasElectronOptionObjectCandidate)(lookup.property.value, index));
                })) return [3 /*break*/, 2];
                return [5 /*yield**/, __values(index.indexMemberMutationFactsSteps())];
            case 1:
                _a.sent();
                _a.label = 2;
            case 2:
                _i = 0, pending_1 = pending;
                _a.label = 3;
            case 3:
                if (!(_i < pending_1.length)) return [3 /*break*/, 6];
                node = pending_1[_i];
                inspectBrowserWindow(node, context, index);
                return [4 /*yield*/];
            case 4:
                _a.sent();
                _a.label = 5;
            case 5:
                _i++;
                return [3 /*break*/, 3];
            case 6:
                // Inline findings arrive during traversal; deferred findings join that same
                // source-ordered collection before module attribution and public projection.
                context.accumulator.browserWindows.sort(function (left, right) { return left.offset - right.offset; });
                pending.length = 0;
                return [2 /*return*/];
        }
    });
}
var inspectBrowserWindow = function (node, context, index) {
    var _a, _b;
    var argument = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[0]);
    var options = argument === undefined
        ? undefined
        : (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(argument).node;
    var resolvedOptions = (_a = (index &&
        (0, electronStaticOptionObjects_js_1.resolveElectronOptionObject)(options, node, index, ["webPreferences"]))) !== null && _a !== void 0 ? _a : options;
    var lookup = (0, electronStaticAnalysisValues_js_1.objectProperty)(resolvedOptions, "webPreferences");
    var declaredPreferences = lookup.status === "explicit"
        ? (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(lookup.property.value).node
        : undefined;
    var resolvedPreferences = (_b = (index && (0, electronStaticOptionObjects_js_1.resolveElectronOptionObject)(declaredPreferences, node, index))) !== null && _b !== void 0 ? _b : declaredPreferences;
    var resolutionSources = __spreadArray(__spreadArray([], (resolvedOptions !== options && resolvedOptions !== undefined
        ? [(0, javascriptStaticAnalysisHelpers_js_1.range)(resolvedOptions)]
        : []), true), (resolvedPreferences !== declaredPreferences &&
        resolvedPreferences !== undefined
        ? [(0, javascriptStaticAnalysisHelpers_js_1.range)(resolvedPreferences)]
        : []), true);
    var collected = collectWindowOptions(context.source, lookup.status, resolvedPreferences);
    context.accumulator.unknownFindings += collected.unknown;
    var finding = __assign(__assign(__assign({ options_status: resolvedOptions === undefined
            ? "missing"
            : t.isObjectExpression(resolvedOptions)
                ? "object-literal"
                : "dynamic", web_preferences_status: collected.status, web_preferences: collected.preferences }, (resolutionSources.length > 0
        ? { resolution_sources: resolutionSources }
        : {})), collected.preload), { module_key: null, location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node) });
    (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
        collection: context.accumulator.browserWindows,
        key: "electron-window\0BrowserWindow",
        node: node,
        value: finding,
    });
};
var collectWindowOptions = function (source, lookupStatus, preferences) {
    if (lookupStatus !== "explicit" || !t.isObjectExpression(preferences))
        return {
            status: lookupStatus === "missing" ? "missing" : "dynamic",
            preferences: [],
            preload: { preload_path: null, preload_resolution_context: null },
            unknown: lookupStatus === "missing" ? 0 : 1,
        };
    return collectWebPreferences(source, preferences);
};
var collectWebPreferences = function (source, object) {
    var _a, _b;
    var preferences = [];
    var unknown = 0;
    var effectivePreload = (0, electronStaticAnalysisValues_js_1.objectProperty)(object, "preload");
    var preloadPath = effectivePreload.status === "explicit"
        ? (0, javascriptStaticAnalysisHelpers_js_1.staticPath)(effectivePreload.property.value)
        : undefined;
    var preload = effectivePreload.status === "explicit" && preloadPath !== undefined
        ? {
            preload_path: preloadPath,
            preload_resolution_context: (0, javascriptStaticAnalysisHelpers_js_1.staticPathResolutionContext)(effectivePreload.property.value),
        }
        : { preload_path: null, preload_resolution_context: null };
    for (var _i = 0, _c = object.properties; _i < _c.length; _i++) {
        var property = _c[_i];
        if (t.isSpreadElement(property)) {
            unknown += 1;
            preferences.push({
                name: "[spread@".concat(String((_a = property.start) !== null && _a !== void 0 ? _a : -1), "]"),
                value: (0, electronStaticAnalysisValues_js_1.electronStaticValue)(source, property.argument),
            });
            continue;
        }
        var name_1 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (name_1 === null) {
            unknown += 1;
            preferences.push({
                name: "[dynamic@".concat(String((_b = property.start) !== null && _b !== void 0 ? _b : -1), "]"),
                value: (0, electronStaticAnalysisValues_js_1.electronStaticValue)(source, property),
            });
            continue;
        }
        if (t.isObjectMethod(property)) {
            unknown += 1;
            preferences.push({
                name: name_1,
                value: (0, electronStaticAnalysisValues_js_1.electronStaticValue)(source, property),
            });
            continue;
        }
        var path = name_1 === "preload" ? (0, javascriptStaticAnalysisHelpers_js_1.staticPath)(property.value) : undefined;
        var value = path === undefined
            ? (0, electronStaticAnalysisValues_js_1.electronStaticValue)(source, property.value)
            : { status: "literal", value: path, expression: null };
        if (value.status === "dynamic")
            unknown += 1;
        preferences.push({ name: name_1, value: value });
    }
    preferences.sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.name, right.name);
    });
    return {
        status: "object-literal",
        preferences: preferences,
        preload: preload,
        unknown: unknown,
    };
};
var inspectContextBridge = function (node, context) {
    var _a, _b, _c;
    var path = (0, electronStaticAnalysisValues_js_1.electronCalleePath)(node.callee, context);
    var exposure = (path === null || path === void 0 ? void 0 : path.length) === 2 && path[0] === "contextBridge"
        ? (0, javascriptContextBridgeExposure_js_1.contextBridgeExposureArguments)((_a = path[1]) !== null && _a !== void 0 ? _a : "", node.arguments)
        : undefined;
    if (exposure === undefined)
        return;
    var keyNode = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(exposure.apiKey);
    var apiNode = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(exposure.api);
    var key = (0, electronStaticAnalysisValues_js_1.electronStaticValue)(context.source, keyNode);
    var api = (0, electronStaticAnalysisValues_js_1.collectContextBridgeMembers)(apiNode);
    var worldId = exposure.worldId === null
        ? null
        : (0, electronStaticAnalysisValues_js_1.electronStaticValue)(context.source, (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(exposure.worldId));
    var unknown = (key.status === "dynamic" ? 1 : 0) +
        ((worldId === null || worldId === void 0 ? void 0 : worldId.status) === "dynamic" ? 1 : 0) +
        api.unknown;
    context.accumulator.unknownFindings += unknown;
    var apiKey = key.status === "dynamic"
        ? { api_key: null, api_key_expression: key.expression }
        : typeof key.value === "string"
            ? { api_key: key.value, api_key_expression: null }
            : { api_key: null, api_key_expression: null };
    var finding = __assign(__assign({}, apiKey), { world: exposure.world, world_id: worldId, api_status: api.status, members: api.members, unknown_members: api.unknown, module_key: null, location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node) });
    (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
        collection: context.accumulator.contextBridgeApis,
        key: "context-bridge\0".concat(exposure.world, "\0").concat((_c = (_b = finding.api_key) !== null && _b !== void 0 ? _b : finding.api_key_expression) !== null && _c !== void 0 ? _c : "[missing]"),
        node: node,
        value: finding,
    });
};
var inspectUtilityProcess = function (node, context) {
    var _a;
    var path = (0, electronStaticAnalysisValues_js_1.electronCalleePath)(node.callee, context);
    if ((path === null || path === void 0 ? void 0 : path.length) !== 2 || path[0] !== "utilityProcess" || path[1] !== "fork")
        return;
    var moduleNode = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[0]);
    var modulePath = moduleNode === undefined ? undefined : (0, javascriptStaticAnalysisHelpers_js_1.staticPath)(moduleNode);
    var options = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[2]);
    var serviceNameProperty = (0, electronStaticAnalysisValues_js_1.objectProperty)(options, "serviceName");
    var serviceName = serviceNameProperty.status === "explicit"
        ? (0, javascriptStaticAnalysisHelpers_js_1.staticPath)(serviceNameProperty.property.value)
        : undefined;
    if (serviceNameProperty.status !== "missing" && serviceName === undefined)
        context.accumulator.unknownFindings += 1;
    if (modulePath === undefined)
        context.accumulator.unknownFindings += 1;
    var moduleReference = modulePath === undefined || moduleNode === undefined
        ? {
            module_path: null,
            module_resolution_context: null,
            module_expression: (0, electronStaticAnalysisValues_js_1.boundedExpression)(context.source, moduleNode),
        }
        : {
            module_path: modulePath,
            module_resolution_context: (0, javascriptStaticAnalysisHelpers_js_1.staticPathResolutionContext)(moduleNode),
            module_expression: null,
        };
    var finding = __assign(__assign({}, moduleReference), { service_name: serviceName !== null && serviceName !== void 0 ? serviceName : null, module_key: null, location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node) });
    (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
        collection: context.accumulator.utilityProcesses,
        key: "electron-utility\0".concat((_a = finding.module_path) !== null && _a !== void 0 ? _a : finding.module_expression),
        node: node,
        value: finding,
    });
};
