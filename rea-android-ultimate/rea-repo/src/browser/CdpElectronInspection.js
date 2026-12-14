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
exports.captureFrames = exports.inspectCdpElectronPage = void 0;
var canonicalDigest_js_1 = require("../domain/canonicalDigest.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var CdpCaptureCompleteness_js_1 = require("./CdpCaptureCompleteness.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var CdpCaptureDocuments_js_1 = require("./CdpCaptureDocuments.js");
var CdpElectronScriptEvents_js_1 = require("./CdpElectronScriptEvents.js");
var CdpElectronScripts_js_1 = require("./CdpElectronScripts.js");
var CdpElectronWorkers_js_1 = require("./CdpElectronWorkers.js");
var ElectronFileScope_js_1 = require("./ElectronFileScope.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
/** Passively inspect one Electron file page from the selected CDP endpoint. */
var inspectCdpElectronPage = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var state, removeListener;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                state = {
                    completeness: new CdpCaptureCompleteness_js_1.CdpCaptureCompleteness(),
                    scripts: [],
                    executionContextFrames: new Map(),
                    limitations: __spreadArray([
                        "Local file paths exposed by the selected CDP target are retained in the observation.",
                        "REA does not evaluate renderer JavaScript, invoke Electron APIs, navigate, click, or close the page.",
                        "Select include_script_sources to retain script contents."
                    ], (context.target.attached === null
                        ? [
                            "CDP discovery omitted the target attachment state; attached is reported as unknown.",
                        ]
                        : []), true),
                    mainFrameId: undefined,
                    navigationDuringCapture: false,
                };
                removeListener = context.connection.onEvent(function (event) {
                    if (event.sessionId !== context.sessionId)
                        return;
                    (0, CdpElectronScriptEvents_js_1.ingestElectronScriptEvent)({
                        event: event,
                        scripts: state.scripts,
                        executionContextFrames: state.executionContextFrames,
                        completeness: state.completeness,
                    });
                    if (state.mainFrameId !== undefined &&
                        navigatedFrameId(event) === state.mainFrameId)
                        state.navigationDuringCapture = true;
                });
                _a.label = 1;
            case 1:
                _a.trys.push([1, , 3, 4]);
                return [4 /*yield*/, runElectronInspection(context, state, new Date().toISOString())];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                removeListener();
                return [7 /*endfinally*/];
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.inspectCdpElectronPage = inspectCdpElectronPage;
var runElectronInspection = function (context, state, startedAt) { return __awaiter(void 0, void 0, void 0, function () {
    var frames, main, captured;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, authorizeInitialFrames(context, state)];
            case 1:
                frames = _a.sent();
                main = frames.at(0);
                if (main === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                state.mainFrameId = main.frame_id;
                return [4 /*yield*/, enableElectronCapture(context)];
            case 2:
                _a.sent();
                return [4 /*yield*/, (0, CdpCaptureValues_js_1.delayWithCancellation)(context.input.observation_ms, "inspect_electron_page", context.signal)];
            case 3:
                _a.sent();
                return [4 /*yield*/, captureElectronContent(context, state, frames)];
            case 4:
                captured = _a.sent();
                return [4 /*yield*/, assertStableMainFrame(context, state, main.file_path)];
            case 5:
                _a.sent();
                return [4 /*yield*/, report(context.progress, 3, "Electron inspection complete")];
            case 6:
                _a.sent();
                return [2 /*return*/, __assign(__assign({ browser: context.discovery.version, target: {
                            target_id: context.target.id,
                            type: context.target.type,
                            title: context.target.title,
                            file_path: main.file_path,
                            attached: context.target.attached,
                        }, capture_window: {
                            started_at: startedAt,
                            ended_at: new Date().toISOString(),
                            observation_ms: context.input.observation_ms,
                        }, completeness: state.completeness.snapshot(), frames: frames }, captured), { limitations: state.limitations })];
        }
    });
}); };
var authorizeInitialFrames = function (context, state) { return __awaiter(void 0, void 0, void 0, function () {
    var result, frames;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, report(context.progress, 1, "Authorizing Electron file frames")];
            case 1:
                _a.sent();
                return [4 /*yield*/, context.connection.send("Page.enable", {}, context.sessionId, context.signal)];
            case 2:
                _a.sent();
                return [4 /*yield*/, context.connection.send("Page.getFrameTree", {}, context.sessionId, context.signal)];
            case 3:
                result = _a.sent();
                return [4 /*yield*/, (0, exports.captureFrames)(result, state.completeness)];
            case 4:
                frames = _a.sent();
                if (frames[0] === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                return [2 /*return*/, frames];
        }
    });
}); };
var enableElectronCapture = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, context.connection.send("Runtime.enable", {}, context.sessionId, context.signal)];
            case 1:
                _a.sent();
                return [4 /*yield*/, context.connection.send("Debugger.enable", {}, context.sessionId, context.signal)];
            case 2:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
