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
exports.compareEvidenceBundlesCommand = exports.exportEvidenceBundleCommand = exports.importEvidenceBundleCommand = void 0;
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var bundleComparison_js_1 = require("../domain/bundleComparison.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var EvidenceBundleFiles_js_1 = require("./EvidenceBundleFiles.js");
/** Validate a standalone bundle and report its complete record/revision counts. */
var importEvidenceBundleCommand = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var loaded;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, EvidenceBundleFiles_js_1.readEvidenceBundle)(path)];
            case 1:
                loaded = _a.sent();
                if (!loaded.ok)
                    return [2 /*return*/, loaded];
                return [2 /*return*/, (0, result_js_1.ok)({
                        imported: loaded.value.records.length,
                        unknowns_added: loaded.value.unknowns.length,
                        total: loaded.value.records.length,
                    })];
        }
    });
}); };
exports.importEvidenceBundleCommand = importEvidenceBundleCommand;
/** Validate a source bundle and atomically export canonical bytes. */
var exportEvidenceBundleCommand = function (sourcePath, outputPath, overwrite) { return __awaiter(void 0, void 0, void 0, function () {
    var loaded, resources, written, cleanupSucceeded, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, (0, EvidenceBundleFiles_js_1.readImmutableEvidenceBundle)(sourcePath)];
            case 1:
                loaded = _b.sent();
                if (!loaded.ok)
                    return [2 /*return*/, loaded];
                resources = new ArtifactResourceScope_js_1.ArtifactResourceScope();
                return [4 /*yield*/, (0, EvidenceBundleFiles_js_1.writeEvidenceBundle)(loaded.value, outputPath, overwrite, resources)];
            case 2:
                written = _b.sent();
                if (written.ok)
                    return [2 /*return*/, projectWrite(loaded.value, written)];
                cleanupSucceeded = false;
                _b.label = 3;
            case 3:
                _b.trys.push([3, 5, , 6]);
                return [4 /*yield*/, resources.close()];
            case 4:
                _b.sent();
                cleanupSucceeded = true;
                return [3 /*break*/, 6];
            case 5:
                _a = _b.sent();
                return [3 /*break*/, 6];
            case 6:
                if (cleanupSucceeded &&
                    written.error instanceof evidenceErrors_js_1.EvidenceFileError &&
                    written.error.published) {
                    return [2 /*return*/, projectWrite(loaded.value, {
                            ok: true,
                            value: written.error.published,
                        })];
                }
                return [2 /*return*/, written];
        }
    });
}); };
exports.exportEvidenceBundleCommand = exportEvidenceBundleCommand;
/** Compare two validated canonical Evidence bundles without session state. */
var compareEvidenceBundlesCommand = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, left, right;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, Promise.all([
                    (0, EvidenceBundleFiles_js_1.readImmutableEvidenceBundle)(input.leftPath),
                    (0, EvidenceBundleFiles_js_1.readImmutableEvidenceBundle)(input.rightPath),
                ])];
            case 1:
                _a = _b.sent(), left = _a[0], right = _a[1];
                if (!left.ok)
                    return [2 /*return*/, left];
                if (!right.ok)
                    return [2 /*return*/, right];
                try {
                    return [2 /*return*/, (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse((0, bundleComparison_js_1.compareBundles)(left.value, right.value)))];
                }
                catch (cause) {
                    return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Evidence bundle comparison failed", {
                            cause: cause,
                        }))];
                }
                return [2 /*return*/];
        }
    });
}); };
exports.compareEvidenceBundlesCommand = compareEvidenceBundlesCommand;
var projectWrite = function (bundle, written) {
    return written.ok
        ? (0, result_js_1.ok)({
            path: written.value.path,
            bytes: written.value.bytes,
            records: bundle.records.length,
        })
        : (0, result_js_1.err)(written.error);
};
