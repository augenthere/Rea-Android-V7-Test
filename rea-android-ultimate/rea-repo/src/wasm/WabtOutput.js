"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseWabtOutput = void 0;
/** WABT prints names with %.*s, so an embedded NUL ends their display. */
var wabtDisplayedName = function (name) {
    return name === null || name === void 0 ? void 0 : name.split("\0", 1)[0];
};
/** Frame WABT's raw custom names using the ordered names from its escaped WAT output. */
var parseWabtOutput = function (text, artifactBytes, customSectionNames, debugModuleNames) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    if (debugModuleNames === void 0) { debugModuleNames = []; }
    var preamble = "\nmodule.wasm:\tfile format wasm 0x1\n" +
        debugModuleNames
            .map(function (name) { return "module name: <".concat(wabtDisplayedName(name), ">\n"); })
            .join("");
    var prefix = "".concat(preamble, "\nSections:\n\n");
    if (!text.startsWith(prefix))
        throw new Error("Unsupported WABT section header format.");
    var offset = prefix.length;
    var customIndex = 0;
    var sections = [];
    while (!text.startsWith("\nSection Details:\n", offset)) {
        var match = /^[ \t]*(\w+) start=0x([\da-f]+) end=0x([\da-f]+) \(size=0x([\da-f]+)\) /u.exec(text.slice(offset));
        if (match === null)
            throw new Error("Unrecognized WABT section row.");
        offset += match[0].length;
        var description = void 0;
        if (match[1] === "Custom") {
            var name_1 = wabtDisplayedName(customSectionNames[customIndex++]);
            if (name_1 === undefined || !text.startsWith("\"".concat(name_1, "\"\n"), offset))
                throw new Error("WABT custom-section header does not match decoded WAT.");
            description = "\"".concat(name_1, "\"");
            offset += description.length + 1;
        }
        else {
            var end = text.indexOf("\n", offset);
            if (end < 0)
                throw new Error("Incomplete WABT section row.");
            description = text.slice(offset, end).trim();
            offset = end + 1;
        }
        var section = {
            kind: (_a = match[1]) !== null && _a !== void 0 ? _a : "",
            start: Number.parseInt((_b = match[2]) !== null && _b !== void 0 ? _b : "", 16),
            end: Number.parseInt((_c = match[3]) !== null && _c !== void 0 ? _c : "", 16),
            bytes: Number.parseInt((_d = match[4]) !== null && _d !== void 0 ? _d : "", 16),
            description: description,
        };
        var sectionHeaderBytes = section.start - ((_f = (_e = sections.at(-1)) === null || _e === void 0 ? void 0 : _e.end) !== null && _f !== void 0 ? _f : 8);
        if (section.end > artifactBytes ||
            section.end - section.start !== section.bytes ||
            sectionHeaderBytes < 2 ||
            sectionHeaderBytes > 6)
            throw new Error("WABT section ranges do not match selected artifact.");
        sections.push(section);
    }
    if (customIndex !== customSectionNames.length)
        throw new Error("WABT custom-section inventory does not match decoded WAT.");
    if (((_h = (_g = sections.at(-1)) === null || _g === void 0 ? void 0 : _g.end) !== null && _h !== void 0 ? _h : 8) !== artifactBytes)
        throw new Error("WABT section output does not cover the selected artifact.");
    var separator = offset + 1;
    return {
        sections: sections,
        headers: text.slice(0, separator),
        details: "".concat(preamble.slice(1), "\n").concat(text.slice(separator)),
    };
};
exports.parseWabtOutput = parseWabtOutput;
