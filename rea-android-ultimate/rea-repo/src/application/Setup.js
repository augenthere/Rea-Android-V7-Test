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
exports.runSetup = void 0;
var SupportedClients_js_1 = require("./SupportedClients.js");
var SetupClients_js_1 = require("./SetupClients.js");
var SetupPlan_js_1 = require("./SetupPlan.js");
var SetupHost_js_1 = require("./SetupHost.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
/** Discover, approve, and apply setup actions idempotently. */
var runSetup = function (options_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([options_1], args_1, true), void 0, function (options, host, confirm) {
        var result, primaryFailure, threw, cause_1, cleanupFailure, cause_2;
        var _a, _b;
        if (host === void 0) { host = (0, SetupHost_js_1.systemSetupHost)(); }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    threw = false;
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, runSetupWorkflow(options, host, confirm)];
                case 2:
                    result = _c.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_1 = _c.sent();
                    threw = true;
                    primaryFailure = cause_1;
                    return [3 /*break*/, 4];
                case 4:
                    _c.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, ((_a = host.close) === null || _a === void 0 ? void 0 : _a.call(host))];
                case 5:
                    cleanupFailure = _c.sent();
                    return [3 /*break*/, 7];
                case 6:
                    cause_2 = _c.sent();
                    cleanupFailure = "Setup resource cleanup failed: ".concat(failureMessage(cause_2));
                    return [3 /*break*/, 7];
                case 7:
                    if (threw) {
                        if (cleanupFailure !== undefined && primaryFailure instanceof analysisErrorBase_js_1.AnalysisError)
                            throw (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primaryFailure, new providerCleanupError_js_1.ProviderCleanupError("setup", primaryFailure.cleanupResources, { reason: cleanupFailure }, { operation: "setup" }), "setup");
                        if (cleanupFailure !== undefined)
                            throw new AggregateError([primaryFailure, new Error(cleanupFailure)], "Setup and resource cleanup failed.", { cause: primaryFailure });
                        throw primaryFailure;
                    }
                    if (result === undefined)
                        throw new Error("Setup returned no result.");
                    if (cleanupFailure === undefined)
                        return [2 /*return*/, result];
                    return [2 /*return*/, __assign(__assign({}, result), { status: "needs_human", code: (_b = result.code) !== null && _b !== void 0 ? _b : "cleanup_failed", remediation: result.remediation
                                ? "".concat(result.remediation, " ").concat(cleanupFailure)
                                : cleanupFailure })];
            }
        });
    });
};
exports.runSetup = runSetup;
var runSetupWorkflow = function (options, host, confirm) { return __awaiter(void 0, void 0, void 0, function () {
    var appliedActions, plannedActions, clients, clientStates, readinessScope, fail, failSkill, unsupported, initialState, hopperPath, providerEnvironment, discovery, clientSelectionAllowed, interactiveSelection, selectedClientIds, selectedSkillClientIds, skillNeedsInstall, skillSelected, installSkill, planDiscovery, selectionSkillClientIds, selectionSkillNeedsInstall, offerSkillAction, selectionActions, decision, selectedActionIds, proposedInstallAction, planned, hopperBlocker, planSelection, manualRemediation, admission, approved, interactiveApproval, decision, admission, selectedClients, hopperWarning, install, clientFailure, skillFailure, doctor, _a, remediation;
    var _b, _c, _d, _e, _f, _g, _h, _j;
    return __generator(this, function (_k) {
        switch (_k.label) {
            case 0:
                appliedActions = [];
                plannedActions = [];
                clients = {};
                clientStates = [];
                readinessScope = options.readinessScope;
                fail = function (remediation) {
                    return setupFailure(remediation, [host, plannedActions, appliedActions, clients, clientStates], readinessScope);
                };
                failSkill = function (error) { return __awaiter(void 0, void 0, void 0, function () {
                    var _a;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                _a = [{}];
                                return [4 /*yield*/, fail(error.remediation)];
                            case 1: return [2 /*return*/, (__assign.apply(void 0, [__assign.apply(void 0, _a.concat([(_b.sent())])), { code: "skill_install_failed" }]))];
                        }
                    });
                }); };
                return [4 /*yield*/, (0, SetupHost_js_1.hostRemediation)(host, false)];
            case 1:
                unsupported = _k.sent();
                if (unsupported !== undefined)
                    return [2 /*return*/, fail(unsupported)];
                return [4 /*yield*/, host.initialSetupState(options.readinessScope)];
            case 2:
                initialState = _k.sent();
                hopperPath = initialState.hopperPath, providerEnvironment = initialState.providerEnvironment;
                return [4 /*yield*/, (0, SetupPlan_js_1.discoverSetupState)({
                        host: host,
                        providerConfigured: initialState.providerConfigured,
                        forceHopperInstall: options.installHopper,
                        hopperLauncherConfigured: initialState.hopperLauncherConfigured === true,
                        proposeHopper: (_b = options.proposeHopper) !== null && _b !== void 0 ? _b : (confirm !== undefined && !options.structured),
                        initialDoctor: initialState.doctor,
                    })];
            case 3:
                discovery = _k.sent();
                clientStates = discovery.clientStates;
                clientSelectionAllowed = options.clientIds === undefined &&
                    ((_c = options.readinessScope) === null || _c === void 0 ? void 0 : _c.clients) === undefined &&
                    options.allDetectedClients !== true &&
                    options.installHopper !== true &&
                    options.skillClientIds === undefined &&
                    options.installSkill === undefined;
                interactiveSelection = confirm !== undefined && !options.structured && clientSelectionAllowed;
                selectedClientIds = __spreadArray([], new Set(options.allDetectedClients
                    ? discovery.detectedClientIds
                    : ((_f = (_d = options.clientIds) !== null && _d !== void 0 ? _d : (_e = options.readinessScope) === null || _e === void 0 ? void 0 : _e.clients) !== null && _f !== void 0 ? _f : discovery.defaultClientIds)), true);
                selectedSkillClientIds = (_j = (_g = options.skillClientIds) !== null && _g !== void 0 ? _g : (_h = options.readinessScope) === null || _h === void 0 ? void 0 : _h.skillClients) !== null && _j !== void 0 ? _j : selectedClientIds;
                return [4 /*yield*/, host.skillNeedsInstall(selectedSkillClientIds)];
            case 4:
                skillNeedsInstall = _k.sent();
                skillSelected = options.installSkill === true ||
                    (options.installSkill !== false &&
                        (selectedClientIds.length > 0 || selectedSkillClientIds.length > 0));
                installSkill = skillSelected && skillNeedsInstall;
                planDiscovery = discovery;
                if (!interactiveSelection) return [3 /*break*/, 9];
                selectionSkillClientIds = __spreadArray([], new Set(__spreadArray(__spreadArray([], discovery.defaultClientIds, true), discovery.detectedClientIds, true)), true);
                return [4 /*yield*/, host.skillNeedsInstall(selectionSkillClientIds)];
            case 5:
                selectionSkillNeedsInstall = _k.sent();
                offerSkillAction = options.installSkill !== false && selectionSkillNeedsInstall;
                return [4 /*yield*/, (0, SetupPlan_js_1.planSetupActions)({
                        discovery: discovery,
                        host: host,
                        providerEnvironment: providerEnvironment,
                        command: host.registrationCommand,
                        clientIds: [],
                        skillClientIds: selectionSkillClientIds,
                        installSkill: offerSkillAction,
                    })];
            case 6:
                selectionActions = _k.sent();
                return [4 /*yield*/, confirm(selectionActions.plannedActions, {
                        stage: "select",
                        clientStates: clientStates,
                        selectedClientIds: discovery.defaultClientIds,
                        clientSelectionAllowed: clientSelectionAllowed,
                    })];
            case 7:
                decision = _k.sent();
                if (isSetupDecisionCancelled(decision))
                    return [2 /*return*/, setupCancelled(selectionActions.plannedActions, clients, clientStates, discovery.initialDoctor)];
                selectedActionIds = new Set(typeof decision === "boolean"
                    ? decision
                        ? __spreadArray(__spreadArray([], selectionActions.plannedActions.map(function (_a) {
                            var id = _a.id;
                            return id;
                        }), true), discovery.defaultClientIds.map(function (id) { return "configure_client:".concat(id); }), true) : []
                    : decision.selectedActionIds);
                selectedClientIds = __spreadArray([], selectedActionIds, true).filter(function (id) { return id.startsWith("configure_client:"); })
                    .map(function (id) { return id.slice("configure_client:".length); });
                return [4 /*yield*/, host.skillNeedsInstall(selectedClientIds)];
            case 8:
                skillNeedsInstall = _k.sent();
                proposedInstallAction = selectionActions.plannedActions.some(function (_a) {
                    var id = _a.id;
                    return id === "install_hopper";
                });
                planDiscovery = __assign(__assign({}, discovery), { installHopper: options.installHopper ||
                        (proposedInstallAction && selectedActionIds.has("install_hopper")) });
                skillSelected =
                    options.installSkill === true ||
                        (selectedActionIds.has("install_skill") &&
                            selectedClientIds.length === 0) ||
                        (options.installSkill !== false && selectedClientIds.length > 0);
                installSkill = skillSelected && skillNeedsInstall;
                selectedSkillClientIds = selectedClientIds;
                _k.label = 9;
            case 9: return [4 /*yield*/, (0, SetupPlan_js_1.planSetupActions)({
                    discovery: planDiscovery,
                    host: host,
                    providerEnvironment: providerEnvironment,
                    command: host.registrationCommand,
                    clientIds: selectedClientIds,
                    skillClientIds: selectedSkillClientIds,
                    installSkill: installSkill,
                })];
            case 10:
                planned = _k.sent();
                plannedActions = planned.plannedActions;
                if (planned.blocker !== undefined)
                    return [2 /*return*/, fail(planned.blocker)];
                return [4 /*yield*/, (0, SetupHost_js_1.hostRemediation)(host, planDiscovery.installHopper)];
            case 11:
                hopperBlocker = _k.sent();
                if (hopperBlocker !== undefined)
                    return [2 /*return*/, fail(hopperBlocker)];
                planSelection = {
                    installHopper: planDiscovery.installHopper,
                    installSkill: installSkill,
                    skillSelected: skillSelected,
                    selectedSkillClientIds: selectedSkillClientIds,
                    selectedClients: planned.selectedClients,
                    clientsToConfigure: planned.clientsToConfigure,
                };
                readinessScope = resolvedReadinessScope(options.readinessScope, planSelection);
                manualRemediation = manualClientsRemediation(planned.selectedClients);
                if (!skillSelected) return [3 /*break*/, 13];
                return [4 /*yield*/, host.validateSkillDirectories(selectedSkillClientIds)];
            case 12:
                admission = _k.sent();
                if (!admission.ok)
                    return [2 /*return*/, failSkill(admission.error)];
                _k.label = 13;
            case 13:
                if (options.dryRun === true)
                    return [2 /*return*/, __assign({ status: "planned", plannedActions: plannedActions, appliedActions: appliedActions, clients: clients, doctor: summarizeDoctor(discovery.initialDoctor), clientStates: clientStates }, (manualRemediation === undefined
                            ? {}
                            : { remediation: manualRemediation }))];
                approved = options.approved || plannedActions.length === 0;
                interactiveApproval = false;
                if (!(!approved && confirm !== undefined && !options.structured)) return [3 /*break*/, 15];
                return [4 /*yield*/, (confirm === null || confirm === void 0 ? void 0 : confirm(plannedActions, {
                        stage: "confirm",
                        clientStates: clientStates,
                        selectedClientIds: selectedClientIds,
                        clientSelectionAllowed: false,
                    }))];
            case 14:
                decision = _k.sent();
                if (decision !== undefined) {
                    if (isSetupDecisionCancelled(decision))
                        return [2 /*return*/, setupCancelled(plannedActions, clients, clientStates, discovery.initialDoctor)];
                    approved = typeof decision === "boolean" ? decision : decision.approved;
                    interactiveApproval = approved;
                }
                _k.label = 15;
            case 15:
                if (!approved)
                    return [2 /*return*/, __assign({ status: confirm === undefined ? "needs_confirmation" : "cancelled", plannedActions: plannedActions, appliedActions: appliedActions, clients: clients, doctor: summarizeDoctor(discovery.initialDoctor), clientStates: clientStates }, (confirm === undefined
                            ? {
                                remediation: "Review the setup plan, then rerun interactively or with --yes.",
                            }
                            : {}))];
                if (!planSelection.skillSelected) return [3 /*break*/, 17];
                return [4 /*yield*/, host.validateSkillDirectories(selectedSkillClientIds)];
            case 16:
                admission = _k.sent();
                if (!admission.ok)
                    return [2 /*return*/, failSkill(admission.error)];
                _k.label = 17;
            case 17:
                selectedClients = planSelection.clientsToConfigure;
                if (!(planSelection.installHopper &&
                    (interactiveApproval || options.installHopper))) return [3 /*break*/, 19];
                return [4 /*yield*/, installHopperAction({
                        host: host,
                        options: options,
                        plannedActions: plannedActions,
                        appliedActions: appliedActions,
                        clients: clients,
                        selectedClients: selectedClients,
                        providerEnvironment: providerEnvironment,
                        doctorScope: readinessScope,
                        clientStates: clientStates,
                    })];
            case 18:
                install = _k.sent();
                if ("failure" in install)
                    return [2 /*return*/, install.failure];
                (hopperPath = install.hopperPath, providerEnvironment = install.providerEnvironment, selectedClients = install.selectedClients, hopperWarning = install.warning);
                _k.label = 19;
            case 19: return [4 /*yield*/, (0, SetupClients_js_1.configureDetectedClients)(__assign({ host: host, detectedClients: selectedClients, providerEnvironment: providerEnvironment, command: host.registrationCommand, clients: clients, appliedActions: appliedActions }, (options.onProgress === undefined
                    ? {}
                    : { onProgress: options.onProgress })))];
            case 20:
                clientFailure = _k.sent();
                if (clientFailure !== undefined)
                    return [2 /*return*/, fail(clientFailure)];
                if (!planSelection.installSkill) return [3 /*break*/, 22];
                return [4 /*yield*/, installSkillAction(host, options, appliedActions, selectedSkillClientIds)];
            case 21:
                skillFailure = _k.sent();
                if (skillFailure !== undefined) {
                    return [2 /*return*/, failSkill(skillFailure)];
                }
                _k.label = 22;
            case 22:
                _a = summarizeDoctor;
                return [4 /*yield*/, host.doctor(readinessScope)];
            case 23:
                doctor = _a.apply(void 0, [_k.sent()]);
                remediation = combineRemediation(finalSetupRemediation(host.platform, appliedActions.includes("installed_hopper"), doctor.healthy, hopperPath), hopperWarning, manualRemediation);
                return [2 /*return*/, __assign({ status: remediation === undefined ? "ready" : "needs_human", plannedActions: plannedActions, appliedActions: appliedActions, clients: clients, doctor: doctor, clientStates: clientStates }, (remediation === undefined ? {} : { remediation: remediation }))];
        }
    });
}); };
var installHopperAction = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var label, installed, _a, warning, providerEnvironment, _b;
    var _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                label = "Hopper deep-analysis provider";
                emitProgress(input.options, {
                    actionId: "install_hopper",
                    label: label,
                    state: "started",
                });
                return [4 /*yield*/, input.host.installHopper(input.options.installHopper)];
            case 1:
                installed = _f.sent();
                if (!(installed.status === "failed")) return [3 /*break*/, 3];
                emitProgress(input.options, {
                    actionId: "install_hopper",
                    label: label,
                    state: "failed",
                    detail: installed.remediation,
                });
                _c = {};
                _d = {
                    status: "needs_human",
                    plannedActions: input.plannedActions,
                    appliedActions: input.appliedActions,
                    clients: input.clients
                };
                _a = summarizeDoctor;
                return [4 /*yield*/, input.host.doctor(input.doctorScope)];
            case 2: return [2 /*return*/, (_c.failure = (_d.doctor = _a.apply(void 0, [_f.sent()]),
                    _d.clientStates = input.clientStates,
                    _d.code = installed.code,
                    _d.remediation = installed.remediation,
                    _d),
                    _c)];
            case 3:
                input.appliedActions.push("installed_hopper");
                warning = [installed.warning, installed.cleanupFailure]
                    .filter(function (value) { return value !== undefined; })
                    .join(" ");
                emitProgress(input.options, {
                    actionId: "install_hopper",
                    label: label,
                    state: warning === "" ? "completed" : "warning",
                    detail: warning === ""
                        ? installed.launcherPath
                        : "".concat(installed.launcherPath, "; ").concat(warning),
                });
                providerEnvironment = __assign(__assign({}, input.providerEnvironment), { HOPPER_LAUNCHER_PATH: installed.launcherPath });
                _b = [__assign({ hopperPath: installed.launcherPath, providerEnvironment: providerEnvironment }, (warning === "" ? {} : { warning: warning }))];
                _e = {};
                return [4 /*yield*/, (0, SetupHost_js_1.filterClientsNeedingConfigure)(input.host, input.selectedClients, providerEnvironment, input.host.registrationCommand)];
            case 4: return [2 /*return*/, __assign.apply(void 0, _b.concat([(_e.selectedClients = _f.sent(), _e)]))];
        }
    });
}); };
var installSkillAction = function (host, options, appliedActions, skillClientIds) { return __awaiter(void 0, void 0, void 0, function () {
    var label, skill;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                label = "REA reverse-engineering skill";
                emitProgress(options, {
                    actionId: "install_skill",
                    label: label,
                    state: "started",
                });
                return [4 /*yield*/, host.installSkill(skillClientIds)];
            case 1:
                skill = _a.sent();
                if (!skill.ok) {
                    emitProgress(options, {
                        actionId: "install_skill",
                        label: label,
                        state: "failed",
                        detail: skill.error.message,
                    });
                    return [2 /*return*/, skill.error];
                }
                if (skill.value === "installed")
                    appliedActions.push("installed_skill");
                emitProgress(options, __assign({ actionId: "install_skill", label: label, state: skill.value === "installed" ? "completed" : "warning" }, (skill.value === "unchanged" ? { detail: "Already current" } : {})));
                return [2 /*return*/, undefined];
        }
    });
}); };
var setupFailure = function (remediation_1, _a, scope_1) { return __awaiter(void 0, [remediation_1, _a, scope_1], void 0, function (remediation, _b, scope) {
    var _c;
    var _d;
    var host = _b[0], plannedActions = _b[1], appliedActions = _b[2], clients = _b[3], clientStates = _b[4];
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                _d = {
                    status: "needs_human",
                    plannedActions: plannedActions,
                    appliedActions: appliedActions,
                    clients: clients
                };
                _c = summarizeDoctor;
                return [4 /*yield*/, host.doctor(scope)];
            case 1: return [2 /*return*/, (_d.doctor = _c.apply(void 0, [_e.sent()]),
                    _d.clientStates = clientStates,
                    _d.remediation = remediation,
                    _d)];
        }
    });
}); };
var emitProgress = function (options, event) { var _a; return (_a = options.onProgress) === null || _a === void 0 ? void 0 : _a.call(options, event); };
var manualClientsRemediation = function (clients) {
    return clients
        .map(function (client) { return (0, SupportedClients_js_1.manualRegistrationRemediation)(client.name); })
        .find(function (remediation) { return remediation !== undefined; });
};
var combineRemediation = function () {
    var parts = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        parts[_i] = arguments[_i];
    }
    var present = parts.filter(function (part) { return part !== undefined && part !== ""; });
    return present.length === 0 ? undefined : present.join(" ");
};
var finalSetupRemediation = function (platform, installedHopper, healthy, hopperPath) {
    if (platform === "darwin" && installedHopper)
        return "Open Hopper, choose its demo mode or activate a license, then rerun rea doctor --json.";
    if (healthy)
        return undefined;
    return hopperPath === undefined
        ? "Hopper is optional for non-Hopper providers. Rerun with --yes --install-hopper for deep native analysis."
        : "Run rea doctor and apply each reported remediation.";
};
var isSetupDecisionCancelled = function (decision) {
    return typeof decision === "boolean" ? !decision : decision.cancelled === true;
};
var setupCancelled = function (plannedActions, clients, clientStates, doctor) { return ({
    status: "cancelled",
    plannedActions: plannedActions,
    appliedActions: [],
    clients: clients,
    doctor: summarizeDoctor(doctor),
    clientStates: clientStates,
}); };
var resolvedReadinessScope = function (requested, selection) {
    var _a;
    return (__assign({ clients: selection.selectedClients.map(function (_a) {
            var name = _a.name;
            return name;
        }), providers: selection.installHopper
            ? ["hopper"]
            : ((_a = requested === null || requested === void 0 ? void 0 : requested.providers) !== null && _a !== void 0 ? _a : []), skill: selection.skillSelected === true || (requested === null || requested === void 0 ? void 0 : requested.skill) === true }, (selection.skillSelected === true || (requested === null || requested === void 0 ? void 0 : requested.skill) === true
        ? { skillClients: selection.selectedSkillClientIds }
        : {})));
};
var summarizeDoctor = function (report) {
    var _a;
    return (__assign(__assign(__assign({ healthy: report.healthy, environment_healthy: report.environment_healthy, scope: report.scope, availableProviders: __spreadArray(__spreadArray([], (report.hopperPath !== undefined &&
            report.checks
                .filter(function (_a) {
                var name = _a.name;
                return name.startsWith("hopper");
            })
                .every(function (_a) {
                var ok = _a.ok;
                return ok;
            })
            ? ["hopper"]
            : []), true), ((_a = report.providerInspections) !== null && _a !== void 0 ? _a : [])
            .filter(function (_a) {
            var available = _a.available;
            return available;
        })
            .map(function (_a) {
            var id = _a.id;
            return id;
        }), true) }, (report.hopperPath === undefined ? {} : { hopperPath: report.hopperPath })), (report.providerInspections === undefined
        ? {}
        : { providerInspections: report.providerInspections })), (report.identity === undefined
        ? {}
        : {
            identity: {
                skill: report.identity.skill,
                registrations: report.identity.registrations,
            },
        })));
};
var failureMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
