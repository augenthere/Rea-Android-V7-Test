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
exports.jsonObjectSchema = exports.jsonValueSchema = exports.jsonValueValidationIssue = exports.MAX_JSON_DEPTH = void 0;
exports.jsonValueValidationSteps = jsonValueValidationSteps;
var node_util_1 = require("node:util");
var zod_1 = require("zod");
var immutableJson_js_1 = require("./immutableJson.js");
/** Maximum JSON nesting accepted before recursive result cloning. */
exports.MAX_JSON_DEPTH = 1000;
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var immutableValidation = new WeakMap();
/** Validate JSON meaning and nesting without cloning a trusted immutable value. */
var jsonValueValidationIssue = function (root) {
    var steps = jsonValueValidationSteps(root);
    for (;;) {
        var step = steps.next();
        if (step.done)
            return step.value;
    }
};
exports.jsonValueValidationIssue = jsonValueValidationIssue;
/** Validate JSON in bounded steps; cache only authenticated immutable roots. */
function jsonValueValidationSteps(root) {
    var immutable, finish, pending, examined, item, value, index, descriptor, prototype, _i, _a, key, descriptor;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                immutable = typeof root === "object" && root !== null && (0, immutableJson_js_1.isImmutableJsonSnapshot)(root)
                    ? root
                    : undefined;
                if (immutable !== undefined && immutableValidation.has(immutable))
                    return [2 /*return*/, immutableValidation.get(immutable)];
                finish = function (issue) {
                    if (immutable !== undefined)
                        immutableValidation.set(immutable, issue);
                    return issue;
                };
                pending = [
                    { value: root, depth: 0 },
                ];
                examined = 0;
                _b.label = 1;
            case 1:
                if (!(pending.length > 0)) return [3 /*break*/, 4];
                if (!(examined++ === 4096)) return [3 /*break*/, 3];
                examined = 0;
                return [4 /*yield*/];
            case 2:
                _b.sent();
                _b.label = 3;
            case 3:
                item = pending.pop();
                if (item === undefined)
                    return [3 /*break*/, 4];
                if (item.depth > exports.MAX_JSON_DEPTH)
                    return [2 /*return*/, finish("JSON value exceeds maximum nesting depth of ".concat(exports.MAX_JSON_DEPTH))];
                value = item.value;
                if (typeof value === "object" && value !== null && node_util_1.types.isProxy(value))
                    return [2 /*return*/, finish("JSON values cannot contain proxies")];
                if (value === null ||
                    typeof value === "string" ||
                    typeof value === "boolean")
                    return [3 /*break*/, 1];
                if (typeof value === "number") {
                    if (!Number.isFinite(value))
                        return [2 /*return*/, finish("JSON numbers must be finite")];
                }
                else if (Array.isArray(value)) {
                    for (index = 0; index < value.length; index += 1) {
                        descriptor = Object.getOwnPropertyDescriptor(value, index);
                        if (descriptor === undefined || !Object.hasOwn(descriptor, "value"))
                            return [2 /*return*/, finish("JSON arrays require dense data properties without accessors")];
                        pending.push({ value: descriptor.value, depth: item.depth + 1 });
                    }
                }
                else if (isRecord(value)) {
                    prototype = Object.getPrototypeOf(value);
                    if (prototype !== Object.prototype && prototype !== null)
                        return [2 /*return*/, finish("JSON objects require ordinary data properties")];
                    for (_i = 0, _a = Reflect.ownKeys(value); _i < _a.length; _i++) {
                        key = _a[_i];
                        descriptor = Object.getOwnPropertyDescriptor(value, key);
                        if ((descriptor === null || descriptor === void 0 ? void 0 : descriptor.enumerable) !== true)
                            continue;
                        if (typeof key !== "string")
                            return [2 /*return*/, finish("JSON object keys must be strings")];
                        if (!Object.hasOwn(descriptor, "value"))
                            return [2 /*return*/, finish("JSON objects cannot contain accessors")];
                        pending.push({ value: descriptor.value, depth: item.depth + 1 });
                    }
                }
                else
                    return [2 /*return*/, finish("Invalid JSON value")];
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, finish(undefined)];
        }
    });
}
var preserveJsonValue = function (value) {
    var immutableCandidate = value;
    if ((0, immutableJson_js_1.isImmutableJsonSnapshot)(immutableCandidate))
        return value;
    if (Array.isArray(value)) {
        var copy = [];
        for (var index = 0; index < value.length; index += 1)
            copy.push(preserveJsonValue(value[index]));
        return copy;
    }
    if (value !== null && typeof value === "object")
        return Object.fromEntries(Object.entries(value).map(function (_a) {
            var key = _a[0], child = _a[1];
            return [
                key,
                preserveJsonValue(child),
            ];
        }));
    return value;
};
var validatedJsonValue = zod_1.z
    .unknown()
    .superRefine(function (value, context) {
    var issue = (0, exports.jsonValueValidationIssue)(value);
    if (issue !== undefined)
        context.addIssue({ code: "custom", message: issue, continue: false });
})
    .transform(function (value) { return value; });
// Keep both stages nonrecursive in public and Standard Schema projections.
validatedJsonValue._zod.toJSONSchema = function () { return ({}); };
/** Parse bounded JSON and retain all own data members without prototype setters. */
exports.jsonValueSchema = zod_1.z
    .unknown()
    .nonoptional()
    .pipe(validatedJsonValue)
    .transform(preserveJsonValue);
exports.jsonValueSchema._zod.toJSONSchema = function () { return ({}); };
var objectValidation = zod_1.z.custom(isRecord, "Expected JSON object");
var objectProjection = function () { return ({ type: "object", additionalProperties: {} }); };
objectValidation._zod.toJSONSchema = objectProjection;
/** JSON object boundary for caller-visible parameter maps. */
exports.jsonObjectSchema = exports.jsonValueSchema.pipe(objectValidation);
exports.jsonObjectSchema._zod.toJSONSchema = objectProjection;
