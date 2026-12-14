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
exports.inspectNativeDispatch = void 0;
var zod_1 = require("zod");
var toolOutputSchemaPrimitives_js_1 = require("../../contracts/toolOutputSchemaPrimitives.js");
var objcSwiftMetadata_js_1 = require("../../domain/native/objcSwiftMetadata.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var result_js_1 = require("../../domain/result.js");
/** Prefer validated binary metadata, otherwise preserve the bound provider's symbol-only coverage. */
var inspectNativeDispatch = function (analysis, maxRecords, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var binaryMetadata, execution, names;
    var _a, _b, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0: return [4 /*yield*/, analysis.execute("inspect_native_dispatch_metadata", { max_records: maxRecords }, signal === undefined ? {} : { signal: signal })];
            case 1:
                binaryMetadata = _e.sent();
                if (binaryMetadata.ok)
                    return [2 /*return*/, (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse(objcSwiftMetadata_js_1.nativeDispatchMetadataResultSchema.parse(binaryMetadata.value.result)))];
                if (binaryMetadata.error._tag !== "AnalysisCapabilityUnavailableError")
                    return [2 /*return*/, (0, result_js_1.err)(binaryMetadata.error)];
                return [4 /*yield*/, analysis.execute("list_names", {}, signal === undefined ? {} : { signal: signal })];
            case 2:
                execution = _e.sent();
                if (!execution.ok)
                    return [2 /*return*/, (0, result_js_1.err)(execution.error)];
                names = zod_1.z
                    .array(zod_1.z.union([
                    toolOutputSchemaPrimitives_js_1.addressedValue.strict(),
                    toolOutputSchemaPrimitives_js_1.addressedValue
                        .omit({ value: true })
                        .extend({ name: zod_1.z.string() })
                        .strict(),
                ]))
                    .safeParse(execution.value.result);
                if (!names.success)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("list_names", "provider returned an invalid inventory"))];
                return [2 /*return*/, (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse(objcSwiftMetadata_js_1.nativeDispatchMetadataResultSchema.parse({
                        target_sha256: (_b = (_a = execution.value.subject) === null || _a === void 0 ? void 0 : _a.sha256) !== null && _b !== void 0 ? _b : null,
                        provider: execution.value.provider,
                        analysis_profile_digest: (_d = (_c = execution.value.analysisProfile) === null || _c === void 0 ? void 0 : _c.digest) !== null && _d !== void 0 ? _d : null,
                        result: (0, objcSwiftMetadata_js_1.inspectNativeDispatchMetadata)(names.data.map(function (entry) { return ({
                            address: entry.address,
                            name: "value" in entry ? entry.value : entry.name,
                        }); }), maxRecords),
                    })))];
        }
    });
}); };
exports.inspectNativeDispatch = inspectNativeDispatch;
