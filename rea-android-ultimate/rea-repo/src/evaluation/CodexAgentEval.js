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
exports.evaluateCodexEvents = void 0;
var KnownAnswerEvaluation_js_1 = require("./KnownAnswerEvaluation.js");
var comparisonSemantics_js_1 = require("../domain/comparisonSemantics.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var record = function (value) {
    return isRecord(value) ? value : undefined;
};
var textValue = function (value) {
    return typeof value === "string" && value.length > 0 ? value : undefined;
};
var numberValue = function (value) {
    return typeof value === "number" && Number.isFinite(value) ? value : 0;
};
var toolResultError = function (item) {
    var _a, _b, _c, _d, _e;
    var result = record((_a = item.result) !== null && _a !== void 0 ? _a : item.output);
    var structured = record((_b = result === null || result === void 0 ? void 0 : result.structured_content) !== null && _b !== void 0 ? _b : result === null || result === void 0 ? void 0 : result.structuredContent);
    var direct = record((_d = (_c = structured === null || structured === void 0 ? void 0 : structured.error) !== null && _c !== void 0 ? _c : result === null || result === void 0 ? void 0 : result.error) !== null && _d !== void 0 ? _d : item.error);
    if (direct !== undefined || structured !== undefined)
        return direct;
    // Codex preserves some REA failures only as one complete JSON text block.
    // A client-truncated preview or SDK prose is not a structured error record.
    var content = result === null || result === void 0 ? void 0 : result.content;
    if (!Array.isArray(content) || content.length !== 1)
        return undefined;
    var block = record(content[0]);
    if ((block === null || block === void 0 ? void 0 : block.type) !== "text" || typeof block.text !== "string")
        return undefined;
    try {
        return record((_e = record(JSON.parse(block.text))) === null || _e === void 0 ? void 0 : _e.error);
    }
    catch (cause) {
        if (cause instanceof SyntaxError || cause instanceof RangeError)
            return undefined;
        throw cause;
    }
};
var toolResultFailed = function (item, error) {
    var _a, _b;
    if (item.status === "failed" ||
        (item.error !== undefined && item.error !== null))
        return true;
    var result = record((_a = item.result) !== null && _a !== void 0 ? _a : item.output);
    var structured = record((_b = result === null || result === void 0 ? void 0 : result.structured_content) !== null && _b !== void 0 ? _b : result === null || result === void 0 ? void 0 : result.structuredContent);
    return ((result === null || result === void 0 ? void 0 : result.isError) === true ||
        (structured === null || structured === void 0 ? void 0 : structured.error) !== undefined ||
        error !== undefined);
};
var callFromParsed = function (parsed) {
    var _a;
    if (parsed === undefined)
        return undefined;
    var error = toolResultError(parsed.item);
    return {
        id: parsed.id,
        server: parsed.server,
        tool: parsed.tool,
        arguments: parsed.arguments,
        evidenceIds: parsed.evidence.map(function (_a) {
            var evidence_id = _a.evidence_id;
            return evidence_id;
        }),
        error: toolResultFailed(parsed.item, error),
        errorCode: (_a = textValue(error === null || error === void 0 ? void 0 : error.code)) !== null && _a !== void 0 ? _a : null,
    };
};
var agentTextFromItem = function (value) {
    var _a;
    var item = record(value);
    if ((item === null || item === void 0 ? void 0 : item.type) !== "agent_message")
        return undefined;
    var direct = (_a = textValue(item.text)) !== null && _a !== void 0 ? _a : textValue(item.message);
    if (direct !== undefined)
        return direct;
    if (!Array.isArray(item.content))
        return undefined;
    var parts = item.content.flatMap(function (part) {
        var object = record(part);
        var text = object === undefined ? undefined : textValue(object.text);
        return text === undefined ? [] : [text];
    });
    return parts.length === 0 ? undefined : parts.join("\n");
};
var consumeEvent = function (state, value, parsedCall) {
    var _a, _b;
    var event = record(value);
    if (event === undefined)
        return;
    var completedItem = event.type === "item.completed" ? event.item : undefined;
    var call = callFromParsed(parsedCall);
    if (call !== undefined) {
        var identity = (_a = call.id) !== null && _a !== void 0 ? _a : "".concat((_b = call.server) !== null && _b !== void 0 ? _b : "", ":").concat(call.tool, ":").concat((0, comparisonSemantics_js_1.canonicalJson)(call.arguments));
        if (!state.seenCallIds.has(identity)) {
            state.seenCallIds.add(identity);
            state.calls.push(call);
        }
    }
    var message = agentTextFromItem(completedItem);
    if (message !== undefined)
        state.finalMessages.push(message);
    if (event.type !== "turn.completed")
        return;
    var usage = record(event.usage);
    state.inputTokens = Math.max(state.inputTokens, numberValue(usage === null || usage === void 0 ? void 0 : usage.input_tokens));
    state.cachedInputTokens = Math.max(state.cachedInputTokens, numberValue(usage === null || usage === void 0 ? void 0 : usage.cached_input_tokens));
    state.outputTokens = Math.max(state.outputTokens, numberValue(usage === null || usage === void 0 ? void 0 : usage.output_tokens));
};
/** Measure agent routing, repetition, model usage, and explicitly limited answer heuristics. */
var evaluateCodexEvents = function (events, expectedFirstTool, options) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    if (options === void 0) { options = {}; }
    var state = {
        calls: [],
        seenCallIds: new Set(),
        finalMessages: [],
        inputTokens: 0,
        cachedInputTokens: 0,
        outputTokens: 0,
    };
    var parsedCalls = events.map(KnownAnswerEvaluation_js_1.parseCodexToolCall);
    events.forEach(function (event, index) {
        return consumeEvent(state, event, parsedCalls[index]);
    });
    var reaCalls = state.calls.filter(function (_a) {
        var server = _a.server;
        return (server === null || server === void 0 ? void 0 : server.toLowerCase()) === "rea";
    });
    var signatures = new Map();
    var targetRevision = 0;
    for (var _i = 0, reaCalls_1 = reaCalls; _i < reaCalls_1.length; _i++) {
        var call = reaCalls_1[_i];
        // A status read before and after a successful target lifecycle change is
        // useful verification, not a duplicate analysis or unchanged failed retry.
        var context = call.tool === "binary_session" ? "".concat(String(targetRevision), ":") : "";
        var signature = "".concat(context).concat(call.tool, ":").concat((0, comparisonSemantics_js_1.canonicalJson)(call.arguments));
        signatures.set(signature, ((_a = signatures.get(signature)) !== null && _a !== void 0 ? _a : 0) + 1);
        if (!call.error &&
            (call.tool === "open_binary" || call.tool === "close_binary"))
            targetRevision += 1;
    }
    var repeatedCallCount = __spreadArray([], signatures.values(), true).reduce(function (total, count) { return total + Math.max(0, count - 1); }, 0);
    var inputValidationFailureCount = reaCalls.filter(function (call) {
        var _a;
        return call.errorCode === "invalid_request" ||
            (call.error &&
                ((_a = toolContracts_js_1.TOOL_CONTRACTS.find(function (_a) {
                    var name = _a.name;
                    return name === call.tool;
                })) === null || _a === void 0 ? void 0 : _a.inputSchema.safeParse(call.arguments).success) === false);
    }).length;
    var requiredToolSubsequenceMet = containsOrderedSubsequence(reaCalls.filter(function (_a) {
        var error = _a.error;
        return !error;
    }).map(function (_a) {
        var tool = _a.tool;
        return tool;
    }), (_b = options.requiredToolSubsequence) !== null && _b !== void 0 ? _b : []);
    var finalMessage = (_c = state.finalMessages.at(-1)) !== null && _c !== void 0 ? _c : "";
    var evidenceIds = __spreadArray([], new Set(reaCalls.flatMap(function (_a) {
        var ids = _a.evidenceIds;
        return ids;
    })), true);
    var finalCitesEvidence = evidenceIds.some(function (evidenceId) {
        return finalMessage.includes(evidenceId);
    });
    var normalizedFinalMessage = finalMessage.toLocaleLowerCase("en-US");
    var answerTermCoverageMet = ((_d = options.requiredAnswerTermGroups) !== null && _d !== void 0 ? _d : []).every(function (terms) {
        return terms.some(function (term) {
            return normalizedFinalMessage.includes(term.toLocaleLowerCase("en-US"));
        });
    });
    var epistemicCuePresent = /\b(evidence|observed|inferred|unknown|unavailable|limitation|authority|not configured|could not|requires approval)\b/iu.test(finalMessage);
    var factualAssessment = (0, KnownAnswerEvaluation_js_1.evaluateKnownAnswers)(parsedCalls, finalMessage, options.fixtureClaims);
    return {
        naturalUse: reaCalls.length > 0,
        correctFirstTool: ((_f = (_e = reaCalls[0]) === null || _e === void 0 ? void 0 : _e.tool) !== null && _f !== void 0 ? _f : null) === expectedFirstTool,
        firstTool: (_h = (_g = reaCalls[0]) === null || _g === void 0 ? void 0 : _g.tool) !== null && _h !== void 0 ? _h : null,
        reaCalls: reaCalls,
        repeatedCallCount: repeatedCallCount,
        inputValidationFailureCount: inputValidationFailureCount,
        requiredToolSubsequenceMet: requiredToolSubsequenceMet,
        inputTokens: state.inputTokens,
        cachedInputTokens: state.cachedInputTokens,
        outputTokens: state.outputTokens,
        finalMessage: finalMessage,
        evidenceIds: evidenceIds,
        finalCitesEvidence: finalCitesEvidence,
        answerTermCoverageMet: answerTermCoverageMet,
        answerHeuristicsMet: finalMessage.trim().length >= 80 &&
            epistemicCuePresent &&
            answerTermCoverageMet &&
            requiredToolSubsequenceMet &&
            (options.forbidInputValidationFailures !== true ||
                inputValidationFailureCount === 0) &&
            (options.requireEvidence !== true || finalCitesEvidence),
        epistemicCuePresent: epistemicCuePresent,
        factualCorrectness: factualAssessment.status,
        factualAssessment: factualAssessment,
    };
};
exports.evaluateCodexEvents = evaluateCodexEvents;
var containsOrderedSubsequence = function (values, required) {
    var index = 0;
    for (var _i = 0, values_1 = values; _i < values_1.length; _i++) {
        var value = values_1[_i];
        if (value === required[index])
            index += 1;
        if (index === required.length)
            return true;
    }
    return required.length === 0;
};
