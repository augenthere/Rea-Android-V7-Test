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
exports.eventListenerObjectGroup = exports.captureWebEventListeners = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var CdpRuntimeProtocol_js_1 = require("./CdpRuntimeProtocol.js");
var CdpListenerSelector_js_1 = require("./CdpListenerSelector.js");
/** Inspect native DOM listener descriptors without evaluating JavaScript or invoking handlers. */
var captureWebEventListeners = function (input, sources, group) { return __awaiter(void 0, void 0, void 0, function () {
    var session, unsubscribe, _i, _a, domain, document_1, _b, _c, selected, _d, _e, backendNodeId, descriptors, described, _f, _g, resolved, _h, _j, _k, _l, retained;
    return __generator(this, function (_m) {
        switch (_m.label) {
            case 0:
                session = sources.session;
                session.beginCompletion();
                unsubscribe = session.transport.connection.onEvent(function (event) {
                    return sources.ingest(event);
                });
                _m.label = 1;
            case 1:
                _m.trys.push([1, , 15, 16]);
                _i = 0, _a = ["Page", "Runtime", "Debugger", "DOM"];
                _m.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                domain = _a[_i];
                return [4 /*yield*/, session.enable(domain)];
            case 3:
                _m.sent();
                _m.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5: return [4 /*yield*/, session.assertDocument()];
            case 6:
                _m.sent();
                _c = (_b = zod_1.z
                    .object({ root: zod_1.z.object({ nodeId: zod_1.z.number().int().min(1) }) }))
                    .parse;
                return [4 /*yield*/, session.command("DOM.getDocument", { depth: 0 })];
            case 7:
                document_1 = _c.apply(_b, [_m.sent()]);
                _e = (_d = zod_1.z
                    .object({ nodeId: zod_1.z.number().int().min(0) }))
                    .parse;
                return [4 /*yield*/, (0, CdpListenerSelector_js_1.queryListenerSelector)(session, document_1.root.nodeId, input.selector)];
            case 8:
                selected = _e.apply(_d, [_m.sent()]);
                backendNodeId = null;
                descriptors = [];
                if (!(selected.nodeId !== 0)) return [3 /*break*/, 12];
                _g = (_f = zod_1.z
                    .object({ node: zod_1.z.object({ backendNodeId: zod_1.z.number().int().min(1) }) }))
                    .parse;
                return [4 /*yield*/, session.command("DOM.describeNode", {
                        nodeId: selected.nodeId,
                    })];
            case 9:
                described = _g.apply(_f, [_m.sent()]);
                backendNodeId = described.node.backendNodeId;
                _j = (_h = zod_1.z
                    .object({ object: zod_1.z.object({ objectId: zod_1.z.string().min(1) }) }))
                    .parse;
                return [4 /*yield*/, session.command("DOM.resolveNode", {
                        nodeId: selected.nodeId,
                        objectGroup: group,
                    })];
            case 10:
                resolved = _j.apply(_h, [_m.sent()]);
                _l = (_k = CdpRuntimeProtocol_js_1.runtimeListenersSchema).parse;
                return [4 /*yield*/, session.command("DOMDebugger.getEventListeners", {
                        objectId: resolved.object.objectId,
                        depth: 0,
                        pierce: false,
                    })];
            case 11:
                descriptors = _l.apply(_k, [_m.sent()]).listeners;
                _m.label = 12;
            case 12: return [4 /*yield*/, sources.read(descriptors
                    .map(function (listener) { return listener.scriptId; })
                    .filter(function (id) { return id.length > 0; }))];
            case 13:
                retained = _m.sent();
                return [4 /*yield*/, session.assertDocument()];
            case 14:
                _m.sent();
                sources.check();
                return [2 /*return*/, {
                        browser: session.discovery.version,
                        target: session.target,
                        inspected_at: new Date().toISOString(),
                        selected_node: {
                            selector: input.selector,
                            match: selected.nodeId === 0 ? "not_found" : "found",
                            backend_node_id: backendNodeId,
                        },
                        listeners: descriptors.map(function (listener) {
                            var _a, _b;
                            return ({
                                type: listener.type,
                                use_capture: listener.useCapture,
                                passive: listener.passive,
                                once: listener.once,
                                location: sources.location(listener.scriptId, (_b = (_a = sources.scripts.get(listener.scriptId)) === null || _a === void 0 ? void 0 : _a.url) !== null && _b !== void 0 ? _b : null, listener.lineNumber, listener.columnNumber),
                                execution: "unknown",
                            });
                        }),
                        sources: retained,
                        cleanup: "confirmed",
                        limitations: [
                            "Inspects listeners registered directly on the first native CSS match in the selected main document. Delegated ancestor listeners, descendants, closed shadow roots and framework registries are not enumerated.",
                            "Native CDP listener descriptors report callback locations; registration time, dispatch history and UI causality remain unknown. REA does not dispatch an event, evaluate JavaScript or invoke a handler.",
                            "Source identity uses this session's script ID and proven main-frame default-world metadata. Isolated or unknown worlds cannot establish website callback/source joins. A URL or sourceURL declaration never establishes identity or execution.",
                            "Source text is retained inline with its independently computed UTF-8 digest; the producer hash is preserved separately. Missing source ownership or collected scripts remain explicit.",
                            "REA releases its remote object group, disables enabled domains and detaches its transport; the externally owned page remains open.",
                        ],
                    }];
            case 15:
                unsubscribe();
                return [7 /*endfinally*/];
            case 16: return [2 /*return*/];
        }
    });
}); };
exports.captureWebEventListeners = captureWebEventListeners;
/** Use an owned remote object namespace so cleanup does not release caller objects. */
var eventListenerObjectGroup = function () {
    return "rea-listeners-".concat((0, node_crypto_1.randomUUID)());
};
exports.eventListenerObjectGroup = eventListenerObjectGroup;
