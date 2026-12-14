"use strict";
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
exports.writeEvidenceBundle = exports.readImmutableEvidenceBundle = exports.readEvidenceBundle = void 0;
var node_path_1 = require("node:path");
var evidenceBundle_js_1 = require("../domain/evidenceBundle.js");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var result_js_1 = require("../domain/result.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var processCaptureParsing_js_1 = require("../domain/process/processCaptureParsing.js");
var jsonSerialization_js_1 = require("../domain/jsonSerialization.js");
var JsonFiles_js_1 = require("./JsonFiles.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
/** Read and validate an evidence bundle at the caller-supplied path. */
var readEvidenceBundle = function (path, signal, resources) {
    return readBundle(path, evidenceBundle_js_1.parseEvidenceBundle, signal, resources);
};
exports.readEvidenceBundle = readEvidenceBundle;
/** Read an authenticated immutable snapshot for a subsequent session import. */
var readImmutableEvidenceBundle = function (path, signal, resources) {
    return readBundle(path, evidenceBundle_js_1.parseImmutableEvidenceBundle, signal, resources);
};
exports.readImmutableEvidenceBundle = readImmutableEvidenceBundle;
var readBundle = function (path, parseBundle, signal, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var loaded, bundle, failure, _i, _a, record;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("import_evidence_bundle"))];
                return [4 /*yield*/, (0, JsonFiles_js_1.readJsonFile)(path, signal, resources).catch(function (cause) {
                        // A failed close transfers a live handle owner; preserve that failure.
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true &&
                            !(cause instanceof RegularFileRead_js_1.RegularFileCleanupFailure))
                            return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("import_evidence_bundle", { cause: cause }));
                        throw cause;
                    })];
            case 1:
                loaded = _b.sent();
                if (!loaded.ok)
                    return [2 /*return*/, loaded];
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("import_evidence_bundle"))];
                try {
                    bundle = parseBundle(loaded.value);
                }
                catch (cause) {
                    failure = (0, evidenceBundle_js_1.describeEvidenceBundleFailure)(loaded.value, cause);
                    if (failure.kind === "single-record")
                        return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("read", "wrong-kind", {
                                path: (0, node_path_1.resolve)(path),
                                cause: cause,
                                userMessage: failure.message,
                            }))];
                    return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Evidence bundle validation failed", {
                            cause: cause,
                            userMessage: failure.message,
                        }))];
                }
                for (_i = 0, _a = bundle.records; _i < _a.length; _i++) {
                    record = _a[_i];
                    if (record.predicate_type !== "rea.process-capture")
                        continue;
                    try {
                        (0, processCaptureParsing_js_1.parseProcessCapture)(record.normalized_result);
                    }
                    catch (cause) {
                        return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Evidence bundle validation failed", {
                                cause: cause,
                                userMessage: "Process capture record ".concat(record.evidence_id, " has an invalid normalized_result (").concat((0, evidenceBundle_js_1.describeValidationFailure)(cause), "). Recreate or re-export the bundle, then try again."),
                            }))];
                    }
                }
                return [2 /*return*/, (0, result_js_1.ok)(bundle)];
        }
    });
}); };
/** Atomically write deterministic evidence JSON at the caller-supplied path. */
var writeEvidenceBundle = function (bundle, path, overwrite, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var checked;
    return __generator(this, function (_a) {
        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("export_evidence_bundle"))];
        try {
            checked = (0, evidenceBundle_js_1.parseEvidenceBundle)(bundle);
        }
        catch (cause) {
            return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Evidence bundle validation failed", {
                    cause: cause,
                }))];
        }
        return [2 /*return*/, (0, JsonFiles_js_1.writeTextParts)((0, jsonSerialization_js_1.bufferedJsonParts)((0, jsonSerialization_js_1.canonicalJsonParts)(checked)), path, overwrite, resources, signal === undefined
                ? undefined
                : { signal: signal, operation: "export_evidence_bundle" })];
    });
}); };
exports.writeEvidenceBundle = writeEvidenceBundle;
