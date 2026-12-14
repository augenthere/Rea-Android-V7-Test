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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUnknownTools = exports.registerEvidenceTools = void 0;
var EvidenceBundleFiles_js_1 = require("../application/EvidenceBundleFiles.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var result_js_1 = require("../domain/result.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var InspectEvidenceBundle_js_1 = require("../application/investigation/InspectEvidenceBundle.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var analysisAdmission_js_1 = require("./analysisAdmission.js");
var admittedToolOperation_js_1 = require("./admittedToolOperation.js");
/** Register evidence bundle import and export tools. */
var registerEvidenceTools = function (registration) {
    registerExportEvidenceTool(registration);
    registerImportEvidenceTool(registration);
    registerSnapshotEvidenceTool(registration);
};
exports.registerEvidenceTools = registerEvidenceTools;
var registerExportEvidenceTool = function (_a) {
    var server = _a.server, session = _a.session, resources = _a.resources, exportContract = _a.exportContract;
    server.registerTool(exportContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(exportContract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var bundle, written;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    bundle = bundleForSerialization(session);
                    return [4 /*yield*/, (0, EvidenceBundleFiles_js_1.writeEvidenceBundle)(bundle, input.path, input.overwrite, resources, context.mcpReq.signal)];
                case 1:
                    written = _a.sent();
                    return [2 /*return*/, written.ok
                            ? server.delivery.toCallToolResult((0, result_js_1.ok)({
                                path: written.value.path,
                                bytes: written.value.bytes,
                                records: bundle.records.length,
                                unknowns: bundle.unknowns.length,
                            }), exportContract)
                            : server.delivery.toCallToolResult(written, exportContract)];
            }
        });
    }); });
};
var registerSnapshotEvidenceTool = function (_a) {
    var server = _a.server, session = _a.session, snapshotContract = _a.snapshotContract;
    server.registerTool(snapshotContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(snapshotContract), function (input) {
        return server.delivery.toCallToolResult((0, InspectEvidenceBundle_js_1.inspectEvidenceBundle)(bundleForSerialization(session), input), snapshotContract);
    });
};
var registerImportEvidenceTool = function (_a) {
    var server = _a.server, session = _a.session, resources = _a.resources, importContract = _a.importContract;
    var admission = (0, analysisAdmission_js_1.withAdmittedAnalysis)({ kind: "session", session: session });
    server.registerTool(importContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(importContract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, admission, importContract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var path, signal, loaded, retainedUnknownRevisions, imported;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                path = input.path;
                                signal = context.mcpReq.signal;
                                return [4 /*yield*/, (0, EvidenceBundleFiles_js_1.readImmutableEvidenceBundle)(path, signal, resources)];
                            case 1:
                                loaded = _a.sent();
                                if (!loaded.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(loaded, importContract)];
                                retainedUnknownRevisions = new Set(bundleForSerialization(session).unknowns.map(function (unknown) {
                                    return unknownRevisionKey(unknown);
                                }));
                                if (signal.aborted)
                                    return [2 /*return*/, server.delivery.toCallToolResult((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("import_evidence_bundle")), importContract)];
                                imported = session.importEvidenceBundle(loaded.value);
                                return [2 /*return*/, imported.ok
                                        ? server.delivery.toCallToolResult((0, result_js_1.ok)({
                                            imported: imported.value,
                                            unknowns_added: loaded.value.unknowns.filter(function (unknown) {
                                                return !retainedUnknownRevisions.has(unknownRevisionKey(unknown));
                                            }).length,
                                            total: bundleForSerialization(session).records.length,
                                        }), importContract)
                                        : server.delivery.toCallToolResult(imported, importContract)];
                        }
                    });
                }); })];
        });
    }); });
};
var bundleForSerialization = function (session) { var _a, _b; return (_b = (_a = session.evidenceBundleForSerialization) === null || _a === void 0 ? void 0 : _a.call(session)) !== null && _b !== void 0 ? _b : session.exportEvidenceBundle(); };
var unknownRevisionKey = function (unknown) { return "".concat(unknown.unknown_id, ":").concat(String(unknown.revision)); };
/** Register residual-unknown query and mutation tools. */
var registerListUnknownsTool = function (_a) {
    var server = _a.server, session = _a.session;
    var listContract = (0, toolContracts_js_1.toolContract)("list_unknowns");
    server.registerTool(listContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(listContract), function (input) {
        var page = session.listUnknownsPage(__assign(__assign(__assign(__assign(__assign({}, (input.status === undefined ? {} : { status: input.status })), (input.severity === undefined ? {} : { severity: input.severity })), (input.domain === undefined ? {} : { domain: input.domain })), { offset: input.offset }), (input.limit === undefined ? {} : { limit: input.limit })));
        return server.delivery.toCallToolResult((0, result_js_1.ok)(page), listContract);
    });
};
var registerRecordUnknownTool = function (_a) {
    var server = _a.server, session = _a.session;
    var recordContract = (0, toolContracts_js_1.toolContract)("record_unknown");
    server.registerTool(recordContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(recordContract), function (input) {
        var result = session.recordUnknown(input);
        return server.delivery.toCallToolResult(result, recordContract);
    });
};
var registerUpdateUnknownTool = function (_a) {
    var server = _a.server, session = _a.session;
    var updateContract = (0, toolContracts_js_1.toolContract)("update_unknown");
    server.registerTool(updateContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(updateContract), function (input) {
        var result = session.updateUnknown(input);
        return server.delivery.toCallToolResult(result, updateContract);
    });
};
var registerVerifyUnknownTool = function (_a) {
    var server = _a.server, session = _a.session;
    var verifyContract = (0, toolContracts_js_1.toolContract)("verify_unknown_resolution");
    server.registerTool(verifyContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(verifyContract), function (input) {
        return server.delivery.toCallToolResult(session.verifyUnknownResolution(input.unknown_id), verifyContract);
    });
};
var registerUnknownTools = function (registration) {
    registerListUnknownsTool(registration);
    registerRecordUnknownTool(registration);
    registerUpdateUnknownTool(registration);
    registerVerifyUnknownTool(registration);
};
exports.registerUnknownTools = registerUnknownTools;
