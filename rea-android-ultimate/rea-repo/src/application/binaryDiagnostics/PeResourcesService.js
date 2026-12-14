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
exports.PeResourcesService = void 0;
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidence_js_1 = require("../../domain/evidence.js");
var peResources_js_1 = require("../../domain/native/peResources.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var result_js_1 = require("../../domain/result.js");
var ProviderOperationExecution_js_1 = require("../ProviderOperationExecution.js");
/** Shared caller validation, output parsing and Evidence provenance for CLI/MCP. */
var PeResourcesService = /** @class */ (function () {
    function PeResourcesService(provider) {
        this.provider = provider;
    }
    PeResourcesService.prototype.close = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = this.provider).close) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : Promise.resolve();
    };
    PeResourcesService.prototype.inspect = function (rawInput, options) {
        return __awaiter(this, void 0, void 0, function () {
            var operation, input, result, report, value;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        operation = "inspect_pe_resources";
                        if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                        input = peResources_js_1.inspectPeResourcesInputSchema.safeParse(rawInput);
                        if (!input.success)
                            return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, input.error.issues, rawInput, {
                                    cause: input.error,
                                }))];
                        if (!(0, node_path_1.isAbsolute)(input.data.path))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
                                    {
                                        path: ["path"],
                                        reason: "invalid_format",
                                        message: "Expected an absolute filesystem path on this host.",
                                    },
                                ]))];
                        return [4 /*yield*/, this.provider.inspect(input.data, options)];
                    case 1:
                        result = _b.sent();
                        if (!result.ok)
                            return [2 /*return*/, result];
                        report = peResources_js_1.peResourcesSchema.safeParse(result.value);
                        if (!report.success ||
                            report.data.artifact.path !== input.data.path ||
                            !validReport(report.data, input.data.max_entries, input.data.max_file_bytes))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "PE resource provider returned malformed output or changed artifact identity."))];
                        value = report.data;
                        return [2 /*return*/, (0, ProviderOperationExecution_js_1.completeProviderEvidence)((0, evidence_js_1.createEvidence)({
                                path: value.artifact.path,
                                format: "pe",
                                sha256: value.artifact.sha256,
                            }, this.provider.identity, {
                                operation: operation,
                                parameters: input.data,
                                result: value,
                                confidence: "observed",
                                limitations: value.limitations,
                                locations: [{ kind: "artifact-path", path: value.artifact.path }],
                            }), options === null || options === void 0 ? void 0 : options.signal)];
                }
            });
        });
    };
    return PeResourcesService;
}());
exports.PeResourcesService = PeResourcesService;
/** Check cross-field invariants before provider output becomes public Evidence. */
var validReport = function (report, maxEntries, maxBytes) {
    var inside = function (_a) {
        var offset = _a.offset, bytes = _a.bytes;
        return offset <= report.artifact.bytes - bytes;
    };
    if (report.artifact.bytes > maxBytes ||
        report.coverage.resources !== report.resources.length ||
        report.coverage.examined_entries > maxEntries ||
        report.coverage.examined_entries !==
            report.directories.reduce(function (sum, item) { return sum + item.named_entries + item.id_entries; }, 0))
        return false;
    if (report.directory === null &&
        (report.directories.length > 0 || report.resources.length > 0))
        return false;
    if (report.directory !== null &&
        (!inside(report.directory.location) ||
            !inside(report.directory.data_directory_location)))
        return false;
    if (!report.directories.every(function (item) { return inside(item.location); }))
        return false;
    if (!report.resources.every(function (item, index) {
        return item.index === index &&
            inside(item.data_entry_location) &&
            inside(item.payload.location) &&
            item.entry_locations.every(inside) &&
            [item.type, item.name, item.language].every(function (identity) { return identity.kind === "id" || inside(identity.location); });
    }))
        return false;
    return report.icon_groups.every(function (group) {
        var resource = report.resources[group.resource_index];
        if (resource === undefined ||
            resource.type.kind !== "id" ||
            resource.type.id !== 14)
            return false;
        return group.images.every(function (image) {
            var _a, _b;
            return inside(image.location) &&
                image.location.offset >= resource.payload.location.offset &&
                image.location.offset + image.location.bytes <=
                    resource.payload.location.offset + resource.payload.location.bytes &&
                image.candidate_resource_indices.every(function (index) {
                    var icon = report.resources[index];
                    return (icon !== undefined &&
                        icon.type.kind === "id" &&
                        icon.type.id === 3 &&
                        icon.name.kind === "id" &&
                        icon.name.id === image.resource_id);
                }) &&
                (image.same_language_resource_index === null
                    ? image.size_matches === null
                    : image.candidate_resource_indices.includes(image.same_language_resource_index) &&
                        sameIdentity((_a = report.resources[image.same_language_resource_index]) === null || _a === void 0 ? void 0 : _a.language, resource.language) &&
                        image.size_matches ===
                            (((_b = report.resources[image.same_language_resource_index]) === null || _b === void 0 ? void 0 : _b.payload.location.bytes) ===
                                image.declared_bytes));
        });
    });
};
var sameIdentity = function (left, right) {
    return (left === null || left === void 0 ? void 0 : left.kind) === "id" && right.kind === "id"
        ? left.id === right.id
        : (left === null || left === void 0 ? void 0 : left.kind) === "name" &&
            right.kind === "name" &&
            left.utf16le_hex === right.utf16le_hex;
};
