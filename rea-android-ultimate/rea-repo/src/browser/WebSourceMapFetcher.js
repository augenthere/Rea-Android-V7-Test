"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.isFetchRedirectStatus = exports.fetchWebSourceMaps = void 0;
var t = require("@babel/types");
var DecodedSourceMap_js_1 = require("../javascript/sourceMaps/DecodedSourceMap.js");
var browserObservation_js_1 = require("../domain/browserObservation.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var webBundleAnalyzerAst_js_1 = require("../domain/webBundleAnalyzerAst.js");
var javascriptSemanticAnalysis_js_1 = require("../domain/javascript/javascriptSemanticAnalysis.js");
var javascriptSemanticTraversal_js_1 = require("../domain/javascript/javascriptSemanticTraversal.js");
var javascriptSourceParser_js_1 = require("../domain/javascript/javascriptSourceParser.js");
var javascriptModuleDeclaration_js_1 = require("../domain/javascript/javascriptModuleDeclaration.js");
var javascriptStaticAnalysisHelpers_js_1 = require("../domain/javascript/javascriptStaticAnalysisHelpers.js");
var webBundleAnalysis_js_1 = require("../domain/webBundleAnalysis.js");
var webContentArtifact_js_1 = require("../domain/webContentArtifact.js");
var safeJson_js_1 = require("../domain/safeJson.js");
var sourceMapEnvelope_js_1 = require("../domain/sourceMapEnvelope.js");
var javascriptSourceMapPaths_js_1 = require("../domain/javascript/javascriptSourceMapPaths.js");
var jsonSerialization_js_1 = require("../domain/jsonSerialization.js");
var SourceMapFormat_js_1 = require("../javascript/sourceMaps/SourceMapFormat.js");
var webSourceLocation_js_1 = require("../domain/webSourceLocation.js");
// Source maps are normally fetched as a small part of a larger inspection.
// Bound a stalled server to 30 seconds and bound raw map input retained for
// parsing to 64 MiB per inspection. Both limits apply at the network boundary;
// hitting either produces an explicit fetch_failed item, never truncated data.
var SOURCE_MAP_FETCH_TIMEOUT_MS = 30000;
var SOURCE_MAP_RESPONSE_BYTES = 64 * 1024 * 1024;
var SOURCE_MAP_OUTPUT_BYTES = webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.outputBytes;
var SOURCE_MAP_FAILURE_LIMITATION_RESERVE = 512;
var SOURCE_MAP_COLLECTION_ENVELOPE_RESERVE = 1024;
/** Fetch and validate approved source maps without browser credentials. */
var fetchWebSourceMaps = function (requests_1, input_1, signal_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([requests_1, input_1, signal_1], args_1, true), void 0, function (requests, input, signal, host) {
        var items, operationController, timeout, abortFromCaller, operationSignal, deadlineAt, budget, limitation, _a, requests_2, request, reservation, expandedBytesBeforeItem, item, failureBytes, cause_1;
        var _b, _c, _d;
        if (host === void 0) { host = { fetch: globalThis.fetch }; }
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    throwIfAborted(signal);
                    if (requests.length === 0)
                        return [2 /*return*/, webBundleAnalysis_js_1.webSourceMapsSchema.parse({
                                status: "not_requested",
                                requested: 0,
                                processed: 0,
                                items: [],
                            })];
                    items = [];
                    operationController = new AbortController();
                    timeout = setTimeout(function () { return operationController.abort(new SourceMapDeadlineError()); }, (_b = host.timeoutMs) !== null && _b !== void 0 ? _b : SOURCE_MAP_FETCH_TIMEOUT_MS);
                    abortFromCaller = function () { return operationController.abort(signal === null || signal === void 0 ? void 0 : signal.reason); };
                    signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", abortFromCaller, { once: true });
                    operationSignal = operationController.signal;
                    deadlineAt = performance.now() + ((_c = host.timeoutMs) !== null && _c !== void 0 ? _c : SOURCE_MAP_FETCH_TIMEOUT_MS);
                    budget = {
                        retainedBytes: 0,
                        deadlineAt: deadlineAt,
                        decodedRecords: {
                            records: 0,
                            expandedBytes: SOURCE_MAP_COLLECTION_ENVELOPE_RESERVE,
                            resolvedSourceBytes: 0,
                        },
                    };
                    _e.label = 1;
                case 1:
                    _e.trys.push([1, 6, 7, 8]);
                    _a = 0, requests_2 = requests;
                    _e.label = 2;
                case 2:
                    if (!(_a < requests_2.length)) return [3 /*break*/, 5];
                    request = requests_2[_a];
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        throw signal.reason;
                    reservation = sourceMapFailureReservation(request) + 1;
                    if (reservation >
                        SOURCE_MAP_OUTPUT_BYTES - budget.decodedRecords.expandedBytes) {
                        limitation = sourceMapOutputLimitation(requests.length - items.length);
                        return [3 /*break*/, 5];
                    }
                    expandedBytesBeforeItem = budget.decodedRecords.expandedBytes;
                    budget.decodedRecords.expandedBytes += reservation;
                    if (operationSignal.aborted || performance.now() >= deadlineAt) {
                        items.push(emptySourceMapItem(request, "fetch_failed", "Source-map fetching exceeded its operation deadline."));
                        return [3 /*break*/, 4];
                    }
                    return [4 /*yield*/, fetchOne(request, input, operationSignal, host, budget)];
                case 3:
                    item = _e.sent();
                    if (item.artifact === null) {
                        failureBytes = sourceMapFailureReservation(request, (_d = item.effective_url) !== null && _d !== void 0 ? _d : null, item.limitation, item.status) + 1;
                        if (failureBytes > SOURCE_MAP_OUTPUT_BYTES - expandedBytesBeforeItem) {
                            limitation = sourceMapOutputLimitation(requests.length - items.length);
                            return [3 /*break*/, 5];
                        }
                        budget.decodedRecords.expandedBytes =
                            expandedBytesBeforeItem + failureBytes;
                    }
                    items.push(item);
                    _e.label = 4;
                case 4:
                    _a++;
                    return [3 /*break*/, 2];
                case 5: return [3 /*break*/, 8];
                case 6:
                    cause_1 = _e.sent();
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        throw cause_1;
                    if (cause_1 instanceof SourceMapFormat_js_1.SourceMapFormatFailure && cause_1.reason === "limit")
                        limitation = sourceMapOutputLimitation(requests.length - items.length);
                    else
                        throw cause_1;
                    return [3 /*break*/, 8];
                case 7:
                    clearTimeout(timeout);
                    signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", abortFromCaller);
                    return [7 /*endfinally*/];
                case 8:
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        throw signal.reason;
                    return [2 /*return*/, webBundleAnalysis_js_1.webSourceMapsSchema.parse(__assign({ status: sourceMapsStatus(items, limitation !== undefined), requested: requests.length, processed: items.length, items: items }, (limitation === undefined ? {} : { limitation: limitation })))];
            }
        });
    });
};
exports.fetchWebSourceMaps = fetchWebSourceMaps;
var throwIfAborted = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw signal.reason;
};
var sourceMapOutputLimitation = function (unprocessed) {
    return "source-map output budget could not retain results for ".concat(String(unprocessed), " requested map").concat(unprocessed === 1 ? "" : "s", ". their results are unknown.");
};
var sourceMapsStatus = function (items, omitted) {
    var retained = items.filter(function (_a) {
        var status = _a.status;
        return status === "included" || status === "partial";
    }).length;
    if (items.length === 0 || retained === 0)
        return "unavailable";
    if (omitted)
        return "partial";
    return retained === items.length &&
        !items.some(function (_a) {
            var status = _a.status;
            return status === "partial";
        })
        ? "included"
        : "partial";
};
var SourceMapDeadlineError = /** @class */ (function (_super) {
    __extends(SourceMapDeadlineError, _super);
    function SourceMapDeadlineError() {
        var _this = _super.call(this, "Source-map fetching exceeded its operation deadline.") || this;
        _this.name = "SourceMapDeadlineError";
        return _this;
    }
    return SourceMapDeadlineError;
}(Error));
var SourceMapSizeLimitError = /** @class */ (function (_super) {
    __extends(SourceMapSizeLimitError, _super);
    function SourceMapSizeLimitError() {
        var _this = _super.call(this, "Source-map response exceeded the retained-byte budget.") || this;
        _this.name = "SourceMapSizeLimitError";
        return _this;
    }
    return SourceMapSizeLimitError;
}(Error));
var SourceMapEncodingError = /** @class */ (function (_super) {
    __extends(SourceMapEncodingError, _super);
    function SourceMapEncodingError() {
        var _this = _super.call(this, "Source-map response is not valid UTF-8.") || this;
        _this.name = "SourceMapEncodingError";
        return _this;
    }
    return SourceMapEncodingError;
}(Error));
var SourceMapRedirectLocationError = /** @class */ (function (_super) {
    __extends(SourceMapRedirectLocationError, _super);
    function SourceMapRedirectLocationError(url, location) {
        var _this = _super.call(this, "Source-map redirect from ".concat(JSON.stringify(url), " supplied an invalid Location URL: ").concat(JSON.stringify(location), ".")) || this;
        _this.name = "SourceMapRedirectLocationError";
        return _this;
    }
    return SourceMapRedirectLocationError;
}(Error));
var fetchOne = function (request, input, signal, host, budget) { return __awaiter(void 0, void 0, void 0, function () {
    var effectiveUrl, fetched, response, fetchedUrl, cause_2, cleanupCause_1, _a, _b, cause_3;
    var _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                if (!approvedUrl(request.fetchUrl, input.allowed_origins))
                    return [2 /*return*/, emptySourceMapItem(request, "policy_filtered", "Declared source-map URL is outside the approved exact origins.")];
                effectiveUrl = null;
                _f.label = 1;
            case 1:
                _f.trys.push([1, 13, , 14]);
                return [4 /*yield*/, fetchFollowingApprovedRedirects(request.fetchUrl, input.allowed_origins, signal, host, function (url) {
                        effectiveUrl = url;
                    })];
            case 2:
                fetched = _f.sent();
                if (fetched === undefined)
                    return [2 /*return*/, emptySourceMapItem(request, "policy_filtered", "A source-map redirect left the approved exact origins.", effectiveUrl)];
                response = fetched.response, fetchedUrl = fetched.fetchedUrl;
                _f.label = 3;
            case 3:
                _f.trys.push([3, 4, , 9]);
                // Admit the resolution identity before reading or retaining its body.
                consumeExpandedBytes(budget.decodedRecords, jsonBytes(fetchedUrl) - 4);
                return [3 /*break*/, 9];
            case 4:
                cause_2 = _f.sent();
                _f.label = 5;
            case 5:
                _f.trys.push([5, 7, , 8]);
                return [4 /*yield*/, ((_c = response.body) === null || _c === void 0 ? void 0 : _c.cancel())];
            case 6:
                _f.sent();
                return [3 /*break*/, 8];
            case 7:
                cleanupCause_1 = _f.sent();
                if (cause_2 instanceof SourceMapFormat_js_1.SourceMapFormatFailure && cause_2.reason === "limit")
                    throw sourceMapOutputError(cause_2, {
                        cause: new AggregateError([cause_2, cleanupCause_1], "Source-map response cleanup failed after its output exceeded capacity."),
                        cleanup: {
                            reason: "Source-map response cancellation failed after its output exceeded capacity.",
                            resources: ["source-map-response"],
                        },
                    });
                throw cause_2;
            case 8: throw cause_2;
            case 9:
                if (!!response.ok) return [3 /*break*/, 11];
                return [4 /*yield*/, ((_d = response.body) === null || _d === void 0 ? void 0 : _d.cancel())];
            case 10:
                _f.sent();
                return [2 /*return*/, emptySourceMapItem(request, "fetch_failed", "Source-map server returned HTTP ".concat(String(response.status), "."), fetchedUrl)];
            case 11:
                checkOperation(undefined, signal, budget.deadlineAt);
                _a = normalizeSourceMap;
                _b = [request];
                return [4 /*yield*/, readBoundedText(response, budget, (_e = host.maxResponseBytes) !== null && _e !== void 0 ? _e : SOURCE_MAP_RESPONSE_BYTES, signal)];
            case 12: return [2 /*return*/, _a.apply(void 0, _b.concat([_f.sent(), fetchedUrl,
                    {
                        signal: signal,
                        deadlineAt: budget.deadlineAt,
                        budget: budget.decodedRecords,
                    }]))];
            case 13:
                cause_3 = _f.sent();
                if (cause_3 instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
                    throw cause_3;
                if (cause_3 instanceof SourceMapFormat_js_1.SourceMapFormatFailure && cause_3.reason === "limit")
                    throw cause_3;
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true &&
                    !(signal.reason instanceof SourceMapDeadlineError))
                    throw cause_3;
                if (cause_3 instanceof SourceMapEncodingError)
                    return [2 /*return*/, emptySourceMapItem(request, "invalid", cause_3.message, effectiveUrl)];
                return [2 /*return*/, emptySourceMapItem(request, "fetch_failed", cause_3 instanceof SourceMapRedirectLocationError ||
                        cause_3 instanceof SourceMapSizeLimitError ||
                        cause_3 instanceof SourceMapDeadlineError
                        ? cause_3.message
                        : "Source-map fetch or validation failed.", effectiveUrl)];
            case 14: return [2 /*return*/];
        }
    });
}); };
/**
 * Fetch redirect statuses per WHATWG Fetch (redirect status list:
 * 301, 302, 303, 307, 308). Single owner for redirect decisions.
 * 300/304/305/306 carry `Location` without being redirects — following
 * them would replace the observed failure with an unrelated map.
 * See https://fetch.spec.whatwg.org/#redirect-status
 */
