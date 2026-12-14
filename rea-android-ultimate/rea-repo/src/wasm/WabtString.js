"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.watString = void 0;
/** Decode a producer WAT string to frame objdump's raw display text. */
var watString = function (form, start) {
    var end = start;
    while (end < form.length && form[end] !== '"') {
        if (form[end] === "\\")
            end++;
        end++;
    }
    if (end === form.length)
        throw new Error("Incomplete WABT custom-section name.");
    var name = form.slice(start, end);
    // Escapes shrink; literal UTF-8 has the same byte extent as its source.
    var bytes = Buffer.alloc(Buffer.byteLength(name, "utf8"));
    var length = 0;
    for (var index = 0; index < name.length;) {
        if (name[index] !== "\\") {
            var next = name.indexOf("\\", index);
            var end_1 = next < 0 ? name.length : next;
            length += bytes.write(name.slice(index, end_1), length, "utf8");
            index = end_1;
            continue;
        }
        var hex = name.slice(index + 1, index + 3);
        if (/^[\da-f]{2}$/iu.test(hex)) {
            bytes[length++] = Number.parseInt(hex, 16);
            index += 3;
        }
        else {
            var escape_1 = name[index + 1];
            var value = escape_1 === "t"
                ? 9
                : escape_1 === "n"
                    ? 10
                    : escape_1 === "r"
                        ? 13
                        : escape_1 === '"'
                            ? 34
                            : escape_1 === "\\"
                                ? 92
                                : undefined;
            if (value === undefined)
                throw new Error("Unsupported WABT name escape.");
            bytes[length++] = value;
            index += 2;
        }
    }
    return { bytes: bytes.subarray(0, length), end: end + 1 };
};
exports.watString = watString;
