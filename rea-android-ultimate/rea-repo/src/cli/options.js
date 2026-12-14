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
exports.directAnalysisOptionsFromCli = exports.directAnalysisOptions = exports.nativeOpenOptionFields = exports.entryPointSelectionOption = exports.architectureSelectionOption = exports.formatSelectionOption = exports.providerSelectionOption = exports.cliIntegerArgument = void 0;
var incur_1 = require("incur");
var dosCom_js_1 = require("../domain/dosCom.js");
var rawBinary_js_1 = require("../domain/rawBinary.js");
var providerSelection_js_1 = require("../contracts/providerSelection.js");
/** Parse decimal integer tokens before Number coercion can erase their syntax. */
var cliIntegerArgument = function (min) {
    return incur_1.z
        .string()
        .regex(/^[0-9]+$/u, "Expected a decimal integer")
        .pipe(incur_1.z.coerce.number().safe().min(min));
};
exports.cliIntegerArgument = cliIntegerArgument;
exports.providerSelectionOption = providerSelection_js_1.analysisProviderSelectorSchema
    .optional()
    .describe("Bind deep analysis to a provider ID or use deterministic auto selection");
/** Explicit interpretation for headerless native executable formats. */
exports.formatSelectionOption = dosCom_js_1.executableFormatHintSchema
    .optional()
    .describe("Explicit headerless interpretation (dos-com or raw-binary); omission preserves header-based detection");
exports.architectureSelectionOption = rawBinary_js_1.binaryArchitectureSchema
    .optional()
    .describe("Caller-supplied CPU family; required with --target-format raw-binary");
exports.entryPointSelectionOption = rawBinary_js_1.rawBinaryEntryPointSchema
    .optional()
    .describe("Caller-supplied load and entry address (0xhex); required with --target-format raw-binary");
/** Shared CLI flags that bind a native target interpretation. */
exports.nativeOpenOptionFields = {
    "target-format": exports.formatSelectionOption,
    architecture: exports.architectureSelectionOption,
    "entry-point": exports.entryPointSelectionOption,
    provider: exports.providerSelectionOption,
};
var directAnalysisOptions = function (logger, snapshotPath, providerId, formatHint, architecture, entryPoint) { return (__assign(__assign(__assign(__assign({ logger: logger, snapshotPath: snapshotPath }, (formatHint === undefined ? {} : { formatHint: formatHint })), (architecture === undefined ? {} : { architecture: architecture })), (entryPoint === undefined ? {} : { entryPoint: entryPoint })), (providerId === undefined ? {} : { providerId: providerId }))); };
exports.directAnalysisOptions = directAnalysisOptions;
/** Map native CLI flags onto the shared one-shot analysis options. */
var directAnalysisOptionsFromCli = function (logger, options) {
    return (0, exports.directAnalysisOptions)(logger, options.snapshot, options.provider, options["target-format"], options.architecture, options["entry-point"]);
};
exports.directAnalysisOptionsFromCli = directAnalysisOptionsFromCli;
