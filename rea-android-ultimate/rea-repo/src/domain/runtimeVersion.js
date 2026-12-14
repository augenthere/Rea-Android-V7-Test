"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.javaScriptRuntime = exports.supportsNodeVersion = exports.SUPPORTED_NODE_VERSION_PROSE = exports.SUPPORTED_NODE_VERSION_RANGE = void 0;
var semver_1 = require("semver");
/** Supported runtime range, kept in sync with the published package engines. */
exports.SUPPORTED_NODE_VERSION_RANGE = "^22.19.0 || ^24.11.0 || >=26.0.0";
/** Human-readable form of {@link SUPPORTED_NODE_VERSION_RANGE} for remediation. */
exports.SUPPORTED_NODE_VERSION_PROSE = "Node.js 22.x (>=22.19), 24.x (>=24.11), or 26+";
/** Return whether a Node.js version satisfies REA's tested runtime families. */
var supportsNodeVersion = function (version) {
    return (0, semver_1.satisfies)(version, exports.SUPPORTED_NODE_VERSION_RANGE);
};
exports.supportsNodeVersion = supportsNodeVersion;
/** Identify the runtime from `process.versions`; only Bun reports `bun`. */
var javaScriptRuntime = function (versions) {
    return versions.bun === undefined
        ? { id: "node", version: versions.node }
        : {
            id: "bun",
            version: versions.bun,
            nodeCompatibilityVersion: versions.node,
        };
};
exports.javaScriptRuntime = javaScriptRuntime;
