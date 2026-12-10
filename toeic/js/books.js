// 책 보관함(2026-12-07) — 책 꾸러미(zip: pack.json + audio/*.mp3)를 이 기기의 IndexedDB에 넣고 꺼냅니다.
//  · 꾸러미는 아빠 컴퓨터의 tools/toeic-import.py가 만듭니다(Books/_pack/<책>.zip). 책 내용은 앱 파일·공개 웹에 들어가지 않고
//    가족 기기 안에만 저장됩니다. (나중에 Supabase 잠긴 저장소에서 받는 길도 같은 형식을 씀)
//  · DB "ascend-toeic-books": packs(책 하나 = 글 전체, 열쇠 id) + audio(열쇠 "<책>/audio/t1_07.mp3" → Blob)
(function () {
  const TOEIC = (window.TOEIC = window.TOEIC || {});
  const FORMAT = "ascend-toeic-pack", MAX_VER = 5; // 5판(2026-12-09) = Part 1 문항(사진 img/p1_*.jpg·보기별 음원 구간 cuts), 2판(2026-12-09) = Part 6 지문(sets), 3판 = Part 3·4 세트(음원·시각자료 그림 img/), 4판 = Part 7 세트(책 쪽 그림 img/rc_p*.jpg)
  let dbp = null;

  function db() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error("이 브라우저는 책을 저장할 수 없어요."));
      const r = indexedDB.open("ascend-toeic-books", 1);
      r.onupgradeneeded = () => {
        const d = r.result;
        if (!d.objectStoreNames.contains("packs")) d.createObjectStore("packs", { keyPath: "id" });
        if (!d.objectStoreNames.contains("audio")) d.createObjectStore("audio");
      };
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error || new Error("책 저장소를 열지 못했어요."));
    });
    return dbp;
  }
  async function tx(store, mode, fn) {
    const d = await db();
    return new Promise((resolve, reject) => {
      const t = d.transaction(store, mode);
      let out;
      Promise.resolve(fn(t.objectStore(store))).then((v) => { out = v; });
      t.oncomplete = () => resolve(out);
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error || new Error("저장이 취소됐어요(저장 공간 부족일 수 있어요)."));
    });
  }
  const req = (r) => new Promise((resolve, reject) => { r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); });

  async function list() {
    const all = await tx("packs", "readonly", (s) => req(s.getAll()));
    return all.map(({ items, sets, ...meta }) => meta).sort((a, b) => (a.importedAt < b.importedAt ? -1 : 1));
  }
  const get = (id) => tx("packs", "readonly", (s) => req(s.get(id)));

  async function remove(id) {
    await tx("audio", "readwrite", (s) => s.delete(IDBKeyRange.bound(id + "/", id + "/￿")));
    await tx("packs", "readwrite", (s) => s.delete(id));
  }

  // 꾸러미 zip 넣기. onProgress(지금, 전체)
  async function importZip(file, onProgress) {
    const z = await ET.zip.open(file);
    if (!z.has("pack.json")) throw new Error("책 꾸러미(zip)가 아니에요. Books/_pack/ 안의 .zip 파일을 골라 주세요.");
    let pack;
    try { pack = JSON.parse(await z.text("pack.json")); } catch (e) { throw new Error("꾸러미 글을 읽지 못했어요."); }
    if (!pack || pack.format !== FORMAT || !pack.book || !Array.isArray(pack.items)) throw new Error("Ascend TOEIC 책 꾸러미가 아니에요.");
    if (pack.version > MAX_VER) throw new Error("더 새 판의 꾸러미예요. 앱을 새로 고친 뒤 다시 넣어 주세요.");
    const id = String(pack.book.id);
    if (!/^[a-z0-9_-]{1,20}$/i.test(id)) throw new Error("책 이름표가 올바르지 않아요.");
    // 음원(audio/*.mp3) + Part 3·4 시각자료 그림(img/*.png) + Part 7 책 쪽 그림(img/*.jpg) — 같은 보관함(audio)에 "<책>/<경로>" 열쇠로
    const names = z.names().filter((n) => /^(audio\/[^/]+\.mp3|img\/[^/]+\.(png|jpe?g))$/i.test(n));
    const mime = (n) => (/\.mp3$/i.test(n) ? "audio/mpeg" : /\.png$/i.test(n) ? "image/png" : "image/jpeg");
    await remove(id); // 같은 책을 다시 넣으면 바꿔 끼움(풀이 기록은 문항 열쇠로 남아 그대로)
    let bytes = 0;
    for (let i = 0; i < names.length; i++) {
      const blob = await z.blob(names[i], mime(names[i]));
      bytes += blob.size;
      await tx("audio", "readwrite", (s) => s.put(blob, id + "/" + names[i]));
      if (onProgress) onProgress(i + 1, names.length);
    }
    const meta = {
      id, title: String(pack.book.title || id), short: String(pack.book.short || pack.book.title || id), tests: pack.book.tests, parts: pack.parts || [], made: pack.made || "",
      count: pack.count || {}, audioCount: names.filter((n) => /\.mp3$/i.test(n)).length, audioBytes: bytes, importedAt: new Date().toISOString()
    };
    await tx("packs", "readwrite", (s) => s.put(Object.assign({}, meta, { items: pack.items, sets: Array.isArray(pack.sets) ? pack.sets : [] })));
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); // 브라우저가 함부로 지우지 않게
    return meta;
  }

  // 음원(또는 그림) 하나 → 주소(다 쓰면 URL.revokeObjectURL)
  async function audioUrl(bookId, rel) {
    const blob = await tx("audio", "readonly", (s) => req(s.get(bookId + "/" + rel)));
    return blob ? URL.createObjectURL(blob) : null;
  }

  async function usage() {
    if (!(navigator.storage && navigator.storage.estimate)) return null;
    const e = await navigator.storage.estimate();
    return { used: e.usage || 0, quota: e.quota || 0 };
  }

  TOEIC.books = { list, get, remove, importZip, audioUrl, usage };
})();
