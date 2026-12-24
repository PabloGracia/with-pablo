import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const OPS = join(import.meta.dir, "..", "ops");
const read = (file: string) => readFileSync(join(OPS, file), "utf8");

function run(command: string[], env: Record<string, string> = {}) {
  const result = Bun.spawnSync(command, { env: { ...process.env, ...env } });
  return { code: result.exitCode, out: result.stdout.toString().trim() };
}

test.each(["deploy.sh", "install.sh", "with-pablo-admin"])(
  "%s is valid bash",
  (file) => {
    expect(run(["bash", "-n", join(OPS, file)]).code).toBe(0);
  }
);

test("deploy.sh takes the server's lock before it touches the checkout", () => {
  const script = read("deploy.sh");
  const lock = script.indexOf("flock --nonblock 9");
  expect(script).toContain("LOCK=/srv/deploy.lock\n");
  expect(lock).toBeGreaterThan(-1);
  expect(script.indexOf("git fetch")).toBeGreaterThan(lock);
});

test("deploy.sh finds the Bun version in package.json", () => {
  const packageJson = join(OPS, "..", "package.json");
  const pattern = /WANTED=\$\(sed -nE '([^']+)'/.exec(read("deploy.sh"))?.[1];
  const { packageManager } = JSON.parse(readFileSync(packageJson, "utf8"));
  expect(`bun@${run(["sed", "-nE", pattern!, packageJson]).out}`).toBe(
    packageManager
  );
});

describe("with-pablo-admin", () => {
  const admin = (...args: string[]) =>
    run(["bash", join(OPS, "with-pablo-admin"), ...args], { ADMIN_TEST: "1" });
  const deploys = (ref: string) =>
    `[test] sudo -u with-pablo -- /srv/with-pablo/deploy.sh ${ref}`;

  test("deploys main, or a commit", () => {
    expect(admin("deploy")).toEqual({ code: 0, out: deploys("origin/main") });
    expect(admin("deploy", "836ba3a").out).toBe(deploys("836ba3a"));
  });

  test.each([
    [["deploy", "some-branch"]],
    [["deploy", "--help"]],
    [["deploy", "836ba3a; id"]],
    [["deploy", "836ba3a", "extra"]],
    [["restart"]],
  ])("refuses %j", (args) => {
    const { code, out } = admin(...args);
    expect(code).not.toBe(0);
    expect(out).toBe("");
  });
});
