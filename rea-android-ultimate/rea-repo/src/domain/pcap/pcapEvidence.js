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
exports.createPcapEvidence = void 0;
var evidence_js_1 = require("../evidence.js");
var jsonValue_js_1 = require("../jsonValue.js");
/** One owner commits packet aggregation provenance and caller intent into Evidence. */
var createPcapEvidence = function (request, observation) {
    var _a;
    return (0, evidence_js_1.createEvidence)((_a = observation.subject) !== null && _a !== void 0 ? _a : undefined, observation.provider, __assign({ operation: request.operation, parameters: jsonValue_js_1.jsonObjectSchema.parse(request.input), result: observation.result, rawResult: observation.rawResult, limitations: observation.limitations, locations: observation.locations, confidence: request.operation === "inspect_pcap_capture" ? "derived" : "observed" }, (request.operation === "inspect_pcap_capture"
        ? { authority: "historical-reference" }
        : {})));
};
exports.createPcapEvidence = createPcapEvidence;
