"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.configureDetectedClients = exports.failedConfigurationMessage = void 0;
var failedConfigurationMessage = function (result) {
    switch (result.reason) {
        case "target_changed":
            return "The client began reading a different configuration file after the plan was shown, so no change was made. Rerun setup to review the new target.";
        case "target_unavailable":
            return "The client configuration read target could not be established because ".concat(result.failure.path, " could not be inspected: ").concat(result.failure.detail, ". Repair access to that path, then rerun setup.");
        case "path":
            return "Agent configuration path could not be safely verified. Check its permissions and, if it is a symbolic link, verify that the link resolves to a regular file owned by the current user, then rerun setup.";
        case "backup":
            return "Agent configuration could not be backed up, so no change was made. Check file permissions, then rerun setup.";
        case "write":
            return "Agent configuration could not be updated. Check file permissions, then rerun setup.";
        case "rollback":
            return result.backupPath === undefined
                ? "Agent configuration rollback failed at ".concat(result.failure.path, ": ").concat(result.failure.detail, "; the failed first-run file may remain. Remove or repair it before rerunning setup.")
                : "Agent configuration rollback failed at ".concat(result.failure.path, ": ").concat(result.failure.detail, ". Inspect the preserved backup at ").concat(result.backupPath, " and restore the intended configuration, then rerun setup.");
        case "readback":
            return result.backupPath === undefined
                ? "Agent configuration could not be verified. Repair the configuration file, then rerun setup."
                : "Agent configuration could not be verified after writing. The original was restored and its backup at ".concat(result.backupPath, " was retained. Repair the configuration file or restore that backup, then rerun setup.");
    }
};
exports.failedConfigurationMessage = failedConfigurationMessage;
/** Configure every detected agent and report the first failed transaction. */
var configureDetectedClients = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var failure, _i, _a, client, actionId, label, result;
    var _b, _c, _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                _i = 0, _a = options.detectedClients;
                _g.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                client = _a[_i];
                actionId = "configure_client:".concat(client.name);
                label = (_b = client.displayName) !== null && _b !== void 0 ? _b : client.name;
                (_c = options.onProgress) === null || _c === void 0 ? void 0 : _c.call(options, { actionId: actionId, label: label, state: "started" });
                return [4 /*yield*/, options.host.configureClient(client, options.providerEnvironment, options.command)];
            case 2:
                result = _g.sent();
                options.clients[client.name] = result;
                if (result.status === "failed") {
                    failure !== null && failure !== void 0 ? failure : (failure = (0, exports.failedConfigurationMessage)(result));
                    (_d = options.onProgress) === null || _d === void 0 ? void 0 : _d.call(options, {
                        actionId: actionId,
                        label: label,
                        state: "failed",
                        detail: (0, exports.failedConfigurationMessage)(result),
                    });
                }
                else if (result.status === "configured") {
                    options.appliedActions.push("configured_".concat(client.name));
                    (_e = options.onProgress) === null || _e === void 0 ? void 0 : _e.call(options, { actionId: actionId, label: label, state: "completed" });
                }
                else {
                    (_f = options.onProgress) === null || _f === void 0 ? void 0 : _f.call(options, {
                        actionId: actionId,
                        label: label,
                        state: "warning",
                        detail: result.status === "unchanged"
                            ? "Already current"
                            : "Manual configuration required",
                    });
                }
                _g.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, failure];
        }
    });
}); };
exports.configureDetectedClients = configureDetectedClients;
