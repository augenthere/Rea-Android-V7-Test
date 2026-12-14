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
exports.projectRuntimeCaptures = void 0;
var javascriptApplicationGraph_js_1 = require("./javascriptApplicationGraph.js");
/** Project authorized passive capture metadata into capture-scoped JAG nodes. */
var projectRuntimeCaptures = function (captures) {
    var all = captures.flatMap(projectCapture);
    var retained = all;
    var retainedIds = new Set(retained.map(function (_a) {
        var node = _a.node;
        return node.node_id;
    }));
    var nodes = retained.map(function (_a) {
        var node = _a.node;
        return node;
    });
    var edges = captures
        .flatMap(function (capture) { return runtimeEdges(capture, all); })
        .filter(function (_a) {
        var source = _a.source_node_id, target = _a.target_node_id;
        return retainedIds.has(source) && retainedIds.has(target);
    });
    var targetNodeByEvidenceId = new Map(retained
        .filter(function (_a) {
        var kind = _a.kind;
        return kind === "target";
    })
        .map(function (_a) {
        var capture = _a.capture, node = _a.node;
        return [capture.evidence.evidence_id, node];
    }));
    return {
        entities: retained,
        nodes: nodes,
        edges: edges,
        targetNodeByEvidenceId: targetNodeByEvidenceId,
        omittedEntities: 0,
    };
};
exports.projectRuntimeCaptures = projectRuntimeCaptures;
var projectCapture = function (capture) {
    var target = targetEntity(capture);
    return __spreadArray(__spreadArray(__spreadArray([
        target
    ], frameEntities(capture), true), scriptEntities(capture), true), workerEntities(capture), true);
};
var targetEntity = function (capture) {
    var target = capture.inspection.target;
    var location = "unresolved_location" in target
        ? {
            kind: "unresolved",
            value: target.unresolved_location.reported_url,
        }
        : "url" in target
            ? { kind: "url", value: target.url }
            : { kind: "file", value: target.file_path };
    return runtimeEntity(capture, {
        kind: "target",
        nodeKind: "target",
        runtimeKey: target.target_id,
        targetKey: target.target_id,
        frameKey: null,
        scriptKey: null,
        location: location,
        staticKind: "renderer",
        sourceSha256: null,
        label: target.title,
        properties: __assign(__assign({ runtime_type: target.type }, (location.kind === "unresolved"
            ? {
                reported_url: location.value,
                location_kind: "unresolved",
                location_reason: "unverifiable-file-location",
            }
            : { location: location.value })), { attached: target.attached }),
        section: "target",
    });
};
var frameEntities = function (capture) {
    return capture.inspection.frames.map(function (frame) {
        var location = "url" in frame
            ? { kind: "url", value: frame.url }
            : { kind: "file", value: frame.file_path };
        return runtimeEntity(capture, {
            kind: "frame",
            nodeKind: "frame",
            runtimeKey: frame.frame_id,
            targetKey: capture.inspection.target.target_id,
            frameKey: frame.frame_id,
            scriptKey: null,
            location: location,
            staticKind: "renderer",
            sourceSha256: null,
            label: location.value,
            properties: {
                parent_frame_id: frame.parent_frame_id,
                location: location.value,
            },
            section: "frames",
        });
    });
};
var scriptEntities = function (capture) {
    return capture.inspection.scripts.items.map(function (script) {
        var location = "unresolved_location" in script
            ? {
                kind: "unresolved",
                value: script.unresolved_location.reported_url,
            }
            : "url" in script
                ? { kind: "url", value: script.url }
                : { kind: "file", value: script.file_path };
        return runtimeEntity(capture, __assign({ kind: "script", nodeKind: "runtime-script-instance", runtimeKey: script.script_key, targetKey: capture.inspection.target.target_id, frameKey: script.frame_id, scriptKey: script.script_key, location: location, staticKind: "javascript", sourceSha256: script.source.included
                ? script.source.artifact.sha256
                : null, label: location.value, properties: __assign(__assign(__assign({}, ("unresolved_location" in script
                ? {
                    location_kind: "unresolved",
                    reported_url: script.unresolved_location.reported_url,
                    location_reason: script.unresolved_location.reason,
                }
                : { location: location.value })), { cdp_hash: script.cdp_hash, length: script.length, is_module: script.is_module, language: script.language, source_sha256: script.source.included
                    ? script.source.artifact.sha256
                    : null }), ("source_map_url" in script
                ? { source_map_url: script.source_map_url }
                : {})), section: "scripts" }, (script.source.included
            ? { artifactSha256: script.source.artifact.sha256 }
            : {})));
    });
};
var workerEntities = function (capture) {
    return capture.inspection.workers.map(function (worker) {
        var location = "url" in worker
            ? { kind: "url", value: worker.url }
            : { kind: "file", value: worker.file_path };
        var serviceWorker = worker.type.includes("service");
        return runtimeEntity(capture, {
            kind: "worker",
            nodeKind: serviceWorker ? "service-worker" : "worker",
            runtimeKey: worker.target_id,
            targetKey: worker.target_id,
            frameKey: worker.parent_frame_id,
            scriptKey: null,
            location: location,
            staticKind: serviceWorker ? "service-worker" : "worker",
            sourceSha256: null,
            label: location.value,
            properties: {
                runtime_type: worker.type,
                location: location.value,
                attached: worker.attached,
                opener_target_id: worker.opener_target_id,
                parent_frame_id: worker.parent_frame_id,
            },
            section: "workers",
        });
    });
};
var runtimeEntity = function (capture, input) { return ({
    kind: input.kind,
    section: input.section,
    capture: capture,
    runtimeKey: input.runtimeKey,
    location: input.location,
    frameKey: input.frameKey,
    sourceSha256: input.sourceSha256,
    staticKind: input.staticKind,
    node: (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
        kind: input.nodeKind,
        identity: {
            strategy: "runtime-instance",
            stability: "capture-only",
            capture_sha256: capture.captureSha256,
            runtime_key: input.runtimeKey,
        },
        observations: [
            {
                label: input.label || null,
                properties: input.properties,
                evidence: runtimeEvidence(capture, input),
            },
        ],
    }),
}); };
var runtimeEvidence = function (capture, input) {
    var _a;
    return ({
        authority: "passive-cdp-runtime",
        state: "observed",
        confidence: "exact",
        artifact: input.artifactSha256 === undefined
            ? {
                available: false,
                reason: input.section === "scripts" ? "not-observed" : "not-applicable",
                detail: input.section === "scripts"
                    ? "Script source bytes were not included in this passive capture."
                    : "This runtime entity has no standalone artifact bytes.",
            }
            : {
                available: true,
                artifact_id: "art_".concat(input.artifactSha256),
                sha256: input.artifactSha256,
            },
        location: {
            available: true,
            value: {
                kind: "runtime",
                capture_sha256: capture.captureSha256,
                target_key: input.targetKey,
                frame_key: input.frameKey,
                script_key: input.scriptKey,
            },
        },
        extractor: {
            name: capture.evidence.provider.id,
            version: (_a = capture.evidence.provider.version) !== null && _a !== void 0 ? _a : (capture.kind === "browser" ? "2" : "1"),
            operation: capture.evidence.operation,
            executable_sha256: null,
        },
        coverage: runtimeSectionCoverage(capture, input.section),
        limitations: __spreadArray([
            "The entity was observed only within one bounded passive CDP capture."
        ], (runtimeSectionComplete(capture, input.section)
            ? []
            : [
                "The runtime ".concat(input.section, " inventory was incomplete within this capture."),
            ]), true),
        evidence_ids: [capture.evidence.evidence_id],
    });
};
var runtimeEdges = function (capture, entities) {
    var local = entities.filter(function (_a) {
        var candidate = _a.capture;
        return candidate.evidence.evidence_id === capture.evidence.evidence_id;
    });
    var target = local.find(function (_a) {
        var kind = _a.kind;
        return kind === "target";
    });
    if (target === undefined)
        return [];
    var frames = new Map(local
        .filter(function (_a) {
        var kind = _a.kind;
        return kind === "frame";
    })
        .map(function (entity) { return [entity.runtimeKey, entity]; }));
    return local.flatMap(function (entity) {
        var _a;
        if (entity === target)
            return [];
        var parent = (entity.kind === "script" || entity.kind === "worker") &&
            entity.frameKey !== null
            ? ((_a = frames.get(entity.frameKey)) !== null && _a !== void 0 ? _a : target)
            : target;
        return [
            (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationEdge)({
                source_node_id: parent.node.node_id,
                target_node_id: entity.node.node_id,
                relation: entity.kind === "script" ? "loads" : "contains",
                properties: { basis: "passive-cdp-observation" },
                evidence: runtimeRelationshipEvidence(capture, entity),
            }),
        ];
    });
};
var runtimeRelationshipEvidence = function (capture, entity) {
    var _a;
    return ({
        authority: "passive-cdp-runtime",
        state: "observed",
        confidence: "exact",
        artifact: {
            available: false,
            reason: "not-applicable",
            detail: "The relationship is runtime metadata, not standalone bytes.",
        },
        location: {
            available: true,
            value: {
                kind: "runtime",
                capture_sha256: capture.captureSha256,
                target_key: capture.inspection.target.target_id,
                frame_key: entity.frameKey,
                script_key: entity.kind === "script" ? entity.runtimeKey : null,
            },
        },
        extractor: {
            name: capture.evidence.provider.id,
            version: (_a = capture.evidence.provider.version) !== null && _a !== void 0 ? _a : (capture.kind === "browser" ? "2" : "1"),
            operation: capture.evidence.operation,
            executable_sha256: null,
        },
        coverage: runtimeSectionCoverage(capture, entity.section),
        limitations: [
            "The relationship was observed only within one bounded passive CDP capture.",
        ],
        evidence_ids: [capture.evidence.evidence_id],
    });
};
var runtimeSectionComplete = function (capture, section) {
    if (section === "target")
        return true;
    if (section === "scripts")
        return capture.scriptsCompleteWithinScope;
    return (!capture.inspection.completeness.truncated_sections.includes(section) &&
        !capture.inspection.completeness.unavailable_sections.includes(section));
};
var runtimeSectionCoverage = function (capture, section) {
    if (runtimeSectionComplete(capture, section))
        return {
            status: "complete",
            truncated: false,
            omitted_count: 0,
            limits: [],
        };
    var truncated = section !== "target" &&
        capture.inspection.completeness.truncated_sections.includes(section);
    return {
        status: "partial",
        truncated: truncated,
        omitted_count: null,
        limits: truncated
            ? [
                {
                    name: "passive-cdp-".concat(section, "-limit"),
                    value: runtimeSectionCount(capture, section),
                    unit: "items",
                },
            ]
            : [],
    };
};
var runtimeSectionCount = function (capture, section) {
    switch (section) {
        case "target":
            return 1;
        case "frames":
            return capture.inspection.frames.length;
        case "scripts":
            return capture.inspection.scripts.items.length;
        case "workers":
            return capture.inspection.workers.length;
    }
};
