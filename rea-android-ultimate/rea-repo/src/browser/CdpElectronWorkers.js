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
exports.captureElectronWorkers = void 0;
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var CdpOptionalCommand_js_1 = require("./CdpOptionalCommand.js");
var ElectronFileScope_js_1 = require("./ElectronFileScope.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
/** Inventory local worker targets without attaching to them. */
var captureElectronWorkers = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var result, workers, targetInfos, _i, targetInfos_1, entry, target, type, openerTargetId, parentFrameId, path, targetId;
    var _a, _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0: return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(__assign({ connection: input.connection, sessionId: undefined }, (input.signal === undefined ? {} : { signal: input.signal })), "Target.getTargets", {}, input.limitations)];
            case 1:
                result = _d.sent();
                if (result === undefined) {
                    input.completeness.unavailable("workers");
                    return [2 /*return*/, []];
                }
                workers = [];
                targetInfos = (_a = (0, CdpCaptureValues_js_1.recordValue)(result)) === null || _a === void 0 ? void 0 : _a.targetInfos;
                if (!Array.isArray(targetInfos)) {
                    input.completeness.exclude("workers", "invalid_protocol_value", null);
                    return [2 /*return*/, []];
                }
                _i = 0, targetInfos_1 = targetInfos;
                _d.label = 2;
            case 2:
                if (!(_i < targetInfos_1.length)) return [3 /*break*/, 5];
                entry = targetInfos_1[_i];
                target = (0, CdpCaptureValues_js_1.recordValue)(entry);
                if (target === undefined) {
                    input.completeness.exclude("workers", "invalid_protocol_value");
                    return [3 /*break*/, 4];
                }
                type = (_b = (0, CdpCaptureValues_js_1.cdpStringValue)(target.type)) !== null && _b !== void 0 ? _b : "";
                if (!type.includes("worker"))
                    return [3 /*break*/, 4];
                openerTargetId = boundedTargetField(target.openerId);
                parentFrameId = boundedTargetField(target.parentFrameId);
                if (openerTargetId !== input.target.id &&
                    (parentFrameId === null || !input.frameIds.has(parentFrameId))) {
                    input.completeness.exclude("workers", "out_of_target_scope");
                    return [3 /*break*/, 4];
                }
                return [4 /*yield*/, (0, ElectronFileScope_js_1.authorizedElectronFile)((_c = (0, CdpCaptureValues_js_1.cdpStringValue)(target.url)) !== null && _c !== void 0 ? _c : "")];
            case 3:
                path = _d.sent();
                if (path === undefined) {
                    input.completeness.exclude("workers", "out_of_target_scope");
                    return [3 /*break*/, 4];
                }
                targetId = boundedTargetField(target.targetId);
                if (targetId === null) {
                    input.completeness.exclude("workers", "invalid_protocol_value");
                    return [3 /*break*/, 4];
                }
                if (typeof target.attached !== "boolean") {
                    input.completeness.exclude("workers", "invalid_protocol_value");
                    return [3 /*break*/, 4];
                }
                workers.push({
                    target_id: targetId,
                    type: type,
                    file_path: path,
                    attached: target.attached,
                    opener_target_id: openerTargetId,
                    parent_frame_id: parentFrameId,
                });
                _d.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5: return [2 /*return*/, workers.sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.target_id, right.target_id);
                })];
        }
    });
}); };
exports.captureElectronWorkers = captureElectronWorkers;
var boundedTargetField = function (value) {
    var field = (0, CdpCaptureValues_js_1.cdpStringValue)(value);
    return field === undefined || field === "" ? null : field;
};
