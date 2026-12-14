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
exports.renderInteractiveSetupResult = exports.renderSetupDryRun = exports.renderSetupProgress = exports.confirmInteractiveSetup = void 0;
var prompts_1 = require("@clack/prompts");
var SupportedClients_js_1 = require("../application/SupportedClients.js");
var ClientRegistrationIdentity_js_1 = require("../application/ClientRegistrationIdentity.js");
var clientDisplayNames = new Map(SupportedClients_js_1.SUPPORTED_CLIENT_DEFINITIONS.map(function (_a) {
    var name = _a.name, displayName = _a.displayName;
    return [
        name,
        displayName,
    ];
}));
var promptStreams = {
    input: process.stdin,
    output: process.stderr,
    withGuide: true,
};
/** Select agent targets, then review the resolved plan before consent. */
var confirmInteractiveSetup = function (actions, accessible, context) { return __awaiter(void 0, void 0, void 0, function () {
    var selected, approved;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if ((context === null || context === void 0 ? void 0 : context.stage) === "select" || context === undefined) {
                    (0, prompts_1.intro)("REA setup", promptStreams);
                    writeLine("│  Understand local apps and binaries from your terminal or agent.");
                    renderDetectedSummary((_a = context === null || context === void 0 ? void 0 : context.clientStates) !== null && _a !== void 0 ? _a : []);
                    renderKeyboardHelp(accessible);
                }
                if (!((context === null || context === void 0 ? void 0 : context.stage) === "select")) return [3 /*break*/, 2];
                return [4 /*yield*/, selectSetupActions(actions, accessible, context)];
            case 1:
                selected = _b.sent();
                return [2 /*return*/, selected === undefined
                        ? cancelledDecision()
                        : { approved: false, selectedActionIds: selected }];
            case 2:
                if (actions.length === 0)
                    return [2 /*return*/, { approved: true, selectedActionIds: [] }];
                renderPreflight(actions);
                return [4 /*yield*/, (0, prompts_1.confirm)(__assign(__assign({}, promptStreams), { message: actions.length === 1
                            ? "Apply this change?"
                            : "Apply these ".concat(String(actions.length), " changes?"), initialValue: true, active: "Yes, apply", inactive: "No, cancel", vertical: accessible }))];
            case 3:
                approved = _b.sent();
                if ((0, prompts_1.isCancel)(approved) || !approved)
                    return [2 /*return*/, cancelledDecision()];
                return [2 /*return*/, { approved: true, selectedActionIds: actions.map(function (_a) {
                            var id = _a.id;
                            return id;
                        }) }];
        }
    });
}); };
exports.confirmInteractiveSetup = confirmInteractiveSetup;
/** Render stable, append-only progress for real setup operations. */
var renderSetupProgress = function (event) {
    var symbol = event.state === "started"
        ? "◇"
        : event.state === "completed"
            ? "◆"
            : event.state === "warning"
                ? "!"
                : "✗";
    var suffix = event.detail === undefined ? "" : " \u00B7 ".concat(event.detail);
    writeLine("".concat(symbol, "  ").concat(event.label).concat(suffix));
};
exports.renderSetupProgress = renderSetupProgress;
/** Show the resolved dry-run plan to a human at an interactive terminal. */
var renderSetupDryRun = function (actions) {
    (0, prompts_1.intro)("REA setup plan", promptStreams);
    renderPreflight(actions);
    (0, prompts_1.outro)("Dry run complete. No changes were made.", promptStreams);
};
exports.renderSetupDryRun = renderSetupDryRun;
/** Finish an interactive setup journey without exposing the full doctor catalog. */
var renderInteractiveSetupResult = function (result, environment) {
    var _a;
    if (environment === void 0) { environment = process.env; }
    if (result.status === "ready") {
        var changedClients = Object.entries(result.clients)
            .filter(function (_a) {
            var client = _a[1];
            return client.status === "configured";
        })
            .map(function (_a) {
            var _b;
            var client = _a[0];
            return (_b = clientDisplayNames.get(client)) !== null && _b !== void 0 ? _b : client;
        });
        var readyClients = readyAgentClients(result, changedClients);
        renderReadyCapabilities(result, readyClients, environment);
        (0, prompts_1.outro)(changedClients.length === 0
            ? "REA is ready for local app analysis."
            : "Restart ".concat(changedClients.join(", "), " to load REA."), promptStreams);
        return;
    }
    if (result.status === "planned" || result.status === "cancelled")
        return;
    writeLine("!  ".concat((_a = result.remediation) !== null && _a !== void 0 ? _a : "Setup needs attention."));
    (0, prompts_1.outro)("Run `".concat(cliInvocation(environment), " doctor` for the remaining checks."), promptStreams);
};
exports.renderInteractiveSetupResult = renderInteractiveSetupResult;
var selectSetupActions = function (actions, accessible, context) { return __awaiter(void 0, void 0, void 0, function () {
    var clientStates, initial, selectedClientIds, _a, selectedActionIds, skill, included, hopper, included;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                clientStates = context.clientStates.filter(function (_a) {
                    var client = _a.client;
                    return client.format !== "unsupported";
                });
                initial = new Set(context.selectedClientIds);
                if (!accessible) return [3 /*break*/, 2];
                return [4 /*yield*/, selectClientsAccessibly(clientStates, initial)];
            case 1:
                _a = _b.sent();
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, selectClients(clientStates, initial)];
            case 3:
                _a = _b.sent();
                _b.label = 4;
            case 4:
                selectedClientIds = _a;
                if (selectedClientIds === undefined)
                    return [2 /*return*/, undefined];
                selectedActionIds = selectedClientIds.map(function (id) { return "configure_client:".concat(id); });
                skill = actions.find(function (_a) {
                    var kind = _a.kind;
                    return kind === "install_skill";
                });
                if (!(skill !== undefined)) return [3 /*break*/, 7];
                if (!(selectedClientIds.length > 0)) return [3 /*break*/, 5];
                selectedActionIds.push(skill.id);
                return [3 /*break*/, 7];
            case 5: return [4 /*yield*/, (0, prompts_1.confirm)(__assign(__assign({}, promptStreams), { message: "Install the guided REA skill for CLI use?", initialValue: false, vertical: accessible }))];
            case 6:
                included = _b.sent();
                if ((0, prompts_1.isCancel)(included))
                    return [2 /*return*/, undefined];
                if (included)
                    selectedActionIds.push(skill.id);
                _b.label = 7;
            case 7:
                hopper = actions.find(function (_a) {
                    var kind = _a.kind;
                    return kind === "install_hopper";
                });
                if (!(hopper !== undefined)) return [3 /*break*/, 9];
                return [4 /*yield*/, (0, prompts_1.confirm)(__assign(__assign({}, promptStreams), { message: "Install Hopper for deep binary analysis?", initialValue: false, vertical: accessible }))];
            case 8:
                included = _b.sent();
                if ((0, prompts_1.isCancel)(included))
                    return [2 /*return*/, undefined];
                if (included)
                    selectedActionIds.push(hopper.id);
                _b.label = 9;
            case 9: return [2 /*return*/, selectedActionIds];
        }
    });
}); };
var clientHint = function (state) {
    return state.configured
        ? "REA already configured · selected from existing configuration"
        : state.status === "invalid"
            ? "Existing configuration needs repair before setup"
            : state.detected
                ? "Detected · choose to configure"
                : "Not detected · configuration is still available";
};
var selectClients = function (states, initial) { return __awaiter(void 0, void 0, void 0, function () {
    var selection;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (states.length === 0)
                    return [2 /*return*/, []];
                return [4 /*yield*/, (0, prompts_1.multiselect)(__assign(__assign({}, promptStreams), { message: "Which agents should use REA?", options: states.map(function (state) {
                            var _a;
                            return ({
                                value: state.client.name,
                                label: (_a = clientDisplayNames.get(state.client.name)) !== null && _a !== void 0 ? _a : state.client.name,
                                hint: clientHint(state),
                            });
                        }), initialValues: states
                            .filter(function (_a) {
                            var client = _a.client;
                            return initial.has(client.name);
                        })
                            .map(function (_a) {
                            var client = _a.client;
                            return client.name;
                        }), required: false, maxItems: Math.max(3, Math.min(states.length, ((_a = process.stderr.rows) !== null && _a !== void 0 ? _a : 24) - 8)), showInstructions: true }))];
            case 1:
                selection = _b.sent();
                return [2 /*return*/, (0, prompts_1.isCancel)(selection) ? undefined : selection];
        }
    });
}); };
var selectClientsAccessibly = function (states, initial) { return __awaiter(void 0, void 0, void 0, function () {
    var selected, _i, states_1, state, included;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                selected = [];
                _i = 0, states_1 = states;
                _b.label = 1;
            case 1:
                if (!(_i < states_1.length)) return [3 /*break*/, 4];
                state = states_1[_i];
                return [4 /*yield*/, (0, prompts_1.confirm)(__assign(__assign({}, promptStreams), { message: "Configure ".concat((_a = clientDisplayNames.get(state.client.name)) !== null && _a !== void 0 ? _a : state.client.name, "? ").concat(clientHint(state)), initialValue: initial.has(state.client.name), vertical: true }))];
            case 2:
                included = _b.sent();
                if ((0, prompts_1.isCancel)(included))
                    return [2 /*return*/, undefined];
                if (included)
                    selected.push(state.client.name);
                _b.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, selected];
        }
    });
}); };
var renderDetectedSummary = function (states) {
    var detected = states.filter(function (_a) {
        var detected = _a.detected;
        return detected;
    });
    writeLine("│");
    writeLine(detected.length === 0
        ? "◆  No agents detected. Choose any supported agent below."
        : "\u25C6  Detected: ".concat(humanList(detected.map(function (_a) {
            var _b;
            var client = _a.client;
            return (_b = clientDisplayNames.get(client.name)) !== null && _b !== void 0 ? _b : client.name;
        }))));
};
var renderKeyboardHelp = function (accessible) {
    writeLine("│");
    writeLine(accessible
        ? "│  Keys: Enter answer · Ctrl-C cancel"
        : "│  Keys: ↑/↓ navigate · Space toggle · Enter confirm · Ctrl-C cancel");
};
var cliInvocation = function (environment) {
    var runner = (0, ClientRegistrationIdentity_js_1.invokingPackageRunner)(environment);
    return runner === undefined ? "rea" : "".concat(runner, " rea-agents");
};
var renderReadyCapabilities = function (result, readyClients, environment) {
    var _a;
    writeLine("◆  What you can do now");
    var providers = readyProviders(result);
    if (providers.length > 0)
        writeLine("\u2502  Deep analysis: ".concat(humanList(providers)));
    if (readyClients.length > 0)
        writeLine("\u2502  Agent access: ".concat(humanList(readyClients)));
    if (((_a = result.doctor.identity) === null || _a === void 0 ? void 0 : _a.skill.state) === "aligned")
        writeLine("│  Guided reverse-engineering workflows: installed");
    writeLine("\u2502  CLI: ".concat(cliInvocation(environment), " ").concat(providers.length > 0 ? "analyze /path/to/app" : "capabilities"));
    var firstClient = readyClients[0];
    if (firstClient !== undefined)
        writeLine("\u2502  Try in ".concat(firstClient, ": \"Explain how a feature works in /path/to/app and show the evidence.\""));
};
var readyAgentClients = function (result, changedClients) {
    var _a, _b;
    var alignedClients = ((_b = (_a = result.doctor.identity) === null || _a === void 0 ? void 0 : _a.registrations) !== null && _b !== void 0 ? _b : [])
        .filter(function (_a) {
        var state = _a.state;
        return state === "aligned";
    })
        .map(function (_a) {
        var _b;
        var client = _a.client;
        return (_b = clientDisplayNames.get(client)) !== null && _b !== void 0 ? _b : client;
    });
    return __spreadArray([], new Set(__spreadArray(__spreadArray([], alignedClients, true), changedClients, true)), true);
};
var readyProviders = function (result) {
    return result.doctor.availableProviders.map(displayProviderId);
};
var displayProviderId = function (id) { var _a, _b; return id.length === 0 ? id : "".concat((_b = (_a = id[0]) === null || _a === void 0 ? void 0 : _a.toUpperCase()) !== null && _b !== void 0 ? _b : "").concat(id.slice(1)); };
var humanList = function (values) {
    var _a;
    if (values.length < 2)
        return (_a = values[0]) !== null && _a !== void 0 ? _a : "";
    if (values.length === 2)
        return "".concat(values[0], " and ").concat(values[1]);
    return "".concat(values.slice(0, -1).join(", "), ", and ").concat(values.at(-1));
};
var renderPreflight = function (actions) {
    var _a, _b;
    writeLine("│");
    writeLine("◆  Ready to review");
    for (var _i = 0, actions_1 = actions; _i < actions_1.length; _i++) {
        var action = actions_1[_i];
        writeLine("│");
        writeLine("\u2502  ".concat(action.operation.toUpperCase(), "  ").concat(action.label));
        writeLine("\u2502          ".concat(action.target));
        if (action.backupPath !== undefined)
            writeLine("\u2502          backup: ".concat(action.backupPath));
        for (var _c = 0, _d = (_a = action.networkOrigins) !== null && _a !== void 0 ? _a : []; _c < _d.length; _c++) {
            var origin_1 = _d[_c];
            writeLine("\u2502          network: ".concat(origin_1));
        }
        if (action.integrity !== undefined)
            writeLine("\u2502          integrity: ".concat(action.integrity));
        for (var _e = 0, _f = (_b = action.commands) !== null && _b !== void 0 ? _b : []; _e < _f.length; _e++) {
            var command = _f[_e];
            writeLine("\u2502          command: ".concat(command));
        }
        writeLine("\u2502          ".concat(action.detail));
        if (action.external)
            writeLine("│          external software");
    }
    writeLine("│");
    writeLine("│  REA will preserve unrelated configuration and will not install or upgrade Node.js, npm, Homebrew, Java, or Ghidra.");
};
var cancelledDecision = function () {
    (0, prompts_1.cancel)("Setup cancelled. No changes were made.", promptStreams);
    return {
        approved: false,
        selectedActionIds: [],
        cancelled: true,
    };
};
var writeLine = function (line) {
    process.stderr.write("".concat(line, "\n"));
};
