"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BUILTIN_RESOURCE_SPECIFIERS = exports.BUILTIN_RESOURCE_METHODS = void 0;
/** Supported native resource receivers, shared by acquisition and validity owners. */
exports.BUILTIN_RESOURCE_METHODS = {
    fs: ["open", "openSync", "createReadStream", "createWriteStream"],
    "fs/promises": ["open"],
    net: ["connect", "createConnection"],
    tls: ["connect", "createConnection"],
};
exports.BUILTIN_RESOURCE_SPECIFIERS = Object.keys(exports.BUILTIN_RESOURCE_METHODS);
