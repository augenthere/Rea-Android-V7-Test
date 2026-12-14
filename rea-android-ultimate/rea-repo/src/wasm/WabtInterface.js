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
exports.parseWabtInterface = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var wasmInterface_js_1 = require("../domain/wasm/wasmInterface.js");
var WasmInterfaceBudget_js_1 = require("./WasmInterfaceBudget.js");
var WabtString_js_1 = require("./WabtString.js");
/** Split direct WAT children only; function instruction bodies are never materialized. */
var parts = function (form) {
    var _a, _b;
    var budget = new WasmInterfaceBudget_js_1.WasmInterfaceBudget();
    var items = [];
    var i = 1;
    while (i < form.length - 1) {
        if (/\s/u.test((_a = form[i]) !== null && _a !== void 0 ? _a : "")) {
            i++;
            continue;
        }
        if (form.startsWith("(;", i)) {
            var depth = 1;
            i += 2;
            while (i < form.length && depth > 0) {
                if (form.startsWith("(;", i)) {
                    depth++;
                    i += 2;
                }
                else if (form.startsWith(";)", i)) {
                    depth--;
                    i += 2;
                }
                else
                    i++;
            }
            continue;
        }
        if (form.startsWith(";;", i)) {
            var end = form.indexOf("\n", i);
            i = end < 0 ? form.length : end + 1;
            continue;
        }
        var start = i;
        if (form[i] === '"') {
            i = (0, WabtString_js_1.watString)(form, i + 1).end;
        }
        else if (form[i] === "(") {
            var depth = 1;
            i++;
            while (i < form.length && depth > 0) {
                if (form[i] === '"')
                    i = (0, WabtString_js_1.watString)(form, i + 1).end;
                else {
                    if (form[i] === "(")
                        depth++;
                    else if (form[i] === ")")
                        depth--;
                    i++;
                }
            }
        }
        else {
            while (i < form.length && !/[\s()]/u.test((_b = form[i]) !== null && _b !== void 0 ? _b : ""))
                i++;
            var atom = form.slice(start, i);
            if (items[0] === "func" && items.length > 1 && !atom.startsWith("$"))
                break;
        }
        if (i <= start)
            throw new Error("Malformed WABT form");
        budget.reserve(64 + (i - start) * 2);
        items.push(form.slice(start, i));
    }
    return items;
};
var head = function (form) { return parts(form)[0]; };
var admittedValues = new Set([
    "i32",
    "i64",
    "f32",
    "f64",
    "v128",
    "funcref",
    "externref",
]);
var isValueType = function (type) {
    return admittedValues.has(type);
};
var values = function (form, category) {
    var result = [];
    for (var _i = 0, _a = parts(form); _i < _a.length; _i++) {
        var item = _a[_i];
        if (!item.startsWith("("))
            continue;
        var group = parts(item);
        if (group[0] !== category)
            continue;
        for (var _b = 0, _c = group.slice(1).filter(function (t) { return !t.startsWith("$"); }); _b < _c.length; _b++) {
            var type = _c[_b];
            if (!isValueType(type))
                return null;
            result.push(type);
        }
    }
    return result;
};
var functionType = function (form, kind) {
    var params = values(form, "param");
    var results = values(form, "result");
    return params === null || results === null ? null : { kind: kind, params: params, results: results };
};
var name = function (text) {
    if ((text === null || text === void 0 ? void 0 : text.startsWith('"')) !== true)
        throw new Error("WABT interface name is missing");
    return new TextDecoder("utf8", { fatal: true, ignoreBOM: true }).decode((0, WabtString_js_1.watString)(text, 1).bytes);
};
var integer = function (text) {
    if (!/^(?:\d+|0x[\da-f]+)$/iu.test(text))
        return null;
    return BigInt(text).toString();
};
/** Resolve index spaces at the producer, not from retained raw WAT in consumers. */
var decodeWabtInterface = function (forms, result) {
    var _a, _b, _c, _d, _e;
    var budget = new WasmInterfaceBudget_js_1.WasmInterfaceBudget();
    var types = [];
    var typeNames = new Map();
    var definitions = new Map();
    var typeSpaceUnknown = forms.some(function (f) { return head(f) === "rec"; });
    for (var _i = 0, forms_1 = forms; _i < forms_1.length; _i++) {
        var form = forms_1[_i];
        var p = parts(form);
        if (p[0] !== "type")
            continue;
        if (((_a = p[1]) === null || _a === void 0 ? void 0 : _a.startsWith("$")) === true)
            typeNames.set(p[1], types.length);
        var body = p.find(function (item) { return item.startsWith("("); });
        budget.reserve(256 + ((_b = body === null || body === void 0 ? void 0 : body.length) !== null && _b !== void 0 ? _b : 0) * 6);
        types.push(body !== undefined && head(body) === "func" && !typeSpaceUnknown
            ? functionType(body, "func")
            : null);
    }
    var signature = function (form) {
        var _a, _b, _c;
        var p = parts(form);
        var kind = p[0];
        if (kind === "func" || kind === "tag") {
            var use = p.find(function (t) { return t.startsWith("(type "); });
            if (use === undefined)
                return functionType(form, kind);
            var reference = parts(use)[1];
            var index = reference === undefined
                ? undefined
                : reference.startsWith("$")
                    ? typeNames.get(reference)
                    : Number(reference);
            var type = index === undefined || typeSpaceUnknown ? undefined : types[index];
            return (type === null || type === void 0 ? void 0 : type.kind) === "func" ? __assign(__assign({}, type), { kind: kind }) : null;
        }
        if (kind === "memory" || kind === "table") {
            var groups = p.slice(1).filter(function (t) { return t.startsWith("("); });
            var pageSize = "65536";
            for (var _i = 0, groups_1 = groups; _i < groups_1.length; _i++) {
                var group = groups_1[_i];
                var declaration = parts(group);
                if (kind !== "memory" ||
                    declaration[0] !== "pagesize" ||
                    declaration.length !== 2)
                    return null;
                var parsedPageSize = integer((_a = declaration[1]) !== null && _a !== void 0 ? _a : "");
                if (parsedPageSize === null)
                    return null;
                pageSize = parsedPageSize;
            }
            var tokens = p
                .slice(1)
                .filter(function (t) { return !t.startsWith("$") && !t.startsWith("("); });
            var address_type = tokens[0] === "i64" ? "i64" : "i32";
            if (tokens[0] === "i64" || tokens[0] === "i32")
                tokens.shift();
            var minimum = integer((_b = tokens.shift()) !== null && _b !== void 0 ? _b : "");
            var possibleMaximum = tokens[0] === undefined ? null : integer(tokens[0]);
            if (possibleMaximum !== null)
                tokens.shift();
            var shared = tokens[0] === "shared";
            if (shared)
                tokens.shift();
            if (minimum === null)
                return null;
            if (kind === "memory")
                return tokens.length === 0
                    ? {
                        kind: kind,
                        page_size: pageSize,
                        address_type: address_type,
                        minimum: minimum,
                        maximum: possibleMaximum,
                        shared: shared,
                    }
                    : null;
            var element = tokens.shift();
            return tokens.length === 0 &&
                element !== undefined &&
                (element === "funcref" || element === "externref")
                ? {
                    kind: kind,
                    address_type: address_type,
                    minimum: minimum,
                    maximum: possibleMaximum,
                    shared: shared,
                    element: element,
                }
                : null;
        }
        if (kind === "global") {
            var declaration = ((_c = p[1]) === null || _c === void 0 ? void 0 : _c.startsWith("$")) === true ? p[2] : p[1];
            var mutable = (declaration === null || declaration === void 0 ? void 0 : declaration.startsWith("(mut ")) === true;
            var value_type = mutable && declaration !== undefined
                ? parts(declaration)[1]
                : declaration;
            return value_type !== undefined && isValueType(value_type)
                ? { kind: kind, value_type: value_type, mutable: mutable }
                : null;
        }
        return null;
    };
    var addDefinition = function (form) {
        var _a, _b, _c;
        var p = parts(form);
        var rawKind = (_a = p[0]) !== null && _a !== void 0 ? _a : "unknown";
        var kind = ["func", "table", "memory", "global", "tag"].includes(rawKind)
            ? rawKind
            : "unknown";
        var space = (_b = definitions.get(kind)) !== null && _b !== void 0 ? _b : [];
        var item = {
            signature: signature(form),
            label: ((_c = p[1]) === null || _c === void 0 ? void 0 : _c.startsWith("$")) === true ? p[1] : undefined,
        };
        budget.reserve(256);
        var index = space.length;
        space.push(item);
        definitions.set(kind, space);
        return { index: index, kind: kind, signature: item.signature };
    };
    for (var _f = 0, forms_2 = forms; _f < forms_2.length; _f++) {
        var form = forms_2[_f];
        var p = parts(form);
        if (p[0] !== "import")
            continue;
        var body = p[3];
        if (body === undefined)
            throw new Error("Incomplete WABT import");
        var observed = addDefinition(body);
        var entry = __assign(__assign({ direction: "import", module: name(p[1]), name: name(p[2]) }, observed), { wat_form: form, issue: observed.signature === null
                ? "Import type is outside admitted core signature semantics"
                : null });
        budget.reserve((0, wasmInterface_js_1.wasmInterfaceEntryRepresentationBytes)(entry));
        result.entries.push(entry);
    }
    for (var _g = 0, forms_3 = forms; _g < forms_3.length; _g++) {
        var form = forms_3[_g];
        var kind = head(form);
        if (kind !== undefined &&
            ["func", "table", "memory", "global", "tag"].includes(kind))
            addDefinition(form);
    }
    var _loop_1 = function (form) {
        var p = parts(form);
        if (p[0] !== "export")
            return "continue";
        var body = p[2];
        if (body === undefined)
            throw new Error("Incomplete WABT export");
        var descriptor = parts(body);
        var rawKind = (_c = descriptor[0]) !== null && _c !== void 0 ? _c : "unknown";
        var kind = ["func", "table", "memory", "global", "tag"].includes(rawKind)
            ? rawKind
            : "unknown";
        var reference = descriptor[1];
        var space = (_d = definitions.get(kind)) !== null && _d !== void 0 ? _d : [];
        var index = reference === undefined
            ? -1
            : reference.startsWith("$")
                ? space.findIndex(function (d) { return d.label === reference; })
                : Number(reference);
        var observed = Number.isSafeInteger(index) && index >= 0 ? space[index] : undefined;
        var entry = {
            direction: "export",
            module: null,
            name: name(p[1]),
            kind: kind,
            index: observed === undefined ? null : index,
            signature: (_e = observed === null || observed === void 0 ? void 0 : observed.signature) !== null && _e !== void 0 ? _e : null,
            wat_form: form,
            issue: (observed === null || observed === void 0 ? void 0 : observed.signature) == null
                ? "Export type/index is outside admitted core signature semantics"
                : null,
        };
        budget.reserve((0, wasmInterface_js_1.wasmInterfaceEntryRepresentationBytes)(entry));
        result.entries.push(entry);
    };
    for (var _h = 0, forms_4 = forms; _h < forms_4.length; _h++) {
        var form = forms_4[_h];
        _loop_1(form);
    }
    // Unsupported signatures leave inventory completeness intact. A missing
    // signature is unknown per entry, not proof that a name is absent.
    return result;
};
/** New typed coverage may be incomplete without discarding existing decoded WAT Evidence. */
var parseWabtInterface = function (forms) {
    var result = { state: "complete", entries: [], issues: [] };
    try {
        return decodeWabtInterface(forms, result);
    }
    catch (cause) {
        if (!(cause instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError))
            throw cause;
        result.state = "partial";
        result.issues.push(cause.message);
        return result;
    }
};
exports.parseWabtInterface = parseWabtInterface;
