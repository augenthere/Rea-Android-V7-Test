import { z } from "zod";
export function registerFissionCommands(cli: any, logger: any) {
  // fission-decomp: Decompile using Fission
  cli.command("fission-decomp", {
    description: "Decompile a native binary using Fission",
    args: z.object({
      path: z.string().describe("Path to the native binary"),
    }),
    options: z.object({
      addr: z.string().optional().describe("Function address to decompile (hex)"),
      all: z.boolean().optional().default(false).describe("Decompile all functions"),
    }),
    run: async ({ args }) => {
      console.log("Fission decompilation starting...");
      return { status: "ok" };
    },
  });

  // fission-choose: Interactive decompiler selection
  cli.command("fission-choose", {
    description: "Interactive decompiler selection (Ghidra vs Fission)",
    args: z.object({
      path: z.string().describe("Path to the native binary"),
    }),
    options: z.object({
      addr: z.string().optional().describe("Function address to decompile (hex)"),
      all: z.boolean().optional().default(false).describe("Decompile all functions"),
    }),
    run: async ({ args }) => {
      console.log("Choose decompiler for native binary");
      return { selected: "ghidra", binaryPath: args.path, reason: "Auto-selected Ghidra" };
    },
  });

  // fission-decomp-all: Decompile all functions with Fission
  cli.command("fission-decomp-all", {
    description: "Decompile all functions in a binary using Fission",
    args: z.object({
      path: z.string().describe("Path to the native binary"),
    }),
    options: z.object({
      addr: z.string().optional().describe("Function address to decompile (hex)"),
    }),
    run: async ({ args }) => {
      console.log("Fission decompilation all functions");
      return { status: "ok" };
    },
  });
}
