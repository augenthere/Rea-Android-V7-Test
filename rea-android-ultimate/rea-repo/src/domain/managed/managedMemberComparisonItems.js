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
exports.buildFieldItems = exports.buildMethodItems = void 0;
var canonicalize_1 = require("canonicalize");
var managedMemberComparisonMatch_js_1 = require("./managedMemberComparisonMatch.js");
var managedMemberSignatureIdentity_js_1 = require("./managedMemberSignatureIdentity.js");
/** Whether an inventory observed every member of this member's declaring type. */
var inventoryCovers = function (complete, selection, member) {
    return complete &&
        (selection === null ||
            (member.declaring_type !== null && selection.has(member.declaring_type)));
};
var methodDimensions = function (left, right) {
    var dimensions = [];
    if (left.flags !== right.flags || left.impl_flags !== right.impl_flags)
        dimensions.push("metadata");
    if ((0, managedMemberSignatureIdentity_js_1.signatureIdentity)(left.signature) !== (0, managedMemberSignatureIdentity_js_1.signatureIdentity)(right.signature))
        dimensions.push("signature");
    var leftBodyComplete = left.body.status === "present" && left.body.truncated_instructions === 0;
    var rightBodyComplete = right.body.status === "present" && right.body.truncated_instructions === 0;
    var bothAbsent = left.body.status === "absent" && right.body.status === "absent";
    if ((left.body.status === "absent" && rightBodyComplete) ||
        (right.body.status === "absent" && leftBodyComplete))
        dimensions.push("availability");
    if (bothAbsent)
        return { dimensions: dimensions, bodyUnknown: false };
    if (!leftBodyComplete || !rightBodyComplete)
        return { dimensions: dimensions, bodyUnknown: true };
    // The decoded fingerprint omits switch targets and is not exact CIL identity.
    if (left.body.il_sha256 !== right.body.il_sha256 ||
        left.body.normalized_il_sha256 !== right.body.normalized_il_sha256)
        dimensions.push("cil");
    if ((0, canonicalize_1.default)(left.body.opcode_counts) !==
        (0, canonicalize_1.default)(right.body.opcode_counts))
        dimensions.push("opcode-shape");
    if (callShape(left.body.anchors) !== callShape(right.body.anchors))
        dimensions.push("call-shape");
    if (fieldShape(left.body.anchors) !== fieldShape(right.body.anchors))
        dimensions.push("field-shape");
    if ((0, canonicalize_1.default)(left.body.exception_regions) !==
        (0, canonicalize_1.default)(right.body.exception_regions))
        dimensions.push("exception-shape");
    return { dimensions: dimensions, bodyUnknown: false };
};
var callShape = function (anchors) {
    return JSON.stringify(anchors
        .filter(function (_a) {
        var operand_kind = _a.operand_kind;
        return operand_kind === "method";
    })
        .map(function (_a) {
        var opcode = _a.opcode, operand_kind = _a.operand_kind;
        return [opcode, operand_kind];
    }));
};
var fieldShape = function (anchors) {
    return JSON.stringify(anchors
        .filter(function (_a) {
        var operand_kind = _a.operand_kind;
        return operand_kind === "field";
    })
        .map(function (_a) {
        var opcode = _a.opcode, operand_kind = _a.operand_kind;
        return [opcode, operand_kind];
    }));
};
var methodIdentity = function (item) { return ({
    token: item.token,
    declaring_type: item.declaring_type,
    name: item.name,
    signature_sha256: item.signature.raw_sha256,
    normalized_il_sha256: item.body.normalized_il_sha256,
}); };
var fieldIdentity = function (item) { return ({
    token: item.token,
    declaring_type: item.declaring_type,
    name: item.name,
    signature_sha256: item.signature.raw_sha256,
}); };
var unmatchedComparison = function () { return ({
    status: "unmatched",
    basis: "none",
    confidence: "unknown",
    candidate_left_tokens: [],
    candidate_right_tokens: [],
}); };
var methodOnlyItem = function (member, identity, identityUnavailable, context, undecoded) {
    if (member.left !== undefined) {
        var limitations_1 = absenceLimitations(member.left, identity, {
            oppositeComplete: inventoryCovers(context.rightComplete, context.rightSelection, member.left),
            unpaired: undecoded,
            ownIdentityUnavailable: identityUnavailable,
            opposite: "right",
            inventory: "method",
        });
        return {
            item_id: "mmc_method_".concat((0, managedMemberComparisonMatch_js_1.sha256)({ token: member.left.token, side: "left" })),
            status: limitations_1.length === 0 ? "removed" : "unknown",
            left: methodIdentity(member.left),
            right: null,
            match: unmatchedComparison(),
            dimensions: ["availability"],
            evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
            limitations: limitations_1,
        };
    }
    var limitations = absenceLimitations(member.right, identity, {
        oppositeComplete: inventoryCovers(context.leftComplete, context.leftSelection, member.right),
        unpaired: undecoded,
        ownIdentityUnavailable: identityUnavailable,
        opposite: "left",
        inventory: "method",
    });
    return {
        item_id: "mmc_method_".concat((0, managedMemberComparisonMatch_js_1.sha256)({ token: member.right.token, side: "right" })),
        status: limitations.length === 0 ? "added" : "unknown",
        left: null,
        right: methodIdentity(member.right),
        match: unmatchedComparison(),
        dimensions: ["availability"],
        evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
        limitations: limitations,
    };
};
/**
 * Why a one-sided member's absence from the other inventory was not
 * observed: that inventory is incomplete, the member's own signature was not
 * decoded, so no shape round could seek a changed counterpart, or the other
 * inventory has an unpaired (one-sided or ambiguous) same-named member whose
 * signature was not decoded, which may be this member with a changed
 * signature. A decoded signature that names a type REA could not name, while
 * the comparison otherwise keys resolved signatures, is compared by raw bytes
 * that name types by build-local row, so it is treated the same way.
 */
