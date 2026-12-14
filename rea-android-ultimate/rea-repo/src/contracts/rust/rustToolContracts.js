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
exports.RUST_TOOL_CONTRACTS = void 0;
var rustBinary_js_1 = require("../../domain/rust/rustBinary.js");
var toolEffects_js_1 = require("../toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
/** Static Rust dependency metadata is independent of active native-analysis providers. */
exports.RUST_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_rust_binary" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_rust_binary")), { kind: "artifact-provider", description: "Inspect the cargo-auditable crate dependency list embedded in an explicit local ELF, PE or thin Mach-O image. Returns the artifact SHA-256, the .dep-v0 section file offset and size, compressed and uncompressed sizes, format version, packages in their original order, the root package index, and dependency edges by index. Reads zlib-compressed JSON without installing Rust, opening a disassembler, executing the target, writing temporary files or accessing the network. A missing section is null metadata with a limitation and is not proof that the binary has no dependencies. A rustc commit hash is reported only as an inference when a /rustc/<40-hex>/ path is present in read-only data. Resource guards bound files to 256 MiB, dependency sections to 1 MiB, inflated JSON to the smaller of 8 MiB and 64 times the compressed size, and the complete report to 8 MiB. Malformed, unsupported and oversized inputs receive typed failures rather than partial success.", inputSchema: rustBinary_js_1.inspectRustBinaryInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(rustBinary_js_1.rustBinarySchema), examples: [
            {
                title: "Inspect an embedded Rust dependency list",
                input: { path: "/artifacts/application" },
            },
        ] }),
];
