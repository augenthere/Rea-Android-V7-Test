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
exports.captureNetworkBody = exports.captureNetworkHeaders = void 0;
var node_crypto_1 = require("node:crypto");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var PlaywrightExecutionBoundary_js_1 = require("../PlaywrightExecutionBoundary.js");
var credentialHeaders = new Set([
    "authorization",
    "proxy-authorization",
    "cookie",
    "set-cookie",
]);
var errorMessage = function (cause, secrets, maxMetadataAllocationBytes) {
    var message = cause instanceof Error && cause.message !== ""
        ? cause.message
        : "Network read failed";
    return secrets.redactionAllocationCost(message.length) <=
        maxMetadataAllocationBytes
        ? secrets.redact(message)
        : "Network read failed; diagnostic exceeds the allocation budget.";
};
/** Read actual producer headers without flattening duplicates or exposing credentials. */
var captureNetworkHeaders = function (source, secrets, options) { return __awaiter(void 0, void 0, void 0, function () {
    var headers, cost, _i, headers_1, _a, name_1, value, cause_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return source.headersArray(); }, options.timeoutMs, options.signal)];
            case 1:
                headers = _b.sent();
                cost = 0;
                for (_i = 0, headers_1 = headers; _i < headers_1.length; _i++) {
                    _a = headers_1[_i], name_1 = _a.name, value = _a.value;
                    cost += secrets.redactionAllocationCost(name_1.length + value.length) + 128;
                    if (cost > options.maxHeaderAllocationBytes)
                        return [2 /*return*/, {
                                state: "unavailable",
                                message: "Headers exceed the ".concat(String(options.maxHeaderAllocationBytes), "-byte allocation budget."),
                            }];
                }
                return [2 /*return*/, {
                        state: "captured",
                        items: headers.map(function (_a) {
                            var name = _a.name, value = _a.value;
                            var safeName = secrets.redact(name);
                            var credential = credentialHeaders.has(name.toLowerCase());
                            var safeValue = credential
                                ? null
                                : secrets.redactBytes(Buffer.from(value)).toString("utf8");
                            return {
                                name: safeName,
                                value: safeValue,
                                redacted: credential || safeName !== name || safeValue !== value,
                            };
                        }),
                    }];
            case 2:
                cause_1 = _b.sent();
                return [2 /*return*/, {
                        state: "unavailable",
                        message: errorMessage(cause_1, secrets, options.maxMetadataAllocationBytes),
                    }];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.captureNetworkHeaders = captureNetworkHeaders;
/** Retain bytes returned by Playwright's body API, after declared-secret redaction. */
var captureNetworkBody = function (read, phase, source, secrets, options, preflight) { return __awaiter(void 0, void 0, void 0, function () {
    var observed, maxBodyBytes, bodyAllocationCost, base64AllocationCost, maxBodyAllocationBytes, observedBodyAllocationBytes, contentType, admission, retained, cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(read, options.timeoutMs, options.signal)];
            case 1:
                observed = _a.sent();
                if (observed === null)
                    return [2 /*return*/, { state: "not_exposed" }];
                maxBodyBytes = options.maxBodyBytes;
                if (observed.length > maxBodyBytes)
                    return [2 /*return*/, {
                            state: "unavailable",
                            reason: "body-size-limit",
                            message: "Playwright materialized the body before its ".concat(String(maxBodyBytes), "-byte retained-body budget was checked."),
                            limit_bytes: maxBodyBytes,
                            observed_bytes: observed.length,
                        }];
                bodyAllocationCost = secrets.redactionAllocationCost(observed.length);
                base64AllocationCost = Math.ceil(observed.length / 3) * 4 * 8 + 2;
                maxBodyAllocationBytes = options.maxBodyAllocationBytes;
                observedBodyAllocationBytes = Math.max(bodyAllocationCost, base64AllocationCost);
                if (observedBodyAllocationBytes > maxBodyAllocationBytes)
                    return [2 /*return*/, {
                            state: "unavailable",
                            reason: "body-allocation-limit",
                            message: "Body redaction exceeds the selected network body allocation budget.",
                            limit_allocation_bytes: maxBodyAllocationBytes,
                            observed_allocation_bytes: observedBodyAllocationBytes,
                        }];
                contentType = source.headers()["content-type"];
                if (contentType !== undefined &&
                    secrets.redactionAllocationCost(contentType.length) >
                        options.maxHeaderAllocationBytes)
                    return [2 /*return*/, {
                            state: "unavailable",
                            reason: "body-allocation-limit",
                            message: "Content type exceeds the selected network header allocation budget.",
                            limit_allocation_bytes: options.maxHeaderAllocationBytes,
                            observed_allocation_bytes: secrets.redactionAllocationCost(contentType.length),
                        }];
                admission = preflight === null || preflight === void 0 ? void 0 : preflight({
                    observedBytes: observed.length,
                    allocationBytes: observedBodyAllocationBytes,
                    mediaType: contentType,
                });
                if ((admission === null || admission === void 0 ? void 0 : admission.status) === "omitted")
                    return [2 /*return*/, { state: "omitted", reason: admission.reason }];
                retained = secrets.redactBytes(observed);
                return [2 /*return*/, {
                        state: "captured",
                        representation: phase === "request"
                            ? "browser-exposed-request-bytes"
                            : "playwright-response-body-bytes",
                        encoding: "base64",
                        content: retained.toString("base64"),
                        bytes: retained.length,
                        sha256: (0, node_crypto_1.createHash)("sha256").update(retained).digest("hex"),
                        media_type: contentType === undefined
                            ? null
                            : secrets.redactBytes(Buffer.from(contentType)).toString("utf8"),
                        redacted: !retained.equals(observed),
                    }];
            case 2:
                cause_2 = _a.sent();
                return [2 /*return*/, {
                        state: "unavailable",
                        reason: cause_2 instanceof analysisErrorCore_js_1.AnalysisCancelledError
                            ? "cancelled"
                            : cause_2 instanceof analysisErrorCore_js_1.AnalysisTimeoutError
                                ? "body-read-timeout"
                                : "body-read-failed",
                        message: errorMessage(cause_2, secrets, options.maxMetadataAllocationBytes),
                    }];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.captureNetworkBody = captureNetworkBody;
