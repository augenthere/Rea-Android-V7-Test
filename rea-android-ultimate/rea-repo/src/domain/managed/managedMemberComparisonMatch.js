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
exports.parseManagedMemberEvidence = exports.keyMembers = exports.identityOf = exports.sha256 = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var managedArtifact_js_1 = require("./managedArtifact.js");
var managedInspectionEvidence_js_1 = require("./managedInspectionEvidence.js");
var managedMemberSignatureIdentity_js_1 = require("./managedMemberSignatureIdentity.js");
var sha256 = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("Managed comparison canonicalization failed");
    return (0, node_crypto_1.createHash)("sha256").update(serialized).digest("hex");
};
exports.sha256 = sha256;
var keyMethod = function (item, declared) { return ({
    item: item,
    identity: (0, exports.identityOf)({ declaring_type: declared(item), name: item.name }),
    identityUnavailable: declared(item) === null,
    signatureId: (0, managedMemberSignatureIdentity_js_1.signatureIdentity)(item.signature),
    exactKey: item.body.status === "present" &&
        item.body.il_sha256 !== null &&
        item.body.normalized_il_sha256 !== null
        ? (0, exports.sha256)([
            "method-exact",
            (0, managedMemberSignatureIdentity_js_1.signatureIdentity)(item.signature),
            item.body.il_sha256,
            item.body.normalized_il_sha256,
        ])
        : null,
    // The blob, with type operands named, is the exact signature; decoding
    // only gates the shape keys.
    signatureKey: declared(item) === null
        ? null
        : (0, exports.sha256)([
            "method-signature",
            declared(item),
            item.name,
            (0, managedMemberSignatureIdentity_js_1.signatureIdentity)(item.signature),
        ]),
    structuralKey: item.signature.parse_status === "decoded" && item.body.status === "present"
        ? (0, exports.sha256)([
            "method-structural",
            // Decoded type strings carry build-local rows; the identity names them.
            (0, managedMemberSignatureIdentity_js_1.signatureIdentity)(item.signature),
            item.body.status,
            item.body.header_format,
            item.body.il_size,
            item.body.max_stack,
            item.body.init_locals,
            item.body.opcode_counts,
            item.body.anchors.map(function (_a) {
                var opcode = _a.opcode, operand_kind = _a.operand_kind, operand = _a.operand;
                return [
                    opcode,
                    operand_kind,
                    operand_kind === "constant" ? operand : null,
                ];
            }),
            item.body.exception_regions.map(function (region) { return [
                region.flags,
                region.try_length,
                region.handler_length,
                region.class_token === null ? null : "type-token",
                region.filter_offset === null ? null : "filter",
            ]; }),
        ])
        : null,
}); };
var keyField = function (item, declared) { return ({
    item: item,
    identity: (0, exports.identityOf)({ declaring_type: declared(item), name: item.name }),
    identityUnavailable: declared(item) === null,
    signatureId: (0, managedMemberSignatureIdentity_js_1.signatureIdentity)(item.signature),
    exactKey: item.signature.parse_status === "decoded"
        ? (0, exports.sha256)(["field-exact", (0, managedMemberSignatureIdentity_js_1.signatureIdentity)(item.signature)])
        : null,
    // Only an undecoded field reaches this round: a decoded field with the
    // same signature already met its counterpart in the exact round.
    signatureKey: declared(item) === null
        ? null
        : (0, exports.sha256)([
            "field-signature",
            declared(item),
            item.name,
            (0, managedMemberSignatureIdentity_js_1.signatureIdentity)(item.signature),
        ]),
    structuralKey: (0, exports.sha256)([
        "field-structural",
        item.signature.kind,
        item.signature.field_type,
        item.flags,
    ]),
}); };
var matchMethods = function (left, right) {
    return matchByKeys({
        left: left,
        right: right,
        rounds: [
            {
                basis: "exact-il-signature",
                key: declaredAs(function (_a) {
                    var exactKey = _a.exactKey;
                    return exactKey;
                }),
            },
            {
                basis: "exact-signature",
                key: function (_a) {
                    var signatureKey = _a.signatureKey;
                    return signatureKey;
                },
                competitionKey: function (_a) {
                    var signatureId = _a.signatureId;
                    return signatureId;
                },
            },
            {
                basis: "structural-method-shape",
                // An unresolved owner has no declared shape match to prove.
                key: declaredAs(function (keyed) {
                    return keyed.identityUnavailable ? null : keyed.structuralKey;
                }),
                competitionKey: function (_a) {
                    var structuralKey = _a.structuralKey;
                    return structuralKey;
                },
            },
            {
                basis: "exact-il-signature",
                key: function (_a) {
                    var exactKey = _a.exactKey;
                    return exactKey;
                },
                remap: true,
            },
            {
                basis: "structural-method-shape",
                key: function (_a) {
                    var structuralKey = _a.structuralKey;
                    return structuralKey;
                },
                competitionKey: function (_a) {
                    var structuralKey = _a.structuralKey;
                    return structuralKey;
                },
                remap: true,
            },
        ],
    });
};
var matchFields = function (left, right) {
    return matchByKeys({
        left: left,
        right: right,
        rounds: [
            {
                basis: "field-signature",
                key: declaredAs(function (_a) {
                    var exactKey = _a.exactKey;
                    return exactKey;
                }),
            },
            {
                basis: "exact-signature",
                key: function (_a) {
                    var signatureKey = _a.signatureKey;
                    return signatureKey;
                },
                competitionKey: function (_a) {
                    var signatureId = _a.signatureId;
                    return signatureId;
                },
            },
            {
                basis: "field-signature",
                key: function (_a) {
                    var exactKey = _a.exactKey;
                    return exactKey;
                },
                remap: true,
            },
        ],
    });
};
var identityOf = function (_a) {
    var declaring_type = _a.declaring_type, name = _a.name;
    return (0, exports.sha256)([declaring_type, name]);
};
exports.identityOf = identityOf;
/** Narrow a key to members of one declared type and name. */
var declaredAs = function (key) {
    return function (item) {
        var value = key(item);
        return value === null || item.identityUnavailable
            ? null
            : (0, exports.sha256)([item.identity, value]);
    };
};
var matchByKeys = function (_a) {
    var _b;
    var left = _a.left, right = _a.right, rounds = _a.rounds;
    var usedLeft = new Set();
    var usedRight = new Set();
    var pairedLeft = new Set();
    var pairedRight = new Set();
    var pairs = [];
    var ambiguous = [];
    for (var _i = 0, rounds_1 = rounds; _i < rounds_1.length; _i++) {
        var round = rounds_1[_i];
        var competitionKey = (_b = round.competitionKey) !== null && _b !== void 0 ? _b : (function (item) { return item.exactKey; });
        var unpairedLeft = unpairedOf(left, pairedLeft);
        var unpairedRight = unpairedOf(right, pairedRight);
        var declarable = declaredCandidates(unpairedLeft, unpairedRight, competitionKey);
        var openLeft = left.filter(function (item) { return !usedLeft.has(item); });
        var openRight = right.filter(function (item) { return !usedRight.has(item); });
        // Only open candidates can justify overriding a held declared identity:
        // consumed ambiguous rows remain identity barriers, but cannot join a
        // later remap group to establish its ambiguity.
        var remapContested = round.remap === true
            ? ownerlessContested([openLeft, openRight], competitionKey)
            : new Set();
        var leftGroups = groupBy(round.remap === true
            ? remappable(openLeft, unpairedRight, competitionKey, remapContested)
            : openLeft.filter(declarable), round.key);
        var rightGroups = groupBy(round.remap === true
            ? remappable(openRight, unpairedLeft, competitionKey, remapContested)
            : openRight.filter(declarable), round.key);
        for (var _c = 0, leftGroups_1 = leftGroups; _c < leftGroups_1.length; _c++) {
            var _d = leftGroups_1[_c], key = _d[0], leftItems = _d[1];
            var rightItems = rightGroups.get(key);
            if (rightItems === undefined)
                continue;
            // An unresolved owner may be either member's own counterpart, so a
            // remap group it joins stays ambiguous.
            var refused = round.remap === true &&
                __spreadArray(__spreadArray([], leftItems, true), rightItems, true).some(function (_a) {
                    var identityUnavailable = _a.identityUnavailable;
                    return identityUnavailable;
                });
            if (!refused && leftItems.length === 1 && rightItems.length === 1) {
                var leftItem = leftItems[0];
                var rightItem = rightItems[0];
                if (leftItem === undefined || rightItem === undefined)
                    continue;
                usedLeft.add(leftItem);
                usedRight.add(rightItem);
                pairedLeft.add(leftItem);
                pairedRight.add(rightItem);
                pairs.push({
                    left: leftItem,
                    right: rightItem,
                    basis: round.basis,
                    confidence: round.basis === "exact-il-signature" ||
                        round.basis === "exact-signature" ||
                        round.basis === "field-signature"
                        ? "exact"
                        : "high",
                });
            }
            else {
                for (var _e = 0, leftItems_1 = leftItems; _e < leftItems_1.length; _e++) {
                    var item = leftItems_1[_e];
                    usedLeft.add(item);
                }
                for (var _f = 0, rightItems_1 = rightItems; _f < rightItems_1.length; _f++) {
                    var item = rightItems_1[_f];
                    usedRight.add(item);
                }
                ambiguous.push({
                    left: leftItems,
                    right: rightItems,
                    basis: round.basis,
                });
            }
        }
    }
    // Contention can prevent a declared signature pair even when CIL/shape
    // evidence cannot form a later remap. Held ambiguities still contest
    // ownership; only proven pairs leave that evidence pool. Group only open
    // candidates so held members retain their original ambiguity and provenance.
    for (var _g = 0, _h = unresolvedSignatureAmbiguities(left.filter(function (item) { return !usedLeft.has(item); }), right.filter(function (item) { return !usedRight.has(item); }), ownerlessContested([unpairedOf(left, pairedLeft), unpairedOf(right, pairedRight)], function (member) { return member.signatureId; })); _g < _h.length; _g++) {
        var group = _h[_g];
        for (var _j = 0, _k = group.left; _j < _k.length; _j++) {
            var item = _k[_j];
            usedLeft.add(item);
        }
        for (var _l = 0, _m = group.right; _l < _m.length; _l++) {
            var item = _m[_l];
            usedRight.add(item);
        }
        ambiguous.push(group);
    }
    return {
        pairs: pairs,
        ambiguous: ambiguous,
        leftOnly: left.filter(function (item) { return !usedLeft.has(item); }),
        rightOnly: right.filter(function (item) { return !usedRight.has(item); }),
    };
};
/** Open signature choices contested by unresolved owners, including held rows. */
var unresolvedSignatureAmbiguities = function (left, right, contested) {
    var key = function (member) { var _a; return (_a = competitionIdentityKey(member, member.signatureId)) !== null && _a !== void 0 ? _a : ""; };
    var leftGroups = groupBy(left, key);
    var rightGroups = groupBy(right, key);
    var groups = [];
    for (var _i = 0, leftGroups_2 = leftGroups; _i < leftGroups_2.length; _i++) {
        var _a = leftGroups_2[_i], signature = _a[0], leftItems = _a[1];
        var rightItems = rightGroups.get(signature);
        if (!contested.has(signature) || rightItems === undefined)
            continue;
        groups.push({
            left: leftItems,
            right: rightItems,
            basis: "exact-signature",
        });
    }
    return groups;
};
var unpairedOf = function (items, paired) { return items.filter(function (item) { return !paired.has(item); }); };
/**
 * Round-specific evidence keys an unresolved owner competes for, paired with
 * its retained member name. Another same-name member on the same side can be
 * the unresolved row's owner; a different name cannot. Contested candidates
 * stay in remap rounds rather than pairing by declared identity.
 */
