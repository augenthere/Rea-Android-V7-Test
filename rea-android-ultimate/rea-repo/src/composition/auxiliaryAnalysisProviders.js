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
Object.defineProperty(exports, "__esModule", { value: true });
exports.auxiliaryAnalysisProviderDeclarations = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var ArtifactProviderMetadata_js_1 = require("../artifacts/ArtifactProviderMetadata.js");
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var ManagedStaticProviderMetadata_js_1 = require("../dotnet/ManagedStaticProviderMetadata.js");
var NativeMacOSProviderMetadata_js_1 = require("../native/NativeMacOSProviderMetadata.js");
/** Wire the three existing auxiliary AnalysisProvider implementations lazily. */
var auxiliaryAnalysisProviderDeclarations = function (selectedEnvironment, platform) {
    if (platform === void 0) { platform = process.platform; }
    var environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(selectedEnvironment, platform);
    return [
        {
            identity: InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER,
            capabilities: (0, ArtifactProviderMetadata_js_1.artifactCapabilities)(platform),
            load: function () { return __awaiter(void 0, void 0, void 0, function () {
                var ArtifactProvider;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../artifacts/ArtifactProvider.js"); })];
                        case 1:
                            ArtifactProvider = (_a.sent()).ArtifactProvider;
                            return [2 /*return*/, new ArtifactProvider(environment, platform)];
                    }
                });
            }); },
        },
        {
            identity: NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY,
            capabilities: (0, NativeMacOSProviderMetadata_js_1.nativeMacOSCapabilities)(platform),
            load: function () { return __awaiter(void 0, void 0, void 0, function () {
                var NativeMacOSProvider;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../native/NativeMacOSProvider.js"); })];
                        case 1:
                            NativeMacOSProvider = (_a.sent()).NativeMacOSProvider;
                            return [2 /*return*/, new NativeMacOSProvider(environment, undefined, platform)];
                    }
                });
            }); },
        },
        {
            identity: InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER,
            capabilities: (0, ManagedStaticProviderMetadata_js_1.managedStaticCapabilities)(),
            load: function () { return __awaiter(void 0, void 0, void 0, function () {
                var ManagedStaticProvider;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../dotnet/ManagedStaticProvider.js"); })];
                        case 1:
                            ManagedStaticProvider = (_a.sent()).ManagedStaticProvider;
                            return [2 /*return*/, new ManagedStaticProvider()];
                    }
                });
            }); },
        },
    ];
};
exports.auxiliaryAnalysisProviderDeclarations = auxiliaryAnalysisProviderDeclarations;
