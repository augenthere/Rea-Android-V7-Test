"use strict";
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
exports.freezeJsonSnapshot = exports.isImmutableJsonSnapshot = void 0;
exports.freezeOwnedJsonSnapshotSteps = freezeOwnedJsonSnapshotSteps;
var immutableSnapshots = new WeakSet();
/** Recognize an owned JSON snapshot sealed by this module, or an immutable scalar. */
var isImmutableJsonSnapshot = function (value) {
    return value === null ||
        typeof value === "string" ||
        typeof value === "boolean" ||
        (typeof value === "number" && Number.isFinite(value)) ||
        (typeof value === "object" && immutableSnapshots.has(value));
};
exports.isImmutableJsonSnapshot = isImmutableJsonSnapshot;
/** Seal an already parsed, owned JSON snapshot for immutable zero-copy reuse. */
var freezeJsonSnapshot = function (value) {
    var pending = [{ value: value, exiting: false }];
    // These sets exist only during traversal, while the owned root already
    // retains every child. Strong sets avoid per-node ephemeron GC work.
    var visited = new Set();
    var ancestors = new Set();
    var objects = [];
    while (pending.length > 0) {
        var entry = pending.pop();
        if (entry === undefined)
            break;
        var item = entry.value;
        if (entry.exiting && typeof item === "object" && item !== null) {
            ancestors.delete(item);
            visited.add(item);
            objects.push(item);
            continue;
        }
        if ((0, exports.isImmutableJsonSnapshot)(item))
            continue;
        if (typeof item !== "object" || item === null)
            throw new TypeError("Immutable JSON snapshots require JSON values");
        if (ancestors.has(item))
            throw new TypeError("Immutable JSON snapshots cannot contain circular references");
        if (visited.has(item))
            continue;
        ancestors.add(item);
        pending.push({ value: item, exiting: true });
        pushSnapshotChildren(item, pending);
    }
    // Register only after every value is checked and every object is frozen.
    // An arbitrary Object.freeze call cannot forge this snapshot identity.
    for (var _i = 0, objects_1 = objects; _i < objects_1.length; _i++) {
        var item = objects_1[_i];
        Object.freeze(item);
    }
    // Register the requested root, rather than retaining weak entries for every
    // nested object. Sealing an Evidence or bundle skips previously sealed roots.
    if (typeof value === "object" && value !== null)
        immutableSnapshots.add(value);
    return value;
};
exports.freezeJsonSnapshot = freezeJsonSnapshot;
/**
 * Seal exclusively owned JSON in bounded steps, authenticating only completion.
 * Abandonment or failure can leave the provisional input partly frozen.
 */
function freezeOwnedJsonSnapshotSteps(value) {
    var pending, visited, ancestors, examined, entry, item;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                pending = [{ value: value, exiting: false }];
                visited = new Set();
                ancestors = new Set();
                examined = 0;
                _a.label = 1;
            case 1:
                _a.trys.push([1, , 6, 7]);
                _a.label = 2;
            case 2:
                if (!(pending.length > 0)) return [3 /*break*/, 5];
                if (!(examined++ === 4096)) return [3 /*break*/, 4];
                examined = 0;
                return [4 /*yield*/];
            case 3:
                _a.sent();
                _a.label = 4;
            case 4:
                entry = pending.pop();
                if (entry === undefined)
                    return [3 /*break*/, 5];
                item = entry.value;
                if (entry.exiting && typeof item === "object" && item !== null) {
                    ancestors.delete(item);
                    visited.add(item);
                    return [3 /*break*/, 2];
                }
                if ((0, exports.isImmutableJsonSnapshot)(item))
                    return [3 /*break*/, 2];
                if (typeof item !== "object" || item === null)
                    throw new TypeError("Immutable JSON snapshots require JSON values");
                if (ancestors.has(item))
                    throw new TypeError("Immutable JSON snapshots cannot contain circular references");
                if (visited.has(item))
                    return [3 /*break*/, 2];
                ancestors.add(item);
                pending.push({ value: item, exiting: true });
                pushSnapshotChildren(item, pending);
                // Lock every inspected edge before the scheduler can release control.
                Object.freeze(item);
                return [3 /*break*/, 2];
            case 5:
                if (typeof value === "object" && value !== null)
                    immutableSnapshots.add(value);
                return [2 /*return*/, value];
            case 6:
                pending.length = 0;
                visited.clear();
                ancestors.clear();
                return [7 /*endfinally*/];
            case 7: return [2 /*return*/];
        }
    });
}
var pushSnapshotChildren = function (item, pending) {
    var prototype = Object.getPrototypeOf(item);
    if (!Array.isArray(item) &&
        prototype !== Object.prototype &&
        prototype !== null)
        throw new TypeError("Immutable JSON snapshots require ordinary objects");
    if (Array.isArray(item))
        for (var index = 0; index < item.length; index += 1)
            if (!Object.hasOwn(item, index))
                throw new TypeError("Immutable JSON snapshots cannot contain sparse arrays");
    for (var _i = 0, _a = Object.getOwnPropertyNames(item); _i < _a.length; _i++) {
        var key = _a[_i];
        var descriptor = Object.getOwnPropertyDescriptor(item, key);
        if (descriptor === undefined || !Object.hasOwn(descriptor, "value"))
            throw new TypeError("Immutable JSON snapshots cannot contain accessors");
        var child = descriptor.value;
        pending.push({ value: child, exiting: false });
    }
};
