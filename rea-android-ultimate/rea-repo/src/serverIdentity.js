"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createServerIdentity = void 0;
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var catalogIdentity_js_1 = require("./catalogIdentity.js");
var identity_js_1 = require("./identity.js");
var packageRoot = function () {
    var moduleDirectory = (0, node_path_1.dirname)((0, node_url_1.fileURLToPath)(import.meta.url));
    return (0, node_path_1.basename)(moduleDirectory) === "src" &&
        (0, node_path_1.basename)((0, node_path_1.dirname)(moduleDirectory)) === "dist"
        ? (0, node_path_1.resolve)(moduleDirectory, "../..")
        : (0, node_path_1.resolve)(moduleDirectory, "..");
};
/** Build one runtime identity without claiming alignment from absent observations. */
var createServerIdentity = function (input) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    var catalog = (_a = input.catalog) !== null && _a !== void 0 ? _a : catalogIdentity_js_1.CATALOG_IDENTITY;
    var serverPath = input.commandPath || undefined;
    var reasons = [];
    if (((_b = input.expected) === null || _b === void 0 ? void 0 : _b.package_version) !== undefined &&
        input.expected.package_version !== identity_js_1.PRODUCT_IDENTITY.packageVersion)
        reasons.push("package_version_mismatch");
    if (((_c = input.expected) === null || _c === void 0 ? void 0 : _c.catalog_digest) !== undefined &&
        input.expected.catalog_digest !== catalog.digests.combined_sha256)
        reasons.push("catalog_digest_mismatch");
    if (((_d = input.expected) === null || _d === void 0 ? void 0 : _d.server_path) !== undefined &&
        serverPath !== undefined &&
        (0, node_path_1.resolve)(input.expected.server_path) !== serverPath)
        reasons.push("registration_path_mismatch");
    var observedExpectation = input.expected !== undefined &&
        Object.values(input.expected).some(function (value) { return value !== undefined; });
    var pathComparable = ((_e = input.expected) === null || _e === void 0 ? void 0 : _e.server_path) === undefined || serverPath !== undefined;
    return {
        package: {
            name: identity_js_1.PRODUCT_IDENTITY.packageName,
            version: identity_js_1.PRODUCT_IDENTITY.packageVersion,
            root_path: packageRoot(),
            build_commit: (_f = process.env.REA_BUILD_COMMIT) !== null && _f !== void 0 ? _f : null,
        },
        server: {
            name: identity_js_1.PRODUCT_IDENTITY.mcpServerKey,
            version: identity_js_1.PRODUCT_IDENTITY.packageVersion,
            started_at: input.startedAt,
            command_path: serverPath !== null && serverPath !== void 0 ? serverPath : null,
        },
        sdk: identity_js_1.SDK_IDENTITY,
        negotiated_protocol_version: (_g = input.protocolVersion) !== null && _g !== void 0 ? _g : null,
        client: input.client === undefined
            ? null
            : { name: input.client.name, version: input.client.version },
        skill: {
            name: identity_js_1.PRODUCT_IDENTITY.skillName,
            expected_version: identity_js_1.PRODUCT_IDENTITY.skillVersion,
        },
        catalog: {
            counts: catalog.counts,
            digests: catalog.digests,
        },
        protocol_features: {
            progress: true,
            cancellation: true,
            elicitation: false,
        },
        alignment: {
            state: reasons.length > 0
                ? "mcp_server_restart_required"
                : observedExpectation && pathComparable
                    ? "aligned"
                    : "unknown",
            reasons: reasons,
            remediation: reasons.length > 0
                ? "Restart the registered MCP server/client, then compare identity again."
                : observedExpectation && pathComparable
                    ? null
                    : ((_h = input.expected) === null || _h === void 0 ? void 0 : _h.server_path) !== undefined &&
                        serverPath === undefined
                        ? "The server entrypoint path is unavailable, so registration identity cannot be compared."
                        : "Supply expected package, catalog, or registration identity to compare the live server.",
        },
    };
};
exports.createServerIdentity = createServerIdentity;
