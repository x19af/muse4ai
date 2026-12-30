// واجهة جوال عربية خاصة (طلب عبدالاله، 30 ديسمبر 2026): صفحة واحدة يقدّمها خادم API نفسه من نفس الأصل
// (/mobile) حتى تعمل من آيفون صاحب الجهاز عبر النفق المدمج، دون فتح CORS ودون أي بيانات في الصفحة نفسها:
// كل البيانات تأتي من /v1 بمفتاح API يلصقه المستخدم مرة واحدة ويُحفظ في متصفح جواله فقط (localStorage)،
// ولا يُرسل إلا إلى هذا الخادم (نفس الأصل). قاعدة Origin القائمة (R33) ترفض أي صفحة من موقع آخر وتسمح
// بهذه الصفحة لأن أصلها هو أصل الخادم نفسه، فلا استثناء جديد في الأمان: OPTIONS مرفوض، وCORS مغلق،
// وكل نقطة /v1 ما زالت تطلب مفتاحًا صالحًا. الصفحة ثابتة ومكتفية ذاتيًا: لا خطوط ولا سكربتات خارجية.

export const MOBILE_PATHS = ["/mobile", "/mobile/", "/mobile/manifest.webmanifest", "/mobile/icon.png"] as const;

export function isMobilePath(pathname: string): boolean {
  return (MOBILE_PATHS as readonly string[]).includes(pathname);
}

export const MOBILE_MANIFEST = JSON.stringify({
  name: "Muse4AI — موظفوك من جوالك",
  short_name: "Muse4AI",
  lang: "ar",
  dir: "rtl",
  start_url: "/mobile",
  scope: "/mobile",
  display: "standalone",
  background_color: "#0a1f4d",
  theme_color: "#0a1f4d",
  icons: [{ src: "/mobile/icon.png", sizes: "180x180", type: "image/png", purpose: "any" }],
});

// أيقونة الشاشة الرئيسية: مربع أزرق ملكي بحرف M أبيض (180×180 PNG مضمّنة، بلا ملف خارجي).
export const MOBILE_ICON_PNG = Buffer.from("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", "base64");

