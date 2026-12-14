"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.memberDeclaringTypeRowLookup = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedMemberPointers_js_1 = require("./ManagedMemberPointers.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var lookups = new WeakMap();
/** One first-match TypeDef owner per physical member, shared by every inspection facet. */
var memberDeclaringTypeRowLookup = function (bytes, layout, table, facts) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
    var byTable = lookups.get(facts);
    var cached = byTable === null || byTable === void 0 ? void 0 : byTable.get(table);
    if (cached instanceof ManagedReaderFailure_js_1.ManagedReaderFailure)
        throw cached;
    if (cached !== undefined)
        return cached;
    if (byTable === undefined) {
        byTable = new Map();
        lookups.set(facts, byTable);
    }
    try {
        var positionOf_1 = (0, ManagedMemberPointers_js_1.memberListRowLookup)(bytes, layout, table);
        var positions = (_b = (_a = (0, ManagedMemberPointers_js_1.memberListTable)(layout, table)) === null || _a === void 0 ? void 0 : _a.rowCount) !== null && _b !== void 0 ? _b : 0;
        var types = (_d = (_c = layout.table(2)) === null || _c === void 0 ? void 0 : _c.rowCount) !== null && _d !== void 0 ? _d : 0;
        (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve((2 * positions + 3) * Uint32Array.BYTES_PER_ELEMENT + 256, (_f = (_e = layout.table(2)) === null || _e === void 0 ? void 0 : _e.offset) !== null && _f !== void 0 ? _f : null);
        var owners_1 = new Uint32Array(positions + 1);
        // Skip already-owned positions so overlapping malformed lists remain near-linear.
        var next_1 = Uint32Array.from({ length: positions + 2 }, function (_, p) { return p; });
        var unowned = function (position) {
            var _a, _b;
            var root = position;
            while (next_1[root] !== root)
                root = (_a = next_1[root]) !== null && _a !== void 0 ? _a : root;
            for (var p = position; p !== root;) {
                var following = (_b = next_1[p]) !== null && _b !== void 0 ? _b : root;
                next_1[p] = root;
                p = following;
            }
            return root;
        };
        for (var row = 1; row <= types; row += 1) {
            var memberStart = table === 4
                ? (_g = facts.entries[row - 1]) === null || _g === void 0 ? void 0 : _g.field
                : (_h = facts.entries[row - 1]) === null || _h === void 0 ? void 0 : _h.method;
            var start = (_j = memberStart === null || memberStart === void 0 ? void 0 : memberStart.start.value) !== null && _j !== void 0 ? _j : null;
            var end = (_k = memberStart === null || memberStart === void 0 ? void 0 : memberStart.end) !== null && _k !== void 0 ? _k : null;
            // A malformed endpoint makes this entire interval uncertain. In
            // particular, zero must not become row one through owner-side clamping.
            if (start !== null && end !== null) {
                var limit = Math.min(end, positions + 1);
                for (var p = unowned(Math.min(start, positions + 1)); p < limit; p = unowned(p + 1)) {
                    owners_1[p] = row;
                    next_1[p] = p + 1;
                }
            }
        }
        var definitions_1 = (_m = (_l = layout.table(table)) === null || _l === void 0 ? void 0 : _l.rowCount) !== null && _m !== void 0 ? _m : 0;
        var lookup = function (definition) {
            var _a;
            return definition < 1 || definition > definitions_1
                ? 0
                : ((_a = owners_1[positionOf_1(definition)]) !== null && _a !== void 0 ? _a : 0);
        };
        byTable.set(table, lookup);
        return lookup;
    }
    catch (cause) {
        // Replaying a malformed layout must neither rebuild nor charge the index again.
        if (cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure)
            byTable.set(table, cause);
        throw cause;
    }
};
exports.memberDeclaringTypeRowLookup = memberDeclaringTypeRowLookup;
