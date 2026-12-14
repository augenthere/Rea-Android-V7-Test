"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PwntoolsRecordedCrashProvider = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var recordedCrash_js_1 = require("../../domain/native/recordedCrash.js");
var PrivateRuntimeRoot_js_1 = require("../../process/PrivateRuntimeRoot.js");
var PwntoolsDecoder_js_1 = require("./PwntoolsDecoder.js");
var PwntoolsRelease_js_1 = require("./PwntoolsRelease.js");
var RecordedCrashSourceBindings_js_1 = require("./RecordedCrashSourceBindings.js");
var RecordedCrashStructureBindings_js_1 = require("./RecordedCrashStructureBindings.js");
var PwndbgCoreContext_js_1 = require("../pwndbg/PwndbgCoreContext.js");
/** Preserve every recorded thread while optionally enriching the same owned snapshot. */
var PwntoolsRecordedCrashProvider = /** @class */ (function (_super) {
    __extends(PwntoolsRecordedCrashProvider, _super);
    function PwntoolsRecordedCrashProvider(environment, launcher, createRuntime) {
        if (createRuntime === void 0) { createRuntime = function () { return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-recorded-crash-" }); }; }
        var _this = _super.call(this, {
            identity: PwntoolsRelease_js_1.PWNTOOLS_PROVIDER_IDENTITY,
            operation: "inspect_recorded_crash",
            bridge: new URL("../../../bridge/pwntools/recorded_crash.py", import.meta.url),
            payloadSchema: recordedCrash_js_1.recordedCrashPayloadSchema,
            project: function (_a) { return __awaiter(_this, [_a], void 0, function (_b) {
                var validate, checked, value, checkBytes, _i, _c, note, _d, _e, padding, _f, _g, thread, _h, _j, register, start, context, enriched, cause_1;
                var _k, _l, _m, _o;
                var input = _b.input, payload = _b.payload, snapshot = _b.snapshot, rootPath = _b.rootPath, resources = _b.resources, diagnostics = _b.diagnostics, options = _b.options, runCommand = _b.runCommand;
                return __generator(this, function (_p) {
                    switch (_p.label) {
                        case 0:
                            validate = function (debuggerContext) {
                                return recordedCrash_js_1.recordedCrashSchema.safeParse(__assign(__assign({}, payload), { artifact: {
                                        path: input.path,
                                        sha256: snapshot.sha256,
                                        bytes: snapshot.bytes.length,
                                    }, debugger: debuggerContext, decoder_diagnostics: diagnostics, diagnostics: debuggerContext.status === "available"
                                        ? (0, PwndbgCoreContext_js_1.recordedCrashStageOutput)(diagnostics, debuggerContext.diagnostics)
                                        : diagnostics }));
                            };
                            checked = validate({ status: "not-requested" });
                            if (!checked.success)
                                throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_recorded_crash", "Recorded core reply is invalid: ".concat((_l = (_k = checked.error.issues[0]) === null || _k === void 0 ? void 0 : _k.message) !== null && _l !== void 0 ? _l : "schema mismatch"), { capturedOutput: diagnostics });
                            value = checked.data;
                            (0, RecordedCrashStructureBindings_js_1.validateRecordedCrashStructure)(value, snapshot.bytes, diagnostics);
                            checkBytes = function (raw, range) {
                                var start = Number(BigInt(range.offset));
                                var length = Number(BigInt(range.bytes));
                                if (!Buffer.from(raw, "base64").equals(snapshot.bytes.subarray(start, start + length)))
                                    throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_recorded_crash", "Reported raw note bytes differ from the selected snapshot.", { capturedOutput: diagnostics });
                            };
                            for (_i = 0, _c = value.notes; _i < _c.length; _i++) {
                                note = _c[_i];
                                checkBytes(note.owner_bytes_base64, note.owner_location);
                                checkBytes(note.descriptor_bytes_base64, note.descriptor_location);
                            }
                            for (_d = 0, _e = value.note_padding; _d < _e.length; _d++) {
                                padding = _e[_d];
                                checkBytes(padding.bytes_base64, padding.location);
                            }
                            (0, RecordedCrashSourceBindings_js_1.validateRecordedCrashSources)(value, snapshot.bytes, diagnostics);
                            for (_f = 0, _g = value.threads; _f < _g.length; _f++) {
                                thread = _g[_f];
                                for (_h = 0, _j = thread.registers; _h < _j.length; _h++) {
                                    register = _j[_h];
                                    start = Number(BigInt(register.location.offset));
                                    if (snapshot.bytes.readBigUInt64LE(start) !== BigInt(register.value))
                                        throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_recorded_crash", "Reported register value differs from its recorded source bytes.", { capturedOutput: diagnostics });
                                }
                            }
                            if (!input.include_debugger_context)
                                return [2 /*return*/, value];
                            _p.label = 1;
                        case 1:
                            _p.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, (0, PwndbgCoreContext_js_1.inspectPwndbgCore)({
                                    environment: environment,
                                    rootPath: rootPath,
                                    resources: resources,
                                    diagnostics: diagnostics,
                                    options: options,
                                    runCommand: runCommand,
                                })];
                        case 2:
                            context = _p.sent();
                            enriched = validate(context);
                            if (!enriched.success)
                                throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_recorded_crash", "Recorded debugger context is invalid: ".concat((_o = (_m = enriched.error.issues[0]) === null || _m === void 0 ? void 0 : _m.message) !== null && _o !== void 0 ? _o : "schema mismatch"), {
                                    capturedOutput: context.status === "available"
                                        ? (0, PwndbgCoreContext_js_1.recordedCrashStageOutput)(diagnostics, context.diagnostics)
                                        : diagnostics,
                                });
                            return [2 /*return*/, enriched.data];
                        case 3:
                            cause_1 = _p.sent();
                            if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                                cause_1.retainPartialObservation(__assign(__assign({}, value), { debugger: { status: "unavailable", requested: true } }));
                            throw cause_1;
                        case 4: return [2 /*return*/];
                    }
                });
            }); },
        }, environment, launcher, createRuntime) || this;
        return _this;
    }
    return PwntoolsRecordedCrashProvider;
}(PwntoolsDecoder_js_1.PwntoolsDecoder));
exports.PwntoolsRecordedCrashProvider = PwntoolsRecordedCrashProvider;
