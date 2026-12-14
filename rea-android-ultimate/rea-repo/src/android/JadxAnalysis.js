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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeJadxRequest = void 0;
var androidAnalysis_js_1 = require("../domain/android/androidAnalysis.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var JadxProtocol_js_1 = require("./JadxProtocol.js");
var JadxRelease_js_1 = require("./JadxRelease.js");
var methodsOf = function (summary) {
    var seen = new Map();
    return summary.methods.map(function (method) {
        var _a;
        var index = (_a = seen.get(method.name)) !== null && _a !== void 0 ? _a : 0;
        seen.set(method.name, index + 1);
        return {
            name: method.name,
            reported_signature: method.signature,
            overload_index: index,
            is_constructor: method.is_constructor,
            dex_descriptor: method.dex_descriptor,
        };
    });
};
var inputFailure = function (request, field, message) {
    throw new analysisErrorCore_js_1.AnalysisInputError(request.operation, undefined, [
        { path: [field], reason: "invalid_value", message: message },
    ]);
};
var classSummary = function (tools, request) { return __awaiter(void 0, void 0, void 0, function () {
    var raw, summary, value;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, tools.json("get_class_summary", {
                    class_name: request.input.class_name,
                })];
            case 1:
                raw = _a.sent();
                if (raw !== null &&
                    typeof raw === "object" &&
                    !Array.isArray(raw) &&
                    typeof raw.error === "string")
                    throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX class summary failed: ".concat(raw.error));
                summary = JadxProtocol_js_1.jadxClassSchema.safeParse(raw);
                if (!summary.success)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX class summary failed or was malformed; negative counts are not an empty class", { cause: summary.error });
                value = summary.data;
                if (value.full_name !== request.input.class_name)
                    inputFailure(request, "class_name", "Exact class ".concat(request.input.class_name, " resolved to ").concat(value.full_name, "; use the fully qualified class name from search_android_classes."));
                if (value.method_count !== value.methods.length ||
                    value.field_count !== value.fields.length ||
                    value.inner_class_count !== value.inner_classes.length)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX class member counts do not match the returned inventory");
                return [2 /*return*/, value];
        }
    });
}); };
var inspectPackage = function (tools, loaded, engine) { return __awaiter(void 0, void 0, void 0, function () {
    var app, _a, _b, manifest, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _b = (_a = JadxProtocol_js_1.jadxAppSchema).parse;
                return [4 /*yield*/, tools.json("get_app_info", {})];
            case 1:
                app = _b.apply(_a, [_d.sent()]);
                _c = JadxProtocol_js_1.normalizeJadxText;
                return [4 /*yield*/, tools.text("get_android_manifest", {})];
            case 2:
                manifest = _c.apply(void 0, [_d.sent()]);
                return [2 /*return*/, androidAnalysis_js_1.androidResultSchemas.inspect_android_package.parse({
                        engine: engine,
                        package_name: app.package || null,
                        version_name: app.version_name || null,
                        version_code: app.version_code || null,
                        min_sdk: app.min_sdk || null,
                        target_sdk: app.target_sdk || null,
                        permissions: app.permissions,
                        manifest: manifest,
                        class_count: loaded.class_count,
                        resource_count: loaded.resource_count,
                        signature_verification: "not_performed",
                    })];
        }
    });
}); };
var searchClasses = function (tools, request, loaded, engine) { return __awaiter(void 0, void 0, void 0, function () {
    var classes, pageSize, total, page, _a, _b, occurrences, _i, classes_1, name_1, matchingNames, duplicateNames;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                classes = [];
                pageSize = 4096;
                _d.label = 1;
            case 1:
                _b = (_a = JadxProtocol_js_1.jadxClassPageSchema).parse;
                return [4 /*yield*/, tools.json("list_classes", {
                        offset: classes.length,
                        limit: pageSize,
                    })];
            case 2:
                page = _b.apply(_a, [_d.sent()]);
                if ((total !== undefined && total !== page.total) ||
                    page.offset !== classes.length ||
                    page.limit !== pageSize ||
                    page.items.length > pageSize)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX class pagination changed identity or counts");
                total = page.total;
                classes.push.apply(classes, page.items);
                if (classes.length > total ||
                    (page.items.length === 0 && classes.length < total))
                    throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX class pagination is incomplete");
                _d.label = 3;
            case 3:
                if (classes.length < total) return [3 /*break*/, 1];
                _d.label = 4;
            case 4:
                if (total !== loaded.class_count)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX class inventory count differs from the loaded class count");
                occurrences = new Map();
                for (_i = 0, classes_1 = classes; _i < classes_1.length; _i++) {
                    name_1 = classes_1[_i];
                    occurrences.set(name_1, ((_c = occurrences.get(name_1)) !== null && _c !== void 0 ? _c : 0) + 1);
                }
                matchingNames = classes.filter(function (name) {
                    return name.includes(request.input.query);
                });
                duplicateNames = __spreadArray([], occurrences, true).filter(function (_a) {
                    var name = _a[0], count = _a[1];
                    return count > 1 && name.includes(request.input.query);
                })
                    .map(function (_a) {
                    var name = _a[0], count = _a[1];
                    return ({ name: name, occurrences: count });
                });
                return [2 /*return*/, androidAnalysis_js_1.androidResultSchemas.search_android_classes.parse({
                        engine: engine,
                        query: request.input.query,
                        total_classes: total,
                        matches: matchingNames,
                        duplicate_names: duplicateNames,
                        coverage: "complete",
                    })];
        }
    });
}); };
var matchingMethods = function (summary, request) {
    var candidates = methodsOf(summary).filter(function (method) { return method.name === request.input.method_name; });
    if (request.input.method_name !== undefined && candidates.length === 0)
        inputFailure(request, "method_name", "Method ".concat(summary.full_name, ".").concat(request.input.method_name, " was not found; inspect_android_class lists available methods."));
    return candidates;
};
var inspectMethod = function (tools, request, summary, engine) { return __awaiter(void 0, void 0, void 0, function () {
    var candidates, index, selected, body, _a, _b;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                candidates = matchingMethods(summary, request);
                if (candidates.length > 1 && request.input.overload_index === undefined)
                    inputFailure(request, "overload_index", "Select one of ".concat(candidates.length, " overloads: ").concat(candidates.map(function (method) { return "".concat(method.overload_index, ": ").concat(method.reported_signature); }).join("; ")));
                index = (_c = request.input.overload_index) !== null && _c !== void 0 ? _c : 0;
                selected = candidates[index];
                if (selected === undefined)
                    inputFailure(request, "overload_index", "Index ".concat(index, " is outside the ").concat(candidates.length, " matching overloads."));
                _b = (_a = JadxProtocol_js_1.jadxMethodSchema).parse;
                return [4 /*yield*/, tools.json("get_method_body", {
                        class_name: summary.full_name,
                        method_name: request.input.method_name,
                        overload_index: index,
                        smali_fallback: true,
                    })];
            case 1:
                body = _b.apply(_a, [_d.sent()]);
                if (body.class_name !== summary.full_name ||
                    body.method_name !== request.input.method_name ||
                    body.overload_index !== index ||
                    body.overload_count !== candidates.length)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX returned a different method or overload inventory");
                if (body.body.startsWith("// ERROR:"))
                    throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX did not produce method source: ".concat(body.body));
                if (body.mode === "smali" && candidates.length > 1)
                    throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("jadx", request.operation, "JADX ".concat(JadxRelease_js_1.JADX_RELEASE.version, " smali fallback joins all same-name overloads for ").concat(summary.full_name, ".").concat(request.input.method_name, "; it cannot establish source for only overload ").concat(index, "."));
                return [2 /*return*/, androidAnalysis_js_1.androidResultSchemas.inspect_android_method.parse({
                        engine: engine,
                        class_name: summary.full_name,
                        method: selected,
                        overload_count: candidates.length,
                        representation: body.mode,
                        body_status: body.body.length === 0 ||
                            body.body ===
                                "// method exists but has no decompiled body (native/abstract)"
                            ? "not_available"
                            : "available",
                        fell_back: body.fell_back,
                        markers: body.markers,
                        source: (0, JadxProtocol_js_1.normalizeJadxText)(body.body),
                    })];
        }
    });
}); };
/** Normalize only the selected analyst outcome and reject ambiguous engine selectors. */
var analyzeJadxRequest = function (tools, request, loaded, engine) { return __awaiter(void 0, void 0, void 0, function () {
    var summary;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (request.operation === "inspect_android_package")
                    return [2 /*return*/, inspectPackage(tools, loaded, engine)];
                if (request.operation === "search_android_classes")
                    return [2 /*return*/, searchClasses(tools, request, loaded, engine)];
                return [4 /*yield*/, classSummary(tools, request)];
            case 1:
                summary = _a.sent();
                if (request.operation === "inspect_android_class")
                    return [2 /*return*/, androidAnalysis_js_1.androidResultSchemas.inspect_android_class.parse({
                            engine: engine,
                            class_name: summary.full_name,
                            methods: methodsOf(summary),
                            fields: summary.fields.map(function (field) { return ({
                                name: field.name,
                                reported_type: field.type,
                            }); }),
                            inner_classes: summary.inner_classes,
                        })];
                if (request.operation === "inspect_android_method")
                    return [2 /*return*/, inspectMethod(tools, request, summary, engine)];
                return [2 /*return*/, traceReferences(tools, request, summary, engine)];
        }
    });
}); };
exports.analyzeJadxRequest = analyzeJadxRequest;
var traceReferences = function (tools, request, summary, engine) { return __awaiter(void 0, void 0, void 0, function () {
    var methodName, candidates, index, selected, expectedTarget, xrefs, _a, _b;
    var _c, _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                methodName = request.input.method_name;
                candidates = matchingMethods(summary, request);
                if (methodName === undefined && request.input.overload_index !== undefined)
                    inputFailure(request, "overload_index", "Method name is required for an overload index.");
                if (candidates.length > 1 && request.input.overload_index === undefined)
                    inputFailure(request, "overload_index", "Select one of ".concat(candidates.length, " overloads: ").concat(candidates.map(function (method) { return "".concat(method.overload_index, ": ").concat(method.reported_signature); }).join("; ")));
                index = (_c = request.input.overload_index) !== null && _c !== void 0 ? _c : 0;
                selected = methodName === undefined ? undefined : candidates[index];
                if (methodName !== undefined && selected === undefined)
                    inputFailure(request, "overload_index", "Index ".concat(index, " is outside the ").concat(candidates.length, " matching overloads."));
                expectedTarget = methodName === undefined
                    ? summary.full_name
                    : "".concat(summary.full_name, ".").concat(methodName);
                _b = (_a = JadxProtocol_js_1.jadxXrefsSchema).parse;
                return [4 /*yield*/, tools.json(methodName === undefined ? "get_xrefs_to_class" : "get_xrefs_to_method", __assign(__assign({ class_name: summary.full_name }, (methodName === undefined
                        ? {}
                        : { method_name: methodName, overload_index: index })), { limit: 2147483647, resolve_line: false }))];
            case 1:
                xrefs = _b.apply(_a, [_g.sent()]);
                if (xrefs.target !== expectedTarget ||
                    (selected !== undefined &&
                        (xrefs.overload_index !== index ||
                            xrefs.reported_signature !== selected.reported_signature)) ||
                    xrefs.total !== xrefs.count ||
                    xrefs.count !== xrefs.items.length)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX references are incomplete or refer to another target");
                return [2 /*return*/, androidAnalysis_js_1.androidResultSchemas.trace_android_references.parse({
                        engine: engine,
                        class_name: summary.full_name,
                        method_name: methodName !== null && methodName !== void 0 ? methodName : null,
                        overload_index: (_d = selected === null || selected === void 0 ? void 0 : selected.overload_index) !== null && _d !== void 0 ? _d : null,
                        reported_signature: (_e = selected === null || selected === void 0 ? void 0 : selected.reported_signature) !== null && _e !== void 0 ? _e : null,
                        dex_descriptor: (_f = selected === null || selected === void 0 ? void 0 : selected.dex_descriptor) !== null && _f !== void 0 ? _f : null,
                        total: xrefs.total,
                        references: xrefs.items.map(function (reference) {
                            var _a, _b;
                            return ({
                                kind: reference.kind,
                                name: reference.name,
                                reported_full_name: reference.full_name,
                                containing_class: reference.containing_class,
                                top_class: reference.top_class,
                                source_line: null,
                                dex_offset: null,
                                direct_invokes: (_a = reference.direct_invokes) !== null && _a !== void 0 ? _a : null,
                                direct_invokes_exhaustive: (_b = reference.direct_invokes_exhaustive) !== null && _b !== void 0 ? _b : null,
                            });
                        }),
                        coverage: "complete",
                        reference_unit: "using_node",
                    })];
        }
    });
}); };
