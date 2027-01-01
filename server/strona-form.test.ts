/**
 * The website-offer form ("strona", /strony-internetowe-dobre-miasto) must work for
 * someone who has no website yet: no address required, phone optional.
 * Runs contact.php with PHP's built-in server when PHP is installed.
 */
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const root = path.resolve(__dirname, "..");
const hasPhp = spawnSync("php", ["-v"]).status === 0;

describe("strona form wiring", () => {
  it("is posted by StronaForm and accepted by contact.php", () => {
    expect(fs.readFileSync(path.join(root, "client/public/contact.php"), "utf8")).toContain("'strona'");
    expect(fs.readFileSync(path.join(root, "client/src/lib/submitForm.ts"), "utf8")).toContain('form: "strona"');
    const form = fs.readFileSync(path.join(root, "client/src/components/service/StronaForm.tsx"), "utf8");
    expect(form).not.toContain("siteUrl");
    expect(form).toContain('form: "strona"');
  });
});

describe.skipIf(!hasPhp)("contact.php strona endpoint", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "strona-php-"));
  const www = path.join(tmp, "www");
  const mailLog = path.join(tmp, "mail.txt");
  const port = 19000 + Math.floor(Math.random() * 1000);
  let server: ChildProcess;

  beforeAll(async () => {
    fs.mkdirSync(www);
    fs.copyFileSync(path.join(root, "client/public/contact.php"), path.join(www, "contact.php"));
    const sendmail = path.join(tmp, "sendmail.sh");
    fs.writeFileSync(sendmail, `#!/bin/sh\ncat >> "${mailLog}"\n`, { mode: 0o755 });
    server = spawn("php", ["-d", `sendmail_path=${sendmail}`, "-d", `sys_temp_dir=${tmp}`, "-S", `127.0.0.1:${port}`], { cwd: www, stdio: "ignore" });
    for (let i = 0; i < 50; i++) {
      try {
        await fetch(`http://127.0.0.1:${port}/contact.php`);
        return;
      } catch {
        await new Promise((r) => setTimeout(r, 100));
      }
    }
  });

  afterAll(() => {
    server?.kill();
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  const post = async (body: unknown) => {
    const res = await fetch(`http://127.0.0.1:${port}/contact.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return { status: res.status, data: (await res.json()) as any };
  };

  it("accepts a lead without a website address and mails it with the phone number", async () => {
    const r = await post({ form: "strona", name: "Ola", email: "ola@example.com", phone: "600 100 200", message: "Zakład fryzjerski", consent: true });
    expect(r.status).toBe(200);
    expect(r.data.success).toBe(true);
    const mail = fs.readFileSync(mailLog, "utf8");
    expect(mail).toContain("strona internetowa");
    expect(mail).toContain("Telefon: 600 100 200");
    expect(mail).toContain("Obecna strona: brak");
  });

  it("rejects a missing consent and a malformed phone number", async () => {
    expect((await post({ form: "strona", name: "Ola", email: "ola@example.com" })).status).toBe(422);
    expect((await post({ form: "strona", name: "Ola", email: "ola@example.com", phone: "abc", consent: true })).status).toBe(422);
  });
});
