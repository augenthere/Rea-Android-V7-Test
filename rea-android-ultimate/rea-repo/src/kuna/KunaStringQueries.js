"use strict";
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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _KunaStringQueries_instances, _KunaStringQueries_inventory, _KunaStringQueries_failure, _KunaStringQueries_pending, _KunaStringQueries_load, _KunaStringQueries_cancelled;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaStringQueries = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisSearch_js_1 = require("../domain/analysisSearch.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var result_js_1 = require("../domain/result.js");
var KunaAddress_js_1 = require("./KunaAddress.js");
var KunaQueryErrors_js_1 = require("./KunaQueryErrors.js");
var KunaLimits_js_1 = require("./KunaLimits.js");
var KunaStringInventory_js_1 = require("./KunaStringInventory.js");
/** One validated scan shared by literal, regex and exact-address queries. */
var KunaStringQueries = /** @class */ (function () {
    function KunaStringQueries(work) {
        _KunaStringQueries_instances.add(this);
        this.work = work;
        _KunaStringQueries_inventory.set(this, void 0);
        _KunaStringQueries_failure.set(this, void 0);
        _KunaStringQueries_pending.set(this, void 0);
    }
    KunaStringQueries.prototype.execute = function (operation, parameters, installation, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var query, address, inventory, available, items, matched, predicate_1, selected;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                        query = operation === "search_strings"
                            ? analysisSearch_js_1.analysisSearchQuerySchema.safeParse(parameters)
                            : undefined;
                        if (query !== undefined && !query.success)
                            return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, query.error.issues, parameters))];
                        address = operation === "list_strings" && parameters.address !== undefined
                            ? (0, KunaAddress_js_1.normalizeKunaAddress)(parameters.address)
                            : undefined;
                        if (operation === "list_strings" &&
                            parameters.address !== undefined &&
                            address === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, {
                                    userMessage: "Use an explicit hexadecimal u64 string address.",
                                }))];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaStringQueries_instances, "m", _KunaStringQueries_load).call(this, installation, operation, signal)];
                    case 1:
                        inventory = _a.sent();
                        if (!inventory.ok)
                            return [2 /*return*/, (0, result_js_1.err)((0, KunaQueryErrors_js_1.kunaQueryFailureForCaller)(inventory.error, operation))];
                        if (__classPrivateFieldGet(this, _KunaStringQueries_instances, "m", _KunaStringQueries_cancelled).call(this, signal))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                        available = inventory.value.items;
                        if (address !== undefined)
                            items = available.filter(function (item) { return item.address === address; });
                        if (!((query === null || query === void 0 ? void 0 : query.success) === true)) return [3 /*break*/, 4];
                        if (!(query.data.mode === "regex")) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.work.match({
                                operation: operation,
                                pattern: query.data.pattern,
                                caseSensitive: query.data.case_sensitive,
                                values: function () { return available.map(function (item) { return item.value; }); },
                                signal: signal,
                            })];
                    case 2:
                        matched = _a.sent();
                        if (!matched.ok)
                            return [2 /*return*/, matched];
                        items = matched.value.map(function (index) { return available[index]; });
                        return [3 /*break*/, 4];
                    case 3:
                        predicate_1 = (0, analysisSearch_js_1.analysisSearchPredicate)(query.data);
                        items = available.filter(function (item) { return predicate_1(item.value); });
                        _a.label = 4;
                    case 4:
                        selected = items !== null && items !== void 0 ? items : __spreadArray([], available, true);
                        return [2 /*return*/, (0, result_js_1.ok)({
                                result: selected,
                                source: {
                                    kind: "kuna-string-inventory",
                                    sha256: inventory.value.sha256,
                                    bytes: inventory.value.bytes,
                                    scanned: inventory.value.scanned,
                                    encoding: "all",
                                    min_length: KunaLimits_js_1.KUNA_STRING_MIN_LENGTH,
                                    termination: "any",
                                    xrefs: false,
                                    inventory_count: inventory.value.items.length,
                                    selected_count: selected.length,
                                },
                            })];
                }
            });
        });
    };
    /** Called only after session-owned work has drained. */
    KunaStringQueries.prototype.clear = function () {
        __classPrivateFieldSet(this, _KunaStringQueries_inventory, undefined, "f");
        __classPrivateFieldSet(this, _KunaStringQueries_failure, undefined, "f");
        __classPrivateFieldSet(this, _KunaStringQueries_pending, undefined, "f");
    };
    return KunaStringQueries;
}());
exports.KunaStringQueries = KunaStringQueries;
_KunaStringQueries_inventory = new WeakMap(), _KunaStringQueries_failure = new WeakMap(), _KunaStringQueries_pending = new WeakMap(), _KunaStringQueries_instances = new WeakSet(), _KunaStringQueries_load = function _KunaStringQueries_load(installation, operation, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var stopped, pending_1, release;
        var _this = this;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _KunaStringQueries_inventory, "f") !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(__classPrivateFieldGet(this, _KunaStringQueries_inventory, "f"))];
                    if (__classPrivateFieldGet(this, _KunaStringQueries_failure, "f") !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _KunaStringQueries_failure, "f"))];
                    if (!(((_a = __classPrivateFieldGet(this, _KunaStringQueries_pending, "f")) === null || _a === void 0 ? void 0 : _a.controller.signal.aborted) === true)) return [3 /*break*/, 2];
                    return [4 /*yield*/, this.work.wait(__classPrivateFieldGet(this, _KunaStringQueries_pending, "f"), signal, operation)];
                case 1:
                    stopped = _b.sent();
                    if (!stopped.ok && !(stopped.error instanceof analysisErrorCore_js_1.AnalysisCancelledError))
                        return [2 /*return*/, stopped];
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    return [2 /*return*/, __classPrivateFieldGet(this, _KunaStringQueries_instances, "m", _KunaStringQueries_load).call(this, installation, operation, signal)];
                case 2:
                    if (__classPrivateFieldGet(this, _KunaStringQueries_pending, "f") === undefined) {
                        pending_1 = this.work.start(function (producerSignal) {
                            return _this.work.scan({
                                installation: installation,
                                operation: "kuna:strings",
                                arguments: function (input) { return [
                                    "strings",
                                    input,
                                    "--json",
                                    "--encoding",
                                    "all",
                                    "--min-length",
                                    String(KunaLimits_js_1.KUNA_STRING_MIN_LENGTH),
                                    "--termination",
                                    "any",
                                    "--no-xrefs",
                                ]; },
                                timeoutMs: installation.configuration.projectTimeoutMs,
                            }, new KunaStringInventory_js_1.KunaStringInventoryReader(), producerSignal, function (failure) {
                                __classPrivateFieldSet(_this, _KunaStringQueries_failure, failure, "f");
                            });
                        }, function (value) {
                            __classPrivateFieldSet(_this, _KunaStringQueries_inventory, value, "f");
                        });
                        __classPrivateFieldSet(this, _KunaStringQueries_pending, pending_1, "f");
                        release = function () {
                            if (__classPrivateFieldGet(_this, _KunaStringQueries_pending, "f") === pending_1)
                                __classPrivateFieldSet(_this, _KunaStringQueries_pending, undefined, "f");
                        };
                        void pending_1.promise.then(release, release);
                    }
                    return [2 /*return*/, this.work.wait(__classPrivateFieldGet(this, _KunaStringQueries_pending, "f"), signal, operation)];
            }
        });
    });
}, _KunaStringQueries_cancelled = function _KunaStringQueries_cancelled(signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
