"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cdpSnapshotAttributesResolve = exports.cdpSnapshotValueString = exports.cdpSnapshotString = void 0;
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
// DOMSnapshot interns an empty or null string as index -1 instead of a table
// entry. Chrome uses it for element node values and empty attribute values.
var CDP_EMPTY_STRING_INDEX = -1;
/** Resolve a DOMSnapshot name index, which must reference a string entry. */
var cdpSnapshotString = function (strings, index) {
    var integer = (0, CdpCaptureValues_js_1.numberValue)(index);
    if (integer === undefined || !Number.isSafeInteger(integer) || integer < 0)
        return undefined;
    return strings[integer];
};
exports.cdpSnapshotString = cdpSnapshotString;
/** Resolve a DOMSnapshot value index, where -1 is the protocol's empty string. */
var cdpSnapshotValueString = function (strings, index) {
    return (0, CdpCaptureValues_js_1.numberValue)(index) === CDP_EMPTY_STRING_INDEX
        ? ""
        : (0, exports.cdpSnapshotString)(strings, index);
};
exports.cdpSnapshotValueString = cdpSnapshotValueString;
/** Whether flattened name/value attribute indexes all resolve. */
var cdpSnapshotAttributesResolve = function (strings, attributes) {
    return attributes.length % 2 === 0 &&
        attributes.every(function (attribute, offset) {
            return attribute !== undefined &&
                (offset % 2 === 0
                    ? (0, exports.cdpSnapshotString)(strings, attribute)
                    : (0, exports.cdpSnapshotValueString)(strings, attribute)) !== undefined;
        });
};
exports.cdpSnapshotAttributesResolve = cdpSnapshotAttributesResolve;
