import { readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createHash } from "node:crypto";
const root = new URL("../app/learn/class-8/", import.meta.url);
const pinned = JSON.parse(await readFile(new URL("english-pinned-photos.json", root), "utf8"));
const topics = JSON.parse(await readFile(new URL("english-photo-topics.json", root), "utf8"));
const dir = join(process.cwd(), "public", "english-photos");
await mkdir(dir, { recursive: true });
const headers = {
  "User-Agent": "Bujhi/1.0 (https://bujhi.page; educational photo caching)",
  Accept: "image/jpeg,image/png,image/webp,*/*",
};
const plain = (v) =>
  String(v || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const allowedURL = (url) => {
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" &&
      (u.hostname === "upload.wikimedia.org" ||
        (u.hostname === "static.wixstatic.com" &&
          u.pathname.startsWith(
            "/media/05c508_3bd62f64d3924456860c3f98c90ca67b~mv2_d_1824_1459_s_2.jpg/",
          )))
    );
  } catch {
    return false;
  }
};
const cache = new Map();
async function download(photo) {
  if (!allowedURL(photo.url)) return null;
  const hash = createHash("sha256").update(photo.url).digest("hex").slice(0, 20);
  const requested = photo.local?.split("/").pop();
  if (requested && !/^[a-z0-9-]+\.(jpg|png|webp)$/.test(requested)) return null;
  if (cache.has(photo.url)) return cache.get(photo.url);
  const pending = (async () => {
    try {
      let res = await fetch(photo.url, { headers, signal: AbortSignal.timeout(10000) }).catch(
        () => null,
      );
      // Reuse the already deployed fixed asset if the original host temporarily throttles us.
      if (
        (!res || !res.ok) &&
        requested &&
        Object.values(pinned).some((p) => p.url === photo.url && p.local === photo.local)
      )
        res = await fetch("https://www.bujhi.page" + photo.local, {
          headers,
          signal: AbortSignal.timeout(10000),
        }).catch(() => null);
      if (!res) throw Error("Image host unavailable");
      if (!res.ok) throw Error("HTTP " + res.status);
      const bytes = Buffer.from(await res.arrayBuffer());
      const ext =
        bytes[0] === 255 && bytes[1] === 216
          ? "jpg"
          : bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
            ? "png"
            : bytes.subarray(0, 4).toString() === "RIFF" &&
                bytes.subarray(8, 12).toString() === "WEBP"
              ? "webp"
              : "";
      if (!ext || bytes.length < 1000 || bytes.length > 8_000_000)
        throw Error("Invalid or oversized image");
      const filename = requested && requested.endsWith("." + ext) ? requested : hash + "." + ext;
      await writeFile(join(dir, filename), bytes);
      return "/english-photos/" + filename;
    } catch (e) {
      console.warn("[English photo] " + photo.name + ": " + e.message);
      return null;
    }
  })();
  cache.set(photo.url, pending);
  return pending;
}
async function query(params) {
  const common = {
    action: "query",
    format: "json",
    formatversion: "2",
    prop: "imageinfo",
    iiprop: "url|mime|size|extmetadata|metadata",
    iiurlwidth: "960",
    iiextmetadatafilter: "Artist|Credit|LicenseShortName|LicenseUrl|ImageDescription|Categories",
  };
  const res = await fetch(
    "https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({ ...common, ...params }),
    { headers, signal: AbortSignal.timeout(10000) },
  );
  if (!res.ok) throw Error("Commons HTTP " + res.status);
  const data = await res.json();
  return (data.query?.pages || []).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
}
function photoFrom(p, known) {
  const i = p.imageinfo?.[0],
    m = i?.extmetadata || {};
  if (
    !i ||
    !["image/jpeg", "image/png", "image/webp"].includes(i.mime) ||
    i.width < 350 ||
    i.height < 220
  )
    return null;
  const license = plain(m.LicenseShortName?.value),
    credit = plain(m.Artist?.value) || plain(m.Credit?.value);
  if (
    !/^(CC BY(?:-SA)?(?: [0-9.]+)?|CC0(?: [0-9.]+)?|Public domain|PDM)$/i.test(license) ||
    (!credit && /^CC BY/i.test(license))
  )
    return null;
  const name = p.title.replace(/^File:/, ""),
    desc = plain(m.ImageDescription?.value),
    cat = plain(m.Categories?.value);
  if (!known) {
    if (
      /illustration|drawing|diagram|logo|icon|screenshot|poster|painting|AI.generated|rendering|nudity|nude|blood|corpse|injured|weapon|gore|violence|pornograph/i.test(
        name + " " + cat + " " + desc,
      )
    )
      return null;
    if (
      !i.metadata?.some((x) => /^(Make|Model|ExposureTime|FNumber|FocalLength)$/i.test(x.name)) &&
      !/photograph|photos taken|photography|taken with/i.test(desc + " " + cat)
    )
      return null;
  }
  const url = i.thumburl || i.url;
  if (!allowedURL(url) || !i.descriptionurl?.startsWith("https://commons.wikimedia.org/"))
    return null;
  return {
    url,
    page: i.descriptionurl,
    name,
    credit: credit || "See source",
    license,
    licenseUrl: m.LicenseUrl?.value?.startsWith("https://") ? m.LicenseUrl.value : "",
    source: "Wikimedia Commons",
  };
}
const output = {};
// Always try the exact user-selected image and other fixed pictures before discovery.
await Promise.all(
  Object.entries(pinned)
    .filter(([key]) => key.startsWith("english-grammar:"))
    .map(async ([key, photo]) => {
      const local = await download(photo);
      if (local) output[key] = [{ ...photo, local }];
    }),
);
const queue = Object.entries(topics).filter(([key]) => key.startsWith("english-grammar:"));
queue.sort((a, b) => Number(!!b[1].titles.length) - Number(!!a[1].titles.length));
const deadline = Date.now() + 100_000;
let visited = 0;
async function worker() {
  while (queue.length && Date.now() < deadline) {
    const [key, topic] = queue.shift();
    visited++;
    try {
      let candidates = [];
      if (topic.titles.length)
        candidates = (await query({ titles: topic.titles.map((t) => "File:" + t).join("|") }))
          .map((p) => photoFrom(p, true))
          .filter(Boolean);
      if (!topic.reviewRequired && candidates.length < 2 && Date.now() < deadline)
        candidates.push(
          ...(
            await query({
              generator: "search",
              gsrnamespace: "6",
              gsrlimit: "12",
              gsrsearch: topic.query + " filetype:bitmap",
            })
          )
            .map((p) => photoFrom(p, false))
            .filter(Boolean),
        );
      const selected = [];
      for (const p of candidates) {
        if (selected.length >= 2 || Date.now() >= deadline) break;
        if (p.page === pinned[key]?.page || selected.some((q) => q.page === p.page)) continue;
        const local = await download(p);
        selected.push(local ? { ...p, local } : p);
      }
      if (selected.length) output[key] = [...(output[key] || []), ...selected];
    } catch (e) {
      console.warn("[English topic] " + key + ": " + e.message);
    }
  }
}
await Promise.all(Array.from({ length: 5 }, worker));
await writeFile(
  new URL("english-cached-photos.json", root),
  JSON.stringify(output, null, 2) + "\n",
);
console.log(
  "[English photo] " +
    Object.keys(output).length +
    " grammar topics cached, " +
    Object.values(output).flat().length +
    " image entries; " +
    visited +
    " topics searched",
);
