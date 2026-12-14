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
exports.JEB_TOOL_CONTRACTS = void 0;
var jebAnalysis_js_1 = require("../../domain/jeb/jebAnalysis.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("../toolEffects.js");
/** JEB-backed inspection served by a caller-supplied running engine client. */
exports.JEB_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_jeb_client" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_jeb_client")), { description: "Inspect the running JEB client serving MCP: engine version, GUI or headless mode, and startup time. Does not open a target. Requires a caller-started JEB client reachable at REA_JEB_MCP_URL (default http://127.0.0.1:8425/mcp); REA never installs or launches JEB.", kind: "jeb-provider", inputSchema: jebAnalysis_js_1.jebInputSchemas.inspect_jeb_client, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(jebAnalysis_js_1.jebResultSchemas.inspect_jeb_client), examples: [{ title: "Check the engine", input: {} }] }),
    __assign(__assign({ name: "open_jeb_project" }, (0, toolEffects_js_1.toolContractMetadata)("open_jeb_project")), { description: "Open or create a JEB project from an artifact file or existing .jdb2 database on the engine host. Returns the project's input-file digests and top-level units. The engine analyzes the target itself; REA does not read the file or execute it. Fails when a project is already open.", kind: "jeb-provider", inputSchema: jebAnalysis_js_1.jebInputSchemas.open_jeb_project, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(jebAnalysis_js_1.jebResultSchemas.open_jeb_project), examples: [
            {
                title: "Open a target for analysis",
                input: { path: "/tmp/Example.apk" },
            },
        ] }),
    __assign(__assign({ name: "list_jeb_units" }, (0, toolEffects_js_1.toolContractMetadata)("list_jeb_units")), { description: "List project units by stable unit path and type, with optional wildcard filter, parent restriction, and pagination. The engine caps pages at 100 units; a full page reports partial coverage because more units may exist. Read-only.", kind: "jeb-provider", inputSchema: jebAnalysis_js_1.jebInputSchemas.list_jeb_units, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(jebAnalysis_js_1.jebResultSchemas.list_jeb_units), examples: [
            {
                title: "List units",
                input: {},
            },
            {
                title: "Find DEX units",
                input: { filter: "*.dex" },
            },
        ] }),
    __assign(__assign({ name: "decompile_jeb_item" }, (0, toolEffects_js_1.toolContractMetadata)("decompile_jeb_item")), { description: "Decompile one type or method to engine pseudo-code using its decompiler (Dalvik, Java, or native). item_address comes from the engine's code item listing; unit_path defaults to the engine's first code unit and stays unknown when omitted. Read-only with respect to the target file.", kind: "jeb-provider", inputSchema: jebAnalysis_js_1.jebInputSchemas.decompile_jeb_item, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(jebAnalysis_js_1.jebResultSchemas.decompile_jeb_item), examples: [
            {
                title: "Decompile a method",
                input: {
                    item_address: "Lcom/example/Main;->onCreate()V",
                    item_kind: "method",
                },
            },
        ] }),
];
