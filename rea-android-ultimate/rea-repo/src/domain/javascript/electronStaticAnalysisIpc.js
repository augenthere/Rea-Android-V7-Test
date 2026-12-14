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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ipcDescriptor = exports.inspectElectronIpcNode = void 0;
var t = require("@babel/types");
var electronStaticAnalysisValues_js_1 = require("./electronStaticAnalysisValues.js");
var javascriptStaticAnalysisFindings_js_1 = require("./javascriptStaticAnalysisFindings.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Inspect Electron IPC operations and validation candidates. */
var inspectElectronIpcNode = function (node, context) {
    if (t.isCallExpression(node) || t.isOptionalCallExpression(node)) {
        inspectIpcCall(node, context);
        inspectValidationCall(node, context);
    }
    if (t.isBinaryExpression(node))
        inspectValidationComparison(node, context);
};
exports.inspectElectronIpcNode = inspectElectronIpcNode;
var inspectIpcCall = function (node, context) {
    var _a;
    var descriptor = (0, exports.ipcDescriptor)((0, electronStaticAnalysisValues_js_1.electronCalleePath)(node.callee, context));
    if (descriptor === undefined)
        return;
    var channelNode = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[0]);
    var channelValue = (0, electronStaticAnalysisValues_js_1.electronStaticValue)(context.source, channelNode);
    var channel = channelValue.status === "literal" && typeof channelValue.value === "string"
        ? channelValue.value
        : null;
    var channelReference = channel === null
        ? {
            channel: null,
            channel_expression: channelValue.status === "dynamic"
                ? channelValue.expression
                : (0, electronStaticAnalysisValues_js_1.boundedExpression)(context.source, channelNode),
        }
        : { channel: channel, channel_expression: null };
    var handlerNode = descriptor.mode === "listen" || descriptor.mode === "handle"
        ? (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[1])
        : undefined;
    var findingState = descriptor.mode === "send"
        ? __assign(__assign({}, descriptor), { handler_kind: null, handler_location: null }) : descriptor.mode === "invoke"
        ? __assign(__assign({}, descriptor), { handler_kind: null, handler_location: null }) : handlerNode === undefined
        ? __assign(__assign({}, descriptor), { handler_kind: "missing", handler_location: null }) : __assign(__assign({}, descriptor), { handler_kind: (0, electronStaticAnalysisValues_js_1.handlerKind)(handlerNode), handler_location: (0, javascriptStaticAnalysisHelpers_js_1.range)(handlerNode) });
    if (channel === null)
        context.accumulator.unknownFindings += 1;
    if (findingState.handler_kind === "missing")
        context.accumulator.unknownFindings += 1;
    var finding = __assign(__assign(__assign({}, findingState), channelReference), { module_key: null, location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node) });
    (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
        collection: context.accumulator.ipc,
        key: "electron-ipc\0".concat(descriptor.side, "\0").concat(descriptor.operation, "\0").concat((_a = channelReference.channel) !== null && _a !== void 0 ? _a : channelReference.channel_expression),
        node: node,
        value: finding,
    });
};
var inspectValidationComparison = function (node, context) {
    var _a;
    if (!["==", "===", "!=", "!==", "in"].includes(node.operator))
        return;
    var left = senderSubject(node.left);
    var right = senderSubject(node.right);
    if (left === undefined && right === undefined)
        return;
    var expected = left === undefined ? node.left : node.right;
    addValidation(context, node, {
        subject: (_a = left !== null && left !== void 0 ? left : right) !== null && _a !== void 0 ? _a : "sender-frame",
        mechanism: "comparison:".concat(node.operator),
        expected: (0, electronStaticAnalysisValues_js_1.electronStaticValue)(context.source, expected),
    });
};
var inspectValidationCall = function (node, context) {
    if (!t.isMemberExpression(node.callee) &&
        !t.isOptionalMemberExpression(node.callee))
        return;
    var method = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(node.callee.property, node.callee.computed);
    if (!["startsWith", "endsWith", "includes"].includes(method))
        return;
    var subject = t.isNode(node.callee.object)
        ? senderSubject(node.callee.object)
        : undefined;
    if (subject === undefined)
        return;
    addValidation(context, node, {
        subject: subject,
        mechanism: "call:".concat(method),
        expected: (0, electronStaticAnalysisValues_js_1.electronStaticValue)(context.source, (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[0])),
    });
};
var addValidation = function (context, node, input) {
    if (input.expected.status === "dynamic")
        context.accumulator.unknownFindings += 1;
    var finding = __assign(__assign({}, input), { enforcement: "unknown", module_key: null, location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node) });
    (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
        collection: context.accumulator.senderValidations,
        key: (0, unicodeCodePointOrder_js_1.compositeKey)([
            "electron-validation",
            input.subject,
            input.mechanism,
            input.expected.status === "literal"
                ? String(input.expected.value)
                : input.expected.expression,
        ]),
        node: node,
        value: finding,
    });
};
var ipcDescriptor = function (path) {
    if ((path === null || path === void 0 ? void 0 : path.length) !== 2)
        return undefined;
    var object = path[0], operation = path[1];
    if (object === "ipcRenderer" && operation !== undefined) {
        var renderer = operation;
        switch (renderer) {
            case "send":
                return { side: "renderer", operation: "send", mode: "send" };
            case "sendSync":
                return { side: "renderer", operation: "send-sync", mode: "send" };
            case "invoke":
                return { side: "renderer", operation: "invoke", mode: "invoke" };
            case "postMessage":
                return {
                    side: "renderer",
                    operation: "post-message",
                    mode: "send",
                };
            case "sendToHost":
                return {
                    side: "renderer",
                    operation: "send-to-host",
                    mode: "send",
                };
            case "addListener":
            case "on":
                return { side: "renderer", operation: "on", mode: "listen" };
            case "once":
                return { side: "renderer", operation: "once", mode: "listen" };
        }
    }
    var main = object === "ipcMain" ? operation : undefined;
    switch (main) {
        case "addListener":
        case "on":
            return { side: "main", operation: "on", mode: "listen" };
        case "once":
            return { side: "main", operation: "once", mode: "listen" };
        case "handle":
            return { side: "main", operation: "handle", mode: "handle" };
        case "handleOnce":
            return { side: "main", operation: "handle-once", mode: "handle" };
        default:
            return undefined;
    }
};
exports.ipcDescriptor = ipcDescriptor;
var senderSubject = function (node) {
    var name = t.isCallExpression(node) || t.isOptionalCallExpression(node)
        ? (0, javascriptStaticAnalysisHelpers_js_1.calleeName)(node.callee)
        : (0, javascriptStaticAnalysisHelpers_js_1.calleeName)(node);
    if (/(?:^|\.)sender\.getURL$/u.test(name))
        return "sender-url";
    if (/(?:^|\.)senderFrame\.origin$/u.test(name))
        return "sender-origin";
    if (/(?:^|\.)senderFrame\.url$/u.test(name))
        return "sender-url";
    if (/(?:^|\.)senderFrame$/u.test(name))
        return "sender-frame";
    if (/(?:^|\.)sender\.id$/u.test(name))
        return "sender-id";
    if (/(?:^|\.)frameId$/u.test(name))
        return "frame-id";
    if (/(?:^|\.)processId$/u.test(name))
        return "process-id";
    return undefined;
};
