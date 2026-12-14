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
exports.runUpdate = exports.updateInstallCommand = exports.isUpdateFailure = void 0;
var semver_1 = require("semver");
var identity_js_1 = require("../identity.js");
var UpdateFailure_js_1 = require("./UpdateFailure.js");
Object.defineProperty(exports, "isUpdateFailure", { enumerable: true, get: function () { return UpdateFailure_js_1.isUpdateFailure; } });
/** Resolve the exact package-manager command for the identified installation and release. */
var updateInstallCommand = function (installation, version) {
    var release = "".concat(identity_js_1.PRODUCT_IDENTITY.packageName, "@").concat(version);
    var manager = installation.manager;
    switch (manager) {
        case "npm":
            return [
                "npm",
                "install",
                "--global",
                "--ignore-scripts",
                "--prefix",
                installation.prefix,
                release,
            ];
        case "bun":
            // The host pins Bun's global directory and working directory for this command.
            return ["bun", "add", "--global", "--ignore-scripts", release];
        default: {
            var exhaustive = manager;
            throw new TypeError("Unhandled installation manager: ".concat(String(exhaustive)));
        }
    }
};
exports.updateInstallCommand = updateInstallCommand;
var versionCheckRemediation = function (release) {
    if (release.ok) {
        return "REA received invalid version metadata. Check the installed version and npm registry, then rerun rea update.";
    }
    var failure = release.error;
    var kind = failure.kind;
    switch (kind) {
        case "unsupported-package-manager":
            return failure.detail;
        case "unavailable":
            return "REA could not resolve the latest release: ".concat(failure.detail, ". Retry rea update when registry access is available.");
        case "invalid-metadata":
            return "REA could not resolve the latest release: ".concat(failure.detail, ". Check the npm release metadata, then rerun rea update.");
        default: {
            var exhaustive = kind;
            throw new TypeError("Unhandled release lookup failure: ".concat(String(exhaustive)));
        }
    }
};
/** Identify, resolve, install, and verify REA without applying setup changes. */
var runUpdate = function (currentVersion_1, host_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([currentVersion_1, host_1], args_1, true), void 0, function (currentVersion, host, output) {
        var result, primaryFailure, failed, cause_1, cleanupFailure, cause_2;
        var _a;
        if (output === void 0) { output = "human"; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    failed = false;
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, runUpdateWorkflow(currentVersion, host, output)];
                case 2:
                    result = _b.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_1 = _b.sent();
                    failed = true;
                    primaryFailure = cause_1;
                    return [3 /*break*/, 4];
                case 4:
                    _b.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, ((_a = host.close) === null || _a === void 0 ? void 0 : _a.call(host))];
                case 5:
                    cleanupFailure = _b.sent();
                    return [3 /*break*/, 7];
                case 6:
                    cause_2 = _b.sent();
                    cleanupFailure = "Update resource cleanup failed: ".concat(cause_2 instanceof Error ? cause_2.message : String(cause_2));
                    return [3 /*break*/, 7];
                case 7:
                    if (failed) {
                        if (cleanupFailure !== undefined)
                            throw new AggregateError([primaryFailure, new Error(cleanupFailure)], "Update failed and its resource cleanup remains incomplete.", { cause: primaryFailure });
                        throw primaryFailure;
                    }
                    if (result === undefined)
                        throw new Error("Update result was not produced.");
                    return [2 /*return*/, cleanupFailure === undefined ? result : __assign(__assign({}, result), { cleanupFailure: cleanupFailure })];
            }
        });
    });
};
exports.runUpdate = runUpdate;
var runUpdateWorkflow = function (currentVersion, host, output) { return __awaiter(void 0, void 0, void 0, function () {
    var installation, release, latestVersion, targetVersion, installed, verified, maintenance;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, host.installation()];
            case 1:
                installation = _b.sent();
                return [4 /*yield*/, host.latestVersion(installation)];
            case 2:
                release = _b.sent();
                latestVersion = release.ok ? release.value : null;
                targetVersion = release.ok ? (0, semver_1.valid)(release.value) : null;
                if (!release.ok || (0, semver_1.valid)(currentVersion) === null || targetVersion === null)
                    return [2 /*return*/, {
                            status: "failed",
                            currentVersion: currentVersion,
                            latestVersion: latestVersion,
                            reason: "version-check",
                            remediation: versionCheckRemediation(release),
                        }];
                if (!(0, semver_1.gt)(targetVersion, currentVersion))
                    return [2 /*return*/, {
                            status: "current",
                            currentVersion: currentVersion,
                            latestVersion: targetVersion,
                            installMethod: (_a = installation === null || installation === void 0 ? void 0 : installation.manager) !== null && _a !== void 0 ? _a : "unknown",
                        }];
                if (installation === undefined)
                    return [2 /*return*/, {
                            status: "failed",
                            currentVersion: currentVersion,
                            latestVersion: targetVersion,
                            reason: "unknown-install-method",
                            remediation: "Update this installation with the package manager or source checkout that owns it. For a one-off latest invocation, use npx rea-agents@latest.",
                        }];
                return [4 /*yield*/, host.installVersion(installation, targetVersion, output)];
            case 3:
                installed = _b.sent();
                if (!installed.ok)
                    return [2 /*return*/, {
                            status: "failed",
                            currentVersion: currentVersion,
                            latestVersion: targetVersion,
                            reason: "install",
                            remediation: "REA could not install ".concat(targetVersion, " in ").concat(installation.manager === "npm" ? installation.prefix : installation.globalDirectory, ": ").concat(installed.error, ". Repair this ").concat(installation.manager, " installation, then rerun rea update."),
                        }];
                return [4 /*yield*/, host.installedVersion(installation)];
            case 4:
                verified = _b.sent();
                if (!verified.ok || verified.value !== targetVersion)
                    return [2 /*return*/, __assign(__assign({ status: "failed", currentVersion: currentVersion, latestVersion: targetVersion, reason: "verification" }, (verified.ok ? { installedVersion: verified.value } : {})), { remediation: "".concat(installation.manager, " completed, but REA could not verify ").concat(targetVersion, " in ").concat(installation.packageRoot, ": ").concat(verified.ok ? "the executable reported ".concat(verified.value) : verified.error, ". The installation may have changed; repair it before retrying.") })];
                return [4 /*yield*/, host.planMaintenance(installation)];
            case 5:
                maintenance = _b.sent();
                return [2 /*return*/, {
                        status: "updated",
                        previousVersion: currentVersion,
                        latestVersion: targetVersion,
                        installedVersion: verified.value,
                        installMethod: installation.manager,
                        command: (0, exports.updateInstallCommand)(installation, targetVersion),
                        maintenance: maintenance,
                        remediation: maintenance.status === "planned"
                            ? "REA is updated. Run the maintenance command to review and approve changes to existing REA integrations, then restart affected agents."
                            : maintenance.status === "unavailable"
                                ? "REA is updated. Integration maintenance could not be planned; inspect the maintenance diagnostic before changing configuration."
                                : "REA is updated. Restart agents running this installation to load the new version.",
                    }];
        }
    });
}); };
