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
exports.sqliteDatabaseCapability = void 0;
var semver_1 = require("semver");
var toolContracts_js_1 = require("../../contracts/toolContracts.js");
var sqliteDatabase_js_1 = require("../../domain/sqlite/sqliteDatabase.js");
var SQLITE_RUNTIME_REQUIREMENT = "SQLite inspection requires Node.js 24.x >=24.15 or 26+ with the native DatabaseSync.limits API. Other REA features retain their published runtime requirements. The inspection worker verifies the API before querying the snapshot.";
/** Discover inspection readiness without opening a database or starting a worker. */
var sqliteDatabaseCapability = function (nodeVersion) {
    var contract = (0, toolContracts_js_1.toolContract)("inspect_sqlite_database");
    var facts = {
        operation: contract.name,
        provider: sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY,
        effects: {
            mutatesArtifact: contract.effects.mutatesTarget,
            launchesProcess: contract.effects.launchesProcess,
            mayShowUi: contract.effects.changesUiState,
            mayAccessNetwork: contract.effects.accessesNetwork,
            mayWriteFilesystem: contract.effects.writesFilesystem,
            changesPermissions: false,
            requiresRoot: false,
        },
        limitations: [SQLITE_RUNTIME_REQUIREMENT],
    };
    return (0, semver_1.satisfies)(nodeVersion, "^24.15.0 || >=26.0.0")
        ? __assign(__assign({}, facts), { available: true, reason: null }) : __assign(__assign({}, facts), { available: false, reason: SQLITE_RUNTIME_REQUIREMENT, availabilityCode: "unsupported_version" });
};
exports.sqliteDatabaseCapability = sqliteDatabaseCapability;
