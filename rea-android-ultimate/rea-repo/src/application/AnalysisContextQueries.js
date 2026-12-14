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
exports.inspectAddressContext = exports.getNavigationContext = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var AnalysisDocument_js_1 = require("./AnalysisDocument.js");
var result_js_1 = require("../domain/result.js");
var parameters = function (document, address) { return (__assign(__assign({}, (document === undefined ? {} : { document: document })), (address === undefined ? {} : { address: address }))); };
var executionOptions = function (signal) {
    return signal === undefined ? {} : { signal: signal };
};
/** Compose the provider's volatile selection state into one coherent query. */
var getNavigationContext = function (analysis, input, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var document, _a, documentName, documentArgs, address, procedure;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if (!((_b = input.document) !== null && _b !== void 0)) return [3 /*break*/, 1];
                _a = _b;
                return [3 /*break*/, 3];
            case 1: return [4 /*yield*/, analysis.execute("current_document", {}, executionOptions(signal))];
            case 2:
                _a = (_c.sent());
                _c.label = 3;
            case 3:
                document = _a;
                if (typeof document !== "string" && !document.ok)
                    return [2 /*return*/, document];
                documentName = typeof document === "string" ? document : document.value.result;
                if (typeof documentName !== "string")
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("current_document", "expected a document identity string"))];
                documentArgs = parameters(documentName);
                return [4 /*yield*/, analysis.execute("current_address", documentArgs, executionOptions(signal))];
            case 4:
                address = _c.sent();
                if (!address.ok)
                    return [2 /*return*/, address];
                if (typeof address.value.result !== "string")
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("current_address", "expected an address string"))];
                return [4 /*yield*/, analysis.execute("resolve_containing_procedure", parameters(documentName, address.value.result), executionOptions(signal))];
            case 5:
                procedure = _c.sent();
                if (!procedure.ok) {
                    if (!isMissingCurrentProcedure(procedure.error))
                        return [2 /*return*/, procedure];
                    return [2 /*return*/, (0, result_js_1.ok)({
                            document: documentName,
                            address: address.value.result,
                            procedure: null,
                        })];
                }
                return [2 /*return*/, (0, result_js_1.ok)({
                        document: documentName,
                        address: address.value.result,
                        procedure: containingProcedureName(procedure.value.result),
                    })];
        }
    });
}); };
exports.getNavigationContext = getNavigationContext;
/** Inspect bounded provider-neutral facets at one explicit reproducible address. */
var inspectAddressContext = function (analysis, input, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var document, args, operations, results, _i, results_1, result, name, procedure, comment, inlineComment, bookmarks;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, AnalysisDocument_js_1.resolveAnalysisDocument)(analysis, input.document, signal)];
            case 1:
                document = _a.sent();
                if (!document.ok)
                    return [2 /*return*/, document];
                args = parameters(document.value, input.address);
                operations = [
                    "address_name",
                    "resolve_containing_procedure",
                    "comment",
                    "inline_comment",
                    "list_bookmarks",
                ];
                return [4 /*yield*/, Promise.all(operations.map(function (operation) {
                        return analysis.execute(operation, operation === "list_bookmarks" ? parameters(document.value) : args, executionOptions(signal));
                    }))];
            case 2:
                results = _a.sent();
                for (_i = 0, results_1 = results; _i < results_1.length; _i++) {
                    result = results_1[_i];
                    if (!result.ok && isRequestLevelFailure(result.error))
                        return [2 /*return*/, result];
                }
                name = facet(results[0], operations[0]);
                procedure = facet(results[1], operations[1]);
                comment = facet(results[2], operations[2]);
                inlineComment = facet(results[3], operations[3]);
                bookmarks = facet(results[4], operations[4]);
                return [2 /*return*/, (0, result_js_1.ok)({
                        address: input.address,
                        document: document.value,
                        name: name,
                        procedure: procedure,
                        comment: comment,
                        inline_comment: inlineComment,
                        bookmarks: bookmarks.state === "available"
                            ? matchingBookmarks(bookmarks.value, resolvedAddress(results[1], input.address))
                            : bookmarks,
                    })];
        }
    });
}); };
exports.inspectAddressContext = inspectAddressContext;
var facet = function (result, operation) {
    var _a;
    return (result === null || result === void 0 ? void 0 : result.ok) === true
        ? { state: "available", value: result.value.result }
        : {
            state: "unavailable",
            reason: (_a = result === null || result === void 0 ? void 0 : result.error.message) !== null && _a !== void 0 ? _a : "".concat(operation, " returned no result"),
            remediation: "Call ".concat(operation, " directly to inspect provider availability and diagnostics."),
        };
};
var isMissingCurrentProcedure = function (error) {
    return /(?:no procedure exists|not in a procedure)/iu.test(error.message);
};
var isRequestLevelFailure = function (error) {
    return error._tag === "AnalysisCancelledError" ||
        error._tag === "AnalysisTimeoutError" ||
        error._tag === "NoBinaryOpenError";
};
var containingProcedureName = function (value) {
    if (typeof value !== "object" || value === null || Array.isArray(value))
        return null;
    if (value.found !== true)
        return null;
    var procedure = value.procedure;
    if (typeof procedure !== "object" ||
        procedure === null ||
        Array.isArray(procedure))
        return null;
    return typeof procedure.name === "string" ? procedure.name : null;
};
var resolvedAddress = function (result, fallback) {
    if ((result === null || result === void 0 ? void 0 : result.ok) !== true)
        return fallback;
    var value = result.value.result;
    if (typeof value !== "object" || value === null || Array.isArray(value))
        return fallback;
    return typeof value.query_address === "string"
        ? value.query_address
        : fallback;
};
var matchingBookmarks = function (value, address) {
    if (!Array.isArray(value))
        return {
            state: "unavailable",
            reason: "list_bookmarks returned malformed output; expected an array.",
            remediation: "Retry list_bookmarks directly and report the provider output shape if it remains malformed.",
        };
    var parsed = hopperValues_js_1.analysisBookmarkSchema.array().safeParse(value);
    if (!parsed.success)
        return {
            state: "unavailable",
            reason: "list_bookmarks returned malformed entries; expected an address string and a string or null name.",
            remediation: "Retry list_bookmarks directly and report the provider output shape if it remains malformed.",
        };
    return {
        state: "available",
        value: parsed.data.filter(function (bookmark) { return bookmark.address === address; }),
    };
};
