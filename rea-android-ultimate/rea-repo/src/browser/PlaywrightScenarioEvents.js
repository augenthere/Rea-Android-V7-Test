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
exports.PlaywrightScenarioEvents = void 0;
var browserScenarioCaptureValues_js_1 = require("../domain/browserScenarioCaptureValues.js");
var browserScenarioCaptureLimits_js_1 = require("../domain/browserScenarioCaptureLimits.js");
var PlaywrightScenarioNetwork_js_1 = require("./network/PlaywrightScenarioNetwork.js");
// Conservative allocation accounting includes UTF-16 storage and worst-case
// JSON escaping. Check before schema cloning; never serialize to measure.
var MAX_LISTENER_OWNERS = 2048;
var allocationCost = function (value, remaining) {
    if (typeof value === "string")
        return value.length * 8 + 2;
    if (value === null || typeof value !== "object")
        return 32;
    var cost = 2;
    for (var key in value) {
        if (!Object.hasOwn(value, key))
            continue;
        var item = value[key];
        cost += key.length * 8 + 4 + allocationCost(item, remaining - cost);
        if (cost > remaining)
            break;
    }
    return cost;
};
/** Arrival-ordered Playwright event capture with current-step attribution. */
var PlaywrightScenarioEvents = /** @class */ (function () {
    function PlaywrightScenarioEvents(options) {
        var _this = this;
        var _a, _b, _c, _d;
        this.items = [];
        this.retainedCost = 0;
        this.dropped = 0;
        this.omittedKinds = new Map();
        this.omittedNetwork = new Map();
        this.stepIndex = 0;
        this.sequence = 0;
        this.pages = new WeakSet();
        this.incompleteFamilies = new Set();
        this.stopListeners = new Map();
        this.sealed = false;
        var network = (_a = options.network) !== null && _a !== void 0 ? _a : {
            request_body: false,
            response_body: false,
            header_values: false,
        };
        this.enabled = new Set(options.enabled);
        if (network.request_body || network.response_body || network.header_values)
            this.enabled = new Set(__spreadArray(__spreadArray([], this.enabled, true), ["network"], false));
        this.secrets = options.secrets;
        this.limits = (_b = options.limits) !== null && _b !== void 0 ? _b : browserScenarioCaptureLimits_js_1.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS;
        this.ownsContext = options.ownsContext === true;
        this.pages.add(options.page);
        if (this.ownsContext && this.enabled.size > 0) {
            var context_1 = (_c = options.context) !== null && _c !== void 0 ? _c : options.page.context();
            var onPage_1 = function (page) { return _this.popup(page); };
            context_1.on("page", onPage_1);
            this.retainListener(context_1, function () { return context_1.off("page", onPage_1); });
        }
        if (this.enabled.has("network")) {
            var context_2 = (_d = options.context) !== null && _d !== void 0 ? _d : options.page.context();
            var collector_1 = new PlaywrightScenarioNetwork_js_1.PlaywrightScenarioNetwork(__assign({ selection: network, limits: this.limits, secrets: options.secrets, emit: function (event) { return _this.push(event); }, admitText: function (kind, values) { return _this.admitProducerText(kind, values, true); }, admitContentBody: function (input) { return _this.admitContentBody(input); }, omitNetwork: function (id, kind, reason) { return _this.omitNetwork(id, kind, reason); }, omitEvent: function (kind, reason) { return _this.omitEvent(kind, reason); } }, (options.signal === undefined ? {} : { signal: options.signal })));
            this.network = collector_1;
            var inScope_1 = function (request) {
                if (_this.ownsContext)
                    return true;
                try {
                    return _this.pages.has(request.frame().page());
                }
                catch (cause) {
                    // Initial popup navigations can lack a frame. Never guess ownership
                    // from a URL in a shared context; connect captures are attach-limited.
                    void cause;
                    return false;
                }
            };
            var onRequest_1 = function (request) {
                if (inScope_1(request))
                    collector_1.request(request);
            };
            var onResponse_1 = function (response) {
                if (inScope_1(response.request()))
                    collector_1.response(response);
            };
            var onFailed_1 = function (request) {
                if (inScope_1(request))
                    collector_1.failed(request);
            };
            var onFinished_1 = function (request) {
                if (inScope_1(request))
                    collector_1.finished(request);
            };
            context_2.on("request", onRequest_1);
            context_2.on("response", onResponse_1);
            context_2.on("requestfailed", onFailed_1);
            context_2.on("requestfinished", onFinished_1);
            this.stopNetwork = function () {
                context_2.off("request", onRequest_1);
                context_2.off("response", onResponse_1);
                context_2.off("requestfailed", onFailed_1);
                context_2.off("requestfinished", onFinished_1);
            };
        }
        this.observePage(options.page);
    }
    PlaywrightScenarioEvents.prototype.setStep = function (index) {
        this.stepIndex = index;
    };
    PlaywrightScenarioEvents.prototype.nextSequence = function () {
        return this.sequence + 1;
    };
    PlaywrightScenarioEvents.prototype.lastSequence = function () {
        return this.sequence;
    };
    /** Drain selected network content and freeze the result before browser teardown. */
    PlaywrightScenarioEvents.prototype.finish = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, owner;
            var _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        (_b = this.stopNetwork) === null || _b === void 0 ? void 0 : _b.call(this);
                        this.stopNetwork = undefined;
                        for (_i = 0, _a = this.stopListeners.keys(); _i < _a.length; _i++) {
                            owner = _a[_i];
                            this.releaseListeners(owner);
                        }
                        this.pages = new WeakSet();
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, , 3, 4]);
                        return [4 /*yield*/, ((_c = this.network) === null || _c === void 0 ? void 0 : _c.finish())];
                    case 2:
                        _d.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        this.sealed = true;
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /** Report selected popup event families with unrecoverable pre-discovery gaps. */
    PlaywrightScenarioEvents.prototype.limitations = function () {
        var _a, _b;
        var popupGaps = __spreadArray([], this.incompleteFamilies, true).map(function (family) {
            return "Popup ".concat(family, " events before Page discovery are unavailable; later events are retained.");
        });
        var gaps = __spreadArray(__spreadArray([], popupGaps, true), ((_b = (_a = this.network) === null || _a === void 0 ? void 0 : _a.limitations()) !== null && _b !== void 0 ? _b : []), true);
        if (this.dropped > 0)
            gaps.push("Browser event collection reached a selected resource budget; per-kind omissions and affected network transaction IDs are listed in events.omissions, and event coverage is incomplete.");
        return this.enabled.has("network") && !this.ownsContext
            ? __spreadArray([
                "Shared-context network capture excludes requests without a known root or descendant Page frame."
            ], gaps, true) : gaps;
    };
    PlaywrightScenarioEvents.prototype.result = function () {
        var _a, _b;
        var omittedKinds = new Map(__spreadArray([], this.omittedKinds, true).map(function (_a) {
            var kind = _a[0], omission = _a[1];
            return [
                kind,
                { count: omission.count, reasons: new Set(omission.reasons) },
            ];
        }));
        return {
            retained: this.items.length,
            dropped: this.dropped,
            items: this.items,
            omissions: {
                by_kind: __spreadArray([], omittedKinds, true).sort(function (_a, _b) {
                    var left = _a[0];
                    var right = _b[0];
                    return (left < right ? -1 : left > right ? 1 : 0);
                })
                    .map(function (_a) {
                    var kind = _a[0], omission = _a[1];
                    return ({
                        kind: kind,
                        count: omission.count,
                        reasons: __spreadArray([], omission.reasons, true).sort(),
                    });
                }),
                network_transactions: __spreadArray([], this.omittedNetwork, true).sort(function (_a, _b) {
                    var left = _a[0];
                    var right = _b[0];
                    return (left < right ? -1 : left > right ? 1 : 0);
                })
                    .map(function (_a) {
                    var transaction_id = _a[0], omission = _a[1];
                    return ({
                        transaction_id: transaction_id,
                        omitted_kinds: __spreadArray([], omission.kinds, true).sort(),
                        reasons: __spreadArray([], omission.reasons, true).sort(),
                    });
                }),
                network_transaction_range: (_b = (_a = this.network) === null || _a === void 0 ? void 0 : _a.omittedTransactionRange()) !== null && _b !== void 0 ? _b : null,
            },
        };
    };
    PlaywrightScenarioEvents.prototype.push = function (event) {
        this.sequence += 1;
        var cost = allocationCost(event, this.limits.max_event_allocation_bytes) + 128;
        var reason = this.admissionReason(cost);
        if (this.sealed || reason !== undefined) {
            var finalReason = reason !== null && reason !== void 0 ? reason : "max-events";
            this.omitEvent(event.kind, finalReason);
            return {
                status: "omitted",
                sequence: this.sequence,
                reason: finalReason,
            };
        }
        this.retainedCost += cost;
        var parsed = browserScenarioCaptureValues_js_1.browserScenarioEventSchema.parse(__assign(__assign({}, event), { sequence: this.sequence, step_index: this.stepIndex }));
        this.items.push(parsed);
        return { status: "retained", sequence: this.sequence };
    };
    PlaywrightScenarioEvents.prototype.admitText = function (kind) {
        var values = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            values[_i - 1] = arguments[_i];
        }
        return this.admitProducerText(kind, values, false).status === "retained";
    };
    /** Admit conservative output cost before running redaction or cloning. */
    PlaywrightScenarioEvents.prototype.admitProducerText = function (kind, values, networkMetadata) {
        var cost = 4096;
        for (var _i = 0, values_1 = values; _i < values_1.length; _i++) {
            var value = values_1[_i];
            cost += this.secrets.redactionAllocationCost(value.length);
        }
        var reason = networkMetadata &&
            cost > this.limits.max_network_metadata_allocation_bytes
            ? "max-network-metadata-allocation-bytes"
            : this.admissionReason(cost);
        if (reason !== undefined) {
            this.sequence += 1;
            this.omitEvent(kind, reason);
            return { status: "omitted", sequence: this.sequence, reason: reason };
        }
        return { status: "retained", sequence: this.sequence + 1 };
    };
    PlaywrightScenarioEvents.prototype.admissionReason = function (cost) {
        if (this.sealed || this.items.length >= this.limits.max_events)
            return "max-events";
        if (cost > this.limits.max_event_allocation_bytes)
            return "max-event-allocation-bytes";
        if (cost > this.limits.max_total_event_allocation_bytes - this.retainedCost)
            return "max-total-event-allocation-bytes";
        return undefined;
    };
    PlaywrightScenarioEvents.prototype.admitContentBody = function (input) {
        var kind = "network-content";
        var eventCost = allocationCost({
            kind: kind,
            sequence: this.sequence + 1,
            step_index: this.stepIndex,
            transaction_id: input.transactionId,
            source_event_sequence: input.sourceEventSequence,
            phase: input.phase,
            headers: input.headers,
            body: {
                state: "captured",
                representation: input.phase === "request"
                    ? "browser-exposed-request-bytes"
                    : "playwright-response-body-bytes",
                encoding: "base64",
                content: null,
                bytes: input.observedBytes,
                sha256: "0".repeat(64),
                media_type: null,
                redacted: false,
            },
        }, this.limits.max_event_allocation_bytes) -
            64 +
            input.allocationBytes +
            (input.mediaType === undefined
                ? 0
                : Math.max(input.mediaType.length * 8 + 2, this.secrets.redactionAllocationCost(input.mediaType.length))) +
            128;
        var reason = this.admissionReason(eventCost);
        if (reason !== undefined) {
            this.sequence += 1;
            this.omitEvent(kind, reason);
            return { status: "omitted", sequence: this.sequence, reason: reason };
        }
        return { status: "retained", sequence: this.sequence + 1 };
    };
    PlaywrightScenarioEvents.prototype.omitEvent = function (kind, reason) {
        this.dropped += 1;
        var omission = this.omittedKinds.get(kind);
        if (omission === undefined) {
            omission = { count: 0, reasons: new Set() };
            this.omittedKinds.set(kind, omission);
        }
        omission.count += 1;
        omission.reasons.add(reason);
    };
    PlaywrightScenarioEvents.prototype.omitNetwork = function (transactionId, kind, reason) {
        var omission = this.omittedNetwork.get(transactionId);
        if (omission === undefined) {
            omission = { kinds: new Set(), reasons: new Set() };
            this.omittedNetwork.set(transactionId, omission);
        }
        omission.kinds.add(kind);
        omission.reasons.add(reason);
    };
    PlaywrightScenarioEvents.prototype.admitOwner = function (kind) {
        if (this.stopListeners.size < MAX_LISTENER_OWNERS)
            return true;
        this.sequence += 1;
        this.omitEvent(kind, "max-listener-owners");
        return false;
    };
    PlaywrightScenarioEvents.prototype.retainListener = function (owner, stop) {
        var stops = this.stopListeners.get(owner);
        if (stops === undefined) {
            stops = new Set();
            this.stopListeners.set(owner, stops);
        }
        stops.add(stop);
    };
    PlaywrightScenarioEvents.prototype.releaseListeners = function (owner) {
        var stops = this.stopListeners.get(owner);
        this.stopListeners.delete(owner);
        for (var _i = 0, _a = stops !== null && stops !== void 0 ? stops : []; _i < _a.length; _i++) {
            var stop_1 = _a[_i];
            stop_1();
        }
    };
    PlaywrightScenarioEvents.prototype.observePage = function (page) {
        var _this = this;
        if (this.enabled.size > 0) {
            var onClose_1 = function () {
                _this.releaseListeners(page);
            };
            page.on("close", onClose_1);
            this.retainListener(page, function () { return page.off("close", onClose_1); });
        }
        if (this.enabled.has("console")) {
            var onConsole_1 = function (message) { return _this.console(message); };
            page.on("console", onConsole_1);
            this.retainListener(page, function () { return page.off("console", onConsole_1); });
        }
        if (this.enabled.has("page-errors")) {
            var onError_1 = function (error) {
                var _a;
                if (!_this.admitText("page-error", error.message, (_a = error.stack) !== null && _a !== void 0 ? _a : ""))
                    return;
                _this.push({
                    kind: "page-error",
                    message: _this.secrets.redact(error.message),
                    stack: error.stack === undefined ? null : _this.secrets.redact(error.stack),
                });
            };
            page.on("pageerror", onError_1);
            this.retainListener(page, function () { return page.off("pageerror", onError_1); });
        }
        if (this.enabled.has("websockets")) {
            var onWebSocket_1 = function (socket) { return _this.webSocket(socket); };
            page.on("websocket", onWebSocket_1);
            this.retainListener(page, function () { return page.off("websocket", onWebSocket_1); });
        }
        if (this.enabled.has("frames")) {
            var onAttached_1 = function (frame) { return _this.frame("frame-attached", frame); };
            var onDetached_1 = function (frame) { return _this.frame("frame-detached", frame); };
            var onNavigated_1 = function (frame) {
                return _this.frame("frame-navigated", frame);
            };
            page.on("frameattached", onAttached_1);
            page.on("framedetached", onDetached_1);
            page.on("framenavigated", onNavigated_1);
            this.retainListener(page, function () { return page.off("frameattached", onAttached_1); });
            this.retainListener(page, function () { return page.off("framedetached", onDetached_1); });
            this.retainListener(page, function () { return page.off("framenavigated", onNavigated_1); });
        }
        if (this.enabled.has("workers")) {
            var onWorker_1 = function (worker) { return _this.worker(worker); };
            page.on("worker", onWorker_1);
            this.retainListener(page, function () { return page.off("worker", onWorker_1); });
        }
        // Any selected family needs descendant discovery in shared contexts.
        // Popup lifecycle records remain gated on their own selector below.
        if (this.enabled.size > 0) {
            var onPopup_1 = function (popup) { return _this.popup(popup); };
            page.on("popup", onPopup_1);
            this.retainListener(page, function () { return page.off("popup", onPopup_1); });
        }
        if (this.enabled.has("downloads")) {
            var onDownload_1 = function (download) { return _this.download(download); };
            page.on("download", onDownload_1);
            this.retainListener(page, function () { return page.off("download", onDownload_1); });
        }
    };
    PlaywrightScenarioEvents.prototype.safeUrl = function (value) {
        return this.secrets.sanitizeUrl(value);
    };
    PlaywrightScenarioEvents.prototype.console = function (message) {
        var rawText = message.text();
        var location = message.location();
        if (!this.admitText("console", rawText, location.url, message.type()))
            return;
        this.push({
            kind: "console",
            level: this.secrets.redact(message.type()),
            text: this.secrets.redact(rawText),
            url: location.url === "" ? null : this.safeUrl(location.url),
        });
    };
    PlaywrightScenarioEvents.prototype.webSocket = function (socket) {
        var _this = this;
        if (!this.admitOwner("websocket-opened"))
            return;
        if (!this.admitText("websocket-opened", socket.url()))
            return;
        var url = this.safeUrl(socket.url());
        this.push({ kind: "websocket-opened", url: url });
        var onSent = function (_a) {
            var payload = _a.payload;
            return _this.webSocketFrame("websocket-frame-sent", url, payload);
        };
        var onReceived = function (_a) {
            var payload = _a.payload;
            return _this.webSocketFrame("websocket-frame-received", url, payload);
        };
        var onClose = function () {
            _this.push({ kind: "websocket-closed", url: url });
            _this.releaseListeners(socket);
        };
        socket.on("framesent", onSent);
        socket.on("framereceived", onReceived);
        socket.on("close", onClose);
        this.retainListener(socket, function () { return socket.off("framesent", onSent); });
        this.retainListener(socket, function () { return socket.off("framereceived", onReceived); });
        this.retainListener(socket, function () { return socket.off("close", onClose); });
    };
    PlaywrightScenarioEvents.prototype.webSocketFrame = function (kind, url, payload) {
        var bytes = Buffer.byteLength(payload);
        var isText = typeof payload === "string";
        if (!isText) {
            this.push({
                kind: kind,
                url: url,
                payload_type: "binary",
                payload_bytes: bytes,
                payload_text: null,
                truncated: false,
            });
            return;
        }
        if (!this.admitText(kind, payload))
            return;
        var text = this.secrets.redact(payload);
        this.push({
            kind: kind,
            url: url,
            payload_type: "text",
            payload_bytes: bytes,
            payload_text: text,
            truncated: false,
        });
    };
    PlaywrightScenarioEvents.prototype.frame = function (kind, frame) {
        if (!this.admitText(kind, frame.url(), frame.name()))
            return;
        this.push({
            kind: kind,
            url: frame.url() === "" ? null : this.safeUrl(frame.url()),
            name: frame.name() === "" ? null : this.secrets.redact(frame.name()),
        });
    };
    PlaywrightScenarioEvents.prototype.worker = function (worker) {
        var _this = this;
        if (!this.admitOwner("worker-created") ||
            !this.admitText("worker-created", worker.url()))
            return;
        var details = {
            url: this.safeUrl(worker.url()),
            name: null,
        };
        this.push(__assign({ kind: "worker-created" }, details));
        var onClose = function () {
            _this.push(__assign({ kind: "worker-closed" }, details));
            _this.releaseListeners(worker);
        };
        worker.on("close", onClose);
        this.retainListener(worker, function () { return worker.off("close", onClose); });
    };
    PlaywrightScenarioEvents.prototype.popup = function (page) {
        var _this = this;
        if (this.pages.has(page))
            return;
        if (!this.admitOwner("popup-opened") ||
            !this.admitText("popup-opened", page.url()))
            return;
        this.pages.add(page);
        for (var _i = 0, _a = [
            "frames",
            "workers",
            "websockets",
            "downloads",
        ]; _i < _a.length; _i++) {
            var family = _a[_i];
            if (this.enabled.has(family))
                this.incompleteFamilies.add(family);
        }
        var opened = {
            url: page.url() === "" ? null : this.safeUrl(page.url()),
            name: null,
        };
        if (this.enabled.has("popups")) {
            this.push(__assign({ kind: "popup-opened" }, opened));
            var onClose_2 = function () {
                if (!_this.admitText("popup-closed", page.url()))
                    return;
                _this.push({
                    kind: "popup-closed",
                    url: page.url() === "" ? null : _this.safeUrl(page.url()),
                    name: null,
                });
            };
            page.on("close", onClose_2);
            this.retainListener(page, function () { return page.off("close", onClose_2); });
        }
        this.observePage(page);
    };
    PlaywrightScenarioEvents.prototype.download = function (download) {
        if (this.admitText("download-cancelled", download.suggestedFilename(), download.url()))
            this.push({
                kind: "download-cancelled",
                suggested_filename: this.secrets.redact(download.suggestedFilename()),
                url: this.safeUrl(download.url()),
            });
        void download.cancel().catch(function (cause) {
            // best-effort cleanup: download cancellation must not reject unhandled.
            void cause;
        });
    };
    return PlaywrightScenarioEvents;
}());
exports.PlaywrightScenarioEvents = PlaywrightScenarioEvents;
