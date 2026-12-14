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
exports.createElfLoadMap = void 0;
var promises_1 = require("node:timers/promises");
var result_js_1 = require("../domain/result.js");
/** Normalize overlapping file-backed interpretations once, before any lookups. */
var createElfLoadMap = function (segments, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var events, active, spans, previous, index, event_1, delta, last, count, conflicts, _i, spans_1, span, locate;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                events = segments
                    .filter(function (segment) { return segment.filesz > 0; })
                    .flatMap(function (segment) { return [
                    { at: segment.vaddr, delta: segment.offset - segment.vaddr, change: 1 },
                    {
                        at: segment.vaddr + segment.filesz,
                        delta: segment.offset - segment.vaddr,
                        change: -1,
                    },
                ]; })
                    .sort(function (left, right) { return left.at - right.at; });
                active = new Map();
                spans = [];
                previous = 0;
                index = 0;
                _b.label = 1;
            case 1:
                if (!(index < events.length)) return [3 /*break*/, 5];
                if (!(index % 4096 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 2:
                _b.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                _b.label = 3;
            case 3:
                event_1 = events[index];
                if (event_1.at > previous && active.size > 0) {
                    delta = active.size === 1 ? active.keys().next().value : null;
                    last = spans.at(-1);
                    if ((last === null || last === void 0 ? void 0 : last.end) === previous && last.delta === delta)
                        last.end = event_1.at;
                    else
                        spans.push({ start: previous, end: event_1.at, delta: delta });
                }
                count = ((_a = active.get(event_1.delta)) !== null && _a !== void 0 ? _a : 0) + event_1.change;
                if (count === 0)
                    active.delete(event_1.delta);
                else
                    active.set(event_1.delta, count);
                previous = event_1.at;
                _b.label = 4;
            case 4:
                index += 1;
                return [3 /*break*/, 1];
            case 5:
                conflicts = [0];
                for (_i = 0, spans_1 = spans; _i < spans_1.length; _i++) {
                    span = spans_1[_i];
                    conflicts.push(conflicts.at(-1) + Number(span.delta === null));
                }
                locate = function (address) {
                    var low = 0, high = spans.length;
                    while (low < high) {
                        var middle = Math.floor((low + high) / 2);
                        if (spans[middle].start <= address)
                            low = middle + 1;
                        else
                            high = middle;
                    }
                    return low - 1;
                };
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [2 /*return*/, function (address, size) {
                        var missing = function () {
                            return (0, result_js_1.err)({ reason: "has no contiguous file-backed PT_LOAD range" });
                        };
                        var ambiguous = function () { return (0, result_js_1.err)({ reason: "has conflicting PT_LOAD mappings" }); };
                        if (!Number.isSafeInteger(address) ||
                            !Number.isSafeInteger(size) ||
                            address < 0 ||
                            size < 0 ||
                            !Number.isSafeInteger(address + size))
                            return missing();
                        var first = locate(address);
                        var span = spans[first];
                        if (span === undefined || (size > 0 && address >= span.end))
                            return missing();
                        if (size === 0) {
                            // A zero-width symbol at a shared endpoint still needs one file offset.
                            if (address > span.end)
                                return missing();
                            var left = spans[first - 1];
                            if (span.delta === null ||
                                (span.start === address &&
                                    (left === null || left === void 0 ? void 0 : left.end) === address &&
                                    left.delta !== span.delta))
                                return ambiguous();
                            return (0, result_js_1.ok)(address + span.delta);
                        }
                        var last = locate(address + size - 1);
                        if (conflicts[last + 1] !== conflicts[first])
                            return ambiguous();
                        return span.delta !== null &&
                            address < span.end &&
                            size <= span.end - address
                            ? (0, result_js_1.ok)(address + span.delta)
                            : missing();
                    }];
        }
    });
}); };
exports.createElfLoadMap = createElfLoadMap;
