"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isPortableAbsoluteReferenceTarget = exports.createReferenceSourcePathLookup = void 0;
var node_path_1 = require("node:path");
/**
 * Reference inventories retain filesystem spelling. Prefer that exact identity;
 * canonical Unicode equivalence is a fallback only when it identifies one entry.
 */
var createReferenceSourcePathLookup = function (paths) {
    var exact = new Set(paths);
    var canonical = new Map();
    for (var _i = 0, exact_1 = exact; _i < exact_1.length; _i++) {
        var path = exact_1[_i];
        var key = path.normalize("NFC");
        canonical.set(key, canonical.has(key) ? null : path);
    }
    var equivalent = function (path) { var _a; return (_a = canonical.get(path.normalize("NFC"))) !== null && _a !== void 0 ? _a : undefined; };
    var has = function (path) {
        return exact.has(path) || canonical.has(path.normalize("NFC"));
    };
    var resolve = function (path) {
        return exact.has(path) ? path : equivalent(path);
    };
    return {
        has: has,
        resolve: resolve,
        resolveCandidates: function (candidates) {
            var _a;
            return (_a = candidates.find(function (path) { return exact.has(path); })) !== null && _a !== void 0 ? _a : candidates.map(equivalent).find(function (path) { return path !== undefined; });
        },
        resolveAncestor: function (path) {
            for (var candidate = path; candidate !== "." && candidate !== "/"; candidate = node_path_1.posix.dirname(candidate)) {
                var found = resolve(candidate);
                if (found !== undefined)
                    return found;
            }
            return undefined;
        },
    };
};
exports.createReferenceSourcePathLookup = createReferenceSourcePathLookup;
/** Symlink evidence can originate on a different OS from the graph reader. */
var isPortableAbsoluteReferenceTarget = function (target) {
    return target.startsWith("/") ||
        /^[A-Za-z]:[\\/]/u.test(target) ||
        /^\\\\[^\\/]+[\\/][^\\/]+/u.test(target);
};
exports.isPortableAbsoluteReferenceTarget = isPortableAbsoluteReferenceTarget;
