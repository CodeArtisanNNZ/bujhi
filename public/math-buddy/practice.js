"use strict";
(() => {
  const en = new URLSearchParams(location.search).get("lang") === "en";
  const tr = (bn, english) => en ? english : bn;
  const lang = en ? 1 : 0;
  const chapterNumber = Math.max(1, Math.min(practiceBank.length, Math.trunc(Number(new URLSearchParams(location.search).get("chapter"))) || 1));
  const bank = practiceBank[chapterNumber - 1];
  const $ = id => document.getElementById(id);
  const select = $("lesson");
  const key = "bujhi-math-practice-v1";
  let completed = {};
  try { const saved = JSON.parse(localStorage.getItem(key) || "{}"); if (saved && typeof saved === "object" && !Array.isArray(saved)) completed = saved; } catch {}
  let attempts = 0;
  const idFor = i => chapterNumber + ":" + (i + 1);
  const total = practiceBank.reduce((n, list) => n + list.length, 0);
  const current = () => bank[Number(select.value)];
  const label = (id, bn, english) => { $(id).textContent = tr(bn, english); };
  label("practice-title","বুঝেছি কি? নিজে পরীক্ষা করি","Check your understanding");
  label("practice-intro","আগে নিজে চেষ্টা করো। ভুল হলে ইঙ্গিত দেখো, তারপর আবার চেষ্টা করো। কোনো সময়সীমা নেই।","Try independently first. Use a hint if needed and retry. There is no timer.");
  label("practice-answer-label","তোমার সংখ্যাগত উত্তর","Your numerical answer");
  label("practice-check","উত্তর যাচাই","Check answer");
  label("practice-hint-button","ইঙ্গিত","Hint");
  label("practice-step-button","সমাধান দেখি","Show worked solution");
  label("practice-next","পরের পাঠ","Next lesson");
  label("practice-video","আরও ভিডিও খুঁজি (YouTube)","Find more lesson videos (YouTube)");
  label("practice-note","ভিডিও অনুসন্ধানের ফল স্বয়ংক্রিয়; দেখার আগে বিষয় ও ভাষা মিলিয়ে নাও।","Search results are automatic; check topic and language before watching.");
  label("practice-replay","মডেল বদলাতে দেখি","Watch the model change");
  label("practice-stop","থামাও","Stop");
  function progress() {
    const count = practiceBank.reduce((n, list, c) => n + list.filter((_, i) => completed[(c+1)+":"+(i+1)] === true).length, 0);
    const local = bank.filter((_, i) => completed[idFor(i)] === true).length;
    $("practice-progress").max = total;
    $("practice-progress").value = count;
    $("practice-progress-label").textContent = tr("এই অধ্যায়: ","This chapter: ") + local + "/" + bank.length + tr(" · সব অধ্যায়: "," · All chapters: ") + count + "/" + total;
  }
  function reset() {
    const q = current();
    attempts = 0;
    $("practice-question").textContent = q[lang];
    $("practice-answer").value = "";
    $("practice-feedback").textContent = "";
    $("practice-hint").hidden = true;
    $("practice-solution").hidden = true;
    $("practice-hint").textContent = q[3+lang];
    $("practice-solution").textContent = q[5+lang];
    $("practice-hint-button").setAttribute("aria-expanded","false");
    $("practice-step-button").setAttribute("aria-expanded","false");
    $("practice-next").disabled = Number(select.value) === bank.length - 1;
    const query = chapter.title[lang] + " " + tr("অষ্টম শ্রেণি গণিত NCTB","Bangladesh grade 8 mathematics NCTB") + " " + (Number(select.value)+1);
    $("practice-video").href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(query);
    progress();
  }
  function toggle(button, panel) {
    const target = $(panel);
    target.hidden = !target.hidden;
    $(button).setAttribute("aria-expanded", String(!target.hidden));
  }
  $("practice-hint-button").addEventListener("click",()=>toggle("practice-hint-button","practice-hint"));
  $("practice-step-button").addEventListener("click",()=>toggle("practice-step-button","practice-solution"));
  $("practice-form").addEventListener("submit", event => {
    event.preventDefault();
    const input = $("practice-answer").value.trim().replace(/[০-৯]/g, c => String("০১২৩৪৫৬৭৮৯".indexOf(c)));
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(input)) {
      $("practice-feedback").textContent = tr("একটি সংখ্যা লেখো।","Enter a number.");
      return;
    }
    if (Math.abs(Number(input) - current()[2]) < 1e-8) {
      if ($("practice-solution").dataset.seen !== "yes") {
        completed[idFor(Number(select.value))] = true;
        try { localStorage.setItem(key, JSON.stringify(completed)); } catch {}
      }
      $("practice-feedback").textContent = tr("সঠিক। এবার কেন এমন হলো নিজের ভাষায় বলো।","Correct. Now explain why in your own words.");
      progress();
    } else {
      attempts++;
      $("practice-feedback").textContent = attempts === 1 ? tr("এখনও মেলেনি। আবার হিসাব করো।","Not quite. Check the calculation and retry.") : tr("একটি ইঙ্গিত কাজে লাগাও।","Try using the hint.");
      if (attempts >= 2) { $("practice-hint").hidden = false; $("practice-hint-button").setAttribute("aria-expanded","true"); }
    }
  });
  $("practice-step-button").addEventListener("click",()=>{if (!$("practice-solution").hidden) $("practice-solution").dataset.seen = "yes";});
  function switchLesson() { $("practice-solution").dataset.seen = "no"; reset(); }
  select.addEventListener("change", switchLesson);
  $("practice-next").addEventListener("click", () => { if (Number(select.value) < bank.length-1) { select.value = String(Number(select.value)+1); select.dispatchEvent(new Event("change")); $("practice-question").focus(); } });
  let timer = null;
  const slider = $("slider");
  const stop = () => { if (timer !== null) clearInterval(timer); timer = null; $("practice-replay").disabled = false; $("practice-stop").disabled = true; };
  const move = v => { slider.value = String(v); slider.dispatchEvent(new Event("input")); };
  $("practice-replay").addEventListener("click", () => {
    stop();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const next = Number(slider.value) + Number(slider.step || 1);
      move(next > Number(slider.max) ? Number(slider.min) : next);
      return;
    }
    move(Number(slider.min)); $("practice-replay").disabled = true; $("practice-stop").disabled = false;
    timer = setInterval(() => {
      const next = Number(slider.value) + Number(slider.step || 1);
      if (next > Number(slider.max)) { stop(); return; }
      move(next);
      if (next >= Number(slider.max)) stop();
    }, 550);
  });
  $("practice-stop").addEventListener("click", stop);
  slider.addEventListener("pointerdown",stop);
  slider.addEventListener("keydown",stop);
  window.addEventListener("pagehide",stop);
  stop(); switchLesson();
})();
