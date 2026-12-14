"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.planWebScriptExport = void 0;
var node_crypto_1 = require("node:crypto");
var urlComponents_js_1 = require("./urlComponents.js");
var hash = function (text) {
    return (0, node_crypto_1.createHash)("sha256").update(text).digest("hex");
};
var PORTABLE_SEGMENT = /^[A-Za-z0-9_~.-]+$/u;
var RESERVED_SEGMENT = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu;
/** Preserve safe URL layouts only when every captured path is unambiguous. */
var planWebScriptExport = function (scripts) {
    var candidates = scripts.map(candidatePath);
    var conflicts = conflictingPaths(candidates);
    return scripts.map(function (script, index) {
        var _a;
        if (script.content.state === "unavailable")
            return {
                script: script,
                record: {
                    source: script.source,
                    url: script.url,
                    content: script.content,
                },
            };
        var candidate = candidates[index];
        var reason = conflicts.has(index)
            ? "Captured paths collide by content version or file/directory prefix."
            : ((_a = candidate === null || candidate === void 0 ? void 0 : candidate.reason) !== null && _a !== void 0 ? _a : null);
        var path = reason === null ? candidate === null || candidate === void 0 ? void 0 : candidate.path : undefined;
        return {
            script: script,
            record: {
                source: script.source,
                url: script.url,
                content: {
                    state: "exported",
                    relative_path: path !== null && path !== void 0 ? path : "isolated/source-".concat(index + 1, "-").concat(hash(JSON.stringify(script.source)), ".js"),
                    layout: path === undefined ? "isolated" : "url-path",
                    layout_reason: reason,
                    sha256: script.content.sha256,
                    bytes: script.content.bytes.length,
                    media_type: script.content.media_type,
                    redacted: script.content.redacted,
                    representation: script.content.representation,
                },
            },
        };
    });
};
exports.planWebScriptExport = planWebScriptExport;
var candidatePath = function (script) {
    var url;
    try {
        url = new URL(script.url);
    }
    catch (_a) {
        return {
            reason: "Source has no absolute HTTP URL (for example an inline script).",
        };
    }
    if (url.protocol !== "http:" && url.protocol !== "https:")
        return { reason: "Source URL scheme has no local module layout mapping." };
    var parts = url.pathname.slice(1).split("/");
    if (!/\.(?:js|mjs|cjs)$/u.test(url.pathname) ||
        parts.some(function (part) {
            return !PORTABLE_SEGMENT.test(part) ||
                part === "." ||
                part === ".." ||
                part.endsWith(".") ||
                RESERVED_SEGMENT.test(part);
        }))
        return {
            reason: "URL path is not an ordinary portable JavaScript module path.",
        };
    return {
        path: "origins/".concat(hash(url.origin), "/").concat(parts.join("/")),
        reason: (0, urlComponents_js_1.urlDeclaresQueryOrFragment)(url) ||
            url.username !== "" ||
            url.password !== ""
            ? "URL query, fragment, or credentials cannot select a canonical local module."
            : null,
    };
};
// Register every exact prefix so a repeated path, or a file that is also a
// directory prefix, isolates every affected source. Case-distinct spellings
// stay distinct until the destination filesystem reports a collision.
var conflictingPaths = function (candidates) {
    var prefixes = new Map();
    candidates.forEach(function (_a, index) {
        var path = _a.path;
        if (path === undefined)
            return;
        var parts = path.split("/");
        parts.forEach(function (_, position) {
            var _a;
            var spelling = parts.slice(0, position + 1).join("/");
            var entry = (_a = prefixes.get(spelling)) !== null && _a !== void 0 ? _a : { indices: [], files: [] };
            entry.indices.push(index);
            if (position === parts.length - 1)
                entry.files.push(index);
            prefixes.set(spelling, entry);
        });
    });
    var conflicts = new Set();
    for (var _i = 0, _a = prefixes.values(); _i < _a.length; _i++) {
        var entry = _a[_i];
        if (entry.files.length > 1 ||
            (entry.files.length > 0 && entry.indices.length > entry.files.length))
            for (var _b = 0, _c = entry.indices; _b < _c.length; _b++) {
                var index = _c[_b];
                conflicts.add(index);
            }
    }
    return conflicts;
};
