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
exports.discoverV8Inspector = void 0;
var zod_1 = require("zod");
var urlComponents_js_1 = require("../domain/urlComponents.js");
var CdpEndpoint_js_1 = require("../browser/CdpEndpoint.js");
var versionSchema = zod_1.z
    .object({
    Browser: zod_1.z.string().min(1),
    "Protocol-Version": zod_1.z.string().min(1),
    "V8-Version": zod_1.z.string().optional(),
})
    .passthrough();
var targetSchema = zod_1.z
    .object({
    id: zod_1.z.string().min(1),
    type: zod_1.z.string().min(1),
    url: zod_1.z.string(),
    attached: zod_1.z.boolean().nullable().optional(),
    // Node may publish anonymous/evaluated targets without a direct socket.
    // Keep malformed values local to their target so one row cannot discard
    // otherwise usable siblings from the endpoint inventory.
    webSocketDebuggerUrl: zod_1.z.unknown().optional(),
})
    .passthrough();
var targetsSchema = zod_1.z.array(targetSchema);
/** Discover Node/Electron Inspector targets from one loopback endpoint. */
var discoverV8Inspector = function (endpoint, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, versionInput, targetsInput, version, targets;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0: return [4 /*yield*/, Promise.all([
                    (0, CdpEndpoint_js_1.readCdpJson)(new URL("/json/version", endpoint), operation, signal),
                    (0, CdpEndpoint_js_1.readCdpJson)(new URL("/json/list", endpoint), operation, signal),
                ])];
            case 1:
                _a = _c.sent(), versionInput = _a[0], targetsInput = _a[1];
                version = (0, CdpEndpoint_js_1.parseCdpEndpointValue)(versionSchema, versionInput, operation);
                targets = (0, CdpEndpoint_js_1.parseCdpEndpointValue)(targetsSchema, targetsInput, operation);
                return [2 /*return*/, {
                        runtime: {
                            product: version.Browser,
                            protocol_version: version["Protocol-Version"],
                            v8_version: (_b = version["V8-Version"]) !== null && _b !== void 0 ? _b : null,
                        },
                        targets: targets.map(function (target) {
                            var _a;
                            return ({
                                id: target.id,
                                type: target.type,
                                url: target.url,
                                attached: (_a = target.attached) !== null && _a !== void 0 ? _a : null,
                                webSocketUrl: validatedInspectorWebSocket(endpoint, target.id, target.webSocketDebuggerUrl),
                            });
                        }),
                    }];
        }
    });
}); };
exports.discoverV8Inspector = discoverV8Inspector;
var validatedInspectorWebSocket = function (endpoint, targetId, reported) {
    if (typeof reported !== "string" || reported.length === 0)
        return null;
    var socket;
    try {
        socket = new URL(reported);
    }
    catch (_a) {
        return null;
    }
    var trusted = new URL(endpoint);
    var allowedPaths = new Set([
        "/".concat(targetId),
        "/devtools/node/".concat(targetId),
        "/devtools/page/".concat(targetId),
    ]);
    if (socket.protocol !== "ws:" ||
        socket.port !== trusted.port ||
        socket.username !== "" ||
        socket.password !== "" ||
        (0, urlComponents_js_1.urlDeclaresQueryOrFragment)(socket) ||
        !allowedPaths.has(socket.pathname))
        return null;
    socket.hostname = trusted.hostname;
    return socket.href;
};
