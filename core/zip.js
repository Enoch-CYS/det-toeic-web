// zip 파일 읽기(2026-12-07) — 「책 가져오기」에서 꾸러미(zip)를 브라우저 안에서 풉니다. 외부 라이브러리 없이.
//  · 저장(무압축) 항목은 그대로 잘라 쓰고, 압축(deflate) 항목은 브라우저의 DecompressionStream("deflate-raw")로 풉니다.
//  · 사용: const z = await ET.zip.open(file); z.names(); await z.text("pack.json"); await z.blob("audio/t1_07.mp3", "audio/mpeg")
(function () {
  const ET = (window.ET = window.ET || {});

  async function open(file) {
    const buf = await file.arrayBuffer();
    const dv = new DataView(buf);
    // 끝에서 「중앙 목록 끝」 표시(0x06054b50)를 찾음(뒤에 설명글이 붙을 수 있어 최대 64KB 거슬러 올라감)
    let eocd = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("zip 파일이 아니에요.");
    const count = dv.getUint16(eocd + 10, true);
    let p = dv.getUint32(eocd + 16, true);
    const dec = new TextDecoder("utf-8");
    const entries = {};
    for (let n = 0; n < count; n++) {
      if (dv.getUint32(p, true) !== 0x02014b50) throw new Error("zip 목록이 깨졌어요.");
      const method = dv.getUint16(p + 10, true);
      const csize = dv.getUint32(p + 20, true);
      const nameLen = dv.getUint16(p + 28, true), extraLen = dv.getUint16(p + 30, true), cmtLen = dv.getUint16(p + 32, true);
      const local = dv.getUint32(p + 42, true);
      const name = dec.decode(new Uint8Array(buf, p + 46, nameLen));
      entries[name] = { method, csize, local };
      p += 46 + nameLen + extraLen + cmtLen;
    }
    function bytes(name) {
      const e = entries[name];
      if (!e) return null;
      const lp = e.local;
      const start = lp + 30 + dv.getUint16(lp + 26, true) + dv.getUint16(lp + 28, true);
      return new Uint8Array(buf, start, e.csize);
    }
    async function raw(name) {
      const e = entries[name];
      const b = bytes(name);
      if (!b) return null;
      if (e.method === 0) return b;
      if (e.method !== 8) throw new Error("이 압축 방식은 읽을 수 없어요.");
      if (!("DecompressionStream" in window)) throw new Error("이 브라우저는 압축을 풀 수 없어요. 크롬을 최신으로 바꿔 주세요.");
      const ds = new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      return new Uint8Array(await new Response(ds).arrayBuffer());
    }
    return {
      names: () => Object.keys(entries),
      has: (name) => !!entries[name],
      async text(name) { const r = await raw(name); return r ? dec.decode(r) : null; },
      async blob(name, type) { const r = await raw(name); return r ? new Blob([r], { type: type || "" }) : null; }
    };
  }

  ET.zip = { open };
})();
