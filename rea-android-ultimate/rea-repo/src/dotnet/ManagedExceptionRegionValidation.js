"use strict";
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
exports.validateExceptionRegionRanges = void 0;
var clauseFlagsIssue = function (region) {
    return [0, 1, 2, 4].includes(region.flags)
        ? null
        : "Exception clause has unsupported flags 0x".concat(region.flags.toString(16));
};
var methodExtentIssue = function (start, length, ilSize, name) {
    return start <= ilSize && length <= ilSize - start
        ? null
        : "Exception clause ".concat(name, " range leaves the method IL body");
};
var instructionBoundaryIssue = function (start, length, boundaries, name) {
    var end = start + length;
    return boundaries.has(start) && boundaries.has(end)
        ? null
        : "Exception clause ".concat(name, " range does not align with CIL instruction boundaries");
};
var filterOrderingIssue = function (region, ilSize) {
    if (region.flags !== 1)
        return null;
    var offset = region.filter_offset;
    return offset !== null && offset < ilSize && offset < region.handler_offset
        ? null
        : "Exception clause filter must start before its handler within the method IL body";
};
var clauseIssue = function (region, ilSize, boundaries) {
    var _a, _b, _c, _d, _e, _f;
    return (_f = (_e = (_d = (_c = (_b = (_a = clauseFlagsIssue(region)) !== null && _a !== void 0 ? _a : methodExtentIssue(region.try_offset, region.try_length, ilSize, "try")) !== null && _b !== void 0 ? _b : instructionBoundaryIssue(region.try_offset, region.try_length, boundaries, "try")) !== null && _c !== void 0 ? _c : methodExtentIssue(region.handler_offset, region.handler_length, ilSize, "handler")) !== null && _d !== void 0 ? _d : instructionBoundaryIssue(region.handler_offset, region.handler_length, boundaries, "handler")) !== null && _e !== void 0 ? _e : (region.flags === 1 && region.filter_offset !== null
        ? instructionBoundaryIssue(region.filter_offset, 0, boundaries, "filter")
        : null)) !== null && _f !== void 0 ? _f : filterOrderingIssue(region, ilSize);
};
/** Validate EH extents and instruction boundaries while retaining each clause. */
var validateExceptionRegionRanges = function (parsed, ilSize, instructionOffsets) {
    if (parsed.status === "malformed")
        return parsed;
    var boundaries = new Set(__spreadArray(__spreadArray([], instructionOffsets, true), [ilSize], false));
    for (var _i = 0, _a = parsed.regions; _i < _a.length; _i++) {
        var region = _a[_i];
        var issue = clauseIssue(region, ilSize, boundaries);
        if (issue !== null)
            return { status: "malformed", regions: parsed.regions, issue: issue };
    }
    return parsed;
};
exports.validateExceptionRegionRanges = validateExceptionRegionRanges;
