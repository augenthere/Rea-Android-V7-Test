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
exports.collectJavaScriptDerivedSemanticsSteps = collectJavaScriptDerivedSemanticsSteps;
var javascriptSemanticAsyncEffects_js_1 = require("./javascriptSemanticAsyncEffects.js");
var javascriptSemanticCalls_js_1 = require("./javascriptSemanticCalls.js");
var javascriptSemanticChildProcesses_js_1 = require("./javascriptSemanticChildProcesses.js");
var javascriptSemanticFingerprints_js_1 = require("./javascriptSemanticFingerprints.js");
var javascriptSemanticDataEffects_js_1 = require("./javascriptSemanticDataEffects.js");
var javascriptSemanticPromises_js_1 = require("./javascriptSemanticPromises.js");
var javascriptSemanticObjects_js_1 = require("./javascriptSemanticObjects.js");
var javascriptSemanticResources_js_1 = require("./javascriptSemanticResources.js");
/** Compose bounded semantic passes after lexical definitions are available. */
/**
 * Collect derived semantics with a yield between collectors. Each collector
 * completes before the next starts, so results equal the synchronous form.
 */
function collectJavaScriptDerivedSemanticsSteps(program, state, callables, parserPartial) {
    var calls, promiseOperations, asyncEffects, childProcesses, dataEffects, resourceOperations, objectOperations, functionFingerprints;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                calls = (0, javascriptSemanticCalls_js_1.collectJavaScriptSemanticCalls)(program, state, callables);
                return [4 /*yield*/];
            case 1:
                _a.sent();
                promiseOperations = (0, javascriptSemanticPromises_js_1.collectJavaScriptSemanticPromises)(program, state, callables);
                return [4 /*yield*/];
            case 2:
                _a.sent();
                asyncEffects = (0, javascriptSemanticAsyncEffects_js_1.collectJavaScriptSemanticAsyncEffects)(program, state, callables);
                return [4 /*yield*/];
            case 3:
                _a.sent();
                childProcesses = (0, javascriptSemanticChildProcesses_js_1.collectJavaScriptSemanticChildProcesses)(program, state, callables);
                return [4 /*yield*/];
            case 4:
                _a.sent();
                dataEffects = (0, javascriptSemanticDataEffects_js_1.collectJavaScriptSemanticDataEffects)(program, state, callables);
                return [4 /*yield*/];
            case 5:
                _a.sent();
                resourceOperations = (0, javascriptSemanticResources_js_1.collectJavaScriptSemanticResources)(program, state, callables);
                return [4 /*yield*/];
            case 6:
                _a.sent();
                objectOperations = (0, javascriptSemanticObjects_js_1.collectJavaScriptSemanticObjects)(program, state, callables);
                return [4 /*yield*/];
            case 7:
                _a.sent();
                return [5 /*yield**/, __values((0, javascriptSemanticFingerprints_js_1.collectJavaScriptSemanticFingerprintsSteps)({
                        state: state,
                        callables: callables,
                        calls: calls,
                        promises: promiseOperations,
                        events: asyncEffects.eventOperations,
                        timers: asyncEffects.timerOperations,
                        childProcessSpawns: childProcesses.childProcessSpawns,
                        childProcessInteractions: childProcesses.childProcessInteractions,
                        requestOperations: dataEffects.requestOperations,
                        resourceOperations: resourceOperations,
                        parserPartial: parserPartial,
                    }))];
            case 8:
                functionFingerprints = _a.sent();
                return [2 /*return*/, __assign(__assign(__assign(__assign(__assign(__assign({}, calls), { promiseOperations: promiseOperations }), asyncEffects), childProcesses), dataEffects), { resourceOperations: resourceOperations, objectOperations: objectOperations, functionFingerprints: functionFingerprints })];
        }
    });
}
