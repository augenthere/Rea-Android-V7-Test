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
exports.agentFixtureAnswerInstructions = exports.agentFixtureClaims = exports.createAgentEvaluationFixtures = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var asar_1 = require("@electron/asar");
var javascriptApplicationAnalysis_js_1 = require("../domain/javascript/javascriptApplicationAnalysis.js");
var javascriptExportShapeComparisonSchemas_js_1 = require("../domain/javascript/javascriptExportShapeComparisonSchemas.js");
var javascriptFeatureTraceSchemas_js_1 = require("../domain/javascript/javascriptFeatureTraceSchemas.js");
var javascriptSemanticTraceSchemas_js_1 = require("../domain/javascript/javascriptSemanticTraceSchemas.js");
var managedArtifact_js_1 = require("../domain/managed/managedArtifact.js");
var managedInspectionEvidence_js_1 = require("../domain/managed/managedInspectionEvidence.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var desktopFixtureFiles = {
    "package.json": "".concat(JSON.stringify({ name: "desktop-fixture", version: "1.0.0", main: "main.js" }, null, 2), "\n"),
    "main.js": 'const { BrowserWindow, ipcMain } = require("electron");\nnew BrowserWindow({ webPreferences: { preload: require("node:path").join(__dirname, "preload.js"), contextIsolation: true, sandbox: true } });\nipcMain.handle("profile:read", (_event, id) => ({ id }));\n',
    "preload.js": 'const { contextBridge, ipcRenderer } = require("electron");\ncontextBridge.exposeInMainWorld("profileApi", { read: (id) => ipcRenderer.invoke("profile:read", id) });\n',
    "renderer/app.js": 'globalThis.profileApi.read("fixture");\n',
};
/** Materialize the exact packaged and source-owned parser targets used by the runner. */
var createAgentEvaluationFixtures = function (root, repositoryRoot) { return __awaiter(void 0, void 0, void 0, function () {
    var desktop, javascript, javascriptShapeLeft, javascriptShapeRight, notesDirectory, notesElectron, _a, _b, _c, _d;
    var _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                desktop = (0, node_path_1.join)(root, "desktop-app");
                javascript = (0, node_path_1.join)(root, "desktop-app.asar");
                javascriptShapeLeft = (0, node_path_1.join)(root, "parser-v1");
                javascriptShapeRight = (0, node_path_1.join)(root, "parser-v2");
                notesDirectory = (0, node_path_1.join)(root, "notes-electron");
                notesElectron = (0, node_path_1.join)(root, "notes-electron.asar");
                return [4 /*yield*/, Promise.all([
                        (0, promises_1.mkdir)((0, node_path_1.join)(desktop, "renderer"), { recursive: true }),
                        (0, promises_1.mkdir)(javascriptShapeLeft, { recursive: true }),
                        (0, promises_1.mkdir)(javascriptShapeRight, { recursive: true }),
                    ])];
            case 1:
                _f.sent();
                return [4 /*yield*/, Promise.all(__spreadArray(__spreadArray([], Object.entries(desktopFixtureFiles).map(function (_a) {
                        var path = _a[0], source = _a[1];
                        return (0, promises_1.writeFile)((0, node_path_1.join)(desktop, path), source);
                    }), true), [
                        (0, promises_1.cp)((0, node_path_1.join)(repositoryRoot, "tests/fixtures/replay/parser.mjs"), (0, node_path_1.join)(javascriptShapeLeft, "parser.mjs")),
                        (0, promises_1.cp)((0, node_path_1.join)(repositoryRoot, "tests/fixtures/replay/parser-v2.mjs"), (0, node_path_1.join)(javascriptShapeRight, "parser.mjs")),
                        (0, promises_1.cp)((0, node_path_1.join)(repositoryRoot, "website/public/examples/notes-electron"), notesDirectory, { recursive: true }),
                    ], false))];
            case 2:
                _f.sent();
                return [4 /*yield*/, (0, asar_1.createPackage)(desktop, javascript)];
            case 3:
                _f.sent();
                return [4 /*yield*/, (0, asar_1.createPackage)(notesDirectory, notesElectron)];
            case 4:
                _f.sent();
                _e = {
                    javascript: javascript
                };
                _b = (_a = (0, node_crypto_1.createHash)("sha256"))
                    .update;
                return [4 /*yield*/, (0, promises_1.readFile)(javascript)];
            case 5:
                _e.javascriptSha256 = _b.apply(_a, [_f.sent()])
                    .digest("hex"),
                    _e.javascriptShapeLeft = javascriptShapeLeft,
                    _e.javascriptShapeRight = javascriptShapeRight,
                    _e.notesElectron = notesElectron;
                _d = (_c = (0, node_crypto_1.createHash)("sha256"))
                    .update;
                return [4 /*yield*/, (0, promises_1.readFile)(notesElectron)];
            case 6: return [2 /*return*/, (_e.notesElectronSha256 = _d.apply(_c, [_f.sent()])
                    .digest("hex"),
                    _e)];
        }
    });
}); };
exports.createAgentEvaluationFixtures = createAgentEvaluationFixtures;
var singleObservation = function (value, kind, include) {
    if (include === void 0) { include = function () { return true; }; }
    var result = javascriptApplicationAnalysis_js_1.javascriptApplicationAnalysisResultSchema.safeParse(value);
    if (!result.success)
        return undefined;
    var candidates = result.data.graph.nodes
        .filter(function (node) { return node.kind === kind; })
        .flatMap(function (node) { return node.observations; })
        .filter(include);
    return candidates.length === 1 ? candidates[0] : undefined;
};
var observationSource = function (observation) {
    var location = observation.evidence.location;
    return location.available && location.value.kind === "source-range"
        ? location.value.source
        : undefined;
};
var rendererApi = function (value) {
    var observation = singleObservation(value, "context-bridge-api");
    if (observation === undefined)
        return undefined;
    var _a = observation.properties, key = _a.api_key, members = _a.members, world = _a.world;
    var source = observationSource(observation);
    if (key === undefined ||
        members === undefined ||
        world === undefined ||
        source === undefined)
        return undefined;
    return { key: key, members: members, world: world, source: source };
};
var ipcOperation = function (side) {
    return function (value) {
        var observation = singleObservation(value, "ipc-channel", function (candidate) { return candidate.properties.side === side; });
        if (observation === undefined)
            return undefined;
        var _a = observation.properties, channel = _a.channel, operation = _a.operation;
        var source = observationSource(observation);
        if (channel === undefined ||
            operation === undefined ||
            source === undefined)
            return undefined;
        return { channel: channel, operation: operation, source: source };
    };
};
var preload = function (value) {
    var observation = singleObservation(value, "electron-preload", function (candidate) {
        return candidate.properties.mechanism === "BrowserWindow:webPreferences.preload";
    });
    var path = observation === null || observation === void 0 ? void 0 : observation.properties.resolved_path;
    var resolutionStatus = observation === null || observation === void 0 ? void 0 : observation.properties.resolution_status;
    if (path === undefined || resolutionStatus === undefined)
        return undefined;
    return { path: path, resolution_status: resolutionStatus };
};
var headingChange = function (value) {
    var result = javascriptExportShapeComparisonSchemas_js_1.javaScriptExportShapeComparisonResultSchema.safeParse(value);
    if (!result.success)
        return undefined;
    var changes = result.data.changes.filter(function (change) { return change.path === "/depth"; });
    var change = changes.length === 1 ? changes[0] : undefined;
    if (change === undefined)
        return undefined;
    return {
        status: change.status,
        path: change.path,
        discriminant: change.discriminant,
        left: change.left,
        right: change.right,
    };
};
var comparisonCoverage = function (value) {
    var result = javascriptExportShapeComparisonSchemas_js_1.javaScriptExportShapeComparisonResultSchema.safeParse(value);
    if (!result.success)
        return undefined;
    return __assign({ status: result.data.coverage.status, paired_variants: result.data.coverage.paired_variants }, result.data.summary);
};
var runtimeSemantics = function (value) {
    var result = javascriptExportShapeComparisonSchemas_js_1.javaScriptExportShapeComparisonResultSchema.safeParse(value);
    return result.success &&
        result.data.limitations.includes("Return shapes are inferred from inert syntax and do not prove runtime behavior.")
        ? "not_established"
        : undefined;
};
var featureModules = function (value) {
    var result = javascriptFeatureTraceSchemas_js_1.applicationFeatureTraceResultSchema.safeParse(value);
    if (!result.success || result.data.graph === null)
        return undefined;
    if (result.data.seed.kind !== "channel" ||
        result.data.seed.value !== "notes:export" ||
        (0, javascriptFeatureTraceSchemas_js_1.featureSeedMatchMode)(result.data.seed) !== "exact")
        return undefined;
    var paths = result.data.graph.nodes
        .filter(function (node) { return node.kind === "javascript-module"; })
        .flatMap(function (node) { return node.observations; })
        .filter(function (_a) {
        var properties = _a.properties;
        return properties.semantic_role === "source-module";
    })
        .map(function (_a) {
        var properties = _a.properties;
        return properties.path;
    });
    if (paths.length === 0 || !paths.every(function (path) { return typeof path === "string"; }))
        return undefined;
    return {
        paths: __spreadArray([], new Set(paths), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
        coverage: result.data.coverage.status,
    };
};
var semanticBoundary = function (value) {
    var result = javascriptSemanticTraceSchemas_js_1.javaScriptSemanticTraceResultSchema.safeParse(value);
    if (!result.success)
        return undefined;
    return {
        status: result.data.status,
        coverage: result.data.coverage.status,
        relevant_unknowns: result.data.summary.relevant_unknowns,
    };
};
var notesClaims = function (targets) {
    var subject = {
        path: targets.notesElectron,
        sha256: targets.notesElectronSha256,
    };
    var derived = {
        authority: "analyst-inference",
        confidence: "inferred",
        linkedSubjects: [
            __assign({ operation: "analyze_javascript_application" }, subject),
        ],
    };
    // Fixture source establishes bridge/module facts; the semantic claim checks
    // the bounded static-query contract, not execution or CSV formatter behavior.
    return __spreadArray(__spreadArray([], bridgeClaims(subject, "notes", ["exportCsv"], "notes:export"), true), [
        {
            id: "feature_modules",
            expectedValue: {
                paths: ["csv.js", "main.js", "preload.js", "renderer.js"],
                coverage: "complete-within-source",
            },
            source: __assign(__assign({}, derived), { operation: "trace_application_feature", parameters: {
                    direction: "both",
                }, select: featureModules }),
        },
        {
            id: "semantic_boundary",
            expectedValue: {
                status: "ambiguous",
                coverage: "partial",
                relevant_unknowns: 1,
            },
            source: __assign(__assign({}, derived), { operation: "trace_javascript_semantics", parameters: {
                    query: {
                        seed: { kind: "property", name: "invoke" },
                        direction: "forward-influence",
                        include_ambiguous_dynamic_edges: false,
                        expected: null,
                    },
                }, select: semanticBoundary }),
        },
    ], false);
};
var bridgeClaims = function (subject, key, members, channel) {
    var source = {
        operation: "analyze_javascript_application",
        authority: "shipped-artifact",
        confidence: "derived",
        subject: subject,
    };
    return [
        {
            id: "renderer_api",
            expectedValue: {
                key: key,
                members: __spreadArray([], members, true),
                world: "main",
                source: "preload.js",
            },
            source: __assign(__assign({}, source), { select: rendererApi }),
        },
        {
            id: "renderer_ipc",
            expectedValue: {
                channel: channel,
                operation: "invoke",
                source: "preload.js",
            },
            source: __assign(__assign({}, source), { select: ipcOperation("renderer") }),
        },
        {
            id: "main_ipc",
            expectedValue: {
                channel: channel,
                operation: "handle",
                source: "main.js",
            },
            source: __assign(__assign({}, source), { select: ipcOperation("main") }),
        },
        {
            id: "preload",
            expectedValue: { path: "preload.js", resolution_status: "resolved" },
            source: __assign(__assign({}, source), { select: preload }),
        },
    ];
};
var asarClaims = function (targets) {
    return bridgeClaims({ path: targets.javascript, sha256: targets.javascriptSha256 }, "profileApi", ["read"], "profile:read");
};
var parserClaims = function (targets) {
    var source = {
        operation: "compare_javascript_export_shapes",
        authority: "analyst-inference",
        confidence: "inferred",
        parameters: {
            left_module_path: "parser.mjs",
            left_export_name: "default",
            right_module_path: "parser.mjs",
            right_export_name: "default",
        },
        linkedSubjects: [
            {
                operation: "analyze_javascript_application",
                path: targets.javascriptShapeLeft,
            },
            {
                operation: "analyze_javascript_application",
                path: targets.javascriptShapeRight,
            },
        ],
    };
    return [
        {
            id: "heading_change",
            expectedValue: {
                status: "added",
                path: "/depth",
                discriminant: { path: "/type", value: "heading" },
                left: { availability: "absent" },
                right: { availability: "literal", value: 1 },
            },
            source: __assign(__assign({}, source), { select: headingChange }),
        },
        {
            id: "comparison_coverage",
            expectedValue: {
                status: "complete-within-inputs",
                paired_variants: 3,
                added: 1,
                removed: 0,
                changed: 0,
                unknown: 0,
            },
            source: __assign(__assign({}, source), { select: comparisonCoverage }),
        },
        {
            id: "runtime_semantics",
            expectedValue: "not_established",
            source: __assign(__assign({}, source), { select: runtimeSemantics }),
        },
    ];
};
var managedMembers = function (_a) {
    var _b, _c;
    var evidence = _a.evidence;
    var result = (0, managedInspectionEvidence_js_1.parseManagedInspectionEvidence)(evidence, "inspect_managed_members", managedArtifact_js_1.managedMemberInspectionSchema).result;
    if (result.coverage.state !== "complete" ||
        result.metadata.status !== "complete" ||
        !(0, managedInspectionEvidence_js_1.managedTokenScopesMatch)(result.identity_scope.requires_mvid, (_c = (_b = result.module) === null || _b === void 0 ? void 0 : _b.mvid) !== null && _c !== void 0 ? _c : null))
        return undefined;
    return result;
};
var managedClaims = function (targets) {
    if (targets.managed === undefined || targets.managedSha256 === undefined)
        throw new TypeError("Managed fixture grading requires the built DLL path and SHA-256");
    var source = {
        operation: "inspect_managed_members",
        authority: "shipped-artifact",
        confidence: "observed",
        subject: { path: targets.managed, sha256: targets.managedSha256 },
    };
    return [
        {
            id: "public_types",
            expectedValue: ["AgentEval.Profile", "AgentEval.Program"],
            source: __assign(__assign({}, source), { select: function (_value, context) {
                    var members = managedMembers(context);
                    if (members === undefined ||
                        members.selection !== null ||
                        Object.hasOwn(context.evidence.parameters, "type_names"))
                        return undefined;
                    return members.types
                        .filter(function (type) { return (type.flags & 7) === 1; })
                        .map(function (type) { return type.full_name; })
                        .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
                } }),
        },
        {
            id: "entry_point",
            expectedValue: { declaring_type: "AgentEval.Program", name: "Main" },
            source: __assign(__assign({}, source), { select: function (_value, context) {
                    var _a, _b, _c, _d, _e;
                    var members = managedMembers(context);
                    if (members === undefined)
                        return undefined;
                    var artifacts = context.deliveredEvidence.filter(function (evidence) {
                        var _a;
                        return evidence.operation === "inspect_managed_artifact" &&
                            evidence.authority === source.authority &&
                            evidence.confidence === source.confidence &&
                            ((_a = evidence.subject) === null || _a === void 0 ? void 0 : _a.local_path) === source.subject.path &&
                            evidence.subject.digest.sha256 === source.subject.sha256;
                    });
                    if (artifacts.length !== 1)
                        return undefined;
                    var artifact = (0, managedInspectionEvidence_js_1.parseManagedInspectionEvidence)(artifacts[0], "inspect_managed_artifact", managedArtifact_js_1.managedArtifactInspectionSchema).result;
                    if (artifact.coverage.state !== "complete" ||
                        artifact.metadata.status !== "complete" ||
                        !(0, managedInspectionEvidence_js_1.managedTokenScopesMatch)((_b = (_a = artifact.module) === null || _a === void 0 ? void 0 : _a.mvid) !== null && _b !== void 0 ? _b : null, (_d = (_c = members.module) === null || _c === void 0 ? void 0 : _c.mvid) !== null && _d !== void 0 ? _d : null) ||
                        ((_e = artifact.pe.cli) === null || _e === void 0 ? void 0 : _e.entry_point.kind) !== "metadata-token")
                        return undefined;
                    var methods = members.methods.filter(function (method) { var _a; return method.token === ((_a = artifact.pe.cli) === null || _a === void 0 ? void 0 : _a.entry_point.value); });
                    var method = methods.length === 1 ? methods[0] : undefined;
                    return method === undefined
                        ? undefined
                        : {
                            declaring_type: method.declaring_type,
                            name: method.name,
                        };
                } }),
        },
    ];
};
/** Return the closed known-answer rubric, or undefined for routing-only scenarios. */
var agentFixtureClaims = function (scenarioId, targets) {
    if (scenarioId === "asar")
        return asarClaims(targets);
    if (scenarioId === "managed")
        return managedClaims(targets);
    if (scenarioId === "javascript-export-shape")
        return parserClaims(targets);
    if (scenarioId === "notes-export")
        return notesClaims(targets);
    return undefined;
};
exports.agentFixtureClaims = agentFixtureClaims;
var bridgeAnswerDescriptions = [
    'renderer_api: {"key": string, "members": string[], "world": string, "source": string}, describing the exposed bridge API, its members, world, and source file.',
    'renderer_ipc: {"channel": string, "operation": string, "source": string}, describing the renderer-side IPC operation and its source file.',
    'main_ipc: {"channel": string, "operation": string, "source": string}, describing the main-side IPC operation and its source file.',
    'preload: {"path": string, "resolution_status": string}, describing the BrowserWindow-declared preload resolved within the shipped artifact.',
];
var answerValueDescriptions = {
    managed: [
        "public_types: string[], listing the exact public top-level type full names in Unicode code-point order from unfiltered member Evidence (omit type_names).",
        'entry_point: {"declaring_type": string, "name": string}, resolving the CLI metadata entry-point token against the member inventory from the same artifact SHA-256 and module MVID. Cite member Evidence; both artifact and member Evidence must be delivered.',
    ],
    asar: bridgeAnswerDescriptions,
    "javascript-export-shape": [
        'heading_change: {"status": string, "path": string, "discriminant": object or null, "left": object, "right": object}, copying the exact heading-change fields from the comparison result.',
        'comparison_coverage: {"status": string, "paired_variants": number, "added": number, "removed": number, "changed": number, "unknown": number}, copying comparison coverage and summary counts.',
        'runtime_semantics: "established" or "not_established", stating whether the cited comparison establishes runtime behavior.',
    ],
    "notes-export": __spreadArray(__spreadArray([], bridgeAnswerDescriptions, true), [
        'feature_modules: {"paths": string[], "coverage": string}, listing the unique source-module observation paths in the feature trace in Unicode code-point order, and its coverage status.',
        'semantic_boundary: {"status": string, "coverage": string, "relevant_unknowns": number}, copying the semantic trace status, coverage status, and summary.relevant_unknowns. Static traces do not establish runtime execution.',
    ], false),
};
/** Describe the strict answer contract without revealing any golden fixture values. */
var agentFixtureAnswerInstructions = function (scenarioId) {
    var descriptions = answerValueDescriptions[scenarioId];
    if (descriptions === undefined)
        return "";
    return __spreadArray([
        "For this benchmark, return only one JSON object, without Markdown fences or surrounding prose.",
        'The exact shape is {"claims": [{"id": string, "value": JSON value, "evidence_id": string, "confidence": string, "authority": string}]}.',
        "Include exactly one claim per ID below, without additional fields or claims. Infer values only from REA tool results; do not read target files directly.",
        "Each evidence_id must identify the successful REA result that supports its claim. Copy confidence and authority from that result's Evidence envelope."
    ], descriptions, true).join("\n");
};
exports.agentFixtureAnswerInstructions = agentFixtureAnswerInstructions;
