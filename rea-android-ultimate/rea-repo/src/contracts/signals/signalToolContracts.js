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
exports.SIGNAL_TOOL_CONTRACTS = void 0;
var signalDecoders_js_1 = require("../../domain/signals/signalDecoders.js");
var signalRecording_js_1 = require("../../domain/signals/signalRecording.js");
var toolEffects_js_1 = require("../toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
exports.SIGNAL_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_signal_decoders" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_signal_decoders")), { kind: "artifact-provider", description: "Discover installed sigrok protocol decoders or inspect one decoder's channel/option help on Linux. Omit decoder to list ID/name pairs; supply its exact ID for literal help lines with source line numbers. query is a case-insensitive literal substring. Page matches with offset/limit (default 50; null returns all remaining). Reports tool identity, version, diagnostics and examined/matching coverage. Uses configured REA_SIGROK_COMMAND and prlimit; no recording, binary target, hardware scan or acquisition. Each call probes again; decoder modules are trusted, not fully fingerprinted. Use returned IDs/options with decode_signal_recording.", inputSchema: signalDecoders_js_1.inspectSignalDecodersInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(signalDecoders_js_1.signalDecodersSchema), examples: [
            { title: "Find installed UART decoders", input: { query: "uart" } },
            {
                title: "Read the installed UART baud-rate option",
                input: { decoder: "uart", query: "baud" },
            },
        ] }),
    __assign(__assign({ name: "decode_signal_recording" }, (0, toolEffects_js_1.toolContractMetadata)("decode_signal_recording")), { kind: "artifact-provider", description: "Decode an existing local logic/signal recording on Linux with sigrok-cli 0.7.2 and util-linux prlimit. Supply decoder stack, channels and options explicitly; optionally select input format and annotation classes. Return 50 literal output lines by default, with line_offset/line_limit paging; line_limit:null requests all remaining lines. Output windows count display lines, not annotations or samples, and do not shorten decoding. Preserve selected text, sample ranges, stderr, source/tool identity and coverage inline. Configure absolute REA_SIGROK_COMMAND. File-only analysis; no hardware acquisition or device communication. Empty output does not prove absence of traffic.", inputSchema: signalRecording_js_1.decodeSignalRecordingInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(signalRecording_js_1.signalRecordingSchema), examples: [
            {
                title: "Decode recorded UART RX bytes",
                input: {
                    path: "/artifacts/uart.vcd",
                    input_format: "vcd",
                    decoders: "uart:rx=RX:baudrate=9600",
                    annotations: "uart=rx-data",
                },
            },
        ] }),
];
