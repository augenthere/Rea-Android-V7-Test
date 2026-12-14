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
exports.captureCdpScreenshot = void 0;
var webScreenshot_js_1 = require("../domain/webScreenshot.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var CdpCaptureEventHelpers_js_1 = require("./CdpCaptureEventHelpers.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var CdpCaptureDocuments_js_1 = require("./CdpCaptureDocuments.js");
var CdpCaptureDocuments_js_2 = require("./CdpCaptureDocuments.js");
var CdpCaptureCompleteness_js_1 = require("./CdpCaptureCompleteness.js");
var webScreenshot_js_2 = require("../domain/webScreenshot.js");
var pngHeader_js_1 = require("../domain/pngHeader.js");
/** Capture the current viewport without navigation, evaluation, or page mutation. */
var captureCdpScreenshot = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var origins, before, beforeUrl, authorized, mainFrame, initialFrame, navigation, removeListener, result, after, _a, encoded, bytes, dimensions, afterUrl;
    var _b, _c, _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                origins = new Set(context.input.allowed_origins);
                return [4 /*yield*/, ((_b = context.progress) === null || _b === void 0 ? void 0 : _b.report({
                        phase: "browser_observation",
                        completed: 1,
                        total: 2,
                        message: "Authorizing current screenshot frame",
                    }))];
            case 1:
                _g.sent();
                return [4 /*yield*/, context.connection.send("Page.enable", {}, context.sessionId, context.signal)];
            case 2:
                _g.sent();
                return [4 /*yield*/, context.connection.send("Page.getFrameTree", {}, context.sessionId, context.signal)];
            case 3:
                before = _g.sent();
                beforeUrl = (0, CdpCaptureDocuments_js_1.mainFrameUrl)(before);
                authorized = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(beforeUrl, origins);
                mainFrame = (0, CdpCaptureDocuments_js_2.captureFrames)(before, origins, 1).items[0];
                if (authorized === undefined || mainFrame === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                initialFrame = (0, CdpCaptureValues_js_1.recordValue)((_d = (0, CdpCaptureValues_js_1.recordValue)((_c = (0, CdpCaptureValues_js_1.recordValue)(before)) === null || _c === void 0 ? void 0 : _c.frameTree)) === null || _d === void 0 ? void 0 : _d.frame);
                navigation = {
                    changed: false,
                    leftScope: false,
                    url: beforeUrl,
                    loaderId: (0, CdpCaptureValues_js_1.cdpStringValue)(initialFrame === null || initialFrame === void 0 ? void 0 : initialFrame.loaderId),
                };
                removeListener = context.connection.onEvent(function (event) {
                    if (event.sessionId !== context.sessionId)
                        return;
                    observeScreenshotNavigation(event, mainFrame.frame_id, origins, navigation);
                });
                _g.label = 4;
            case 4:
                _g.trys.push([4, , 7, 8]);
                _a = CdpCaptureValues_js_1.recordValue;
                return [4 /*yield*/, context.connection.send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false }, context.sessionId, context.signal)];
            case 5:
                result = _a.apply(void 0, [_g.sent()]);
                return [4 /*yield*/, context.connection.send("Page.getFrameTree", {}, context.sessionId, context.signal)];
            case 6:
                after = _g.sent();
                return [3 /*break*/, 8];
            case 7:
                removeListener();
                return [7 /*endfinally*/];
            case 8:
                encoded = (0, CdpCaptureValues_js_1.cdpStringValue)(result === null || result === void 0 ? void 0 : result.data);
                bytes = encoded === undefined ? undefined : (0, webScreenshot_js_2.decodeCanonicalBase64)(encoded);
                if (bytes === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "protocol_error");
                dimensions = (0, pngHeader_js_1.readPngHeaderDimensions)(bytes);
                if (dimensions === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "protocol_error");
                if (navigation.leftScope)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                afterUrl = (0, CdpCaptureDocuments_js_1.mainFrameUrl)(after);
                if (navigation.changed ||
                    afterUrl !== beforeUrl ||
                    (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(afterUrl, origins) === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_changed");
                return [4 /*yield*/, ((_e = context.progress) === null || _e === void 0 ? void 0 : _e.report({
                        phase: "browser_observation",
                        completed: 2,
                        total: 2,
                        message: "Screenshot capture complete",
                        terminal: true,
                    }))];
            case 9:
                _g.sent();
                return [2 /*return*/, {
                        browser: context.discovery.version,
                        target: {
                            target_id: context.target.id,
                            url: authorized.url,
                            origin: (_f = authorized.origin) !== null && _f !== void 0 ? _f : "",
                        },
                        captured_at: new Date().toISOString(),
                        viewport: dimensions,
                        artifact: (0, webScreenshot_js_1.createWebScreenshotArtifact)(bytes),
                        completeness: new CdpCaptureCompleteness_js_1.CdpCaptureCompleteness().snapshot(),
                        limitations: [
                            "The screenshot contains the visible viewport, including on-screen content.",
                            "REA does not scroll, evaluate JavaScript, or capture beyond the current viewport.",
                        ],
                    }];
        }
    });
}); };
exports.captureCdpScreenshot = captureCdpScreenshot;
var observeScreenshotNavigation = function (event, mainFrameId, origins, state) {
    if (!(0, CdpCaptureEventHelpers_js_1.isMainFrameNavigation)(event, mainFrameId))
        return;
    var params = (0, CdpCaptureValues_js_1.recordValue)(event.params);
    if (params === undefined)
        return;
    var frame = event.method === "Page.frameNavigated" ? (0, CdpCaptureValues_js_1.recordValue)(params.frame) : params;
    if (event.method === "Page.frameNavigated" &&
        state.loaderId !== undefined &&
        state.loaderId !== "" &&
        (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.loaderId) === state.loaderId &&
        (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.url) === state.url)
        return;
    state.changed = true;
    if ((0, CdpCaptureValues_js_1.allowedSanitizedUrl)(frame === null || frame === void 0 ? void 0 : frame.url, origins) === undefined)
        state.leftScope = true;
};
