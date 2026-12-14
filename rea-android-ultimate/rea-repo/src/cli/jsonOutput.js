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
exports.writeOutputText = exports.writeJsonOutput = void 0;
exports.jsonOutputParts = jsonOutputParts;
var jsonSerialization_js_1 = require("../domain/jsonSerialization.js");
/**
 * Write ordinary JSON without constructing a document-sized string.
 *
 * `json` is indented for a terminal reader. Piped or redirected output, which
 * agents and scripts consume, is compact: indentation adds no information and
 * measured 16-45% more model tokens on real results. The value is identical.
 */
var writeJsonOutput = function (value_1, destination_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([value_1, destination_1], args_1, true), void 0, function (value, destination, format) {
        var _a, _b, part;
        if (format === void 0) { format = "json"; }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _a = 0, _b = (0, jsonSerialization_js_1.bufferedJsonParts)(jsonOutputParts(value, format, isTerminal(destination)));
                    _c.label = 1;
                case 1:
                    if (!(_a < _b.length)) return [3 /*break*/, 4];
                    part = _b[_a];
                    return [4 /*yield*/, (0, exports.writeOutputText)(destination, part)];
                case 2:
                    _c.sent();
                    _c.label = 3;
                case 3:
                    _a++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/];
            }
        });
    });
};
exports.writeJsonOutput = writeJsonOutput;
var isTerminal = function (destination) {
    return "isTTY" in destination && destination.isTTY === true;
};
var writeOutputText = function (destination, part) {
    return new Promise(function (resolve, reject) {
        var onError = function (cause) { return reject(cause); };
        destination.once("error", onError);
        try {
            destination.write(part, function (cause) {
                if (cause) {
                    // A Writable can emit its error after invoking the write callback.
                    setImmediate(function () { return destination.off("error", onError); });
                    reject(cause);
                }
                else {
                    destination.off("error", onError);
                    resolve();
                }
            });
        }
        catch (cause) {
            destination.off("error", onError);
            reject(cause);
        }
    });
};
exports.writeOutputText = writeOutputText;
/** The exact formatted document, including its final newline. */
function jsonOutputParts(value, format, pretty) {
    var _i, value_1, item;
    if (pretty === void 0) { pretty = true; }
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!(format === "jsonl" && Array.isArray(value))) return [3 /*break*/, 6];
                _i = 0, value_1 = value;
                _a.label = 1;
            case 1:
                if (!(_i < value_1.length)) return [3 /*break*/, 5];
                item = value_1[_i];
                return [5 /*yield**/, __values((0, jsonSerialization_js_1.jsonParts)(item))];
            case 2:
                _a.sent();
                return [4 /*yield*/, "\n"];
            case 3:
                _a.sent();
                _a.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/];
            case 6: return [5 /*yield**/, __values((0, jsonSerialization_js_1.jsonParts)(value, pretty && format === "json"))];
            case 7:
                _a.sent();
                return [4 /*yield*/, "\n"];
            case 8:
                _a.sent();
                return [2 /*return*/];
        }
    });
}
