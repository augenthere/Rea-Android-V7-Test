"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wasmArtifactMatchesSubject = exports.wasmArtifactSchema = exports.inspectWasmArtifactInputSchema = void 0;
var wasmInterface_js_1 = require("./wasmInterface.js");
var zod_1 = require("zod");
var node_crypto_1 = require("node:crypto");
var localPath_js_1 = require("../localPath.js");
var digest = zod_1.z.string().regex(/^[a-f0-9]{64}$/);
var artifact = zod_1.z.strictObject({
    path: zod_1.z.string().min(1),
    sha256: digest,
    bytes: zod_1.z.number().int().nonnegative(),
});
/** All artifacts are explicitly selected local files; references never trigger acquisition. */
exports.inspectWasmArtifactInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute selected local WASM artifact path"),
    glue_paths: zod_1.z.array(localPath_js_1.localPathStringSchema).max(16).default([]),
    candidate_paths: zod_1.z.array(localPath_js_1.localPathStringSchema).max(16).default([]),
});
/** Upstream output stays intact; import/export names are never split on ambiguous punctuation. */
exports.wasmArtifactSchema = zod_1.z
    .strictObject({
    artifact: artifact,
    validation: zod_1.z.literal("valid"),
    sections: zod_1.z.array(zod_1.z.strictObject({
        kind: zod_1.z.string().min(1),
        start: zod_1.z.number().int().nonnegative(),
        end: zod_1.z.number().int().nonnegative(),
        bytes: zod_1.z.number().int().nonnegative(),
        description: zod_1.z.string(),
    })),
    interface: wasmInterface_js_1.wasmInterfaceSchema.exactOptional(),
    imports: zod_1.z.array(zod_1.z.string()),
    exports: zod_1.z.array(zod_1.z.string()),
    headers: zod_1.z.string(),
    details: zod_1.z.string(),
    wat: zod_1.z.strictObject({
        text: zod_1.z.string().min(1),
        sha256: digest,
        representation: zod_1.z.literal("decoded-wat"),
    }),
    tool_profile: zod_1.z.strictObject({
        source: zod_1.z.literal("https://github.com/WebAssembly/wabt"),
        release: zod_1.z.literal("1.0.42"),
        source_commit: zod_1.z.literal("ff0ef7e0009402740c805a9744c09b05be063e48"),
        commands: zod_1.z
            .array(zod_1.z.strictObject({
            tool: zod_1.z.enum(["wasm-validate", "wasm-objdump", "wasm2wat"]),
            path: zod_1.z.string().min(1),
            sha256: digest,
            version_banner: zod_1.z.string(),
            arguments: zod_1.z.array(zod_1.z.string()),
        }))
            .length(3),
        timeout_ms: zod_1.z.number().int().positive(),
        output_budget_bytes: zod_1.z.number().int().positive(),
    }),
    candidates: zod_1.z.array(artifact),
    glue: zod_1.z.array(zod_1.z.strictObject({
        artifact: artifact,
        parse_status: zod_1.z.enum(["complete", "partial", "failed"]),
        references: zod_1.z.array(zod_1.z.strictObject({
            value: zod_1.z.string(),
            line: zod_1.z.number().int().positive(),
            column: zod_1.z.number().int().nonnegative(),
            candidate_paths: zod_1.z.array(zod_1.z.string()),
            association: zod_1.z.enum([
                "local-path-candidate",
                "basename-candidates",
                "unresolved",
            ]),
            evidence_kind: zod_1.z.literal("static-literal"),
        })),
    })),
    runtime_execution: zod_1.z.literal("not-performed"),
    network_fetch: zod_1.z.literal("not-performed"),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .superRefine(function (value, context) {
    if ((0, node_crypto_1.createHash)("sha256").update(value.wat.text, "utf8").digest("hex") !==
        value.wat.sha256)
        context.addIssue({
            code: "custom",
            path: ["wat", "sha256"],
            message: "Decoded WAT digest does not match its UTF-8 text.",
        });
    var selected = value.candidates[0];
    if ((selected === null || selected === void 0 ? void 0 : selected.path) !== value.artifact.path ||
        selected.sha256 !== value.artifact.sha256 ||
        selected.bytes !== value.artifact.bytes)
        context.addIssue({
            code: "custom",
            path: ["candidates"],
            message: "Selected candidate does not match artifact identity.",
        });
    for (var _i = 0, _a = value.tool_profile.commands.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], command = _b[1];
        var expected = ["wasm-validate", "wasm-objdump", "wasm2wat"][index];
        var argumentsExpected = command.tool === "wasm-objdump"
            ? ["-h", "-x", "module.wasm"]
            : ["--enable-all", "module.wasm"];
        if (command.tool !== expected ||
            command.version_banner.trim() !== "1.0.42" ||
            JSON.stringify(command.arguments) !== JSON.stringify(argumentsExpected))
            context.addIssue({
                code: "custom",
                path: ["tool_profile", "commands", index],
                message: "Unexpected WABT command profile.",
            });
    }
    for (var _c = 0, _d = value.sections.entries(); _c < _d.length; _c++) {
        var _e = _d[_c], index = _e[0], section = _e[1];
        if (section.end > value.artifact.bytes ||
            section.end - section.start !== section.bytes)
            context.addIssue({
                code: "custom",
                path: ["sections", index],
                message: "Section range does not match selected artifact bytes.",
            });
    }
});
var wasmArtifactMatchesSubject = function (artifact, subject) {
    return subject != null &&
        subject.path === artifact.path &&
        subject.sha256 === artifact.sha256 &&
        subject.format === "file";
};
exports.wasmArtifactMatchesSubject = wasmArtifactMatchesSubject;
