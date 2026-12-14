"use strict";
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
exports.registerGuidedPrompts = void 0;
var server_1 = require("@modelcontextprotocol/server");
var zod_1 = require("zod");
var promptContracts_js_1 = require("../contracts/promptContracts.js");
var promptCompletion_js_1 = require("./promptCompletion.js");
var promptValuesSchema = zod_1.z.record(zod_1.z.string(), zod_1.z.string());
/** Register every guided workflow and its session-scoped argument completers. */
var registerGuidedPrompts = function (server, analysis, session) {
    var completion = (0, promptCompletion_js_1.createPromptCompletionSource)(analysis, session);
    var prompts = new Map();
    for (var _i = 0, PROMPT_CONTRACTS_1 = promptContracts_js_1.PROMPT_CONTRACTS; _i < PROMPT_CONTRACTS_1.length; _i++) {
        var contract = PROMPT_CONTRACTS_1[_i];
        prompts.set(contract.name, registerPrompt(server, contract, completion));
    }
    return {
        update: function (contract) {
            var prompt = prompts.get(contract.name);
            if (prompt === undefined)
                throw new RangeError("Unknown guided prompt ".concat(contract.name));
            var argsSchema = promptArgumentsSchema(contract, completion);
            prompt.update({
                title: contract.title,
                description: contract.description,
                argsSchema: argsSchema,
                callback: function (arguments_) { return promptResult(contract, arguments_); },
            });
        },
    };
};
exports.registerGuidedPrompts = registerGuidedPrompts;
var registerPrompt = function (server, contract, completion) {
    var argsSchema = promptArgumentsSchema(contract, completion);
    return server.registerPrompt(contract.name, {
        title: contract.title,
        description: contract.description,
        argsSchema: argsSchema,
    }, function (arguments_) { return promptResult(contract, arguments_); });
};
var promptArgumentsSchema = function (contract, completion) {
    var shape = {};
    for (var _i = 0, _a = Object.entries(contract.arguments); _i < _a.length; _i++) {
        var _b = _a[_i], name_1 = _b[0], argument = _b[1];
        shape[name_1] = argumentSchema(argument, completion);
    }
    return zod_1.z.object(shape);
};
var argumentSchema = function (argument, completion) {
    var value = zod_1.z
        .string()
        .min(1)
        .refine(function (value) { return value.trim().length > 0; })
        .describe(argument.description);
    var kind = argument.completion;
    var completed = kind === undefined
        ? value
        : (0, server_1.completable)(value, function (partial, context) { return __awaiter(void 0, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = [[]];
                        return [4 /*yield*/, completion.complete(kind, partial, context)];
                    case 1: return [2 /*return*/, __spreadArray.apply(void 0, _a.concat([(_b.sent()), true]))];
                }
            });
        }); });
    return argument.required ? completed : completed.optional();
};
var promptResult = function (contract, arguments_) {
    var _a;
    var values = promptValuesSchema.parse(arguments_);
    for (var _i = 0, _b = Object.entries(contract.arguments); _i < _b.length; _i++) {
        var _c = _b[_i], name_2 = _c[0], argument = _c[1];
        if (argument.required &&
            (values[name_2] === undefined || ((_a = values[name_2]) === null || _a === void 0 ? void 0 : _a.trim().length) === 0))
            throw new TypeError("Invalid arguments: ".concat(name_2, " must not be empty"));
    }
    return {
        description: contract.description,
        messages: [
            {
                role: "user",
                content: {
                    type: "text",
                    text: (0, promptContracts_js_1.renderGuidedPrompt)(contract, values),
                },
            },
        ],
    };
};
