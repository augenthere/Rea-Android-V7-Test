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
exports.readPwntoolsFailureEvidence = exports.pwntoolsResourceLimitsSchema = void 0;
var node_path_1 = require("node:path");
var readStableArtifact_js_1 = require("../../artifacts/readStableArtifact.js");
var OwnedCommand_js_1 = require("../../process/OwnedCommand.js");
var PwntoolsRelease_js_1 = require("./PwntoolsRelease.js");
var zod_1 = require("zod");
var PwntoolsRelease_js_2 = require("./PwntoolsRelease.js");
/** Actual limits reported by the owned bridge after lowering inherited soft limits. */
exports.pwntoolsResourceLimitsSchema = zod_1.z.strictObject({
    address_space_bytes: zod_1.z
        .number()
        .int()
        .nonnegative()
        .max(PwntoolsRelease_js_2.PWNTOOLS_LIMITS.addressSpaceBytes),
    cpu_seconds: zod_1.z.number().int().nonnegative().max(PwntoolsRelease_js_2.PWNTOOLS_LIMITS.cpuSeconds),
    file_size_bytes: zod_1.z
        .number()
        .int()
        .nonnegative()
        .max(PwntoolsRelease_js_2.PWNTOOLS_LIMITS.outputBytes),
});
/** Read only bounded owned reports; unverified reserved statuses stay unclassified. */
var readPwntoolsFailureEvidence = function (cause, rootPath, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var limitReport, marker, reported, expected, markerFailure_1, reported, reportFailure_1;
    var _a, _b, _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                if (!(cause instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                    ((_a = cause.snapshot) === null || _a === void 0 ? void 0 : _a.signal) === null &&
                    (cause.snapshot.exitCode === PwntoolsRelease_js_1.PWNTOOLS_MEMORY_FAILURE_EXIT ||
                        cause.snapshot.exitCode === PwntoolsRelease_js_1.PWNTOOLS_FILE_SIZE_FAILURE_EXIT) &&
                    rootPath !== undefined)) return [3 /*break*/, 4];
                _f.label = 1;
            case 1:
                _f.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)((0, node_path_1.join)(rootPath, "resource.failure"), 1, undefined, undefined, resources)];
            case 2:
                reported = _f.sent();
                expected = cause.snapshot.exitCode === PwntoolsRelease_js_1.PWNTOOLS_MEMORY_FAILURE_EXIT ? "M" : "F";
                if (!reported.bytes.equals(Buffer.from(expected, "ascii")))
                    throw new Error("Private bridge failure marker does not match the observed exit status.");
                marker = {
                    resource: expected === "M" ? "memory" : "file-size",
                    failure: null,
                };
                return [3 /*break*/, 4];
            case 3:
                markerFailure_1 = _f.sent();
                marker = {
                    resource: null,
                    failure: markerFailure_1 instanceof Error
                        ? markerFailure_1.message
                        : String(markerFailure_1),
                };
                return [3 /*break*/, 4];
            case 4:
                if (!(cause instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                    (((_b = cause.snapshot) === null || _b === void 0 ? void 0 : _b.signal) === "SIGXCPU" ||
                        ((_c = cause.snapshot) === null || _c === void 0 ? void 0 : _c.signal) === "SIGXFSZ" ||
                        ((((_d = cause.snapshot) === null || _d === void 0 ? void 0 : _d.exitCode) === PwntoolsRelease_js_1.PWNTOOLS_FILE_SIZE_FAILURE_EXIT ||
                            ((_e = cause.snapshot) === null || _e === void 0 ? void 0 : _e.exitCode) === PwntoolsRelease_js_1.PWNTOOLS_MEMORY_FAILURE_EXIT) &&
                            cause.snapshot.signal === null)) &&
                    rootPath !== undefined)) return [3 /*break*/, 8];
                _f.label = 5;
            case 5:
                _f.trys.push([5, 7, , 8]);
                return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)((0, node_path_1.join)(rootPath, "limits.json"), 4096, undefined, undefined, resources)];
            case 6:
                reported = _f.sent();
                limitReport = {
                    limits: exports.pwntoolsResourceLimitsSchema.parse(JSON.parse(reported.bytes.toString("utf8"))),
                    failure: null,
                };
                return [3 /*break*/, 8];
            case 7:
                reportFailure_1 = _f.sent();
                limitReport = {
                    limits: null,
                    failure: reportFailure_1 instanceof Error
                        ? reportFailure_1.message
                        : String(reportFailure_1),
                };
                return [3 /*break*/, 8];
            case 8: return [2 /*return*/, __assign(__assign({}, (limitReport === undefined ? {} : { limits: limitReport })), (marker === undefined ? {} : { marker: marker }))];
        }
    });
}); };
exports.readPwntoolsFailureEvidence = readPwntoolsFailureEvidence;
