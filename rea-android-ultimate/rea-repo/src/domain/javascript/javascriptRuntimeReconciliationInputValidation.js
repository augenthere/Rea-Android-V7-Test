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
exports.assertEvidenceIdentity = exports.invalidInput = exports.parseAtPath = void 0;
var zod_1 = require("zod");
/** Prefix caller paths on a nested Zod validation boundary. */
var parseAtPath = function (parse, input, path) {
    try {
        return parse(input);
    }
    catch (cause) {
        if (cause instanceof zod_1.z.ZodError)
            throw new zod_1.z.ZodError(cause.issues.map(function (issue) { return (__assign(__assign({}, issue), { path: __spreadArray(__spreadArray([], path, true), issue.path, true) })); }));
        throw cause;
    }
};
exports.parseAtPath = parseAtPath;
/** Represent one semantic caller constraint as a standard validation issue. */
var invalidInput = function (path, message) { return new zod_1.z.ZodError([{ code: "custom", path: __spreadArray([], path, true), message: message }]); };
exports.invalidInput = invalidInput;
/** Verify an authenticated Evidence record against one runtime workflow. */
var assertEvidenceIdentity = function (evidence, expected, path) {
    if (evidence.operation !== expected.operation ||
        evidence.predicate_type !== expected.predicate ||
        evidence.provider.id !== expected.providerId ||
        evidence.provider.name !== expected.providerName ||
        evidence.provider.version !== expected.providerVersion ||
        evidence.authority !== expected.authority ||
        evidence.confidence !== expected.confidence)
        throw (0, exports.invalidInput)(path, "Evidence does not match the supported ".concat(expected.operation, " contract"));
};
exports.assertEvidenceIdentity = assertEvidenceIdentity;
