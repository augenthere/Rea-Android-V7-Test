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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _IdaProvider_instances, _IdaProvider_registration, _IdaProvider_configuration;
Object.defineProperty(exports, "__esModule", { value: true });
exports.IdaProvider = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var analysisProfile_js_1 = require("../domain/analysisProfile.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var result_js_1 = require("../domain/result.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var IdaConfiguration_js_1 = require("./IdaConfiguration.js");
var IdaMcpConnection_js_1 = require("./IdaMcpConnection.js");
var IdaProviderCapabilities_js_1 = require("./IdaProviderCapabilities.js");
var IdaSessionClient_js_1 = require("./IdaSessionClient.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
/** Bring-your-own IDA MCP candidate; discovery performs no provider startup. */
var IdaProvider = /** @class */ (function () {
    function IdaProvider(config, environment, connectionFactory) {
        if (connectionFactory === void 0) { connectionFactory = IdaMcpConnection_js_1.createIdaMcpConnection; }
        _IdaProvider_instances.add(this);
        this.config = config;
        this.connectionFactory = connectionFactory;
        _IdaProvider_registration.set(this, void 0);
        this.environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment);
    }
    IdaProvider.prototype.identity = function () {
        return IdaProviderCapabilities_js_1.IDA_PROVIDER_IDENTITY;
    };
    IdaProvider.prototype.capabilities = function () {
        var config = __classPrivateFieldGet(this, _IdaProvider_instances, "m", _IdaProvider_configuration).call(this);
        return (0, IdaProviderCapabilities_js_1.idaCapabilities)(config.ok ? config.value.mode : "attached", config.ok && "command" in config.value, config.ok && config.value.protocol === "native");
    };
    IdaProvider.prototype.inspectAvailability = function () {
        var config = __classPrivateFieldGet(this, _IdaProvider_instances, "m", _IdaProvider_configuration).call(this);
        if (config.ok && config.value.mode === "headless") {
            var privacy = (0, PrivateRuntimeRoot_js_1.privateRuntimeRootCapability)();
            if (!privacy.available)
                return {
                    status: "unavailable",
                    code: privacy.code,
                    reason: privacy.reason,
                    diagnostics: {
                        configured: true,
                        mode: "headless",
                        live_connection_probed: false,
                        private_workspace_available: false,
                        windows_native_failure: {
                            stage: privacy.failureStage,
                            remediation: privacy.remediation,
                        },
                    },
                };
        }
        return config.ok
            ? {
                status: "available",
                code: null,
                reason: null,
                diagnostics: {
                    configured: true,
                    mode: config.value.mode,
                    transport: "command" in config.value ? "stdio" : "http",
                    live_connection_probed: false,
                },
            }
            : {
                status: "unavailable",
                code: this.config.idaMcpConfigPath === undefined
                    ? "not_configured"
                    : "open_options_invalid",
                reason: config.error.message,
                diagnostics: { configured: false, live_connection_probed: false },
            };
    };
    IdaProvider.prototype.inspectTargetSupport = function (target) {
        var diagnostics = {
            target_kind: target.kind,
            target_format: target.format,
        };
        if (target.kind === "executable" &&
            (0, binaryTargetTypes_js_1.isElfMetadataArchitecture)(target.architecture))
            return {
                status: "unsupported",
                code: "architecture_unsupported",
                reason: "REA's IDA adapter has no verified ".concat(target.architecture === "mips"
                    ? "MIPS"
                    : target.architecture === "riscv"
                        ? "RISC-V"
                        : "PowerPC", " lane. Select a supported Ghidra profile instead."),
                diagnostics: diagnostics,
            };
        if (target.kind !== "executable")
            return {
                status: "unsupported",
                code: "target_kind_unsupported",
                reason: "IDA MCP integration admits executable inputs, not analysis databases. Select the original input binary.",
                diagnostics: diagnostics,
            };
        if (target.format === "raw-binary")
            return {
                status: "unsupported",
                code: "target_format_unsupported",
                reason: "IDA does not admit headerless raw binaries. Open the target with Ghidra and supply architecture and entry_point.",
                diagnostics: diagnostics,
            };
        return { status: "supported", code: null, reason: null, diagnostics: diagnostics };
    };
    IdaProvider.prototype.resolveAnalysisProfile = function (_target, options) {
        return __awaiter(this, void 0, void 0, function () {
            var config;
            var _a, _b;
            return __generator(this, function (_c) {
                if (((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("ida:profile"))];
                config = __classPrivateFieldGet(this, _IdaProvider_instances, "m", _IdaProvider_configuration).call(this);
                if (!config.ok)
                    return [2 /*return*/, config];
                return [2 /*return*/, (0, result_js_1.ok)({
                        profile: (0, analysisProfile_js_1.createAnalysisProfile)(IdaProviderCapabilities_js_1.IDA_PROVIDER_IDENTITY, {
                            version_scope: "rea-ida-adapter",
                            engine_version: null,
                            upstream_distribution_version: null,
                            mode: config.value.mode,
                            compatibility_profile: config.value.protocol === "native"
                                ? "native-ida-mcp"
                                : config.value.mode === "attached"
                                    ? "legacy-1.4"
                                    : "database-supervisor",
                            database_revision: null,
                            cache_policy: "live",
                            registration_digest: (0, node_crypto_1.createHash)("sha256")
                                .update((_b = (0, canonicalize_1.default)(config.value)) !== null && _b !== void 0 ? _b : "")
                                .digest("hex"),
                        }),
                    })];
            });
        });
    };
    IdaProvider.prototype.createClient = function (target, profile) {
        var _this = this;
        var config = __classPrivateFieldGet(this, _IdaProvider_instances, "m", _IdaProvider_configuration).call(this);
        if (!config.ok)
            return {
                execute: function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                    return [2 /*return*/, (0, result_js_1.err)(config.error)];
                }); }); },
                close: function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                    return [2 /*return*/, (0, result_js_1.ok)(null)];
                }); }); },
            };
        return new IdaSessionClient_js_1.IdaSessionClient(config.value, target, this.connectionFactory(config.value, this.environment), profile);
    };
    return IdaProvider;
}());
exports.IdaProvider = IdaProvider;
_IdaProvider_registration = new WeakMap(), _IdaProvider_instances = new WeakSet(), _IdaProvider_configuration = function _IdaProvider_configuration() {
    var _a;
    __classPrivateFieldSet(this, _IdaProvider_registration, (_a = __classPrivateFieldGet(this, _IdaProvider_registration, "f")) !== null && _a !== void 0 ? _a : (this.config.idaMcpConfigPath === undefined
        ? readIdaConfigurationNotConfigured()
        : (0, IdaConfiguration_js_1.readIdaConfiguration)(this.config.idaMcpConfigPath)), "f");
    return __classPrivateFieldGet(this, _IdaProvider_registration, "f");
};
var readIdaConfigurationNotConfigured = function () {
    return (0, result_js_1.err)((0, IdaConfiguration_js_1.idaConfigurationError)("Set REA_IDA_MCP_CONFIG to an upstream IDA MCP JSON registration; see docs/ida-provider.md."));
};
