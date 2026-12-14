"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseWabtWat = void 0;
var WabtInterface_js_1 = require("./WabtInterface.js");
var WabtString_js_1 = require("./WabtString.js");
/** Read only module-name metadata from WABT's preserved name-section payload. */
var moduleNames = function (bytes) {
    var names = [];
    var offset = 0;
    var uint32 = function (end) {
        var value = 0;
        for (var shift = 0; shift <= 28 && offset < end; shift += 7) {
            var byte = bytes[offset++];
            if (byte === undefined)
                break;
            if (shift === 28 && byte > 15)
                break;
            value += (byte & 127) * Math.pow(2, shift);
            if (byte < 128)
                return value;
        }
        throw new Error("Incomplete WABT name-section metadata.");
    };
    while (offset < bytes.length) {
        var type = uint32(bytes.length);
        var size = uint32(bytes.length);
        var end = offset + size;
        if (end > bytes.length)
            throw new Error("Incomplete WABT name-section metadata.");
        if (type === 0 && size !== 0) {
            var length_1 = uint32(end);
            if (offset + length_1 !== end)
                throw new Error("Incomplete WABT module-name metadata.");
            names.push(new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes.subarray(offset, end)));
        }
        offset = end;
    }
    return names;
};
/** Extract exact top-level WABT WAT forms; no raw WASM decoding or import/export name unescaping. */
var parseWabtWat = function (text) {
    if (!/^\(module(?:\s|\))/u.test(text))
        throw new Error("Unsupported WABT WAT module prefix.");
    var forms = [];
    var imports = [];
    var exports = [];
    var customSectionNames = [];
    var debugModuleNames = [];
    var depth = 0;
    var start = 0;
    var quoted = false;
    var commentDepth = 0;
    var lineComment = false;
    var closed = false;
    for (var index = 0; index < text.length; index++) {
        var char = text[index];
        var next = text[index + 1];
        if (lineComment) {
            if (char === "\n")
                lineComment = false;
            continue;
        }
        if (quoted) {
            if (char === "\\")
                index++;
            else if (char === '"')
                quoted = false;
            continue;
        }
        if (commentDepth > 0) {
            if (char === "(" && next === ";") {
                commentDepth++;
                index++;
            }
            else if (char === ";" && next === ")") {
                commentDepth--;
                index++;
            }
            continue;
        }
        if (char === ";" && next === ";") {
            lineComment = true;
            index++;
            continue;
        }
        if (char === "(" && next === ";") {
            commentDepth++;
            index++;
            continue;
        }
        if (char === '"') {
            if (depth === 0)
                throw new Error("Unexpected string outside WABT WAT module.");
            quoted = true;
            continue;
        }
        if (char === "(") {
            if (closed)
                throw new Error("Unexpected second WABT WAT module.");
            depth++;
            if (depth === 2)
                start = index;
        }
        else if (char === ")") {
            if (depth === 2) {
                var form = text.slice(start, index + 1);
                if (/^\((?:type|rec|import|export|func|table|memory|global|tag)\s/u.test(form))
                    forms.push(form);
                if (/^\(import\s/u.test(form))
                    imports.push(form);
                else if (/^\(export\s/u.test(form))
                    exports.push(form);
                else if (/^\(@custom\s/u.test(form)) {
                    var prefix = /^\(@custom\s+"/u.exec(form);
                    if (prefix === null)
                        throw new Error("Unsupported WABT custom-section name.");
                    var nameString = (0, WabtString_js_1.watString)(form, prefix[0].length);
                    // A WASM name is length-delimited UTF-8; leading U+FEFF is name data.
                    var name_1 = new TextDecoder("utf-8", {
                        fatal: true,
                        ignoreBOM: true,
                    }).decode(nameString.bytes);
                    customSectionNames.push(name_1);
                    if (name_1 === "name") {
                        var payloadPrefix = /^\s+"/u.exec(form.slice(nameString.end));
                        if (payloadPrefix === null)
                            throw new Error("Unsupported WABT name-section payload.");
                        var payload = (0, WabtString_js_1.watString)(form, nameString.end + payloadPrefix[0].length);
                        debugModuleNames.push.apply(debugModuleNames, moduleNames(payload.bytes));
                    }
                }
            }
            if (--depth < 0)
                throw new Error("Unbalanced WABT WAT output.");
            if (depth === 0)
                closed = true;
        }
        else if (depth === 0 && char !== undefined && !/\s/u.test(char))
            throw new Error("Unexpected text outside WABT WAT module.");
    }
    if (depth !== 0 || quoted || commentDepth !== 0)
        throw new Error("Incomplete WABT WAT output.");
    return {
        imports: imports,
        exports: exports,
        customSectionNames: customSectionNames,
        debugModuleNames: debugModuleNames,
        interface: (0, WabtInterface_js_1.parseWabtInterface)(forms),
    };
};
exports.parseWabtWat = parseWabtWat;
