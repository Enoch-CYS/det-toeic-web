// 공통 화면 도우미 — DET·토익 앱이 함께 씁니다. (시험 내용은 모릅니다)
(function () {
  const ET = (window.ET = window.ET || {});

  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // 날짜는 이 기기의 날짜 기준 "YYYY-MM-DD" 글자로 다룹니다(자정이 지나면 다음 날).
  function today(d = new Date()) {
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }
  function addDays(dateStr, n) {
    const [y, m, d] = dateStr.split("-").map(Number);
    return today(new Date(y, m - 1, d + n));
  }
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const pct = (ok, n) => (n ? Math.round((ok / n) * 1000) / 10 : 0);
  const sec = (ms) => (ms / 1000).toFixed(1);

  let toastTimer;
  function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // 작은 안내 창(dialog). fields가 있으면 입력값을 돌려주고, 취소하면 null.
  function modal({ title, message = "", fields = [], ok = "확인", cancel = "취소" }) {
    return new Promise((resolve) => {
      const d = document.createElement("dialog");
      d.className = "modal";
      d.innerHTML = `
        <form method="dialog">
          <h2>${esc(title)}</h2>
          ${message ? `<p>${esc(message)}</p>` : ""}
          ${fields
            .map(
              (f, i) => f.type === "choice"
                // 고르기 칸(예: 아바타): 레이블 안에 레이블이 겹치지 않도록 fieldset으로
                ? `<fieldset class="field"><legend>${esc(f.label)}</legend><div class="avatars">${f.options.map((o) => `<label class="av"><input type="radio" name="f${i}" value="${esc(o)}" ${o === f.value ? "checked" : ""}><span>${esc(o)}</span></label>`).join("")}</div></fieldset>`
                : `<label class="field"><span>${esc(f.label)}</span>
                ${f.type === "textarea"
                  ? `<textarea name="f${i}" rows="${f.rows || 10}" ${f.edit ? "" : "readonly"}>${esc(f.value || "")}</textarea>`
                  : `<input name="f${i}" type="${f.type || "text"}" ${f.numeric ? 'inputmode="numeric" pattern="[0-9]*"' : ""}
                  ${f.maxlength ? `maxlength="${f.maxlength}"` : ""} autocomplete="off" value="${esc(f.value || "")}">`}</label>`
            )
            .join("")}
          <div class="row end">
            ${cancel ? `<button type="button" class="btn ghost" data-act="cancel">${esc(cancel)}</button>` : ""}
            <button type="submit" class="btn primary" data-act="ok">${esc(ok)}</button>
          </div>
        </form>`;
      document.body.appendChild(d);
      const done = (val) => { d.close(); d.remove(); resolve(val); };
      d.querySelector("form").addEventListener("submit", (e) => {
        e.preventDefault();
        if (!fields.length) return done(true);
        done(fields.map((f, i) => {
          const el = d.querySelector(f.type === "choice" ? `[name=f${i}]:checked` : `[name=f${i}]`);
          return el ? el.value.trim() : "";
        }));
      });
      const c = d.querySelector('[data-act="cancel"]');
      if (c) c.addEventListener("click", () => done(fields.length ? null : false));
      d.addEventListener("cancel", (e) => { e.preventDefault(); done(fields.length ? null : false); });
      d.showModal();
      const first = d.querySelector("input");
      if (first) first.focus();
    });
  }
  const confirmBox = (title, message, ok = "네") => modal({ title, message, ok });
  async function askPin(message = "관리자 PIN(숫자 4자리)을 넣어 주세요.") {
    const v = await modal({ title: "관리자 확인", message, fields: [{ label: "PIN", type: "password", numeric: true, maxlength: 4 }] });
    return v ? v[0] : null;
  }

  ET.ui = { esc, today, addDays, shuffle, pct, sec, toast, modal, confirmBox, askPin };
})();
