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
exports.PCAP_TOOL_CONTRACTS = void 0;
var pcapAnalysis_js_1 = require("../../domain/pcap/pcapAnalysis.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("../toolEffects.js");
var analysisDetail_js_1 = require("../analysisDetail.js");
var analysisView_js_1 = require("../../domain/analysisView/analysisView.js");
/** Packet-capture analysis served by caller-supplied tshark and capinfos. */
exports.PCAP_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_pcap_client" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_pcap_client")), { description: "Inspect the caller-selected tshark and capinfos binaries: selected commands, selection sources, and versions. Both tools must be usable. Reads no capture file. REA never installs the Wireshark suite; select binaries with REA_TSHARK_COMMAND and REA_CAPINFOS_COMMAND (absolute) or from PATH.", kind: "pcap-provider", inputSchema: pcapAnalysis_js_1.pcapInputSchemas.inspect_pcap_client, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(pcapAnalysis_js_1.pcapResultSchemas.inspect_pcap_client), examples: [{ title: "Check the analysis tools", input: {} }] }),
    __assign(__assign({ name: "inspect_pcap_capture" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_pcap_capture")), { description: "Request detail summary for capture identity/counts, then page retained facts with inspect_analysis_view kind pcap. Default detail complete preserves inline delivery. Inspect one saved pcap or pcapng capture through an owned snapshot: metadata, exact packet count, SHA-256, IPv4/IPv6 address counts, DNS questions and address values from the same single-question response, TLS SNI, protocol distribution and HTTP URIs. All derived inventories are retained within declared resource budgets; unknown DNS attribution and excluded credentials remain explicit. Linux requires util-linux prlimit; Windows uses owned Job Objects. Requires caller-supplied capinfos and tshark; REA never captures traffic.", kind: "pcap-provider", inputSchema: pcapAnalysis_js_1.pcapInputSchemas.inspect_pcap_capture.extend({
            detail: analysisDetail_js_1.analysisDetailSchema,
        }), outputSchema: (0, analysisDetail_js_1.analysisDetailOutputSchemaOf)(pcapAnalysis_js_1.pcapResultSchemas.inspect_pcap_capture, analysisView_js_1.pcapCaptureSummaryViewResultSchema), examples: [
            {
                title: "Inspect a capture file",
                input: { path: "/captures/session.pcap" },
            },
        ] }),
];
