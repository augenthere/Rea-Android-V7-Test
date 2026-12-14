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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.javascriptApplicationAnalysisResultSchema = exports.analyzeJavaScriptApplicationInputSchema = void 0;
exports.parseOwnedJavaScriptApplicationAnalysisSteps = parseOwnedJavaScriptApplicationAnalysisSteps;
var zod_1 = require("zod");
var javascriptApplicationGraph_js_1 = require("./javascriptApplicationGraph.js");
var javascriptSemanticGraph_js_1 = require("./javascriptSemanticGraph.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var artifactGraph_js_1 = require("../artifactGraph.js");
var artifactIntegrityPolicy_js_1 = require("../artifactIntegrityPolicy.js");
var localPath_js_1 = require("../localPath.js");
var javascriptAnalysisResourceControls_js_1 = require("./javascriptAnalysisResourceControls.js");
var javascriptSourceSelection_js_1 = require("./javascriptSourceSelection.js");
var countSchema = zod_1.z.number().int().min(0);
/** Public target-free request for static JavaScript application analysis. */
exports.analyzeJavaScriptApplicationInputSchema = zod_1.z.strictObject(__assign({ input_path: localPath_js_1.localPathStringSchema, format: zod_1.z.enum(["auto", "asar", "directory"]).default("auto"), integrity_policy: artifactIntegrityPolicy_js_1.artifactIntegrityPolicySchema, source_paths: javascriptSourceSelection_js_1.javaScriptSourcePathsSchema.optional() }, javascriptAnalysisResourceControls_js_1.javaScriptAnalysisResourceControlsSchema.shape));
/** Compact counts for the high-level Electron architecture/security surface. */
var electronBoundarySummarySchema = zod_1.z.strictObject({
    browser_windows: countSchema,
    explicit_web_preferences: countSchema,
    preload_entrypoints: countSchema,
    context_bridge_apis: countSchema,
    exposed_api_members: countSchema,
    ipc: zod_1.z.strictObject({
        operations: countSchema,
        literal_channels: countSchema,
        dynamic_channel_operations: countSchema,
        renderer_transmissions: countSchema,
        renderer_listeners: countSchema,
        main_handlers: countSchema,
        paired_renderer_transmissions: countSchema,
        ambiguous_renderer_transmissions: countSchema,
        unpaired_literal_renderer_transmissions: countSchema,
    }),
    sender_validation_observations: countSchema,
    utility_processes: countSchema,
    resolved_utility_entrypoints: countSchema,
    native_addon_bindings: countSchema,
    resolved_native_addon_bindings: countSchema,
});
var reconstructionStatisticsSchema = zod_1.z.strictObject({
    relevant_files: countSchema,
    nested_asar_containers: countSchema,
    text_bytes_read: countSchema,
    invalid_utf8_files: countSchema,
    parsed_javascript_files: countSchema,
    visited_ast_nodes: countSchema,
    findings: countSchema,
    modules: countSchema,
    parse_failures: countSchema,
});
var applicationAnalysisResultShape = zod_1.z.strictObject({
    input_path: zod_1.z.string().min(1),
    format: zod_1.z.enum(["asar", "directory"]),
    root_artifact_sha256: digests_js_1.digestSchema,
    inventory_manifest_id: (0, digests_js_2.prefixedDigestSchema)("agm"),
    inventory_graph_sha256: digests_js_1.digestSchema,
    integrity_contradictions: zod_1.z.array(artifactGraph_js_1.integrityContradictionSchema),
    source_selection: javascriptSourceSelection_js_1.javaScriptSourceSelectionSchema.exactOptional(),
    graph: javascriptApplicationGraph_js_1.javascriptApplicationGraphSchema,
    summary: electronBoundarySummarySchema,
    statistics: reconstructionStatisticsSchema,
    limitations: zod_1.z.array(zod_1.z.string().min(1)),
    semantic_graph: javascriptSemanticGraph_js_1.javaScriptSemanticGraphSchema,
});
function checkApplicationBindingsSteps(result, context) {
    var applicationNodeIds, examined, _i, _a, node, _b, _c, _d, nodeIndex, node, _e, _f, _g, identifierIndex, identifier;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0:
                if (result.semantic_graph.application_graph_id !== result.graph.graph_id)
                    context.addIssue({
                        code: "custom",
                        path: ["semantic_graph", "application_graph_id"],
                        message: "Semantic graph must commit the containing application graph",
                    });
                if (result.semantic_graph.root_artifact_sha256 !== result.root_artifact_sha256)
                    context.addIssue({
                        code: "custom",
                        path: ["semantic_graph", "root_artifact_sha256"],
                        message: "Semantic graph must commit the containing root artifact",
                    });
                applicationNodeIds = new Set();
                examined = 0;
                _h.label = 1;
            case 1:
                _h.trys.push([1, , 14, 15]);
                _i = 0, _a = result.graph.nodes;
                _h.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                node = _a[_i];
                applicationNodeIds.add(node.node_id);
                if (!(++examined === 4096)) return [3 /*break*/, 4];
                examined = 0;
                return [4 /*yield*/];
            case 3:
                _h.sent();
                _h.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5:
                _b = 0, _c = result.semantic_graph.nodes.entries();
                _h.label = 6;
            case 6:
                if (!(_b < _c.length)) return [3 /*break*/, 13];
                _d = _c[_b], nodeIndex = _d[0], node = _d[1];
                if (!(++examined === 4096)) return [3 /*break*/, 8];
                examined = 0;
                return [4 /*yield*/];
            case 7:
                _h.sent();
                _h.label = 8;
            case 8:
                _e = 0, _f = node.application_node_ids.entries();
                _h.label = 9;
            case 9:
                if (!(_e < _f.length)) return [3 /*break*/, 12];
                _g = _f[_e], identifierIndex = _g[0], identifier = _g[1];
                if (!applicationNodeIds.has(identifier))
                    context.addIssue({
                        code: "custom",
                        path: [
                            "semantic_graph",
                            "nodes",
                            nodeIndex,
                            "application_node_ids",
                            identifierIndex,
                        ],
                        message: "Semantic node references an absent application node",
                    });
                if (!(++examined === 4096)) return [3 /*break*/, 11];
                examined = 0;
                return [4 /*yield*/];
            case 10:
                _h.sent();
                _h.label = 11;
            case 11:
                _e++;
                return [3 /*break*/, 9];
            case 12:
                _b++;
                return [3 /*break*/, 6];
            case 13: return [3 /*break*/, 15];
            case 14:
                applicationNodeIds.clear();
                return [7 /*endfinally*/];
            case 15: return [2 /*return*/];
        }
    });
}
/** JavaScript application analysis with an authenticated semantic companion. */
exports.javascriptApplicationAnalysisResultSchema = applicationAnalysisResultShape.superRefine(function (result, context) {
    var steps = checkApplicationBindingsSteps(result, context);
    while (!steps.next().done) {
        // Public/imported results still receive complete synchronous validation.
    }
});
var ownedAnalysisResultShape = applicationAnalysisResultShape.extend({
    graph: zod_1.z.custom(javascriptApplicationGraph_js_1.isValidatedImmutableJavaScriptApplicationGraph),
    semantic_graph: zod_1.z.custom(javascriptSemanticGraph_js_1.isValidatedImmutableJavaScriptSemanticGraph),
});
/** Reuse exact owned graphs while validating metadata and cross-graph bindings. */
function parseOwnedJavaScriptApplicationAnalysisSteps(input) {
    var prepared, issues;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                prepared = ownedAnalysisResultShape.safeParse(input);
                if (!prepared.success)
                    return [2 /*return*/, exports.javascriptApplicationAnalysisResultSchema.parse(input)];
                issues = [];
                return [5 /*yield**/, __values(checkApplicationBindingsSteps(prepared.data, {
                        addIssue: function (issue) {
                            issues.push(issue);
                        },
                    }))];
            case 1:
                _a.sent();
                if (issues.length > 0)
                    throw new zod_1.z.ZodError(issues);
                return [2 /*return*/, prepared.data];
        }
    });
}
