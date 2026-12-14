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
exports.writeAnalysisSnapshot = exports.readAnalysisSnapshot = void 0;
var promises_1 = require("node:timers/promises");
var analysisSnapshot_js_1 = require("../../domain/analysisSnapshot.js");
var evidenceErrors_js_1 = require("../../domain/evidenceErrors.js");
var result_js_1 = require("../../domain/result.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var JsonFiles_js_1 = require("../JsonFiles.js");
var RegularFileRead_js_1 = require("../RegularFileRead.js");
/** Read and validate an analysis snapshot from the caller's path. */
var readAnalysisSnapshot = function (path, signal, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var entries, workflows, header, metadata, loaded, snapshot, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                entries = snapshotEntryReader("provider");
                workflows = snapshotEntryReader("workflow");
                header = {};
                metadata = new Map(["target", "binding", "evidence_bundle"].map(function (name) { return [
                    name,
                    {
                        mode: "value",
                        begin: function () {
                            delete header[name];
                        },
                        accept: function (value) {
                            header[name] = value;
                        },
                        reject: function (cause) {
                            throw cause;
                        },
                    },
                ]; }));
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                return [4 /*yield*/, (0, JsonFiles_js_1.readJsonObjectMembersFile)(path, [
                        new Map([
                            ["entries", entries.reader],
                            ["workflow_entries", workflows.reader],
                        ]),
                        metadata,
                    ], signal, resources)];
            case 2:
                loaded = _a.sent();
                if (!loaded.ok)
                    return [2 /*return*/, loaded];
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                snapshot = (0, analysisSnapshot_js_1.parsePreparedAnalysisSnapshot)(header, entries.finish(), workflows.finish());
                // Deliver queued cancellation before handing a complete cache to the session.
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 3:
                // Deliver queued cancellation before handing a complete cache to the session.
                _a.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [2 /*return*/, (0, result_js_1.ok)(snapshot)];
            case 4:
                cause_1 = _a.sent();
                if (cause_1 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                    throw cause_1;
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("read_evidence_file", { cause: cause_1 }))];
                return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError(snapshotValidationMessage(cause_1), { cause: cause_1 }))];
            case 5: return [2 /*return*/];
        }
    });
}); };
exports.readAnalysisSnapshot = readAnalysisSnapshot;
var snapshotEntryReader = function (kind) {
    var seen = false;
    var entries = [];
    var failure;
    var reader = {
        mode: "array",
        begin: function () {
            seen = true;
            entries = [];
            failure = undefined;
        },
        accept: function (value) {
            if (failure === undefined)
                entries.push((0, analysisSnapshot_js_1.prepareSnapshotEntry)(value, kind));
        },
        reject: function (cause) {
            failure !== null && failure !== void 0 ? failure : (failure = { cause: cause });
        },
    };
    return {
        reader: reader,
        finish: function () {
            if (!seen)
                throw new TypeError("Analysis snapshot ".concat(kind === "provider" ? "entries" : "workflow_entries", " is missing"));
            if (failure !== undefined)
                throw failure.cause;
            return entries;
        },
    };
};
/** Atomically write a deterministic analysis snapshot to the caller's path. */
var writeAnalysisSnapshot = function (snapshot, path, overwrite, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var encoded;
    return __generator(this, function (_a) {
        try {
            encoded = (0, analysisSnapshot_js_1.serializeAnalysisSnapshot)(snapshot);
        }
        catch (cause) {
            return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError(snapshotValidationMessage(cause), { cause: cause }))];
        }
        return [2 /*return*/, (0, JsonFiles_js_1.writeTextFile)(encoded, path, overwrite, resources)];
    });
}); };
exports.writeAnalysisSnapshot = writeAnalysisSnapshot;
var snapshotValidationMessage = function (cause) {
    return cause instanceof TypeError
        ? cause.message
        : "Analysis snapshot validation failed";
};
