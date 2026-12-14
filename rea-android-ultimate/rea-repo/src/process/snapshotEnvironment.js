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
exports.snapshotEnvironment = void 0;
/** Snapshot selected variables while preserving platform and caller precedence. */
var snapshotEnvironment = function (environment, platform) {
    if (platform === void 0) { platform = process.platform; }
    if (platform !== "win32")
        return Object.freeze(__assign({}, environment));
    var selected = new Map();
    // Fold aliases in caller order so an explicit later override wins before
    // this canonical environment crosses a Windows process boundary.
    for (var _i = 0, _a = Object.entries(environment); _i < _a.length; _i++) {
        var _b = _a[_i], key = _b[0], value = _b[1];
        selected.set(key.toUpperCase(), value);
    }
    var snapshot = {};
    for (var _c = 0, _d = __spreadArray([], selected.keys(), true).sort(); _c < _d.length; _c++) {
        var key = _d[_c];
        snapshot[key] = selected.get(key);
    }
    return Object.freeze(snapshot);
};
exports.snapshotEnvironment = snapshotEnvironment;
