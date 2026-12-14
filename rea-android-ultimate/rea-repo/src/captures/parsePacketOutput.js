"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsePacketOutput = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var packetCapture_js_1 = require("../domain/captures/packetCapture.js");
// _index/_score are TShark export metadata, not captured packet fields.
var producerSchema = zod_1.z.array(zod_1.z.object({ _source: zod_1.z.object({ layers: packetCapture_js_1.packetFieldsSchema }) }));
var parsePacketOutput = function (text, fields) {
    var decoded = JSON.parse(text);
    var packets = producerSchema
        .parse(decoded)
        .map(function (packet) { return packet._source.layers; });
    var selected = new Set(__spreadArray(["frame.number"], fields, true));
    var previous = 0n;
    for (var _i = 0, packets_1 = packets; _i < packets_1.length; _i++) {
        var packet = packets_1[_i];
        var frame = BigInt(packet["frame.number"][0]);
        if (frame <= previous ||
            Object.keys(packet).some(function (name) { return !selected.has(name); }))
            throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_packet_capture", "TShark returned unordered frames or unselected fields.");
        previous = frame;
    }
    return packets;
};
exports.parsePacketOutput = parsePacketOutput;
