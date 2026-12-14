"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseIdaInput = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var IdaProtocolValues_js_1 = require("./IdaProtocolValues.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
/** Apply the named public contract and IDA's explicit-address boundary before startup. */
var parseIdaInput = function (operation, parameters) {
    var contract = toolContracts_js_1.TOOL_CONTRACTS.find(function (_a) {
        var name = _a.name;
        return name === operation;
    });
    var parsed = contract === null || contract === void 0 ? void 0 : contract.inputSchema.safeParse(parameters);
    if ((parsed === null || parsed === void 0 ? void 0 : parsed.success) !== true)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: parsed === null || parsed === void 0 ? void 0 : parsed.error }, (parsed === null || parsed === void 0 ? void 0 : parsed.error) === undefined
            ? []
            : (0, inputIssueProjection_js_1.projectInputIssues)(parsed.error.issues, parameters)));
    if (operation === "xrefs" && typeof parameters.address !== "string")
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
            {
                path: ["address"],
                reason: "missing_argument",
                message: "IDA requires an explicit hexadecimal address.",
            },
        ]));
    if (parameters.address !== undefined &&
        !IdaProtocolValues_js_1.idaAddressSchema.safeParse(parameters.address).success)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
            {
                path: ["address"],
                reason: "invalid_format",
                message: "IDA requires a hexadecimal address.",
            },
        ]));
    if (typeof parameters.procedure === "string" &&
        parameters.procedure.length === 0)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
            {
                path: ["procedure"],
                reason: "invalid_value",
                message: "Supply a function name or address.",
            },
        ]));
    if (parameters.mode === "regex" && typeof parameters.pattern === "string") {
        try {
            new RegExp(parameters.pattern, parameters.case_sensitive === true ? "u" : "iu");
        }
        catch (cause) {
            return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, [
                {
                    path: ["pattern"],
                    reason: "invalid_format",
                    message: "Supply a valid regular expression.",
                },
            ]));
        }
    }
    return (0, result_js_1.ok)(jsonValue_js_1.jsonObjectSchema.parse(parsed.data));
};
exports.parseIdaInput = parseIdaInput;
