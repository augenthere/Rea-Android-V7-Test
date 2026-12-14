"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SDK_IDENTITY = exports.PRODUCT_IDENTITY = void 0;
/**
 * Canonical public identity shared by packaging, setup, MCP, and skill install.
 * Centralization prevents persistent client registrations from drifting from
 * the npm package or executable exposed in package.json.
 */
exports.PRODUCT_IDENTITY = {
    displayName: "REA",
    packageName: generatedPackageMetadata_js_1.PACKAGE_METADATA.name,
    packageSpecifier: "".concat(generatedPackageMetadata_js_1.PACKAGE_METADATA.name, "@latest"),
    registrationPackageSpecifier: "".concat(generatedPackageMetadata_js_1.PACKAGE_METADATA.name, "@").concat(generatedPackageMetadata_js_1.PACKAGE_METADATA.version),
    packageVersion: generatedPackageMetadata_js_1.PACKAGE_METADATA.version,
    cliBinary: "rea",
    mcpCommand: "npx -y ".concat(generatedPackageMetadata_js_1.PACKAGE_METADATA.name, "@").concat(generatedPackageMetadata_js_1.PACKAGE_METADATA.version, " mcp"),
    mcpServerKey: "rea",
    skillName: "reverse-engineer-anything",
    skillVersion: generatedPackageMetadata_js_1.PACKAGE_METADATA.skillVersion,
    configFileName: "rea.json",
};
/** Exact SDK package identities, distinct from negotiated protocol version. */
exports.SDK_IDENTITY = {
    server: generatedPackageMetadata_js_1.PACKAGE_METADATA.serverSdkVersion,
    client_test: generatedPackageMetadata_js_1.PACKAGE_METADATA.clientSdkVersion,
    core: generatedPackageMetadata_js_1.PACKAGE_METADATA.coreSdkVersion,
};
var generatedPackageMetadata_js_1 = require("./generatedPackageMetadata.js");