var competitionIdentityKey = function (member, evidenceKey) {
    return evidenceKey === null ? null : JSON.stringify([member.item.name, evidenceKey]);
};
var ownerlessContested = function (sides, keyOf) {
    var _a, _b;
    var contested = new Set();
    for (var _i = 0, sides_1 = sides; _i < sides_1.length; _i++) {
        var side = sides_1[_i];
        var seen = new Map();
        var ownerless = new Set();
        for (var _c = 0, side_1 = side; _c < side_1.length; _c++) {
            var member = side_1[_c];
            var key = competitionIdentityKey(member, keyOf(member));
            if (key === null)
                continue;
            seen.set(key, ((_a = seen.get(key)) !== null && _a !== void 0 ? _a : 0) + 1);
            if (member.identityUnavailable)
                ownerless.add(key);
        }
        for (var _d = 0, ownerless_1 = ownerless; _d < ownerless_1.length; _d++) {
            var key = ownerless_1[_d];
            if (((_b = seen.get(key)) !== null && _b !== void 0 ? _b : 0) > 1)
                contested.add(key);
        }
    }
    return contested;
};
/**
 * Members a remap round may group: an unresolved owner, which keeps its group
 * ambiguous; a member whose selected key an unresolved owner competes for, so the
 * group that preserved the base matcher's ambiguity can form; or no member of
 * the same declared identity left unpaired on the other side, whether
 * one-sided or in an ambiguous group. The sets are taken before grouping, so
 * no group order decides a remap.
 */
