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
exports.createSystemDoctorHost = void 0;
var Doctor_js_1 = require("./application/Doctor.js");
var node_url_1 = require("node:url");
var hostPlatform_js_1 = require("./platform/hostPlatform.js");
var JadxDoctor_js_1 = require("./android/JadxDoctor.js");
var GhidraDoctor_js_1 = require("./ghidra/GhidraDoctor.js");
var IdaDoctor_js_1 = require("./ida/IdaDoctor.js");
var KunaDoctor_js_1 = require("./kuna/KunaDoctor.js");
var IdaConfiguration_js_1 = require("./ida/IdaConfiguration.js");
var JebMcpEndpoint_js_1 = require("./jeb/JebMcpEndpoint.js");
var LinuxPrivateDisplayProbe_js_1 = require("./hopper/LinuxPrivateDisplayProbe.js");
var result_js_1 = require("./domain/result.js");
/** Compose provider diagnostics at the outer CLI adapter boundary. */
var createSystemDoctorHost = function (environment, signal) {
    if (environment === void 0) { environment = process.env; }
    var selectedJebEndpoint = environment.REA_JEB_MCP_URL;
    var selectedJebRegistrationEnvironment = selectedJebEndpoint !== undefined &&
        selectedJebEndpoint.length > 0 &&
        (0, JebMcpEndpoint_js_1.parseJebMcpEndpoint)(selectedJebEndpoint).ok
        ? { REA_JEB_MCP_URL: selectedJebEndpoint }
        : {};
    return (0, Doctor_js_1.systemDoctorHost)(__assign(__assign({ environment: environment }, (signal === undefined ? {} : { signal: signal })), { providerRegistrationEnvironment: function () { return selectedJebRegistrationEnvironment; }, resolveProviderRequestBudget: function (analysisProvider, registrationEnvironment) {
            if (analysisProvider !== "ida" && analysisProvider !== "auto")
                return (0, result_js_1.ok)(undefined);
            var path = registrationEnvironment.REA_IDA_MCP_CONFIG;
            if (path === undefined)
                return (0, result_js_1.ok)(undefined);
            var registration = (0, IdaConfiguration_js_1.readIdaConfiguration)(path);
            if (registration.ok)
                return (0, result_js_1.ok)(registration.value.timeoutMs);
            // An invalid IDA registration cannot be selected automatically. Keep it
            // out of recommendations for another available provider, but surface the
            // parser-owned error when IDA itself was explicitly selected.
            return analysisProvider === "ida" ? registration : (0, result_js_1.ok)(undefined);
        }, providerInspections: function (fileCloseResources, inspectionSignal) { return __awaiter(void 0, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(0, hostPlatform_js_1.isAndroidHost)()) return [3 /*break*/, 2];
                        return [4 /*yield*/, (0, JadxDoctor_js_1.inspectJadxProvider)(environment)];
                    case 1: return [2 /*return*/, [
                            _b.sent()
                        ]];
                    case 2: return [4 /*yield*/, (0, GhidraDoctor_js_1.inspectSystemGhidraProvider)(environment, fileCloseResources, inspectionSignal)];
                    case 3:
                        _a = [
                            _b.sent(),
                            (0, IdaDoctor_js_1.inspectIdaRegistration)(environment.REA_IDA_MCP_CONFIG)
                        ];
                        return [4 /*yield*/, (0, JadxDoctor_js_1.inspectJadxProvider)(environment)];
                    case 4:
                        _a = _a.concat([
                            _b.sent()
                        ]);
                        return [4 /*yield*/, (0, KunaDoctor_js_1.inspectKunaProvider)(environment, process.platform, {
                                fileCloseResources: fileCloseResources,
                            })];
                    case 5: return [2 /*return*/, _a.concat([
                            _b.sent()
                        ])];
                }
            });
        }); }, linuxDemoRuntimeCheck: function () { return inspectLinuxPrivateDisplay(environment); } }));
};
exports.createSystemDoctorHost = createSystemDoctorHost;
var HOPPER_DEMO_HELPER_PATH = (0, node_url_1.fileURLToPath)(new URL("../scripts/hopper-demo-x11.py", import.meta.url));
var inspectLinuxPrivateDisplay = function (environment) { return __awaiter(void 0, void 0, void 0, function () {
    var selection, value, detail, missingDependency;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0: return [4 /*yield*/, (0, LinuxPrivateDisplayProbe_js_1.selectLinuxPrivateDisplayStrategy)({
                    helperPath: HOPPER_DEMO_HELPER_PATH,
                    environment: environment,
                })];
            case 1:
                selection = _c.sent();
                value = selection.diagnostic;
                detail = [
                    "strategy=".concat(selection.strategy),
                    "socket_directory=".concat(value.socket_directory),
                    "mode=".concat((_a = value.socket_directory_mode) !== null && _a !== void 0 ? _a : "unknown"),
                    "mount_read_only=".concat(String(value.mount_read_only)),
                    "effective_mode=".concat((_b = value.effective_socket_directory_mode) !== null && _b !== void 0 ? _b : "unknown"),
                    "effective_mount_read_only=".concat(String(value.effective_mount_read_only)),
                    "wsl=".concat(String(value.wsl)),
                ].join("; ");
                if (selection.ok)
                    return [2 /*return*/, {
                            name: "hopper-demo-runtime",
                            ok: true,
                            classification: "healthy",
                            detail: detail,
                            details: { private_display: __assign({}, value) },
                        }];
                missingDependency = value.failure_code === "runtime_dependency_unavailable" ||
                    value.failure_code === "x11_authorization_failed";
                return [2 /*return*/, {
                        name: "hopper-demo-runtime",
                        ok: false,
                        classification: missingDependency ? "missing_dependency" : "config_drift",
                        detail: detail,
                        details: { private_display: __assign({}, value) },
                        remediation: value.failure_code === "x11_socket_directory_unusable"
                            ? "Enable unprivileged user and mount namespaces, or provide a writable mode-1777 /tmp/.X11-unix directory. Do not mutate the current host mount with sudo; then rerun rea doctor --provider hopper."
                            : missingDependency
                                ? "Install Xvfb, xauth, Python 3, libX11, and libXtst, then rerun rea doctor --provider hopper."
                                : "Inspect the private-display diagnostic, correct the reported local condition, and rerun rea doctor --provider hopper.",
                    }];
        }
    });
}); };
