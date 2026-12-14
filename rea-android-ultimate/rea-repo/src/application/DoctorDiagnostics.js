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
exports.doctorHealthy = exports.collectDoctorDiagnostics = void 0;
var runtimeVersion_js_1 = require("../domain/runtimeVersion.js");
var LinuxHopper_js_1 = require("./LinuxHopper.js");
var MacHopperPaths_js_1 = require("./MacHopperPaths.js");
var androidHostDoctor_js_1 = require("../platform/androidHostDoctor.js");
/** Collect host, provider, and optional-target diagnostics without mutation. */
var collectDoctorDiagnostics = function (target, host) { return __awaiter(void 0, void 0, void 0, function () {
    var checks, _a, _b, hopperPath, _c, hopperVersionCheck, providerInspections, ilspyCheck, hopperDemoCheck, targetCheck;
    var _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                checks = [nodeCheck(host)];
                _b = (_a = checks).push;
                return [4 /*yield*/, hostCheck(host)];
            case 1:
                _b.apply(_a, [_e.sent()]);
                checks.push.apply(checks, (0, androidHostDoctor_js_1.inspectAndroidHost)());
                if (!(host.platform === "android")) return [3 /*break*/, 2];
                _c = undefined;
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, findHopper(host)];
            case 3:
                _c = _e.sent();
                _e.label = 4;
            case 4:
                hopperPath = _c;
                if (!(host.platform !== "android")) return [3 /*break*/, 6];
                checks.push(hopperCheck(host, hopperPath));
                return [4 /*yield*/, optionalHopperVersionCheck(host, hopperPath)];
            case 5:
                hopperVersionCheck = _e.sent();
                if (hopperVersionCheck !== undefined)
                    checks.push(hopperVersionCheck);
                _e.label = 6;
            case 6: return [4 /*yield*/, ((_d = host.providerInspections) === null || _d === void 0 ? void 0 : _d.call(host))];
            case 7:
                providerInspections = _e.sent();
                if (providerInspections !== undefined)
                    checks.push.apply(checks, providerInspections.flatMap(providerDoctorChecks));
                return [4 /*yield*/, optionalIlspyCheck(host)];
            case 8:
                ilspyCheck = _e.sent();
                if (ilspyCheck !== undefined)
                    checks.push(ilspyCheck);
                return [4 /*yield*/, optionalHopperDemoCheck(host, hopperPath)];
            case 9:
                hopperDemoCheck = _e.sent();
                if (hopperDemoCheck !== undefined)
                    checks.push(hopperDemoCheck);
                return [4 /*yield*/, optionalTargetCheck(target, host)];
            case 10:
                targetCheck = _e.sent();
                if (targetCheck !== undefined)
                    checks.push(targetCheck);
                return [2 /*return*/, __assign(__assign({ checks: checks }, (hopperPath === undefined ? {} : { hopperPath: hopperPath })), (providerInspections === undefined ? {} : { providerInspections: providerInspections }))];
        }
    });
}); };
exports.collectDoctorDiagnostics = collectDoctorDiagnostics;
/** Evaluate core health while treating unconfigured providers as optional. */
var doctorHealthy = function (checks, providers) {
    if (providers.providerInspections === undefined)
        return checks.every(function (_a) {
            var ok = _a.ok;
            return ok;
        });
    var providerChecks = checks.filter(function (_a) {
        var _b;
        var name = _a.name;
        return name.startsWith("hopper") ||
            ((_b = providers.providerInspections) === null || _b === void 0 ? void 0 : _b.some(function (inspection) {
                return providerCheckName(inspection.id, name);
            })) === true;
    });
    var coreHealthy = checks
        .filter(function (candidate) { return !providerChecks.includes(candidate); })
        .every(function (_a) {
        var ok = _a.ok;
        return ok;
    });
    var configuredProvidersHealthy = providerChecks
        .filter(function (_a) {
        var _b;
        var name = _a.name;
        if (name.startsWith("hopper"))
            return providers.hopperConfigured;
        return (_b = providers.providerInspections) === null || _b === void 0 ? void 0 : _b.some(function (inspection) {
            return inspection.configured && providerCheckName(inspection.id, name);
        });
    })
        .every(function (_a) {
        var ok = _a.ok;
        return ok;
    });
    return (coreHealthy &&
        configuredProvidersHealthy &&
        (providers.hopperAvailable ||
            providers.providerInspections.some(function (_a) {
                var available = _a.available;
                return available;
            })));
};
exports.doctorHealthy = doctorHealthy;
/** Bun passes when its reported Node.js compatibility version is supported. */
var nodeCheck = function (_a) {
    var runtime = _a.runtime;
    var failure = {
        remediation: "Install ".concat(runtimeVersion_js_1.SUPPORTED_NODE_VERSION_PROSE, "."),
        classification: "missing_dependency",
    };
    if (runtime.id === "node")
        return __assign(__assign({}, check("node", (0, runtimeVersion_js_1.supportsNodeVersion)(runtime.version), runtime.version, failure)), { details: { runtime: "node", version: runtime.version } });
    return __assign(__assign({}, check("node", (0, runtimeVersion_js_1.supportsNodeVersion)(runtime.nodeCompatibilityVersion), "Bun ".concat(runtime.version, " (Node.js ").concat(runtime.nodeCompatibilityVersion, " compatibility)"), failure)), { details: {
            runtime: "bun",
            version: runtime.version,
            node_compatibility_version: runtime.nodeCompatibilityVersion,
        } });
};
var hostCheck = function (host) { return __awaiter(void 0, void 0, void 0, function () {
    var macosVersion, _a, linuxDistribution, _b, supported, detail;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                if (!(host.platform === "darwin")) return [3 /*break*/, 2];
                return [4 /*yield*/, host.macosVersion()];
            case 1:
                _a = _d.sent();
                return [3 /*break*/, 3];
            case 2:
                _a = undefined;
                _d.label = 3;
            case 3:
                macosVersion = _a;
                if (!(host.platform === "linux")) return [3 /*break*/, 5];
                return [4 /*yield*/, host.linuxDistribution()];
            case 4:
                _b = _d.sent();
                return [3 /*break*/, 6];
            case 5:
                _b = undefined;
                _d.label = 6;
            case 6:
                linuxDistribution = _b;
                supported = (host.platform === "darwin" && parseMajor(macosVersion) >= 12) ||
                    (host.platform === "linux" && (0, LinuxHopper_js_1.supportsReaHost)(linuxDistribution)) ||
                    (host.platform === "win32" && host.architecture === "x64") ||
                    (host.platform === "android" && host.architecture === "arm64");
                detail = macosVersion !== null && macosVersion !== void 0 ? macosVersion : (linuxDistribution === undefined
                    ? "".concat(host.platform, " ").concat(host.architecture)
                    : "".concat(linuxDistribution.id, " ").concat((_c = linuxDistribution.versionId) !== null && _c !== void 0 ? _c : "unknown"));
                return [2 /*return*/, check("host", supported, detail, {
                        remediation: "REA supports macOS 12+, Linux distributions with a recognized apt, dnf, or pacman package family, the experimental Windows x64 Ghidra P0 boundary, and Android arm64 (Termux/AndroidHarness) for jadx and apktool analysis. Automated Hopper setup additionally requires Ubuntu 24.04+, Fedora 41+, Nobara 44+, 64-bit Arch Linux, CachyOS, or Omarchy.",
                        classification: "unsupported_host",
                    })];
        }
    });
}); };
var findHopper = function (host) { return __awaiter(void 0, void 0, void 0, function () {
    var candidates, _a, _b, hopperPath, brewCandidate;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if (!(host.configuredHopperPath === undefined)) return [3 /*break*/, 2];
                _b = [__spreadArray(__spreadArray(__spreadArray([], (host.platform === "darwin"
                        ? (0, MacHopperPaths_js_1.macHopperCanonicalLauncherCandidates)(host.homeDirectory)
                        : [MacHopperPaths_js_1.MAC_HOPPER_SYSTEM_LAUNCHER]), true), (host.platform === "linux"
                        ? (0, LinuxHopper_js_1.linuxHopperLauncherCandidates)(host.homeDirectory)
                        : __spreadArray([], LinuxHopper_js_1.systemLinuxHopperLauncherCandidates, true)), true), (host.platform === "darwin"
                        ? []
                        : (0, MacHopperPaths_js_1.macHopperCanonicalLauncherCandidates)(host.homeDirectory).slice(1)), true)];
                return [4 /*yield*/, host.manualHopperPaths()];
            case 1:
                _a = __spreadArray.apply(void 0, _b.concat([(_c.sent()), true]));
                return [3 /*break*/, 3];
            case 2:
                _a = [host.configuredHopperPath];
                _c.label = 3;
            case 3:
                candidates = _a;
                return [4 /*yield*/, firstExecutable(host, candidates)];
            case 4:
                hopperPath = _c.sent();
                if (hopperPath !== undefined || host.configuredHopperPath !== undefined)
                    return [2 /*return*/, hopperPath];
                return [4 /*yield*/, host.brewHopperPath()];
            case 5:
                brewCandidate = _c.sent();
                return [2 /*return*/, firstExecutable(host, brewCandidate === undefined ? [] : [brewCandidate])];
        }
    });
}); };
var firstExecutable = function (host, candidates) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, _a, candidate;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _i = 0, _a = new Set(candidates);
                _b.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                candidate = _a[_i];
                return [4 /*yield*/, host.executable(candidate)];
            case 2:
                if (_b.sent())
                    return [2 /*return*/, candidate];
                _b.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, undefined];
        }
    });
}); };
var hopperCheck = function (host, hopperPath) {
    return check("hopper", hopperPath !== undefined, hopperPath !== null && hopperPath !== void 0 ? hopperPath : host.configuredHopperPath, {
        remediation: host.configuredHopperPath === undefined
            ? "Run rea setup to install Hopper, or set HOPPER_LAUNCHER_PATH."
            : "Unset or update HOPPER_LAUNCHER_PATH to an executable Hopper launcher.",
        classification: host.configuredHopperPath === undefined
            ? "missing_analysis_engine"
            : "config_drift",
    });
};
var optionalHopperVersionCheck = function (host, hopperPath) { return __awaiter(void 0, void 0, void 0, function () {
    var inspected, buildCheck;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (host.platform !== "linux" || hopperPath === undefined)
                    return [2 /*return*/, undefined];
                return [4 /*yield*/, host.inspectLinuxHopper(hopperPath)];
            case 1:
                inspected = _a.sent();
                buildCheck = check("hopper-version", inspected.ok, hopperPath, {
                    remediation: unsupportedHopperRemediation(host.configuredHopperPath === hopperPath),
                    classification: !inspected.ok &&
                        [
                            "release_metadata",
                            "download",
                            "verification_unavailable",
                            "cancelled",
                            "cleanup_failed",
                        ].includes(inspected.error.reason)
                        ? "unknown"
                        : "config_drift",
                });
                return [2 /*return*/, __assign(__assign({}, buildCheck), { details: inspected.ok
                            ? {
                                reported_release_version: inspected.value.version,
                                launcher_sha256: inspected.value.sha256,
                                primary_fingerprint: inspected.value.primaryFingerprint,
                                source: inspected.value.source,
                            }
                            : { reason: inspected.error.reason, message: inspected.error.message } })];
        }
    });
}); };
var optionalHopperDemoCheck = function (host, hopperPath) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, host.platform !== "linux" || hopperPath === undefined
                ? undefined
                : host.linuxDemoRuntimeCheck()];
    });
}); };
var optionalIlspyCheck = function (host) { return __awaiter(void 0, void 0, void 0, function () {
    var version;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (host.configuredIlspyCmdPath === undefined)
                    return [2 /*return*/, undefined];
                return [4 /*yield*/, ((_a = host.ilspyCmdVersion) === null || _a === void 0 ? void 0 : _a.call(host, host.configuredIlspyCmdPath))];
            case 1:
                version = _b.sent();
                return [2 /*return*/, check("ilspycmd", version !== undefined, version === undefined
                        ? host.configuredIlspyCmdPath
                        : "".concat(host.configuredIlspyCmdPath, " (").concat(version, ")"), {
                        remediation: "Unset REA_ILSPY_CMD_PATH or point it at a runnable ilspycmd executable.",
                        classification: "config_drift",
                    })];
        }
    });
}); };
var optionalTargetCheck = function (target, host) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, _b, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                if (!(target === undefined)) return [3 /*break*/, 1];
                _a = undefined;
                return [3 /*break*/, 5];
            case 1:
                if (!(host.inspectTarget !== undefined)) return [3 /*break*/, 2];
                _b = host.inspectTarget(target);
                return [3 /*break*/, 4];
            case 2:
                _c = check;
                _d = ["target"];
                return [4 /*yield*/, host.validTarget(target)];
            case 3:
                _b = _c.apply(void 0, _d.concat([_e.sent(), target, {
                        remediation: "Supply a readable local app or program path.",
                        classification: "config_drift",
                    }]));
                _e.label = 4;
            case 4:
                _a = _b;
                _e.label = 5;
            case 5: return [2 /*return*/, _a];
        }
    });
}); };
var check = function (name, ok, detail, failure) { return (__assign(__assign({ name: name, ok: ok, classification: ok ? "healthy" : failure.classification }, (detail === undefined ? {} : { detail: detail })), (ok ? {} : { remediation: failure.remediation }))); };
var providerDoctorChecks = function (inspection) {
    return inspection.checks.map(function (candidate) { return (__assign(__assign({ name: candidate.name === "configuration"
            ? inspection.id
            : "".concat(inspection.id, "-").concat(candidate.name), ok: candidate.ok, classification: candidate.ok ? "healthy" : candidate.classification, detail: candidate.detail }, (candidate.remediation === null
        ? {}
        : { remediation: candidate.remediation })), (candidate.details === undefined ? {} : { details: candidate.details }))); });
};
var unsupportedHopperRemediation = function (configured) {
    return configured
        ? "Check HOPPER_LAUNCHER_PATH and its publisher verification evidence. Run rea setup to install and retain an authenticated official Hopper package for offline use."
        : "Run rea setup to install and retain an authenticated official Hopper package for offline use.";
};
var parseMajor = function (version) { var _a; return Number.parseInt((_a = version === null || version === void 0 ? void 0 : version.split(".")[0]) !== null && _a !== void 0 ? _a : "0", 10); };
var providerCheckName = function (providerId, name) {
    return name === providerId || name.startsWith("".concat(providerId, "-"));
};
