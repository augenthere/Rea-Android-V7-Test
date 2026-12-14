"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.urlDeclaresQueryOrFragment = void 0;
/**
 * True when the URL spells a query or fragment, including an empty one.
 * `URL.search` and `URL.hash` are empty both when that component is absent
 * and when it is present but empty, so href is the spelling that keeps them apart.
 */
var urlDeclaresQueryOrFragment = function (url) {
    return url.href.includes("?") || url.href.includes("#");
};
exports.urlDeclaresQueryOrFragment = urlDeclaresQueryOrFragment;
