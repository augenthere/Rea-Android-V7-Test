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
Object.defineProperty(exports, "__esModule", { value: true });
exports.performPlaywrightScenarioAction = void 0;
var resolveLocator = function (page, locator) {
    switch (locator.kind) {
        case "test_id":
            return page.getByTestId(locator.value);
        case "role":
            return page.getByRole(locator.role, {
                name: locator.name,
                exact: true,
            });
        case "css":
            return page.locator(locator.selector);
    }
};
var resolveValue = function (value, secrets) { return secrets.value(value); };
/** Execute one admitted declarative action with no caller-supplied code. */
var performPlaywrightScenarioAction = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var page, action, secrets, timeout, options, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                page = input.page, action = input.action, secrets = input.secrets;
                timeout = "timeout_ms" in action ? action.timeout_ms : undefined;
                options = timeout === undefined ? {} : { timeout: timeout };
                _a = action.action;
                switch (_a) {
                    case "goto": return [3 /*break*/, 1];
                    case "click": return [3 /*break*/, 3];
                    case "fill": return [3 /*break*/, 5];
                    case "press": return [3 /*break*/, 7];
                    case "select_option": return [3 /*break*/, 9];
                    case "check": return [3 /*break*/, 11];
                    case "uncheck": return [3 /*break*/, 13];
                    case "wait_for": return [3 /*break*/, 15];
                    case "wait_for_timeout": return [3 /*break*/, 17];
                }
                return [3 /*break*/, 19];
            case 1: return [4 /*yield*/, page.goto(secrets.url(action.destination), __assign(__assign({}, options), { waitUntil: action.wait_until }))];
            case 2:
                _b.sent();
                return [2 /*return*/];
            case 3: return [4 /*yield*/, resolveLocator(page, action.locator).click(__assign(__assign({}, options), { button: action.button, clickCount: action.click_count }))];
            case 4:
                _b.sent();
                return [2 /*return*/];
            case 5: return [4 /*yield*/, resolveLocator(page, action.locator).fill(resolveValue(action.value, secrets), options)];
            case 6:
                _b.sent();
                return [2 /*return*/];
            case 7: return [4 /*yield*/, resolveLocator(page, action.locator).press(action.key, options)];
            case 8:
                _b.sent();
                return [2 /*return*/];
            case 9: return [4 /*yield*/, resolveLocator(page, action.locator).selectOption(resolveValue(action.value, secrets), options)];
            case 10:
                _b.sent();
                return [2 /*return*/];
            case 11: return [4 /*yield*/, resolveLocator(page, action.locator).check(options)];
            case 12:
                _b.sent();
                return [2 /*return*/];
            case 13: return [4 /*yield*/, resolveLocator(page, action.locator).uncheck(options)];
            case 14:
                _b.sent();
                return [2 /*return*/];
            case 15: return [4 /*yield*/, resolveLocator(page, action.locator).waitFor(__assign(__assign({}, options), { state: action.state }))];
            case 16:
                _b.sent();
                return [2 /*return*/];
            case 17: return [4 /*yield*/, page.waitForTimeout(action.duration_ms)];
            case 18:
                _b.sent();
                _b.label = 19;
            case 19: return [2 /*return*/];
        }
    });
}); };
exports.performPlaywrightScenarioAction = performPlaywrightScenarioAction;
