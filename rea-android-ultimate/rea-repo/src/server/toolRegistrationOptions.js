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
Object.defineProperty(exports, "__esModule", { value: true });
exports.toolRegistrationOptions = exports.applicationValidatedInputSchema = void 0;
var toolSchemaMetadata_js_1 = require("../contracts/toolSchemaMetadata.js");
/** Preserve advertised contracts while the application owns structured input failures. */
var applicationValidatedInputSchema = function (schema) { return ({
    "~standard": __assign(__assign({}, schema["~standard"]), { vendor: "rea-application", validate: function (value) { return ({ value: value }); } }),
}); };
exports.applicationValidatedInputSchema = applicationValidatedInputSchema;
/** Project the canonical Zod contracts directly into SDK registration. */
var toolRegistrationOptions = function (contract) { return ({
    title: contract.title,
    description: contract.description,
    inputSchema: (0, toolSchemaMetadata_js_1.toolInputSchemaWithMetadata)(contract),
    outputSchema: (0, toolSchemaMetadata_js_1.toolOutputSchemaWithMetadata)(contract),
    annotations: contract.annotations,
}); };
exports.toolRegistrationOptions = toolRegistrationOptions;
