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
exports.captureElectronScenario = void 0;
var node_path_1 = require("node:path");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var result_js_1 = require("../../domain/result.js");
var ElectronActiveEvidence_js_1 = require("./ElectronActiveEvidence.js");
var OPERATION = "capture_electron_scenario";
var PROVIDER_ID = "rea-playwright-electron-active";
var resolveInputPath = function (field, selected) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, cause_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = result_js_1.ok;
                return [4 /*yield*/, (0, promises_1.realpath)(selected)];
            case 1: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
            case 2:
                cause_1 = _b.sent();
                return [2 /*return*/, (0, result_js_1.err)({
                        issue: {
                            path: [field],
                            reason: "invalid_value",
                            message: "Cannot resolve ".concat(field, " ").concat(selected, ": ").concat(cause_1 instanceof Error ? cause_1.message : String(cause_1)),
                        },
                        cause: cause_1,
                    })];
            case 3: return [2 /*return*/];
        }
    });
}); };
/** Resolve the executable and require a launchable regular file before any spawn. */
var resolveExecutablePath = function (selected) { return __awaiter(void 0, void 0, void 0, function () {
    var resolved, cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, resolveInputPath("executable_path", selected)];
            case 1:
                resolved = _a.sent();
                if (!resolved.ok)
                    return [2 /*return*/, resolved];
                _a.label = 2;
            case 2:
                _a.trys.push([2, 6, , 7]);
                return [4 /*yield*/, (0, promises_1.stat)(resolved.value)];
            case 3:
                if (!(_a.sent()).isFile())
                    throw new Error("not a regular file");
                if (!(process.platform !== "win32")) return [3 /*break*/, 5];
                return [4 /*yield*/, (0, promises_1.access)(resolved.value, node_fs_1.constants.X_OK)];
            case 4:
                _a.sent();
                _a.label = 5;
            case 5: return [2 /*return*/, resolved];
            case 6:
                cause_2 = _a.sent();
                return [2 /*return*/, (0, result_js_1.err)({
                        issue: {
                            path: ["executable_path"],
                            reason: "invalid_value",
                            message: "executable_path ".concat(selected, " is not an executable file: ").concat(cause_2 instanceof Error ? cause_2.message : String(cause_2)),
                        },
                        cause: cause_2,
                    })];
            case 7: return [2 /*return*/];
        }
    });
}); };
var canonicalizeInput = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, executable, application, root, failures;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0: return [4 /*yield*/, Promise.all([
                    resolveExecutablePath(input.executable_path),
                    resolveInputPath("application_path", input.application_path),
                    input.application_root === undefined
                        ? Promise.resolve((0, result_js_1.ok)(undefined))
                        : resolveInputPath("application_root", input.application_root),
                ])];
            case 1:
                _a = _c.sent(), executable = _a[0], application = _a[1], root = _a[2];
                if (!executable.ok || !application.ok || !root.ok) {
                    failures = [executable, application, root].flatMap(function (result) {
                        return result.ok ? [] : [result.error];
                    });
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, {
                            cause: new AggregateError(failures.map(function (_a) {
                                var cause = _a.cause;
                                return cause;
                            }), "Electron paths could not be resolved"),
                        }, failures.map(function (_a) {
                            var issue = _a.issue;
                            return issue;
                        })))];
                }
                return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, input), { executable_path: executable.value, application_path: application.value, application_root: (_b = root.value) !== null && _b !== void 0 ? _b : (0, node_path_1.dirname)(application.value) }))];
        }
    });
}); };
/** Canonicalize request paths and execute one provider-owned Electron run. */
var captureElectronScenario = function (provider_1, input_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([provider_1, input_1], args_1, true), void 0, function (provider, input, options) {
        var canonical, captured;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, canonicalizeInput(input)];
                case 1:
                    canonical = _a.sent();
                    if (!canonical.ok)
                        return [2 /*return*/, canonical];
                    if (provider === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(PROVIDER_ID, OPERATION, "active Electron observation provider is not configured"))];
                    return [4 /*yield*/, provider.capture(canonical.value, options)];
                case 2:
                    captured = _a.sent();
                    return [2 /*return*/, captured.ok
                            ? {
                                ok: true,
                                value: (0, ElectronActiveEvidence_js_1.createElectronActiveEvidence)(canonical.value, captured.value, provider.identity()),
                            }
                            : captured];
            }
        });
    });
};
exports.captureElectronScenario = captureElectronScenario;
