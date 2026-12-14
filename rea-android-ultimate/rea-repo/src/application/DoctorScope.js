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
exports.scopeDoctorChecks = exports.normalizeDoctorScope = void 0;
var canonicalOrdering_js_1 = require("../domain/canonicalOrdering.js");
var SupportedClients_js_1 = require("./SupportedClients.js");
/** Normalize a caller-selected doctor readiness boundary. */
var normalizeDoctorScope = function (requested, target) {
    var _a, _b;
    return (__assign(__assign({ mode: requested === undefined ? "audit-wide" : "explicit", clients: (0, canonicalOrdering_js_1.uniqueSorted)((_a = requested === null || requested === void 0 ? void 0 : requested.clients) !== null && _a !== void 0 ? _a : []) }, ((requested === null || requested === void 0 ? void 0 : requested.skillClients) === undefined
        ? {}
        : { skill_clients: (0, canonicalOrdering_js_1.uniqueSorted)(requested.skillClients) })), { providers: (0, canonicalOrdering_js_1.uniqueSorted)((_b = requested === null || requested === void 0 ? void 0 : requested.providers) !== null && _b !== void 0 ? _b : []), skill: (requested === null || requested === void 0 ? void 0 : requested.skill) === true, target: target !== null && target !== void 0 ? target : null }));
};
exports.normalizeDoctorScope = normalizeDoctorScope;
/** Partition diagnostics into required and informational scope checks. */
var scopeDoctorChecks = function (input) {
    var providerChecks = input.checks.filter(function (candidate) {
        return isProviderCheck(candidate.name, input.providers.providerInspections);
    });
    var coreChecks = input.checks.filter(function (_a) {
        var name = _a.name;
        return name === "node" || (input.scope.target !== null && name === "target");
    });
    var clientChecks = input.scope.clients.map(function (client) {
        return selectedRegistrationCheck(client, input.registrations.find(function (candidate) { return candidate.client === client; }));
    });
    var skillChecks = input.scope.skill
        ? [selectedSkillCheck(input.skillState, input.checks)]
        : [];
    var selectedProviderChecks = input.scope.providers.flatMap(function (providerId) {
        return selectedProviderChecksFor(providerId, providerChecks, input.providers);
    });
    var hopperHostChecks = input.scope.providers.includes("hopper")
        ? input.checks.filter(function (_a) {
            var name = _a.name;
            return name === "host";
        })
        : [];
    var scopeChecks = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], coreChecks, true), hopperHostChecks, true), selectedProviderChecks, true), clientChecks, true), skillChecks, true);
    var selectedNames = new Set(scopeChecks.map(function (_a) {
        var name = _a.name;
        return name;
    }));
    return {
        healthy: coreChecks.every(function (_a) {
            var ok = _a.ok;
            return ok;
        }) &&
            hopperHostChecks.every(function (_a) {
                var ok = _a.ok;
                return ok;
            }) &&
            clientChecks.every(function (_a) {
                var ok = _a.ok;
                return ok;
            }) &&
            skillChecks.every(function (_a) {
                var ok = _a.ok;
                return ok;
            }) &&
            selectedProviderChecks.every(function (_a) {
                var ok = _a.ok;
                return ok;
            }),
        scopeChecks: scopeChecks,
        informationalChecks: input.checks.filter(function (_a) {
            var name = _a.name;
            return !selectedNames.has(name);
        }),
    };
};
exports.scopeDoctorChecks = scopeDoctorChecks;
var isProviderCheck = function (name, inspections) {
    return name.startsWith("hopper") ||
        (inspections === null || inspections === void 0 ? void 0 : inspections.some(function (_a) {
            var id = _a.id;
            return doctorProviderCheckName(id, name);
        })) === true;
};
var selectedProviderChecksFor = function (providerId, checks, providers) {
    var _a, _b;
    var selected = checks.filter(function (_a) {
        var name = _a.name;
        return providerId === "hopper"
            ? name.startsWith("hopper")
            : doctorProviderCheckName(providerId, name);
    });
    var available = providerId === "hopper"
        ? providers.hopperAvailable
        : ((_b = (_a = providers.providerInspections) === null || _a === void 0 ? void 0 : _a.find(function (_a) {
            var id = _a.id;
            return id === providerId;
        })) === null || _b === void 0 ? void 0 : _b.available) === true;
    if (available && selected.every(function (_a) {
        var ok = _a.ok;
        return ok;
    }))
        return selected;
    if (selected.some(function (_a) {
        var ok = _a.ok;
        return !ok;
    }))
        return selected;
    return __spreadArray(__spreadArray([], selected, true), [
        {
            name: "provider:".concat(providerId),
            ok: false,
            classification: "missing_analysis_engine",
            detail: "Requested provider ".concat(providerId, " is unavailable."),
            remediation: "Configure the ".concat(providerId, " provider, then rerun rea doctor."),
        },
    ], false);
};
var selectedRegistrationCheck = function (client, status) {
    var manual = (0, SupportedClients_js_1.manualRegistrationRemediation)(client);
    if (status === undefined && manual !== undefined)
        return {
            name: "registration:".concat(client),
            ok: false,
            classification: "config_drift",
            detail: "".concat(client, " is not registered through a local configuration file."),
            remediation: manual,
        };
    return status === undefined
        ? {
            name: "registration:".concat(client),
            ok: false,
            classification: "config_drift",
            detail: "Requested client ".concat(client, " was not detected."),
            remediation: "Install or select ".concat(client, ", then run rea setup --client ").concat(client, "."),
        }
        : status.state === "aligned"
            ? {
                name: "registration:".concat(client),
                ok: true,
                classification: "healthy",
                detail: status.config_path,
            }
            : registrationCheck(status);
};
var registrationCheck = function (status) { return ({
    name: "registration:".concat(status.client),
    ok: false,
    classification: status.state === "unknown" ? "unknown" : "config_drift",
    detail: status.config_path,
    remediation: status.remediation,
}); };
var selectedSkillCheck = function (state, checks) {
    var _a;
    return (_a = checks.find(function (_a) {
        var name = _a.name;
        return name === "skill:identity";
    })) !== null && _a !== void 0 ? _a : __assign({ name: "skill:identity", ok: state === "aligned", classification: state === "aligned" ? "healthy" : "config_drift" }, (state === "aligned"
        ? { detail: "Installed REA skill identity is aligned." }
        : {
            remediation: state === "unmanaged"
                ? "Use regular skill directories, or run rea setup with --skill=false to configure the client without installing the skill."
                : state === "unknown"
                    ? "Verify access to the reported skill files before retrying."
                    : "Run rea setup to update the installed REA skill.",
        }));
};
var doctorProviderCheckName = function (providerId, name) {
    return name === providerId || name.startsWith("".concat(providerId, "-"));
};
