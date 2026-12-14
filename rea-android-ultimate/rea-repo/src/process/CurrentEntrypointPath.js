"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CURRENT_ENTRYPOINT_PATH = exports.normalizeEntrypointPath = void 0;
var node_path_1 = require("node:path");
/** Absolute argv entrypoint, or undefined when the process did not supply one. */
var normalizeEntrypointPath = function (entrypoint) {
    return entrypoint === undefined || entrypoint.length === 0
        ? undefined
        : (0, node_path_1.resolve)(entrypoint);
};
exports.normalizeEntrypointPath = normalizeEntrypointPath;
exports.CURRENT_ENTRYPOINT_PATH = (0, exports.normalizeEntrypointPath)(process.argv[1]);
