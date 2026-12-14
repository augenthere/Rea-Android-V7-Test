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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _HopperRegexSearch_instances, _HopperRegexSearch_active, _HopperRegexSearch_execute;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HopperRegexSearch = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var hopperErrors_js_1 = require("../domain/hopperErrors.js");
var result_js_1 = require("../domain/result.js");
var analysisSearchContract_js_1 = require("../contracts/analysisSearchContract.js");
var RegexMatcher_js_1 = require("../process/RegexMatcher.js");
var inputSchema = zod_1.z.strictObject(__assign(__assign({}, analysisSearchContract_js_1.analysisSearchInput), { mode: zod_1.z.literal("regex") }));
/** Match collected native facts off Hopper's API thread, with cancellable lifetime. */
var HopperRegexSearch = /** @class */ (function () {
    function HopperRegexSearch(client) {
        _HopperRegexSearch_instances.add(this);
        this.client = client;
        _HopperRegexSearch_active.set(this, new Map());
    }
    HopperRegexSearch.prototype.execute = function (operation, parameters, options) {
        var _this = this;
        var controller = new AbortController();
        var signal = (options === null || options === void 0 ? void 0 : options.signal) === undefined
            ? controller.signal
            : AbortSignal.any([controller.signal, options.signal]);
        var pending = __classPrivateFieldGet(this, _HopperRegexSearch_instances, "m", _HopperRegexSearch_execute).call(this, operation, parameters, __assign(__assign({}, options), { signal: signal }));
        __classPrivateFieldGet(this, _HopperRegexSearch_active, "f").set(controller, pending);
        void pending.then(function () { return __classPrivateFieldGet(_this, _HopperRegexSearch_active, "f").delete(controller); }, function () { return __classPrivateFieldGet(_this, _HopperRegexSearch_active, "f").delete(controller); });
        return pending;
    };
    /** Abort matching workers before their provider session closes. */
    HopperRegexSearch.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, controller;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        for (_i = 0, _a = __classPrivateFieldGet(this, _HopperRegexSearch_active, "f").keys(); _i < _a.length; _i++) {
                            controller = _a[_i];
                            controller.abort();
                        }
                        return [4 /*yield*/, Promise.all(__classPrivateFieldGet(this, _HopperRegexSearch_active, "f").values())];
                    case 1:
                        _b.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    return HopperRegexSearch;
}());
exports.HopperRegexSearch = HopperRegexSearch;
_HopperRegexSearch_active = new WeakMap(), _HopperRegexSearch_instances = new WeakSet(), _HopperRegexSearch_execute = function _HopperRegexSearch_execute(operation, parameters, options) {
    return __awaiter(this, void 0, void 0, function () {
        var input, inventoryOptions, inventory, parsed, matched, selected;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    input = inputSchema.safeParse(parameters);
                    if (!input.success)
                        return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperRemoteError(-32000, "Invalid search arguments: ".concat(input.error.message), { diagnosticType: "invalid_request", operation: operation }))];
                    inventoryOptions = __assign(__assign({}, options), (options.progress === undefined
                        ? {}
                        : {
                            progress: {
                                report: function (update) {
                                    var _a, _b;
                                    return (_b = (_a = options.progress) === null || _a === void 0 ? void 0 : _a.report(__assign(__assign({}, update), { completed: update.total === null || update.total === 0
                                            ? 0
                                            : Math.min(0.5, update.completed / update.total / 2), total: 1 }))) !== null && _b !== void 0 ? _b : Promise.resolve();
                                },
                            },
                        }));
                    return [4 /*yield*/, this.client.callTool(operation === "search_strings" ? "list_strings" : "list_procedures", input.data.document === undefined
                            ? {}
                            : { document: input.data.document }, inventoryOptions)];
                case 1:
                    inventory = _d.sent();
                    if (!inventory.ok)
                        return [2 /*return*/, inventory];
                    parsed = zod_1.z.array(hopperValues_js_1.analysisStringSchema).safeParse(inventory.value);
                    if (!parsed.success)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Hopper search inventory is malformed"))];
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    return [4 /*yield*/, ((_b = options.progress) === null || _b === void 0 ? void 0 : _b.report({
                            phase: "hopper_regex",
                            completed: 0.5,
                            total: 1,
                            message: "Matching inventory in cancellable regex worker",
                        }).catch(function () { return undefined; }))];
                case 2:
                    _d.sent();
                    if ((_c = options.signal) === null || _c === void 0 ? void 0 : _c.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    return [4 /*yield*/, (0, RegexMatcher_js_1.matchRegexValues)({
                            operation: operation,
                            pattern: input.data.pattern,
                            caseSensitive: input.data.case_sensitive,
                            values: parsed.data.map(function (item) { return item.value; }),
                            signal: options.signal,
                            invalidPattern: function (reason) {
                                return new hopperErrors_js_1.HopperRemoteError(-32000, "Invalid regex pattern: ".concat(reason), {
                                    diagnosticType: "invalid_request",
                                    operation: operation,
                                });
                            },
                        })];
                case 3:
                    matched = _d.sent();
                    if (!matched.ok)
                        return [2 /*return*/, matched];
                    selected = new Set(matched.value);
                    return [2 /*return*/, (0, result_js_1.ok)(parsed.data.filter(function (_, index) { return selected.has(index); }))];
            }
        });
    });
};
