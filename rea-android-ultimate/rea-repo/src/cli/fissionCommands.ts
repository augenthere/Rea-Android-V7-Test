import { z } from "incur";
import { isFissionAvailable, runFissionDecomp, type FissionResult } from "../fission.js";
import type { CliInstance } from "./types.js";
import type { Logger } from "pino";

function resolveResourceRoot(): string {
  return (
    process.env.FISSION_RESOURCE_ROOT ??
    `${process.env.FISSION_HOME ?? "/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android"}/share/fission`
  );
}

async function decompile(
  path: string,
  addr: string | undefined,
  all: boolean,
  logger: Logger,
): Promise<FissionResult> {
  if (!isFissionAvailable()) {
    return {
      success: false,
      error:
        "Fission is not installed. Run: sh setup-v7.sh fission, or set FISSION_HOME to the extracted fission-aarch64-linux-android directory.",
    };
  }

  const result = await runFissionDecomp({
    binaryPath: path,
    resourceRoot: resolveResourceRoot(),
    ...(addr ? { functionAddress: addr } : {}),
    decompileAll: all,
  });

  if (!result.success) {
    logger.error(result.error ?? "Fission decompilation failed");
  }
  return result;
}

export function registerFissionCommands(cli: CliInstance, logger: Logger): void {
  // fission-decomp: Decompile using Fission
  cli.command("fission-decomp", {
    description: "Decompile a native binary using Fission",
    args: z.object({
      path: z.string().min(1).describe("Path to the native binary"),
    }),
    options: z.object({
      addr: z.string().optional().describe("Function address to decompile (hex)"),
      all: z.boolean().optional().default(false).describe("Decompile all functions"),
      output: z.string().optional().describe("Write Fission stdout to this file"),
    }),
    run: async ({ args, options }) => {
      const result = await decompile(args.path, options.addr, options.all, logger);
      if (result.success && options.output && result.output) {
        const { writeFileSync } = await import("node:fs");
        writeFileSync(options.output, result.output);
      }
      return result;
    },
  });

  // fission-choose: report which decompiler is actually available
  cli.command("fission-choose", {
    description: "Select the decompiler to use (Ghidra vs Fission)",
    args: z.object({
      path: z.string().min(1).describe("Path to the native binary"),
    }),
    options: z.object({
      addr: z.string().optional().describe("Function address to decompile (hex)"),
      all: z.boolean().optional().default(false).describe("Decompile all functions"),
    }),
    run: async ({ args }) => {
      const fissionAvailable = isFissionAvailable();
      return {
        selected: fissionAvailable ? "fission" : "ghidra",
        binaryPath: args.path,
        fissionAvailable,
        reason: fissionAvailable
          ? "Fission binary found at FISSION_HOME"
          : "Fission not installed; falling back to Ghidra",
      };
    },
  });

  // fission-decomp-all: Decompile all functions with Fission
  cli.command("fission-decomp-all", {
    description: "Decompile all functions in a binary using Fission",
    args: z.object({
      path: z.string().min(1).describe("Path to the native binary"),
    }),
    options: z.object({
      addr: z.string().optional().describe("Function address to decompile (hex)"),
      output: z.string().optional().describe("Write Fission stdout to this file"),
    }),
    run: async ({ args, options }) => {
      const result = await decompile(args.path, options.addr, true, logger);
      if (result.success && options.output && result.output) {
        const { writeFileSync } = await import("node:fs");
        writeFileSync(options.output, result.output);
      }
      return result;
    },
  });
}
