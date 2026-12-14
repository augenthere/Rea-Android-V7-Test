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
exports.delayWithCancellation = exports.sourceExcluded = exports.sourceResult = exports.allowedSanitizedUrl = exports.isHttpUrl = exports.requiredScriptSource = exports.requiredRecord = exports.scriptMetadataValues = exports.numberValue = exports.cdpStringValue = exports.recordsValue = exports.admitRecords = exports.recordValue = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var browserObservation_js_1 = require("../domain/browserObservation.js");
var webContentArtifact_js_1 = require("../domain/webContentArtifact.js");
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var recordValue = function (value) {
    return isRecord(value) ? value : undefined;
};
exports.recordValue = recordValue;
/** Preserve an omitted producer inventory as unknown rather than empty. */
var admitRecords = function (value) {
    return Array.isArray(value) ? value : undefined;
};
exports.admitRecords = admitRecords;
var recordsValue = function (value) {
    return Array.isArray(value)
        ? value.flatMap(function (item) {
            var record = (0, exports.recordValue)(item);
            return record === undefined ? [] : [record];
        })
        : [];
};
exports.recordsValue = recordsValue;
var cdpStringValue = function (value) {
    return typeof value === "string" ? value : undefined;
};
exports.cdpStringValue = cdpStringValue;
var numberValue = function (value) {
    return typeof value === "number" && Number.isFinite(value) ? value : undefined;
};
exports.numberValue = numberValue;
/** Preserve partial script declarations; omitted or invalid fields remain unknown. */
var scriptMetadataValues = function (value) {
    var _a;
    var length = (0, exports.numberValue)(value === null || value === void 0 ? void 0 : value.length);
    return {
        hash: (_a = (0, exports.cdpStringValue)(value === null || value === void 0 ? void 0 : value.hash)) !== null && _a !== void 0 ? _a : null,
        length: length !== undefined && Number.isSafeInteger(length) && length >= 0
            ? length
            : null,
        isModule: typeof (value === null || value === void 0 ? void 0 : value.isModule) === "boolean" ? value.isModule : null,
    };
};
exports.scriptMetadataValues = scriptMetadataValues;
var requiredRecord = function (value) {
    var record = (0, exports.recordValue)(value);
    if (record === undefined)
        throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "protocol_error");
    return record;
};
exports.requiredRecord = requiredRecord;
/** Require producer source text; an absent source is distinct from an empty script. */
var requiredScriptSource = function (value, operation) {
    var _a;
    var source = (0, exports.cdpStringValue)((_a = (0, exports.recordValue)(value)) === null || _a === void 0 ? void 0 : _a.scriptSource);
    if (source === undefined)
        throw new browserObservationError_js_1.BrowserObservationError(operation, "protocol_error", {
            detail: "Debugger.getScriptSource returned malformed source text: scriptSource must be a string.",
        });
    return source;
};
exports.requiredScriptSource = requiredScriptSource;
var isHttpUrl = function (value) {
    if (value === undefined)
        return false;
    try {
        var protocol = new URL(value).protocol;
        return protocol === "http:" || protocol === "https:";
    }
    catch (cause) {
        // Non-URL input is not an HTTP URL.
        void cause;
        return false;
    }
};
exports.isHttpUrl = isHttpUrl;
var allowedSanitizedUrl = function (value, allowedOrigins) {
    var text = (0, exports.cdpStringValue)(value);
    if (text === undefined)
        return undefined;
    var sanitized = (0, browserObservation_js_1.sanitizeBrowserUrl)(text);
    return sanitized.origin !== null && allowedOrigins.has(sanitized.origin)
        ? sanitized
        : undefined;
};
exports.allowedSanitizedUrl = allowedSanitizedUrl;
var sourceResult = function (source) { return ({
    included: true,
    artifact: (0, webContentArtifact_js_1.createWebTextArtifact)(source, "text/javascript"),
}); };
exports.sourceResult = sourceResult;
var sourceExcluded = function (reason) { return ({ included: false, reason: reason }); };
exports.sourceExcluded = sourceExcluded;
var delayWithCancellation = function (durationMs, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var maximumTimerDelay, remaining, _loop_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                maximumTimerDelay = 2147483647;
                remaining = durationMs;
                _loop_1 = function () {
                    var delay;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
                                delay = Math.min(remaining, maximumTimerDelay);
                                return [4 /*yield*/, new Promise(function (resolve, reject) {
                                        var timer = setTimeout(function () {
                                            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
                                            resolve();
                                        }, delay);
                                        var onAbort = function () {
                                            clearTimeout(timer);
                                            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
                                            reject(new analysisErrorCore_js_1.AnalysisCancelledError(operation));
                                        };
                                        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
                                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                                            onAbort();
                                    })];
                            case 1:
                                _b.sent();
                                remaining -= delay;
                                return [2 /*return*/];
                        }
                    });
                };
                _a.label = 1;
            case 1:
                if (!(remaining > 0)) return [3 /*break*/, 3];
                return [5 /*yield**/, _loop_1()];
            case 2:
                _a.sent();
                return [3 /*break*/, 1];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.delayWithCancellation = delayWithCancellation;