var captureElectronContent = function (context, state, frames) { return __awaiter(void 0, void 0, void 0, function () {
    var frameIds, resources, dom, scripts, workers;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, report(context.progress, 2, "Capturing Electron structure")];
            case 1:
                _a.sent();
                frameIds = new Set(frames.map(function (frame) { return frame.frame_id; }));
                return [4 /*yield*/, captureResources(context, state.completeness)];
            case 2:
                resources = _a.sent();
                return [4 /*yield*/, captureDom(context, state.completeness)];
            case 3:
                dom = _a.sent();
                return [4 /*yield*/, (0, CdpElectronScripts_js_1.captureElectronScripts)(__assign(__assign({ connection: context.connection, sessionId: context.sessionId }, (context.signal === undefined ? {} : { signal: context.signal })), { request: context.input, scripts: state.scripts, frameIds: frameIds, completeness: state.completeness }))];
            case 4:
                scripts = _a.sent();
                return [4 /*yield*/, (0, CdpElectronWorkers_js_1.captureElectronWorkers)(__assign(__assign({ connection: context.connection }, (context.signal === undefined ? {} : { signal: context.signal })), { target: context.target, request: context.input, frameIds: frameIds, completeness: state.completeness, limitations: state.limitations }))];
            case 5:
                workers = _a.sent();
                return [2 /*return*/, { dom: dom, scripts: scripts, resources: resources, workers: workers }];
        }
    });
}); };
var assertStableMainFrame = function (context, state, expectedPath) { return __awaiter(void 0, void 0, void 0, function () {
    var result, afterPath;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, context.connection.send("Page.getFrameTree", {}, context.sessionId, context.signal)];
            case 1:
                result = _a.sent();
                return [4 /*yield*/, mainFilePath(result)];
            case 2:
                afterPath = _a.sent();
                if (afterPath === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                if (state.navigationDuringCapture || afterPath !== expectedPath)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_changed");
                return [2 /*return*/];
        }
    });
}); };
var navigatedFrameId = function (event) {
    var _a;
    var params = (0, CdpCaptureValues_js_1.recordValue)(event.params);
    if (params === undefined)
        return undefined;
    if (event.method === "Page.frameNavigated")
        return (0, CdpCaptureValues_js_1.cdpStringValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(params.frame)) === null || _a === void 0 ? void 0 : _a.id);
    if (event.method === "Page.navigatedWithinDocument")
        return (0, CdpCaptureValues_js_1.cdpStringValue)(params.frameId);
    return undefined;
};
var captureFrames = function (result, completeness) { return __awaiter(void 0, void 0, void 0, function () {
    var frameTree, frames, _i, _a, tree, frame, frameId, path;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                frameTree = (0, CdpCaptureValues_js_1.recordValue)((0, CdpCaptureValues_js_1.requiredRecord)(result).frameTree);
                if (frameTree === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "protocol_error");
                frames = [];
                _i = 0, _a = (0, CdpCaptureDocuments_js_1.walkFrameTrees)(frameTree, function () {
                    return completeness.exclude("frames", "invalid_protocol_value");
                });
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                tree = _a[_i];
                frame = (0, CdpCaptureValues_js_1.recordValue)(tree.frame);
                frameId = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.id);
                if (frame === undefined || frameId === undefined) {
                    completeness.exclude("frames", "invalid_protocol_value");
                    return [3 /*break*/, 3];
                }
                return [4 /*yield*/, (0, ElectronFileScope_js_1.authorizedElectronFile)((_b = (0, CdpCaptureValues_js_1.cdpStringValue)(frame.url)) !== null && _b !== void 0 ? _b : "")];
            case 2:
                path = _d.sent();
                if (path === undefined) {
                    completeness.exclude("frames", "out_of_target_scope");
                    return [3 /*break*/, 3];
                }
                frames.push({
                    frame_id: frameId,
                    parent_frame_id: (_c = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.parentId)) !== null && _c !== void 0 ? _c : null,
                    file_path: path,
                });
                _d.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, frames];
        }
    });
}); };
exports.captureFrames = captureFrames;
var captureResources = function (context, completeness) { return __awaiter(void 0, void 0, void 0, function () {
    var result, root, resources, seen, _i, _a, resource, path, item, resourceKey;
    var _b, _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0: return [4 /*yield*/, context.connection.send("Page.getResourceTree", {}, context.sessionId, context.signal)];
            case 1:
                result = _f.sent();
                root = (0, CdpCaptureValues_js_1.recordValue)((0, CdpCaptureValues_js_1.requiredRecord)(result).frameTree);
                if (root === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "protocol_error");
                resources = [];
                seen = new Set();
                _i = 0, _a = (0, CdpCaptureDocuments_js_1.frameTreeResources)(root, function (count) {
                    return completeness.exclude("resources", "invalid_protocol_value", count);
                });
                _f.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                resource = _a[_i];
                return [4 /*yield*/, (0, ElectronFileScope_js_1.authorizedElectronFile)((_b = (0, CdpCaptureValues_js_1.cdpStringValue)(resource.url)) !== null && _b !== void 0 ? _b : "")];
            case 3:
                path = _f.sent();
                if (path === undefined) {
                    completeness.exclude("resources", "out_of_target_scope");
                    return [3 /*break*/, 4];
                }
                item = {
                    file_path: path,
                    type: (_c = (0, CdpCaptureValues_js_1.cdpStringValue)(resource.type)) !== null && _c !== void 0 ? _c : "Other",
                    mime_type: (_d = (0, CdpCaptureValues_js_1.cdpStringValue)(resource.mimeType)) !== null && _d !== void 0 ? _d : "",
                    content_size: (0, CdpCaptureValues_js_1.numberValue)(resource.contentSize) === undefined
                        ? null
                        : Math.max(0, (_e = (0, CdpCaptureValues_js_1.numberValue)(resource.contentSize)) !== null && _e !== void 0 ? _e : 0),
                };
                resourceKey = "electron_resource_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(item, "CDP capture"));
                if (seen.has(resourceKey))
                    return [3 /*break*/, 4];
                seen.add(resourceKey);
                resources.push(__assign({ resource_key: resourceKey }, item));
                _f.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5: return [2 /*return*/, resources.sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.resource_key, right.resource_key);
                })];
        }
    });
}); };
var captureDom = function (context, completeness) { return __awaiter(void 0, void 0, void 0, function () {
    var result, _a, invalid, strings, nodes, total, _i, _b, document_1, documentUrl, documentNodes, nodeTypes, nodeNames, nodeValues, parents, attributes, baseIndex, index, attributeIndexes, parent_1;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _a = CdpCaptureValues_js_1.requiredRecord;
                return [4 /*yield*/, context.connection.send("DOMSnapshot.captureSnapshot", { computedStyles: [], includePaintOrder: false, includeDOMRects: false }, context.sessionId, context.signal)];
            case 1:
                result = _a.apply(void 0, [_c.sent()]);
                invalid = function (count) {
                    return completeness.exclude("dom", "invalid_protocol_value", count);
                };
                if (!Array.isArray(result.strings)) {
                    invalid(null);
                    return [2 /*return*/, { total_nodes: 0, nodes: [] }];
                }
                strings = result.strings.map(function (value) {
                    return typeof value === "string" ? value : "";
                });
                nodes = [];
                total = 0;
                _i = 0, _b = (0, CdpCaptureDocuments_js_1.snapshotDocuments)(result.documents, invalid);
                _c.label = 2;
            case 2:
                if (!(_i < _b.length)) return [3 /*break*/, 5];
                document_1 = _b[_i];
                documentUrl = stringAt(strings, document_1.documentURL);
                return [4 /*yield*/, (0, ElectronFileScope_js_1.authorizedElectronFile)(documentUrl)];
            case 3:
                if ((_c.sent()) === undefined) {
                    completeness.exclude("dom", "out_of_target_scope");
                    return [3 /*break*/, 4];
                }
                documentNodes = (0, CdpCaptureDocuments_js_1.snapshotDocumentNodes)(document_1.nodes);
                if (documentNodes === undefined) {
                    invalid(1);
                    return [3 /*break*/, 4];
                }
                if (documentNodes.excessAttributes > 0)
                    invalid(documentNodes.excessAttributes);
                nodeTypes = documentNodes.nodeTypes, nodeNames = documentNodes.nodeNames, nodeValues = documentNodes.nodeValues, parents = documentNodes.parents, attributes = documentNodes.attributes;
                baseIndex = nodes.length;
                total += nodeTypes.length;
                for (index = 0; index < nodeTypes.length; index += 1) {
                    attributeIndexes = arrayValue(attributes[index]);
                    parent_1 = integer(parents[index], -1);
                    nodes.push({
                        index: nodes.length,
                        parent_index: parent_1 < 0 ? -1 : baseIndex + parent_1,
                        node_type: integer(nodeTypes[index], 0),
                        node_name: stringAt(strings, nodeNames[index]),
                        node_value_length: Buffer.byteLength(stringAt(strings, nodeValues[index])),
                        attribute_names: attributeIndexes
                            .filter(function (_value, attributeIndex) { return attributeIndex % 2 === 0; })
                            .map(function (value) { return stringAt(strings, value); }),
                    });
                }
                _c.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5: return [2 /*return*/, { total_nodes: total, nodes: nodes }];
        }
    });
}); };
var mainFilePath = function (result) { return __awaiter(void 0, void 0, void 0, function () {
    var frameTree, frame;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                frameTree = (0, CdpCaptureValues_js_1.recordValue)((0, CdpCaptureValues_js_1.requiredRecord)(result).frameTree);
                frame = (0, CdpCaptureValues_js_1.recordValue)(frameTree === null || frameTree === void 0 ? void 0 : frameTree.frame);
                return [4 /*yield*/, (0, ElectronFileScope_js_1.authorizedElectronFile)((_a = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.url)) !== null && _a !== void 0 ? _a : "")];
            case 1: return [2 /*return*/, _b.sent()];
        }
    });
}); };
var arrayValue = function (value) {
    return Array.isArray(value) ? value : [];
};
var stringAt = function (strings, value) { var _a; return (_a = strings[integer(value, -1)]) !== null && _a !== void 0 ? _a : ""; };
var integer = function (value, fallback) {
    var number = (0, CdpCaptureValues_js_1.numberValue)(value);
    return number === undefined ? fallback : Math.trunc(number);
};
var report = function (progress, completed, message) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (progress === null || progress === void 0 ? void 0 : progress.report(__assign({ phase: "browser_observation", completed: completed, total: 3, message: message }, (completed === 3 ? { terminal: true } : {}))))];
            case 1: return [2 /*return*/, _a.sent()];
        }
    });
}); };
