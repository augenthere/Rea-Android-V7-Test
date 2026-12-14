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
exports.addElectronIpcBoundaries = void 0;
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphEvidence_js_1 = require("./JavaScriptArtifactGraphEvidence.js");
var ElectronBoundaryAnalysis_js_1 = require("./ElectronBoundaryAnalysis.js");
var ElectronBoundaryGraphContext_js_1 = require("./ElectronBoundaryGraphContext.js");
/** Project IPC syntax, handler locations, validations, and exact pairings. */
var addElectronIpcBoundaries = function (context) {
    var state = {
        context: context,
        records: (0, ElectronBoundaryAnalysis_js_1.collectElectronIpcRecords)(context.analysis),
        channels: new Map(),
        handlers: new Map(),
        sources: new Map(),
    };
    for (var _i = 0, _a = state.records; _i < _a.length; _i++) {
        var record = _a[_i];
        addIpcRecord(state, record);
    }
    addValidationObservations(state);
    addLiteralPairings(state);
};
exports.addElectronIpcBoundaries = addElectronIpcBoundaries;
var addIpcRecord = function (state, record) {
    var context = state.context;
    var coverage = coverageFor(context, record.file);
    if (coverage === undefined)
        return;
    var source = (0, ElectronBoundaryGraphContext_js_1.electronFindingSourceNode)(context, record.file, record.finding.module_key, record.finding.module_runtime);
    if (source === undefined)
        return;
    state.sources.set(record.key, source);
    var channel = addChannelNode(context, record, coverage);
    state.channels.set(record.key, channel);
    if (record.finding.mode === "listen" || record.finding.mode === "handle") {
        var handler = addHandlerNode({
            context: context,
            record: record,
            source: source,
            channel: channel,
            coverage: coverage,
        });
        state.handlers.set(record.key, handler);
        return;
    }
    (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(context, {
        source: source,
        target: channel,
        file: record.file,
        range: record.finding.location,
        coverage: coverage,
        relation: record.finding.mode === "invoke" ? "invokes" : "sends",
        operation: "map-ipc-transmission",
        properties: {
            side: record.finding.side,
            operation: record.finding.operation,
            channel: record.finding.channel,
            channel_expression: record.finding.channel_expression,
            resolution: record.finding.channel === null ? "dynamic" : "literal",
        },
    });
};
var addChannelNode = function (context, record, coverage) {
    var _a;
    var finding = record.finding, file = record.file;
    var identityKey = finding.channel === null
        ? "dynamic:".concat(record.key)
        : "literal:".concat(finding.channel);
    return context.accumulator.addNode({
        kind: "ipc-channel",
        identity: finding.resolution_basis === "wrapper-substitution"
            ? (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "electron-inferred-ipc-channel", identityKey)
            : (0, ElectronBoundaryGraphContext_js_1.electronObservationIdentity)(context, "electron-ipc-channel", identityKey),
        observations: [
            {
                label: (_a = finding.channel) !== null && _a !== void 0 ? _a : finding.channel_expression,
                properties: __assign({ side: finding.side, operation: finding.operation, mode: finding.mode, channel: finding.channel, channel_expression: finding.channel_expression, resolution: finding.channel === null ? "dynamic" : "literal" }, (finding.invocation_location === undefined
                    ? {}
                    : { invocation_location: finding.invocation_location })),
                evidence: (finding.resolution_basis === "wrapper-substitution"
                    ? JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence
                    : JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    range: finding.location,
                    operation: "observe-ipc-channel-expression",
                    coverage: coverage,
                    limitations: finding.resolution_basis === "wrapper-substitution"
                        ? [
                            "The channel is inferred through lexical wrapper substitution; runtime registration and dispatch remain unverified.",
                        ]
                        : finding.channel === null
                            ? [
                                "The channel expression is dynamic; its runtime value and pairings remain unknown.",
                            ]
                            : [],
                }),
            },
        ],
    });
};
var addHandlerNode = function (input) {
    var _a, _b;
    var context = input.context, record = input.record, source = input.source, channel = input.channel, coverage = input.coverage;
    var finding = record.finding, file = record.file;
    var handlerRange = (_a = finding.handler_location) !== null && _a !== void 0 ? _a : finding.location;
    var handler = context.accumulator.addNode({
        kind: "ipc-handler",
        identity: (0, JavaScriptArtifactGraphContext_js_1.artifactLocalIdentity)(file.sha256, "electron-ipc-handler", "".concat(finding.side, ":").concat(finding.operation, ":").concat((_b = finding.channel) !== null && _b !== void 0 ? _b : finding.channel_expression, ":").concat((0, ElectronBoundaryGraphContext_js_1.electronRangeKey)(handlerRange))),
        observations: [
            {
                label: finding.channel,
                properties: __assign({ side: finding.side, operation: finding.operation, mode: finding.mode, channel: finding.channel, channel_expression: finding.channel_expression, handler_kind: finding.handler_kind, handler_location: finding.handler_location }, (finding.invocation_location === undefined
                    ? {}
                    : { invocation_location: finding.invocation_location })),
                evidence: (finding.resolution_basis === "wrapper-substitution"
                    ? JavaScriptArtifactGraphEvidence_js_1.staticInferenceEvidence
                    : JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    range: handlerRange,
                    operation: "observe-ipc-handler",
                    coverage: coverage,
                }),
            },
        ],
    });
    (0, ElectronBoundaryGraphContext_js_1.addElectronAstEdge)(context, {
        source: source,
        target: handler,
        file: file,
        range: handlerRange,
        coverage: coverage,
        relation: "contains",
        operation: "locate-ipc-handler",
        properties: { side: finding.side, operation: finding.operation },
    });
    (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(context, {
        source: handler,
        target: channel,
        file: file,
        range: finding.location,
        coverage: coverage,
        relation: "handles",
        operation: "map-ipc-handler-registration",
        properties: __assign({ channel: finding.channel, channel_expression: finding.channel_expression, resolution: finding.channel === null ? "dynamic" : "literal" }, (finding.invocation_location === undefined
            ? {}
            : { invocation_location: finding.invocation_location })),
    });
    return handler;
};
var addLiteralPairings = function (state) {
    for (var _i = 0, _a = (0, ElectronBoundaryAnalysis_js_1.unambiguousElectronIpcPairings)(state.records); _i < _a.length; _i++) {
        var pairing = _a[_i];
        var source = state.sources.get(pairing.transmission.key);
        var handler = state.handlers.get(pairing.handler.key);
        var coverage = coverageFor(state.context, pairing.transmission.file);
        if (source === undefined || handler === undefined || coverage === undefined)
            continue;
        (0, ElectronBoundaryGraphContext_js_1.addElectronInferenceEdge)(state.context, {
            source: source,
            target: handler,
            file: pairing.transmission.file,
            range: pairing.transmission.finding.location,
            coverage: coverage,
            relation: pairing.transmission.finding.mode === "invoke" ? "invokes" : "sends",
            operation: "pair-ipc-literal-channel",
            properties: {
                channel: pairing.transmission.finding.channel,
                pairing_basis: "unique-exact-literal-channel",
                handler_path: pairing.handler.file.path,
                handler_operation: pairing.handler.finding.operation,
            },
            limitations: [
                "Literal channel equality does not prove that the handler is registered or reachable at runtime.",
            ],
        });
    }
};
var addValidationObservations = function (state) {
    for (var _i = 0, _a = state.context.analysis.files; _i < _a.length; _i++) {
        var analyzed = _a[_i];
        var file = analyzed.file, javascript = analyzed.javascript;
        if (javascript === null)
            continue;
        var coverage = (0, JavaScriptArtifactGraphContext_js_1.javascriptAnalysisCoverage)(javascript);
        for (var _b = 0, _c = javascript.electron.sender_validations; _b < _c.length; _b++) {
            var validation = _c[_b];
            var handlerRecord = containingHandler(state.records, file, validation);
            var target = handlerRecord === undefined
                ? (0, ElectronBoundaryGraphContext_js_1.electronFindingSourceNode)(state.context, file, validation.module_key, validation.module_runtime)
                : state.handlers.get(handlerRecord.key);
            if (target !== undefined)
                addValidationObservation({
                    context: state.context,
                    file: file,
                    validation: validation,
                    target: target,
                    coverage: coverage,
                });
        }
    }
};
var addValidationObservation = function (input) {
    var context = input.context, file = input.file, validation = input.validation, target = input.target, coverage = input.coverage;
    context.accumulator.addNode({
        kind: target.kind,
        identity: target.identity,
        observations: [
            {
                label: "".concat(validation.subject, " validation candidate"),
                properties: {
                    fact_kind: "sender-validation-candidate",
                    subject: validation.subject,
                    mechanism: validation.mechanism,
                    expected: validation.expected,
                    enforcement: validation.enforcement,
                },
                evidence: (0, JavaScriptArtifactGraphEvidence_js_1.astObservationEvidence)({
                    sha256: file.sha256,
                    path: file.path,
                    range: validation.location,
                    operation: "observe-ipc-sender-validation-candidate",
                    coverage: coverage,
                    limitations: [
                        "A comparison or string check is visible, but static syntax alone does not prove rejection, ordering, or complete sender validation.",
                    ],
                }),
            },
        ],
    });
};
var containingHandler = function (records, file, validation) {
    return records
        .filter(function (record) {
        return record.file.path === file.path &&
            record.finding.handler_location !== null &&
            (0, ElectronBoundaryGraphContext_js_1.electronRangeContains)(record.finding.handler_location, validation.location);
    })
        .sort(function (left, right) {
        return rangeMagnitude(left.finding.handler_location) -
            rangeMagnitude(right.finding.handler_location);
    })[0];
};
var rangeMagnitude = function (range) {
    return range === null
        ? Number.MAX_SAFE_INTEGER
        : (range.end.line - range.start.line) * 1000000 +
            range.end.column -
            range.start.column;
};
var coverageFor = function (context, file) {
    var _a;
    var javascript = (_a = context.analysis.files.find(function (_a) {
        var candidate = _a.file;
        return candidate.path === file.path;
    })) === null || _a === void 0 ? void 0 : _a.javascript;
    return javascript === null || javascript === undefined
        ? undefined
        : (0, JavaScriptArtifactGraphContext_js_1.javascriptAnalysisCoverage)(javascript);
};
