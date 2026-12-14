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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.importReferenceSource = exports.normalizeHistoricalSourceParseFailures = void 0;
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var referenceSourceGraph_js_1 = require("../domain/referenceSourceGraph.js");
var result_js_1 = require("../domain/result.js");
var ReferenceSourceReader_js_1 = require("../reference/ReferenceSourceReader.js");
var ReferenceSourceImportEntries_js_1 = require("./ReferenceSourceImportEntries.js");
var ReferenceSourceVcsAdapter_js_1 = require("./ReferenceSourceVcsAdapter.js");
var ReferenceSourceImportPolicy_js_1 = require("./ReferenceSourceImportPolicy.js");
var failure = function (code, message) { return ({
    tag: "reference-source-import",
    code: code,
    message: message,
}); };
var cancelled = function (partial) { return (__assign(__assign({}, failure("cancelled", "Reference source import cancelled")), (partial === undefined ? {} : { partial: partial }))); };
var isAborted = function (signal) { return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true; };
var relationshipKey = function (relationship) {
    return "".concat(relationship.from_path, "\0").concat(relationship.to, "\0").concat(relationship.kind, "\0").concat(relationship.resolution, "\0").concat(relationship.parse_state);
};
var deduplicateRelationships = function (relationships) {
    var seen = new Set();
    var result = [];
    for (var _i = 0, relationships_1 = relationships; _i < relationships_1.length; _i++) {
        var relationship = relationships_1[_i];
        var key = relationshipKey(relationship);
        if (seen.has(key))
            continue;
        seen.add(key);
        result.push(relationship);
    }
    return result;
};
/** Sort parse failures deterministically while retaining distinct reasons. */
var normalizeHistoricalSourceParseFailures = function (failures) {
    return __spreadArray([], failures, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, referenceSourceGraph_js_1.historicalSourceParseFailureKey)(left), (0, referenceSourceGraph_js_1.historicalSourceParseFailureKey)(right));
    })
        .filter(function (value, index, array) {
        if (index === 0)
            return true;
        var previous = array[index - 1];
        return (previous === undefined ||
            (0, referenceSourceGraph_js_1.historicalSourceParseFailureKey)(value) !==
                (0, referenceSourceGraph_js_1.historicalSourceParseFailureKey)(previous));
    });
};
exports.normalizeHistoricalSourceParseFailures = normalizeHistoricalSourceParseFailures;
var buildProvenance = function (options) {
    var _a, _b;
    return ({
        importer: (_a = options.importer) !== null && _a !== void 0 ? _a : "rea-reference-source-import",
        importer_version: (_b = options.importerVersion) !== null && _b !== void 0 ? _b : null,
        caller: options.caller,
    });
};
var deriveInventoryState = function (input) {
    if (input.limitations.length > 0)
        return "partial";
    if (input.exclusions.length > 0)
        return "partial";
    if (input.parse_failures.length > 0)
        return "partial";
    var partialEntry = input.entries.some(function (entry) {
        return entry.limitations.length > 0 ||
            (entry.kind === "file" && entry.content_state !== "hashed") ||
            (entry.kind === "directory" && entry.tree_state !== "enumerated") ||
            (entry.kind === "symlink" && entry.target_state !== "internal") ||
            entry.kind === "unknown";
    });
    if (partialEntry)
        return "partial";
    var partialRelationship = input.relationships.some(function (_a) {
        var parse_state = _a.parse_state, resolution = _a.resolution;
        return parse_state !== "parsed" ||
            ["unresolved", "unknown"].includes(resolution);
    });
    if (partialRelationship)
        return "partial";
    return "complete";
};
var sortExclusions = function (exclusions) {
    return __spreadArray([], exclusions, true).sort(function (left, right) {
        var byPath = (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path);
        if (byPath !== 0)
            return byPath;
        var byReason = (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.reason, right.reason);
        if (byReason !== 0)
            return byReason;
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)("pattern" in left ? left.pattern : "", "pattern" in right ? right.pattern : "");
    });
};
var createShouldExclude = function (exclusions, secrets, ignored) {
    return function (path, kind) {
        // An entry of unknown kind may be a directory, so directory-only rules
        // must still exclude it; this fails closed for caller-marked secrets.
        var patternPaths = kind === "directory"
            ? ["".concat(path, "/")]
            : kind === "unknown"
                ? [path, "".concat(path, "/")]
                : [path];
        var firstMatch = function (matcher) {
            var _a;
            var results = patternPaths.map(function (patternPath) {
                return matcher.test(patternPath);
            });
            return (_a = results.find(function (_a) {
                var ignored = _a.ignored;
                return ignored;
            })) !== null && _a !== void 0 ? _a : results[0];
        };
        var secretMatch = firstMatch(secrets);
        if ((secretMatch === null || secretMatch === void 0 ? void 0 : secretMatch.ignored) === true) {
            if (!secretMatch.rule)
                throw new Error("Ignored secret path has no matching rule: ".concat(path));
            exclusions.push({
                path: path,
                entry_kind: kind,
                reason: "configured-secret",
                pattern: secretMatch.rule.pattern,
            });
            return true;
        }
        var match = firstMatch(ignored);
        if ((match === null || match === void 0 ? void 0 : match.ignored) !== true)
            return false;
        if (!match.rule)
            throw new Error("Ignored path has no matching rule: ".concat(path));
        var reason = match.rule.mark;
        if (reason !== "project-ignored" &&
            reason !== "default-ignored" &&
            reason !== "caller-excluded")
            throw new Error("Ignored path has unknown rule origin: ".concat(path));
        exclusions.push({
            path: path,
            entry_kind: kind,
            reason: reason,
            pattern: match.rule.pattern,
        });
        return true;
    };
};
/**
 * Import a reference source directory into a committed historical source graph.
 *
 * The import is deterministic, parallel-safe, and never executes source, hooks,
 * git subprocesses, or network requests. Paths explicitly excluded by the
 * caller's reference-source policy are omitted from the graph.
 */