var absenceLimitations = function (member, identity, opposite) { return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], (opposite.ownIdentityUnavailable
    ? [
        "declaring-type-name-not-resolved: Declared type identity could not be resolved; a bare display name cannot establish a counterpart or absence.",
    ]
    : []), true), (opposite.unpaired.unknownOwners[opposite.opposite].has(member.name)
    ? [
        "counterpart-declaring-type-name-not-resolved: The ".concat(opposite.opposite, " ").concat(opposite.inventory, " inventory has an unpaired same-named member with unresolved enclosing-name identity, so absence was not established."),
    ]
    : []), true), (opposite.oppositeComplete
    ? []
    : [
        "unknown-within-incomplete-metadata: The ".concat(opposite.opposite, " ").concat(opposite.inventory, " inventory is incomplete, so absence was not observed."),
    ]), true), (member.signature.parse_status === "decoded"
    ? []
    : [
        "signature-not-decoded: The member's ".concat(member.signature.parse_status, " signature was compared only by exact declared type, name, and signature bytes, so a changed or renamed counterpart could not be sought."),
    ]), true), (member.signature.parse_status === "decoded" &&
    opposite.unpaired.undecoded[opposite.opposite].has(identity)
    ? [
        "counterpart-signature-not-decoded: The ".concat(opposite.opposite, " ").concat(opposite.inventory, " inventory has an unpaired member with the same declared type and name whose signature was not decoded, so it may be this member with a changed signature."),
    ]
    : []), true), (unresolved(member, opposite.unpaired.resolved)
    ? [
        "signature-not-resolved: The member's signature names a type REA could not name, so it was compared by raw bytes, which name types by build-local metadata row; a counterpart whose referenced type moved rows could not be found.",
    ]
    : []), true), (member.signature.parse_status === "decoded" &&
    !unresolved(member, opposite.unpaired.resolved) &&
    opposite.unpaired.unresolved[opposite.opposite].has(identity)
    ? [
        "counterpart-signature-not-resolved: The ".concat(opposite.opposite, " ").concat(opposite.inventory, " inventory has an unpaired member with the same declared type and name whose signature names a type REA could not name, so it may be this member."),
    ]
    : []), true); };
