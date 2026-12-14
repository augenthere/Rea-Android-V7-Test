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
exports.CATALOG_IDENTITY = exports.createCatalogIdentity = exports.createCatalogDigests = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var promptContracts_js_1 = require("./contracts/promptContracts.js");
var toolContracts_js_1 = require("./contracts/toolContracts.js");
var cliCommandNames_js_1 = require("./cliCommandNames.js");
var unicodeCodePointOrder_js_1 = require("./domain/unicodeCodePointOrder.js");
var toolSchemaMetadata_js_1 = require("./contracts/toolSchemaMetadata.js");
var compactInputSchema_js_1 = require("./contracts/compactInputSchema.js");
var recordedCatalogDigests_js_1 = require("./recordedCatalogDigests.js");
var sortByName = function (contracts) {
    return __spreadArray([], contracts, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.name, right.name);
    });
};
var sortedToolContracts = sortByName(toolContracts_js_1.TOOL_CONTRACTS);
/**
 * Digested per-tool projection. Every contract field that changes what a
 * client receives belongs here, including `returns_target_content`: a server
 * that predates the untrusted-content framing must not digest equal to one
 * that emits `_meta.provenance`, or a stale process would report aligned.
 */
var createToolCatalog = function (contracts, compactPresentation) {
    return contracts.map(function (contract) { return ({
        name: contract.name,
        title: contract.title,
        surface: contract.kind,
        description: contract.description,
        effects: __assign({}, contract.effects),
        returns_target_content: contract.returnsTargetContent,
        annotations: contract.annotations,
        input_schema: (0, compactInputSchema_js_1.presentAdvertisedInputSchema)((0, toolSchemaMetadata_js_1.advertisedInputJsonSchema)(contract), compactPresentation),
        output_schema: (0, toolSchemaMetadata_js_1.toolOutputSchemaWithMetadata)(contract)["~standard"].jsonSchema.output({ target: "draft-2020-12" }),
    }); });
};
var createPromptCatalog = function (contracts) {
    return contracts
        .map(function (contract) { return ({
        name: contract.name,
        title: contract.title,
        description: contract.description,
        objective: contract.objective,
        arguments: contract.arguments,
        steps: contract.steps,
    }); })
        .sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.name, right.name); });
};
var promptCatalog = createPromptCatalog(promptContracts_js_1.PROMPT_CONTRACTS);
var digest = function (value) {
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("Catalog is not canonical JSON");
    return (0, node_crypto_1.createHash)("sha256").update(encoded).digest("hex");
};
/**
 * Catalog digests over the given tool contracts. Exported so tests can prove
 * which contract fields the identity covers; production uses
 * {@link CATALOG_IDENTITY}.
 */
var createCatalogDigests = function (contracts, promptContracts, compactPresentation, outputSchemaProfile) {
    if (contracts === void 0) { contracts = toolContracts_js_1.TOOL_CONTRACTS; }
    if (promptContracts === void 0) { promptContracts = promptContracts_js_1.PROMPT_CONTRACTS; }
    if (compactPresentation === void 0) { compactPresentation = undefined; }
    if (outputSchemaProfile === void 0) { outputSchemaProfile = "full"; }
    var tools = {
        output_schema_profile: outputSchemaProfile,
        catalog: createToolCatalog(sortByName(contracts), compactPresentation),
    };
    var prompts = createPromptCatalog(promptContracts);
    return {
        tools_sha256: digest(tools),
        prompts_sha256: digest(prompts),
        combined_sha256: digest({
            cli: cliCommandNames_js_1.CLI_COMMAND_NAMES,
            tools: tools,
            prompts: prompts,
        }),
    };
};
exports.createCatalogDigests = createCatalogDigests;
var createCatalogIdentity = function (compactPresentation, outputSchemaProfile) {
    if (compactPresentation === void 0) { compactPresentation = undefined; }
    if (outputSchemaProfile === void 0) { outputSchemaProfile = "full"; }
    var selectedPresentation = compactPresentation === undefined
        ? undefined
        : { budgetBytes: compactPresentation.budgetBytes };
    // Building and canonicalizing every advertised schema dominates doctor and
    // server startup, so the compiled runtime records the default digests once.
    var catalogDigests = selectedPresentation === undefined && outputSchemaProfile === "full"
        ? recordedCatalogDigests_js_1.RECORDED_CATALOG_DIGESTS
        : undefined;
    return {
        counts: {
            cli_commands: cliCommandNames_js_1.CLI_COMMAND_NAMES.length,
            mcp_tools: sortedToolContracts.length,
            mcp_prompts: promptCatalog.length,
        },
        get digests() {
            return (catalogDigests !== null && catalogDigests !== void 0 ? catalogDigests : (catalogDigests = (0, exports.createCatalogDigests)(toolContracts_js_1.TOOL_CONTRACTS, promptContracts_js_1.PROMPT_CONTRACTS, selectedPresentation, outputSchemaProfile)));
        },
    };
};
exports.createCatalogIdentity = createCatalogIdentity;
/**
 * Stable, schema-sensitive identity; schema digests are recorded at build time
 * or computed on first use.
 */
exports.CATALOG_IDENTITY = (0, exports.createCatalogIdentity)();