var importReferenceSource = function (options, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var prepared, _a, ignored, root, secrets, exclusions, shouldExclude, _b, readResult, vcsResult, vcs, read, filePaths, _c, entries, relationships, parseFailures, limitations, uniqueRelationships, uniqueFailures, sortedEntries, sortedExclusions, sortedLimitations, input;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                if (isAborted(options.signal))
                    return [2 /*return*/, (0, result_js_1.err)(cancelled())];
                return [4 /*yield*/, (0, ReferenceSourceImportPolicy_js_1.prepareReferenceSourceImport)(options, resources)];
            case 1:
                prepared = _d.sent();
                if (!prepared.ok)
                    return [2 /*return*/, prepared];
                _a = prepared.value, ignored = _a.ignored, root = _a.root, secrets = _a.secrets;
                if (isAborted(options.signal))
                    return [2 /*return*/, (0, result_js_1.err)(cancelled())];
                exclusions = [];
                shouldExclude = createShouldExclude(exclusions, secrets, ignored);
                return [4 /*yield*/, Promise.all([
                        (0, ReferenceSourceReader_js_1.readReferenceSource)(root, resources, __assign(__assign({}, (options.signal === undefined ? {} : { signal: options.signal })), { shouldExclude: shouldExclude })),
                        (0, ReferenceSourceVcsAdapter_js_1.readReferenceSourceVcs)(root, resources, options.signal),
                    ])];
            case 2:
                _b = _d.sent(), readResult = _b[0], vcsResult = _b[1];
                if (!readResult.ok)
                    return [2 /*return*/, (0, result_js_1.err)(combineReadFailures(readResult.error, vcsResult.ok ? undefined : vcsResult.error, readResult.error.partial))];
                if (!vcsResult.ok)
                    return [2 /*return*/, (0, result_js_1.err)(combineReadFailures(vcsResult.error, undefined, readResult.value))];
                vcs = vcsResult.value;
                if (isAborted(options.signal))
                    return [2 /*return*/, (0, result_js_1.err)(cancelled(readResult.value))];
                read = readResult.value;
                filePaths = new Set(read.entries
                    .filter(function (entry) { return entry.status === "read" && entry.kind === "file"; })
                    .map(function (entry) { return entry.path; }));
                _c = (0, ReferenceSourceImportEntries_js_1.parseReferenceSourceEntries)(read, filePaths, options.signal), entries = _c.entries, relationships = _c.relationships, parseFailures = _c.parseFailures, limitations = _c.limitations;
                if (isAborted(options.signal))
                    return [2 /*return*/, (0, result_js_1.err)(cancelled(read))];
                uniqueRelationships = deduplicateRelationships(relationships);
                uniqueFailures = (0, exports.normalizeHistoricalSourceParseFailures)(parseFailures);
                sortedEntries = __spreadArray([], entries, true).sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path);
                });
                sortedExclusions = sortExclusions(exclusions);
                sortedLimitations = __spreadArray([], limitations, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
                input = {
                    schema: "HistoricalSourceGraph",
                    authority: "historical-reference",
                    root_alias: "$REFERENCE_ROOT",
                    inventory_state: deriveInventoryState({
                        entries: sortedEntries,
                        relationships: uniqueRelationships,
                        parse_failures: uniqueFailures,
                        exclusions: sortedExclusions,
                        limitations: sortedLimitations,
                    }),
                    entries: sortedEntries,
                    relationships: uniqueRelationships.sort(function (left, right) {
                        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(relationshipKey(left), relationshipKey(right));
                    }),
                    parse_failures: uniqueFailures,
                    exclusions: sortedExclusions,
                    languages: (0, referenceSourceGraph_js_1.historicalSourceLanguages)(sortedEntries),
                    manifests: (0, referenceSourceGraph_js_1.historicalSourceManifests)(sortedEntries),
                    vcs: vcs,
                    provenance: buildProvenance(options),
                    limitations: sortedLimitations,
                };
                try {
                    return [2 /*return*/, (0, result_js_1.ok)((0, referenceSourceGraph_js_1.createHistoricalSourceGraph)(input))];
                }
                catch (cause) {
                    return [2 /*return*/, (0, result_js_1.err)(failure("parse", cause instanceof Error ? cause.message : "Graph failed validation"))];
                }
                return [2 /*return*/];
        }
    });
}); };
exports.importReferenceSource = importReferenceSource;
var combineReadFailures = function (primary, other, partial) {
    var code = primary.code === "cancelled" || (other === null || other === void 0 ? void 0 : other.code) === "cancelled"
        ? "cancelled"
        : primary.code;
    var cleanup = mergeCleanup(primary.cleanup, other === null || other === void 0 ? void 0 : other.cleanup);
    var message = other === undefined
        ? primary.message
        : "".concat(primary.message, "; additional reference metadata failure: ").concat(other.message);
    var cause = other === undefined
        ? primary.cause
        : new AggregateError([primary, other], "Reference source inventory and metadata both failed", { cause: primary });
    return __assign(__assign(__assign(__assign({}, failure(code, message)), (cleanup === undefined ? {} : { cleanup: cleanup })), (partial === undefined ? {} : { partial: partial })), (cause === undefined ? {} : { cause: cause }));
};
var mergeCleanup = function (first, second) {
    if (first === undefined)
        return second;
    if (second === undefined)
        return first;
    return {
        reason: "".concat(first.reason, "; ").concat(second.reason),
        resources: __spreadArray([], new Set(__spreadArray(__spreadArray([], first.resources, true), second.resources, true)), true),
    };
};
