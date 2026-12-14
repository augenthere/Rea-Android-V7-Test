"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pcapResultSchemas = exports.pcapRequestSchema = exports.pcapInputSchemas = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var digests_js_1 = require("../digests.js");
/**
 * Caller intent for packet-capture analysis through caller-supplied tshark
 * and capinfos. REA never installs Wireshark or its tools.
 */
exports.pcapInputSchemas = {
    inspect_pcap_client: zod_1.z.strictObject({}),
    inspect_pcap_capture: zod_1.z.strictObject({
        path: localPath_js_1.localPathStringSchema.describe("Local pcap or pcapng capture file to inspect"),
    }),
};
/** Validate operation and input together so their types remain correlated. */
exports.pcapRequestSchema = zod_1.z.discriminatedUnion("operation", [
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_pcap_client"),
        input: exports.pcapInputSchemas.inspect_pcap_client,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_pcap_capture"),
        input: exports.pcapInputSchemas.inspect_pcap_capture,
    }),
]);
var client = zod_1.z.strictObject({
    tshark_command: zod_1.z.string().min(1),
    tshark_source: zod_1.z.enum(["environment", "path"]),
    tshark_version: zod_1.z.string().min(1).nullable(),
    capinfos_command: zod_1.z.string().min(1),
    capinfos_source: zod_1.z.enum(["environment", "path"]),
    capinfos_version: zod_1.z.string().min(1).nullable(),
});
var endpoint = zod_1.z.strictObject({
    address: zod_1.z.string().min(1),
    port: zod_1.z.number().int().positive().nullable(),
    packet_count: zod_1.z.number().int().positive(),
});
var dnsQuery = zod_1.z.strictObject({
    query: zod_1.z.string().min(1),
    response_addresses: zod_1.z.array(zod_1.z.string().min(1)),
    response_address_count: zod_1.z.number().int().nonnegative(),
});
var protocolCount = zod_1.z.strictObject({
    protocol: zod_1.z.string().min(1),
    packet_count: zod_1.z.number().int().positive(),
});
/** Portable pcap observations with explicit coverage limitations. */
exports.pcapResultSchemas = {
    inspect_pcap_client: zod_1.z.strictObject({
        client: client,
    }),
    inspect_pcap_capture: zod_1.z.strictObject({
        client: client,
        target: zod_1.z.strictObject({
            path: localPath_js_1.localPathStringSchema,
            bytes: zod_1.z.number().int().nonnegative(),
            sha256: digests_js_1.digestSchema,
        }),
        /** File format as capinfos reports it (pcap vs pcapng). */
        file_type: zod_1.z.string().min(1).nullable(),
        encapsulation: zod_1.z.string().min(1).nullable(),
        packet_count: zod_1.z.number().int().nonnegative().nullable(),
        capture_start: zod_1.z.string().nullable(),
        capture_end: zod_1.z.string().nullable(),
        capture_duration_seconds: zod_1.z.number().nonnegative().nullable(),
        snapshot_length: zod_1.z.number().int().positive().nullable(),
        /** Distinct endpoints with packet counts, bounded. */
        endpoints: zod_1.z.array(endpoint),
        endpoint_count: zod_1.z.number().int().nonnegative(),
        /** DNS queries with resolved addresses, bounded. */
        dns_queries: zod_1.z.array(dnsQuery),
        dns_query_count: zod_1.z.number().int().nonnegative(),
        /** TLS Server Name Indication values observed in handshakes. */
        tls_sni_values: zod_1.z.array(zod_1.z.string().min(1)),
        tls_sni_count: zod_1.z.number().int().nonnegative(),
        /** Protocol distribution (frame.protocols column counts). */
        protocol_distribution: zod_1.z.array(protocolCount),
        protocol_count: zod_1.z.number().int().nonnegative(),
        /** HTTP request URIs seen on plain-text ports, bounded. */
        http_request_uris: zod_1.z.array(zod_1.z.string().min(1)),
        http_request_uri_count: zod_1.z.number().int().nonnegative(),
        http_uri_redaction_count: zod_1.z.number().int().nonnegative(),
        unattributed_dns_addresses: zod_1.z.array(zod_1.z.string().min(1)),
        unattributed_dns_address_count: zod_1.z.number().int().nonnegative(),
        unattributed_dns_packet_count: zod_1.z.number().int().nonnegative(),
        coverage: zod_1.z.enum(["complete", "partial"]),
        diagnostics: zod_1.z
            .strictObject({ capinfos_stderr: zod_1.z.string(), tshark_stderr: zod_1.z.string() })
            .optional(),
    }),
};
