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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaywrightScenarioNetwork = void 0;
var PlaywrightNetworkContent_js_1 = require("./PlaywrightNetworkContent.js");
/** Captures correlated network phases and drains selected content before browser cleanup. */
var PlaywrightScenarioNetwork = /** @class */ (function () {
    function PlaywrightScenarioNetwork(options) {
        var _a;
        this.options = options;
        this.transactions = new Map();
        this.omittedRequests = new WeakSet();
        this.omittedPhases = new WeakMap();
        this.totalTransactions = 0;
        this.omittedTransactionCount = 0;
        this.firstOmittedTransaction = 0;
        this.lastOmittedTransaction = 0;
        /** One request and one response-content job at most per admitted transaction. */
        this.pending = [];
        this.queuedReads = [];
        this.gaps = new Set();
        this.accepting = true;
        this.activeReads = 0;
        this.limits = options.limits;
        this.readOptions = __assign({ timeoutMs: (_a = options.readTimeoutMs) !== null && _a !== void 0 ? _a : 5000, maxBodyBytes: this.limits.max_network_body_bytes, maxBodyAllocationBytes: this.limits.max_network_body_allocation_bytes, maxHeaderAllocationBytes: this.limits.max_network_header_allocation_bytes, maxMetadataAllocationBytes: this.limits.max_network_metadata_allocation_bytes }, (options.signal === undefined ? {} : { signal: options.signal }));
    }
    /** Observe a request start, retaining the producer's redirect relationship when known. */
    PlaywrightScenarioNetwork.prototype.request = function (request) {
        var _this = this;
        if (!this.accepting)
            return;
        var transaction = this.transaction(request);
        if (transaction === undefined) {
            this.omitOmittedTransactionPhase(request, "request");
            if (this.options.selection.request_body ||
                this.options.selection.header_values)
                this.omitOmittedTransactionContent(request, "request");
            return;
        }
        if (transaction.requestObserved)
            return;
        if (!this.admitMetadata(transaction, "request", request))
            return;
        transaction.requestObserved = true;
        var admission = this.options.emit(__assign(__assign({}, this.metadata(request, transaction)), { kind: "request", status: null, failure: null }));
        if (admission.status === "omitted") {
            this.options.omitNetwork(transaction.id, "request", admission.reason);
            return;
        }
        var sequence = admission.sequence;
        if (this.options.selection.request_body ||
            this.options.selection.header_values)
            this.collect(transaction, sequence, "request", request, function (headers) {
                return _this.options.selection.request_body
                    ? (0, PlaywrightNetworkContent_js_1.captureNetworkBody)(function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                        return [2 /*return*/, request.postDataBuffer()];
                    }); }); }, "request", request, _this.options.secrets, _this.readOptions, function (body) {
                        return _this.options.admitContentBody({
                            transactionId: transaction.id,
                            sourceEventSequence: sequence,
                            phase: "request",
                            headers: headers,
                            observedBytes: body.observedBytes,
                            allocationBytes: body.allocationBytes,
                            mediaType: body.mediaType,
                        });
                    })
                    : Promise.resolve({ state: "not_requested" });
            }, this.options.selection.header_values);
    };
    /** Observe response metadata without starting a potentially unfinished body read. */
    PlaywrightScenarioNetwork.prototype.response = function (response) {
        if (!this.accepting)
            return;
        var request = response.request();
        var transaction = this.transaction(request);
        if (transaction === undefined) {
            this.omitOmittedTransactionPhase(request, "response");
            this.observeOmittedTransactionPhase(request, "response");
            return;
        }
        if (!this.admitMetadata(transaction, "response", request, undefined, [], [{ source: response, url: response.url() }]))
            return;
        var admission = this.options.emit(__assign(__assign({}, this.metadata(request, transaction)), { kind: "response", url: this.options.secrets.sanitizeUrl(response.url()), status: response.status(), header_names: this.headerNames(response), failure: null }));
        if (admission.status === "omitted") {
            this.options.omitNetwork(transaction.id, "response", admission.reason);
            return;
        }
        var sequence = admission.sequence;
        transaction.response = { source: response, sequence: sequence };
    };
    /** Record completion and read selected content through the response API. */
    PlaywrightScenarioNetwork.prototype.finished = function (request) {
        if (!this.accepting)
            return;
        var transaction = this.transaction(request);
        if (transaction === undefined) {
            this.omitOmittedTransactionPhase(request, "request-finished");
            var observed = this.omittedPhases.get(request);
            if ((observed === null || observed === void 0 ? void 0 : observed.has("response")) &&
                (this.options.selection.response_body ||
                    this.options.selection.header_values))
                this.omitOmittedTransactionContent(request, "response");
            return;
        }
        if (!this.admitMetadata(transaction, "request-finished", request))
            return;
        transaction.terminal = "finished";
        var admission = this.options.emit(__assign(__assign({}, this.metadata(request, transaction)), { kind: "request-finished", status: null, failure: null }));
        if (admission.status === "omitted") {
            this.options.omitNetwork(transaction.id, "request-finished", admission.reason);
            transaction.responseScheduled = true;
            return;
        }
        this.responseContent(transaction);
    };
    /** Preserve request failure separately from missing or unreadable response content. */
    PlaywrightScenarioNetwork.prototype.failed = function (request) {
        var _a;
        if (!this.accepting)
            return;
        var transaction = this.transaction(request);
        if (transaction === undefined) {
            this.omitOmittedTransactionPhase(request, "request-failed");
            return;
        }
        transaction.terminal = "failed";
        var failure = ((_a = request.failure()) === null || _a === void 0 ? void 0 : _a.errorText) || "Unknown request failure";
        if (!this.admitMetadata(transaction, "request-failed", request, undefined, [
            failure,
        ]))
            return;
        var message = this.options.secrets.redact(failure);
        var admission = this.options.emit(__assign(__assign({}, this.metadata(request, transaction)), { kind: "request-failed", status: null, failure: message }));
        if (admission.status === "omitted") {
            this.options.omitNetwork(transaction.id, "request-failed", admission.reason);
            transaction.responseScheduled = true;
            return;
        }
        this.responseContent(transaction, {
            state: "unavailable",
            reason: "request-failed",
            message: message,
        });
    };
    /** Stop observing, mark unfinished transactions, and drain admitted content reads. */
    PlaywrightScenarioNetwork.prototype.finish = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, _b, request, transaction, admission;
            var _c, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        if (!!this.accepting) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.settlePendingReads()];
                    case 1:
                        _e.sent();
                        return [2 /*return*/];
                    case 2:
                        this.accepting = false;
                        for (_i = 0, _a = this.transactions; _i < _a.length; _i++) {
                            _b = _a[_i], request = _b[0], transaction = _b[1];
                            if (transaction.terminal === undefined) {
                                if (!this.admitMetadata(transaction, "request-unfinished", request))
                                    continue;
                                this.gaps.add("Some network requests had not completed when capture ended; later activity is unknown.");
                                admission = this.options.emit(__assign(__assign({}, this.metadata(request, transaction)), { kind: "request-unfinished", status: null, failure: null, reason: ((_c = this.options.signal) === null || _c === void 0 ? void 0 : _c.aborted) === true
                                        ? "cancelled"
                                        : "capture-ended" }));
                                if (admission.status === "omitted") {
                                    this.options.omitNetwork(transaction.id, "request-unfinished", admission.reason);
                                    transaction.responseScheduled = true;
                                    continue;
                                }
                                this.responseContent(transaction, {
                                    state: "unavailable",
                                    reason: ((_d = this.options.signal) === null || _d === void 0 ? void 0 : _d.aborted) === true
                                        ? "cancelled"
                                        : "response-unfinished",
                                    message: "The response had not finished at the capture cutoff; no body read or refetch was attempted.",
                                });
                            }
                        }
                        return [4 /*yield*/, this.settlePendingReads()];
                    case 3:
                        _e.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioNetwork.prototype.settlePendingReads = function () {
        return __awaiter(this, void 0, void 0, function () {
            var results, failed;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.allSettled(this.pending)];
                    case 1:
                        results = _a.sent();
                        failed = results.find(function (result) { return result.status === "rejected"; });
                        if (failed !== undefined)
                            throw failed.reason;
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Missing selected content contributes to aggregate completeness. */
    PlaywrightScenarioNetwork.prototype.limitations = function () {
        return __spreadArray([], this.gaps, true);
    };
    PlaywrightScenarioNetwork.prototype.omittedTransactionRange = function () {
        return this.omittedTransactionCount === 0
            ? null
            : {
                first_transaction_id: "request-".concat(String(this.firstOmittedTransaction)),
                last_transaction_id: "request-".concat(String(this.lastOmittedTransaction)),
                count: this.omittedTransactionCount,
                reason: "max-network-transactions",
            };
    };
    PlaywrightScenarioNetwork.prototype.transaction = function (request) {
        var _a;
        var known = this.transactions.get(request);
        if (known !== undefined)
            return known;
        if (this.omittedRequests.has(request))
            return undefined;
        this.totalTransactions += 1;
        var id = "request-".concat(String(this.totalTransactions));
        if (this.transactions.size >= this.limits.max_network_transactions) {
            this.omittedRequests.add(request);
            if (this.omittedTransactionCount === 0)
                this.firstOmittedTransaction = this.totalTransactions;
            this.lastOmittedTransaction = this.totalTransactions;
            this.omittedTransactionCount += 1;
            this.gaps.add("Network collection reached its ".concat(String(this.limits.max_network_transactions), "-transaction resource budget; omitted transaction IDs are listed in events.omissions.network_transaction_range."));
            return undefined;
        }
        var predecessor = request.redirectedFrom();
        var predecessorTransaction = predecessor === null ? undefined : this.transactions.get(predecessor);
        var transaction = {
            id: id,
            redirectedFrom: (_a = predecessorTransaction === null || predecessorTransaction === void 0 ? void 0 : predecessorTransaction.id) !== null && _a !== void 0 ? _a : null,
            redirectedFromState: predecessor === null
                ? "root"
                : predecessorTransaction === undefined
                    ? "unknown"
                    : undefined,
            responseScheduled: false,
            requestObserved: false,
        };
        this.transactions.set(request, transaction);
        return transaction;
    };
    PlaywrightScenarioNetwork.prototype.admitProducerStrings = function (transaction, kind, values) {
        var admission = this.options.admitText(kind, values);
        if (admission.status === "retained")
            return true;
        this.options.omitNetwork(transaction.id, kind, admission.reason);
        this.gaps.add("Network ".concat(kind, " metadata was omitted for ").concat(transaction.id, " because ").concat(admission.reason, " was reached; network coverage is incomplete."));
        return false;
    };
    PlaywrightScenarioNetwork.prototype.omitOmittedTransactionPhase = function (request, kind) {
        if (!this.omittedRequests.has(request))
            return;
        if (!this.observeOmittedTransactionPhase(request, kind))
            return;
        this.options.omitEvent(kind, "max-network-transactions");
    };
    PlaywrightScenarioNetwork.prototype.observeOmittedTransactionPhase = function (request, phase) {
        var observed = this.omittedPhases.get(request);
        if (observed === undefined) {
            observed = new Set();
            this.omittedPhases.set(request, observed);
        }
        if (observed.has(phase))
            return false;
        observed.add(phase);
        return true;
    };
    PlaywrightScenarioNetwork.prototype.omitOmittedTransactionContent = function (request, phase) {
        if (!this.omittedRequests.has(request))
            return;
        if (!this.observeOmittedTransactionPhase(request, "network-content:".concat(phase)))
            return;
        this.options.omitEvent("network-content", "max-network-transactions");
    };
    PlaywrightScenarioNetwork.prototype.admitMetadata = function (transaction, kind, source, url, additionalStrings, additionalSources) {
        if (additionalStrings === void 0) { additionalStrings = []; }
        if (additionalSources === void 0) { additionalSources = []; }
        return this.admitProducerStrings(transaction, kind, this.metadataStrings(source, url, additionalStrings, additionalSources));
    };
    PlaywrightScenarioNetwork.prototype.metadataStrings = function (source, url, additionalStrings, additionalSources) {
        var _i, additionalSources_1, extra;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [5 /*yield**/, __values(this.retainedMetadataStrings(source, source.headers(), url))];
                case 1:
                    _a.sent();
                    return [5 /*yield**/, __values(additionalStrings)];
                case 2:
                    _a.sent();
                    _i = 0, additionalSources_1 = additionalSources;
                    _a.label = 3;
                case 3:
                    if (!(_i < additionalSources_1.length)) return [3 /*break*/, 6];
                    extra = additionalSources_1[_i];
                    return [5 /*yield**/, __values(this.retainedMetadataStrings(extra.source, extra.source.headers(), extra.url))];
                case 4:
                    _a.sent();
                    _a.label = 5;
                case 5:
                    _i++;
                    return [3 /*break*/, 3];
                case 6: return [2 /*return*/];
            }
        });
    };
    PlaywrightScenarioNetwork.prototype.retainedMetadataStrings = function (source, headers, url) {
        var _a, _b, _c, _i, name_1, request;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (!(url !== undefined)) return [3 /*break*/, 2];
                    return [4 /*yield*/, url];
                case 1:
                    _d.sent();
                    _d.label = 2;
                case 2:
                    _a = headers;
                    _b = [];
                    for (_c in _a)
                        _b.push(_c);
                    _i = 0;
                    _d.label = 3;
                case 3:
                    if (!(_i < _b.length)) return [3 /*break*/, 7];
                    _c = _b[_i];
                    if (!(_c in _a)) return [3 /*break*/, 6];
                    name_1 = _c;
                    if (!Object.hasOwn(headers, name_1))
                        return [3 /*break*/, 6];
                    return [4 /*yield*/, name_1];
                case 4:
                    _d.sent();
                    if (!this.options.selection.header_values) return [3 /*break*/, 6];
                    return [4 /*yield*/, headers[name_1]];
                case 5:
                    _d.sent();
                    _d.label = 6;
                case 6:
                    _i++;
                    return [3 /*break*/, 3];
                case 7:
                    if (!("method" in source)) return [3 /*break*/, 11];
                    request = source;
                    return [4 /*yield*/, request.method()];
                case 8:
                    _d.sent();
                    return [4 /*yield*/, request.url()];
                case 9:
                    _d.sent();
                    return [4 /*yield*/, request.resourceType()];
                case 10:
                    _d.sent();
                    _d.label = 11;
                case 11: return [2 /*return*/];
            }
        });
    };
    PlaywrightScenarioNetwork.prototype.headerNames = function (source) {
        var _this = this;
        return Object.keys(source.headers())
            .map(function (name) { return _this.options.secrets.redact(name); })
            .sort();
    };
    PlaywrightScenarioNetwork.prototype.metadata = function (request, transaction) {
        return __assign(__assign({ transaction_id: transaction.id, redirected_from_transaction_id: transaction.redirectedFrom }, (transaction.redirectedFromState === undefined
            ? {}
            : {
                redirected_from_transaction_state: transaction.redirectedFromState,
            })), { method: this.options.secrets.redact(request.method()), url: this.options.secrets.sanitizeUrl(request.url()), resource_type: this.options.secrets.redact(request.resourceType()), header_names: this.headerNames(request) });
    };
    PlaywrightScenarioNetwork.prototype.responseContent = function (transaction, unavailable) {
        var _this = this;
        var response = transaction.response;
        if (response === undefined ||
            transaction.responseScheduled ||
            (!this.options.selection.response_body &&
                !this.options.selection.header_values))
            return;
        transaction.responseScheduled = true;
        this.collect(transaction, response.sequence, "response", response.source, function (headers) {
            return _this.options.selection.response_body
                ? unavailable === undefined
                    ? (0, PlaywrightNetworkContent_js_1.captureNetworkBody)(function () { return response.source.body(); }, "response", response.source, _this.options.secrets, _this.readOptions, function (body) {
                        return _this.options.admitContentBody({
                            transactionId: transaction.id,
                            sourceEventSequence: response.sequence,
                            phase: "response",
                            headers: headers,
                            observedBytes: body.observedBytes,
                            allocationBytes: body.allocationBytes,
                            mediaType: body.mediaType,
                        });
                    })
                    : Promise.resolve(unavailable)
                : Promise.resolve({ state: "not_requested" });
        }, this.options.selection.header_values);
    };
    PlaywrightScenarioNetwork.prototype.collect = function (transaction, sequence, phase, source, body, includeHeaders) {
        var _this = this;
        var collect = function () { return __awaiter(_this, void 0, void 0, function () {
            var retainedHeaders, _a, retainedBody, admission;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!includeHeaders) return [3 /*break*/, 2];
                        return [4 /*yield*/, (0, PlaywrightNetworkContent_js_1.captureNetworkHeaders)(source, this.options.secrets, this.readOptions)];
                    case 1:
                        _a = _b.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        _a = { state: "not_requested" };
                        _b.label = 3;
                    case 3:
                        retainedHeaders = _a;
                        return [4 /*yield*/, body(retainedHeaders)];
                    case 4:
                        retainedBody = _b.sent();
                        if (retainedBody.state === "omitted") {
                            this.options.omitNetwork(transaction.id, "network-content", retainedBody.reason);
                            return [2 /*return*/];
                        }
                        if (retainedHeaders.state === "unavailable" ||
                            retainedBody.state === "unavailable" ||
                            retainedBody.state === "not_exposed")
                            this.gaps.add("Some selected network content was unavailable; per-transaction content states retain the reason.");
                        admission = this.options.emit({
                            kind: "network-content",
                            transaction_id: transaction.id,
                            source_event_sequence: sequence,
                            phase: phase,
                            headers: retainedHeaders,
                            body: retainedBody,
                        });
                        if (admission.status === "omitted")
                            this.options.omitNetwork(transaction.id, "network-content", admission.reason);
                        return [2 /*return*/];
                }
            });
        }); };
        this.pending.push(new Promise(function (resolve, reject) {
            _this.queuedReads.push({ run: collect, resolve: resolve, reject: reject });
            _this.pumpContentReads();
        }));
    };
    PlaywrightScenarioNetwork.prototype.pumpContentReads = function () {
        var _this = this;
        while (this.activeReads < 16 && this.queuedReads.length > 0) {
            var job = this.queuedReads.shift();
            if (job === undefined)
                return;
            this.activeReads += 1;
            void job
                .run()
                .then(job.resolve, job.reject)
                .finally(function () {
                _this.activeReads -= 1;
                _this.pumpContentReads();
            });
        }
    };
    return PlaywrightScenarioNetwork;
}());
exports.PlaywrightScenarioNetwork = PlaywrightScenarioNetwork;
