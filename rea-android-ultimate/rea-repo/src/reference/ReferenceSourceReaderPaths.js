"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pathFromRoot = void 0;
var node_path_1 = require("node:path");
var localPath_js_1 = require("../domain/localPath.js");
var pathFromRoot = function (root, path) {
    var value = (0, node_path_1.relative)(root, path);
    return (0, localPath_js_1.isPathWithinRoot)(root, path)
        ? value.split(node_path_1.sep).join("/") || "."
        : "<outside-root>";
};
exports.pathFromRoot = pathFromRoot;
