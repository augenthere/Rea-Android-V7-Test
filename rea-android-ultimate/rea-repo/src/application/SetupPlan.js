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
exports.planSetupActions = exports.discoverSetupState = void 0;
var ClientRegistrationIdentity_js_1 = require("./ClientRegistrationIdentity.js");
var LinuxHopper_js_1 = require("./LinuxHopper.js");
var MacHopper_js_1 = require("./MacHopper.js");
var MacHopperPaths_js_1 = require("./MacHopperPaths.js");
var SupportedClients_js_1 = require("./SupportedClients.js");
var MsixPackageStorage_js_1 = require("./MsixPackageStorage.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var CurrentEntrypointPath_js_1 = require("../process/CurrentEntrypointPath.js");
/** Discover supported clients and current registrations without mutation. */
var discoverSetupState = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var initialDoctor, linuxHopperRepairNeeded, linuxDistribution, _a, hopperInstallSupported, _b, _c, installHopper, _d, clients, detectedClients, detectedIds, registrations, registrationByClient, clientStates, defaultClientIds;
    var _e, _f, _g;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0:
                initialDoctor = input.initialDoctor;
                linuxHopperRepairNeeded = input.hopperLauncherConfigured !== true &&
                    initialDoctor.checks.some(function (_a) {
                        var name = _a.name, ok = _a.ok, detail = _a.detail;
                        return !ok &&
                            (name === "hopper-demo-runtime" ||
                                (name === "hopper-version" && detail === "/opt/hopper/bin/Hopper"));
                    });
                if (!(input.host.platform === "linux")) return [3 /*break*/, 2];
                return [4 /*yield*/, input.host.linuxDistribution()];
            case 1:
                _a = _h.sent();
                return [3 /*break*/, 3];
            case 2:
                _a = undefined;
                _h.label = 3;
            case 3:
                linuxDistribution = _a;
                _b = input.host.platform === "darwin";
                if (!_b) return [3 /*break*/, 5];
                _c = majorVersion;
                return [4 /*yield*/, input.host.macosVersion()];
            case 4:
                _b = _c.apply(void 0, [(_e = (_h.sent())) !== null && _e !== void 0 ? _e : "0"]) >= 12;
                _h.label = 5;
            case 5:
                hopperInstallSupported = (_b) ||
                    (input.host.platform === "linux" &&
                        (linuxDistribution === null || linuxDistribution === void 0 ? void 0 : linuxDistribution.hopperSetupSupported) === true);
                installHopper = input.forceHopperInstall ||
                    (hopperInstallSupported &&
                        input.proposeHopper &&
                        (!input.providerConfigured || linuxHopperRepairNeeded));
                return [4 /*yield*/, Promise.all([
                        input.host.supportedClients(),
                        input.host.detectedClients(),
                    ])];
            case 6:
                _d = _h.sent(), clients = _d[0], detectedClients = _d[1];
                detectedIds = new Set(detectedClients.map(function (_a) {
                    var name = _a.name;
                    return name;
                }));
                registrations = (_g = (_f = initialDoctor.identity) === null || _f === void 0 ? void 0 : _f.registrations) !== null && _g !== void 0 ? _g : [];
                registrationByClient = new Map(registrations.map(function (registration) { return [registration.client, registration]; }));
                clientStates = clients.map(function (client) {
                    var registration = registrationByClient.get(client.name);
                    var commandIdentity = registration === undefined
                        ? undefined
                        : (0, ClientRegistrationIdentity_js_1.classifyClientRegistrationCommand)(registration.command, CurrentEntrypointPath_js_1.CURRENT_ENTRYPOINT_PATH);
                    var ownedRegistration = ((registration === null || registration === void 0 ? void 0 : registration.state) === "aligned" || (registration === null || registration === void 0 ? void 0 : registration.state) === "stale") &&
                        commandIdentity === "owned";
                    var configured = ownedRegistration;
                    var status = (registration === null || registration === void 0 ? void 0 : registration.state) === "invalid"
                        ? "invalid"
                        : (registration === null || registration === void 0 ? void 0 : registration.state) === "unknown" || commandIdentity === "unknown"
                            ? "unknown"
                            : ownedRegistration && registration.state === "aligned"
                                ? "configured"
                                : ownedRegistration && registration.state === "stale"
                                    ? "needs_configuration"
                                    : detectedIds.has(client.name)
                                        ? "needs_configuration"
                                        : "missing";
                    return {
                        client: client,
                        detected: detectedIds.has(client.name),
                        configured: configured,
                        status: status,
                    };
                });
                defaultClientIds = registrations
                    .filter(function (registration) {
                    return (registration.state === "aligned" || registration.state === "stale") &&
                        (0, ClientRegistrationIdentity_js_1.classifyClientRegistrationCommand)(registration.command, CurrentEntrypointPath_js_1.CURRENT_ENTRYPOINT_PATH) === "owned";
                })
                    .map(function (_a) {
                    var client = _a.client;
                    return client;
                });
                return [2 /*return*/, __assign({ initialDoctor: initialDoctor, installHopper: installHopper, clients: clients, detectedClientIds: __spreadArray([], detectedIds, true), defaultClientIds: defaultClientIds, clientStates: clientStates }, ((linuxDistribution === null || linuxDistribution === void 0 ? void 0 : linuxDistribution.packageFamily) === undefined
                        ? {}
                        : { linuxPackageFamily: linuxDistribution.packageFamily }))];
        }
    });
}); };
exports.discoverSetupState = discoverSetupState;
/** Preflight exactly the selected clients and produce their concrete actions. */
var planSetupActions = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var byId, unknownClient, selectedClients, hopperCache, inspections, invalid, clientPlans, plannedActions, blocker;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                byId = new Map(input.discovery.clients.map(function (client) { return [client.name, client]; }));
                unknownClient = input.clientIds.find(function (id) { return !byId.has(id); });
                if (unknownClient !== undefined) {
                    return [2 /*return*/, {
                            plannedActions: [],
                            selectedClients: [],
                            clientsToConfigure: [],
                            blocker: "Unsupported setup client: ".concat(unknownClient, "."),
                        }];
                }
                selectedClients = input.clientIds.flatMap(function (id) {
                    var client = byId.get(id);
                    return client === undefined ? [] : [client];
                });
                hopperCache = input.host.linuxHopperReleaseCache;
                if (input.discovery.installHopper && (hopperCache === null || hopperCache === void 0 ? void 0 : hopperCache.ok) === false)
                    return [2 /*return*/, {
                            plannedActions: [],
                            selectedClients: selectedClients,
                            clientsToConfigure: [],
                            blocker: hopperCache.error.message,
                        }];
                if (selectedClients.length > 0 &&
                    input.host.registrationCommandBlocker !== undefined)
                    return [2 /*return*/, {
                            plannedActions: [],
                            selectedClients: selectedClients,
                            clientsToConfigure: [],
                            blocker: input.host.registrationCommandBlocker,
                        }];
                return [4 /*yield*/, Promise.all(selectedClients.map(function (client) { return __awaiter(void 0, void 0, void 0, function () {
                        var _a;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    _a = {
                                        client: client
                                    };
                                    return [4 /*yield*/, input.host.inspectClientConfiguration(client, input.providerEnvironment, input.command)];
                                case 1: return [2 /*return*/, (_a.inspection = _b.sent(),
                                        _a)];
                            }
                        });
                    }); }))];
            case 1:
                inspections = _c.sent();
                invalid = inspections.find(function (_a) {
                    var inspection = _a.inspection;
                    return inspection.status === "invalid";
                });
                if ((invalid === null || invalid === void 0 ? void 0 : invalid.inspection.status) === "invalid") {
                    return [2 /*return*/, {
                            plannedActions: [],
                            selectedClients: selectedClients,
                            clientsToConfigure: [],
                            blocker: "".concat((_a = invalid.client.displayName) !== null && _a !== void 0 ? _a : invalid.client.name, ": ").concat(invalid.inspection.remediation),
                        }];
                }
                clientPlans = plannedClientWrites(inspections, input.discovery.installHopper);
                plannedActions = setupPlan(__assign(__assign(__assign(__assign({ platform: input.host.platform, homeDirectory: input.host.homeDirectory }, ((hopperCache === null || hopperCache === void 0 ? void 0 : hopperCache.ok) === true
                    ? { hopperCacheDirectory: hopperCache.value }
                    : {})), { installHopper: input.discovery.installHopper, installSkill: input.installSkill, skillClientIds: input.skillClientIds, skillDestinations: input.host.skillDestinations(input.skillClientIds), clients: clientPlans, providerEnvironment: input.providerEnvironment }), (input.discovery.linuxPackageFamily === undefined
                    ? {}
                    : { linuxPackageFamily: input.discovery.linuxPackageFamily })), { command: input.command }));
                blocker = (_b = (clientPlans.length > 0
                    ? input.host.registrationCommandBlocker
                    : undefined)) !== null && _b !== void 0 ? _b : (0, MsixPackageStorage_js_1.redirectedWriteBlocker)((0, SupportedClients_js_1.appDataRedirection)(input.discovery.clients), plannedActions
                    .filter(function (_a) {
                    var kind = _a.kind;
                    return kind !== "install_hopper";
                })
                    .map(function (_a) {
                    var target = _a.target;
                    return target;
                }), "setup");
                return [2 /*return*/, __assign({ plannedActions: plannedActions, selectedClients: selectedClients, clientsToConfigure: selectedClients.filter(function (client) {
                            return clientPlans.some(function (_a) {
                                var planned = _a.client;
                                return planned.name === client.name;
                            });
                        }) }, (blocker === undefined ? {} : { blocker: blocker }))];
        }
    });
}); };
exports.planSetupActions = planSetupActions;
/** Selected clients whose registration setup writes, with the disclosed operation. */
var plannedClientWrites = function (inspections, installHopper) {
    return inspections.flatMap(function (_a) {
        var client = _a.client, inspection = _a.inspection;
        return client.format !== "unsupported" &&
            (inspection.status === "create" ||
                inspection.status === "update" ||
                (installHopper && inspection.status === "already_current"))
            ? [
                __assign({ client: client, operation: inspection.status === "already_current"
                        ? "update"
                        : inspection.status }, (inspection.status !== "already_current" &&
                    inspection.backupPath !== undefined
                    ? { backupPath: inspection.backupPath }
                    : {})),
            ]
            : [];
    });
};
/** Describe every selected setup mutation before user approval. */
var setupPlan = function (input) {
    var _a;
    return __spreadArray(__spreadArray(__spreadArray([], (input.installHopper
        ? [
            __assign({ id: "install_hopper", kind: "install_hopper", label: "Hopper deep-analysis provider", target: input.platform === "darwin"
                    ? (0, MacHopperPaths_js_1.macHopperUserApplicationPath)(input.homeDirectory)
                    : "system package manager", detail: input.platform === "linux"
                    ? "Download the current official Hopper demo, verify its PGP publisher and launcher bytes, and retain archive, public-key.asc and release.json under ".concat((_a = input.hopperCacheDirectory) !== null && _a !== void 0 ? _a : "".concat(input.homeDirectory, "/.cache/rea/hopper-releases"), "/<launcher-sha256> for offline verification. Preserve replaced damaged evidence beside it as <launcher-sha256>.backup-<id>. Install Hopper plus its Xvfb demo-session dependencies. REA uses a private display and selects Hopper's offered demo mode for each analysis session.")
                    : "Download the official Hopper package, verify it, and install it. Hopper may show its demo or license prompt when first opened.", external: true, operation: "install" }, (input.platform === "linux"
                ? input.linuxPackageFamily === undefined
                    ? {}
                    : linuxDisclosure(input.linuxPackageFamily)
                : {
                    networkOrigins: MacHopper_js_1.macHopperInstallDisclosure.networkOrigins,
                    commands: MacHopper_js_1.macHopperInstallDisclosure.commands,
                })),
        ]
        : []), true), input.clients
        .filter(function (_a) {
        var client = _a.client;
        return client.format !== "unsupported";
    })
        .map(function (_a) {
        var _b;
        var client = _a.client, operation = _a.operation, backupPath = _a.backupPath;
        return (__assign({ id: "configure_client:".concat(client.name), kind: "configure_client", label: (_b = client.displayName) !== null && _b !== void 0 ? _b : client.name, target: client.configPath, detail: clientConfigurationDetail(client, input.command, input.providerEnvironment, input.installHopper), external: false, operation: operation }, (backupPath === undefined ? {} : { backupPath: backupPath })));
    }), true), (input.installSkill
        ? input.skillDestinations.map(function (_a) {
            var client = _a.client, path = _a.path;
            return ({
                id: client === "shared" ? "install_skill" : "install_skill:".concat(client),
                kind: "install_skill",
                label: client === "claude_code"
                    ? "REA skill for Claude Code"
                    : "REA reverse-engineering skill",
                target: path,
                detail: client === "claude_code"
                    ? "Install or update the REA skill in Claude Code's personal skill directory."
                    : "Install or update the bundled REA reverse-engineering skill and on-demand references.",
                external: false,
                operation: "install",
            });
        })
        : []), true);
};
var linuxDisclosure = function (family) {
    var _a;
    var disclosure = (0, LinuxHopper_js_1.linuxHopperInstallDisclosure)(family, ((_a = process.getuid) === null || _a === void 0 ? void 0 : _a.call(process)) === 0);
    return {
        networkOrigins: disclosure.networkOrigins,
        commands: disclosure.commands,
        integrity: disclosure.integrity,
    };
};
var majorVersion = function (version) { var _a; return Number.parseInt((_a = version.split(".")[0]) !== null && _a !== void 0 ? _a : "0", 10); };
var clientConfigurationDetail = function (client, command, environment, installHopper) {
    var _a;
    var entries = Object.entries(environment)
        .sort(function (_a, _b) {
        var left = _a[0];
        var right = _b[0];
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
    })
        .map(function (_a) {
        var name = _a[0], value = _a[1];
        return "".concat(name, "=").concat(value);
    });
    var environmentDetail = entries.length === 0
        ? " No additional provider environment variables. Existing server environment overrides are retained."
        : " Detected provider environment: ".concat(entries.join(", "), ". Existing server environment overrides are retained; detected values replace matching keys.");
    var hopperDetail = installHopper
        ? environment.HOPPER_LAUNCHER_PATH === undefined
            ? " If this plan installs Hopper, REA will add HOPPER_LAUNCHER_PATH using the launcher path reported by that installation."
            : " The HOPPER_LAUNCHER_PATH value shown above is the current fallback; if this plan installs Hopper, REA will replace it with the launcher path reported by that installation."
        : "";
    var persistence = (0, SupportedClients_js_1.registrationPersistenceDetail)(client);
    return "Add the REA MCP registration for ".concat((_a = client.displayName) !== null && _a !== void 0 ? _a : client.name, "; preserve unrelated configuration. The backup path reflects the configuration inspected for this plan; if that file changes before execution, setup will select a recovery path for its current contents. Command: ").concat(command.map(function (part) { return JSON.stringify(part); }).join(" "), ".").concat(environmentDetail).concat(hopperDetail).concat(persistence === undefined ? "" : " ".concat(persistence));
};