var remappable = function (items, others, keyOf, contested) {
    var kept = new Set(others.map(function (_a) {
        var identity = _a.identity;
        return identity;
    }));
    return items.filter(function (member) {
        var _a;
        var key = keyOf(member);
        return ((key !== null &&
            contested.has((_a = competitionIdentityKey(member, key)) !== null && _a !== void 0 ? _a : "")) ||
            member.identityUnavailable ||
            !kept.has(member.identity));
    });
};
/** A declared round needs a resolved owner and no unresolved contender. */
var declaredCandidates = function (left, right, keyOf) {
    var contested = ownerlessContested([left, right], keyOf);
    return function (member) {
        if (member.identityUnavailable)
            return false;
        var key = competitionIdentityKey(member, keyOf(member));
        return key === null || !contested.has(key);
    };
};
var groupBy = function (items, keyOf) {
    var _a;
    var grouped = new Map();
    for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
        var item = items_1[_i];
        var key = keyOf(item);
        if (key === null)
            continue;
        var bucket = (_a = grouped.get(key)) !== null && _a !== void 0 ? _a : [];
        bucket.push(item);
        grouped.set(key, bucket);
    }
    return grouped;
};
/** Whether a side's inventory observed members of this declaring type. */
var observedBy = function (side) {
    return function (_a) {
        var declaring_type = _a.declaring_type;
        return side.result.selection === null ||
            (declaring_type !== null &&
                side.result.selection.type_names.includes(declaring_type));
    };
};
/**
 * Pair only members whose declaring type both sides observed. A member outside
 * the other side's selection stays one-sided, so a type selection never yields
 * a remap to a member of a type the other side did not inspect.
 */
