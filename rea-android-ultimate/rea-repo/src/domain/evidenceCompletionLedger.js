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
exports.parseEvidenceCompletionLedger = exports.createEvidenceCompletionLedger = exports.evidenceCompletionLedgerSchema = exports.evidenceCompletionRecordSchema = exports.evidenceCompletionStatusSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var stringPatterns_js_1 = require("./stringPatterns.js");
var digests_js_1 = require("./../domain/digests.js");
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
var claimIdSchema = zod_1.z.string().regex(stringPatterns_js_1.IDENTIFIER_PATTERN);
/** Terminal outcome recorded for one verifier claim. */
exports.evidenceCompletionStatusSchema = zod_1.z.enum([
    "pass",
    "fail",
    "unsupported",
    "truncated",
    "unknown",
]);
/** Strict evidence-linked result for one verifier claim. */
exports.evidenceCompletionRecordSchema = zod_1.z.strictObject({
    claim_id: claimIdSchema,
    status: exports.evidenceCompletionStatusSchema,
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var completionSummarySchema = zod_1.z.strictObject({
    total: zod_1.z.number().int().min(1),
    pass: zod_1.z.number().int().nonnegative(),
    fail: zod_1.z.number().int().nonnegative(),
    unsupported: zod_1.z.number().int().nonnegative(),
    truncated: zod_1.z.number().int().nonnegative(),
    unknown: zod_1.z.number().int().nonnegative(),
    complete: zod_1.z.boolean(),
});
var completionLedgerObjectSchema = zod_1.z.strictObject({
    ledger_id: (0, digests_js_1.prefixedDigestSchema)("ecl"),
    records: zod_1.z.array(exports.evidenceCompletionRecordSchema).min(1),
    summary: completionSummarySchema,
});
var compareIdentifiers = function (left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
};
var isSortedUnique = function (values) {
    return values.every(function (value, index) { var _a; return index === 0 || compareIdentifiers((_a = values[index - 1]) !== null && _a !== void 0 ? _a : "", value) < 0; });
};
var summarize = function (records) {
    var counts = {
        pass: 0,
        fail: 0,
        unsupported: 0,
        truncated: 0,
        unknown: 0,
    };
    for (var _i = 0, records_1 = records; _i < records_1.length; _i++) {
        var record = records_1[_i];
        counts[record.status] += 1;
    }
    return __assign(__assign({ total: records.length }, counts), { complete: counts.pass === records.length });
};
var canonicalJson = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("RFC 8785 canonicalization rejected the completion ledger");
    return serialized;
};
var computeLedgerId = function (records) {
    return "ecl_".concat((0, node_crypto_1.createHash)("sha256")
        .update(canonicalJson({ records: records }))
        .digest("hex"));
};
var ledgerIssues = function (ledger, context) {
    if (!isSortedUnique(ledger.records.map(function (record) { return record.claim_id; })))
        context.addIssue({
            code: "custom",
            path: ["records"],
            message: "Completion records must be sorted by unique claim ID",
        });
    for (var _i = 0, _a = ledger.records.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], record = _b[1];
        if (!isSortedUnique(record.evidence_ids))
            context.addIssue({
                code: "custom",
                path: ["records", index, "evidence_ids"],
                message: "Evidence IDs must be sorted and unique",
            });
    }
    if (JSON.stringify(summarize(ledger.records)) !== JSON.stringify(ledger.summary))
        context.addIssue({
            code: "custom",
            path: ["summary"],
            message: "Completion summary does not match its records",
        });
    if (computeLedgerId(ledger.records) !== ledger.ledger_id)
        context.addIssue({
            code: "custom",
            path: ["ledger_id"],
            message: "Completion ledger identifier does not match its records",
        });
};
/** Strict path-free Evidence completion ledger. */
exports.evidenceCompletionLedgerSchema = completionLedgerObjectSchema.superRefine(ledgerIssues);
/** Build a canonical path-independent ledger from verifier claim outcomes. */
var createEvidenceCompletionLedger = function (input) {
    var records = input
        .map(function (record) { return exports.evidenceCompletionRecordSchema.parse(record); })
        .map(function (record) { return (__assign(__assign({}, record), { evidence_ids: __spreadArray([], record.evidence_ids, true).sort(compareIdentifiers) })); })
        .sort(function (left, right) { return compareIdentifiers(left.claim_id, right.claim_id); });
    if (!isSortedUnique(records.map(function (record) { return record.claim_id; })))
        throw new TypeError("Completion claim IDs must be unique");
    for (var _i = 0, records_2 = records; _i < records_2.length; _i++) {
        var record = records_2[_i];
        if (!isSortedUnique(record.evidence_ids))
            throw new TypeError("Completion Evidence IDs must be unique per claim");
    }
    return exports.evidenceCompletionLedgerSchema.parse({
        ledger_id: computeLedgerId(records),
        records: records,
        summary: summarize(records),
    });
};
exports.createEvidenceCompletionLedger = createEvidenceCompletionLedger;
/** Parse a completion ledger and reject non-canonical or tampered content. */
var parseEvidenceCompletionLedger = function (input) { return exports.evidenceCompletionLedgerSchema.parse(input); };
exports.parseEvidenceCompletionLedger = parseEvidenceCompletionLedger;
