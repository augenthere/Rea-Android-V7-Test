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
exports.isGhidraShutdownAcknowledgement = exports.parseGhidraSessionInfo = exports.ghidraPdbLimitations = exports.GHIDRA_MUTATING_OPERATIONS = exports.GHIDRA_SESSION_CAPABILITIES = void 0;
var GhidraAnalysisSeeds_js_1 = require("./GhidraAnalysisSeeds.js");
var zod_1 = require("zod");
var result_js_1 = require("../domain/result.js");
var GhidraInventoryValues_js_1 = require("./GhidraInventoryValues.js");
var GhidraFunctionValues_js_1 = require("./GhidraFunctionValues.js");
var GhidraExtensions_js_1 = require("./extensions/GhidraExtensions.js");
var GhidraMipsProfile_js_1 = require("./GhidraMipsProfile.js");
/** Exact methods proved by the bridge handshake after auto-analysis. */
exports.GHIDRA_SESSION_CAPABILITIES = __spreadArray(__spreadArray([
    "ping",
    "shutdown"
], GhidraInventoryValues_js_1.GHIDRA_INVENTORY_OPERATIONS, true), GhidraFunctionValues_js_1.GHIDRA_FUNCTION_OPERATIONS, true);
/** Methods that edit the session database; read-only bridges omit them. */
exports.GHIDRA_MUTATING_OPERATIONS = new Set(__spreadArray([
    "annotate_native_function"
], GhidraInventoryValues_js_1.GHIDRA_NAMING_OPERATIONS, true));
// Shared wire budget: Java bounds the aggregate before serializing the handshake.
var PDB_ATTRIBUTE_UTF16_BUDGET = 4096;
var pdbAttributeSchema = zod_1.z
    .string()
    .max(PDB_ATTRIBUTE_UTF16_BUDGET)
    .nullable();
var capabilitySchema = zod_1.z.enum(exports.GHIDRA_SESSION_CAPABILITIES);
var sessionInfoSchema = zod_1.z
    .object({
    name: zod_1.z.literal("REA Ghidra bridge"),
    run_id: zod_1.z.string().uuid(),
    profile_digest: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    provider: zod_1.z
        .object({
        id: zod_1.z.literal("ghidra"),
        version: zod_1.z.string().min(1),
    })
        .strict(),
    read_only: zod_1.z.boolean(),
    analysis_complete: zod_1.z.boolean(),
    analysis_timed_out: zod_1.z.boolean(),
    /** Program Information attributes; absent load state remains unknown. */
    pdb: zod_1.z
        .strictObject({
        file: pdbAttributeSchema,
        guid: pdbAttributeSchema,
        /** Ghidra stores CodeView age as a hexadecimal string. */
        age: pdbAttributeSchema,
        signature: pdbAttributeSchema,
        version: pdbAttributeSchema,
        loaded: zod_1.z.boolean().nullable(),
        resource_limit: zod_1.z
            .strictObject({
            utf16_budget: zod_1.z.literal(PDB_ATTRIBUTE_UTF16_BUDGET),
            omitted_attributes: zod_1.z
                .array(zod_1.z.enum(["file", "guid", "age", "signature", "version"]))
                .min(1)
                .max(5),
        })
            .optional(),
    })
        .refine(function (pdb) {
        return [
            pdb.file,
            pdb.guid,
            pdb.age,
            pdb.signature,
            pdb.version,
        ].reduce(function (sum, value) { var _a; return sum + ((_a = value === null || value === void 0 ? void 0 : value.length) !== null && _a !== void 0 ? _a : 0); }, 0) <=
            PDB_ATTRIBUTE_UTF16_BUDGET;
    }, "PDB attributes exceed the aggregate wire budget")
        .optional(),
    analysis_extensions: zod_1.z.array(GhidraExtensions_js_1.ghidraExtensionResultSchema).optional(),
    analysis_seeds: GhidraAnalysisSeeds_js_1.ghidraSeedReportSchema.optional(),
    mips_soft_float_storage: zod_1.z
        .object({
        policy: zod_1.z.literal(GhidraMipsProfile_js_1.GHIDRA_MIPS_SOFT_FLOAT_STORAGE),
        functions: zod_1.z.number().int().nonnegative(),
        definitions: zod_1.z.number().int().nonnegative(),
    })
        .strict()
        .optional(),
    capabilities: zod_1.z.array(capabilitySchema),
    target: zod_1.z
        .object({
        name: zod_1.z.string().min(1),
        language_id: zod_1.z.string().min(1),
        compiler_spec_id: zod_1.z.string().min(1),
        image_base: zod_1.z.string().regex(/^0x[0-9a-f]+$/u),
        default_address_space: zod_1.z.string().min(1),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    })
        .strict(),
})
    .strict();
