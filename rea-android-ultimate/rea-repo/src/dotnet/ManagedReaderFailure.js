"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.appendManagedParseIssues = exports.uniqueManagedParseIssues = exports.readManagedValue = exports.managedFailure = exports.ManagedReaderFailure = void 0;
/** Bounded format failure retained as caller-visible managed coverage. */
var ManagedReaderFailure = /** @class */ (function (_super) {
    __extends(ManagedReaderFailure, _super);
    function ManagedReaderFailure(issue, options) {
        var _this = _super.call(this, issue.detail, options) || this;
        _this.issue = issue;
        return _this;
    }
    return ManagedReaderFailure;
}(Error));
exports.ManagedReaderFailure = ManagedReaderFailure;
/** Construct a typed managed parse failure at an exact byte location. */
var managedFailure = function (code, scope, detail, offset) {
    if (offset === void 0) { offset = null; }
    return new ManagedReaderFailure({ code: code, scope: scope, offset: offset, detail: detail });
};
exports.managedFailure = managedFailure;
/** Retain one malformed item's location while allowing independent items to be read. */
var readManagedValue = function (operation, issues) {
    try {
        return operation();
    }
    catch (cause) {
        if (!(cause instanceof ManagedReaderFailure) ||
            cause.issue.code === "resource-limit")
            throw cause;
        issues.push(cause.issue);
        return undefined;
    }
};
exports.readManagedValue = readManagedValue;
/** Preserve issue order while collapsing the same malformed producer fact across facets. */
var uniqueManagedParseIssues = function (issues) { return __spreadArray([], new Map(issues.map(function (issue) { return [JSON.stringify(issue), issue]; })).values(), true); };
exports.uniqueManagedParseIssues = uniqueManagedParseIssues;
/**
 * Append issue lists one issue at a time. Spreading a list into `push` passes
 * one argument per issue, which overflows the stack on large malformed inputs.
 */
var appendManagedParseIssues = function (issues) {
    var found = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        found[_i - 1] = arguments[_i];
    }
    for (var _a = 0, found_1 = found; _a < found_1.length; _a++) {
        var list = found_1[_a];
        for (var _b = 0, list_1 = list; _b < list_1.length; _b++) {
            var issue = list_1[_b];
            issues.push(issue);
        }
    }
};
exports.appendManagedParseIssues = appendManagedParseIssues;
