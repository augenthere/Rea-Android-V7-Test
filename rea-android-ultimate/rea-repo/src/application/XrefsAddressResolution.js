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
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveXrefsAddress = void 0;
var toolOutputSchemaPrimitives_js_1 = require("../contracts/toolOutputSchemaPrimitives.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var ProcedureAddressResolution_js_1 = require("./ProcedureAddressResolution.js");
/** Resolve a CLI symbol selector without changing existing address spellings. */
var resolveXrefsAddress = function (analysis, selector, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var inventory, addresses, _i, _a, _b, index, item, parsed, address;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if (selector.length === 0 ||
                    /^[0-9a-f]+$/iu.test(selector) ||
                    /^0x/iu.test(selector) ||
                    /:0x/iu.test(selector))
                    return [2 /*return*/, (0, result_js_1.ok)(selector)];
                return [4 /*yield*/, analysis.execute("list_names", {}, { signal: signal })];
            case 1:
                inventory = _c.sent();
                if (!inventory.ok) {
                    if (inventory.error instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError &&
                        inventory.error.operation === "list_names" &&
                        !inventory.error.cleanupIncomplete)
                        return [2 /*return*/, (0, ProcedureAddressResolution_js_1.resolveProcedureAddress)(function (operation, parameters, signal) { return __awaiter(void 0, void 0, void 0, function () {
                                var result;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, analysis.execute(operation, parameters, signal === undefined ? {} : { signal: signal })];
                                        case 1:
                                            result = _a.sent();
                                            return [2 /*return*/, result.ok ? (0, result_js_1.ok)(result.value.result) : result];
                                    }
                                });
                            }); }, selector, signal)];
                    return [2 /*return*/, inventory];
                }
                if (!Array.isArray(inventory.value.result))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("list_names", "Expected a symbol inventory array"))];
                addresses = new Set();
                for (_i = 0, _a = inventory.value.result.entries(); _i < _a.length; _i++) {
                    _b = _a[_i], index = _b[0], item = _b[1];
                    parsed = toolOutputSchemaPrimitives_js_1.addressedValue.safeParse(item);
                    if (!parsed.success || parsed.data.address.length === 0)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("list_names", "Invalid symbol inventory entry at index ".concat(index)))];
                    if (parsed.data.value === selector)
                        addresses.add(parsed.data.address);
                }
                address = addresses[0];
                if (addresses.size === 1 && address !== undefined)
                    return [2 /*return*/, (0, result_js_1.ok)(address)];
                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("xrefs", undefined, [
                        {
                            path: ["address"],
                            reason: "invalid_value",
                            message: addresses.size === 0
                                ? "Unknown analyzed symbol name ".concat(JSON.stringify(selector), ". Use an exact analyzed name or a hexadecimal address.")
                                : "Analyzed symbol name ".concat(JSON.stringify(selector), " is ambiguous at ").concat(__spreadArray([], addresses, true).join(", "), ". Select an exact address."),
                        },
                    ]))];
        }
    });
}); };
exports.resolveXrefsAddress = resolveXrefsAddress;
