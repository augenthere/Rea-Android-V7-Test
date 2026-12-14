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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.planIntegrationMaintenance = exports.existingMaintenanceScope = void 0;
var zod_1 = require("zod");
var ClientRegistrationIdentity_js_1 = require("./ClientRegistrationIdentity.js");
var ClientRegistrationStatus_js_1 = require("./ClientRegistrationStatus.js");
var SetupSkill_js_1 = require("./SetupSkill.js");
var setupPlanSchema = zod_1.z.object({
    status: zod_1.z.literal("planned"),
    plannedActions: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        kind: zod_1.z.enum(["configure_client", "install_skill"]),
        label: zod_1.z.string(),
        target: zod_1.z.string(),
        detail: zod_1.z.string(),
        external: zod_1.z.literal(false),
        operation: zod_1.z.enum(["create", "update", "install"]),
        backupPath: zod_1.z.string().optional(),
        commands: zod_1.z.array(zod_1.z.string()).optional(),
    })),
});
/** Discover owned registrations and REA skills without writes. */
var existingMaintenanceScope = function (home, entryPoint, environment, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var registrations, clients, _i, registrations_1, _a, registration, activation, skillDestinations;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, (0, ClientRegistrationStatus_js_1.readClientRegistrationInspections)(home, entryPoint, __assign({ environment: environment }, (resources === undefined ? {} : { resources: resources })))];
            case 1:
                registrations = _b.sent();
                clients = [];
                for (_i = 0, registrations_1 = registrations; _i < registrations_1.length; _i++) {
                    _a = registrations_1[_i], registration = _a.status, activation = _a.activation;
                    if (activation !== "enabled" ||
                        (registration.state !== "aligned" && registration.state !== "stale") ||
                        !(0, ClientRegistrationIdentity_js_1.isOwnedClientRegistrationCommand)(registration.command, entryPoint))
                        continue;
                    clients.push(registration.client);
                }
                return [4 /*yield*/, (0, SetupSkill_js_1.existingSkillDestinations)(home, environment, process.platform, resources)];
            case 2:
                skillDestinations = _b.sent();
                return [2 /*return*/, {
                        clients: clients,
                        skill: skillDestinations.length > 0,
                        skillDestinations: skillDestinations,
                    }];
        }
    });
}); };
exports.existingMaintenanceScope = existingMaintenanceScope;
/** Ask the verified new executable to plan only existing REA integrations. */
var planIntegrationMaintenance = function (home, entryPoint, environment, execute, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var scope, skillDestinations, command, execution, plan, allowedIds_1, skillTargets_1, cause_1;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 3, , 4]);
                return [4 /*yield*/, (0, exports.existingMaintenanceScope)(home, entryPoint, environment, resources)];
            case 1:
                scope = _b.sent();
                skillDestinations = (_a = scope.skillDestinations) !== null && _a !== void 0 ? _a : [];
                if (scope.clients.length === 0 && !scope.skill)
                    return [2 /*return*/, { status: "current", plannedActions: [] }];
                command = __spreadArray(__spreadArray(__spreadArray([
                    process.execPath,
                    entryPoint,
                    "setup"
                ], scope.clients.flatMap(function (client) { return ["--client", client]; }), true), skillDestinations.flatMap(function (_a) {
                    var client = _a.client;
                    return ["--skill-client", client];
                }), true), [
                    "--skill=".concat(String(scope.skill)),
                ], false);
                return [4 /*yield*/, execute(__spreadArray(__spreadArray([], command, true), ["--dry-run", "--json"], false))];
            case 2:
                execution = _b.sent();
                if (!execution.ok)
                    return [2 /*return*/, { status: "unavailable", remediation: execution.error }];
                plan = setupPlanSchema.safeParse(JSON.parse(execution.value));
                if (!plan.success)
                    return [2 /*return*/, {
                            status: "unavailable",
                            remediation: "The updated setup executable returned an invalid maintenance plan: ".concat(plan.error.message),
                        }];
                if (plan.data.plannedActions.length === 0)
                    return [2 /*return*/, { status: "current", plannedActions: [] }];
                allowedIds_1 = new Set(scope.clients.map(function (client) { return "configure_client:".concat(client); }));
                skillTargets_1 = new Set(skillDestinations.map(function (_a) {
                    var path = _a.path;
                    return path;
                }));
                if (plan.data.plannedActions.some(function (action) {
                    return action.kind === "install_skill"
                        ? !skillTargets_1.has(action.target)
                        : !allowedIds_1.has(action.id);
                }))
                    return [2 /*return*/, {
                            status: "unavailable",
                            remediation: "The updated setup plan included an integration outside the existing REA maintenance scope.",
                        }];
                return [2 /*return*/, {
                        status: "planned",
                        scope: scope,
                        command: command,
                        plannedActions: plan.data.plannedActions.map(function (_a) {
                            var backupPath = _a.backupPath, commands = _a.commands, action = __rest(_a, ["backupPath", "commands"]);
                            return (__assign(__assign(__assign({}, action), (backupPath === undefined ? {} : { backupPath: backupPath })), (commands === undefined ? {} : { commands: commands })));
                        }),
                    }];
            case 3:
                cause_1 = _b.sent();
                return [2 /*return*/, {
                        status: "unavailable",
                        remediation: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                    }];
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.planIntegrationMaintenance = planIntegrationMaintenance;
