"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SemanticDependencyProofs = void 0;
/**
 * Identity layout belongs to the indexed state, not to a query or its effects.
 * Every proof has the same height. Union shares unchanged branches, so aliases
 * add a path rather than copying their dependency's transitive membership set.
 */
var SemanticDependencyProofs = /** @class */ (function () {
    function SemanticDependencyProofs(bindings) {
        this.indices = new Map();
        this.singletons = new Map();
        for (var _i = 0, bindings_1 = bindings; _i < bindings_1.length; _i++) {
            var binding = bindings_1[_i];
            this.indices.set(binding, this.indices.size);
        }
        this.height = Math.ceil(Math.log2(Math.max(1, this.indices.size)));
    }
    SemanticDependencyProofs.prototype.binding = function (binding) {
        var prior = this.singletons.get(binding);
        if (prior !== undefined)
            return prior;
        var index = this.index(binding);
        var proof = true;
        for (var bit = 0; bit < this.height; bit++) {
            var one = Math.floor(index / Math.pow(2, bit)) % 2 === 1;
            proof = Object.freeze({
                zero: one ? undefined : proof,
                one: one ? proof : undefined,
            });
        }
        this.singletons.set(binding, proof);
        return proof;
    };
    SemanticDependencyProofs.prototype.union = function (first, second) {
        if (first === second || second === undefined)
            return first;
        if (first === undefined)
            return second;
        if (first === true || second === true)
            return true;
        var zero = this.union(first.zero, second.zero);
        var one = this.union(first.one, second.one);
        if (zero === first.zero && one === first.one)
            return first;
        if (zero === second.zero && one === second.one)
            return second;
        return Object.freeze({ zero: zero, one: one });
    };
    SemanticDependencyProofs.prototype.intersects = function (proof, active) {
        for (var _i = 0, _a = active.keys(); _i < _a.length; _i++) {
            var binding = _a[_i];
            if (this.has(proof, binding))
                return true;
        }
        return false;
    };
    SemanticDependencyProofs.prototype.has = function (proof, binding) {
        var index = this.index(binding);
        for (var bit = this.height - 1; bit >= 0; bit--) {
            if (proof === undefined)
                return false;
            if (proof === true)
                return true;
            proof = Math.floor(index / Math.pow(2, bit)) % 2 === 1 ? proof.one : proof.zero;
        }
        return proof === true;
    };
    SemanticDependencyProofs.prototype.index = function (binding) {
        var index = this.indices.get(binding);
        if (index === undefined)
            throw new TypeError("Unindexed semantic dependency: ".concat(binding));
        return index;
    };
    return SemanticDependencyProofs;
}());
exports.SemanticDependencyProofs = SemanticDependencyProofs;
