"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.examplesFor = exports.procedure = exports.optionalAddress = exports.address = exports.document = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var toolContractExamples_js_1 = require("./toolContractExamples.js");
exports.document = zod_1.z
    .string()
    .optional()
    .describe("The active target's provider document name; use open_binary to switch targets");
exports.address = zod_1.z
    .string()
    .describe("A provider-normalized address; default memory uses 0x-prefixed hexadecimal");
exports.optionalAddress = exports.address.optional();
exports.procedure = zod_1.z.string().describe("The procedure name or address");
var exampleInputSchema = zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema);
var examplesFor = function (name, inputSchema) {
    var _a;
    var parsed = inputSchema.parse((_a = toolContractExamples_js_1.TOOL_EXAMPLE_OVERRIDES[name]) !== null && _a !== void 0 ? _a : {});
    return [
        {
            title: "Example ".concat(name.replaceAll("_", " "), " request"),
            input: exampleInputSchema.parse(parsed),
        },
    ];
};
exports.examplesFor = examplesFor;