/** Describe missing PDB authority without claiming all names are generated. */
var ghidraPdbLimitations = function (pdb) {
    var _a, _b, _c, _d, _e;
    if (pdb === undefined)
        return [
            "Ghidra did not report PDB attributes; debug-symbol coverage is unknown.",
        ];
    var limitations = [];
    if (pdb.resource_limit !== undefined)
        limitations.push("PDB attributes ".concat(pdb.resource_limit.omitted_attributes.join(", "), " were omitted because the handshake's ").concat(pdb.resource_limit.utf16_budget, "-UTF-16-unit PDB attribute budget was exhausted. Omitted values remain unknown; they were not truncated or reported as absent."));
    var hasReference = [
        pdb.file,
        pdb.guid,
        pdb.age,
        pdb.signature,
        pdb.version,
    ].some(function (value) { return value !== null; });
    var reference = hasReference
        ? "The Ghidra Program references PDB ".concat((_a = pdb.file) !== null && _a !== void 0 ? _a : "(file unknown)", " (GUID ").concat((_b = pdb.guid) !== null && _b !== void 0 ? _b : "unknown", ", age (hex) ").concat((_c = pdb.age) !== null && _c !== void 0 ? _c : "unknown", ", signature ").concat((_d = pdb.signature) !== null && _d !== void 0 ? _d : "unknown", ", version ").concat((_e = pdb.version) !== null && _e !== void 0 ? _e : "unknown", "); ")
        : "";
    if (pdb.loaded === true)
        return __spreadArray(__spreadArray([], limitations, true), [
            "".concat(reference, "Ghidra reports a loaded PDB; this is not an independent PDB identity or complete symbol/type-coverage attestation. Original names and types may still be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions."),
        ], false);
    if (!hasReference)
        return limitations;
    var state = pdb.loaded === false ? "not loaded" : "load state unknown";
    return __spreadArray(__spreadArray([], limitations, true), [
        "".concat(reference, "Ghidra reports ").concat(state, ". Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion."),
    ], false);
};
exports.ghidraPdbLimitations = ghidraPdbLimitations;
/** Require exact run, provider, and profile identity from the Java bridge. */
var parseGhidraSessionInfo = function (value, expected) {
    var _a;
    var parsed = sessionInfoSchema.safeParse(value);
    var readOnly = (_a = expected.expectedReadOnly) !== null && _a !== void 0 ? _a : false;
    var expectedCapabilities = exports.GHIDRA_SESSION_CAPABILITIES.filter(function (capability) { return !readOnly || !exports.GHIDRA_MUTATING_OPERATIONS.has(capability); });
    if (!parsed.success ||
        parsed.data.run_id !== expected.runId ||
        parsed.data.read_only !== readOnly ||
        parsed.data.capabilities.length !== expectedCapabilities.length ||
        parsed.data.provider.version !== expected.providerVersion ||
        parsed.data.profile_digest !== expected.profileDigest ||
        parsed.data.target.sha256 !== expected.targetSha256 ||
        (expected.expectedLanguageId !== undefined &&
            parsed.data.target.language_id !== expected.expectedLanguageId) ||
        (expected.expectedCompilerSpecId !== undefined &&
            parsed.data.target.compiler_spec_id !==
                expected.expectedCompilerSpecId) ||
        new Set(parsed.data.capabilities).size !== expectedCapabilities.length ||
        expectedCapabilities.some(function (capability) { return !parsed.data.capabilities.includes(capability); }) ||
        parsed.data.analysis_complete === parsed.data.analysis_timed_out)
        return (0, result_js_1.err)(new Error("Ghidra bridge handshake identity is invalid"));
    return (0, result_js_1.ok)(parsed.data);
};
exports.parseGhidraSessionInfo = parseGhidraSessionInfo;
/** Require acknowledgement that the private bridge loop has ended. */
var isGhidraShutdownAcknowledgement = function (value) {
    return typeof value === "object" &&
        value !== null &&
        !Array.isArray(value) &&
        value.shutdown === true &&
        value.project_ephemeral === true;
};
exports.isGhidraShutdownAcknowledgement = isGhidraShutdownAcknowledgement;
