"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createArtifactExtractionDestination = void 0;
var node_crypto_1 = require("node:crypto");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
/** Choose a fresh temporary destination for an artifact extraction. */
var createArtifactExtractionDestination = function () {
    return (0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-extracted-".concat((0, node_crypto_1.randomUUID)()));
};
exports.createArtifactExtractionDestination = createArtifactExtractionDestination;
