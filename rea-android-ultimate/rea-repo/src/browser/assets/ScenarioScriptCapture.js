"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scenarioScripts = void 0;
/** Join script response bytes only through explicit transaction and event identity. */
var scenarioScripts = function (capture) {
    var index = indexResponses(capture.events.items);
    return capture.events.items.flatMap(function (request) {
        if (request.kind !== "request" || request.resource_type !== "script")
            return [];
        return [projectRequest(request, index)];
    });
};
exports.scenarioScripts = scenarioScripts;
var indexResponses = function (events) {
    var _a;
    var index = {
        responses: new Map(),
        contents: new Map(),
        requests: new Map(),
    };
    for (var _i = 0, events_1 = events; _i < events_1.length; _i++) {
        var event_1 = events_1[_i];
        if (event_1.kind === "request")
            index.requests.set(event_1.transaction_id, ((_a = index.requests.get(event_1.transaction_id)) !== null && _a !== void 0 ? _a : 0) + 1);
        if (event_1.kind === "response")
            append(index.responses, event_1.transaction_id, event_1);
        if (event_1.kind === "network-content" && event_1.phase === "response")
            append(index.contents, event_1.source_event_sequence, event_1);
    }
    return index;
};
var projectRequest = function (request, index) {
    var _a, _b, _c, _d, _e;
    var id = request.transaction_id;
    var matches = (_a = index.responses.get(id)) !== null && _a !== void 0 ? _a : [];
    var response = matches.length === 1 ? matches[0] : undefined;
    var bodies = response === undefined ? [] : ((_b = index.contents.get(response.sequence)) !== null && _b !== void 0 ? _b : []);
    var body = bodies.length === 1 ? (_c = bodies[0]) === null || _c === void 0 ? void 0 : _c.body : undefined;
    var ambiguous = index.requests.get(id) !== 1 || matches.length > 1 || bodies.length > 1;
    return {
        source: {
            kind: "scenario-response",
            transaction_id: id,
            request_sequence: request.sequence,
            response_sequence: ambiguous ? null : ((_d = response === null || response === void 0 ? void 0 : response.sequence) !== null && _d !== void 0 ? _d : null),
            status: ambiguous ? null : ((_e = response === null || response === void 0 ? void 0 : response.status) !== null && _e !== void 0 ? _e : null),
        },
        url: request.url.url,
        content: projectBody(body, ambiguous),
    };
};
var unavailable = function (reason, message) { return ({ state: "unavailable", reason: reason, message: message }); };
var projectBody = function (body, ambiguous) {
    if (ambiguous)
        return unavailable("ambiguous-transaction", "The capture does not identify one request, response, and content record for this transaction.");
    if (body === undefined)
        return unavailable("response-content-not-retained", "No selected, completed script response bytes were retained for this request.");
    if (body.state === "unavailable")
        return unavailable(body.reason, body.message);
    if (body.state !== "captured")
        return unavailable(body.state, "No selected, completed script response bytes were retained for this request.");
    if (body.representation !== "playwright-response-body-bytes" &&
        body.representation !== "browser-decoded-response-bytes")
        return unavailable("unsupported-body-representation", "Captured representation ".concat(body.representation, " is not script response bytes."));
    return {
        state: "captured",
        bytes: Buffer.from(body.content, "base64"),
        sha256: body.sha256,
        media_type: body.media_type,
        redacted: body.redacted,
        representation: body.representation,
    };
};
var append = function (map, key, value) {
    var existing = map.get(key);
    if (existing === undefined)
        map.set(key, [value]);
    else
        existing.push(value);
};