var matchObserved = function (left, right, sides, match, keyLeft, keyRight) {
    var matched = match(left.filter(sides.inRight).map(keyLeft), right.filter(sides.inLeft).map(keyRight));
    return __assign(__assign({}, matched), { leftOnly: __spreadArray(__spreadArray([], matched.leftOnly, true), left.filter(function (item) { return !sides.inRight(item); }).map(keyLeft), true), rightOnly: __spreadArray(__spreadArray([], matched.rightOnly, true), right.filter(function (item) { return !sides.inLeft(item); }).map(keyRight), true) });
};
var keyMembers = function (observedLeft, observedRight) {
    var _a = (0, managedMemberSignatureIdentity_js_1.comparableSides)(observedLeft, observedRight), left = _a[0], right = _a[1];
    var sides = { inLeft: observedBy(left), inRight: observedBy(right) };
    var modern = left.result.nesting_read !== null && right.result.nesting_read !== null;
    var declared = function (inspection) {
        var names = new Map(inspection.types.map(function (type) { return [type.token, type.name_sha256]; }));
        return function (item) {
            var _a;
            if (inspection.nesting_read === false)
                return null;
            var digest = names.get((_a = item.declaring_type_token) !== null && _a !== void 0 ? _a : "");
            // A historical counterpart cannot repair an observed current name gap.
            if (inspection.nesting_read !== null && digest == null)
                return null;
            // Historical observations retain their explicitly limited bare-name mode.
            if (!modern)
                return item.declaring_type;
            return digest == null ? null : ["nominal-name-sha256", digest];
        };
    };
    var declaredLeft = declared(left.result);
    var declaredRight = declared(right.result);
    return {
        methodMatches: matchObserved(left.result.methods, right.result.methods, sides, matchMethods, function (item) { return keyMethod(item, declaredLeft); }, function (item) { return keyMethod(item, declaredRight); }),
        fieldMatches: matchObserved(left.result.fields, right.result.fields, sides, matchFields, function (item) { return keyField(item, declaredLeft); }, function (item) { return keyField(item, declaredRight); }),
    };
};
exports.keyMembers = keyMembers;
var parseManagedMemberEvidence = function (evidence) {
    var parsed = (0, managedInspectionEvidence_js_1.parseManagedInspectionEvidence)(evidence, "inspect_managed_members", managedArtifact_js_1.managedMemberInspectionSchema);
    return {
        evidenceId: parsed.evidence.evidence_id,
        result: parsed.result,
    };
};
exports.parseManagedMemberEvidence = parseManagedMemberEvidence;
