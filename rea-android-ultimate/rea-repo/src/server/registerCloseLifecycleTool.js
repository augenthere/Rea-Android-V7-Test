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
exports.registerCloseLifecycleTool = void 0;
var lifecycleProgress_js_1 = require("./lifecycleProgress.js");
var result_js_1 = require("../domain/result.js");
var mcpProgress_js_1 = require("./mcpProgress.js");
var toolLogging_js_1 = require("./toolLogging.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Register provider cleanup and optional pre-close snapshot persistence. */
var registerCloseLifecycleTool = function (_a) {
    var server = _a.server, session = _a.session, logger = _a.logger, closeContract = _a.closeContract, closeProcessResources = _a.closeProcessResources;
    var closeWithResources = function (closeSession) { return __awaiter(void 0, void 0, void 0, function () {
        var _a, sessionClose, resourceClose, closed, resources;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, Promise.allSettled([
                        closeSession(),
                        closeProcessResources(),
                    ])];
                case 1:
                    _a = _b.sent(), sessionClose = _a[0], resourceClose = _a[1];
                    if (sessionClose.status === "rejected") {
                        if (resourceClose.status === "rejected")
                            logger.warn({
                                error: resourceClose.reason instanceof Error
                                    ? resourceClose.reason.message
                                    : String(resourceClose.reason),
                            }, "Process capture cleanup threw while closing the session");
                        else if (!resourceClose.value.ok)
                            logger.warn({ error: resourceClose.value.error.message }, "Process capture cleanup failed while closing the session");
                        throw sessionClose.reason;
                    }
                    if (resourceClose.status === "rejected")
                        throw resourceClose.reason;
                    closed = sessionClose.value;
                    resources = resourceClose.value;
                    if (!closed.ok) {
                        if (!resources.ok)
                            logger.warn({ error: resources.error.message }, "Process capture cleanup failed while closing the session");
                        return [2 /*return*/, closed];
                    }
                    return [2 /*return*/, resources.ok ? closed : resources];
            }
        });
    }); };
    server.registerTool(closeContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(closeContract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var progress, snapshotPath, closing_1, closed_1, closing, closed;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    progress = (0, mcpProgress_js_1.mcpProgressReporter)(context);
                    snapshotPath = input.snapshot_path;
                    if (!(snapshotPath === undefined)) return [3 /*break*/, 4];
                    closing_1 = (0, toolLogging_js_1.logToolExecution)(logger, closeContract.name, function () {
                        return closeWithResources(function () { return session.close({ progress: progress }); });
                    });
                    return [4 /*yield*/, (0, lifecycleProgress_js_1.reportLifecycleStart)(progress, closeContract.name)];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, closing_1];
                case 2:
                    closed_1 = _a.sent();
                    return [4 /*yield*/, (0, lifecycleProgress_js_1.reportLifecycleEnd)(progress, closeContract.name, closed_1.ok)];
                case 3:
                    _a.sent();
                    return [2 /*return*/, server.delivery.toCallToolResult(closed_1, closeContract)];
                case 4:
                    closing = (0, toolLogging_js_1.logToolExecution)(logger, closeContract.name, function () {
                        return closeWithResources(function () {
                            return session.closeWithSnapshot(snapshotPath, input.overwrite, {
                                progress: progress,
                            });
                        });
                    });
                    return [4 /*yield*/, (0, lifecycleProgress_js_1.reportLifecycleStart)(progress, closeContract.name, "saving snapshot; closing provider")];
                case 5:
                    _a.sent();
                    return [4 /*yield*/, closing];
                case 6:
                    closed = _a.sent();
                    return [4 /*yield*/, (0, lifecycleProgress_js_1.reportLifecycleEnd)(progress, closeContract.name, closed.ok)];
                case 7:
                    _a.sent();
                    return [2 /*return*/, server.delivery.toCallToolResult(closed.ok ? (0, result_js_1.ok)(__assign({}, closed.value)) : closed, closeContract)];
            }
        });
    }); });
};
exports.registerCloseLifecycleTool = registerCloseLifecycleTool;
