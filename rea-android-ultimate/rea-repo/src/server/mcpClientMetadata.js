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
exports.mcpEnvelopeValue = exports.mcpClientMetadata = void 0;
var server_1 = require("@modelcontextprotocol/server");
/**
 * Client metadata for the current request. A 2026-era request carries it in
 * its per-request envelope; a 2025-era connection sends no envelope, so its
 * `initialize` handshake supplies the values.
 */
var mcpClientMetadata = function (context, connection) {
    var envelope = context.mcpReq.envelope;
    // The SDK deprecates these accessors only in favor of the envelope, which
    // 2025-era requests do not carry; they still return initialize values.
    var value = function (key, initialized) {
        return envelope === undefined ? initialized() : (0, exports.mcpEnvelopeValue)(envelope, key);
    };
    var client = implementation(value(server_1.CLIENT_INFO_META_KEY, function () { return connection.getClientVersion(); }));
    var protocolVersion = value(server_1.PROTOCOL_VERSION_META_KEY, function () {
        return connection.getNegotiatedProtocolVersion();
    });
    return __assign(__assign(__assign({}, (client === undefined ? {} : { client: client })), { clientFeatures: capabilityFeatures(value(server_1.CLIENT_CAPABILITIES_META_KEY, function () {
            return connection.getClientCapabilities();
        })) }), (typeof protocolVersion === "string" ? { protocolVersion: protocolVersion } : {}));
};
exports.mcpClientMetadata = mcpClientMetadata;
/** Read an SDK-defined metadata key from the SDK's currently opaque envelope type. */
var mcpEnvelopeValue = function (envelope, key) { return (envelope === undefined ? undefined : Reflect.get(envelope, key)); };
exports.mcpEnvelopeValue = mcpEnvelopeValue;
var implementation = function (value) {
    return isRecord(value) &&
        typeof value.name === "string" &&
        typeof value.version === "string"
        ? { name: value.name, version: value.version }
        : undefined;
};
var capabilityFeatures = function (value) {
    var capabilities = isRecord(value) ? value : {};
    var elicitation = isRecord(capabilities.elicitation)
        ? capabilities.elicitation
        : undefined;
    return {
        // A declared capability without modes retains the protocol's form-only
        // compatibility rule; a missing capability still grants no support.
        elicitation_form: elicitation !== undefined &&
            (elicitation.form !== undefined || elicitation.url === undefined),
        elicitation_url: (elicitation === null || elicitation === void 0 ? void 0 : elicitation.url) !== undefined,
        roots: capabilities.roots !== undefined,
        sampling: capabilities.sampling !== undefined,
    };
};
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
