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
exports.compareWebCaptures = void 0;
var canonicalDigest_js_1 = require("./canonicalDigest.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var webCaptureDiffSchemas_js_1 = require("./webCaptureDiffSchemas.js");
var webCaptureFrameComparison_js_1 = require("./webCaptureFrameComparison.js");
/** Compare normalized observations without treating incomplete absence as proof. */
var compareWebCaptures = function (input) {
    var before = input.before.inspection;
    var after = input.after.inspection;
    var dimensions = compareWebCaptureDimensions(input);
    var statuses = Object.values(dimensions).map(function (_a) {
        var status = _a.status;
        return status;
    });
    return webCaptureDiffSchemas_js_1.webCaptureDiffSchema.parse({
        overall_status: statuses.includes("changed")
            ? "changed"
            : statuses.includes("unknown")
                ? "unknown"
                : "unchanged",
        before_target: {
            target_id: before.target.target_id,
            url: before.target.url,
        },
        after_target: {
            target_id: after.target.target_id,
            url: after.target.url,
        },
        dimensions: dimensions,
        limitations: [
            "A changed status proves an observed difference; an unknown status means absence could not be established from capture completeness.",
            "Network comparison covers only activity observed after each CDP attachment. WebSocket connections with the same URL are compared as an unordered collection of ordered frame streams, retaining connection counts; their individual identities are not stable across captures.",
            "Accessibility roles, ignored state, text, and hierarchy are compared only when the accessibility tree was fully captured and text capture was selected and not truncated.",
            "Storage key inventories are compared only when selected and complete; usage and quota are compared only when reported. Redacted content is compared through complete SHA-256 fingerprints.",
        ],
    });
};
exports.compareWebCaptures = compareWebCaptures;
var compareIdentities = function (before, after) {
    var changes = [];
    for (var _i = 0, before_1 = before; _i < before_1.length; _i++) {
        var _a = before_1[_i], identity = _a[0], fingerprint = _a[1];
        var next = after.get(identity);
        if (next === undefined)
            changes.push({ identity: identity, change: "removed" });
        else if (next !== fingerprint)
            changes.push({ identity: identity, change: "modified" });
    }
    for (var _b = 0, _c = after.keys(); _b < _c.length; _b++) {
        var identity = _c[_b];
        if (!before.has(identity))
            changes.push({ identity: identity, change: "added" });
    }
    return changes.sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.identity, right.identity) ||
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.change, right.change);
    });
};
var compareDimension = function (before, after, complete, reason, inventoryComplete) {
    if (inventoryComplete === void 0) { inventoryComplete = complete; }
    // Membership evidence can be complete even when selected content is unknown.
    var all = compareIdentities(before, after).filter(function (_a) {
        var identity = _a.identity, change = _a.change;
        return change === "modified" ||
            (typeof inventoryComplete === "boolean"
                ? inventoryComplete
                : inventoryComplete(identity));
    });
    if (all.length > 0)
        return {
            status: "changed",
            total_changes: all.length,
            changes: all,
            reason: null,
        };
    return complete
        ? {
            status: "unchanged",
            total_changes: 0,
            changes: [],
            reason: null,
        }
        : {
            status: "unknown",
            total_changes: 0,
            changes: [],
            reason: reason,
        };
};
var accessibilityDimension = function (before, after) {
    var beforeAccess = accessibilityComparable(before);
    var afterAccess = accessibilityComparable(after);
    var textComparable = beforeAccess.text && afterAccess.text;
    var nodesComparable = beforeAccess.nodes && afterAccess.nodes;
    var reason = "Accessibility tree or text capture was incomplete in at least one observation.";
    if (!nodesComparable)
        return {
            status: "unknown",
            total_changes: 0,
            changes: [],
            reason: reason,
        };
    return compareDimension(singleton("accessibility_tree", (0, canonicalDigest_js_1.digestCanonicalValue)(accessibilityProjection(before.accessibility, textComparable))), singleton("accessibility_tree", (0, canonicalDigest_js_1.digestCanonicalValue)(accessibilityProjection(after.accessibility, textComparable))), beforeAccess.complete && afterAccess.complete, reason);
};
var storageDimension = function (before, after) {
    var keysComplete = storageKeysComparable(before) && storageKeysComparable(after);
    var usageComplete = before.storage.usage_bytes !== null &&
        after.storage.usage_bytes !== null &&
        before.storage.quota_bytes !== null &&
        after.storage.quota_bytes !== null;
    var comparableFingerprints = storageFingerprintIdentities(before.storage, after.storage);
    return compareDimension(storageMap(before.storage, keysComplete, usageComplete, comparableFingerprints), storageMap(after.storage, keysComplete, usageComplete, comparableFingerprints), storageComparable(before, after, keysComplete, usageComplete), "Storage fingerprints, inventories, usage, or quota were unavailable or truncated in at least one observation.", keysComplete);
};
var compareWebCaptureDimensions = function (input) {
    var before = input.before.inspection;
    var after = input.after.inspection;
    return {
        dom_structure: domDimension(before, after),
        scripts: compareDimension(keyed(before.scripts.items.map(scriptProjection), function (item) { return item.script_key; }), keyed(after.scripts.items.map(scriptProjection), function (item) { return item.script_key; }), sectionsComplete(before, ["scripts"]) &&
            sectionsComplete(after, ["scripts"]), "Script inventory was incomplete in at least one observation."),
        resources: compareDimension(keyed(before.resources, function (item) { return item.resource_key; }), keyed(after.resources, function (item) { return item.resource_key; }), sectionsComplete(before, ["resources"]) &&
            sectionsComplete(after, ["resources"]), "Resource inventory was incomplete in at least one observation."),
        network: networkDimension(before, after),
        metadata: compareAggregate("metadata", metadataProjection(before), metadataProjection(after), sectionsComplete(before, ["metadata"]) &&
            sectionsComplete(after, ["metadata"]), "Safe metadata capture was incomplete in at least one observation."),
        webmcp: webMcpDimension(input.before.webmcp, input.after.webmcp),
        accessibility: accessibilityDimension(before, after),
        storage: storageDimension(before, after),
    };
};
var keyed = function (values, identity) {
    return new Map(values.map(function (value) { return [identity(value), (0, canonicalDigest_js_1.digestCanonicalValue)(value)]; }));
};
var bodyShapesSelected = function (inspection) {
    return !inspection.completeness.excluded.some(function (_a) {
        var section = _a.section, reason = _a.reason;
        return section === "json_body_shapes" && reason === "not_approved";
    }) &&
        (inspection.network.requests.length === 0 ||
            inspection.network.requests.some(function (_a) {
                var body_shapes = _a.body_shapes;
                return body_shapes.status !== "not_approved";
            }));
};
var webSocketShapesSelected = function (inspection) {
    return !inspection.completeness.excluded.some(function (_a) {
        var section = _a.section, reason = _a.reason;
        return section === "websocket_shapes" && reason === "not_approved";
    });
};
var networkIdentity = function (request) {
    return "net_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({ method: request.method, url: request.url, resource_type: request.resource_type }));
};
/** An unknown request type can match any observed type at the same method/URL. */
var networkIdentityCoverage = function (before, after) {
    var complete = [before, after].every(function (inspection) {
        return inspection.network.requests.every(function (_a) {
            var resource_type = _a.resource_type;
            return resource_type !== null;
        });
    });
    var ambiguousIdentities = new Set();
    if (complete)
        return { complete: complete, ambiguousIdentities: ambiguousIdentities };
    var matchKey = function (request) {
        return JSON.stringify([request.method, request.url]);
    };
    var unknownTypes = function (inspection) {
        var groups = new Map();
        for (var _i = 0, _a = inspection.network.requests; _i < _a.length; _i++) {
            var request = _a[_i];
            var key = matchKey(request);
            groups.set(key, groups.get(key) === true || request.resource_type === null);
        }
        return groups;
    };
    var retainPotentialMatches = function (inspection, peer) {
        for (var _i = 0, _a = inspection.network.requests; _i < _a.length; _i++) {
            var request = _a[_i];
            var peerUnknown = peer.get(matchKey(request));
            if (peerUnknown === true ||
                (peerUnknown === false && request.resource_type === null))
                ambiguousIdentities.add(networkIdentity(request));
        }
    };
    retainPotentialMatches(before, unknownTypes(after));
    retainPotentialMatches(after, unknownTypes(before));
    return { complete: complete, ambiguousIdentities: ambiguousIdentities };
};
var networkResponseFields = [
    "status",
    "mime_type",
    "encoded_data_length",
];
var redirectMetadataFields = __spreadArray(__spreadArray([], networkResponseFields, true), [
    "resource_type",
], false);
/** Own both comparable fields and completeness instead of deriving it from set sizes. */
var sharedNetworkMetadata = function (before, after) {
    var _a;
    var shared = new Map();
    var complete = true;
    var retainKnownFields = function (identity, metadata, required) {
        var _a;
        var fields = (_a = shared.get(identity)) !== null && _a !== void 0 ? _a : new Set(required);
        for (var _i = 0, required_1 = required; _i < required_1.length; _i++) {
            var field = required_1[_i];
            if (metadata[field] === null) {
                fields.delete(field);
                complete = false;
            }
        }
        shared.set(identity, fields);
    };
    for (var _i = 0, _b = [before, after]; _i < _b.length; _i++) {
        var inspection = _b[_i];
        for (var _c = 0, _d = inspection.network.requests; _c < _d.length; _c++) {
            var request = _d[_c];
            var identity = networkIdentity(request);
            retainKnownFields(identity, request, networkResponseFields);
            for (var _e = 0, _f = ((_a = request.redirects) !== null && _a !== void 0 ? _a : []).entries(); _e < _f.length; _e++) {
                var _g = _f[_e], index = _g[0], redirect = _g[1];
                retainKnownFields(redirectNetworkIdentity(identity, index), redirect, redirectMetadataFields);
            }
        }
    }
    return { fields: shared, complete: complete };
};
var redirectNetworkIdentity = function (identity, index) {
    return (0, unicodeCodePointOrder_js_1.compositeKey)([identity, "redirect", index]);
};
/** Section lists and per-kind dropped counts independently limit absence evidence. */
var networkInventoryComplete = function (inspection, sections) {
    return sectionsComplete(inspection, sections) &&
        sections.every(function (section) { return inspection.completeness.dropped_events[section] === 0; });
};
var networkDimension = function (before, after) {
    var requestsComplete = [before, after].every(function (inspection) {
        return networkInventoryComplete(inspection, ["network_requests"]);
    });
    var webSocketInventoryComplete = [before, after].every(function (inspection) {
        return networkInventoryComplete(inspection, [
            "websocket_connections",
            "websocket_frames",
        ]);
    });
    var requestIdentities = networkIdentityCoverage(before, after);
    var metadata = sharedNetworkMetadata(before, after);
    var selected = bodyShapesSelected(before) && bodyShapesSelected(after);
    var webSocketShapes = webSocketShapesSelected(before) && webSocketShapesSelected(after);
    var projection = {
        metadataFields: metadata.fields,
        ambiguousIdentities: requestIdentities.ambiguousIdentities,
        inventoryComplete: requestsComplete,
    };
    var sources = new Map();
    if (selected) {
        var observedSources = function (inspection) {
            var result = new Map();
            for (var _i = 0, _a = inspection.network.requests; _i < _a.length; _i++) {
                var request = _a[_i];
                var identity = networkIdentity(request);
                var previous = result.get(identity);
                result.set(identity, {
                    request: (previous === null || previous === void 0 ? void 0 : previous.request) !== false && request.body_shapes.request !== null,
                    response: (previous === null || previous === void 0 ? void 0 : previous.response) !== false &&
                        request.body_shapes.response !== null,
                });
            }
            return result;
        };
        var left = observedSources(before);
        var right = observedSources(after);
        for (var _i = 0, left_1 = left; _i < left_1.length; _i++) {
            var _a = left_1[_i], identity = _a[0], coverage = _a[1];
            var next = right.get(identity);
            sources.set(identity, {
                request: coverage.request && (next === null || next === void 0 ? void 0 : next.request) === true,
                response: coverage.response && (next === null || next === void 0 ? void 0 : next.response) === true,
            });
        }
    }
    var shapesComplete = !selected ||
        [before, after].every(function (inspection) {
            return sectionsComplete(inspection, ["json_body_shapes"]) &&
                inspection.network.requests.every(function (_a) {
                    var body_shapes = _a.body_shapes;
                    return body_shapes.status === "included";
                });
        });
    var webSocketShapesComplete = !webSocketShapes ||
        [before, after].every(function (inspection) {
            return sectionsComplete(inspection, ["websocket_shapes"]) &&
                inspection.network.websocket_connections.every(function (connection) {
                    return connection.events.every(function (event) { return event.payload_shape !== null; });
                });
        });
    var webSocketPayloadBytesComplete = [before, after].every(function (inspection) {
        return inspection.network.websocket_connections.every(function (connection) {
            return connection.events.every(function (event) { return event.payload_bytes !== null; });
        });
    });
    var beforeWebSockets = webSocketGroups(before);
    var afterWebSockets = webSocketGroups(after);
    var _b = webSocketPayloadMaps(beforeWebSockets, afterWebSockets, webSocketShapes), beforeWebSocketPayload = _b[0], afterWebSocketPayload = _b[1];
    var compared = compareDimension(new Map(__spreadArray(__spreadArray(__spreadArray([], networkMap(before, sources, projection), true), (webSocketInventoryComplete
        ? webSocketMetadataMap(beforeWebSockets)
        : []), true), beforeWebSocketPayload, true)), new Map(__spreadArray(__spreadArray(__spreadArray([], networkMap(after, sources, projection), true), (webSocketInventoryComplete
        ? webSocketMetadataMap(afterWebSockets)
        : []), true), afterWebSocketPayload, true)), requestsComplete &&
        requestIdentities.complete &&
        webSocketInventoryComplete &&
        shapesComplete &&
        webSocketPayloadBytesComplete &&
        webSocketShapesComplete, requestIdentities.complete
        ? "Network capture or selected HTTP/WebSocket payload-shape coverage is limited, unavailable, incomplete, or includes dropped network events."
        : "HTTP request identity is incomplete because a resource type is unavailable; potentially matching type groups cannot establish membership/content changes or complete network equality.", 
    // HTTP and WebSocket identities have independent inventory coverage. Shape
    // selection can prevent equality without erasing proven membership changes.
    function (identity) {
        return identity.startsWith("net_")
            ? requestsComplete
            : identity.startsWith("ws_") && webSocketInventoryComplete;
    });
    if (metadata.complete)
        return compared;
    var responseEvidenceReason = "HTTP response or redirect status, MIME type, byte count, or resource-type evidence is incomplete.";
    if (compared.status === "changed")
        return compared;
    return {
        status: "unknown",
        total_changes: 0,
        changes: [],
        reason: compared.reason === null
            ? responseEvidenceReason
            : "".concat(responseEvidenceReason, " ").concat(compared.reason),
    };
};
var networkMap = function (inspection, sources, projection) {
    var _a, _b, _c;
    var grouped = new Map();
    var _loop_1 = function (request) {
        var identity = networkIdentity(request);
        // A missing type can move repeated requests between these buckets. Neither
        // their counts nor fingerprints establish a change to that typed group.
        if (projection.ambiguousIdentities.has(identity))
            return "continue";
        var shapes = sources.get(identity);
        var values = (_a = grouped.get(identity)) !== null && _a !== void 0 ? _a : [];
        var response = {};
        for (var _e = 0, _f = (_b = projection.metadataFields.get(identity)) !== null && _b !== void 0 ? _b : []; _e < _f.length; _e++) {
            var field = _f[_e];
            response[field] = request[field];
        }
        values.push((0, canonicalDigest_js_1.digestCanonicalValue)(__assign(__assign(__assign(__assign({}, response), { redirects: ((_c = request.redirects) !== null && _c !== void 0 ? _c : []).map(function (_a, index) {
                var _b;
                var _requestTimestamp = _a.request_timestamp, _redirectEventTimestamp = _a.redirect_event_timestamp, redirect = __rest(_a, ["request_timestamp", "redirect_event_timestamp"]);
                var response = {};
                for (var _i = 0, _c = (_b = projection.metadataFields.get(redirectNetworkIdentity(identity, index))) !== null && _b !== void 0 ? _b : []; _i < _c.length; _i++) {
                    var field = _c[_i];
                    if (redirect[field] !== null)
                        response[field] = redirect[field];
                }
                return __assign({ url: redirect.url, response_url: redirect.response_url, method: redirect.method }, response);
            }), initiator: request.initiator }), ((shapes === null || shapes === void 0 ? void 0 : shapes.request) === true
            ? { request_shape: request.body_shapes.request }
            : {})), ((shapes === null || shapes === void 0 ? void 0 : shapes.response) === true
            ? { response_shape: request.body_shapes.response }
            : {}))));
        grouped.set(identity, values);
    };
    for (var _i = 0, _d = inspection.network.requests; _i < _d.length; _i++) {
        var request = _d[_i];
        _loop_1(request);
    }
    return new Map(__spreadArray([], grouped, true).map(function (_a) {
        var identity = _a[0], values = _a[1];
        return [
            identity,
            (0, canonicalDigest_js_1.digestCanonicalValue)(
            // Repeated samples do not establish multiplicity across omissions;
            // keep their known content without interpreting missing rows as change.
            (projection.inventoryComplete ? values : __spreadArray([], new Set(values), true)).sort()),
        ];
    }));
};
var webSocketGroups = function (inspection) {
    var groups = new Map();
    for (var _i = 0, _a = inspection.network.websocket_connections; _i < _a.length; _i++) {
        var connection = _a[_i];
        var stream = (0, canonicalDigest_js_1.digestCanonicalValue)(connection.events.map(function (_a) {
            var direction = _a.direction, opcode = _a.opcode;
            return ({
                direction: direction,
                opcode: opcode,
            });
        }));
        var key = (0, canonicalDigest_js_1.digestCanonicalValue)({ url: connection.url, stream: stream });
        var previous = groups.get(key);
        if (previous !== undefined)
            previous.connections.push(connection);
        else
            groups.set(key, {
                url: connection.url,
                stream: stream,
                connections: [connection],
            });
    }
    return groups;
};
var webSocketMetadataMap = function (groups) {
    var _a;
    var byUrl = new Map();
    for (var _i = 0, _b = groups.values(); _i < _b.length; _i++) {
        var group = _b[_i];
        var streams = (_a = byUrl.get(group.url)) !== null && _a !== void 0 ? _a : [];
        for (var index = 0; index < group.connections.length; index += 1)
            streams.push(group.stream);
        byUrl.set(group.url, streams);
    }
    return new Map(__spreadArray([], byUrl, true).map(function (_a) {
        var url = _a[0], streams = _a[1];
        return [
            "ws_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(url)),
            (0, canonicalDigest_js_1.digestCanonicalValue)(streams.sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints)),
        ];
    }));
};
var webSocketPayloadMaps = function (beforeGroups, afterGroups, selected) {
    var _a, _b;
    var left = new Map();
    var right = new Map();
    var _loop_2 = function (groupKey, beforeGroup) {
        var afterGroup = afterGroups.get(groupKey);
        if (afterGroup === undefined ||
            beforeGroup.connections.length !== afterGroup.connections.length)
            return "continue";
        var eventCount = (_b = (_a = beforeGroup.connections[0]) === null || _a === void 0 ? void 0 : _a.events.length) !== null && _b !== void 0 ? _b : 0;
        var comparableBytes = new Set();
        var comparableShapes = new Set();
        var _loop_3 = function (index) {
            if (beforeGroup.connections.every(function (connection) { var _a; return ((_a = connection.events[index]) === null || _a === void 0 ? void 0 : _a.payload_bytes) !== null; }) &&
                afterGroup.connections.every(function (connection) { var _a; return ((_a = connection.events[index]) === null || _a === void 0 ? void 0 : _a.payload_bytes) !== null; }))
                comparableBytes.add(index);
            // Compare only when every same-metadata connection has shape evidence
            // on both sides; this avoids assigning an unknown shape to a known one.
            if (selected &&
                beforeGroup.connections.every(function (connection) { var _a; return ((_a = connection.events[index]) === null || _a === void 0 ? void 0 : _a.payload_shape) !== null; }) &&
                afterGroup.connections.every(function (connection) { var _a; return ((_a = connection.events[index]) === null || _a === void 0 ? void 0 : _a.payload_shape) !== null; }))
                comparableShapes.add(index);
        };
        for (var index = 0; index < eventCount; index += 1) {
            _loop_3(index);
        }
        if (comparableBytes.size === 0 && comparableShapes.size === 0)
            return "continue";
        var project = function (group) {
            return (0, canonicalDigest_js_1.digestCanonicalValue)(group.connections
                .map(function (connection) {
                return connection.events.map(function (event, index) {
                    var comparablePayload = {};
                    if (comparableBytes.has(index))
                        comparablePayload.payload_bytes = event.payload_bytes;
                    if (comparableShapes.has(index))
                        comparablePayload.payload_shape = event.payload_shape;
                    return Object.keys(comparablePayload).length === 0
                        ? null
                        : comparablePayload;
                });
            })
                .map(function (stream) { return (0, canonicalDigest_js_1.digestCanonicalValue)(stream); })
                .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints));
        };
        var identity = "wss_".concat(groupKey);
        left.set(identity, project(beforeGroup));
        right.set(identity, project(afterGroup));
    };
    for (var _i = 0, beforeGroups_1 = beforeGroups; _i < beforeGroups_1.length; _i++) {
        var _c = beforeGroups_1[_i], groupKey = _c[0], beforeGroup = _c[1];
        _loop_2(groupKey, beforeGroup);
    }
    return [left, right];
};
var webMcpDimension = function (before, after) {
    var _a;
    var afterTools = new Map(after === null || after === void 0 ? void 0 : after.tools.items.map(function (tool) { return [tool.tool_key, tool]; }));
    var unknownHints = new Set(((_a = before === null || before === void 0 ? void 0 : before.tools.items) !== null && _a !== void 0 ? _a : [])
        .filter(function (tool) {
        var other = afterTools.get(tool.tool_key);
        return (other !== undefined &&
            (tool.annotations.consequential === undefined ||
                other.annotations.consequential === undefined));
    })
        .map(function (tool) { return tool.tool_key; }));
    var project = function (discovery) {
        var _a;
        return keyed(((_a = discovery === null || discovery === void 0 ? void 0 : discovery.tools.items) !== null && _a !== void 0 ? _a : []).map(function (tool) {
            if (!unknownHints.has(tool.tool_key))
                return tool;
            var _a = tool.annotations, _unknown = _a.consequential, annotations = __rest(_a, ["consequential"]);
            return __assign(__assign({}, tool), { annotations: annotations });
        }), function (tool) { return tool.tool_key; });
    };
    var result = compareDimension(project(before), project(after), webMcpComplete(before) && webMcpComplete(after), "WebMCP discovery was unavailable or incomplete in at least one capture.");
    return result.status === "unchanged" && unknownHints.size > 0
        ? __assign(__assign({}, result), { status: "unknown", reason: "Consequential annotations were not recorded or were invalid in at least one capture." }) : result;
};
var webMcpComplete = function (discovery) {
    return discovery !== null &&
        discovery.status === "available" &&
        !incompleteSections(discovery.completeness).has("webmcp_tools");
};
var sectionsComplete = function (inspection, sections) {
    var incomplete = incompleteSections(inspection.completeness);
    return sections.every(function (section) { return !incomplete.has(section); });
};
var incompleteSections = function (completeness) {
    return new Set(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], completeness.policy_filtered_sections, true), completeness.attach_limited_sections, true), completeness.truncated_sections, true), completeness.unavailable_sections, true));
};
/** Whole-collection digest differences cannot prove a change across omissions. */
var compareAggregate = function (identity, before, after, complete, reason) {
    return compareDimension(complete ? singleton(identity, (0, canonicalDigest_js_1.digestCanonicalValue)(before)) : new Map(), complete ? singleton(identity, (0, canonicalDigest_js_1.digestCanonicalValue)(after)) : new Map(), complete, reason);
};
var domDimension = function (before, after) {
    var beforeFrames = (0, webCaptureFrameComparison_js_1.fingerprintWebCaptureFrames)(before.frames);
    var afterFrames = (0, webCaptureFrameComparison_js_1.fingerprintWebCaptureFrames)(after.frames);
    var nodesComplete = [before, after].every(function (inspection) {
        return sectionsComplete(inspection, ["dom"]) &&
            inspection.dom.total_nodes === inspection.dom.nodes.length;
    });
    var framesComplete = beforeFrames !== null &&
        afterFrames !== null &&
        [before, after].every(function (inspection) {
            return sectionsComplete(inspection, ["frames"]);
        });
    var changes = [];
    if (nodesComplete &&
        (0, canonicalDigest_js_1.digestCanonicalValue)(before.dom.nodes) !==
            (0, canonicalDigest_js_1.digestCanonicalValue)(after.dom.nodes))
        changes.push({ identity: "document", change: "modified" });
    if (framesComplete && beforeFrames !== afterFrames)
        changes.push({ identity: "frames", change: "modified" });
    if (changes.length > 0)
        return {
            status: "changed",
            total_changes: changes.length,
            changes: changes,
            reason: null,
        };
    return nodesComplete && framesComplete
        ? { status: "unchanged", total_changes: 0, changes: [], reason: null }
        : {
            status: "unknown",
            total_changes: 0,
            changes: [],
            reason: "DOM or frame capture was incomplete, or frame ancestry was unresolved in at least one observation.",
        };
};
var scriptProjection = function (script) { return ({
    script_key: script.script_key,
    url: script.url,
    cdp_hash: script.cdp_hash,
    length: script.length,
    is_module: script.is_module,
    language: script.language,
    source_map_url: script.source_map_url,
}); };
var metadataProjection = function (inspection) { return ({
    responses: inspection.metadata.responses
        .map(function (_a) {
        var _requestId = _a.request_id, response = __rest(_a, ["request_id"]);
        return response;
    })
        .map(function (value) { return (0, canonicalDigest_js_1.digestCanonicalValue)(value); })
        .sort(),
    dom_urls: inspection.metadata.dom_urls
        .map(function (value) { return (0, canonicalDigest_js_1.digestCanonicalValue)(value); })
        .sort(),
    agent_hints: inspection.metadata.agent_hints
        .map(function (value) { return (0, canonicalDigest_js_1.digestCanonicalValue)(value); })
        .sort(),
    excluded_dom_urls: inspection.metadata.excluded_dom_urls,
    headers_allowlisted: inspection.metadata.headers_allowlisted,
}); };
var singleton = function (key, value) {
    return new Map([[key, value]]);
};
var accessibilityComparable = function (inspection) {
    var text = inspection.accessibility.text_capture.status === "included" &&
        inspection.accessibility.text_capture.excluded_fields === 0;
    var completeness = inspection.completeness;
    var exclusions = completeness.excluded.filter(function (_a) {
        var section = _a.section;
        return section === "accessibility";
    });
    var textOnlyPolicyFilter = inspection.accessibility.text_capture.status === "not_approved" &&
        exclusions.length > 0 &&
        exclusions.every(function (_a) {
            var reason = _a.reason;
            return reason === "not_approved";
        });
    var nodes = [
        completeness.truncated_sections,
        completeness.unavailable_sections,
        completeness.attach_limited_sections,
    ].every(function (sections) { return !sections.includes("accessibility"); }) &&
        (!completeness.policy_filtered_sections.includes("accessibility") ||
            textOnlyPolicyFilter) &&
        inspection.accessibility.total_nodes ===
            inspection.accessibility.nodes.length;
    var complete = text && nodes;
    return { text: text, nodes: nodes, complete: complete };
};
var accessibilityProjection = function (accessibility, includeText) {
    var nodeIndexes = new Map(accessibility.nodes.map(function (node, index) { return [node.node_id, index]; }));
    return {
        total_nodes: accessibility.total_nodes,
        nodes: accessibility.nodes.map(function (node) {
            var _a;
            return (__assign({ parent_index: node.parent_id === null
                    ? null
                    : ((_a = nodeIndexes.get(node.parent_id)) !== null && _a !== void 0 ? _a : -1), role: node.role, ignored: node.ignored, states: node.states }, (includeText
                ? { name: node.name, description: node.description }
                : {})));
        }),
    };
};
var storageKeysComparable = function (inspection) {
    return sectionsComplete(inspection, ["storage_keys"]);
};
var storageComparable = function (before, after, keysComplete, usageComplete) {
    return keysComplete &&
        usageComplete &&
        before.storage.fingerprints_complete &&
        after.storage.fingerprints_complete;
};
var storageMap = function (storage, includeKeys, includeUsage, fingerprintIdentities) {
    var map = new Map([
        [
            "storage:summary",
            (0, canonicalDigest_js_1.digestCanonicalValue)(__assign({ origin: storage.origin, values_redacted: storage.values_redacted }, (includeUsage
                ? {
                    usage_bytes: storage.usage_bytes,
                    quota_bytes: storage.quota_bytes,
                }
                : {}))),
        ],
    ]);
    var add = function (kind, keys) {
        for (var _i = 0, keys_1 = keys; _i < keys_1.length; _i++) {
            var key = keys_1[_i];
            map.set("storage:".concat(kind, ":").concat(key), (0, canonicalDigest_js_1.digestCanonicalValue)(key));
        }
    };
    if (includeKeys) {
        add("local_storage", storage.local_storage_keys);
        add("session_storage", storage.session_storage_keys);
        add("indexed_db", storage.indexed_db_names);
        add("cache", storage.cache_names);
    }
    for (var _i = 0, _a = storage.content_fingerprints; _i < _a.length; _i++) {
        var fingerprint = _a[_i];
        var identity = "".concat(fingerprint.scope, ":").concat(fingerprint.identity_sha256);
        if (!fingerprintIdentities.has(identity))
            continue;
        map.set("storage:content:".concat(identity), (0, canonicalDigest_js_1.digestCanonicalValue)(fingerprint.value_sha256));
    }
    return map;
};
var storageFingerprintIdentities = function (before, after) {
    var beforeComplete = completeStorageFingerprints(before);
    var afterComplete = completeStorageFingerprints(after);
    if (before.fingerprints_complete && after.fingerprints_complete)
        return new Set(__spreadArray(__spreadArray([], beforeComplete.keys(), true), afterComplete.keys(), true));
    return new Set(__spreadArray([], beforeComplete.keys(), true).filter(function (identity) {
        return afterComplete.has(identity);
    }));
};
var completeStorageFingerprints = function (storage) {
    return new Map(storage.content_fingerprints
        .filter(function (_a) {
        var complete = _a.complete;
        return complete;
    })
        .map(function (_a) {
        var scope = _a.scope, identity_sha256 = _a.identity_sha256, value_sha256 = _a.value_sha256;
        return [
            "".concat(scope, ":").concat(identity_sha256),
            value_sha256,
        ];
    }));
};
