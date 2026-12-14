"use strict";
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
exports.normalizeProcessSamples = exports.normalizeProcessText = exports.createBoundedProcessTextNormalizer = exports.createProcessTextNormalizer = exports.normalizeProcessElapsedTime = void 0;
var node_net_1 = require("node:net");
var createUtf8ByteCounter = function (maxBytes) {
    var bytes = 0;
    var pendingHighSurrogate = false;
    var addBytes = function (added) {
        if (bytes > maxBytes || added > maxBytes - bytes) {
            bytes = Number.POSITIVE_INFINITY;
            return;
        }
        bytes += added;
    };
    return {
        add: function (value) {
            if (bytes > maxBytes || value.length === 0)
                return;
            var index = 0;
            if (pendingHighSurrogate) {
                if (value.length > 0 && isLowSurrogate(value.charCodeAt(0))) {
                    addBytes(4);
                    index = 1;
                }
                else {
                    addBytes(3);
                }
                pendingHighSurrogate = false;
            }
            for (; index < value.length; index += 1) {
                var code = value.charCodeAt(index);
                if (code <= 0x7f)
                    addBytes(1);
                else if (code <= 0x7ff)
                    addBytes(2);
                else if (isHighSurrogate(code)) {
                    if (index + 1 === value.length) {
                        pendingHighSurrogate = true;
                    }
                    else if (isLowSurrogate(value.charCodeAt(index + 1))) {
                        addBytes(4);
                        index += 1;
                    }
                    else
                        addBytes(3);
                }
                else
                    addBytes(3);
                if (bytes > maxBytes)
                    return;
            }
        },
        finish: function () {
            if (pendingHighSurrogate)
                addBytes(3);
            return bytes;
        },
    };
};
var isHighSurrogate = function (code) {
    return code >= 0xd800 && code <= 0xdbff;
};
var isLowSurrogate = function (code) {
    return code >= 0xdc00 && code <= 0xdfff;
};
var boundedRegexReplace = function (value, matcher, replacement, maxBytes) {
    var _a;
    var byteCounter = createUtf8ByteCounter(maxBytes);
    var cursor = 0;
    var changed = false;
    matcher.lastIndex = 0;
    var match;
    while ((match = matcher.exec(value)) !== null) {
        var index = match.index;
        var matched = (_a = match[0]) !== null && _a !== void 0 ? _a : "";
        var nextCursor = index + matched.length;
        var replacementValue = replacement.apply(void 0, __spreadArray([matched], match.slice(1), false));
        changed || (changed = replacementValue !== matched);
        byteCounter.add(value.slice(cursor, index));
        byteCounter.add(replacementValue);
        cursor = nextCursor;
    }
    byteCounter.add(value.slice(cursor));
    var bytes = byteCounter.finish();
    if (bytes > maxBytes) {
        return changed ? { state: "over_budget" } : { state: "unchanged", value: value };
    }
    if (!changed)
        return { state: "unchanged", value: value };
    matcher.lastIndex = 0;
    var normalized = value.replace(matcher, replacement);
    return {
        state: "bounded",
        value: normalized,
        utf8Bytes: bytes,
    };
};
var boundedLiteralReplace = function (value, pattern, replacement, maxBytes) {
    var byteCounter = createUtf8ByteCounter(maxBytes);
    var cursor = 0;
    if (pattern === "") {
        if (replacement === "")
            return { state: "unchanged", value: value };
        for (var index_1 = 0; index_1 < value.length; index_1 += 1) {
            byteCounter.add(replacement);
            byteCounter.add(value.slice(index_1, index_1 + 1));
        }
        byteCounter.add(replacement);
        var bytes_1 = byteCounter.finish();
        if (bytes_1 > maxBytes)
            return { state: "over_budget" };
        return {
            state: "bounded",
            value: value.replaceAll(pattern, function () { return replacement; }),
            utf8Bytes: bytes_1,
        };
    }
    if (pattern === replacement)
        return { state: "unchanged", value: value };
    var index = value.indexOf(pattern, cursor);
    if (index === -1)
        return { state: "unchanged", value: value };
    while (index !== -1) {
        byteCounter.add(value.slice(cursor, index));
        byteCounter.add(replacement);
        cursor = index + pattern.length;
        index = value.indexOf(pattern, cursor);
    }
    byteCounter.add(value.slice(cursor));
    var bytes = byteCounter.finish();
    if (bytes > maxBytes)
        return { state: "over_budget" };
    return {
        state: "bounded",
        value: value.replaceAll(pattern, function () { return replacement; }),
        utf8Bytes: bytes,
    };
};
var boundedIdentity = function (value, maxBytes) {
    var utf8Bytes = Buffer.byteLength(value);
    return utf8Bytes <= maxBytes
        ? { state: "bounded", value: value, utf8Bytes: utf8Bytes }
        : { state: "unchanged", value: value };
};
/** Bucket one elapsed process-capture timestamp under scenario normalization. */
var normalizeProcessElapsedTime = function (elapsedMs, timeBucketMs) { return Math.floor(elapsedMs / timeBucketMs) * timeBucketMs; };
exports.normalizeProcessElapsedTime = normalizeProcessElapsedTime;
/** Prepare capture-local matchers while retaining a live terminal PID lookup. */
var createProcessTextNormalizer = function (scenario, temporaryRoot, pid) {
    var normalizePaths = scenario.normalization.paths
        ? createPathNormalizer(scenario, temporaryRoot)
        : function (value) { return value; };
    var previousPid;
    var normalizePids = function (value) { return value; };
    return function (value) {
        var normalized = normalizePaths(value);
        if (scenario.normalization.ports)
            normalized = normalizePortTokens(normalized);
        if (scenario.normalization.pids) {
            var currentPid = typeof pid === "number" ? pid : pid();
            if (currentPid !== previousPid) {
                previousPid = currentPid;
                normalizePids = createPidNormalizer([currentPid]);
            }
            normalized = normalizePids(normalized);
        }
        var _loop_1 = function (pattern) {
            normalized = normalized.replaceAll(pattern.pattern, function () { return pattern.replacement; });
        };
        for (var _i = 0, _a = scenario.normalization.patterns; _i < _a.length; _i++) {
            var pattern = _a[_i];
            _loop_1(pattern);
        }
        return normalized;
    };
};
exports.createProcessTextNormalizer = createProcessTextNormalizer;
/** Normalize terminal text without materializing an intermediate over its byte budget. */
var createBoundedProcessTextNormalizer = function (scenario, temporaryRoot, pid) {
    var pathRule = scenario.normalization.paths
        ? createPathRule(scenario, temporaryRoot)
        : undefined;
    var previousPid;
    var pidMatcher;
    return function (value, maxBytes) {
        var normalized = value;
        var apply = function (result) {
            if (result.state === "over_budget")
                return false;
            if (result.state === "bounded")
                normalized = result.value;
            return true;
        };
        if (pathRule !== undefined) {
            if (!apply(boundedRegexReplace(normalized, pathRule.matcher, pathRule.replace, maxBytes)))
                return { state: "over_budget" };
        }
        if (scenario.normalization.ports) {
            if (!apply(normalizePortsBounded(normalized, maxBytes)))
                return { state: "over_budget" };
        }
        if (scenario.normalization.pids) {
            var currentPid = typeof pid === "number" ? pid : pid();
            if (currentPid !== previousPid) {
                previousPid = currentPid;
                pidMatcher = createPidMatcher([currentPid]);
            }
            if (pidMatcher !== undefined) {
                if (!apply(boundedRegexReplace(normalized, pidMatcher, function () { return "<pid>"; }, maxBytes)))
                    return { state: "over_budget" };
            }
        }
        for (var _i = 0, _a = scenario.normalization.patterns; _i < _a.length; _i++) {
            var pattern = _a[_i];
            if (!apply(boundedLiteralReplace(normalized, pattern.pattern, pattern.replacement, maxBytes)))
                return { state: "over_budget" };
        }
        return boundedIdentity(normalized, maxBytes).state === "bounded"
            ? {
                state: "normalized",
                value: normalized,
                utf8Bytes: Buffer.byteLength(normalized),
            }
            : { state: "over_budget" };
    };
};
exports.createBoundedProcessTextNormalizer = createBoundedProcessTextNormalizer;
/** Normalize one payload when its caller does not retain a capture-local matcher. */
var normalizeProcessText = function (value, scenario, temporaryRoot, pid) { return (0, exports.createProcessTextNormalizer)(scenario, temporaryRoot, pid)(value); };
exports.normalizeProcessText = normalizeProcessText;
/** Match original paths once, preferring the most specific selected identity. */
var createPathRule = function (scenario, temporaryRoot) {
    var aliases = new Map();
    var selected = __spreadArray([
        [temporaryRoot, "<temporary-root>"],
        [scenario.working_directory, "<working-directory>"],
        [scenario.executable, "<executable>"]
    ], scenario.filesystem_observation_paths.map(function (root, index) { return [
        root,
        "<filesystem-root-".concat(String(index), ">"),
    ]; }), true);
    for (var _i = 0, selected_1 = selected; _i < selected_1.length; _i++) {
        var _a = selected_1[_i], path = _a[0], alias = _a[1];
        if (path !== "" && !aliases.has(path))
            aliases.set(path, alias);
    }
    var paths = __spreadArray([], aliases.keys(), true).sort(function (left, right) { return right.length - left.length; });
    if (paths.length === 0)
        return undefined;
    var pattern = paths
        .map(function (path) { return path.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&"); })
        .join("|");
    var matcher = new RegExp(pattern, "gu");
    return {
        matcher: matcher,
        replace: function (path) { var _a; return (_a = aliases.get(path)) !== null && _a !== void 0 ? _a : path; },
    };
};
var createPathNormalizer = function (scenario, temporaryRoot) {
    var rule = createPathRule(scenario, temporaryRoot);
    if (rule === undefined)
        return function (value) { return value; };
    return function (value) { return value.replace(rule.matcher, rule.replace); };
};
// A port may end a sentence, but a period followed by a letter, digit, or
// underscore in any script continues a decimal, version, or host name and is
// not a port boundary.
// PTY chunks are normalized independently, so a period that ends the chunk
// stays unnormalized: its continuation may arrive in the next chunk.
var normalizePortTokens = function (value) {
    return value
        .replaceAll(PORT_ENDPOINT_MATCHER, portEndpointReplacement)
        .replaceAll(PORT_FIELD_MATCHER, portFieldReplacement);
};
var PORT_ENDPOINT_MATCHER = /(\b[a-z][a-z0-9+.-]*:\/\/[^\s/?#"'<>]+|\blocalhost|\b(?:\d{1,3}\.){3}\d{1,3}|\[[\da-f:.%]+\]):(\d{1,5})(?![\p{L}\p{N}_@:]|\.(?:[\p{L}\p{N}_]|$))/giu;
var PORT_FIELD_MATCHER = /(\b(?:port|tcp_port|udp_port|listen)\b["']?\s*[:=]\s*)(\d{1,5})(?![\p{L}\p{N}_]|\.(?:[\p{L}\p{N}_]|$))/giu;
var portEndpointReplacement = function (match, endpoint, port) {
    if (Number(port) > 65535)
        return match;
    var isEndpoint = endpoint.includes("://")
        ? URL.canParse("".concat(endpoint, ":").concat(port))
        : endpoint.toLowerCase() === "localhost" ||
            (0, node_net_1.isIP)(endpoint.replace(/^\[|\]$/gu, "")) !== 0;
    return isEndpoint ? "".concat(endpoint, ":<port>") : match;
};
var portFieldReplacement = function (match, prefix, port) {
    return Number(port) <= 65535 ? "".concat(prefix, "<port>") : match;
};
var normalizePortsBounded = function (value, maxBytes) {
    var endpoint = boundedRegexReplace(value, PORT_ENDPOINT_MATCHER, portEndpointReplacement, maxBytes);
    if (endpoint.state === "over_budget")
        return endpoint;
    var afterEndpoint = endpoint.state === "bounded" ? endpoint.value : value;
    return boundedRegexReplace(afterEndpoint, PORT_FIELD_MATCHER, portFieldReplacement, maxBytes);
};
/** Project sampled observations under the caller-selected normalization rules. */
var normalizeProcessSamples = function (samples, scenario, rootPid) {
    var identifiers = __spreadArray([
        rootPid
    ], samples.flatMap(function (sample) {
        var _a, _b;
        return [
            sample.pid,
            sample.parent_pid,
            (_a = sample.process_group_id) !== null && _a !== void 0 ? _a : 0,
            (_b = sample.session_id) !== null && _b !== void 0 ? _b : 0,
        ];
    }), true);
    var mapping = new Map();
    for (var _i = 0, identifiers_1 = identifiers; _i < identifiers_1.length; _i++) {
        var identifier = identifiers_1[_i];
        if (identifier > 0 && !mapping.has(identifier))
            mapping.set(identifier, mapping.size + 1);
    }
    var normalizeText = (0, exports.createProcessTextNormalizer)(scenario, "<no-temporary-root>", rootPid);
    var normalizeSamplePids = scenario.normalization.pids
        ? createPidNormalizer(identifiers)
        : undefined;
    var normalizeCommand = function (command) {
        var _a;
        var normalized = normalizeText(command);
        var withNormalizedPids = (_a = normalizeSamplePids === null || normalizeSamplePids === void 0 ? void 0 : normalizeSamplePids(normalized)) !== null && _a !== void 0 ? _a : normalized;
        return withNormalizedPids.trim();
    };
    return samples.map(function (sample) {
        var _a, _b, _c, _d;
        return ({
            at_ms: (0, exports.normalizeProcessElapsedTime)(sample.at_ms, scenario.normalization.time_bucket_ms),
            pid: scenario.normalization.pids
                ? ((_a = mapping.get(sample.pid)) !== null && _a !== void 0 ? _a : 1)
                : sample.pid,
            parent_pid: scenario.normalization.pids
                ? ((_b = mapping.get(sample.parent_pid)) !== null && _b !== void 0 ? _b : 0)
                : sample.parent_pid,
            process_group_id: !scenario.normalization.pids || sample.process_group_id === null
                ? sample.process_group_id
                : ((_c = mapping.get(sample.process_group_id)) !== null && _c !== void 0 ? _c : 0),
            session_id: !scenario.normalization.pids || sample.session_id === null
                ? sample.session_id
                : ((_d = mapping.get(sample.session_id)) !== null && _d !== void 0 ? _d : 0),
            command: normalizeCommand(sample.command),
        });
    });
};
exports.normalizeProcessSamples = normalizeProcessSamples;
var createPidNormalizer = function (identifiers) {
    var matcher = createPidMatcher(identifiers);
    if (matcher === undefined)
        return function (value) { return value; };
    return function (value) { return value.replace(matcher, "<pid>"); };
};
var createPidMatcher = function (identifiers) {
    var tokens = __spreadArray([], new Set(identifiers), true).filter(function (identifier) { return Number.isSafeInteger(identifier) && identifier > 0; })
        .sort(function (left, right) { return right - left; })
        .map(String);
    if (tokens.length === 0)
        return undefined;
    return new RegExp("(?<!\\d)(?:".concat(tokens.join("|"), ")(?!\\d)"), "gu");
};
