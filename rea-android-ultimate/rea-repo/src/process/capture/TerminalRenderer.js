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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _TerminalRenderer_instances, _TerminalRenderer_terminal, _TerminalRenderer_serializeAddon, _TerminalRenderer_frames, _TerminalRenderer_pending, _TerminalRenderer_capturedBytes, _TerminalRenderer_observedBytes, _TerminalRenderer_observedFrames, _TerminalRenderer_truncated, _TerminalRenderer_unknownSizeFrames, _TerminalRenderer_queue, _TerminalRenderer_capture;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TerminalRenderer = void 0;
var node_module_1 = require("node:module");
var require = (0, node_module_1.createRequire)(import.meta.url);
// SAFETY: both pinned xterm packages publish CommonJS at runtime and matching declarations.
var HeadlessPackage = require("@xterm/headless");
// SAFETY: the addon package is pinned with the compatible headless xterm release.
var SerializePackage = require("@xterm/addon-serialize");
var TRAILING_SPACES = / +$/u;
/**
 * Owns one headless terminal and serializes writes into deterministic frames.
 * Reconstructs bounded terminal states while raw PTY chunks remain authoritative.
 *
 * Rendered frames answer what an operator saw after control-sequence handling;
 * raw frames preserve byte/chunk differences that can render identically.
 * Comparisons retain both because neither representation subsumes the other.
 */
