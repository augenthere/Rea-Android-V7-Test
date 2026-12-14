"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.fingerprintScenarioNetworkTransactions = exports.scenarioNetworkCoverageReason = exports.scenarioNetworkTransactions = exports.scenarioNetworkTransactionSchema = void 0;
var zod_1 = require("zod");
var canonicalDigest_js_1 = require("./canonicalDigest.js");
var browserScenarioNormalization_js_1 = require("./browserScenarioNormalization.js");
/** Numeric links are temporary local indices, never durable transaction identity. */
exports.scenarioNetworkTransactionSchema = zod_1.z.strictObject({
    events: zod_1.z.array(zod_1.z.unknown()),
    predecessor: zod_1.z.number().int().min(-2),
    step_index: zod_1.z.number().int().min(0),
});
/** Project each transaction once, retaining ancestry as references rather than nested copies. */
var scenarioNetworkTransactions = function (capture) {
    var _a, _b;
    var sourceSteps = new Map(capture.events.items.map(function (event) { return [event.sequence, event.step_index]; }));
    var requests = new Map(capture.events.items.flatMap(function (event) {
        return event.kind === "request" ? [[event.transaction_id, event]] : [];
    }));
    var grouped = new Map();
    for (var _i = 0, _c = capture
        .events.items; _i < _c.length; _i++) {
        var _d = _c[_i];
        var _sequence = _d.sequence, step = _d.step_index, event_1 = __rest(_d, ["sequence", "step_index"]);
        if (!("transaction_id" in event_1))
            continue;
        var id = event_1.transaction_id;
        var request = requests.get(id);
        var receiptStep = event_1.kind === "network-content"
            ? sourceSteps.get(event_1.source_event_sequence)
            : step;
        var requestStep = (_a = request === null || request === void 0 ? void 0 : request.step_index) !== null && _a !== void 0 ? _a : receiptStep;
        var evidence = void 0;
        var predecessor = void 0;
        var predecessorState = void 0;
        if (event_1.kind === "network-content") {
            var _id = event_1.transaction_id, _source = event_1.source_event_sequence, content = __rest(event_1, ["transaction_id", "source_event_sequence"]);
            evidence = content;
            predecessor = (_b = request === null || request === void 0 ? void 0 : request.redirected_from_transaction_id) !== null && _b !== void 0 ? _b : null;
            predecessorState = request === null || request === void 0 ? void 0 : request.redirected_from_transaction_state;
        }
        else {
            var _id = event_1.transaction_id, parent_1 = event_1.redirected_from_transaction_id, _state = event_1.redirected_from_transaction_state, network = __rest(event_1, ["transaction_id", "redirected_from_transaction_id", "redirected_from_transaction_state"]);
            evidence = network;
            predecessor =
                request === undefined ? parent_1 : request.redirected_from_transaction_id;
            predecessorState =
                request === undefined
                    ? event_1.redirected_from_transaction_state
                    : request.redirected_from_transaction_state;
        }
        var previous = grouped.get(id);
        if (previous === undefined)
            grouped.set(id, {
                events: [evidence],
                predecessor: predecessor,
                predecessorState: predecessorState,
                predecessorConflict: event_1.kind !== "network-content" &&
                    request !== undefined &&
                    ((event_1.redirected_from_transaction_id !== null &&
                        event_1.redirected_from_transaction_id !==
                            request.redirected_from_transaction_id) ||
                        (event_1.redirected_from_transaction_state === "root" &&
                            request.redirected_from_transaction_id !== null)),
                stepIndex: requestStep !== null && requestStep !== void 0 ? requestStep : step,
            });
        else {
            previous.events.push(evidence);
            if (event_1.kind !== "network-content") {
                var parent_2 = event_1.redirected_from_transaction_id;
                var state = event_1.redirected_from_transaction_state;
                var knownParent = previous.predecessor;
                if (parent_2 !== null &&
                    (knownParent !== null
                        ? parent_2 !== knownParent
                        : previous.predecessorState === "root"))
                    previous.predecessorConflict = true;
                else if (parent_2 !== null && knownParent === null) {
                    previous.predecessor = parent_2;
                    previous.predecessorState = state;
                }
                else if (parent_2 === null && state === "root" && knownParent !== null)
                    previous.predecessorConflict = true;
                else if (parent_2 === null &&
                    state === "root" &&
                    previous.predecessorState !== "root")
                    previous.predecessorState = "root";
            }
        }
    }
    var indices = new Map(__spreadArray([], grouped.keys(), true).map(function (id, index) { return [id, index]; }));
    return __spreadArray([], grouped.values(), true).map(function (node) {
        var _a;
        return ({
            events: node.events,
            predecessor: node.predecessorConflict
                ? -2
                : node.predecessor === null
                    ? node.predecessorState === "root"
                        ? -1
                        : -2
                    : ((_a = indices.get(node.predecessor)) !== null && _a !== void 0 ? _a : -2),
            step_index: node.stepIndex,
        });
    });
};
exports.scenarioNetworkTransactions = scenarioNetworkTransactions;
/** Missing or cyclic ancestry cannot support an unchanged claim. */
var scenarioNetworkCoverageReason = function (capture, nodes) {
    if (nodes === void 0) { nodes = (0, exports.scenarioNetworkTransactions)(capture); }
    var finished = new Set();
    for (var start = 0; start < nodes.length; start += 1) {
        var path = new Set();
        var index = start;
        while (index >= 0 && !finished.has(index)) {
            if (path.has(index))
                return "Redirect ancestry contains a cycle; network transaction identity remains unknown.";
            path.add(index);
            var node = nodes[index];
            if (node === undefined)
                return "Redirect predecessor evidence is missing; network transaction identity remains unknown.";
            index = node.predecessor;
        }
        if (index === -2)
            return "Redirect predecessor evidence is missing; network transaction identity remains unknown.";
        for (var _i = 0, path_1 = path; _i < path_1.length; _i++) {
            var item = path_1[_i];
            finished.add(item);
        }
    }
    return undefined;
};
exports.scenarioNetworkCoverageReason = scenarioNetworkCoverageReason;
/** Hash normalized own evidence and its complete parent fingerprint in linear graph space. */
var fingerprintScenarioNetworkTransactions = function (nodes, rules) {
    var _a, _b, _c, _d, _e;
    if (rules === void 0) { rules = []; }
    var own = nodes.map(function (node) {
        return node.events
            .map(function (event) {
            return (0, canonicalDigest_js_1.digestCanonicalValue)((0, browserScenarioNormalization_js_1.normalizeScenarioValue)(event, "events", rules), "Browser scenario");
        })
            .sort();
    });
    var fingerprints = new Map();
    for (var start = 0; start < nodes.length; start += 1) {
        var path = [];
        var positions = new Map();
        var index = start;
        while (index >= 0 &&
            nodes[index] !== undefined &&
            !fingerprints.has(index)) {
            var position = positions.get(index);
            if (position !== undefined) {
                // These captures are incomparable; retain an explicit cycle observation.
                for (var _i = 0, _f = path.slice(position); _i < _f.length; _i++) {
                    var member = _f[_i];
                    fingerprints.set(member, (0, canonicalDigest_js_1.digestCanonicalValue)({ events: own[member], redirected_from: { state: "cycle" } }, "Browser scenario"));
                }
                break;
            }
            positions.set(index, path.length);
            path.push(index);
            index = (_b = (_a = nodes[index]) === null || _a === void 0 ? void 0 : _a.predecessor) !== null && _b !== void 0 ? _b : -2;
        }
        for (var _g = 0, _h = path.reverse(); _g < _h.length; _g++) {
            var member = _h[_g];
            if (fingerprints.has(member))
                continue;
            var predecessor = (_d = (_c = nodes[member]) === null || _c === void 0 ? void 0 : _c.predecessor) !== null && _d !== void 0 ? _d : -2;
            var parent_3 = predecessor === -1
                ? null
                : ((_e = fingerprints.get(predecessor)) !== null && _e !== void 0 ? _e : { state: "missing" });
            fingerprints.set(member, (0, canonicalDigest_js_1.digestCanonicalValue)({ events: own[member], redirected_from: parent_3 }, "Browser scenario"));
        }
    }
    return nodes.map(function (_, index) {
        var fingerprint = fingerprints.get(index);
        if (fingerprint === undefined)
            throw new Error("Network comparison node has no fingerprint");
        return fingerprint;
    });
};
exports.fingerprintScenarioNetworkTransactions = fingerprintScenarioNetworkTransactions;
