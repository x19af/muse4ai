import { afterEach, describe, expect, it } from "vitest";
import { makeApi, type ApiRig } from "./apiHelpers";
import { makeHarness, seedAccounts, type Harness } from "./helpers";
import { makeStaffHarness, type StaffHarness } from "./staffHarness";

// واجهة الجوال العربية الخاصة (/mobile): صفحة ثابتة من نفس الأصل، بلا بيانات وبلا فتح CORS،
// وكل /v1 ما زال يطلب مفتاحًا. هذه الاختبارات تحرس الحدود الثلاثة معًا.

let h: Harness;
let rig: ApiRig | null = null;
afterEach(async () => {
  await rig?.close();
  rig = null;
  if (h) {
    await h.coord.stop();
    h.close();
  }
});

describe("mobile page (/mobile)", () => {
  it("serves the Arabic RTL page, manifest and icon without a key, with a same-origin CSP and no CORS headers", async () => {
    h = makeHarness();
    rig = await makeApi(h);

    const page = await rig.req("GET", "/mobile");
    expect(page.status).toBe(200);
    expect(page.headers["content-type"]).toContain("text/html");
    expect(page.headers["content-security-policy"]).toContain("connect-src 'self'");
    expect(page.headers["access-control-allow-origin"]).toBeUndefined();
    const html = page.body.toString("utf8");
    expect(html).toContain('lang="ar" dir="rtl"');
    expect(html).toContain("موظفوك من جوالك");
    expect(html).toContain("تصميم | ABU FHD");
    expect(html).toContain('rel="apple-touch-icon"');
    // The key lives only in the phone browser and is sent only to this origin.
    expect(html).toContain("localStorage");
    expect(html).not.toMatch(/https?:\/\/(?!127\.0\.0\.1)/);

    const manifest = await rig.req("GET", "/mobile/manifest.webmanifest");
    expect(manifest.status).toBe(200);
    expect(manifest.json.display).toBe("standalone");
    expect(manifest.json.dir).toBe("rtl");

    const icon = await rig.req("GET", "/mobile/icon.png");
    expect(icon.status).toBe(200);
    expect(icon.headers["content-type"]).toBe("image/png");
    expect(icon.body.subarray(0, 4).toString("hex")).toBe("89504e47");

    const head = await rig.req("HEAD", "/mobile");
    expect(head.status).toBe(200);
    expect(head.body.length).toBe(0);

    const post = await rig.req("POST", "/mobile", { json: {} });
    expect(post.status).toBe(405);
  });

  it("keeps the API locked: no key → 401, cross-site Origin → 403, OPTIONS → 403, same-origin page calls pass with a key", async () => {
    const sh: StaffHarness = makeStaffHarness();
    h = sh;
    await seedAccounts(sh, ["حساب تجريبي"]);
    rig = await makeApi(sh, { deps: { staff: { employees: sh.staff, tasks: sh.tasks } } });
    const staffKey = rig.api.createKey("جوال عبدالاله", "staff").token;

    for (const p of ["/v1/status", "/v1/employees", "/v1/tasks", "/v1/accounts"]) {
      const r = await rig.req("GET", p);
      expect(r.status, p).toBe(401);
      expect(r.headers["access-control-allow-origin"]).toBeUndefined();
    }

    const crossSite = await rig.req("GET", "/v1/tasks", {
      token: rig.gen,
      headers: { origin: "https://evil.example" },
    });
    expect(crossSite.status).toBe(403);

    const options = await rig.req("OPTIONS", "/v1/tasks", {
      headers: { origin: "https://evil.example", "access-control-request-method": "GET" },
    });
    expect(options.status).toBe(403);
    expect(options.headers["access-control-allow-origin"]).toBeUndefined();

    // What the phone page itself sends: same-origin Origin + the owner's key.
    const sameOrigin = await rig.req("GET", "/v1/employees", {
      token: staffKey,
      headers: { origin: rig.base, "accept-language": "ar" },
    });
    expect(sameOrigin.status).toBe(200);
    expect(Array.isArray(sameOrigin.json.employees)).toBe(true);

    // The exact calls the page makes: create an employee, assign a task, list and open it, read accounts.
    const created = await rig.req("POST", "/v1/employees", {
      token: staffKey,
      headers: { origin: rig.base, "accept-language": "ar" },
      json: { name: "منصة جالد ومجلود", handle: "platform" },
    });
    expect(created.status).toBe(201);
    const empId = created.json.employee.id;
    const task = await rig.req("POST", "/v1/tasks", {
      token: staffKey,
      headers: { origin: rig.base, "accept-language": "ar", "idempotency-key": "mobile-test-1" },
      json: { employee: empId, title: "مهمة من الجوال", prompt: "اكتب سطرًا واحدًا" },
    });
    expect(task.status).toBe(201);
    const code = task.json.task.id;
    const list = await rig.req("GET", "/v1/tasks?limit=50", { token: staffKey, headers: { origin: rig.base } });
    expect(list.status).toBe(200);
    expect(list.json.tasks.some((t: { id: string }) => t.id === code)).toBe(true);
    const detail = await rig.req("GET", "/v1/tasks/" + code, { token: staffKey, headers: { origin: rig.base } });
    expect(detail.status).toBe(200);
    expect(detail.json.task.prompt).toBe("اكتب سطرًا واحدًا");
    const accounts = await rig.req("GET", "/v1/accounts", { token: staffKey, headers: { origin: rig.base } });
    expect(accounts.status).toBe(200);
    expect(accounts.json.accounts).toHaveLength(1);
    const cancel = await rig.req("POST", "/v1/tasks/" + code + "/cancel", {
      token: staffKey, headers: { origin: rig.base }, json: {},
    });
    expect(cancel.status).toBe(200);
    expect(cancel.json.task.status).toBe("cancelled");
  });
});
