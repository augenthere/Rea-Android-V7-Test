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
exports.assertNotCancelled = exports.resolveExecutable = exports.resolveProcessScenarioRuntimePaths = void 0;
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var snapshotEnvironment_js_1 = require("../snapshotEnvironment.js");
var ProcessCaptureError_js_1 = require("./ProcessCaptureError.js");
/** Resolve caller-selected executable and observation paths for this execution. */
var resolveProcessScenarioRuntimePaths = function (scenario_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([scenario_1], args_1, true), void 0, function (scenario, environment, platform) {
        var selectedWorkingDirectory, workingDirectory, cause_1, workingDirectoryStat, cause_2, executable, observationPaths;
        var _a, _b;
        if (environment === void 0) { environment = process.env; }
        if (platform === void 0) { platform = process.platform; }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    selectedWorkingDirectory = (0, node_path_1.resolve)(scenario.working_directory);
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, promises_1.realpath)(selectedWorkingDirectory)];
                case 2:
                    workingDirectory = _c.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_1 = _c.sent();
                    throw invalidScenarioPath("working_directory", "working directory could not be resolved: ".concat(selectedWorkingDirectory).concat(osFailure(cause_1)), cause_1);
                case 4:
                    _c.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, (0, promises_1.stat)(workingDirectory)];
                case 5:
                    workingDirectoryStat = _c.sent();
                    return [3 /*break*/, 7];
                case 6:
                    cause_2 = _c.sent();
                    throw invalidScenarioPath("working_directory", "working directory could not be inspected: ".concat(workingDirectory).concat(osFailure(cause_2)), cause_2);
                case 7:
                    if (!workingDirectoryStat.isDirectory())
                        throw invalidScenarioPath("working_directory", "working directory is not a directory: ".concat(workingDirectory));
                    return [4 /*yield*/, (0, exports.resolveExecutable)(scenario.executable, workingDirectory, (_b = (_a = (0, snapshotEnvironment_js_1.snapshotEnvironment)(scenario.environment, platform).PATH) !== null && _a !== void 0 ? _a : (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment, platform).PATH) !== null && _b !== void 0 ? _b : "")];
                case 8:
                    executable = _c.sent();
                    observationPaths = scenario.filesystem_observation_paths.map(function (path) {
                        return (0, node_path_1.resolve)(workingDirectory, path);
                    });
                    return [2 /*return*/, __assign(__assign({}, scenario), { executable: executable, working_directory: workingDirectory, filesystem_observation_paths: observationPaths })];
            }
        });
    });
};
exports.resolveProcessScenarioRuntimePaths = resolveProcessScenarioRuntimePaths;
/** Resolve a selected executable through the caller's effective PATH. */
var resolveExecutable = function (command, workingDirectory, searchPath) { return __awaiter(void 0, void 0, void 0, function () {
    var directories, candidates, failures, _i, candidates_1, candidate, cause_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                directories = searchPath
                    .split(node_path_1.delimiter)
                    .map(function (directory) {
                    return directory === ""
                        ? workingDirectory
                        : (0, node_path_1.resolve)(workingDirectory, directory);
                });
                candidates = (0, node_path_1.isAbsolute)(command) ||
                    command.includes("/") ||
                    (node_path_1.sep === "\\" && command.includes("\\"))
                    ? [(0, node_path_1.resolve)(workingDirectory, command)]
                    : directories.map(function (directory) { return (0, node_path_1.join)(directory, command); });
                failures = [];
                _i = 0, candidates_1 = candidates;
                _a.label = 1;
            case 1:
                if (!(_i < candidates_1.length)) return [3 /*break*/, 7];
                candidate = candidates_1[_i];
                _a.label = 2;
            case 2:
                _a.trys.push([2, 5, , 6]);
                return [4 /*yield*/, (0, promises_1.access)(candidate, node_fs_1.constants.X_OK)];
            case 3:
                _a.sent();
                return [4 /*yield*/, (0, promises_1.stat)(candidate)];
            case 4:
                if ((_a.sent()).isFile())
                    return [2 /*return*/, candidate];
                failures.push("".concat(candidate, " (not a regular file)"));
                return [3 /*break*/, 6];
            case 5:
                cause_3 = _a.sent();
                failures.push("".concat(candidate).concat(osFailure(cause_3)));
                return [3 /*break*/, 6];
            case 6:
                _i++;
                return [3 /*break*/, 1];
            case 7: throw invalidScenarioPath("executable", "executable could not be resolved: ".concat(command, "; checked ").concat(failures.join("; ")));
        }
    });
}); };
exports.resolveExecutable = resolveExecutable;
var invalidScenarioPath = function (field, message, cause) {
    return new analysisErrorCore_js_1.AnalysisInputError("capture_process_scenario", cause === undefined ? undefined : { cause: cause }, [{ path: [field], reason: "invalid_value", message: message }]);
};
var osErrorCode = function (cause) {
    return typeof cause === "object" &&
        cause !== null &&
        "code" in cause &&
        typeof cause.code === "string"
        ? cause.code
        : undefined;
};
var osFailure = function (cause) {
    var code = osErrorCode(cause);
    return code === undefined ? "" : " (".concat(code, ")");
};
/** Reject cancellation before a process capture operation begins. */
var assertNotCancelled = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw (0, ProcessCaptureError_js_1.processCaptureCancelled)();
};
exports.assertNotCancelled = assertNotCancelled;