/** A known signature form whose type operands still compare by raw bytes. */
var unresolved = function (member, resolved) {
    return resolved &&
        member.signature.kind !== "unknown" &&
        member.signature.resolved_sha256 === null;
};
/** Equal build-local bytes cannot establish equal unresolved type operands. */
var pairedSignatureLimitations = function (left, right, examined) {
    return unresolved(left, examined) || unresolved(right, examined)
        ? [
            "signature-not-resolved: At least one signature names a type REA could not resolve; equal build-local row bytes do not establish equivalent signature types.",
        ]
        : [];
};
var undecodedOneSidedNames = function (members, resolved) {
    var sides = {
        left: __spreadArray(__spreadArray([], members.leftOnly, true), members.ambiguous.flatMap(function (_a) {
            var left = _a.left;
            return left;
        }), true),
        right: __spreadArray(__spreadArray([], members.rightOnly, true), members.ambiguous.flatMap(function (_a) {
            var right = _a.right;
            return right;
        }), true),
    };
    var names = function (side, keep) {
        return new Set(side.filter(function (_a) {
            var item = _a.item;
            return keep(item);
        }).map(function (_a) {
            var identity = _a.identity;
            return identity;
        }));
    };
    var undecoded = function (item) {
        return item.signature.parse_status !== "decoded";
    };
    var notResolved = function (item) { return unresolved(item, resolved); };
    return {
        resolved: resolved,
        unknownOwners: {
            left: new Set(sides.left.filter(function (x) { return x.identityUnavailable; }).map(function (x) { return x.item.name; })),
            right: new Set(sides.right
                .filter(function (x) { return x.identityUnavailable; })
                .map(function (x) { return x.item.name; })),
        },
        undecoded: {
            left: names(sides.left, undecoded),
            right: names(sides.right, undecoded),
        },
        unresolved: {
            left: names(sides.left, notResolved),
            right: names(sides.right, notResolved),
        },
    };
};
var fieldOnlyItem = function (member, identity, identityUnavailable, context, undecoded) {
    if (member.left !== undefined) {
        var limitations_2 = absenceLimitations(member.left, identity, {
            oppositeComplete: inventoryCovers(context.rightComplete, context.rightSelection, member.left),
            unpaired: undecoded,
            ownIdentityUnavailable: identityUnavailable,
            opposite: "right",
            inventory: "field",
        });
        return {
            item_id: "mmc_field_".concat((0, managedMemberComparisonMatch_js_1.sha256)({ token: member.left.token, side: "left" })),
            status: limitations_2.length === 0 ? "removed" : "unknown",
            left: fieldIdentity(member.left),
            right: null,
            match: unmatchedComparison(),
            evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
            limitations: limitations_2,
        };
    }
    var limitations = absenceLimitations(member.right, identity, {
        oppositeComplete: inventoryCovers(context.leftComplete, context.leftSelection, member.right),
        unpaired: undecoded,
        ownIdentityUnavailable: identityUnavailable,
        opposite: "left",
        inventory: "field",
    });
    return {
        item_id: "mmc_field_".concat((0, managedMemberComparisonMatch_js_1.sha256)({ token: member.right.token, side: "right" })),
        status: limitations.length === 0 ? "added" : "unknown",
        left: null,
        right: fieldIdentity(member.right),
        match: unmatchedComparison(),
        evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
        limitations: limitations,
    };
};
/**
 * Name only evidence shared by the whole group. Exact-signature ambiguities
 * include both declared-identity collisions and unresolved signature choices.
 */
