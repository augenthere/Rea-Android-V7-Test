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
exports.readClientPolicyBlock = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var jsonc_parser_1 = require("jsonc-parser");
var zod_1 = require("zod");
var result_js_1 = require("../domain/result.js");
var identity_js_1 = require("../identity.js");
var ClientRegistrationIdentity_js_1 = require("./ClientRegistrationIdentity.js");
var ClientConfigurationDocument_js_1 = require("./ClientConfigurationDocument.js");
var ClientConfigurationFiles_js_1 = require("./ClientConfigurationFiles.js");
var folderTrustSchema = zod_1.z
    .object({
    security: zod_1.z
        .object({
        folderTrust: zod_1.z
            .object({ enabled: zod_1.z.boolean().optional() })
            .passthrough()
            .optional(),
    })
        .passthrough()
        .optional(),
})
    .passthrough();
var trustRulesSchema = zod_1.z.record(zod_1.z.string(), zod_1.z.enum(["TRUST_FOLDER", "TRUST_PARENT", "DO_NOT_TRUST"]));
var sourceFailure = function (path, cause) { return ({
    kind: "malformed",
    path: path,
    detail: "Gemini settings in ".concat(path, " are malformed: ").concat(cause instanceof Error ? cause.message : String(cause)),
}); };
// Gemini resolves symlinks when possible and compares macOS/Windows paths without case.
var normalizedPath = function (path, platform) { return __awaiter(void 0, void 0, void 0, function () {
    var physical, absolute;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.realpath)(path).catch(function () { return path; })];
            case 1:
                physical = _a.sent();
                absolute = (0, node_path_1.resolve)(physical).replaceAll("\\", "/");
                return [2 /*return*/, platform === "win32" || platform === "darwin"
                        ? absolute.toLowerCase()
                        : absolute];
        }
    });
}); };
var workspaceTrusted = function (settings, sources, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var enabled, _i, sources_1, _a, path, document_1, parsed, text, rules, workspace, longest, trusted, _b, _c, _d, path, level, effective;
    var _e, _f, _g;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0:
                enabled = true;
                for (_i = 0, sources_1 = sources; _i < sources_1.length; _i++) {
                    _a = sources_1[_i], path = _a.path, document_1 = _a.document;
                    parsed = folderTrustSchema.safeParse(document_1.document);
                    if (!parsed.success)
                        return [2 /*return*/, (0, result_js_1.err)(sourceFailure(path, parsed.error))];
                    enabled = (_g = (_f = (_e = parsed.data.security) === null || _e === void 0 ? void 0 : _e.folderTrust) === null || _f === void 0 ? void 0 : _f.enabled) !== null && _g !== void 0 ? _g : enabled;
                }
                if (settings.trustOverride !== undefined)
                    return [2 /*return*/, (0, result_js_1.ok)(settings.trustOverride)];
                if (!enabled)
                    return [2 /*return*/, (0, result_js_1.ok)(true)];
                return [4 /*yield*/, (0, ClientConfigurationFiles_js_1.readConfigurationText)(settings.trustedFoldersPath, resources)];
            case 1:
                text = _h.sent();
                if (!text.ok)
                    return [2 /*return*/, text];
                if (text.value === undefined)
                    return [2 /*return*/, (0, result_js_1.ok)(false)];
                try {
                    // Gemini strips comments, but rejects trailing commas, BOMs and invalid trust levels.
                    rules = trustRulesSchema.parse(JSON.parse((0, jsonc_parser_1.stripComments)(text.value)));
                }
                catch (cause) {
                    return [2 /*return*/, (0, result_js_1.err)(sourceFailure(settings.trustedFoldersPath, cause))];
                }
                return [4 /*yield*/, normalizedPath(settings.workspaceDirectory, settings.platform)];
            case 2:
                workspace = _h.sent();
                longest = -1;
                trusted = false;
                _b = 0, _c = Object.entries(rules);
                _h.label = 3;
            case 3:
                if (!(_b < _c.length)) return [3 /*break*/, 6];
                _d = _c[_b], path = _d[0], level = _d[1];
                return [4 /*yield*/, normalizedPath(level === "TRUST_PARENT" ? (0, node_path_1.dirname)(path) : path, settings.platform)];
            case 4:
                effective = _h.sent();
                if ((workspace === effective ||
                    workspace.startsWith(effective.endsWith("/") ? effective : "".concat(effective, "/"))) &&
                    path.length > longest) {
                    longest = path.length;
                    trusted = level !== "DO_NOT_TRUST";
                }
                _h.label = 5;
            case 5:
                _b++;
                return [3 /*break*/, 3];
            case 6: return [2 /*return*/, (0, result_js_1.ok)(trusted)];
        }
    });
}); };
/** Check effective Gemini scopes while preserving their authority and source identity. */
var readClientPolicyBlock = function (client, userDocument, desiredRegistration, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var settings, sources, higher, _i, _a, path, parsed, _b, workspace, home, path_1, present, includeWorkspace, _c, document_2, source, systemIndex, system, policies, _d, sources_2, _e, path, document_3, policy, override, desired;
    var _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                if (client.name !== "gemini_cli" || client.geminiSettings === undefined)
                    return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                settings = client.geminiSettings;
                sources = [];
                higher = [];
                _i = 0, _a = [
                    settings.defaultsPath,
                    client.configPath,
                    settings.systemPath,
                ];
                _g.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 6];
                path = _a[_i];
                if (!(path === client.configPath && userDocument !== undefined)) return [3 /*break*/, 2];
                _b = (0, result_js_1.ok)(userDocument);
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, (0, ClientConfigurationFiles_js_1.readConfigurationFile)(path, "json", resources)];
            case 3:
                _b = _g.sent();
                _g.label = 4;
            case 4:
                parsed = _b;
                if (!parsed.ok)
                    return [2 /*return*/, parsed];
                if (parsed.value !== undefined)
                    sources.push({ path: path, document: parsed.value });
                _g.label = 5;
            case 5:
                _i++;
                return [3 /*break*/, 1];
            case 6: return [4 /*yield*/, normalizedPath(settings.workspaceDirectory, settings.platform)];
            case 7:
                workspace = _g.sent();
                return [4 /*yield*/, normalizedPath((0, node_path_1.dirname)((0, node_path_1.dirname)(client.configPath)), settings.platform)];
            case 8:
                home = _g.sent();
                if (!(workspace !== home)) return [3 /*break*/, 14];
                path_1 = (0, node_path_1.resolve)(settings.workspaceDirectory, ".gemini", "settings.json");
                return [4 /*yield*/, (0, promises_1.stat)(path_1).then(function () { return (0, result_js_1.ok)(true); }, function (cause) {
                        return cause instanceof Error && "code" in cause && cause.code === "ENOENT"
                            ? (0, result_js_1.ok)(false)
                            : (0, result_js_1.err)({
                                kind: "unreadable",
                                path: path_1,
                                detail: "Configuration ".concat(path_1, " could not be read: ").concat(cause instanceof Error ? cause.message : String(cause)),
                            });
                    })];
            case 9:
                present = _g.sent();
                if (!present.ok)
                    return [2 /*return*/, present];
                if (!present.value) return [3 /*break*/, 11];
                return [4 /*yield*/, workspaceTrusted(settings, sources, resources)];
            case 10:
                _c = _g.sent();
                return [3 /*break*/, 12];
            case 11:
                _c = (0, result_js_1.ok)(false);
                _g.label = 12;
            case 12:
                includeWorkspace = _c;
                if (!includeWorkspace.ok)
                    return [2 /*return*/, includeWorkspace];
                if (!includeWorkspace.value) return [3 /*break*/, 14];
                return [4 /*yield*/, (0, ClientConfigurationFiles_js_1.readConfigurationFile)(path_1, "json", resources)];
            case 13:
                document_2 = _g.sent();
                if (!document_2.ok)
                    return [2 /*return*/, document_2];
                if (document_2.value !== undefined) {
                    source = { path: path_1, document: document_2.value };
                    systemIndex = sources.findIndex(function (item) { return item.path === settings.systemPath; });
                    sources.splice(systemIndex < 0 ? sources.length : systemIndex, 0, source);
                    higher.push(source);
                }
                _g.label = 14;
            case 14:
                system = sources.find(function (_a) {
                    var path = _a.path;
                    return path === settings.systemPath;
                });
                if (system !== undefined)
                    higher.push(system);
                policies = [];
                for (_d = 0, sources_2 = sources; _d < sources_2.length; _d++) {
                    _e = sources_2[_d], path = _e.path, document_3 = _e.document;
                    try {
                        policies.push((0, ClientConfigurationDocument_js_1.parseGeminiMcpPolicy)(document_3));
                    }
                    catch (cause) {
                        return [2 /*return*/, (0, result_js_1.err)(sourceFailure(path, cause))];
                    }
                }
                policy = (0, ClientConfigurationDocument_js_1.geminiServerPolicyBlock)(policies, identity_js_1.PRODUCT_IDENTITY.mcpServerKey);
                if (policy !== undefined)
                    return [2 /*return*/, (0, result_js_1.ok)("".concat(policy, " Settings sources: ").concat(sources.map(function (_a) {
                            var path = _a.path;
                            return path;
                        }).join(", "), "."))];
                override = higher.findLast(function (_a) {
                    var document = _a.document;
                    return Object.hasOwn(document.servers, identity_js_1.PRODUCT_IDENTITY.mcpServerKey);
                });
                desired = (_f = desiredRegistration !== null && desiredRegistration !== void 0 ? desiredRegistration : userDocument === null || userDocument === void 0 ? void 0 : userDocument.servers[identity_js_1.PRODUCT_IDENTITY.mcpServerKey]) !== null && _f !== void 0 ? _f : (0, ClientConfigurationDocument_js_1.clientRegistrationEntry)("json", (0, ClientRegistrationIdentity_js_1.npxRegistrationCommand)(), {});
                if (override !== undefined &&
                    !(0, ClientConfigurationDocument_js_1.clientConfigurationValuesEqual)(override.document.servers[identity_js_1.PRODUCT_IDENTITY.mcpServerKey], desired))
                    return [2 /*return*/, (0, result_js_1.ok)("Gemini mcpServers.".concat(identity_js_1.PRODUCT_IDENTITY.mcpServerKey, " in ").concat(override.path, " overrides the user registration. Review that settings file before rerunning setup; REA does not modify system or workspace settings."))];
                return [2 /*return*/, (0, result_js_1.ok)(undefined)];
        }
    });
}); };
exports.readClientPolicyBlock = readClientPolicyBlock;
