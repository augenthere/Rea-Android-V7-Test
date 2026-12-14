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
exports.runManagedProviderExecution = exports.createDirectAnalysis = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var parseConfig_js_1 = require("../config/parseConfig.js");
/** Bind one-shot analysis and status commands to one caller-selected environment. */
var createDirectAnalysis = function (selectedEnvironment) {
    var environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(selectedEnvironment);
    var dependencies = {
        readConfiguration: function () { return (0, parseConfig_js_1.parseConfig)(environment); },
        createBinarySession: function (config, logger) { return __awaiter(void 0, void 0, void 0, function () {
            var createBinarySession;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./binary.js"); })];
                    case 1:
                        createBinarySession = (_a.sent()).createBinarySession;
                        return [2 /*return*/, createBinarySession(config, logger, environment)];
                }
            });
        }); },
        createManagedBinarySession: function () { return __awaiter(void 0, void 0, void 0, function () {
            var createManagedBinarySession;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./binary.js"); })];
                    case 1:
                        createManagedBinarySession = (_a.sent()).createManagedBinarySession;
                        return [2 /*return*/, createManagedBinarySession()];
                }
            });
        }); },
        createNativeDispatchBinarySession: function (config, logger) { return __awaiter(void 0, void 0, void 0, function () {
            var createNativeDispatchBinarySession;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./binary.js"); })];
                    case 1:
                        createNativeDispatchBinarySession = (_a.sent()).createNativeDispatchBinarySession;
                        return [2 /*return*/, createNativeDispatchBinarySession(config, logger, environment)];
                }
            });
        }); },
        createNativeBinarySession: function () { return __awaiter(void 0, void 0, void 0, function () {
            var createNativeBinarySession;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./binary.js"); })];
                    case 1:
                        createNativeBinarySession = (_a.sent()).createNativeBinarySession;
                        return [2 /*return*/, createNativeBinarySession(environment)];
                }
            });
        }); },
        createArtifactBinarySession: function () { return __awaiter(void 0, void 0, void 0, function () {
            var createArtifactBinarySession;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./binary.js"); })];
                    case 1:
                        createArtifactBinarySession = (_a.sent()).createArtifactBinarySession;
                        return [2 /*return*/, createArtifactBinarySession(environment)];
                }
            });
        }); },
    };
    var runDirectAnalysis = function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        return __awaiter(void 0, void 0, void 0, function () {
            var runDirectAnalysis;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/DirectAnalysis.js"); })];
                    case 1:
                        runDirectAnalysis = (_a.sent()).runDirectAnalysis;
                        return [2 /*return*/, runDirectAnalysis.apply(void 0, __spreadArray([dependencies], args, false))];
                }
            });
        });
    };
    var runProviderAnalysis = function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        return __awaiter(void 0, void 0, void 0, function () {
            var runProviderAnalysis;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/DirectAnalysis.js"); })];
                    case 1:
                        runProviderAnalysis = (_a.sent()).runProviderAnalysis;
                        return [2 /*return*/, runProviderAnalysis.apply(void 0, __spreadArray([dependencies], args, false))];
                }
            });
        });
    };
    var runSessionStatus = function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        return __awaiter(void 0, void 0, void 0, function () {
            var runSessionStatus;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/DirectAnalysisStatus.js"); })];
                    case 1:
                        runSessionStatus = (_a.sent()).runSessionStatus;
                        return [2 /*return*/, runSessionStatus.apply(void 0, __spreadArray([dependencies], args, false))];
                }
            });
        });
    };
    return {
        runDirectAnalysis: runDirectAnalysis,
        runProviderAnalysis: runProviderAnalysis,
        runSessionStatus: runSessionStatus,
    };
};
exports.createDirectAnalysis = createDirectAnalysis;
/** Execute managed metadata without configuration or native provider candidates. */
var runManagedProviderExecution = function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args[_i] = arguments[_i];
    }
    return __awaiter(void 0, void 0, void 0, function () {
        var runManagedProviderExecution;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/DirectAnalysis.js"); })];
                case 1:
                    runManagedProviderExecution = (_a.sent()).runManagedProviderExecution;
                    return [2 /*return*/, runManagedProviderExecution.apply(void 0, __spreadArray([{
                                createManagedBinarySession: function () { return __awaiter(void 0, void 0, void 0, function () {
                                    var createManagedBinarySession;
                                    return __generator(this, function (_a) {
                                        switch (_a.label) {
                                            case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./binary.js"); })];
                                            case 1:
                                                createManagedBinarySession = (_a.sent()).createManagedBinarySession;
                                                return [2 /*return*/, createManagedBinarySession()];
                                        }
                                    });
                                }); },
                            }], args, false))];
            }
        });
    });
};
exports.runManagedProviderExecution = runManagedProviderExecution;
