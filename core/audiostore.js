// 녹음 보관함(IndexedDB) — 녹음 파일(Blob)을 이 기기 브라우저 안에 보관합니다. 서버로 보내지 않습니다.
// 열쇠: { id, app, pid, item(문제 열쇠), at, kind } · 사용자마다 최근 MAX개만 남기고 오래된 것부터 지웁니다.
(function () {
  const ET = (window.ET = window.ET || {});
  const DB = "et-audio", STORE = "clips", MAX = 60;
  let dbp = null;

  function open() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error("이 브라우저는 녹음 보관을 지원하지 않아요."));
      const req = indexedDB.open(DB, 1);
      req.onupgradeneeded = () => {
        const s = req.result.createObjectStore(STORE, { keyPath: "id" });
        s.createIndex("owner", ["app", "pid"]);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbp;
  }
  const tx = async (mode) => (await open()).transaction(STORE, mode).objectStore(STORE);
  const done = (req) => new Promise((resolve, reject) => { req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); });

  async function list(app, pid) {
    const s = await tx("readonly");
    const all = await done(s.index("owner").getAll([app, pid]));
    return all.sort((a, b) => a.at.localeCompare(b.at));
  }
  async function save(app, pid, clip) {
    const rec = Object.assign({ id: Math.random().toString(36).slice(2) + Date.now().toString(36), app, pid, at: new Date().toISOString() }, clip);
    const s = await tx("readwrite");
    await done(s.put(rec));
    const mine = await list(app, pid);
    if (mine.length > MAX) {
      const s2 = await tx("readwrite");
      mine.slice(0, mine.length - MAX).forEach((c) => s2.delete(c.id));
    }
    return rec.id;
  }
  async function get(id) { return done((await tx("readonly")).get(id)); }
  // 같은 문제의 지난 녹음(지금 것 빼고 가장 최근)
  async function previous(app, pid, item, exceptId) {
    const mine = await list(app, pid);
    return mine.filter((c) => c.item === item && c.id !== exceptId && c.kind !== "shadow").pop() || null;
  }
  async function removeOwner(app, pid) {
    const mine = await list(app, pid);
    const s = await tx("readwrite");
    mine.forEach((c) => s.delete(c.id));
  }

  ET.audioStore = { save, get, list, previous, removeOwner, MAX };
})();
