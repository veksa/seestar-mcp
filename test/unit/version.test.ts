import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { describe, expect, it } from "vitest";

const run = promisify(execFile);
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const { version } = JSON.parse(readFileSync(resolve(projectRoot, "package.json"), "utf8"));

describe("--version", () => {
	it.each(["src/index.ts", "src/astro.ts"])("of %s is the package's", async (program) => {
		const { stdout } = await run(process.execPath, ["--import", "tsx", program, "--version"], {
			cwd: projectRoot,
		});

		expect(stdout.trim()).toBe(version);
	});
});
