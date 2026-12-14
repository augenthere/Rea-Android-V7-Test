"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SERVER_START_FAILED = exports.MCP_SHUTDOWN_FAILED = exports.MCP_CONNECTION_START_FAILED = exports.MCP_CONNECTION_LOST = void 0;
exports.MCP_CONNECTION_LOST = "REA lost its MCP client connection. Restart REA from your MCP client.";
exports.MCP_CONNECTION_START_FAILED = "REA could not start its MCP connection. Restart REA from your MCP client; run `rea doctor` if it fails again.";
exports.MCP_SHUTDOWN_FAILED = "REA could not close cleanly. End the REA process before starting it again.";
exports.SERVER_START_FAILED = "REA could not start. Run `rea doctor`, then restart REA from your MCP client.";
