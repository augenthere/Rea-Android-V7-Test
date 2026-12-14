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
Object.defineProperty(exports, "__esModule", { value: true });
exports.consumeWithOrderedReads = void 0;
/**
 * Overlap independent reads with an enumeration while consuming their results
 * in enumeration order. `read` returns undefined for items it skips. At most
 * `width` reads are in flight. A failure is reported as a one-at-a-time loop
 * would report it: an earlier item's read or consume failure wins over a
 * later read failure or an enumeration failure. Every started read settles
 * before this returns or throws, and an enumeration left early is closed as
 * `for await` would close it.
 */
var consumeWithOrderedReads = function (items, width, read, consume) { return __awaiter(void 0, void 0, void 0, function () {
    var pending, consumeNext, iterator, iterating, step, cause_1, started;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                pending = [];
                consumeNext = function () { return __awaiter(void 0, void 0, void 0, function () {
                    var next, result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                next = pending.shift();
                                if (next === undefined)
                                    return [2 /*return*/];
                                return [4 /*yield*/, next.result];
                            case 1:
                                result = _a.sent();
                                if (!result.ok)
                                    throw result.error;
                                return [4 /*yield*/, consume(next.item, result.value)];
                            case 2:
                                _a.sent();
                                return [2 /*return*/];
                        }
                    });
                }); };
                iterator = items[Symbol.asyncIterator]();
                iterating = true;
                _b.label = 1;
            case 1:
                _b.trys.push([1, , 15, 19]);
                _b.label = 2;
            case 2:
                if (!iterating) return [3 /*break*/, 12];
                step = void 0;
                _b.label = 3;
            case 3:
                _b.trys.push([3, 5, , 9]);
                return [4 /*yield*/, iterator.next()];
            case 4:
                step = _b.sent();
                return [3 /*break*/, 9];
            case 5:
                cause_1 = _b.sent();
                iterating = false;
                _b.label = 6;
            case 6:
                if (!(pending.length > 0)) return [3 /*break*/, 8];
                return [4 /*yield*/, consumeNext()];
            case 7:
                _b.sent();
                return [3 /*break*/, 6];
            case 8: throw cause_1;
            case 9:
                if (step.done === true) {
                    iterating = false;
                    return [3 /*break*/, 12];
                }
                started = read(step.value);
                if (started === undefined)
                    return [3 /*break*/, 2];
                pending.push({
                    item: step.value,
                    result: started.then(function (value) { return ({ ok: true, value: value }); }, function (error) { return ({ ok: false, error: error }); }),
                });
                if (!(pending.length >= width)) return [3 /*break*/, 11];
                return [4 /*yield*/, consumeNext()];
            case 10:
                _b.sent();
                _b.label = 11;
            case 11: return [3 /*break*/, 2];
            case 12:
                if (!(pending.length > 0)) return [3 /*break*/, 14];
                return [4 /*yield*/, consumeNext()];
            case 13:
                _b.sent();
                return [3 /*break*/, 12];
            case 14: return [3 /*break*/, 19];
            case 15:
                if (!iterating) return [3 /*break*/, 17];
                return [4 /*yield*/, ((_a = iterator.return) === null || _a === void 0 ? void 0 : _a.call(iterator).catch(function () { return undefined; }))];
            case 16:
                _b.sent();
                _b.label = 17;
            case 17: return [4 /*yield*/, Promise.all(pending.map(function (_a) {
                    var result = _a.result;
                    return result;
                }))];
            case 18:
                _b.sent();
                return [7 /*endfinally*/];
            case 19: return [2 /*return*/];
        }
    });
}); };
exports.consumeWithOrderedReads = consumeWithOrderedReads;
