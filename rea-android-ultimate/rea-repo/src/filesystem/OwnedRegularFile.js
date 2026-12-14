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
exports.withOwnedFileHandle = exports.withOwnedRegularFile = exports.regularFileCancellation = exports.RegularFileCleanupFailure = exports.RegularFileCancelled = void 0;
var OwnedFileHandle_js_1 = require("./OwnedFileHandle.js");
var RegularFile_js_1 = require("./RegularFile.js");
/** Cancellation after confirmed close, retaining the completed physical read. */
var RegularFileCancelled = /** @class */ (function (_super) {
    __extends(RegularFileCancelled, _super);
    function RegularFileCancelled(path, owner, completion) {
        var _this = _super.call(this, "Regular file operation cancelled after closing ".concat(path), {
            cause: completion.reason,
        }) || this;
        _this.path = path;
        _this.owner = owner;
        _this._tag = "RegularFileCancelled";
        _this.name = _this._tag;
        _this.outcome = completion.outcome;
        _this.reason = completion.reason;
        return _this;
    }
    return RegularFileCancelled;
}(Error));
exports.RegularFileCancelled = RegularFileCancelled;
/** A failed close transfers its exact descriptor owner and operation outcome. */
var RegularFileCleanupFailure = /** @class */ (function (_super) {
    __extends(RegularFileCleanupFailure, _super);
    function RegularFileCleanupFailure(path, owner, outcome, cleanupCause, retention, completionCancellation) {
        if (retention === void 0) { retention = {
            kind: "not_requested",
        }; }
        var _this = _super.call(this, "Regular file cleanup failed for ".concat(path), {
            cause: new AggregateError(__spreadArray(__spreadArray(__spreadArray([], (outcome.kind === "failed" ? [outcome.cause] : []), true), [
                cleanupCause
            ], false), (retention.kind === "callback_threw" ? [retention.cause] : []), true), "File operation and cleanup failures"),
        }) || this;
        _this.path = path;
        _this.owner = owner;
        _this.outcome = outcome;
        _this.cleanupCause = cleanupCause;
        _this.retention = retention;
        _this.completionCancellation = completionCancellation;
        _this.name = "RegularFileCleanupFailure";
        return _this;
    }
    return RegularFileCleanupFailure;
}(Error));
exports.RegularFileCleanupFailure = RegularFileCleanupFailure;
/** Read only cancellation facts recorded by the operation or its final close. */
var regularFileCancellation = function (cause) {
    var primary = cause instanceof RegularFileCleanupFailure &&
        cause.outcome.kind === "failed"
        ? cause.outcome.cause
        : cause;
    if (primary instanceof RegularFile_js_1.RegularFileOperationCancelled ||
        primary instanceof RegularFileCancelled)
        return { reason: primary.reason };
    return cause instanceof RegularFileCleanupFailure &&
        cause.outcome.kind === "completed"
        ? cause.completionCancellation
        : undefined;
};
exports.regularFileCancellation = regularFileCancellation;
/** Run an operation while one admitted descriptor and its cleanup owner stay together. */
var withOwnedRegularFile = function (path, options, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var handle;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(path, {
                    symlinks: (_a = options.symlinks) !== null && _a !== void 0 ? _a : "follow",
                    signal: options.signal,
                }).catch(function (cause) {
                    if (!(cause instanceof RegularFile_js_1.RegularFileAdmissionFailure))
                        throw cause;
                    var retention = retainOwner(options.retainFailedClose, cause.owner);
                    throw new RegularFileCleanupFailure(path, cause.owner, { kind: "failed", cause: cause.cause }, cause.cleanupCause, retention);
                })];
            case 1:
                handle = _b.sent();
                return [2 /*return*/, (0, exports.withOwnedFileHandle)(path, new OwnedFileHandle_js_1.OwnedFileHandle(handle), options, operation)];
        }
    });
}); };
exports.withOwnedRegularFile = withOwnedRegularFile;
/** Own an already admitted descriptor through its operation and final close. */
var withOwnedFileHandle = function (path, owner, options, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var handle, outcome, cause_1, cleanupCause_1, completionCancellation;
    var _a;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                handle = owner.handle;
                _d.label = 1;
            case 1:
                _d.trys.push([1, 3, , 4]);
                (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                _a = { kind: "completed" };
                return [4 /*yield*/, operation(handle)];
            case 2:
                outcome = (_a.value = _d.sent(), _a);
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _d.sent();
                outcome = { kind: "failed", cause: cause_1 };
                return [3 /*break*/, 4];
            case 4:
                _d.trys.push([4, 6, , 7]);
                return [4 /*yield*/, owner.close()];
            case 5:
                _d.sent();
                return [3 /*break*/, 7];
            case 6:
                cleanupCause_1 = _d.sent();
                completionCancellation = outcome.kind === "completed" && ((_b = options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true
                    ? { reason: options.signal.reason }
                    : undefined;
                // Retain the physical read outcome even if the caller cancelled during
                // close: consumers may need completed observations such as a file digest.
                throw new RegularFileCleanupFailure(path, owner, outcome, cleanupCause_1, retainOwner(options.retainFailedClose, owner), completionCancellation);
            case 7:
                if (outcome.kind === "failed")
                    throw outcome.cause;
                if (((_c = options.signal) === null || _c === void 0 ? void 0 : _c.aborted) === true)
                    throw new RegularFileCancelled(path, owner, {
                        outcome: outcome,
                        reason: options.signal.reason,
                    });
                return [2 /*return*/, outcome.value];
        }
    });
}); };
exports.withOwnedFileHandle = withOwnedFileHandle;
var retainOwner = function (retain, owner) {
    if (retain === undefined)
        return { kind: "not_requested" };
    try {
        retain(owner);
        return { kind: "callback_returned" };
    }
    catch (cause) {
        return { kind: "callback_threw", cause: cause };
    }
};
