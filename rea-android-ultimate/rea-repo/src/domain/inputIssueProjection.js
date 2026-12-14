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
exports.projectInputIssues = exports.analysisInputErrorFromIssues = void 0;
var analysisErrorCore_js_1 = require("./analysisErrorCore.js");
/** Build the standard application input error while retaining schema causes and extra semantic issues. */
var analysisInputErrorFromIssues = function (operation, issues, input, options) {
    var _a;
    if (options === void 0) { options = {}; }
    return new analysisErrorCore_js_1.AnalysisInputError(operation, options.cause === undefined ? undefined : { cause: options.cause }, __spreadArray(__spreadArray([], (0, exports.projectInputIssues)(issues, input), true), ((_a = options.additionalIssues) !== null && _a !== void 0 ? _a : []), true));
};
exports.analysisInputErrorFromIssues = analysisInputErrorFromIssues;
/** Project Zod failures to secret-safe caller correction metadata. */
var projectInputIssues = function (issues, input) {
    return issues.flatMap(function (issue) { return projectIssue(issue, input); });
};
exports.projectInputIssues = projectInputIssues;
var projectIssue = function (issue, input) {
    var _a;
    var path = issue.path.flatMap(function (part) {
        return typeof part === "string" || typeof part === "number" ? [part] : [];
    });
    // Branch issue paths are relative to the union; branches often agree.
    if (issue.code === "invalid_union") {
        // Unmatched discriminators and ambiguous unions have no branch issues.
        // Keep their outer failure instead of flattening it into an empty list.
        if (issue.errors.length === 0) {
            var expected = "options" in issue ? (_a = issue.options) === null || _a === void 0 ? void 0 : _a.filter(isSafeExpected) : undefined;
            return [
                __assign({ path: path, reason: valueAtPath(input, path) === undefined
                        ? "missing_argument"
                        : "invalid_value" }, (expected === undefined ? {} : { expected: expected })),
            ];
        }
        return uniqueIssues(issue.errors.flatMap(function (branch) {
            return branch.flatMap(function (branchIssue) {
                return projectIssue(__assign(__assign({}, branchIssue), { path: __spreadArray(__spreadArray([], issue.path, true), branchIssue.path, true) }), input);
            });
        }));
    }
    if (issue.code === "invalid_key")
        return issue.issues.flatMap(function (keyIssue) {
            return projectIssue(__assign(__assign({}, keyIssue), { path: __spreadArray(__spreadArray([], issue.path, true), keyIssue.path, true) }), input);
        });
    if (issue.code === "unrecognized_keys")
        return issue.keys.map(function (key) { return ({
            path: __spreadArray(__spreadArray([], path, true), [key], false),
            reason: "unknown_argument",
        }); });
    if (issue.code === "invalid_type")
        return [
            {
                path: path,
                reason: valueAtPath(input, path) === undefined
                    ? "missing_argument"
                    : "invalid_type",
                expected: safeExpected(issue.expected),
            },
        ];
    if (issue.code === "too_small")
        return [boundedIssue(path, "minimum", numericBound(issue.minimum))];
    if (issue.code === "too_big")
        return [boundedIssue(path, "maximum", numericBound(issue.maximum))];
    if (issue.code === "invalid_format")
        return [
            __assign({ path: path, reason: "invalid_format", expected: issue.format }, (issue.format === "regex" && issue.message.length > 0
                ? { message: issue.message }
                : {})),
        ];
    if (issue.code === "invalid_value")
        return [
            {
                path: path,
                reason: "invalid_value",
                expected: issue.values.filter(isSafeExpected),
            },
        ];
    return [
        __assign({ path: path, reason: "invalid_value" }, (issue.message.length > 0 ? { message: issue.message } : {})),
    ];
};
var uniqueIssues = function (issues) { return __spreadArray([], new Map(issues.map(function (issue) { return [JSON.stringify(issue), issue]; })).values(), true); };
var valueAtPath = function (input, path) {
    var current = input;
    for (var _i = 0, path_1 = path; _i < path_1.length; _i++) {
        var part = path_1[_i];
        if (typeof current !== "object" || current === null)
            return undefined;
        var next = Reflect.get(current, part);
        current = next;
    }
    return current;
};
var numericBound = function (value) {
    return typeof value === "number" && Number.isFinite(value) ? value : undefined;
};
var isSafeExpected = function (value) {
    return value === null || ["string", "number", "boolean"].includes(typeof value);
};
var safeExpected = function (value) {
    return isSafeExpected(value) ? value : "schema-defined value";
};
var boundedIssue = function (path, key, value) {
    var _a;
    return (__assign({ path: path, reason: "out_of_range" }, (value === undefined ? {} : (_a = {}, _a[key] = value, _a))));
};
