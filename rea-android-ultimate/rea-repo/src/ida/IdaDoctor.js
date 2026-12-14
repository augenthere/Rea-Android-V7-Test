"use strict";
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
exports.inspectIdaRegistration = void 0;
var IdaConfiguration_js_1 = require("./IdaConfiguration.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
/** Check the registration without launching IDA, and retain only the configuration file reference. */
var inspectIdaRegistration = function (path) {
    var parsed = path === undefined ? undefined : (0, IdaConfiguration_js_1.readIdaConfiguration)(path);
    var valid = (parsed === null || parsed === void 0 ? void 0 : parsed.ok) === true;
    var workspaceChecks = (parsed === null || parsed === void 0 ? void 0 : parsed.ok) === true && parsed.value.mode === "headless"
        ? [inspectPrivateWorkspace()]
        : [];
    return {
        id: "ida",
        configured: path !== undefined,
        available: valid && workspaceChecks.every(function (_a) {
            var ok = _a.ok;
            return ok;
        }),
        providerVersion: null,
        registrationEnvironment: valid && path !== undefined ? { REA_IDA_MCP_CONFIG: path } : {},
        checks: __spreadArray([
            {
                name: "registration",
                ok: valid,
                code: valid
                    ? null
                    : path === undefined
                        ? "not_configured"
                        : "invalid_configuration",
                detail: valid
                    ? "IDA MCP registration is valid. Upstream availability, compatibility, and target binding are checked when analysis starts; no IDA process was launched."
                    : parsed !== undefined && !parsed.ok
                        ? parsed.error.message
                        : "IDA MCP registration is not configured.",
                remediation: valid
                    ? null
                    : "Set REA_IDA_MCP_CONFIG to your upstream IDA MCP registration JSON; see docs/ida-provider.md.",
                classification: path === undefined ? "missing_analysis_engine" : "config_drift",
            }
        ], workspaceChecks, true),
    };
};
exports.inspectIdaRegistration = inspectIdaRegistration;
var inspectPrivateWorkspace = function () {
    var privacy = (0, PrivateRuntimeRoot_js_1.privateRuntimeRootCapability)();
    return {
        name: "private_workspace",
        ok: privacy.available,
        code: privacy.available ? null : privacy.code,
        detail: privacy.available
            ? "Private workspace authority is available (".concat(privacy.proof, ").")
            : privacy.reason,
        remediation: privacy.available ? null : privacy.remediation,
        classification: !privacy.available && privacy.code === "runtime_missing"
            ? "missing_dependency"
            : !privacy.available && privacy.code === "runtime_unavailable"
                ? "runtime_failure"
                : "unsupported_host",
    };
};
