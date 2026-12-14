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
exports.discoverWebMcp = void 0;
var node_crypto_1 = require("node:crypto");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var canonicalDigest_js_1 = require("../domain/canonicalDigest.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var CdpCaptureCompleteness_js_1 = require("./CdpCaptureCompleteness.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var CdpCaptureDocuments_js_1 = require("./CdpCaptureDocuments.js");
var CdpOptionalCommand_js_1 = require("./CdpOptionalCommand.js");
/** Discover WebMCP registrations without evaluating or invoking page code. */
var discoverWebMcp = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var origins, limitations, completeness, frameTree, initialUrl, frames, frameUrls, tools, frameScope, removeListener, enabled, available;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                origins = new Set(context.input.allowed_origins);
                limitations = [
                    "Page-declared tool metadata is untrusted and is never registered or invoked by REA.",
                    "Discovery uses only WebMCP.enable and toolsAdded/toolsRemoved; WebMCP.invokeTool is never called.",
                ];
                completeness = new CdpCaptureCompleteness_js_1.CdpCaptureCompleteness();
                return [4 /*yield*/, context.connection.send("Page.enable", {}, context.sessionId, context.signal)];
            case 1:
                _c.sent();
                return [4 /*yield*/, context.connection.send("Page.getFrameTree", {}, context.sessionId, context.signal)];
            case 2:
                frameTree = _c.sent();
                initialUrl = (0, CdpCaptureDocuments_js_1.mainFrameUrl)(frameTree);
                if ((0, CdpCaptureValues_js_1.allowedSanitizedUrl)(initialUrl, origins) === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                frames = (0, CdpCaptureDocuments_js_1.captureFrames)(frameTree, origins, undefined, completeness).items;
                frameUrls = initialFrameScope(frameTree, frames, completeness);
                tools = new Map();
                frameScope = {
                    origins: origins,
                    frames: frameUrls,
                    tools: tools,
                    completeness: completeness,
                    transientFrames: new Set(),
                    resolvedTransientFrames: new Set(),
                };
                removeListener = context.connection.onEvent(function (event) {
                    if (event.sessionId !== context.sessionId)
                        return;
                    if (ingestFrameScopeEvent(event, frameScope))
                        return;
                    ingestWebMcpEvent({
                        event: event,
                        input: context.input,
                        frames: frameUrls,
                        tools: tools,
                        completeness: completeness,
                        transientFrames: frameScope.transientFrames,
                        resolvedTransientFrames: frameScope.resolvedTransientFrames,
                    });
                });
                return [4 /*yield*/, ((_a = context.progress) === null || _a === void 0 ? void 0 : _a.report({
                        phase: "browser_observation",
                        completed: 1,
                        total: 2,
                        message: "Enabling passive WebMCP discovery",
                    }))];
            case 3:
                _c.sent();
                _c.label = 4;
            case 4:
                _c.trys.push([4, , 10, 12]);
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(context, "WebMCP.enable", {}, limitations)];
            case 5:
                enabled = _c.sent();
                available = enabled !== undefined;
                if (!!available) return [3 /*break*/, 6];
                completeness.unavailable("webmcp_tools");
                return [3 /*break*/, 8];
            case 6: 
            // CDP sends the enable response before the required toolsAdded replay.
            return [4 /*yield*/, (0, CdpCaptureValues_js_1.delayWithCancellation)(context.input.observation_ms, "discover_webmcp_tools", context.signal)];
            case 7:
                // CDP sends the enable response before the required toolsAdded replay.
                _c.sent();
                _c.label = 8;
            case 8: return [4 /*yield*/, assertStableAuthorizedFrame(context, initialUrl, origins)];
            case 9:
                _c.sent();
                if (frameScope.transientFrames.size > 0)
                    completeness.attachLimited("webmcp_tools");
                return [2 /*return*/, buildWebMcpResult({
                        context: context,
                        frameTree: frameTree,
                        tools: tools,
                        completeness: completeness,
                        limitations: limitations,
                        available: available,
                    })];
            case 10:
                removeListener();
                return [4 /*yield*/, ((_b = context.progress) === null || _b === void 0 ? void 0 : _b.report({
                        phase: "browser_observation",
                        completed: 2,
                        total: 2,
                        message: "WebMCP discovery complete",
                        terminal: true,
                    }))];
            case 11:
                _c.sent();
                return [7 /*endfinally*/];
            case 12: return [2 /*return*/];
        }
    });
}); };
exports.discoverWebMcp = discoverWebMcp;
var initialFrameScope = function (frameTree, frames, completeness) {
    var _a;
    var scoped = new Map(frames.map(function (frame) { return [
        frame.frame_id,
        {
            url: frame.url,
            origin: frame.origin,
            parentFrameId: frame.parent_frame_id,
        },
    ]; }));
    var root = (0, CdpCaptureValues_js_1.recordValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(frameTree)) === null || _a === void 0 ? void 0 : _a.frameTree);
    if (root === undefined)
        return scoped;
    for (var _i = 0, _b = (0, CdpCaptureDocuments_js_1.walkFrameTrees)(root, function () {
        return completeness.exclude("webmcp_tools", "invalid_protocol_value");
    }); _i < _b.length; _i++) {
        var tree = _b[_i];
        var frame = (0, CdpCaptureValues_js_1.recordValue)(tree.frame);
        var frameId = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.id);
        var prior = frameId === undefined ? undefined : scoped.get(frameId);
        if (frameId !== undefined && prior !== undefined)
            scoped.set(frameId, __assign(__assign({}, prior), { loaderId: (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.loaderId) }));
    }
    return scoped;
};
var ingestFrameScopeEvent = function (event, state) {
    var params = (0, CdpCaptureValues_js_1.recordValue)(event.params);
    if (params === undefined)
        return false;
    switch (event.method) {
        case "Page.frameDetached":
            return handleFrameDetached(params, state);
        case "Page.frameNavigated":
            return handleFrameUpdate((0, CdpCaptureValues_js_1.recordValue)(params.frame), state, true);
        case "Page.navigatedWithinDocument":
            return handleFrameUpdate(params, state, false);
        default:
            return false;
    }
};
var handleFrameDetached = function (params, state) {
    var frameId = (0, CdpCaptureValues_js_1.cdpStringValue)(params.frameId);
    if (frameId === undefined) {
        state.completeness.exclude("webmcp_tools", "invalid_protocol_value");
        return true;
    }
    removeFrame(frameId, state.frames, state.tools);
    state.transientFrames.delete(frameId);
    state.resolvedTransientFrames.delete(frameId);
    return true;
};
var handleFrameUpdate = function (frame, state, documentCommitted) {
    var _a;
    if (frame === undefined) {
        state.completeness.exclude("webmcp_tools", "invalid_protocol_value");
        return true;
    }
    var frameId = (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.id)) !== null && _a !== void 0 ? _a : (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.frameId);
    if (frameId === undefined) {
        state.completeness.exclude("webmcp_tools", "invalid_protocol_value");
        return true;
    }
    var rawUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.url);
    // Chromium can briefly commit an inherited, empty document while replacing
    // a subframe. That intermediate URL says nothing about the frame's eventual
    // scope or its registered tools; wait for the next committed URL (or the
    // authoritative frame-tree re-probe at the end of discovery).
    if (isTransientFrameUrl(rawUrl)) {
        if (documentCommitted) {
            removeFrameTools(frameId, state.tools);
            state.transientFrames.add(frameId);
            state.resolvedTransientFrames.delete(frameId);
        }
        return true;
    }
    updateFrameScope(frame, frameId, state, documentCommitted);
    return true;
};
var updateFrameScope = function (frame, frameId, state, documentCommitted) {
    var _a, _b, _c;
    var url = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(frame === null || frame === void 0 ? void 0 : frame.url, state.origins);
    if (url === undefined || url.origin === null) {
        removeFrameTools(frameId, state.tools);
        state.frames.delete(frameId);
        state.completeness.exclude("webmcp_tools", "out_of_target_scope");
        return;
    }
    var previous = state.frames.get(frameId);
    var loaderId = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.loaderId);
    if (hasNewDocument(documentCommitted, previous, url.url, loaderId))
        removeFrameTools(frameId, state.tools);
    if (documentCommitted && state.transientFrames.has(frameId))
        state.resolvedTransientFrames.add(frameId);
    state.frames.set(frameId, __assign(__assign({ url: url.url, origin: url.origin }, (loaderId === undefined ? {} : { loaderId: loaderId })), { parentFrameId: ((_c = (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.parentId)) !== null && _a !== void 0 ? _a : (_b = state.frames.get(frameId)) === null || _b === void 0 ? void 0 : _b.parentFrameId) !== null && _c !== void 0 ? _c : "") ||
            null }));
};
var hasNewDocument = function (documentCommitted, previous, url, loaderId) {
    return documentCommitted &&
        previous !== undefined &&
        (previous.url !== url ||
            (loaderId !== undefined &&
                previous.loaderId !== undefined &&
                previous.loaderId !== loaderId));
};
var removeFrameTools = function (frameId, tools) {
    for (var _i = 0, tools_1 = tools; _i < tools_1.length; _i++) {
        var _a = tools_1[_i], key = _a[0], tool = _a[1];
        if (tool.frame_id === frameId)
            tools.delete(key);
    }
};
var isTransientFrameUrl = function (url) {
    return url === "" || url === "about:blank" || url === "about:srcdoc";
};
var removeFrame = function (frameId, frames, tools) {
    var pending = [frameId];
    var removed = new Set();
    while (pending.length > 0) {
        var current = pending.pop();
        if (current === undefined || removed.has(current))
            continue;
        removed.add(current);
        for (var _i = 0, frames_1 = frames; _i < frames_1.length; _i++) {
            var _a = frames_1[_i], candidate = _a[0], frame = _a[1];
            if (frame.parentFrameId === current)
                pending.push(candidate);
        }
        frames.delete(current);
    }
    for (var _b = 0, tools_2 = tools; _b < tools_2.length; _b++) {
        var _c = tools_2[_b], key = _c[0], tool = _c[1];
        if (removed.has(tool.frame_id))
            tools.delete(key);
    }
};
var assertStableAuthorizedFrame = function (context, initialUrl, origins) { return __awaiter(void 0, void 0, void 0, function () {
    var finalTree, finalUrl;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, context.connection.send("Page.getFrameTree", {}, context.sessionId, context.signal)];
            case 1:
                finalTree = _a.sent();
                finalUrl = (0, CdpCaptureDocuments_js_1.mainFrameUrl)(finalTree);
                if ((0, CdpCaptureValues_js_1.allowedSanitizedUrl)(finalUrl, origins) === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                if (finalUrl !== initialUrl)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_changed");
                return [2 /*return*/];
        }
    });
}); };
var ingestWebMcpEvent = function (options) {
    var event = options.event, input = options.input, frames = options.frames, tools = options.tools, completeness = options.completeness, transientFrames = options.transientFrames, resolvedTransientFrames = options.resolvedTransientFrames;
    if (event.method !== "WebMCP.toolsAdded" &&
        event.method !== "WebMCP.toolsRemoved")
        return;
    var params = (0, CdpCaptureValues_js_1.recordValue)(event.params);
    if (params === undefined) {
        completeness.exclude("webmcp_tools", "invalid_protocol_value");
        return;
    }
    if (event.method === "WebMCP.toolsRemoved") {
        for (var _i = 0, _a = webMcpEventTools(params.tools, completeness); _i < _a.length; _i++) {
            var removed = _a[_i];
            var name_1 = (0, CdpCaptureValues_js_1.cdpStringValue)(removed.name);
            var frameId = (0, CdpCaptureValues_js_1.cdpStringValue)(removed.frameId);
            if (name_1 === undefined || frameId === undefined) {
                completeness.exclude("webmcp_tools", "invalid_protocol_value");
                continue;
            }
            for (var _b = 0, tools_3 = tools; _b < tools_3.length; _b++) {
                var _c = tools_3[_b], key = _c[0], tool = _c[1];
                if (tool.name === name_1 && tool.frame_id === frameId)
                    tools.delete(key);
            }
        }
        return;
    }
    for (var _d = 0, _e = webMcpEventTools(params.tools, completeness); _d < _e.length; _d++) {
        var declared = _e[_d];
        var frameId = (0, CdpCaptureValues_js_1.cdpStringValue)(declared.frameId);
        if (frameId !== undefined && transientFrames.has(frameId)) {
            if (!resolvedTransientFrames.has(frameId))
                continue;
            transientFrames.delete(frameId);
            resolvedTransientFrames.delete(frameId);
        }
        var normalized = normalizeTool(declared, input, frames, completeness);
        if (normalized === undefined)
            continue;
        tools.set(normalized.tool_key, normalized);
    }
};
var webMcpEventTools = function (value, completeness) {
    if (!Array.isArray(value)) {
        completeness.exclude("webmcp_tools", "invalid_protocol_value");
        return [];
    }
    var records = [];
    for (var _i = 0, value_1 = value; _i < value_1.length; _i++) {
        var item = value_1[_i];
        var record = (0, CdpCaptureValues_js_1.recordValue)(item);
        if (record === undefined) {
            completeness.exclude("webmcp_tools", "invalid_protocol_value");
            continue;
        }
        records.push(record);
    }
    return records;
};
var normalizeTool = function (value, input, frames, completeness) {
    var _a;
    var frameId = (0, CdpCaptureValues_js_1.cdpStringValue)(value.frameId);
    var name = (0, CdpCaptureValues_js_1.cdpStringValue)(value.name);
    var frame = frameId === undefined ? undefined : frames.get(frameId);
    if (frameId === undefined || name === undefined) {
        completeness.exclude("webmcp_tools", "invalid_protocol_value");
        return undefined;
    }
    if ((frame === null || frame === void 0 ? void 0 : frame.origin) === null || frame === undefined) {
        completeness.exclude("webmcp_tools", "out_of_target_scope");
        return undefined;
    }
    var description = (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(value.description)) !== null && _a !== void 0 ? _a : "";
    var annotations = (0, CdpCaptureValues_js_1.recordValue)(value.annotations);
    var malformedAnnotations = Object.hasOwn(value, "annotations") && annotations === undefined;
    if (malformedAnnotations)
        completeness.exclude("webmcp_tools", "invalid_protocol_value");
    var annotation = function (key) {
        if (annotations === undefined || !Object.hasOwn(annotations, key))
            return null;
        var hint = annotations[key];
        if (typeof hint === "boolean")
            return hint;
        completeness.exclude("webmcp_tools", "invalid_protocol_value");
        return null;
    };
    var consequential = annotation("consequential");
    var unknownConsequential = malformedAnnotations ||
        (annotations !== undefined &&
            Object.hasOwn(annotations, "consequential") &&
            typeof annotations.consequential !== "boolean");
    var declaration = jsonValue_js_1.jsonValueSchema.safeParse(value.inputSchema);
    if (!declaration.success)
        completeness.exclude("webmcp_tools", "invalid_protocol_value");
    var schema = declaration.success ? declaration.data : null;
    return {
        tool_key: toolKey(frame.url, frameId, name),
        name: name,
        description: description,
        frame_id: frameId,
        frame_url: frame.url,
        owner_origin: frame.origin,
        declaration_kind: (0, CdpCaptureValues_js_1.numberValue)(value.backendNodeId) === undefined
            ? "imperative"
            : "declarative",
        input_schema: schema,
        input_schema_sha256: declaration.success
            ? (0, canonicalDigest_js_1.digestCanonicalValue)(schema)
            : null,
        annotations: __assign(__assign({ read_only: annotation("readOnly"), untrusted_content: annotation("untrustedContent") }, (unknownConsequential ? {} : { consequential: consequential })), { autosubmit: annotation("autosubmit") }),
        registration_source: registrationSource((0, CdpCaptureValues_js_1.recordValue)(value.stackTrace), new Set(input.allowed_origins)),
        trust: "page-declared-untrusted",
    };
};
var registrationSource = function (stack, allowedOrigins) {
    var frame = (0, CdpCaptureValues_js_1.recordsValue)(stack === null || stack === void 0 ? void 0 : stack.callFrames)[0];
    var url = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(frame === null || frame === void 0 ? void 0 : frame.url, allowedOrigins);
    return frame === undefined || url === undefined
        ? null
        : {
            url: url.url,
            line: integerOrNull(frame.lineNumber),
            column: integerOrNull(frame.columnNumber),
        };
};
var buildWebMcpResult = function (options) {
    var _a, _b, _c;
    var context = options.context, frameTree = options.frameTree, tools = options.tools, completeness = options.completeness, limitations = options.limitations, available = options.available;
    var targetUrl = (_a = (0, CdpCaptureDocuments_js_1.mainFrameUrl)(frameTree)) !== null && _a !== void 0 ? _a : context.target.url;
    var sanitized = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(targetUrl, new Set(context.input.allowed_origins));
    return {
        browser: context.discovery.version,
        target: {
            target_id: context.target.id,
            url: (_b = sanitized === null || sanitized === void 0 ? void 0 : sanitized.url) !== null && _b !== void 0 ? _b : "[unsupported-url]",
            origin: (_c = sanitized === null || sanitized === void 0 ? void 0 : sanitized.origin) !== null && _c !== void 0 ? _c : "",
        },
        status: available ? "available" : "unavailable",
        tools: {
            total: tools.size + completeness.droppedTotal,
            items: __spreadArray([], tools.values(), true).sort(function (left, right) {
                return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.tool_key, right.tool_key);
            }),
        },
        completeness: completeness.snapshot(),
        limitations: limitations,
    };
};
var toolKey = function (frameUrl, frameId, name) {
    // Registrations without a known admitted frame are excluded above, so the
    // frame ID here always distinguishes owners. Composite tuple keeps a NUL
    // inside one field from collapsing two registrations before hashing.
    return "webmcp_".concat((0, node_crypto_1.createHash)("sha256")
        .update((0, unicodeCodePointOrder_js_1.compositeKey)([frameUrl, frameId, name]))
        .digest("hex"));
};
var integerOrNull = function (value) {
    var number = (0, CdpCaptureValues_js_1.numberValue)(value);
    return number === undefined ? null : Math.max(0, Math.trunc(number));
};
