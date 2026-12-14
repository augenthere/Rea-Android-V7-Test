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
exports.registerAndroidTools = void 0;
var AndroidPackageInspection_js_1 = require("../application/android/AndroidPackageInspection.js");
var AndroidSearchEvidenceSummary_js_1 = require("../application/android/AndroidSearchEvidenceSummary.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind Android handlers to their exact named contracts through shared workflows. */
var registerAndroidTools = function (server, service, logger, recordEvidence, withAdmittedAnalysis, evidenceById) {
    var handler = (0, contractToolHandler_js_1.createContractToolHandler)(server, service, logger, recordEvidence, withAdmittedAnalysis);
    // Focused class searches keep complete raw inventory in the retained
    // record and deliver a bounded summary inline; the generic handler then
    // records and delivers the summary as the search contract's Evidence.
    var searchService = {
        execute: function (operation, input, options) { return __awaiter(void 0, void 0, void 0, function () {
            var executed;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, service.execute(operation, input, options)];
                    case 1:
                        executed = _a.sent();
                        if (!executed.ok)
                            return [2 /*return*/, executed];
                        return [2 /*return*/, (0, AndroidSearchEvidenceSummary_js_1.summarizeRetainedAndroidSearch)(executed.value, recordEvidence)];
                }
            });
        }); },
    };
    var searchHandler = (0, contractToolHandler_js_1.createContractToolHandler)(server, searchService, logger, recordEvidence, withAdmittedAnalysis);
    var packageContract = (0, toolContracts_js_1.toolContract)("inspect_android_package");
    var packageService = {
        execute: function (_operation, input, options) {
            return (0, AndroidPackageInspection_js_1.inspectAndroidPackage)(service, input, { recordEvidence: recordEvidence, evidenceById: evidenceById }, options);
        },
    };
    var packageHandler = (0, contractToolHandler_js_1.createContractToolHandler)(server, packageService, logger, recordEvidence, withAdmittedAnalysis);
    server.registerTool(packageContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(packageContract), packageHandler(packageContract));
    var searchContract = (0, toolContracts_js_1.toolContract)("search_android_classes");
    server.registerTool(searchContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(searchContract), searchHandler(searchContract));
    var classContract = (0, toolContracts_js_1.toolContract)("inspect_android_class");
    server.registerTool(classContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(classContract), handler(classContract));
    var methodContract = (0, toolContracts_js_1.toolContract)("inspect_android_method");
    server.registerTool(methodContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(methodContract), handler(methodContract));
    var referencesContract = (0, toolContracts_js_1.toolContract)("trace_android_references");
    server.registerTool(referencesContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(referencesContract), handler(referencesContract));
};
exports.registerAndroidTools = registerAndroidTools;
