"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createWebTextArtifact = exports.webTextArtifactSchema = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
/** Self-verifying text artifact used by web-source analysis boundaries. */
exports.webTextArtifactSchema = zod_1.z
    .object({
    sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    bytes: zod_1.z.number().int().min(0),
    media_type: zod_1.z.string().min(1),
    charset: zod_1.z.literal("utf-8"),
    text: zod_1.z.string(),
})
    .superRefine(function (artifact, context) {
    var bytes = Buffer.byteLength(artifact.text);
    var digest = (0, node_crypto_1.createHash)("sha256").update(artifact.text).digest("hex");
    if (artifact.bytes !== bytes)
        context.addIssue({
            code: "custom",
            path: ["bytes"],
            message: "Byte count mismatch",
        });
    if (artifact.sha256 !== digest)
        context.addIssue({
            code: "custom",
            path: ["sha256"],
            message: "Digest mismatch",
        });
});
/** Build an immutable content-addressed UTF-8 text artifact. */
var createWebTextArtifact = function (text, mediaType) {
    var sha256 = (0, node_crypto_1.createHash)("sha256").update(text).digest("hex");
    return {
        sha256: sha256,
        bytes: Buffer.byteLength(text),
        media_type: mediaType,
        charset: "utf-8",
        text: text,
    };
};
exports.createWebTextArtifact = createWebTextArtifact;
