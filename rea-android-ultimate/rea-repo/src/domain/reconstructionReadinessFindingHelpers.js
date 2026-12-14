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
exports.readinessFindingOrder = exports.readinessFinding = exports.addMissingEvidenceFindings = void 0;
var addMissingEvidenceFindings = function (findings, stageId, referencedIds, availableIds) {
    for (var _i = 0, _a = new Set(referencedIds); _i < _a.length; _i++) {
        var evidenceId = _a[_i];
        if (!availableIds.has(evidenceId))
            findings.push((0, exports.readinessFinding)("referenced-evidence-missing", stageId, "unknown", "Referenced Evidence is absent from the bundle: ".concat(evidenceId, ".")));
    }
};
exports.addMissingEvidenceFindings = addMissingEvidenceFindings;
var readinessFinding = function () {
    var _a = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        _a[_i] = arguments[_i];
    }
    var code = _a[0], stageId = _a[1], status = _a[2], detail = _a[3], _b = _a[4], evidenceIds = _b === void 0 ? [] : _b;
    return ({
        code: code,
        stage_id: stageId,
        status: status,
        detail: detail,
        evidence_ids: __spreadArray([], new Set(evidenceIds), true).sort(),
    });
};
exports.readinessFinding = readinessFinding;
var readinessFindingOrder = function (left, right) {
    var leftKey = "".concat(left.stage_id, ":").concat(left.code, ":").concat(left.detail);
    var rightKey = "".concat(right.stage_id, ":").concat(right.code, ":").concat(right.detail);
    return leftKey < rightKey ? -1 : leftKey > rightKey ? 1 : 0;
};
exports.readinessFindingOrder = readinessFindingOrder;