var TerminalRenderer = /** @class */ (function () {
    function TerminalRenderer(options) {
        _TerminalRenderer_instances.add(this);
        this.options = options;
        _TerminalRenderer_terminal.set(this, void 0);
        _TerminalRenderer_serializeAddon.set(this, new SerializePackage.SerializeAddon());
        _TerminalRenderer_frames.set(this, []);
        _TerminalRenderer_pending.set(this, Promise.resolve());
        _TerminalRenderer_capturedBytes.set(this, 0);
        _TerminalRenderer_observedBytes.set(this, 0);
        _TerminalRenderer_observedFrames.set(this, 0);
        _TerminalRenderer_truncated.set(this, false);
        _TerminalRenderer_unknownSizeFrames.set(this, 0);
        __classPrivateFieldSet(this, _TerminalRenderer_terminal, new HeadlessPackage.Terminal({
            allowProposedApi: true,
            cols: options.columns,
            rows: options.rows,
            scrollback: options.scrollback,
        }), "f");
        __classPrivateFieldGet(this, _TerminalRenderer_terminal, "f").loadAddon(__classPrivateFieldGet(this, _TerminalRenderer_serializeAddon, "f"));
    }
    /** Queue one PTY chunk and capture state only after xterm has parsed it. */
    TerminalRenderer.prototype.write = function (data, atMs) {
        var _this = this;
        __classPrivateFieldGet(this, _TerminalRenderer_instances, "m", _TerminalRenderer_queue).call(this, function () {
            return new Promise(function (resolveWrite, rejectWrite) {
                __classPrivateFieldGet(_this, _TerminalRenderer_terminal, "f").write(data, function () {
                    try {
                        __classPrivateFieldGet(_this, _TerminalRenderer_instances, "m", _TerminalRenderer_capture).call(_this, atMs);
                        resolveWrite();
                    }
                    catch (error) {
                        rejectWrite(error);
                    }
                });
            });
        });
    };
    /** Queue a terminal resize after every preceding write. */
    TerminalRenderer.prototype.resize = function (columns, rows, atMs) {
        var _this = this;
        __classPrivateFieldGet(this, _TerminalRenderer_instances, "m", _TerminalRenderer_queue).call(this, function () {
            __classPrivateFieldGet(_this, _TerminalRenderer_terminal, "f").resize(columns, rows);
            __classPrivateFieldGet(_this, _TerminalRenderer_instances, "m", _TerminalRenderer_capture).call(_this, atMs);
        });
    };
    /** Await all queued parsing and return immutable rendered observations. */
    TerminalRenderer.prototype.frames = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _TerminalRenderer_pending, "f")];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, structuredClone(__classPrivateFieldGet(this, _TerminalRenderer_frames, "f"))];
                }
            });
        });
    };
    /** Whether a rendered observation exceeded its independent capture budget. */
    TerminalRenderer.prototype.truncated = function () {
        return __classPrivateFieldGet(this, _TerminalRenderer_truncated, "f");
    };
    /** Budget accounting after awaiting queued writes with frames(). */
    TerminalRenderer.prototype.retention = function () {
        return __assign({ budget_bytes: this.options.maxBytes, observed_bytes: __classPrivateFieldGet(this, _TerminalRenderer_observedBytes, "f"), retained_bytes: __classPrivateFieldGet(this, _TerminalRenderer_capturedBytes, "f"), observed_frames: __classPrivateFieldGet(this, _TerminalRenderer_observedFrames, "f"), retained_frames: __classPrivateFieldGet(this, _TerminalRenderer_frames, "f").length }, (__classPrivateFieldGet(this, _TerminalRenderer_unknownSizeFrames, "f") === 0
            ? {}
            : { unknown_size_frames: __classPrivateFieldGet(this, _TerminalRenderer_unknownSizeFrames, "f") }));
    };
    /** Release addon and terminal resources after all writes settle. */
    TerminalRenderer.prototype.dispose = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: 
                    // frames() owns observation failures; cleanup reports only disposal failures.
                    return [4 /*yield*/, __classPrivateFieldGet(this, _TerminalRenderer_pending, "f").catch(function () { return undefined; })];
                    case 1:
                        // frames() owns observation failures; cleanup reports only disposal failures.
                        _a.sent();
                        // xterm owns and disposes every addon loaded through loadAddon().
                        __classPrivateFieldGet(this, _TerminalRenderer_terminal, "f").dispose();
                        return [2 /*return*/];
                }
            });
        });
    };
    return TerminalRenderer;
}());
exports.TerminalRenderer = TerminalRenderer;
_TerminalRenderer_terminal = new WeakMap(), _TerminalRenderer_serializeAddon = new WeakMap(), _TerminalRenderer_frames = new WeakMap(), _TerminalRenderer_pending = new WeakMap(), _TerminalRenderer_capturedBytes = new WeakMap(), _TerminalRenderer_observedBytes = new WeakMap(), _TerminalRenderer_observedFrames = new WeakMap(), _TerminalRenderer_truncated = new WeakMap(), _TerminalRenderer_unknownSizeFrames = new WeakMap(), _TerminalRenderer_instances = new WeakSet(), _TerminalRenderer_queue = function _TerminalRenderer_queue(operation) {
    __classPrivateFieldSet(this, _TerminalRenderer_pending, __classPrivateFieldGet(this, _TerminalRenderer_pending, "f").then(operation), "f");
    // PTY callbacks can fail before capture completion awaits frames(). Keep
    // the original rejection observable there without an unhandled rejection.
    void __classPrivateFieldGet(this, _TerminalRenderer_pending, "f").catch(function () { return undefined; });
}, _TerminalRenderer_capture = function _TerminalRenderer_capture(atMs) {
    var _a, _b, _c, _d, _e;
    var buffer = __classPrivateFieldGet(this, _TerminalRenderer_terminal, "f").buffer.active;
    var lines = [];
    __classPrivateFieldSet(this, _TerminalRenderer_observedFrames, __classPrivateFieldGet(this, _TerminalRenderer_observedFrames, "f") + 1, "f");
    var remainingBytes = this.options.maxBytes - __classPrivateFieldGet(this, _TerminalRenderer_capturedBytes, "f");
    var bytes = 0;
    for (var row = 0; row < __classPrivateFieldGet(this, _TerminalRenderer_terminal, "f").rows; row += 1) {
        var line = buffer.getLine(buffer.viewportY + row);
        var paddedLine = ((_a = line === null || line === void 0 ? void 0 : line.translateToString(false, 0, __classPrivateFieldGet(this, _TerminalRenderer_terminal, "f").cols)) !== null && _a !== void 0 ? _a : "").padEnd(__classPrivateFieldGet(this, _TerminalRenderer_terminal, "f").cols, " ");
        var trailingSpaceBytes = Buffer.byteLength((_c = (_b = paddedLine.match(TRAILING_SPACES)) === null || _b === void 0 ? void 0 : _b[0]) !== null && _c !== void 0 ? _c : "");
        var normalized = this.options.normalize(paddedLine, Math.min(Number.MAX_SAFE_INTEGER, remainingBytes + trailingSpaceBytes));
        if (normalized.state === "over_budget") {
            __classPrivateFieldSet(this, _TerminalRenderer_unknownSizeFrames, __classPrivateFieldGet(this, _TerminalRenderer_unknownSizeFrames, "f") + 1, "f");
            __classPrivateFieldSet(this, _TerminalRenderer_truncated, true, "f");
            return;
        }
        var normalizedLine = normalized.value.replace(TRAILING_SPACES, "");
        var lineBytes = Buffer.byteLength(normalizedLine);
        if (lineBytes > remainingBytes) {
            __classPrivateFieldSet(this, _TerminalRenderer_unknownSizeFrames, __classPrivateFieldGet(this, _TerminalRenderer_unknownSizeFrames, "f") + 1, "f");
            __classPrivateFieldSet(this, _TerminalRenderer_truncated, true, "f");
            return;
        }
        remainingBytes -= lineBytes;
        bytes += lineBytes;
        // Trailing blank cells carry no information beyond `columns`; dropping
        // them keeps sparse screens from costing a full row per blank line.
        lines.push(normalizedLine);
    }
    var normalizedState = this.options.normalize(__classPrivateFieldGet(this, _TerminalRenderer_serializeAddon, "f").serialize(), remainingBytes);
    if (normalizedState.state === "over_budget") {
        __classPrivateFieldSet(this, _TerminalRenderer_unknownSizeFrames, __classPrivateFieldGet(this, _TerminalRenderer_unknownSizeFrames, "f") + 1, "f");
        __classPrivateFieldSet(this, _TerminalRenderer_truncated, true, "f");
        return;
    }
    bytes += normalizedState.utf8Bytes;
    __classPrivateFieldSet(this, _TerminalRenderer_observedBytes, __classPrivateFieldGet(this, _TerminalRenderer_observedBytes, "f") + bytes, "f");
    __classPrivateFieldSet(this, _TerminalRenderer_capturedBytes, __classPrivateFieldGet(this, _TerminalRenderer_capturedBytes, "f") + bytes, "f");
    var sequence = __classPrivateFieldGet(this, _TerminalRenderer_frames, "f").length;
    __classPrivateFieldGet(this, _TerminalRenderer_frames, "f").push({
        sequence: sequence,
        at_ms: atMs,
        columns: __classPrivateFieldGet(this, _TerminalRenderer_terminal, "f").cols,
        rows: __classPrivateFieldGet(this, _TerminalRenderer_terminal, "f").rows,
        cursor_x: buffer.cursorX,
        cursor_y: buffer.cursorY,
        active_buffer: buffer.type,
        lines: lines,
        serialized_state: normalizedState.value,
    });
    (_e = (_d = this.options).recordEvent) === null || _e === void 0 ? void 0 : _e.call(_d, "rendered_frames", sequence);
};
