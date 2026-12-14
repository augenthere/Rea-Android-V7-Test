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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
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
exports.attestGhidraNativeLoadImage = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var nativeLoadImage_js_1 = require("../domain/native/nativeLoadImage.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var GhidraLoadImageValues_js_1 = require("./GhidraLoadImageValues.js");
var isSignalAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
/** Independently verify measured load-image observations for admitted DOS and raw-binary targets. */
var attestGhidraNativeLoadImage = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var target, operation, measured, client, mapSessionError, nativeAotResult, signal, observations, snapshot_1, attested_1, snapshot, attested;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                target = input.target, operation = input.operation, measured = input.measured, client = input.client, mapSessionError = input.mapSessionError, nativeAotResult = input.nativeAotResult, signal = input.signal;
                if (isSignalAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                observations = nativeLoadImage_js_1.nativeLoadImageObservationSchema.parse(measured);
                if (target.format === "pe") {
                    if (nativeAotResult === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                                diagnostics: {
                                    reason: "The Ghidra provider did not produce read-only NativeAOT metadata for this admitted PE snapshot.",
                                },
                            }))];
                    if (isSignalAborted(signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    try {
                        return [2 /*return*/, (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse(nativeLoadImage_js_1.nativeLoadImageSchema.parse({
                                status: "unsupported",
                                reason: "Independent load-image verification currently supports DOS MZ, explicit DOS COM, and caller-supplied raw-binary targets only.",
                                observations: __assign(__assign({}, observations), { metadata_recovery: __spreadArray(__spreadArray([], ((_a = observations.metadata_recovery) !== null && _a !== void 0 ? _a : []), true), [
                                        nativeAotResult.summary,
                                    ], false) }),
                                limitations: [
                                    "Load-image verification is not performed for PE targets; NativeAOT metadata observations are derived separately from the exact admitted snapshot.",
                                ],
                            })))];
                    }
                    catch (cause) {
                        return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                                diagnostics: {
                                    reason: cause instanceof Error
                                        ? cause.message
                                        : "NativeAOT metadata could not be represented in the load-image result",
                                },
                            }))];
                    }
                }
                if (target.format !== "dos-mz" &&
                    target.format !== "dos-com" &&
                    target.format !== "raw-binary") {
                    return [2 /*return*/, (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse(nativeLoadImage_js_1.nativeLoadImageSchema.parse({
                            status: "unsupported",
                            reason: "Independent load-image verification currently supports DOS MZ, explicit DOS COM, and caller-supplied raw-binary targets only.",
                            observations: observations,
                            limitations: [
                                "Other formats expose measured mappings and source identities; no format-specific verification was performed.",
                            ],
                        })))];
                }
                if (!(target.format === "raw-binary")) return [3 /*break*/, 2];
                if (client.hashTargetSnapshot === undefined)
                    return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                            diagnostics: {
                                reason: "The Ghidra client does not expose its immutable target snapshot identity for independent raw-binary load-image verification.",
                            },
                        }))];
                return [4 /*yield*/, client.hashTargetSnapshot(signal)];
            case 1:
                snapshot_1 = _c.sent();
                if (!snapshot_1.ok)
                    return [2 /*return*/, (0, result_js_1.err)(mapSessionError(snapshot_1.error))];
                if (isSignalAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                attested_1 = (0, GhidraLoadImageValues_js_1.attestGhidraRawBinaryLoadImage)(snapshot_1.value, target, observations);
                return [2 /*return*/, attested_1.ok
                        ? (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse(attested_1.value))
                        : (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                            diagnostics: { reason: attested_1.error },
                        }))];
            case 2:
                if (client.readTargetSnapshot === undefined)
                    return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                            diagnostics: {
                                reason: "The Ghidra client does not expose its immutable target snapshot for independent load-image verification.",
                            },
                        }))];
                return [4 /*yield*/, client.readTargetSnapshot(undefined, signal)];
            case 3:
                snapshot = _c.sent();
                if (!snapshot.ok)
                    return [2 /*return*/, (0, result_js_1.err)(mapSessionError(snapshot.error))];
                if (snapshot.value.kind !== "captured")
                    return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                            diagnostics: {
                                reason: "The uncapped load-image snapshot was unexpectedly not captured.",
                            },
                        }))];
                attested = (target.format === "dos-com"
                    ? GhidraLoadImageValues_js_1.attestGhidraDosComLoadImage
                    : GhidraLoadImageValues_js_1.attestGhidraDosLoadImage)(snapshot.value.bytes, (_b = target.sha256) !== null && _b !== void 0 ? _b : "", observations);
                if (!attested.ok)
                    return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
                            diagnostics: { reason: attested.error },
                        }))];
                return [2 /*return*/, (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse(attested.value))];
        }
    });
}); };
exports.attestGhidraNativeLoadImage = attestGhidraNativeLoadImage;
