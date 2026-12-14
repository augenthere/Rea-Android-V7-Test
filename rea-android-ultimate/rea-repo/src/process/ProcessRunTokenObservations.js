"use strict";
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
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
var __asyncGenerator = (this && this.__asyncGenerator) || function (thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
    function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
    function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
    function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
    function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
    function fulfill(value) { resume("next", value); }
    function reject(value) { resume("throw", value); }
    function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readProcessRunTokens = readProcessRunTokens;
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
/** Read only ownership tokens, using per-process fallback for missing batch rows. */
function readProcessRunTokens(host, processes, signal) {
    return __asyncGenerator(this, arguments, function readProcessRunTokens_1() {
        var batch, batchFailure, _a, cause_1, _i, processes_1, process_1, observation, environment, _b, cause_2, reason;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    if (!(processes.length === 0)) return [3 /*break*/, 2];
                    return [4 /*yield*/, __await(void 0)];
                case 1: return [2 /*return*/, _c.sent()];
                case 2:
                    if (!(host.runTokens !== undefined)) return [3 /*break*/, 9];
                    _c.label = 3;
                case 3:
                    _c.trys.push([3, 8, , 9]);
                    if (!(signal === undefined)) return [3 /*break*/, 5];
                    return [4 /*yield*/, __await(host.runTokens(processes))];
                case 4:
                    _a = _c.sent();
                    return [3 /*break*/, 7];
                case 5: return [4 /*yield*/, __await(host.runTokens(processes, signal))];
                case 6:
                    _a = _c.sent();
                    _c.label = 7;
                case 7:
                    batch = _a;
                    return [3 /*break*/, 9];
                case 8:
                    cause_1 = _c.sent();
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    batchFailure = errorMessage(cause_1);
                    return [3 /*break*/, 9];
                case 9:
                    _i = 0, processes_1 = processes;
                    _c.label = 10;
                case 10:
                    if (!(_i < processes_1.length)) return [3 /*break*/, 21];
                    process_1 = processes_1[_i];
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    observation = batch === null || batch === void 0 ? void 0 : batch.get(process_1.pid);
                    if (!(observation === undefined)) return [3 /*break*/, 17];
                    _c.label = 11;
                case 11:
                    _c.trys.push([11, 16, , 17]);
                    if (!(signal === undefined)) return [3 /*break*/, 13];
                    return [4 /*yield*/, __await(host.environment(process_1.pid))];
                case 12:
                    _b = _c.sent();
                    return [3 /*break*/, 15];
                case 13: return [4 /*yield*/, __await(host.environment(process_1.pid, signal))];
                case 14:
                    _b = _c.sent();
                    _c.label = 15;
                case 15:
                    environment = _b;
                    observation = {
                        state: "readable",
                        runId: environment.REA_PROCESS_RUN_ID,
                    };
                    return [3 /*break*/, 17];
                case 16:
                    cause_2 = _c.sent();
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    reason = errorMessage(cause_2);
                    observation = {
                        state: "unavailable",
                        reason: batchFailure === undefined
                            ? reason
                            : "".concat(reason, "; run-token batch failed: ").concat(batchFailure),
                    };
                    return [3 /*break*/, 17];
                case 17:
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [4 /*yield*/, __await({ process: process_1, observation: observation })];
                case 18: return [4 /*yield*/, _c.sent()];
                case 19:
                    _c.sent();
                    _c.label = 20;
                case 20:
                    _i++;
                    return [3 /*break*/, 10];
                case 21: return [2 /*return*/];
            }
        });
    });
}