var isFetchRedirectStatus = function (status) {
    return status === 301 ||
        status === 302 ||
        status === 303 ||
        status === 307 ||
        status === 308;
};
exports.isFetchRedirectStatus = isFetchRedirectStatus;
var fetchFollowingApprovedRedirects = function (initialUrl, allowedOrigins, signal, host, observeResponse) { return __awaiter(void 0, void 0, void 0, function () {
    var current, visited, response, location_1;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                current = initialUrl;
                visited = new Set();
                _c.label = 1;
            case 1:
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw signal.reason;
                if (!approvedUrl(current, allowedOrigins))
                    return [2 /*return*/, undefined];
                if (visited.has(current))
                    throw new Error("source_map_redirect_loop");
                visited.add(current);
                return [4 /*yield*/, promiseWithAbort(host.fetch(current, __assign({ method: "GET", headers: {
                            Accept: "application/json, application/source-map+json;q=0.9",
                        }, redirect: "manual", credentials: "omit", referrerPolicy: "no-referrer" }, (signal === undefined ? {} : { signal: signal }))), signal)];
            case 2:
                response = _c.sent();
                observeResponse(current);
                if (!(signal !== undefined && signalIsAborted(signal))) return [3 /*break*/, 4];
                return [4 /*yield*/, ((_a = response.body) === null || _a === void 0 ? void 0 : _a.cancel(signal.reason).catch(function () { return undefined; }))];
            case 3:
                _c.sent();
                throw signal.reason;
            case 4:
                // `Location` is a redirect target only for Fetch redirect statuses.
                // Other 3xx responses retain their own HTTP failure (strict identity:
                // never replace the observed failure with an unrelated map).
                if (!(0, exports.isFetchRedirectStatus)(response.status))
                    return [2 /*return*/, { response: response, fetchedUrl: current }];
                location_1 = response.headers.get("location");
                if (location_1 === null)
                    return [2 /*return*/, { response: response, fetchedUrl: current }];
                return [4 /*yield*/, ((_b = response.body) === null || _b === void 0 ? void 0 : _b.cancel())];
            case 5:
                _c.sent();
                try {
                    current = new URL(location_1, current).href;
                }
                catch (_d) {
                    throw new SourceMapRedirectLocationError(current, location_1);
                }
                _c.label = 6;
            case 6: return [3 /*break*/, 1];
            case 7: return [2 /*return*/];
        }
    });
}); };
var readBoundedText = function (response, budget, maxBytes, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var reader, chunks, bytes, _a, done, value, nextBytes, joined, offset, _i, chunks_1, chunk;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if (response.body === null)
                    return [2 /*return*/, ""];
                reader = response.body.getReader();
                chunks = [];
                bytes = 0;
                _c.label = 1;
            case 1:
                _c.trys.push([1, , 8, 9]);
                _c.label = 2;
            case 2:
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw signal.reason;
                return [4 /*yield*/, readWithAbort(reader, signal)];
            case 3:
                _a = _c.sent(), done = _a.done, value = _a.value;
                if (done)
                    return [3 /*break*/, 7];
                nextBytes = (_b = value === null || value === void 0 ? void 0 : value.byteLength) !== null && _b !== void 0 ? _b : 0;
                if (!(budget.retainedBytes + bytes + nextBytes > maxBytes)) return [3 /*break*/, 5];
                return [4 /*yield*/, reader.cancel(new SourceMapSizeLimitError())];
            case 4:
                _c.sent();
                throw new SourceMapSizeLimitError();
            case 5:
                if (value !== undefined)
                    chunks.push(value);
                bytes += nextBytes;
                _c.label = 6;
            case 6: return [3 /*break*/, 2];
            case 7: return [3 /*break*/, 9];
            case 8:
                // Aborting cancels the reader in readWithAbort. It owns the pending read
                // until that cancellation settles, so releasing the lock here can throw.
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) !== true)
                    reader.releaseLock();
                return [7 /*endfinally*/];
            case 9:
                budget.retainedBytes += bytes;
                joined = new Uint8Array(bytes);
                offset = 0;
                for (_i = 0, chunks_1 = chunks; _i < chunks_1.length; _i++) {
                    chunk = chunks_1[_i];
                    joined.set(chunk, offset);
                    offset += chunk.byteLength;
                }
                try {
                    return [2 /*return*/, new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(joined)];
                }
                catch (_d) {
                    throw new SourceMapEncodingError();
                }
                return [2 /*return*/];
        }
    });
}); };
var readWithAbort = function (reader, signal) {
    if (signal === undefined)
        return reader.read();
    if (signal.aborted)
        return Promise.reject(signal.reason);
    return new Promise(function (resolve, reject) {
        var settled = false;
        var cleanup = function () { return signal.removeEventListener("abort", abort); };
        var abort = function () {
            if (settled)
                return;
            settled = true;
            cleanup();
            void reader.cancel(signal.reason).catch(function () { return undefined; });
            reject(signal.reason);
        };
        signal.addEventListener("abort", abort, { once: true });
        void reader.read().then(function (value) {
            if (settled)
                return;
            settled = true;
            cleanup();
            resolve(value);
        }, function (cause) {
            if (settled)
                return;
            settled = true;
            cleanup();
            void reader.cancel(cause).catch(function () { return undefined; });
            reject(cause);
        });
    });
};
var signalIsAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
var promiseWithAbort = function (promise, signal) {
    if (signal === undefined)
        return promise;
    if (signal.aborted)
        return Promise.reject(signal.reason);
    return new Promise(function (resolve, reject) {
        var settled = false;
        var cleanup = function () { return signal.removeEventListener("abort", abort); };
        var abort = function () {
            if (settled)
                return;
            settled = true;
            cleanup();
            reject(signal.reason);
        };
        signal.addEventListener("abort", abort, { once: true });
        void promise.then(function (response) {
            var _a;
            if (settled || signal.aborted) {
                void ((_a = response.body) === null || _a === void 0 ? void 0 : _a.cancel(signal.reason).catch(function () { return undefined; }));
                if (!settled) {
                    settled = true;
                    cleanup();
                    reject(signal.reason);
                }
                return;
            }
            settled = true;
            cleanup();
            resolve(response);
        }, function (cause) {
            if (settled)
                return;
            settled = true;
            cleanup();
            reject(cause);
        });
    });
};
var normalizeSourceMap = function (request, text, fetchedUrl, context) {
    var _a, _b, _c, _d, _e, _f;
    var parsedJson = (0, safeJson_js_1.safeParseJson)((0, sourceMapEnvelope_js_1.sourceMapJsonText)(text));
    if (!parsedJson.ok)
        return emptySourceMapItem(request, "invalid", "Source-map JSON is not a version 3 map.", fetchedUrl);
    var retainedBytesBeforeMap = context.budget.expandedBytes;
    try {
        var check = function () {
            return checkOperation(undefined, context.signal, context.deadlineAt);
        };
        var inspected = (0, SourceMapFormat_js_1.inspectSourceMapValue)(parsedJson.value, {
            profile: "browser-collection",
            budget: context.budget,
            check: check,
        });
        context.budget.expandedBytes =
            retainedBytesBeforeMap -
                SOURCE_MAP_FAILURE_ENVELOPE_BYTES +
                SOURCE_MAP_SUCCESS_ENVELOPE_BYTES;
        consumeExpandedBytes(context.budget, jsonBytes(text) +
            artifactMetadataBytes("application/source-map+json", text) -
            4);
        var sourcesByRaw = new Map();
        var resolvedByRoot = new Map();
        preflightResolvedSourceBytes(inspected.leaves, fetchedUrl, context.budget, resolvedByRoot, sourcesByRaw, check);
        check();
        var decoded = (0, DecodedSourceMap_js_1.decodeValidatedSourceMapLeaves)(inspected.leaves, fetchedUrl, check);
        var sourceJsonBytes = new Map();
        var nameJsonBytes = new Map();
        var originalSources = [];
        var declarationIndex = 0;
        for (var _i = 0, decoded_1 = decoded; _i < decoded_1.length; _i++) {
            var _g = decoded_1[_i], leaf = _g.leaf, resolvedSources = _g.resolvedSources;
            for (var _h = 0, _j = leaf.map.sources.entries(); _h < _j.length; _h++) {
                var _k = _j[_h], index = _k[0], rawSource = _k[1];
                if ((index & 255) === 0)
                    check();
                var resolved = rawSource === null ? null : ((_a = resolvedSources[index]) !== null && _a !== void 0 ? _a : null);
                var sanitized = resolved === null ? null : cachedSanitized(sourcesByRaw, resolved);
                var content = (_c = (_b = leaf.map.sourcesContent) === null || _b === void 0 ? void 0 : _b[index]) !== null && _c !== void 0 ? _c : null;
                consumeExpandedBytes(context.budget, (sanitized === null
                    ? 4
                    : cachedJsonBytes(sourceJsonBytes, sanitized)) +
                    sourceEntryOverheadBytes(index, declarationIndex) +
                    (originalSources.length === 0 ? 0 : 1) +
                    (content === null
                        ? 0
                        : jsonBytes(content) +
                            artifactMetadataBytes(sourceMediaType(rawSource), content) -
                            4));
                originalSources.push({
                    source_index: index,
                    declaration_index: declarationIndex++,
                    source: sanitized,
                    artifact: content === null
                        ? null
                        : (0, webContentArtifact_js_1.createWebTextArtifact)(content, sourceMediaType(rawSource)),
                });
            }
        }
        var mappings = [];
        declarationIndex = 0;
        for (var _l = 0, decoded_2 = decoded; _l < decoded_2.length; _l++) {
            var _m = decoded_2[_l], leaf = _m.leaf, rows = _m.rows, resolvedSources = _m.resolvedSources;
            var declarationBase = declarationIndex;
            declarationIndex += leaf.map.sources.length;
            for (var _o = 0, _p = rows.entries(); _o < _p.length; _o++) {
                var _q = _p[_o], line = _q[0], row = _q[1];
                if ((line & 255) === 0)
                    check();
                for (var _r = 0, row_1 = row; _r < row_1.length; _r++) {
                    var segment = row_1[_r];
                    if (!(0, DecodedSourceMap_js_1.isBeforeSourceMapLeafStop)(leaf, line, segment[0]))
                        continue;
                    if (segment.length === 1)
                        continue;
                    var rawSource = leaf.map.sources[segment[1]];
                    if (rawSource === undefined)
                        continue;
                    var resolved = rawSource === null ? null : ((_d = resolvedSources[segment[1]]) !== null && _d !== void 0 ? _d : null);
                    var source = resolved === null ? null : cachedSanitized(sourcesByRaw, resolved);
                    var name_1 = segment.length === 5 ? ((_e = leaf.map.names[segment[4]]) !== null && _e !== void 0 ? _e : null) : null;
                    var generatedLine = leaf.offset.line + line + 1;
                    var generatedColumn = segment[0] + (line === 0 ? leaf.offset.column : 0);
                    consumeExpandedBytes(context.budget, (source === null ? 4 : cachedJsonBytes(sourceJsonBytes, source)) +
                        (name_1 === null ? 4 : cachedJsonBytes(nameJsonBytes, name_1)) +
                        mappingRowBytes(segment[1], declarationBase + segment[1], generatedLine, generatedColumn, segment[2] + 1, segment[3]) +
                        (mappings.length === 0 ? 0 : 1));
                    mappings.push({
                        source_index: segment[1],
                        declaration_index: declarationBase + segment[1],
                        generated_line: generatedLine,
                        generated_column: generatedColumn,
                        source: source,
                        original_line: segment[2] + 1,
                        original_column: segment[3],
                        name: name_1,
                    });
                }
            }
        }
        var modules = originalModuleEdges(originalSources, check, function (edge) {
            return consumeExpandedBytes(context.budget, Buffer.byteLength(JSON.stringify(edge)) + 1);
        });
        check();
        if (modules.incomplete.length > 0)
            consumeExpandedBytes(context.budget, jsonBytes("Module edges are incomplete: ".concat(modules.incomplete.length, " of ").concat(originalSources.filter(function (_a) {
                var artifact = _a.artifact;
                return artifact !== null;
            }).length, " original sources could not be parsed in full (").concat(modules.incomplete.join(", "), ").")) - 4);
        var parsed = __assign(__assign({}, sourceMapContext(request, fetchedUrl)), { artifact: (0, webContentArtifact_js_1.createWebTextArtifact)(text, "application/source-map+json"), original_sources: originalSources, original_module_edges: modules.edges, mappings: mappings });
        check();
        return modules.incomplete.length === 0
            ? __assign(__assign({}, parsed), { status: "included", limitation: null }) : __assign(__assign({}, parsed), { status: "partial", limitation: "Module edges are incomplete: ".concat(modules.incomplete.length, " of ").concat(originalSources.filter(function (_a) {
                var artifact = _a.artifact;
                return artifact !== null;
            }).length, " original sources could not be parsed in full (").concat(modules.incomplete.join(", "), ").") });
    }
    catch (cause) {
        // Failed maps publish no artifact or mapping rows. Release their output
        // reservation while keeping cumulative fetch and decoder-work accounting.
        context.budget.expandedBytes = retainedBytesBeforeMap;
        if (cause instanceof SourceMapFormat_js_1.SourceMapFormatFailure && cause.reason === "limit")
            return emptySourceMapItem(request, "fetch_failed", cause.message, fetchedUrl);
        if (((_f = context.signal) === null || _f === void 0 ? void 0 : _f.aborted) === true ||
            cause instanceof SourceMapDeadlineError)
            throw cause;
        return emptySourceMapItem(request, "invalid", "Source-map JSON mappings could not be decoded safely.", fetchedUrl);
    }
};
var originalModuleEdges = function (sources, check, beforeEdge) {
    var edges = [];
    var seen = new Set();
    var incomplete = [];
    var _loop_1 = function (source) {
        check();
        if (source.artifact === null)
            return "continue";
        var sourceName = source.source;
        if (sourceName === null) {
            incomplete.push("unnamed source at declaration ".concat(String(source.declaration_index)));
            return "continue";
        }
        var parsed = (0, javascriptSourceParser_js_1.parseJavaScriptSource)(source.artifact.text, sourceParserPath(sourceName));
        check();
        if (parsed === null) {
            incomplete.push(sourceName);
            return "continue";
        }
        // A recovered program still yields the imports it did parse, but nodes
        // after an unrecoverable point are missing, so the edges are a subset.
        if (parsed.errors.length > 0)
            incomplete.push(sourceName);
        var unboundRequires;
        (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(parsed, {
            enter: function (node) {
                var _a;
                check();
                var dependency = originalDependency(node);
                if (dependency === null)
                    return;
                var kind = dependency.kind, specifier = dependency.specifier, requireCallee = dependency.requireCallee;
                if (requireCallee !== undefined) {
                    unboundRequires !== null && unboundRequires !== void 0 ? unboundRequires : (unboundRequires = new Set((0, javascriptSemanticAnalysis_js_1.analyzeParsedJavaScriptReferences)(parsed, "require")
                        .filter(function (_a) {
                        var role = _a.role, resolution = _a.resolution;
                        return role === "read" && resolution === "unbound";
                    })
                        .map(function (_a) {
                        var location = _a.location;
                        return "".concat(String(location.start.line), ":").concat(String(location.start.column));
                    })));
                    var location_2 = (_a = requireCallee.loc) === null || _a === void 0 ? void 0 : _a.start;
                    if (location_2 === undefined ||
                        !unboundRequires.has("".concat(String(location_2.line), ":").concat(String(location_2.column))))
                        return;
                }
                var key = "".concat(sourceName, "\0").concat(kind, "\0").concat(specifier);
                if (seen.has(key))
                    return;
                seen.add(key);
                var edge = {
                    from_source: sourceName,
                    kind: kind,
                    specifier: specifier,
                    resolved_source: resolveOriginalSource(specifier, sourceName),
                };
                beforeEdge(edge);
                edges.push(edge);
            },
        });
    };
    for (var _i = 0, sources_1 = sources; _i < sources_1.length; _i++) {
        var source = sources_1[_i];
        _loop_1(source);
    }
    return { edges: edges, incomplete: incomplete };
};
/** Select parser semantics from the source URL path, excluding query/fragment. */
var sourceParserPath = function (source) {
    try {
        return new URL(source).pathname;
    }
    catch (cause) {
        // Unresolved source identities can still carry a useful relative path.
        void cause;
        return source;
    }
};
var checkOperation = function (callerSignal, operationSignal, deadlineAt) {
    if ((callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted) === true)
        throw callerSignal.reason;
    if ((operationSignal === null || operationSignal === void 0 ? void 0 : operationSignal.aborted) === true)
        throw operationSignal.reason;
    if (performance.now() >= deadlineAt)
        throw new SourceMapDeadlineError();
};
var approvedUrl = function (value, allowedOrigins) {
    try {
        var parsed = new URL(value);
        return ((parsed.protocol === "http:" || parsed.protocol === "https:") &&
            parsed.username === "" &&
            parsed.password === "" &&
            allowedOrigins.includes(parsed.origin));
    }
    catch (cause) {
        // Non-URL input is not an approved source-map URL.
        void cause;
        return false;
    }
};
var sourceMapContext = function (request, effectiveUrl) {
    if (effectiveUrl === void 0) { effectiveUrl = null; }
    return ({
        script_key: request.scriptKey,
        declared_url: request.declaredUrl,
        effective_url: effectiveUrl,
    });
};
var emptySourceMapItem = function (request, status, limitation, effectiveUrl) {
    if (effectiveUrl === void 0) { effectiveUrl = null; }
    return (__assign(__assign({}, sourceMapContext(request, effectiveUrl)), { status: status, artifact: null, original_sources: [], original_module_edges: [], mappings: [], limitation: limitation }));
};
var sanitizeSource = function (value) {
    try {
        return (0, browserObservation_js_1.sanitizeBrowserUrl)(new URL(value).href).url;
    }
    catch (cause) {
        // Non-URL sources are preserved verbatim.
        void cause;
        return value;
    }
};
var preflightResolvedSourceBytes = function (leaves, mapUrl, budget, resolvedByRoot, sanitizedByResolved, check) {
    var _a, _b;
    var estimate = budget.expandedBytes;
    var resolvedBytes = budget.resolvedSourceBytes;
    for (var _i = 0, leaves_1 = leaves; _i < leaves_1.length; _i++) {
        var map = leaves_1[_i].map;
        var sourcesForRoot = resolvedByRoot.get((_a = map.sourceRoot) !== null && _a !== void 0 ? _a : null);
        if (sourcesForRoot === undefined) {
            sourcesForRoot = new Map();
            resolvedByRoot.set((_b = map.sourceRoot) !== null && _b !== void 0 ? _b : null, sourcesForRoot);
        }
        for (var _c = 0, _d = map.sources; _c < _d.length; _c++) {
            var source = _d[_c];
            check();
            if (source === null)
                continue;
            var sourceKey = source;
            var resolved = sourcesForRoot.get(sourceKey);
            if (resolved === undefined)
                resolved = (0, javascriptSourceMapPaths_js_1.resolveJavaScriptSourceMapUrl)(source, map.sourceRoot, mapUrl);
            var bytes = Buffer.byteLength(resolved, "utf8");
            if (bytes > SOURCE_MAP_RESPONSE_BYTES - resolvedBytes)
                throw resolvedSourceLimitFailure();
            resolvedBytes += bytes;
            sourcesForRoot.set(sourceKey, resolved);
            var sanitized = cachedSanitized(sanitizedByResolved, resolved);
            estimate += jsonBytes(sanitized);
            if (estimate > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.outputBytes)
                throw expandedOutputFailure();
        }
    }
    budget.resolvedSourceBytes = resolvedBytes;
};
var consumeExpandedBytes = function (budget, bytes) {
    if (bytes > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.outputBytes - budget.expandedBytes)
        throw expandedOutputFailure();
    budget.expandedBytes += bytes;
};
var expandedOutputFailure = function () {
    return new SourceMapFormat_js_1.SourceMapFormatFailure("limit", "Expanded source-map evidence exceeds the ".concat(webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.outputBytes / (1024 * 1024), " MiB public representation budget."));
};
var sourceMapOutputError = function (cause, options) {
    return new analysisErrorCore_js_1.AnalysisResourceConstraintError("analyze_web_bundle", "transport", cause.message, { maximum_source_map_output_bytes: SOURCE_MAP_OUTPUT_BYTES }, __assign({ cause: cause }, options));
};
var resolvedSourceLimitFailure = function () {
    return new SourceMapFormat_js_1.SourceMapFormatFailure("limit", "Resolved source-map identities exceed the ".concat(SOURCE_MAP_RESPONSE_BYTES / (1024 * 1024), " MiB decoder representation budget."));
};
var jsonBytes = function (value) {
    var bytes = 0;
    for (var _i = 0, _a = (0, jsonSerialization_js_1.jsonParts)(value); _i < _a.length; _i++) {
        var part = _a[_i];
        bytes += Buffer.byteLength(part, "utf8");
    }
    return bytes;
};
var artifactMetadataBytes = function (mediaType, text) {
    return Buffer.byteLength(JSON.stringify({
        sha256: "0".repeat(64),
        bytes: Buffer.byteLength(text),
        media_type: mediaType,
        charset: "utf-8",
        text: "",
    })) - 2;
};
// Price invariant envelopes once using the producer's representation. Dynamic
// identities keep their own charges when the map's envelope changes.
var EMPTY_SOURCE_MAP_FAILURE = emptySourceMapItem({ scriptKey: "", declaredUrl: "", fetchUrl: "" }, "fetch_failed", "x".repeat(SOURCE_MAP_FAILURE_LIMITATION_RESERVE));
var SOURCE_MAP_FAILURE_ENVELOPE_BYTES = Buffer.byteLength(JSON.stringify(EMPTY_SOURCE_MAP_FAILURE)) - 4;
var SOURCE_MAP_SUCCESS_ENVELOPE_BYTES = Buffer.byteLength(JSON.stringify(__assign(__assign({}, EMPTY_SOURCE_MAP_FAILURE), { status: "included", limitation: null }))) - 4;
var sourceMapFailureReservation = function (request, effectiveUrl, limitation, status) {
    if (effectiveUrl === void 0) { effectiveUrl = null; }
    if (status === void 0) { status = "fetch_failed"; }
    return SOURCE_MAP_FAILURE_ENVELOPE_BYTES +
        jsonBytes(request.declaredUrl) +
        jsonBytes(request.scriptKey) +
        (effectiveUrl === null ? 0 : jsonBytes(effectiveUrl) - 4) +
        Math.max(0, (limitation === undefined ? 0 : jsonBytes(limitation)) -
            SOURCE_MAP_FAILURE_LIMITATION_RESERVE -
            2) +
        jsonBytes(status) -
        jsonBytes("fetch_failed");
};
var sourceEntryOverheadBytes = function (sourceIndex, declarationIndex) {
    return Buffer.byteLength("{\"source_index\":".concat(String(sourceIndex), ",\"declaration_index\":").concat(String(declarationIndex), ",\"source\":,\"artifact\":null}"));
};
var cachedJsonBytes = function (cache, value) {
    var cached = cache.get(value);
    if (cached !== undefined)
        return cached;
    var bytes = jsonBytes(value);
    cache.set(value, bytes);
    return bytes;
};
var cachedSanitized = function (cache, value) {
    var cached = cache.get(value);
    if (cached !== undefined)
        return cached;
    var sanitized = sanitizeSource(value);
    cache.set(value, sanitized);
    return sanitized;
};
var mappingRowBytes = function (sourceIndex, declarationIndex, generatedLine, generatedColumn, originalLine, originalColumn) {
    return Buffer.byteLength("{\"source_index\":".concat(String(sourceIndex), ",\"declaration_index\":").concat(String(declarationIndex), ",\"generated_line\":").concat(String(generatedLine), ",\"generated_column\":").concat(String(generatedColumn), ",\"source\":,\"original_line\":").concat(String(originalLine), ",\"original_column\":").concat(String(originalColumn), ",\"name\":}"));
};
var resolveOriginalSource = function (specifier, base) {
    if (!(0, webBundleAnalyzerAst_js_1.isUrlLikeModuleSpecifier)(specifier))
        return null;
    try {
        return sanitizeSource(new URL(specifier, base).href);
    }
    catch (cause) {
        // Unresolvable source specifiers are represented by null.
        void cause;
        return null;
    }
};
var sourceMediaType = function (source) {
    return (source === null || source === void 0 ? void 0 : source.endsWith(".ts")) ||
        (source === null || source === void 0 ? void 0 : source.endsWith(".tsx")) ||
        (source === null || source === void 0 ? void 0 : source.endsWith(".mts")) ||
        (source === null || source === void 0 ? void 0 : source.endsWith(".cts"))
        ? "text/typescript"
        : "text/javascript";
};
var originalDependency = function (node) {
    if (t.isImportDeclaration(node) ||
        t.isExportAllDeclaration(node) ||
        t.isExportNamedDeclaration(node))
        return node.source === null ||
            node.source === undefined ||
            (t.isImportDeclaration(node)
                ? (0, javascriptModuleDeclaration_js_1.isTypeOnlyImportDeclaration)(node)
                : (0, javascriptModuleDeclaration_js_1.isTypeOnlyExportDeclaration)(node))
            ? null
            : { kind: "static_import", specifier: node.source.value };
    if (t.isImportExpression(node)) {
        var specifier = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(node.source);
        return specifier === undefined
            ? null
            : { kind: "dynamic_import", specifier: specifier };
    }
    if ((t.isCallExpression(node) || t.isOptionalCallExpression(node)) &&
        t.isIdentifier(node.callee, { name: "require" })) {
        var specifier = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(node.arguments[0]);
        return specifier === undefined
            ? null
            : { kind: "require", specifier: specifier, requireCallee: node.callee };
    }
    // `import x = require("m")` is only legal at module top level and always
    // refers to the host loader, so it needs no unbound-`require` check. An
    // entity-name alias or an erased `import type` declares no dependency.
    if (t.isTSImportEqualsDeclaration(node)) {
        var specifier = (0, javascriptModuleDeclaration_js_1.semanticImportEqualsSpecifier)(node);
        return specifier === null ? null : { kind: "require", specifier: specifier };
    }
    return null;
};
