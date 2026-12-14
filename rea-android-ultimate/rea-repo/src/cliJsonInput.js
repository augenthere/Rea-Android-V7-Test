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
exports.resolveCliJsonPaths = exports.parseCliJsonInput = void 0;
var node_path_1 = require("node:path");
var JsonInputFile_js_1 = require("./application/JsonInputFile.js");
var RegularFile_js_1 = require("./filesystem/RegularFile.js");
var analysisErrorCore_js_1 = require("./domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("./domain/analysisErrorProjection.js");
var safeJson_js_1 = require("./domain/safeJson.js");
/** Parse inline JSON or one local JSON file for a CLI workflow. */
var parseCliJsonInput = function (value, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var inline, parsed, cause_1, systemCode;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                inline = (0, safeJson_js_1.safeParseJson)(value);
                if (inline.ok)
                    return [2 /*return*/, { ok: true, value: inline.value }];
                _b.label = 1;
            case 1:
                _b.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, JsonInputFile_js_1.readJsonInputFile)(value, operation)];
            case 2:
                parsed = _b.sent();
                return [2 /*return*/, parsed.ok
                        ? { ok: true, value: parsed.value }
                        : {
                            ok: false,
                            error: __assign(__assign({ error: "Application workflow failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(parsed.error)), { input_path: value, input_reason: parsed.error._tag === "AnalysisInputError"
                                    ? "invalid-json"
                                    : "too-large" }),
                        }];
            case 3:
                cause_1 = _b.sent();
                systemCode = accessDeniedSystemCode(cause_1);
                if (systemCode !== undefined)
                    return [2 /*return*/, jsonAccessDeniedError(value, operation, systemCode, cause_1)];
                if (["{", "["].includes((_a = value.trimStart()[0]) !== null && _a !== void 0 ? _a : "") &&
                    cannotBeAnExistingFile(cause_1) &&
                    !hasExplicitJsonFileExtension(value))
                    return [2 /*return*/, { ok: false, error: inputError(operation) }];
                if (!(cause_1 instanceof Error) ||
                    !("code" in cause_1) ||
                    typeof cause_1.code !== "string")
                    throw cause_1;
                return [2 /*return*/, jsonFileError(value, operation, "read-failed", cause_1)];
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.parseCliJsonInput = parseCliJsonInput;
var accessDeniedSystemCode = function (cause) {
    if (!(cause instanceof Error) || !("code" in cause))
        return undefined;
    return cause.code === "EACCES" || cause.code === "EPERM"
        ? cause.code
        : undefined;
};
/**
 * A `file:` URL or `scheme://` URL is not an operator-relative filesystem path.
 * One-letter prefixes stay paths so Windows drive paths resolve normally.
 */
var URL_REFERENCE = /^(?:file:|[A-Za-z][A-Za-z0-9+.-]+:\/\/)/iu;
/**
 * Resolve named string fields of CLI-supplied JSON against the operator
 * working directory. Each entry is a key path from the document root; only
 * fields holding nonblank, non-URL strings are resolved, everything else passes
 * through untouched so shared schemas can reject blank paths and URLs. Shared MCP
 * contracts reject relative paths, so CLI workflows resolve operator-relative
 * values before validation.
 */
var resolveCliJsonPaths = function (value, paths) {
    var resolved = value;
    for (var _i = 0, paths_1 = paths; _i < paths_1.length; _i++) {
        var keys = paths_1[_i];
        resolved = resolveJsonPath(resolved, keys);
    }
    return resolved;
};
exports.resolveCliJsonPaths = resolveCliJsonPaths;
var resolveJsonPath = function (value, keys) {
    var head = keys[0], tail = keys.slice(1);
    if (typeof value !== "object" || value === null || Array.isArray(value))
        return value;
    var entries = Object.entries(value).map(function (_a) {
        var key = _a[0], entry = _a[1];
        if (key !== head)
            return [key, entry];
        if (tail.length === 0)
            return [
                key,
                typeof entry === "string" &&
                    entry.trim().length > 0 &&
                    !URL_REFERENCE.test(entry)
                    ? (0, node_path_1.resolve)(entry)
                    : entry,
            ];
        return [key, resolveJsonPath(entry, tail)];
    });
    return Object.fromEntries(entries);
};
var cannotBeAnExistingFile = function (cause) {
    return typeof cause === "object" &&
        cause !== null &&
        "code" in cause &&
        (cause.code === "ENOENT" ||
            cause.code === "ENAMETOOLONG" ||
            cause.code === "ENOTDIR");
};
var hasExplicitJsonFileExtension = function (value) {
    return value.toLowerCase().endsWith(".json");
};
var inputError = function (operation) { return (__assign({ error: "Application workflow failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
    { path: [], reason: "invalid_format", expected: "JSON" },
])))); };
var jsonFileError = function (path, operation, reason, cause) { return ({
    ok: false,
    error: __assign(__assign(__assign({ error: "Application workflow failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisInputError(operation, cause === undefined ? undefined : { cause: cause }, reason === "invalid-json"
        ? [{ path: [], reason: "invalid_format", expected: "JSON" }]
        : [readFailureIssue(path, cause)]))), (path === undefined ? {} : { input_path: path })), { input_reason: reason }),
}); };
var jsonAccessDeniedError = function (path, operation, systemCode, cause) { return ({
    ok: false,
    error: __assign(__assign({ error: "Application workflow failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, path, systemCode, { cause: cause }))), { input_path: path, input_reason: "read-failed" }),
}); };
/** Preserve file-selection and system failures alongside the requested path. */
var readFailureIssue = function (path, cause) {
    var code = typeof cause === "object" &&
        cause !== null &&
        "code" in cause &&
        typeof cause.code === "string"
        ? " (".concat(cause.code, ")")
        : "";
    return {
        path: [],
        reason: "invalid_value",
        message: cause instanceof RegularFile_js_1.NonRegularFileReadError && cause.code === "ENOTFILE"
            ? "The JSON input must be a regular file".concat(code, ": ").concat(path !== null && path !== void 0 ? path : "")
            : "The JSON input file could not be read".concat(code, ": ").concat(path !== null && path !== void 0 ? path : ""),
    };
};