export const MOBILE_HTML = String.raw`<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0a1f4d">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Muse4AI">
<link rel="manifest" href="/mobile/manifest.webmanifest">
<link rel="apple-touch-icon" href="/mobile/icon.png">
<link rel="icon" type="image/png" href="/mobile/icon.png">
<title>Muse4AI — موظفوك من جوالك</title>
<style>
  :root{
    --navy:#0a1f4d; --royal:#1a50d7; --royal-2:#2f6bf0; --sky:#e8efff; --ink:#101828;
    --muted:#5b6b8c; --line:#dde5f5; --bg:#f2f5fc; --card:#fff; --ok:#12805c; --ok-bg:#e3f5ec;
    --warn:#9a6206; --warn-bg:#fdf0d5; --bad:#b42318; --bad-bg:#fdecea; --run:#1a50d7; --run-bg:#e8efff;
    --radius:16px; --shadow:0 6px 24px rgba(10,31,77,.10);
  }
  *{box-sizing:border-box; -webkit-tap-highlight-color:transparent}
  html,body{margin:0; padding:0}
  body{font-family:-apple-system,"Segoe UI",Tahoma,Arial,sans-serif; background:var(--bg); color:var(--ink);
    font-size:16px; line-height:1.55; min-height:100dvh}
  button,input,select,textarea{font:inherit}
  button{cursor:pointer}
  .hidden{display:none !important}

  /* ---------- الدخول ---------- */
  .login{min-height:100dvh; display:flex; flex-direction:column; justify-content:center; padding:24px 20px calc(24px + env(safe-area-inset-bottom));
    background:linear-gradient(165deg,#081738 0%,var(--navy) 45%,var(--royal) 130%); color:#fff}
  .login .mark{width:72px;height:72px;border-radius:20px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.35);
    display:grid;place-items:center;font-size:34px;font-weight:800;margin-bottom:18px}
  .login h1{margin:0 0 6px;font-size:28px;line-height:1.3}
  .login p{margin:0 0 22px;color:#c9d8ff;font-size:15px}
  .login label{display:block;font-size:14px;font-weight:600;margin-bottom:8px}
  .login input{width:100%;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.4);
    background:rgba(255,255,255,.10);color:#fff;font-size:16px;direction:ltr;text-align:left}
  .login input::placeholder{color:#9db6ec}
  .login input:focus{outline:2px solid #fff;outline-offset:1px}
  .login .go{width:100%;margin-top:14px;padding:15px;border:0;border-radius:14px;background:#fff;color:var(--navy);
    font-size:17px;font-weight:800}
  .login .go:disabled{opacity:.55}
  .login .hint{margin-top:16px;font-size:13px;color:#9db6ec}
  .login .err{margin-top:14px;background:rgba(180,35,24,.25);border:1px solid rgba(255,160,150,.6);
    border-radius:12px;padding:11px 13px;font-size:14px}
  .sign{margin-top:26px;text-align:center;font-size:13px;color:#9db6ec}
  .sign b{color:#fff}

  /* ---------- الهيكل ---------- */
  header.top{position:sticky;top:0;z-index:20;background:linear-gradient(120deg,var(--navy),var(--royal));
    color:#fff;padding:calc(10px + env(safe-area-inset-top)) 16px 12px;box-shadow:var(--shadow)}
  .top-row{display:flex;align-items:center;gap:10px}
  .top .mark{width:40px;height:40px;flex:none;border-radius:12px;background:rgba(255,255,255,.14);
    border:1px solid rgba(255,255,255,.35);display:grid;place-items:center;font-weight:800;font-size:19px}
  .top h1{margin:0;font-size:18px;line-height:1.25}
  .top .sub{font-size:12.5px;color:#c9d8ff;display:flex;align-items:center;gap:6px}
  .dot{width:9px;height:9px;border-radius:50%;background:#f5b301;flex:none}
  .dot.on{background:#2ee59d}.dot.off{background:#ff7a6e}
  .top .spacer{flex:1}
  .icon-btn{width:42px;height:42px;flex:none;border-radius:12px;border:1px solid rgba(255,255,255,.35);
    background:rgba(255,255,255,.12);color:#fff;display:grid;place-items:center;padding:0}
  .icon-btn svg{width:20px;height:20px}
  .icon-btn:active{background:rgba(255,255,255,.25)}
  main{padding:16px 14px calc(96px + env(safe-area-inset-bottom));max-width:760px;margin:0 auto;width:100%}
  @media (orientation:landscape) and (max-height:500px){ main{padding-top:10px} }

  .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px}
  .stat{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:12px 8px;text-align:center;box-shadow:var(--shadow)}
  .stat .n{font-size:24px;font-weight:800;color:var(--royal);line-height:1.2}
  .stat .t{font-size:12.5px;color:var(--muted)}

  .chips{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 12px;scrollbar-width:none}
  .chips::-webkit-scrollbar{display:none}
  .chip{flex:none;border:1px solid var(--line);background:var(--card);color:var(--muted);border-radius:999px;
    padding:8px 16px;font-size:14px;font-weight:600}
  .chip.sel{background:var(--royal);border-color:var(--royal);color:#fff}

  .card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);
    padding:14px;margin-bottom:12px;width:100%;text-align:start}
  button.card{border:1px solid var(--line);color:inherit}
  button.card:active{border-color:var(--royal-2)}
  .card h3{margin:0;font-size:16px;line-height:1.45;overflow-wrap:anywhere}
  .meta{display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:8px;font-size:13px;color:var(--muted);align-items:center}
  .pill{flex:none;font-size:12px;font-weight:700;border-radius:999px;padding:3px 11px}
  .pill.run{background:var(--run-bg);color:var(--run)}
  .pill.ok{background:var(--ok-bg);color:var(--ok)}
  .pill.warn{background:var(--warn-bg);color:var(--warn)}
  .pill.bad{background:var(--bad-bg);color:var(--bad)}
  .pill.grey{background:#eef1f7;color:var(--muted)}
  .code{font-weight:700;color:var(--navy);direction:ltr;unicode-bidi:isolate}
  .handle{direction:ltr;unicode-bidi:isolate;color:var(--royal);font-weight:600}
  .note{margin-top:8px;font-size:14px;color:var(--muted);overflow-wrap:anywhere}
  .err-text{margin-top:8px;font-size:14px;color:var(--bad);overflow-wrap:anywhere}

  .emp{display:flex;gap:12px;align-items:flex-start}
  .avatar{width:48px;height:48px;flex:none;border-radius:14px;background:linear-gradient(140deg,var(--royal),var(--navy));
    color:#fff;display:grid;place-items:center;font-size:20px;font-weight:800}
  .emp .grow{flex:1;min-width:0}
  .assign{margin-top:12px;width:100%;padding:12px;border-radius:12px;border:0;background:var(--sky);
    color:var(--royal);font-weight:800;font-size:15px}
  .assign:active{background:#d5e2ff}

  .empty{text-align:center;color:var(--muted);padding:44px 20px;font-size:15px}
  .empty .big{font-size:40px;margin-bottom:8px}
  .banner{border-radius:14px;padding:12px 14px;font-size:14px;margin-bottom:14px}
  .banner.bad{background:var(--bad-bg);color:var(--bad);border:1px solid #f5c6c0}
  .banner.warn{background:var(--warn-bg);color:var(--warn);border:1px solid #f0dcb0}
  .loading{text-align:center;color:var(--muted);padding:36px 0;font-size:15px}
  .spin{width:30px;height:30px;margin:0 auto 10px;border-radius:50%;border:3px solid var(--line);
    border-top-color:var(--royal);animation:sp 0.8s linear infinite}
  @keyframes sp{to{transform:rotate(360deg)}}

  /* ---------- نموذج مهمة جديدة ---------- */
  .field{margin-bottom:16px}
  .field label{display:block;font-weight:700;font-size:15px;margin-bottom:8px}
  .field select,.field input[type=text],.field textarea{width:100%;padding:13px 14px;border:1px solid var(--line);
    border-radius:14px;background:var(--card);font-size:16px;color:var(--ink)}
  .field textarea{min-height:130px;resize:vertical;line-height:1.6}
  .field select:focus,.field input:focus,.field textarea:focus{outline:2px solid var(--royal-2);outline-offset:0;border-color:var(--royal-2)}
  .switch-row{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--line);
    border-radius:14px;padding:13px 14px}
  .switch-row .grow{flex:1}
  .switch-row .t{font-weight:700;font-size:15px}
  .switch-row .d{font-size:13px;color:var(--muted)}
  .switch{position:relative;width:52px;height:30px;flex:none}
  .switch input{opacity:0;width:100%;height:100%;margin:0;position:absolute;inset:0;cursor:pointer;z-index:2}
  .switch .track{position:absolute;inset:0;border-radius:999px;background:#cbd6ee;transition:background .15s}
  .switch .track:after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:24px;height:24px;
    border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25);transition:transform .15s}
  .switch input:checked + .track{background:var(--royal)}
  .switch input:checked + .track:after{transform:translateX(-22px)}
  .primary{width:100%;padding:16px;border:0;border-radius:14px;background:linear-gradient(120deg,var(--royal),var(--navy));
    color:#fff;font-size:17px;font-weight:800;box-shadow:var(--shadow)}
  .primary:disabled{opacity:.55}
  .ghost{width:100%;padding:13px;border-radius:14px;border:1px solid var(--line);background:var(--card);
    color:var(--royal);font-weight:700;font-size:15px;margin-top:10px}

  /* ---------- تفاصيل مهمة ---------- */
  .back{display:inline-flex;align-items:center;gap:6px;border:0;background:none;color:var(--royal);
    font-weight:800;font-size:16px;padding:4px 0 14px}
  .back svg{width:20px;height:20px}
  .sec{font-size:14px;font-weight:800;color:var(--navy);margin:18px 0 8px}
  .bubble{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:14px;
    white-space:pre-wrap;overflow-wrap:anywhere;font-size:15px;box-shadow:var(--shadow)}
  .bubble.mine{background:var(--sky);border-color:#c9dbff}
  .file{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--line);
    border-radius:14px;padding:12px 14px;margin-bottom:10px;text-decoration:none;color:inherit;box-shadow:var(--shadow)}
  .file .fi{width:42px;height:42px;flex:none;border-radius:11px;background:var(--sky);color:var(--royal);display:grid;place-items:center}
  .file .fi svg{width:21px;height:21px}
  .file .grow{flex:1;min-width:0}
  .file .fn{font-weight:700;font-size:14.5px;overflow-wrap:anywhere}
  .file .fs{font-size:12.5px;color:var(--muted)}
  .actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
  .act{padding:14px;border-radius:14px;font-weight:800;font-size:15px;border:1px solid var(--line);background:var(--card)}
  .act.danger{color:var(--bad);border-color:#f5c6c0;background:var(--bad-bg)}
  .act.royal{color:#fff;border:0;background:var(--royal)}
  .act:disabled{opacity:.55}
  .reply-box{margin-top:16px}
  .reply-box textarea{width:100%;padding:13px 14px;border:1px solid var(--line);border-radius:14px;
    background:var(--card);font-size:16px;min-height:96px;resize:vertical;line-height:1.6}
  .reply-box textarea:focus{outline:2px solid var(--royal-2);border-color:var(--royal-2)}

  /* ---------- شريط سفلي ---------- */
  nav.tabs{position:fixed;inset-inline:0;bottom:0;z-index:20;background:rgba(255,255,255,.96);
    border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(4,1fr);
    padding:6px 6px calc(6px + env(safe-area-inset-bottom));backdrop-filter:blur(8px)}
  nav.tabs button{border:0;background:none;border-radius:12px;padding:7px 2px 5px;color:var(--muted);
    font-size:12.5px;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:3px}
  nav.tabs button svg{width:23px;height:23px}
  nav.tabs button.sel{color:var(--royal);background:var(--sky)}
  .toast{position:fixed;inset-inline:16px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:30;
    background:var(--navy);color:#fff;border-radius:14px;padding:13px 16px;font-size:15px;font-weight:600;
    box-shadow:var(--shadow);text-align:center}
  footer.sign2{text-align:center;color:var(--muted);font-size:12.5px;padding:18px 0 4px}
</style>
</head>
<body>

<section id="login" class="login hidden">
  <div class="mark">M</div>
  <h1>موظفوك من جوالك</h1>
  <p>الصق مفتاح الدخول الذي أنشأته في Muse4AI على كمبيوترك، وستدخل مرة واحدة فقط؛ يُحفظ المفتاح في هذا الجوال وحده ولا يخرج لغير كمبيوترك.</p>
  <label for="key">مفتاح الدخول</label>
  <input id="key" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="msk_…">
  <div id="login-err" class="err hidden"></div>
  <button id="login-go" class="go" type="button">دخول</button>
  <p class="hint">من الكمبيوتر: الإعدادات ← API والوكيل ← إنشاء مفتاح، واختر صلاحية «الموظفون» لتظهر الحسابات كاملة.</p>
  <div class="sign">تصميم | <b>ABU FHD</b></div>
</section>

<div id="app" class="hidden">
  <header class="top">
    <div class="top-row">
      <div class="mark">M</div>
      <div>
        <h1>Muse4AI</h1>
        <div class="sub"><span id="conn-dot" class="dot"></span><span id="conn-text">جارٍ الاتصال بكمبيوترك…</span></div>
      </div>
      <div class="spacer"></div>
      <button id="refresh" class="icon-btn" type="button" aria-label="تحديث">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>
      </button>
      <button id="logout" class="icon-btn" type="button" aria-label="خروج">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>
      </button>
    </div>
  </header>

  <main>
    <div id="banner"></div>

    <section id="view-tasks">
      <div class="stats">
        <div class="stat"><div class="n" id="st-emp">–</div><div class="t">موظف</div></div>
        <div class="stat"><div class="n" id="st-open">–</div><div class="t">مهمة مفتوحة</div></div>
        <div class="stat"><div class="n" id="st-acc">–</div><div class="t">حساب جاهز</div></div>
      </div>
      <div class="chips" id="task-chips">
        <button class="chip sel" data-f="all" type="button">الكل</button>
        <button class="chip" data-f="open" type="button">جارية</button>
        <button class="chip" data-f="done" type="button">منتهية</button>
        <button class="chip" data-f="failed" type="button">فيها خطأ</button>
      </div>
      <div id="tasks-list"></div>
    </section>

    <section id="view-task" class="hidden"></section>

    <section id="view-employees" class="hidden"><div id="employees-list"></div></section>

    <section id="view-new" class="hidden">
      <div class="field">
        <label for="new-emp">الموظف</label>
        <select id="new-emp"></select>
      </div>
      <div class="field">
        <label for="new-title">عنوان المهمة (اختياري)</label>
        <input id="new-title" type="text" placeholder="مثال: كتابة مقدمة الفيديو">
      </div>
      <div class="field">
        <label for="new-prompt">نص المهمة</label>
        <textarea id="new-prompt" placeholder="اكتب ما تريد من الموظف إنجازه بالتفصيل…"></textarea>
      </div>
      <div class="field switch-row">
        <div class="grow">
          <div class="t">رد تلقائي</div>
          <div class="d">يكمل الموظف الرد على أسئلة Muse بنفسه حتى ينتهي العمل.</div>
        </div>
        <span class="switch"><input id="new-auto" type="checkbox"><span class="track"></span></span>
      </div>
      <button id="new-go" class="primary" type="button">إسناد المهمة</button>
      <div id="new-err"></div>
    </section>

    <section id="view-accounts" class="hidden"><div id="accounts-list"></div></section>

    <footer class="sign2">تصميم | ABU FHD</footer>
  </main>

  <nav class="tabs" id="tabs">
    <button data-v="tasks" class="sel" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2"/><path d="m3.5 12 1 1 2-2"/><path d="m3.5 18 1 1 2-2"/></svg>
      المهام
    </button>
    <button data-v="employees" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 5.9M17.8 15.3c2 .7 3.3 2.3 3.7 4.7"/></svg>
      الموظفون
    </button>
    <button data-v="new" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>
      مهمة جديدة
    </button>
    <button data-v="accounts" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M5.8 16.4c.7-1.4 1.9-2.1 3.2-2.1s2.5.7 3.2 2.1M15.5 10h3M15.5 13.5h3"/></svg>
      الحسابات
    </button>
  </nav>
</div>

<div id="toast" class="toast hidden"></div>

<script>
"use strict";
var KEY_STORE = "muse4ai-mobile-key";
var state = { key: "", view: "tasks", filter: "all", employees: [], tasks: [], accounts: null,
  accountsDenied: false, status: null, taskCode: null, loading: false };

function $(id){ return document.getElementById(id); }
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function fmtDate(iso){
  if(!iso) return "";
  var d = new Date(iso); if(isNaN(d)) return "";
  try{ return new Intl.DateTimeFormat("ar-SA",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}).format(d); }
  catch(e){ return d.toLocaleString(); }
}
function fmtBytes(n){
  if(typeof n !== "number") return "";
  if(n < 1024) return n + " بايت";
  if(n < 1048576) return (n/1024).toFixed(1) + " كيلوبايت";
  return (n/1048576).toFixed(1) + " ميغابايت";
}
var TASK_AR = { queued:"بانتظار دورها", running:"جارية الآن", waiting_account:"بانتظار حساب",
  done:"منتهية", failed:"فيها خطأ", cancelled:"ملغاة" };
var TASK_PILL = { queued:"warn", running:"run", waiting_account:"warn", done:"ok", failed:"bad", cancelled:"grey" };
var EMP_PILL = { idle:"ok", working:"run", syncing:"warn", swapping:"warn", needs_account:"bad" };
var ACC_AR = { ready:"جاهز", busy:"مشغول", waiting:"بانتظار", needs_user:"يحتاج تدخّلك", paused:"موقوف" };
var ACC_PILL = { ready:"ok", busy:"run", waiting:"warn", needs_user:"bad", paused:"grey" };

function toast(msg){
  var t = $("toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(toast._h); toast._h = setTimeout(function(){ t.classList.add("hidden"); }, 3200);
}
function setConn(on, text){
  $("conn-dot").className = "dot " + (on === true ? "on" : on === false ? "off" : "");
  $("conn-text").textContent = text;
}
function banner(html, kind){
  $("banner").innerHTML = html ? '<div class="banner ' + (kind || "bad") + '">' + html + "</div>" : "";
}
function errText(status, body){
  if(status === 401) return "المفتاح غير صحيح أو أُلغي. سجّل الخروج والصق مفتاحًا جديدًا من الكمبيوتر.";
  if(status === 403) return "هذا المفتاح لا يملك الصلاحية اللازمة لهذا القسم.";
  if(status === 429) return "طلبات كثيرة في وقت قصير؛ انتظر قليلًا ثم حدّث.";
  if(body && body.detail) return body.detail;
  return "تعذّر إتمام الطلب (رمز " + status + ").";
}

function api(method, path, body, extraHeaders){
  var headers = { "Authorization": "Bearer " + state.key, "Accept-Language": "ar" };
  if(body !== undefined) headers["Content-Type"] = "application/json";
  if(extraHeaders) for(var k in extraHeaders) headers[k] = extraHeaders[k];
  return fetch(path, { method: method, headers: headers,
      body: body === undefined ? undefined : JSON.stringify(body), cache: "no-store" })
    .then(function(r){
      return r.text().then(function(txt){
        var data = null; try{ data = txt ? JSON.parse(txt) : null; }catch(e){}
        if(!r.ok){ var e = new Error(errText(r.status, data)); e.status = r.status; throw e; }
        return data;
      });
    }, function(){ var e = new Error("لا اتصال بكمبيوترك. تأكد أن البرنامج والنفق يعملان على اللابتوب ثم حدّث."); e.status = 0; throw e; });
}

/* ---------------- العرض ---------------- */
function show(view){
  state.view = view;
  ["tasks","task","employees","new","accounts"].forEach(function(v){
    $("view-" + v).classList.toggle("hidden", v !== view);
  });
  var tabs = $("tabs").children;
  for(var i = 0; i < tabs.length; i++)
    tabs[i].classList.toggle("sel", tabs[i].getAttribute("data-v") === view ||
      (view === "task" && tabs[i].getAttribute("data-v") === "tasks"));
  window.scrollTo(0, 0);
}
function loading(el){ el.innerHTML = '<div class="loading"><div class="spin"></div>جارٍ التحميل…</div>'; }
function empty(el, icon, text){
  el.innerHTML = '<div class="empty"><div class="big">' + icon + "</div>" + esc(text) + "</div>";
}

function renderStats(){
  $("st-emp").textContent = state.employees.length;
  var open = state.tasks.filter(function(t){ return ["queued","running","waiting_account"].indexOf(t.status) >= 0; }).length;
  $("st-open").textContent = open;
  $("st-acc").textContent = state.status && state.status.accounts ? state.status.accounts.ready : "–";
}

function taskCard(t){
  var pill = TASK_PILL[t.status] || "grey";
  var label = TASK_AR[t.status] || t.label || t.status;
  var h = '<button class="card" type="button" data-task="' + esc(t.id) + '">';
  h += "<h3>" + esc(t.title || "مهمة بلا عنوان") + "</h3>";
  h += '<div class="meta"><span class="pill ' + pill + '">' + esc(label) + "</span>";
  h += '<span class="code">' + esc(t.id) + "</span>";
  h += "<span>" + esc(t.employee ? t.employee.name : "") + '</span><span class="handle">@' +
       esc(t.employee ? t.employee.handle : "") + "</span>";
  if(t.updated_at) h += "<span>" + esc(fmtDate(t.updated_at)) + "</span>";
  h += "</div>";
  if(t.note) h += '<div class="note">' + esc(t.note) + "</div>";
  if(t.error && t.error.message) h += '<div class="err-text">' + esc(t.error.message) + "</div>";
  return h + "</button>";
}
function renderTasks(){
  var el = $("tasks-list");
  var list = state.tasks.filter(function(t){
    if(state.filter === "open") return ["queued","running","waiting_account"].indexOf(t.status) >= 0;
    if(state.filter === "done") return t.status === "done" || t.status === "cancelled";
    if(state.filter === "failed") return t.status === "failed";
    return true;
  });
  if(!list.length){ empty(el, "🗂️", state.tasks.length ? "لا مهام في هذا التصنيف." : "لا مهام بعد. أنشئ أول مهمة من تبويب «مهمة جديدة»."); return; }
  el.innerHTML = list.map(taskCard).join("");
  bindTasks(el);
}
function bindTasks(root){
  var btns = root.querySelectorAll("[data-task]");
  for(var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function(){
    openTask(this.getAttribute("data-task"));
  });
}

function renderEmployees(){
  var el = $("employees-list");
  if(!state.employees.length){ empty(el, "👥", "لا موظفون بعد. أنشئ موظفك الأول من البرنامج على الكمبيوتر."); return; }
  el.innerHTML = state.employees.map(function(e){
    var pill = EMP_PILL[e.status] || "grey";
    var h = '<div class="card"><div class="emp"><div class="avatar">' + esc((e.name || "؟").trim().charAt(0)) + "</div>";
    h += '<div class="grow"><h3>' + esc(e.name) + '</h3><div class="meta"><span class="pill ' + pill + '">' +
         esc(e.label || e.status) + '</span><span class="handle">@' + esc(e.handle) + "</span></div>";
    if(e.description) h += '<div class="note">' + esc(e.description) + "</div>";
    h += '<div class="meta"><span>مهام مفتوحة: ' + (e.open_tasks || 0) + "</span><span>جارية: " +
         (e.running_tasks || 0) + "</span>";
    if(e.account) h += "<span>الحساب: " + esc(e.account) + "</span>";
    else if(e.has_account === false) h += "<span>بلا حساب مرتبط</span>";
    h += "</div>";
    if(e.current_task) h += '<div class="note">يعمل الآن على: ' + esc(e.current_task.title || e.current_task.id) + "</div>";
    h += '</div></div><button class="assign" type="button" data-assign="' + esc(e.id) + '">إسناد مهمة لهذا الموظف</button></div>';
    return h;
  }).join("");
  var btns = el.querySelectorAll("[data-assign]");
  for(var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function(){
    $("new-emp").value = this.getAttribute("data-assign");
    show("new"); $("new-prompt").focus();
  });
  fillEmployeeSelect();
}
function fillEmployeeSelect(){
  var sel = $("new-emp"), cur = sel.value;
  sel.innerHTML = state.employees.map(function(e){
    return '<option value="' + esc(e.id) + '">' + esc(e.name) + " (@" + esc(e.handle) + ")</option>";
  }).join("") || '<option value="">لا موظفون بعد</option>';
  if(cur) sel.value = cur;
  $("new-go").disabled = !state.employees.length;
}

function renderAccounts(){
  var el = $("accounts-list");
  if(state.accountsDenied){
    el.innerHTML = '<div class="banner warn">قائمة الحسابات تحتاج مفتاحًا بصلاحية «الموظفون». أنشئ مفتاحًا بهذه الصلاحية من الكمبيوتر ثم سجّل الخروج والصقه هنا.</div>';
    return;
  }
  if(!state.accounts){ loading(el); return; }
  if(!state.accounts.length){ empty(el, "🪪", "لا حسابات Muse مضافة بعد على الكمبيوتر."); return; }
  el.innerHTML = state.accounts.map(function(a){
    var pill = ACC_PILL[a.group] || "grey";
    var h = '<div class="card"><h3>' + esc(a.alias || a.id) + "</h3>";
    h += '<div class="meta"><span class="pill ' + pill + '">' + esc(ACC_AR[a.group] || a.state || "") + "</span>";
    if(a.employee) h += "<span>يعمل لـ " + esc(a.employee.name) + '</span><span class="handle">@' + esc(a.employee.handle) + "</span>";
    else h += "<span>غير مرتبط بموظف</span>";
    if(a.available) h += "<span>متاح للربط</span>";
    h += "</div></div>";
    return h;
  }).join("");
}

function fileRow(f){
  var inner = '<span class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/></svg></span>' +
    '<span class="grow"><span class="fn">' + esc(f.name) + '</span><br><span class="fs">' +
    esc(fmtBytes(f.bytes)) + (f.kind ? " · " + esc(f.kind) : "") + "</span></span>";
  if(f.download_url) return '<a class="file" href="' + esc(f.download_url) + '" download>' + inner + "</a>";
  return '<div class="file">' + inner + '<span class="fs">غير متاح للتنزيل</span></div>';
}

function renderTask(t){
  var el = $("view-task");
  var pill = TASK_PILL[t.status] || "grey";
  var h = '<button class="back" id="task-back" type="button">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>رجوع للمهام</button>';
  h += '<div class="card"><h3>' + esc(t.title || "مهمة بلا عنوان") + "</h3>";
  h += '<div class="meta"><span class="pill ' + pill + '">' + esc(TASK_AR[t.status] || t.label || t.status) + "</span>";
  h += '<span class="code">' + esc(t.id) + "</span><span>" + esc(t.employee ? t.employee.name : "") +
       '</span><span class="handle">@' + esc(t.employee ? t.employee.handle : "") + "</span>";
  if(t.created_at) h += "<span>أُنشئت " + esc(fmtDate(t.created_at)) + "</span>";
  if(t.ended_at) h += "<span>انتهت " + esc(fmtDate(t.ended_at)) + "</span>";
  h += "</div>";
  if(t.note) h += '<div class="note">' + esc(t.note) + "</div>";
  if(t.error && t.error.message) h += '<div class="err-text">' + esc(t.error.message) + "</div>";
  h += "</div>";

  var turns = t.turns || [];
  if(!turns.length && t.prompt){
    h += '<div class="sec">نص المهمة</div><div class="bubble mine">' + esc(t.prompt) + "</div>";
  }
  turns.forEach(function(turn, i){
    h += '<div class="sec">' + (i === 0 ? "نص المهمة" : "رسالة متابعة") + "</div>";
    h += '<div class="bubble mine">' + esc(turn.message) + "</div>";
    if(turn.answer && turn.answer.text){
      h += '<div class="sec">النتيجة</div><div class="bubble">' + esc(turn.answer.text) + "</div>";
      if(turn.answer.truncated) h += '<div class="note">النتيجة طويلة وعُرض أولها هنا؛ النص الكامل على الكمبيوتر.</div>';
    } else if(turn.status === "done"){
      h += '<div class="note">انتهت هذه الرسالة بلا نص نتيجة.</div>';
    }
    if(turn.error) h += '<div class="err-text">' + esc(turn.error) + "</div>";
    if(turn.files && turn.files.length){
      h += '<div class="sec">ملفات النتيجة</div>' + turn.files.map(fileRow).join("");
    }
  });
  if(t.result && !turns.length){
    h += '<div class="sec">النتيجة</div><div class="bubble">' + esc(t.result.text) + "</div>";
    if(t.result.files && t.result.files.length) h += '<div class="sec">ملفات النتيجة</div>' + t.result.files.map(fileRow).join("");
  }

  var actions = t.actions || [];
  if(actions.indexOf("reply") >= 0){
    h += '<div class="reply-box"><div class="sec">متابعة مع الموظف</div>' +
      '<textarea id="reply-text" placeholder="اكتب رسالة متابعة لنفس المهمة…"></textarea>' +
      '<button class="primary" id="reply-go" type="button" style="margin-top:10px">إرسال المتابعة</button></div>';
  }
  var btns = "";
  if(actions.indexOf("cancel") >= 0) btns += '<button class="act danger" id="task-cancel" type="button">إلغاء المهمة</button>';
  if(actions.indexOf("rerun") >= 0) btns += '<button class="act royal" id="task-rerun" type="button">إعادة تشغيلها</button>';
  btns += '<button class="act" id="task-reload" type="button">تحديث الحالة</button>';
  h += '<div class="actions">' + btns + "</div>";
  el.innerHTML = h;

  $("task-back").addEventListener("click", function(){ show("tasks"); });
  $("task-reload").addEventListener("click", function(){ openTask(t.id, true); });
  var cancel = $("task-cancel"), rerun = $("task-rerun"), reply = $("reply-go");
  if(cancel) cancel.addEventListener("click", function(){
    if(!confirm("إلغاء هذه المهمة؟")) return;
    cancel.disabled = true;
    api("POST", "/v1/tasks/" + encodeURIComponent(t.id) + "/cancel", {})
      .then(function(r){ toast("أُلغيت المهمة."); renderTask(r.task); refresh(false); })
      .catch(function(e){ cancel.disabled = false; toast(e.message); });
  });
  if(rerun) rerun.addEventListener("click", function(){
    rerun.disabled = true;
    api("POST", "/v1/tasks/" + encodeURIComponent(t.id) + "/rerun", {})
      .then(function(r){ toast("أُعيد تشغيل المهمة."); renderTask(r.task); refresh(false); })
      .catch(function(e){ rerun.disabled = false; toast(e.message); });
  });
  if(reply) reply.addEventListener("click", function(){
    var msg = $("reply-text").value.trim();
    if(!msg){ toast("اكتب نص المتابعة أولًا."); return; }
    reply.disabled = true;
    api("POST", "/v1/tasks/" + encodeURIComponent(t.id) + "/messages", { message: msg })
      .then(function(r){ toast("أُرسلت المتابعة."); renderTask(r.task); refresh(false); })
      .catch(function(e){ reply.disabled = false; toast(e.message); });
  });
}

function openTask(code, keepScroll){
  state.taskCode = code;
  show("task");
  if(!keepScroll) loading($("view-task"));
  api("GET", "/v1/tasks/" + encodeURIComponent(code))
    .then(function(r){ if(state.taskCode === code) renderTask(r.task); })
    .catch(function(e){
      if(state.taskCode !== code) return;
      $("view-task").innerHTML = '<button class="back" id="task-back" type="button">رجوع للمهام</button>' +
        '<div class="banner bad">' + esc(e.message) + "</div>";
      $("task-back").addEventListener("click", function(){ show("tasks"); });
    });
}

/* ---------------- التحميل ---------------- */
function refresh(showLoading){
  if(state.loading) return Promise.resolve();
  state.loading = true;
  if(showLoading && !state.tasks.length) loading($("tasks-list"));
  var jobs = [
    api("GET", "/v1/status").then(function(s){ state.status = s; }),
    api("GET", "/v1/employees").then(function(r){ state.employees = r.employees || []; }),
    api("GET", "/v1/tasks?limit=50").then(function(r){ state.tasks = r.tasks || []; }),
    api("GET", "/v1/accounts").then(function(r){ state.accounts = r.accounts || []; state.accountsDenied = false; },
      function(e){ if(e.status === 403){ state.accountsDenied = true; state.accounts = []; } else throw e; })
  ];
  return Promise.all(jobs).then(function(){
    setConn(true, "متصل بكمبيوترك" + (state.status && state.status.version ? " · الإصدار " + state.status.version : ""));
    banner("");
    renderStats(); renderTasks(); renderEmployees(); renderAccounts();
  }).catch(function(e){
    setConn(false, "لا اتصال بكمبيوترك");
    banner(esc(e.message) + ' <button class="chip" id="banner-retry" type="button" style="margin-inline-start:8px">إعادة المحاولة</button>');
    var b = $("banner-retry");
    if(b) b.addEventListener("click", function(){ refresh(true); });
    if(e.status === 401) logout(false);
  }).then(function(){ state.loading = false; });
}

/* ---------------- الدخول والخروج ---------------- */
function enterApp(){
  $("login").classList.add("hidden");
  $("app").classList.remove("hidden");
  show("tasks");
  refresh(true);
}
function logout(ask){
  if(ask && !confirm("تسجيل الخروج ومسح المفتاح من هذا الجوال؟")) return;
  try{ localStorage.removeItem(KEY_STORE); }catch(e){}
  state.key = ""; state.tasks = []; state.employees = []; state.accounts = null;
  $("app").classList.add("hidden");
  $("login").classList.remove("hidden");
  $("key").value = "";
}
function tryLogin(){
  var key = $("key").value.trim();
  var err = $("login-err"), go = $("login-go");
  err.classList.add("hidden");
  if(!key){ err.textContent = "الصق مفتاح الدخول أولًا."; err.classList.remove("hidden"); return; }
  go.disabled = true; go.textContent = "جارٍ التحقق…";
  state.key = key;
  api("GET", "/v1/status").then(function(s){
    state.status = s;
    try{ localStorage.setItem(KEY_STORE, key); }catch(e){}
    go.disabled = false; go.textContent = "دخول";
    enterApp();
  }).catch(function(e){
    state.key = "";
    go.disabled = false; go.textContent = "دخول";
    err.textContent = e.message; err.classList.remove("hidden");
  });
}

/* ---------------- ربط الأحداث ---------------- */
$("login-go").addEventListener("click", tryLogin);
$("key").addEventListener("keydown", function(e){ if(e.key === "Enter") tryLogin(); });
$("logout").addEventListener("click", function(){ logout(true); });
$("refresh").addEventListener("click", function(){
  if(state.view === "task" && state.taskCode) openTask(state.taskCode, true);
  refresh(false); toast("جارٍ التحديث…");
});
var tabBtns = $("tabs").children;
for(var i = 0; i < tabBtns.length; i++) tabBtns[i].addEventListener("click", function(){
  show(this.getAttribute("data-v"));
});
var chips = $("task-chips").children;
for(var j = 0; j < chips.length; j++) chips[j].addEventListener("click", function(){
  state.filter = this.getAttribute("data-f");
  for(var k = 0; k < chips.length; k++) chips[k].classList.toggle("sel", chips[k] === this);
  renderTasks();
});
$("new-go").addEventListener("click", function(){
  var emp = $("new-emp").value, prompt = $("new-prompt").value.trim(), title = $("new-title").value.trim();
  var err = $("new-err"); err.innerHTML = "";
  if(!emp){ err.innerHTML = '<div class="banner warn" style="margin-top:12px">اختر موظفًا أولًا.</div>'; return; }
  if(!prompt){ err.innerHTML = '<div class="banner warn" style="margin-top:12px">اكتب نص المهمة أولًا.</div>'; return; }
  var body = { employee: emp, prompt: prompt, autonomous: $("new-auto").checked };
  if(title) body.title = title;
  var idem = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "m-" + Date.now() + "-" + Math.random();
  var go = $("new-go"); go.disabled = true; go.textContent = "جارٍ الإسناد…";
  api("POST", "/v1/tasks", body, { "Idempotency-Key": idem }).then(function(r){
    go.disabled = false; go.textContent = "إسناد المهمة";
    $("new-prompt").value = ""; $("new-title").value = "";
    toast("أُسندت المهمة " + r.task.id + " بنجاح.");
    refresh(false).then(function(){ openTask(r.task.id); });
  }).catch(function(e){
    go.disabled = false; go.textContent = "إسناد المهمة";
    err.innerHTML = '<div class="banner bad" style="margin-top:12px">' + esc(e.message) + "</div>";
  });
});
document.addEventListener("visibilitychange", function(){
  if(!document.hidden && state.key && !$("app").classList.contains("hidden")) refresh(false);
});
setInterval(function(){
  if(state.key && !document.hidden && !$("app").classList.contains("hidden")){
    if(state.view === "task" && state.taskCode) openTask(state.taskCode, true);
    else refresh(false);
  }
}, 20000);

/* ---------------- البدء ---------------- */
var saved = "";
try{ saved = localStorage.getItem(KEY_STORE) || ""; }catch(e){}
if(saved){ state.key = saved; enterApp(); }
else $("login").classList.remove("hidden");
</script>
</body>
</html>
`;
