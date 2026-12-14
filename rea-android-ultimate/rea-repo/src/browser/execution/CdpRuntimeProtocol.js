"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runtimeFrameTreeSchema = exports.runtimeListenersSchema = exports.runtimeRequestSchema = exports.runtimeStackSchema = exports.preciseCoverageSchema = exports.runtimeContextSchema = exports.runtimeScriptParsedSchema = void 0;
var zod_1 = require("zod");
var integer = zod_1.z.number().int().min(0);
var contextAuxDataSchema = zod_1.z
    .object({
    frameId: zod_1.z.string().optional(),
    isDefault: zod_1.z.boolean().optional(),
    type: zod_1.z.string().optional(),
})
    .passthrough();
/** Validated producer script metadata; optional declarations remain unknown when absent. */
exports.runtimeScriptParsedSchema = zod_1.z.object({
    scriptId: zod_1.z.string().min(1),
    url: zod_1.z.string(),
    executionContextId: integer,
    startLine: integer,
    startColumn: integer,
    endLine: integer,
    endColumn: integer,
    hash: zod_1.z.string().optional(),
    sourceMapURL: zod_1.z.string().optional(),
    hasSourceURL: zod_1.z.boolean().optional(),
    scriptLanguage: zod_1.z.string().optional(),
    executionContextAuxData: contextAuxDataSchema.optional(),
});
/** Frame ownership is taken from producer context metadata, independently of source URLs. */
exports.runtimeContextSchema = zod_1.z.object({
    context: zod_1.z
        .object({
        id: integer,
        origin: zod_1.z.string().optional(),
        name: zod_1.z.string().optional(),
        uniqueId: zod_1.z.string().optional(),
        auxData: contextAuxDataSchema.optional(),
    })
        .passthrough(),
});
var range = zod_1.z.object({
    startOffset: integer,
    endOffset: integer,
    count: integer,
});
/** CDP precise coverage preserves every nested producer range. */
exports.preciseCoverageSchema = zod_1.z.object({
    timestamp: zod_1.z.number().min(0),
    result: zod_1.z.array(zod_1.z.object({
        scriptId: zod_1.z.string().min(1),
        url: zod_1.z.string(),
        functions: zod_1.z.array(zod_1.z.object({
            functionName: zod_1.z.string(),
            isBlockCoverage: zod_1.z.boolean(),
            ranges: zod_1.z.array(range),
        })),
    })),
});
/** The full reported synchronous and embedded asynchronous stack is retained. */
exports.runtimeStackSchema = zod_1.z.object({
    callFrames: zod_1.z.array(zod_1.z.object({
        scriptId: zod_1.z.string(),
        url: zod_1.z.string(),
        lineNumber: integer,
        columnNumber: integer,
        functionName: zod_1.z.string(),
    })),
    parent: zod_1.z.unknown().optional(),
    parentId: zod_1.z
        .object({ id: zod_1.z.string(), debuggerId: zod_1.z.string().optional() })
        .optional(),
});
/** Request evidence contains metadata and producer initiators; bodies and headers are outside this tool. */
exports.runtimeRequestSchema = zod_1.z.object({
    requestId: zod_1.z.string().min(1),
    frameId: zod_1.z.string().optional(),
    timestamp: zod_1.z.number().min(0),
    request: zod_1.z.object({ url: zod_1.z.string(), method: zod_1.z.string() }),
    initiator: zod_1.z
        .object({
        type: zod_1.z.string(),
        stack: zod_1.z.unknown().optional(),
        url: zod_1.z.string().optional(),
        lineNumber: integer.optional(),
        columnNumber: integer.optional(),
    })
        .passthrough(),
});
/** Native listener descriptors omit live remote handles from portable evidence. */
exports.runtimeListenersSchema = zod_1.z.object({
    listeners: zod_1.z.array(zod_1.z.object({
        type: zod_1.z.string(),
        useCapture: zod_1.z.boolean(),
        passive: zod_1.z.boolean(),
        once: zod_1.z.boolean(),
        scriptId: zod_1.z.string(),
        lineNumber: integer,
        columnNumber: integer,
    })),
});
/** Current main frame identity protects same-URL reloads as well as URL changes. */
exports.runtimeFrameTreeSchema = zod_1.z.object({
    frameTree: zod_1.z.object({
        frame: zod_1.z.object({
            id: zod_1.z.string().min(1),
            url: zod_1.z.string(),
            loaderId: zod_1.z.string().optional(),
        }),
    }),
});
