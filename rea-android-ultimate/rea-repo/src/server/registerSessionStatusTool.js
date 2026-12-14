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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSessionStatusTool = void 0;
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var CapabilityInventory_js_1 = require("../application/CapabilityInventory.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var serverIdentity_js_1 = require("../serverIdentity.js");
var mcpClientMetadata_js_1 = require("./mcpClientMetadata.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var result_js_1 = require("../domain/result.js");
var CurrentEntrypointPath_js_1 = require("../process/CurrentEntrypointPath.js");
/** Register the read-only provider and target status operation. */
var registerSessionStatusTool = function (options) {
    var server = options.server, session = options.session, contract = options.contract, startedAt = options.startedAt, availabilityPolicy = options.availabilityPolicy, androidAnalysisAvailability = options.androidAnalysisAvailability, adbAnalysisAvailability = options.adbAnalysisAvailability, apktoolAnalysisAvailability = options.apktoolAnalysisAvailability, jebAnalysisAvailability = options.jebAnalysisAvailability;
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var _a, client, clientFeatures, protocolVersion, androidAvailability, adbAvailability, apktoolAvailability, jebAvailability, status, _b, android, adb, apktool, jeb, cause_1, statusObject, toolAvailability, serverIdentity;
        var _c, _d, _e;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    _a = (0, mcpClientMetadata_js_1.mcpClientMetadata)(context, server.server), client = _a.client, clientFeatures = _a.clientFeatures, protocolVersion = _a.protocolVersion;
                    _f.label = 1;
                case 1:
                    _f.trys.push([1, 4, , 5]);
                    return [4 /*yield*/, Promise.all([
                            androidAnalysisAvailability(context.mcpReq.signal),
                            (_c = adbAnalysisAvailability === null || adbAnalysisAvailability === void 0 ? void 0 : adbAnalysisAvailability(context.mcpReq.signal)) !== null && _c !== void 0 ? _c : undefined,
                            (_d = apktoolAnalysisAvailability === null || apktoolAnalysisAvailability === void 0 ? void 0 : apktoolAnalysisAvailability(context.mcpReq.signal)) !== null && _d !== void 0 ? _d : undefined,
                            (_e = jebAnalysisAvailability === null || jebAnalysisAvailability === void 0 ? void 0 : jebAnalysisAvailability(context.mcpReq.signal)) !== null && _e !== void 0 ? _e : undefined,
                        ])];
                case 2:
                    _b = _f.sent(), android = _b[0], adb = _b[1], apktool = _b[2], jeb = _b[3];
                    androidAvailability = android;
                    adbAvailability = adb;
                    apktoolAvailability = apktool;
                    jebAvailability = jeb;
                    return [4 /*yield*/, session.status({ signal: context.mcpReq.signal })];
                case 3:
                    status = _f.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_1 = _f.sent();
                    if (!(cause_1 instanceof analysisErrorBase_js_1.AnalysisError))
                        throw cause_1;
                    return [2 /*return*/, server.delivery.toCallToolResult((0, result_js_1.err)(cause_1), contract)];
                case 5:
                    statusObject = jsonValue_js_1.jsonObjectSchema.parse(status);
                    toolAvailability = (0, CapabilityInventory_js_1.buildCapabilityInventory)(status, __assign(__assign(__assign(__assign(__assign({}, availabilityPolicy()), { androidAnalysisAvailability: androidAvailability }), (adbAvailability === undefined
                        ? {}
                        : { adbAnalysisAvailability: adbAvailability })), (apktoolAvailability === undefined
                        ? {}
                        : { apktoolAnalysisAvailability: apktoolAvailability })), (jebAvailability === undefined
                        ? {}
                        : { jebAnalysisAvailability: jebAvailability })), clientFeatures);
                    serverIdentity = (0, serverIdentity_js_1.createServerIdentity)(__assign(__assign({ startedAt: startedAt, commandPath: CurrentEntrypointPath_js_1.CURRENT_ENTRYPOINT_PATH, catalog: server.catalogIdentity, expected: __assign(__assign(__assign({}, (input.expected_package_version === undefined
                            ? {}
                            : { package_version: input.expected_package_version })), (input.expected_catalog_digest === undefined
                            ? {}
                            : { catalog_digest: input.expected_catalog_digest })), (input.expected_server_path === undefined
                            ? {}
                            : { server_path: input.expected_server_path })) }, (client === undefined ? {} : { client: client })), (protocolVersion === undefined ? {} : { protocolVersion: protocolVersion })));
                    return [2 /*return*/, server.delivery.toCallToolResult({
                            ok: true,
                            value: projectSessionStatus({
                                status: statusObject,
                                toolAvailability: toolAvailability,
                                serverIdentity: serverIdentity,
                                clientFeatures: clientFeatures,
                            }),
                        }, contract)];
            }
        });
    }); });
};
exports.registerSessionStatusTool = registerSessionStatusTool;
var projectSessionStatus = function (options) {
    return jsonValue_js_1.jsonObjectSchema.parse(__assign(__assign({}, options.status), { tool_availability: (0, CapabilityInventory_js_1.compactToolAvailability)(options.toolAvailability), client_features: options.clientFeatures, server_identity: options.serverIdentity }));
};