var ambiguityLimitation = function (members, basis, identityUnavailable) {
    return identityUnavailable
        ? "declaring-type-name-not-resolved: Declared type identity remains unresolved; REA did not guess a counterpart from display names, signatures or CIL."
        : basis === "exact-signature"
            ? "Multiple managed ".concat(members, " share the same signature; REA did not guess declared ownership or a token remap.")
            : basis === "exact-il-signature"
                ? "Multiple managed methods share the same CIL and signature; REA did not guess a token remap."
                : members === "methods"
                    ? "Multiple managed methods share the same structural shape; REA did not guess a token remap."
                    : "Multiple managed fields share the same signature; REA did not guess a token remap.";
};
var buildMethodItems = function (matches, context) {
    var items = [];
    for (var _i = 0, _a = matches.pairs; _i < _a.length; _i++) {
        var pair = _a[_i];
        var signatureLimitations = pairedSignatureLimitations(pair.left.item, pair.right.item, context.signatureResolutionExamined);
        var _b = methodDimensions(pair.left.item, pair.right.item), observedDimensions = _b.dimensions, bodyUnknown = _b.bodyUnknown;
        var dimensions = bodyUnknown
            ? __spreadArray(__spreadArray([], observedDimensions, true), ["body-coverage"], false) : observedDimensions;
        var observedChange = observedDimensions.length > 0;
        items.push({
            item_id: "mmc_method_".concat((0, managedMemberComparisonMatch_js_1.sha256)({
                left: pair.left.item.token,
                right: pair.right.item.token,
                basis: pair.basis,
            })),
            status: observedChange
                ? "changed"
                : bodyUnknown || signatureLimitations.length > 0
                    ? "unknown"
                    : "unchanged",
            left: methodIdentity(pair.left.item),
            right: methodIdentity(pair.right.item),
            match: {
                status: "matched",
                basis: pair.basis,
                confidence: pair.confidence,
                candidate_left_tokens: [],
                candidate_right_tokens: [],
            },
            dimensions: dimensions,
            evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
            limitations: __spreadArray(__spreadArray([], signatureLimitations, true), (bodyUnknown
                ? [
                    "Method body facets are unknown because at least one side has unavailable or partial body data.",
                ]
                : []), true),
        });
    }
    for (var _c = 0, _d = matches.ambiguous; _c < _d.length; _c++) {
        var ambiguous = _d[_c];
        items.push({
            item_id: "mmc_method_".concat((0, managedMemberComparisonMatch_js_1.sha256)({
                left: ambiguous.left.map(function (_a) {
                    var item = _a.item;
                    return item.token;
                }),
                right: ambiguous.right.map(function (_a) {
                    var item = _a.item;
                    return item.token;
                }),
                basis: ambiguous.basis,
            })),
            status: "unknown",
            left: null,
            right: null,
            match: {
                status: "ambiguous",
                basis: ambiguous.basis,
                confidence: "unknown",
                candidate_left_tokens: ambiguous.left.map(function (_a) {
                    var item = _a.item;
                    return item.token;
                }),
                candidate_right_tokens: ambiguous.right.map(function (_a) {
                    var item = _a.item;
                    return item.token;
                }),
            },
            dimensions: ["availability"],
            evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
            limitations: [
                ambiguityLimitation("methods", ambiguous.basis, ambiguous.left.some(function (item) { return item.identityUnavailable; }) ||
                    ambiguous.right.some(function (item) { return item.identityUnavailable; })),
            ],
        });
    }
    var undecoded = undecodedOneSidedNames(matches, context.signatureResolutionExamined);
    for (var _e = 0, _f = matches.leftOnly; _e < _f.length; _e++) {
        var item = _f[_e];
        items.push(methodOnlyItem({ left: item.item }, item.identity, item.identityUnavailable, context, undecoded));
    }
    for (var _g = 0, _h = matches.rightOnly; _g < _h.length; _g++) {
        var item = _h[_g];
        items.push(methodOnlyItem({ right: item.item }, item.identity, item.identityUnavailable, context, undecoded));
    }
    return items;
};
exports.buildMethodItems = buildMethodItems;
var buildFieldItems = function (matches, context) {
    var items = [];
    for (var _i = 0, _a = matches.pairs; _i < _a.length; _i++) {
        var pair = _a[_i];
        var signatureLimitations = pairedSignatureLimitations(pair.left.item, pair.right.item, context.signatureResolutionExamined);
        var changed = (0, managedMemberSignatureIdentity_js_1.signatureIdentity)(pair.left.item.signature) !==
            (0, managedMemberSignatureIdentity_js_1.signatureIdentity)(pair.right.item.signature) ||
            pair.left.item.flags !== pair.right.item.flags;
        items.push({
            item_id: "mmc_field_".concat((0, managedMemberComparisonMatch_js_1.sha256)({
                left: pair.left.item.token,
                right: pair.right.item.token,
            })),
            status: changed
                ? "changed"
                : signatureLimitations.length > 0
                    ? "unknown"
                    : "unchanged",
            left: fieldIdentity(pair.left.item),
            right: fieldIdentity(pair.right.item),
            match: {
                status: "matched",
                basis: pair.basis,
                confidence: pair.confidence,
                candidate_left_tokens: [],
                candidate_right_tokens: [],
            },
            evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
            limitations: signatureLimitations,
        });
    }
    for (var _b = 0, _c = matches.ambiguous; _b < _c.length; _b++) {
        var ambiguous = _c[_b];
        items.push({
            item_id: "mmc_field_".concat((0, managedMemberComparisonMatch_js_1.sha256)({
                left: ambiguous.left.map(function (_a) {
                    var item = _a.item;
                    return item.token;
                }),
                right: ambiguous.right.map(function (_a) {
                    var item = _a.item;
                    return item.token;
                }),
            })),
            status: "unknown",
            left: null,
            right: null,
            match: {
                status: "ambiguous",
                basis: ambiguous.basis,
                confidence: "unknown",
                candidate_left_tokens: ambiguous.left.map(function (_a) {
                    var item = _a.item;
                    return item.token;
                }),
                candidate_right_tokens: ambiguous.right.map(function (_a) {
                    var item = _a.item;
                    return item.token;
                }),
            },
            evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
            limitations: [
                ambiguityLimitation("fields", ambiguous.basis, ambiguous.left.some(function (item) { return item.identityUnavailable; }) ||
                    ambiguous.right.some(function (item) { return item.identityUnavailable; })),
            ],
        });
    }
    var undecoded = undecodedOneSidedNames(matches, context.signatureResolutionExamined);
    for (var _d = 0, _e = matches.leftOnly; _d < _e.length; _d++) {
        var item = _e[_d];
        items.push(fieldOnlyItem({ left: item.item }, item.identity, item.identityUnavailable, context, undecoded));
    }
    for (var _f = 0, _g = matches.rightOnly; _f < _g.length; _f++) {
        var item = _g[_f];
        items.push(fieldOnlyItem({ right: item.item }, item.identity, item.identityUnavailable, context, undecoded));
    }
    return items;
};
exports.buildFieldItems = buildFieldItems;
