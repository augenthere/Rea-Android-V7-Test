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
exports.projectInventoryEvidence = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var workflowInputError_js_1 = require("./workflowInputError.js");
/** Parse one inventory projection and wrap its deterministic result in Evidence. */
var projectInventoryEvidence = function (options) {
    var parsed = options.schema.safeParse(options.rawInput);
    if (!parsed.success)
        return (0, result_js_1.err)((0, workflowInputError_js_1.requestInputError)(options.operation, parsed.error, options.rawInput));
    try {
        var result = options.project(parsed.data);
        var first = parsed.data.inventory_evidence[0];
        return (0, result_js_1.ok)((0, evidence_js_1.createEvidence)((first === null || first === void 0 ? void 0 : first.subject) === null || (first === null || first === void 0 ? void 0 : first.subject) === undefined
            ? undefined
            : {
                path: first.subject.local_path,
                sha256: result.root_sha256,
                format: options.subjectFormat(first),
            }, options.provider, {
            predicateType: options.predicateType,
            operation: options.operation,
            parameters: __assign({ inventory_evidence_ids: __spreadArray([], result.source_evidence_ids, true) }, ("limits" in parsed.data && parsed.data.limits !== undefined
                ? { limits: jsonValue_js_1.jsonValueSchema.parse(parsed.data.limits) }
                : {})),
            result: jsonValue_js_1.jsonValueSchema.parse(result),
            rawResult: null,
            confidence: "inferred",
            authority: "analyst-inference",
            environment: null,
            limitations: result.limitations,
            evidenceLinks: result.source_evidence_ids,
        }));
    }
    catch (cause) {
        return (0, result_js_1.err)(cause instanceof TypeError || cause instanceof zod_1.z.ZodError
            ? (0, workflowInputError_js_1.workflowInputError)(options.operation, cause)
            : new analysisErrorCore_js_1.AnalysisProtocolError(options.protocolError, { cause: cause }));
    }
};
exports.projectInventoryEvidence = projectInventoryEvidence;
