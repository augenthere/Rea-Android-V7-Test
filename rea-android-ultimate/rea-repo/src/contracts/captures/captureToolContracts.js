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
exports.CAPTURE_TOOL_CONTRACTS = void 0;
var packetFields_js_1 = require("../../domain/captures/packetFields.js");
var packetCapture_js_1 = require("../../domain/captures/packetCapture.js");
var toolEffects_js_1 = require("../toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
exports.CAPTURE_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_packet_fields" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_packet_fields")), { kind: "artifact-provider", description: "Discover protocols or field names/types registered in the installed TShark 4.x. kind defaults to protocols; use fields and optional exact protocol abbreviation to select field definitions. query searches name/abbreviation/description by case-insensitive literal substring. Return 50 matches by default with offset/limit paging; null requests all remaining within resource limits. Preserve type/base/bitmask/description, duplicate registrations, source line numbers, coverage, tool identity and diagnostics. Linux, REA_TSHARK_COMMAND and prlimit required. No capture file, interface or binary target needed. Registrations describe tool capabilities, not observed traffic. Each call rereads the glossary; use selected fields with inspect_packet_capture.", inputSchema: packetFields_js_1.inspectPacketFieldsInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(packetFields_js_1.packetFieldsCatalogSchema), examples: [
            { title: "Find USB protocol registrations", input: { query: "usb" } },
            {
                title: "Find the installed USB vendor-ID field",
                input: { kind: "fields", protocol: "usb", query: "idVendor" },
            },
        ] }),
    __assign(__assign({ name: "inspect_packet_capture" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_packet_capture")), { kind: "artifact-provider", description: "Inspect caller-selected fields in an existing local packet capture with TShark 4.x. Return 50 matching frames by default, with match_offset/match_limit paging and coverage counts; match_limit:null requests all remaining matches. Preserve repeated values, frame numbers, display filter, decode-as rules and pass mode in inline Evidence with source/tool identity and diagnostics. Optional packet_limit counts input packets before filtering; output paging does not shorten dissection or two-pass reassembly. Requires Linux, util-linux prlimit, and absolute REA_TSHARK_COMMAND. File-only analysis; no live capture or device communication. Missing fields or no matches do not establish absence of device traffic.", inputSchema: packetCapture_js_1.inspectPacketCaptureInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(packetCapture_js_1.packetCaptureSchema), examples: [
            {
                title: "Inspect UDP exchanges in a recording",
                input: {
                    path: "/artifacts/device.pcapng",
                    fields: ["ip.addr", "udp.port", "data.data"],
                    display_filter: "udp",
                    decode_as: [],
                    packet_limit: null,
                    two_pass: true,
                },
            },
        ] }),
];
