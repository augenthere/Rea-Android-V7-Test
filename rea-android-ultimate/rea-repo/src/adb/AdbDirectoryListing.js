"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseAdbDirectoryListing = exports.ADB_DIRECTORY_BATCH_SCRIPT = void 0;
var node_buffer_1 = require("node:buffer");
/**
 * List direct children with Android 8 Toybox's batched `find -exec` and
 * `stat -c` support. Names and link targets are NUL-framed; neither is ever
 * inserted into a line-oriented metadata record or command substitution.
 */
exports.ADB_DIRECTORY_BATCH_SCRIPT = String.raw(templateObject_1 || (templateObject_1 = __makeTemplateObject([void 0, void 0], ["metadata=$(stat -c '%A|%U|%G|%s|%y' \"$@\") || exit\nprintf '%s\\n' \"$metadata\" | {\n  while IFS= read -r metadata; do\n    [ \"$#\" -gt 0 ] || exit 1\n    path=$1\n    shift\n    printf '%s\\000%s\\000' \"$metadata\" \"", "\"\n    case \"$metadata\" in\n      l*) readlink -n \"$path\" || exit 1 ;;\n    esac\n    printf '\\000'\n  done\n  [ \"$#\" -eq 0 ]\n}"])), "${path##*/}");
var METADATA = /^([bcdlps-][rwxstST-]{9})\|([^|\n]+)\|([^|\n]+)\|(\d+)\|([^|\n]+)$/u;
var parseEntry = function (metadata, name, linkTarget) {
    var match = METADATA.exec(metadata);
    if (match === null || name === "" || name.includes("/"))
        return null;
    var permissions = match[1];
    var bytes = Number(match[4]);
    if (!Number.isSafeInteger(bytes))
        return null;
    var isSymlink = permissions.startsWith("l");
    if (isSymlink ? linkTarget === "" : linkTarget !== "")
        return null;
    return {
        name: name,
        kind: permissions.startsWith("d")
            ? "directory"
            : isSymlink
                ? "symlink"
                : permissions.startsWith("-")
                    ? "file"
                    : "other",
        permissions: permissions,
        owner: match[2],
        group: match[3],
        bytes: bytes,
        date: match[5],
        link_target: isSymlink ? linkTarget : null,
    };
};
/** Parse metadata/name/target NUL triples from `ADB_DIRECTORY_BATCH_SCRIPT`. */
var parseAdbDirectoryListing = function (stdout) {
    var entries = [];
    var unparsedLines = [];
    var offset = 0;
    while (offset < stdout.length) {
        var metadataEnd = stdout.indexOf(0, offset);
        var nameEnd = metadataEnd < 0 ? -1 : stdout.indexOf(0, metadataEnd + 1);
        var targetEnd = nameEnd < 0 ? -1 : stdout.indexOf(0, nameEnd + 1);
        if (targetEnd < 0) {
            unparsedLines.push(describeUnparsedRecord(stdout.subarray(offset)));
            break;
        }
        var rawRecord = stdout.subarray(offset, targetEnd + 1);
        if (!(0, node_buffer_1.isUtf8)(rawRecord)) {
            unparsedLines.push(describeUnparsedRecord(rawRecord));
        }
        else {
            var entry = parseEntry(stdout.toString("utf8", offset, metadataEnd), stdout.toString("utf8", metadataEnd + 1, nameEnd), stdout.toString("utf8", nameEnd + 1, targetEnd));
            if (entry === null)
                unparsedLines.push(rawRecord.toString("utf8"));
            else
                entries.push(entry);
        }
        offset = targetEnd + 1;
    }
    return { entries: entries, unparsedLines: unparsedLines };
};
exports.parseAdbDirectoryListing = parseAdbDirectoryListing;
var describeUnparsedRecord = function (record) {
    return (0, node_buffer_1.isUtf8)(record)
        ? record.toString("utf8")
        : "Invalid UTF-8 directory record (hex): ".concat(record.toString("hex"));
};
var templateObject_1;
