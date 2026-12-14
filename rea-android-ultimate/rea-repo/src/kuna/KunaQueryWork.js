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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _KunaQueryWork_instances, _KunaQueryWork_nativeSlots, _KunaQueryWork_regexSlots, _KunaQueryWork_match;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaQueryWork = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var AbortablePromise_js_1 = require("../process/AbortablePromise.js");
var RegexMatcher_js_1 = require("../process/RegexMatcher.js");
var KunaLimits_js_1 = require("./KunaLimits.js");
var KunaRunSlots_js_1 = require("./KunaRunSlots.js");
/** Shared admission, cancellation and cleanup for session metadata queries. */
var KunaQueryWork = /** @class */ (function () {
    function KunaQueryWork(commands, lifetime) {
        _KunaQueryWork_instances.add(this);
        this.commands = commands;
        this.lifetime = lifetime;
        _KunaQueryWork_nativeSlots.set(this, new KunaRunSlots_js_1.KunaRunSlots(1));
        _KunaQueryWork_regexSlots.set(this, new KunaRunSlots_js_1.KunaRunSlots(1));
    }
    /** Unproven process cleanup retains both leases in the native command owner. */
    KunaQueryWork.prototype.run = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var local, release, foreground_1, cause_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaQueryWork_nativeSlots, "f").acquire(request.signal)];
                    case 1:
                        local = _a.sent();
                        if (local === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 5, , 6]);
                        return [4 /*yield*/, this.lifetime.runSlots.acquire(request.signal)];
                    case 3:
                        foreground_1 = _a.sent();
                        if (foreground_1 === undefined) {
                            local();
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                        }
                        release = function () {
                            foreground_1();
                            local();
                        };
                        return [4 /*yield*/, this.commands.run(__assign(__assign({}, request), { releaseRun: release }))];
                    case 4: return [2 /*return*/, _a.sent()];
                    case 5:
                        cause_1 = _a.sent();
                        if (release === undefined)
                            local();
                        else
                            release();
                        throw cause_1;
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Run a whole-program command whose stdout `reader` validates as it
     * arrives. A rejected document stops Kuna and reports why; diagnostics
     * beyond their buffer recur for this target and executable, so they are
     * passed to `retain` for the session to keep.
     */
    KunaQueryWork.prototype.scan = function (request, reader, signal, retain) {
        return __awaiter(this, void 0, void 0, function () {
            var run, rejection;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.run(__assign(__assign({}, request), { outputBytes: KunaLimits_js_1.KUNA_DIAGNOSTIC_BYTES, stdout: reader, signal: AbortSignal.any([signal, reader.rejected]) }))];
                    case 1:
                        run = _a.sent();
                        if (run.ok)
                            return [2 /*return*/, reader.finish(run.value.input)];
                        rejection = reader.rejection;
                        if (rejection !== undefined &&
                            run.error instanceof analysisErrorCore_js_1.AnalysisCancelledError &&
                            !signal.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(rejection)];
                        if (run.error instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError &&
                            run.error.resource === "memory")
                            retain(run.error);
                        return [2 /*return*/, run];
                }
            });
        });
    };
    /** Bound inventory copies and regex workers; close cancels and drains both. */
    KunaQueryWork.prototype.match = function (input) {
        var signal = AbortSignal.any(__spreadArray([
            this.lifetime.signal
        ], (input.signal === undefined ? [] : [input.signal]), true));
        return this.lifetime.own(__classPrivateFieldGet(this, _KunaQueryWork_instances, "m", _KunaQueryWork_match).call(this, input, signal));
    };
    KunaQueryWork.prototype.start = function (load, accept) {
        var controller = new AbortController();
        var signal = AbortSignal.any([this.lifetime.signal, controller.signal]);
        var pending = {
            promise: this.lifetime.own(load(signal)),
            controller: controller,
            settled: false,
            waiters: 0,
        };
        void pending.promise.then(function (result) {
            pending.settled = true;
            if (result.ok && !signal.aborted)
                accept(result.value);
        }, function () {
            pending.settled = true;
        });
        return pending;
    };
    KunaQueryWork.prototype.wait = function (pending, signal, operation) {
        return __awaiter(this, void 0, void 0, function () {
            var result, stopped;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        pending.waiters += 1;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, , 5, 6]);
                        return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)(pending.promise, signal)];
                    case 2:
                        result = _a.sent();
                        if (!(result === AbortablePromise_js_1.ABORTED && pending.waiters === 1 && !pending.settled)) return [3 /*break*/, 4];
                        pending.controller.abort();
                        return [4 /*yield*/, pending.promise];
                    case 3:
                        stopped = _a.sent();
                        if (!stopped.ok && !(stopped.error instanceof analysisErrorCore_js_1.AnalysisCancelledError))
                            return [2 /*return*/, stopped];
                        _a.label = 4;
                    case 4: return [2 /*return*/, result === AbortablePromise_js_1.ABORTED
                            ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))
                            : result];
                    case 5:
                        pending.waiters -= 1;
                        if (pending.waiters === 0 && !pending.settled)
                            pending.controller.abort();
                        return [7 /*endfinally*/];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    return KunaQueryWork;
}());
exports.KunaQueryWork = KunaQueryWork;
_KunaQueryWork_nativeSlots = new WeakMap(), _KunaQueryWork_regexSlots = new WeakMap(), _KunaQueryWork_instances = new WeakSet(), _KunaQueryWork_match = function _KunaQueryWork_match(input, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var release;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaQueryWork_regexSlots, "f").acquire(signal)];
                case 1:
                    release = _a.sent();
                    if (release === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(input.operation))];
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, , 4, 5]);
                    return [4 /*yield*/, (0, RegexMatcher_js_1.matchRegexValues)(__assign(__assign({}, input), { values: input.values(), signal: signal }))];
                case 3: return [2 /*return*/, _a.sent()];
                case 4:
                    release();
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
};
