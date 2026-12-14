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
Object.defineProperty(exports, "__esModule", { value: true });
exports.traceLiteralFeature = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var LITERAL_SEARCH_SOURCES = [
    ["search_strings", "string"],
    ["search_procedures", "procedure"],
];
/** Trace matching strings and procedures through provider xrefs. */
var traceLiteralFeature = function (call, observe, input, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var searched, traced;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, literalMatches(call, input, LITERAL_SEARCH_SOURCES, signal)];
            case 1:
                searched = _a.sent();
                if (!searched.ok)
                    return [2 /*return*/, searched];
                return [4 /*yield*/, traceReferences(call, observe, __assign({ matches: searched.value.matches }, (signal === undefined ? {} : { signal: signal })))];
            case 2:
                traced = _a.sent();
                if (!traced.ok)
                    return [2 /*return*/, traced];
                return [2 /*return*/, (0, result_js_1.ok)({
                        query: input.query,
                        search_mode: "literal",
                        matches: searched.value.matches,
                        references: traced.value.references,
                        truncated: traced.value.residual.length > 0,
                        residual_unknowns: traced.value.residual,
                    })];
        }
    });
}); };
exports.traceLiteralFeature = traceLiteralFeature;
var literalMatches = function (call, input, sources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var matches, matched, _i, sources_1, _a, tool, type, result, items;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                matches = [];
                matched = new Set();
                _i = 0, sources_1 = sources;
                _b.label = 1;
            case 1:
                if (!(_i < sources_1.length)) return [3 /*break*/, 4];
                _a = sources_1[_i], tool = _a[0], type = _a[1];
                return [4 /*yield*/, call(tool, {
                        pattern: input.query,
                        mode: "literal",
                        case_sensitive: input.case_sensitive,
                    }, signal)];
            case 2:
                result = _b.sent();
                if (!result.ok)
                    return [2 /*return*/, result];
                items = zod_1.z
                    .array(zod_1.z.object({ address: zod_1.z.string(), value: zod_1.z.string() }))
                    .safeParse(result.value);
                if (!items.success)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(tool, "provider returned an invalid search result"))];
                addPageMatches({
                    items: items.data.map(function (_a) {
                        var address = _a.address, name = _a.value;
                        return ({
                            address: address,
                            name: name,
                        });
                    }),
                    type: type,
                    matches: matches,
                    matched: matched,
                });
                _b.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, (0, result_js_1.ok)({ matches: matches })];
        }
    });
}); };
var addPageMatches = function (input) {
    var items = input.items, type = input.type, matches = input.matches, matched = input.matched;
    for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
        var item = items_1[_i];
        var key = "".concat(type, "\0").concat(item.address);
        if (matched.has(key))
            continue;
        matches.push({ type: type, address: item.address, value: item.name });
        matched.add(key);
    }
};
var traceReferences = function (call, observe, request) { return __awaiter(void 0, void 0, void 0, function () {
    var references, residual, containing, _i, _a, match, observed, unknown, sources, _b, sources_2, source, containingProcedure, resolved;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                references = [];
                residual = [];
                containing = new Map();
                _i = 0, _a = request.matches;
                _c.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 8];
                match = _a[_i];
                return [4 /*yield*/, observe("xrefs", { address: match.address }, request.signal)];
            case 2:
                observed = _c.sent();
                if (!observed.ok)
                    return [2 /*return*/, observed];
                unknown = "References to ".concat(match.address, " were truncated by the provider; additional references may exist.");
                if (observed.value.referencesTruncated === true &&
                    !residual.includes(unknown))
                    residual.push(unknown);
                sources = observed.value.result;
                if (!Array.isArray(sources))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("xrefs", "provider returned a non-array result"))];
                _b = 0, sources_2 = sources;
                _c.label = 3;
            case 3:
                if (!(_b < sources_2.length)) return [3 /*break*/, 7];
                source = sources_2[_b];
                if (typeof source !== "string")
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("xrefs", "provider returned a non-address value"))];
                containingProcedure = containing.get(source);
                if (!(containingProcedure === undefined)) return [3 /*break*/, 5];
                return [4 /*yield*/, call("resolve_containing_procedure", { address: source }, request.signal)];
            case 4:
                resolved = _c.sent();
                if (!resolved.ok)
                    return [2 /*return*/, resolved];
                containingProcedure = resolved.value;
                containing.set(source, containingProcedure);
                _c.label = 5;
            case 5:
                references.push({
                    target_address: match.address,
                    source_address: source,
                    containing_procedure: containingProcedure,
                });
                _c.label = 6;
            case 6:
                _b++;
                return [3 /*break*/, 3];
            case 7:
                _i++;
                return [3 /*break*/, 1];
            case 8: return [2 /*return*/, (0, result_js_1.ok)({ references: references, residual: residual })];
        }
    });
}); };
