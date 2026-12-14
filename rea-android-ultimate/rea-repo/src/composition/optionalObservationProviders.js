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
exports.loadOptionalObservationProviders = exports.createOptionalObservationFactories = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var providerIdentities_js_1 = require("../browser/providerIdentities.js");
var providerIdentity_js_1 = require("../inspector/providerIdentity.js");
var result_js_1 = require("../domain/result.js");
/** Bind optional provider construction to one caller-selected process environment. */
var createOptionalObservationFactories = function (selectedEnvironment) {
    var environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(selectedEnvironment);
    return {
        browserObservation: function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./browserObservation.js"); })];
                    case 1: return [2 /*return*/, (_a.sent()).createBrowserObservationProvider()];
                }
            });
        }); },
        browserScenarioCapture: function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./browserScenario.js"); })];
                    case 1: return [2 /*return*/, (_a.sent()).createBrowserScenarioProvider(environment)];
                }
            });
        }); },
        electronObservation: function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./electronObservation.js"); })];
                    case 1: return [2 /*return*/, (_a.sent()).createElectronObservationProvider()];
                }
            });
        }); },
        electronActiveObservation: function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./electronScenario.js"); })];
                    case 1: return [2 /*return*/, (_a.sent()).createElectronScenarioProvider(environment)];
                }
            });
        }); },
        javascriptRuntimeObservation: function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./javascriptRuntimeObservation.js"); })];
                    case 1: return [2 /*return*/, (_a.sent()).createJavaScriptRuntimeObservationProvider()];
                }
            });
        }); },
    };
};
exports.createOptionalObservationFactories = createOptionalObservationFactories;
var loadPort = function (factory, providerId) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, cause_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = result_js_1.ok;
                return [4 /*yield*/, factory()];
            case 1: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
            case 2:
                cause_1 = _b.sent();
                return [2 /*return*/, (0, result_js_1.err)({
                        providerId: providerId,
                        reason: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                    })];
            case 3: return [2 /*return*/];
        }
    });
}); };
/** Load each adapter independently, retaining healthy peers and exact failures. */
var loadOptionalObservationProviders = function (factories) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, browser, scenario, electron, electronActive, runtime;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, Promise.all([
                    loadPort(factories.browserObservation, providerIdentities_js_1.CDP_BROWSER_PROVIDER_IDENTITY.id),
                    loadPort(factories.browserScenarioCapture, providerIdentities_js_1.PLAYWRIGHT_BROWSER_SCENARIO_PROVIDER_IDENTITY.id),
                    loadPort(factories.electronObservation, providerIdentities_js_1.CDP_ELECTRON_PROVIDER_IDENTITY.id),
                    loadPort(factories.electronActiveObservation, providerIdentities_js_1.PLAYWRIGHT_ELECTRON_ACTIVE_PROVIDER_IDENTITY.id),
                    loadPort(factories.javascriptRuntimeObservation, providerIdentity_js_1.V8_INSPECTOR_PROVIDER_IDENTITY.id),
                ])];
            case 1:
                _a = _b.sent(), browser = _a[0], scenario = _a[1], electron = _a[2], electronActive = _a[3], runtime = _a[4];
                return [2 /*return*/, __assign(__assign(__assign(__assign(__assign(__assign({}, (browser.ok ? { browserObservation: browser.value } : {})), (scenario.ok ? { browserScenarioCapture: scenario.value } : {})), (electron.ok ? { electronObservation: electron.value } : {})), (electronActive.ok
                        ? { electronActiveObservation: electronActive.value }
                        : {})), (runtime.ok ? { javascriptRuntimeObservation: runtime.value } : {})), { optionalProviderLoadFailures: __assign(__assign(__assign(__assign(__assign({}, (browser.ok ? {} : { browserObservation: browser.error })), (scenario.ok ? {} : { browserScenarioCapture: scenario.error })), (electron.ok ? {} : { electronObservation: electron.error })), (electronActive.ok
                            ? {}
                            : { electronActiveObservation: electronActive.error })), (runtime.ok ? {} : { javascriptRuntimeObservation: runtime.error })) })];
        }
    });
}); };
exports.loadOptionalObservationProviders = loadOptionalObservationProviders;
