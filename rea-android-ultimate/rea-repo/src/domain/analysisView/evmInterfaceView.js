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
exports.projectEvmInterfaceView = exports.evmSummarySchema = exports.evmViewItemSchema = exports.evmViewRequestSchema = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var zod_1 = require("zod");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var evmInterface_js_1 = require("../evm/evmInterface.js");
var result_js_1 = require("../result.js");
var analysisViewParent_js_1 = require("./analysisViewParent.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var analysisViewText_js_1 = require("./analysisViewText.js");
/** Retained inferred candidates or exact text; offsets for text count UTF-16 code units. */
exports.evmViewRequestSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("evm"),
    facet: zod_1.z.enum(["functions", "bytecode_hex", "stdout", "stderr"]),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
});
exports.evmViewItemSchema = zod_1.z.union([
    evmInterface_js_1.evmInterfaceSchema.shape.functions,
    zod_1.z.strictObject({ text: zod_1.z.string(), unit: zod_1.z.literal("utf16-code-units") }),
]);
/** Complete inferred interface facts without the unrequested hex or duplicated stdout. */
exports.evmSummarySchema = zod_1.z.strictObject({
    artifact: evmInterface_js_1.evmInterfaceSchema.shape.artifact,
    bytecode: evmInterface_js_1.evmInterfaceSchema.shape.bytecode.omit({ hex: true }),
    evidence_kind: evmInterface_js_1.evmInterfaceSchema.shape.evidence_kind,
    functions: evmInterface_js_1.evmInterfaceSchema.shape.functions,
    discovery_completeness: evmInterface_js_1.evmInterfaceSchema.shape.discovery_completeness,
    runtime_execution: evmInterface_js_1.evmInterfaceSchema.shape.runtime_execution,
    diagnostics: evmInterface_js_1.evmInterfaceSchema.shape.diagnostics
        .omit({ stdout: true })
        .extend({
        stdout_code_units: zod_1.z.number().int().nonnegative(),
    }),
    limitations: evmInterface_js_1.evmInterfaceSchema.shape.limitations,
});
/** Select already authenticated producer facts; no interpreter or provider is invoked. */
var projectEvmInterfaceView = function (parent, view) {
    if (view.kind !== "summary" && view.kind !== "evm")
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view"],
                reason: "invalid_value",
                message: "EVM Evidence supports summary and evm views.",
            },
        ]));
    var parsed = (0, analysisViewParent_js_1.parseAnalysisViewResult)(evmInterface_js_1.evmInterfaceSchema, parent);
    if (!parsed.ok)
        return parsed;
    var report = parsed.value;
    if (parent.subject == null ||
        parent.subject.format !== "file" ||
        parent.subject.local_path !== report.artifact.path ||
        parent.subject.digest.sha256 !== report.artifact.sha256)
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["source", "subject"],
                reason: "invalid_value",
                message: "EVM parent subject must identify the report's exact carrier path and SHA-256.",
            },
        ]));
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "inspect_evm_interface",
        parent_digest: parent.evidenceId.slice(3),
        artifact: { path: report.artifact.path, sha256: report.artifact.sha256 },
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], parent.limitations, true), report.limitations, true)),
        unknowns: [
            "Candidates remain inferred; discovery completeness, bytecode kind, hardfork and deployment authenticity are unknown. Runtime execution was not performed.",
        ],
    };
    if (view.kind === "summary") {
        var _a = report.bytecode, _hex = _a.hex, bytecode = __rest(_a, ["hex"]);
        var _b = report.diagnostics, stdout = _b.stdout, diagnostics = __rest(_b, ["stdout"]);
        return (0, result_js_1.ok)(__assign(__assign({ kind: "summary", view: view }, shared), { summary: {
                artifact: report.artifact,
                bytecode: bytecode,
                evidence_kind: report.evidence_kind,
                functions: report.functions,
                discovery_completeness: report.discovery_completeness,
                runtime_execution: report.runtime_execution,
                diagnostics: __assign(__assign({}, diagnostics), { stdout_code_units: stdout.length }),
                limitations: report.limitations,
            }, coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(report.functions.length, report.functions.length) }));
    }
    if (view.facet === "functions") {
        var item = report.functions.slice(view.offset, view.offset + view.limit);
        return (0, result_js_1.ok)(__assign(__assign({ kind: "evm", view: view, item: item }, shared), { coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, item.length, report.functions.length) }));
    }
    var text = view.facet === "bytecode_hex"
        ? report.bytecode.hex
        : report.diagnostics[view.facet];
    var page = (0, analysisViewText_js_1.analysisTextPage)(text, view.offset, view.limit, view.facet);
    return page.ok ? (0, result_js_1.ok)(__assign(__assign({ kind: "evm", view: view }, page.value), shared)) : page;
};
exports.projectEvmInterfaceView = projectEvmInterfaceView;
