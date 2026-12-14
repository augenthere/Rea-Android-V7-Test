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
exports.comparableSides = exports.hasSignatureResolution = exports.signatureIdentity = void 0;
/**
 * The exact signature across builds: raw bytes with type operands resolved to
 * names. Raw bytes name types by build-local rows, so they stand in only when
 * REA could not resolve the operands, or for Evidence recorded before it did.
 * The kind is part of the key: an undecodable blob can hold another
 * signature's resolved preimage, so its raw digest can equal that resolved
 * digest without the two being the same signature.
 */
var signatureIdentity = function (_a) {
    var raw_sha256 = _a.raw_sha256, resolved_sha256 = _a.resolved_sha256;
    return resolved_sha256 === null
        ? "raw:".concat(raw_sha256)
        : "resolved:".concat(resolved_sha256);
};
exports.signatureIdentity = signatureIdentity;
/**
 * The producer attests examination independently of whether it could resolve
 * any operands. A current inventory of only unresolved types is not legacy.
 */
var hasSignatureResolution = function (result) {
    return result.signature_resolution !== null ||
        (result.methods.length === 0 && result.fields.length === 0);
};
exports.hasSignatureResolution = hasSignatureResolution;
var withoutResolution = function (members) {
    return members.map(function (member) { return (__assign(__assign({}, member), { signature: __assign(__assign({}, member.signature), { resolved_sha256: null }) })); });
};
/**
 * Compare raw signatures on both sides when either observation predates
 * resolved digests; a resolved digest never equals a raw one for a signature
 * that names a type, so mixing them would lose pairs a raw comparison finds.
 */
var comparableSides = function (left, right) {
    if ((0, exports.hasSignatureResolution)(left.result) &&
        (0, exports.hasSignatureResolution)(right.result))
        return [left, right];
    var raw = function (side) { return (__assign(__assign({}, side), { result: __assign(__assign({}, side.result), { methods: withoutResolution(side.result.methods), fields: withoutResolution(side.result.fields) }) })); };
    return [raw(left), raw(right)];
};
exports.comparableSides = comparableSides;
