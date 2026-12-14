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
exports.createNativeUiHelperRuntime = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var DarwinProcessRunTokenReader_js_1 = require("../process/DarwinProcessRunTokenReader.js");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var safeJson_js_1 = require("../domain/safeJson.js");
var NativeUiOutputBudget_js_1 = require("./NativeUiOutputBudget.js");
/** Lazily compile one owned helper per observation/scenario and remove its compiler cache. */
var createNativeUiHelperRuntime = function (environment) {
    var selectedEnvironment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment);
    var root;
    var executable;
    var invoke = function (parameters, signal) { return __awaiter(void 0, void 0, void 0, function () {
        var output_1, main, compilerTemporary, output, parsed;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!(executable === undefined)) return [3 /*break*/, 5];
                    return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-native-ui-"))];
                case 1:
                    root = _a.sent();
                    output_1 = (0, node_path_1.join)(root, "observer");
                    main = (0, node_path_1.join)(root, "main.swift");
                    return [4 /*yield*/, (0, promises_1.symlink)((0, node_url_1.fileURLToPath)(new URL("../../bridge/native/ReaNativeUI.swift", import.meta.url)), main)];
                case 2:
                    _a.sent();
                    compilerTemporary = (0, node_path_1.join)(root, "tmp");
                    return [4 /*yield*/, (0, promises_1.mkdir)(compilerTemporary)];
                case 3:
                    _a.sent();
                    return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)("/usr/bin/xcrun", [
                            "swiftc",
                            "-module-cache-path",
                            (0, node_path_1.join)(root, "modules"),
                            (0, node_url_1.fileURLToPath)(new URL("../../bridge/native/NativeUIChildren.swift", import.meta.url)),
                            main,
                            "-o",
                            output_1,
                        ], __assign({ timeout: 60000, maxBuffer: 1024 * 1024, stopSignal: DarwinProcessRunTokenReader_js_1.SWIFTC_INTERRUPT, env: __assign(__assign({}, selectedEnvironment), { TMPDIR: compilerTemporary }) }, (signal === undefined ? {} : { signal: signal })))];
                case 4:
                    _a.sent();
                    executable = output_1;
                    _a.label = 5;
                case 5: return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)(executable, [JSON.stringify(parameters)], __assign({ timeout: 30000, maxBuffer: NativeUiOutputBudget_js_1.NATIVE_UI_HELPER_MAX_BUFFER, stopSignal: "SIGTERM", env: selectedEnvironment }, (signal === undefined ? {} : { signal: signal })))];
                case 6:
                    output = _a.sent();
                    parsed = (0, safeJson_js_1.safeParseJson)(output.stdout);
                    if (!parsed.ok)
                        throw new Error("Native helper returned invalid JSON: ".concat(parsed.error), {
                            cause: parsed.cause,
                        });
                    return [2 /*return*/, parsed.value];
            }
        });
    }); };
    return {
        invoke: invoke,
        close: function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(root !== undefined)) return [3 /*break*/, 2];
                        return [4 /*yield*/, (0, promises_1.rm)(root, { recursive: true, force: true })];
                    case 1:
                        _a.sent();
                        root = undefined;
                        executable = undefined;
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        }); },
        resources: function () { return (root === undefined ? [] : [root]); },
    };
};
exports.createNativeUiHelperRuntime = createNativeUiHelperRuntime;
